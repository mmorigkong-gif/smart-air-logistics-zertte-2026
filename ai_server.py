"""Локальный прокси Gemini для Smart Air-Logistics.

Запускается только на 127.0.0.1. API-ключ читается из переменной окружения
или из локального .env и никогда не отправляется в браузер.
"""

from __future__ import annotations

import json
import mimetypes
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
PORT = 8765
MODEL = "gemini-3.8-flash"
GEMINI_ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
LANGUAGES = {"ru": "Russian", "kk": "Kazakh", "en": "English"}


def load_local_env() -> None:
    """Read simple KEY=value entries without requiring python-dotenv."""
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for raw_line in env_file.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        name = name.strip()
        value = value.strip().strip('"').strip("'")
        if name and value:
            os.environ.setdefault(name, value)


load_local_env()


def allowed_local_origin(origin: str) -> bool:
    if not origin:
        return True
    parsed = urlparse(origin)
    host = (parsed.hostname or "").lower()
    return parsed.scheme == "http" and host in {"localhost", "127.0.0.1", "::1"}


class SmartAirHandler(BaseHTTPRequestHandler):
    server_version = "SmartAirLocalAI/1.0"

    def log_message(self, format_string: str, *args: object) -> None:
        # Не журналируем тела запросов, промпты и тем более API-ключи.
        sys.stdout.write(f"[{self.log_date_time_string()}] {format_string % args}\n")

    def send_json(self, status: int, payload: dict[str, object]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self) -> None:
        origin = self.headers.get("Origin", "")
        if allowed_local_origin(origin) and origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        origin = self.headers.get("Origin", "")
        if not allowed_local_origin(origin):
            self.send_error(403, "Only a local browser origin is allowed")
            return
        self.send_response(204)
        self.end_headers()

    def do_GET(self) -> None:
        if self.path == "/api/status":
            load_local_env()
            self.send_json(200, {
                "available": bool(os.environ.get("GEMINI_API_KEY", "").strip()),
                "model": MODEL,
                "mode": "local-proxy",
            })
            return
        requested_path = unquote(urlparse(self.path).path)
        if requested_path == "/":
            requested_path = "/index.html"
        allowed_files = {
            "/index.html", "/style.css", "/app.js",
            "/aircraft-references/images (1).jpg",
            "/aircraft-references/images (2).jpg",
            "/aircraft-references/images (3).jpg",
            "/vendor/three/package/build/three.module.js",
            "/vendor/three/package/examples/jsm/controls/OrbitControls.js",
            "/vendor/three/package/examples/jsm/loaders/GLTFLoader.js",
            "/vendor/three/package/examples/jsm/utils/BufferGeometryUtils.js",
        }
        if requested_path not in allowed_files:
            self.send_json(404, {"error": "Not found"})
            return
        file_path = (ROOT / requested_path.lstrip("/")).resolve()
        try:
            file_path.relative_to(ROOT)
        except ValueError:
            self.send_json(404, {"error": "Not found"})
            return
        if not file_path.is_file():
            self.send_json(404, {"error": "Not found"})
            return
        content = file_path.read_bytes()
        content_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        if file_path.suffix == ".js":
            content_type = "text/javascript"
        self.send_response(200)
        if content_type.startswith("text/") or content_type in {"application/javascript", "text/javascript"}:
            content_type = f"{content_type}; charset=utf-8"
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self) -> None:
        if self.path != "/api/analyze":
            self.send_json(404, {"error": "Not found"})
            return
        origin = self.headers.get("Origin", "")
        if not allowed_local_origin(origin):
            self.send_json(403, {"error": "Запрос разрешён только с локальной страницы."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json(400, {"error": "Некорректный размер запроса."})
            return
        if length < 1 or length > 24_000:
            self.send_json(413, {"error": "Размер запроса должен быть меньше 24 КБ."})
            return
        try:
            request_data = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.send_json(400, {"error": "Некорректный JSON."})
            return
        if not isinstance(request_data, dict):
            self.send_json(400, {"error": "Ожидался объект JSON."})
            return

        language_code = request_data.get("language", "ru")
        if language_code not in LANGUAGES:
            self.send_json(400, {"error": "Неподдерживаемый язык ответа."})
            return
        cargo_sort = request_data.get("action") == "sort-cargo"
        full_audit = request_data.get("action") == "full-audit"
        scenario = str(request_data.get("scenario", "")).strip()[:8000]
        extra = str(request_data.get("extra", "")).strip()[:4000]
        cargo_name = str(request_data.get("name", "")).strip()[:180]
        audit_session = request_data.get("session", {})
        if not isinstance(audit_session, dict):
            audit_session = {}
        audit_actions = request_data.get("actions", [])
        if not isinstance(audit_actions, list):
            audit_actions = []
        audit_actions = [
            {key: str(action.get(key, ""))[:120] for key in ("time", "type", "details")}
            for action in audit_actions[-120:] if isinstance(action, dict)
        ]
        try:
            cargo_weight = float(request_data.get("weightKg", 0)) if cargo_sort else 0
        except (TypeError, ValueError):
            cargo_weight = 0
        state = request_data.get("state", {})
        if not isinstance(state, dict):
            state = {}
        front = str(state.get("frontTonnes", "0"))[:24]
        aft = str(state.get("aftTonnes", "0"))[:24]
        cg = str(state.get("cgPercent", "28.4"))[:24]
        if cargo_sort:
            if not cargo_name or not 10 <= cargo_weight <= 15000:
                self.send_json(400, {"error": "Cargo name and a weight from 10 to 15000 kg are required."})
                return
        elif not full_audit and not scenario:
            self.send_json(400, {"error": "An operation scenario is required."})
            return

        load_local_env()
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not api_key:
            self.send_json(503, {
                "error": "Gemini API не настроен. Скопируйте .env.example в .env и добавьте GEMINI_API_KEY."
            })
            return

        language_name = LANGUAGES[language_code]
        if cargo_sort:
            system_instruction = (
                "You are an airport cargo classification and load-control AI. "
                f"Respond strictly in {language_name}. Return exactly one valid JSON object, no markdown, "
                "with fields category, temperature, uldType, recommendedHold, slotPriority, handlingNote. "
                "category must be the localized equivalent of Standard cargo, Pharmaceutical (Cold Chain), "
                "Dangerous Goods, or Urgent transit. Use +2C to +8C for pharmaceuticals and +18C otherwise. "
                "Use AKE (LD3), maximum 1500 kg per container, and recommend ceil(weightKg/1500) containers. "
                "recommendedHold must be numeric 1 or 2 and should keep MAC between 25 and 32 when feasible. "
                "Urgent transit uses slot A1 for first unloading; dangerous goods require an isolated DG slot. "
                "Write handlingNote in the requested language. Do not claim any physical action was completed."
            )
            user_prompt = json.dumps({
                "cargoName": cargo_name,
                "weightKg": cargo_weight,
                "currentForwardHoldTonnes": front,
                "currentAftHoldTonnes": aft,
                "currentMACPercent": cg,
            }, ensure_ascii=False)
            generation_config = {"temperature": 0.15, "maxOutputTokens": 500, "responseMimeType": "application/json"}
        elif full_audit:
            system_instruction = (
                "You are an airport-operations auditor. Analyze only the supplied session snapshot and action log. "
                f"Respond strictly in {language_name}. Never claim an action occurred unless supported by the log. "
                'Return valid JSON only: {"summary":"...","rows":[{"area":"...","evidence":"...",'
                '"conclusion":"...","recommendation":"...","status":"ok|warning|risk"}]}. '
                "Include concise rows for cargo and screening, aircraft balance (MAC %), apron equipment and safety, and route and weather."
            )
            user_prompt = json.dumps({"session": audit_session, "actions": audit_actions}, ensure_ascii=False)
            generation_config = {"temperature": 0.2, "maxOutputTokens": 1200, "responseMimeType": "application/json"}
        else:
            system_instruction = (
                "You are the AI dispatcher for an airport air-cargo operation. "
                f"Respond strictly in {language_name}. Return exactly three numbered points: "
                "(1) flight and warehouse planning, (2) aircraft load balance with an explicit MAC % value, "
                "and (3) GPS/GLONASS dispatch of ground equipment. Keep the plan concise, practical, and safe. "
                "Use only the supplied state; distinguish recommendations from completed actions. "
                "Do not claim to have physically changed the simulation."
            )
            user_prompt = (
                f"Operation scenario:\n{scenario}\n\n"
                f"Additional instruction:\n{extra or 'None'}\n\n"
                f"Current simulated load: forward hold {front} tonnes; aft hold {aft} tonnes; "
                f"CG {cg}% MAC. Keep the aircraft within the approved CG envelope. "
                "Return the three required numbered points only."
            )
            generation_config = {"temperature": 0.35, "maxOutputTokens": 500}
        payload = {
            "systemInstruction": {"parts": [{"text": system_instruction}]},
            "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
            "generationConfig": generation_config,
        }
        upstream = Request(
            GEMINI_ENDPOINT,
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
            method="POST",
        )
        try:
            with urlopen(upstream, timeout=60) as response:
                gemini_data = json.loads(response.read().decode("utf-8"))
        except HTTPError as error:
            try:
                error_data = json.loads(error.read().decode("utf-8"))
                message = error_data.get("error", {}).get("message", "Gemini API вернул ошибку.")
            except (UnicodeDecodeError, json.JSONDecodeError, AttributeError):
                message = f"Gemini API вернул HTTP {error.code}."
            self.send_json(error.code if 400 <= error.code < 500 else 502, {"error": message})
            return
        except (URLError, TimeoutError, OSError) as error:
            self.send_json(502, {"error": f"Не удалось связаться с Gemini API: {error}"})
            return
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.send_json(502, {"error": "Gemini API вернул некорректный ответ."})
            return

        candidates = gemini_data.get("candidates", [])
        parts = candidates[0].get("content", {}).get("parts", []) if candidates else []
        answer = "\n".join(part.get("text", "") for part in parts if isinstance(part, dict)).strip()
        if not answer:
            self.send_json(502, {"error": "Gemini returned an empty response."})
            return
        if cargo_sort or full_audit:
            try:
                structured_result = json.loads(answer)
            except json.JSONDecodeError:
                self.send_json(502, {"error": "Gemini returned invalid JSON."})
                return
            if not isinstance(structured_result, dict):
                self.send_json(502, {"error": "Gemini response must be a JSON object."})
                return
            if full_audit:
                if not isinstance(structured_result.get("rows"), list):
                    self.send_json(502, {"error": "Gemini audit response must contain a rows array."})
                    return
                self.send_json(200, {"audit": structured_result, "model": MODEL})
            else:
                self.send_json(200, {"result": structured_result, "model": MODEL})
            return
        self.send_json(200, {"answer": answer, "model": MODEL})


def main() -> None:
    server = ThreadingHTTPServer(("127.0.0.1", PORT), SmartAirHandler)
    print(f"Smart Air-Logistics: http://127.0.0.1:{PORT}/")
    print(f"Gemini API proxy: http://127.0.0.1:{PORT}/api/analyze")
    print(f"Gemini model: {MODEL}")
    if not os.environ.get("GEMINI_API_KEY", "").strip():
        print("API key not found. Copy .env.example to .env and set GEMINI_API_KEY.")
    print("This server accepts connections from this computer only. Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nAI proxy stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
