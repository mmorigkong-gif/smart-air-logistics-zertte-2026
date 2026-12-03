import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const TRANSLATIONS = {
  ru: {
    lang:'ru', clockLocale:'ru-RU', airport:'АЭРОПОРТ · ГРУЗОВОЙ ТЕРМИНАЛ', stand:'Сектор грузовых операций · Стоянка C-12', active:'СИСТЕМА АКТИВНА', help:'Подсказка', helpTitle:'Как пользоваться', weather:'ВЕТЕР 3 м/с · 240°', urgent:'Срочный груз', standard:'Стандартный', route:'Маршрут GPS/ГЛОНАСС', camera:'Ракурс камеры', overview:'Общий вид', holdsView:'Грузовые отсеки', gps:'Вид сверху GPS/ГЛОНАСС', zoomIn:'Приблизить', zoomOut:'Отдалить', hint:'Выберите объект на сцене для инспекции', loading:'Подготовка перрона…', coordinates:'КООРДИНАТЫ СЕКТОРА', simulation:'СИМУЛЯЦИЯ', idle:'ОЖИДАНИЕ', operation:'ГРУЗОВАЯ ОПЕРАЦИЯ', dispatcher:'Панель диспетчера', ops:'ОПЕРАЦИОННЫЙ ЦЕНТР', dispatcherTitle:'ИИ-диспетчер', intro:'Анализируйте ситуацию и координируйте наземные операции в реальном времени.', gemini:'Подключение Gemini', optional:'ОПЦИОНАЛЬНО', enterKey:'Введите ключ API', showKey:'Показать ключ', hideKey:'Скрыть ключ', demo:'Автономный демо-режим', demoHelp:'Работает без API-ключа', scenario:'Сценарий операции', choose:'Выберите ситуацию', extra:'Дополнительные инструкции', optional2:'НЕОБЯЗАТЕЛЬНО', promptHint:'Например: приоритет — срочная доставка медикаментов…', analyze:'Запустить ИИ-анализ и симуляцию', analyzing:'Анализ ситуации…', analyzingTitle:'ИИ-ДИСПЕТЧЕР АНАЛИЗИРУЕТ', analyzingText:'Координация наземной техники и проверка центровки…', balance:'Контроль центровки', center:'Центр тяжести', aftZone:'ЗАДНЯЯ', safeZone:'ДОПУСТИМАЯ ЗОНА', frontZone:'ПЕРЕДНЯЯ', frontHold:'Передний отсек', aftHold:'Задний отсек', tonnes:'т', autoBalance:'Автобалансировка ИИ', loadFront:'Загрузить в Hold 1', loadAft:'Загрузить в Hold 2', fleet:'Наземный парк', overviewButton:'ОБЗОР →', ready:'Готов', reserve:'В резерве', tug:'Перронный тягач', refueler:'Заправщик', model:'Модель самолёта', visualization:'ВИЗУАЛИЗАЦИЯ 3D', upload:'Загрузить .glb модель самолёта', uploadHelp:'Форматы .glb и .gltf · локально', prototype:'НАУЧНЫЙ ПРОТОТИП', engine:'SCENE ENGINE', systemState:'ОЖИДАНИЕ', xray:'Прозрачный фюзеляж', xrayOn:'Обычный вид фюзеляжа', reset:'Сбросить сцену', frontLoadButton:'Загрузить контейнер в передний отсек', aftLoadButton:'Загрузить контейнер в задний отсек', toggleDoors:'Открыть / закрыть грузовые люки', openHold:'Открыть / закрыть люк', unload:'Выгрузить контейнер', send:'Отправить к самолёту', return:'Вернуть на базу', close:'Закрыть', aircraft:'Грузовой самолёт A330F', frontTitle:'Передний отсек', aftTitle:'Задний отсек', loader1Title:'Погрузчик 01', loader2Title:'Погрузчик 02', tugTitle:'Перронный тягач', uldTitle:'Контейнер ULD', aircraftDesc:'Широкофюзеляжный грузовой борт · Стоянка C-12', frontDesc:'Передняя секция главной палубы · до 8 ULD', aftDesc:'Задняя секция главной палубы · до 8 ULD', loader1Desc:'Синий высокоподъёмный погрузчик · срочные отправления', loader2Desc:'Зелёный погрузчик контейнеров · стандартные отправления', tugDesc:'Топливозаправщик · резервная позиция', uldDesc:'Авиационный контейнер для главной палубы', registration:'РЕГИСТРАЦИЯ', readiness:'ГОТОВНОСТЬ', loaded:'ЗАГРУЖЕНО', cg:'ЦЕНТРОВКА', quantity:'ЗАГРУЗКА', mass:'МАССА', capacity:'ГРУЗОПОДЪЁМНОСТЬ', status:'СТАТУС', battery:'АККУМУЛЯТОР', fuel:'ТОПЛИВО', class:'КЛАСС', condition:'СОСТОЯНИЕ', hold1:'Передний отсек', hold2:'Задний отсек', urgentCargo:'E-commerce · срочный', regularCargo:'Стандартный', onApron:'На перроне', waitAI:'ИИ распределил ULD по отсекам. Центровка оптимизирована.', balanceReport:'АВТОБАЛАНСИРОВКА ВЫПОЛНЕНА', noCargo:'Добавьте минимум два контейнера для автобалансировки', allLoaded:'Все контейнеры уже загружены', full:'Отсек заполнен: максимум 8 ULD', noHoldCargo:'В этом отсеке пока нет контейнеров', keyNeeded:'Введите Gemini API Key или включите демо-режим', noGemini:'Не удалось получить ответ Gemini', considered:'Учтено', min:'мин', turnaround:'ВРЕМЯ ОБСЛУЖИВАНИЯ · TURNAROUND', fuelSaving:'ЭКОНОМИЯ ТОПЛИВА', cgMetric:'ЦЕНТРОВКА · CG', modelLoaded:'Модель загружена. Геометрия масштабирована для сцены.', modelError:'Не удалось загрузить модель. Для надёжного импорта используйте .glb.', operating:'Готов к выполнению операции', languageLabel:'Выбор языка интерфейса', scenarioNames:['Задержка стыковочного рейса','Дисбаланс загрузки · 14 тонн груза','Пиковая нагрузка на перроне'],
    scenarios:{delay:{title:'ЗАДЕРЖКА СТЫКОВОЧНОГО РЕЙСА',prompt:'Стыковочный рейс задерживается на 35 минут. Срочные e-commerce отправления должны успеть на него. Перестройте очередность погрузки и наземную логистику.',answer:'Приоритет срочного ULD повышен. Погрузчик 01 направлен к стоянке C-12 по кратчайшему маршруту. Начните с переднего отсека, стандартные отправления временно оставьте в зоне ожидания. Расчётное сокращение потери стыковочного времени — 18 минут.'},imbalance:{title:'ДИСБАЛАНС ЗАГРУЗКИ · 14 ТОНН',prompt:'В грузовой план добавлены 14 тонн. Проверьте центр тяжести и предложите безопасное распределение между передним и задним отсеками.',answer:'Обнаружен риск смещения центра тяжести. Распределите контейнеры попеременно между Hold 1 и Hold 2 с учётом массы каждой единицы. Выполните автобалансировку и подтвердите загрузочный манифест перед закрытием люков.'},peak:{title:'ПИКОВАЯ НАГРУЗКА НА ПЕРРОНЕ',prompt:'На перроне одновременно обслуживаются три воздушных судна. Оптимизируйте очередность наземной техники и исключите пересечение маршрутов.',answer:'Потоки техники разделены по безопасным коридорам. Погрузчик 01 получает приоритетный путь для срочных отправлений, погрузчик 02 направляется по внешней стороне стоянки. Тягач остаётся в резерве. Конфликтов GPS-маршрутов не выявлено.'}},
    inspectors:{aircraft:{kicker:'ВОЗДУШНОЕ СУДНО',title:'Грузовой самолёт A330F',desc:'Широкофюзеляжный грузовой борт · Стоянка C-12'},front:{kicker:'ГРУЗОВОЙ ОТСЕК 01',title:'Передний отсек',desc:'Передняя секция главной палубы · до 8 ULD'},aft:{kicker:'ГРУЗОВОЙ ОТСЕК 02',title:'Задний отсек',desc:'Задняя секция главной палубы · до 8 ULD'},loader1:{kicker:'НАЗЕМНЫЙ ПАРК · E-COMMERCE',title:'Погрузчик 01',desc:'Синий высокоподъёмный погрузчик · срочные отправления'},loader2:{kicker:'НАЗЕМНЫЙ ПАРК · СТАНДАРТ',title:'Погрузчик 02',desc:'Зелёный погрузчик контейнеров · стандартные отправления'},tug:{kicker:'НАЗЕМНЫЙ ПАРК · ОБСЛУЖИВАНИЕ',title:'Перронный тягач',desc:'Топливозаправщик · резервная позиция'},uld:{kicker:'ГРУЗОВАЯ ЕДИНИЦА · ULD',title:'Контейнер ULD',desc:'Авиационный контейнер для главной палубы'}},
    toast:{doors:'Створки грузовых люков переключены',loaded:'загружен в',unloaded:'выгружен',sent1:'Погрузчик 01 направлен к самолёту',sent2:'Погрузчик 02 направлен к самолёту',returned1:'Погрузчик 01 возвращается на базу',returned2:'Погрузчик 02 возвращается на базу',tug:'Тягач вызван к самолёту',help:'Наведите курсор на самолёт или технику для инспекции. Перетаскивайте сцену, чтобы повернуть камеру.',reset:'Сцена сброшена. Техника и контейнеры возвращены на исходные позиции.'}
  },
  kk: {
    lang:'kk', clockLocale:'kk-KZ', airport:'ӘУЕЖАЙ · ЖҮК ТЕРМИНАЛЫ', stand:'Жүк операциялары секторы · C-12 тұрақ орны', active:'ЖҮЙЕ БЕЛСЕНДІ', help:'Анықтама', helpTitle:'Қолдану тәртібі', weather:'ЖЕЛ 3 м/с · 240°', urgent:'Шұғыл жүк', standard:'Стандартты', route:'GPS/ГЛОНАСС бағыты', camera:'Камера көрінісі', overview:'Жалпы көрініс', holdsView:'Жүк бөлімдері', gps:'GPS/ГЛОНАСС үстінен көрініс', zoomIn:'Жақындату', zoomOut:'Алыстату', hint:'Тексеру үшін нысанды таңдаңыз', loading:'Перрон дайындалуда…', coordinates:'СЕКТОР КООРДИНАТТАРЫ', simulation:'СИМУЛЯЦИЯ', idle:'КҮТУ', operation:'ЖҮК ОПЕРАЦИЯСЫ', dispatcher:'Диспетчер панелі', ops:'ОПЕРАЦИЯЛЫҚ ОРТАЛЫҚ', dispatcherTitle:'ЖИ-диспетчер', intro:'Жағдайды талдап, жерүсті операцияларын нақты уақытта үйлестіріңіз.', gemini:'Gemini қосылымы', optional:'ҚАЛАУ БОЙЫНША', enterKey:'API кілтін енгізіңіз', showKey:'Кілтті көрсету', hideKey:'Кілтті жасыру', demo:'Автономды демо режимі', demoHelp:'API кілтінсіз жұмыс істейді', scenario:'Операция сценарийі', choose:'Жағдайды таңдаңыз', extra:'Қосымша нұсқаулар', optional2:'МІНДЕТТІ ЕМЕС', promptHint:'Мысалы: дәрі-дәрмекті жедел жеткізуге басымдық беру…', analyze:'ЖИ талдауы мен симуляцияны бастау', analyzing:'Жағдай талдануда…', analyzingTitle:'ЖИ-ДИСПЕТЧЕР ТАЛДАУДА', analyzingText:'Жерүсті техникасын үйлестіру және центровканы тексеру…', balance:'Центровканы бақылау', center:'Ауырлық орталығы', aftZone:'АРТҚЫ', safeZone:'РҰҚСАТ ЕТІЛГЕН АУМАҚ', frontZone:'АЛДЫҢҒЫ', frontHold:'Алдыңғы бөлім', aftHold:'Артқы бөлім', tonnes:'т', autoBalance:'ЖИ автоцентровкасы', loadFront:'Hold 1-ге жүктеу', loadAft:'Hold 2-ге жүктеу', fleet:'Жерүсті техникасы', overviewButton:'ШОЛУ →', ready:'Дайын', reserve:'Резервте', tug:'Перрондық тартқыш', refueler:'Жанармай құюшы', model:'Ұшақ моделі', visualization:'3D ВИЗУАЛИЗАЦИЯ', upload:'Ұшақтың .glb моделін жүктеу', uploadHelp:'.glb және .gltf пішімдері · жергілікті', prototype:'ҒЫЛЫМИ ПРОТОТИП', engine:'SCENE ENGINE', systemState:'КҮТУ', xray:'Мөлдір фюзеляж', xrayOn:'Фюзеляждың қалыпты көрінісі', reset:'Көріністі қалпына келтіру', frontLoadButton:'Алдыңғы бөлімге контейнер жүктеу', aftLoadButton:'Артқы бөлімге контейнер жүктеу', toggleDoors:'Жүк люктерін ашу / жабу', openHold:'Люкті ашу / жабу', unload:'Контейнерді түсіру', send:'Ұшаққа жіберу', return:'Базаға қайтару', close:'Жабу', aircraft:'A330F жүк ұшағы', frontTitle:'Алдыңғы бөлім', aftTitle:'Артқы бөлім', loader1Title:'01 тиегіші', loader2Title:'02 тиегіші', tugTitle:'Перрондық тартқыш', uldTitle:'ULD контейнері', aircraftDesc:'Кең фюзеляжды жүк ұшағы · C-12 тұрақ орны', frontDesc:'Негізгі палубаның алдыңғы бөлігі · 8 ULD-ге дейін', aftDesc:'Негізгі палубаның артқы бөлігі · 8 ULD-ге дейін', loader1Desc:'Көк жоғары көтергіш тиегіш · шұғыл жөнелтілімдер', loader2Desc:'Жасыл контейнер тиегіші · стандартты жөнелтілімдер', tugDesc:'Жанармай құюшы · резерв орны', uldDesc:'Негізгі палубаға арналған авиациялық контейнер', registration:'ТІРКЕУ НӨМІРІ', readiness:'ДАЙЫНДЫҚ', loaded:'ЖҮКТЕЛДІ', cg:'ЦЕНТРОВКА', quantity:'ЖҮКТЕМЕ', mass:'МАССА', capacity:'ЖҮК КӨТЕРІМДІЛІГІ', status:'КҮЙІ', battery:'АККУМУЛЯТОР', fuel:'ЖАНАРМАЙ', class:'СЫНЫП', condition:'ЖАҒДАЙЫ', hold1:'Алдыңғы бөлім', hold2:'Артқы бөлім', urgentCargo:'E-commerce · шұғыл', regularCargo:'Стандартты', onApron:'Перронда', waitAI:'ЖИ контейнерлерді бөлімдерге бөлді. Центровка оңтайландырылды.', balanceReport:'АВТОЦЕНТРОВКА ОРЫНДАЛДЫ', noCargo:'Автоцентровка үшін кемінде екі контейнер қосыңыз', allLoaded:'Барлық контейнер жүктелген', full:'Бөлім толы: ең көбі 8 ULD', noHoldCargo:'Бұл бөлімде контейнер жоқ', keyNeeded:'Gemini API кілтін енгізіңіз немесе демо режимін қосыңыз', noGemini:'Gemini жауабын алу мүмкін болмады', considered:'Ескерілді', min:'мин', turnaround:'ҚЫЗМЕТ КӨРСЕТУ УАҚЫТЫ · TURNAROUND', fuelSaving:'ЖАНАРМАЙ ҮНЕМІ', cgMetric:'ЦЕНТРОВКА · CG', modelLoaded:'Модель жүктелді. Геометрия көрініске сай масштабталды.', modelError:'Модель жүктелмеді. Сенімді импорт үшін .glb қолданыңыз.', operating:'Операцияны орындауға дайын', languageLabel:'Интерфейс тілін таңдау', scenarioNames:['Түйісу рейсінің кешігуі','Жүктеме теңгерімсіздігі · 14 тонна','Перрондағы ең жоғары жүктеме'],
    scenarios:{delay:{title:'ТҮЙІСУ РЕЙСІНІҢ КЕШІГУІ',prompt:'Түйісу рейсі 35 минутқа кешігеді. Шұғыл e-commerce жөнелтілімдері рейске үлгеруі керек. Жүктеу кезегін және жерүсті логистикасын қайта құрыңыз.',answer:'Шұғыл ULD басымдығы көтерілді. 01 тиегіші C-12 тұрақ орнына ең қысқа бағытпен жіберілді. Алдымен алдыңғы бөлімді жүктеңіз, стандартты жөнелтілімдерді уақытша күту аймағында қалдырыңыз. Есептік ұтыс — 18 минут.'},imbalance:{title:'ЖҮКТЕМЕ ТЕҢГЕРІМСІЗДІГІ · 14 ТОННА',prompt:'Жүк жоспарына 14 тонна қосылды. Ауырлық орталығын тексеріп, алдыңғы және артқы бөлімдерге қауіпсіз бөлуді ұсыныңыз.',answer:'Ауырлық орталығының ығысу қаупі анықталды. Әр жүктің массасын ескеріп, контейнерлерді Hold 1 және Hold 2 арасына кезектестіріп бөліңіз. Люктерді жаппас бұрын автоцентровканы іске қосып, манифестті растаңыз.'},peak:{title:'ПЕРРОНДАҒЫ ЕҢ ЖОҒАРЫ ЖҮКТЕМЕ',prompt:'Перронда үш әуе кемесіне бір уақытта қызмет көрсетіліп жатыр. Жерүсті техникасының ретін оңтайландырып, бағыттардың қиылысуына жол бермеңіз.',answer:'Техника ағындары қауіпсіз дәліздерге бөлінді. 01 тиегіші шұғыл жүкке басым бағытпен барады, 02 тиегіші тұрақтың сыртқы жағымен қозғалады. Тартқыш резервте қалады. GPS бағыттарының қайшылығы жоқ.'}},
    inspectors:{aircraft:{kicker:'ӘУЕ КЕМЕСІ',title:'A330F жүк ұшағы',desc:'Кең фюзеляжды жүк ұшағы · C-12 тұрақ орны'},front:{kicker:'ЖҮК БӨЛІМІ 01',title:'Алдыңғы бөлім',desc:'Негізгі палубаның алдыңғы бөлігі · 8 ULD-ге дейін'},aft:{kicker:'ЖҮК БӨЛІМІ 02',title:'Артқы бөлім',desc:'Негізгі палубаның артқы бөлігі · 8 ULD-ге дейін'},loader1:{kicker:'ЖЕРҮСТІ ТЕХНИКАСЫ · E-COMMERCE',title:'01 тиегіші',desc:'Көк жоғары көтергіш тиегіш · шұғыл жөнелтілімдер'},loader2:{kicker:'ЖЕРҮСТІ ТЕХНИКАСЫ · СТАНДАРТ',title:'02 тиегіші',desc:'Жасыл контейнер тиегіші · стандартты жөнелтілімдер'},tug:{kicker:'ЖЕРҮСТІ ҚЫЗМЕТІ',title:'Перрондық тартқыш',desc:'Жанармай құюшы · резерв орны'},uld:{kicker:'ЖҮК БІРЛІГІ · ULD',title:'ULD контейнері',desc:'Негізгі палубаға арналған авиациялық контейнер'}},
    toast:{doors:'Жүк люктерінің күйі ауыстырылды',loaded:'бөліміне жүктелді',unloaded:'түсірілді',sent1:'01 тиегіші ұшаққа жіберілді',sent2:'02 тиегіші ұшаққа жіберілді',returned1:'01 тиегіші базаға қайтты',returned2:'02 тиегіші базаға қайтты',tug:'Тартқыш ұшаққа шақырылды',help:'Тексеру үшін ұшаққа не техникаға меңзерді апарыңыз. Камераны бұру үшін көріністі сүйреңіз.',reset:'Көрініс қалпына келтірілді. Техника мен контейнерлер бастапқы орнына қайтты.'}
  },
  en: {
    lang:'en', clockLocale:'en-GB', airport:'AIRPORT · CARGO TERMINAL', stand:'Cargo operations sector · Stand C-12', active:'SYSTEM ACTIVE', help:'Help', helpTitle:'How to use', weather:'WIND 3 m/s · 240°', urgent:'Priority cargo', standard:'Standard', route:'GPS/GLONASS route', camera:'Camera view', overview:'Overview', holdsView:'Cargo holds', gps:'GPS/GLONASS top view', zoomIn:'Zoom in', zoomOut:'Zoom out', hint:'Select an object in the scene to inspect it', loading:'Preparing the apron…', coordinates:'SECTOR COORDINATES', simulation:'SIMULATION', idle:'STANDBY', operation:'CARGO OPERATION', dispatcher:'Dispatcher panel', ops:'OPERATIONS CENTER', dispatcherTitle:'AI dispatcher', intro:'Analyze the situation and coordinate ground operations in real time.', gemini:'Gemini connection', optional:'OPTIONAL', enterKey:'Enter API key', showKey:'Show key', hideKey:'Hide key', demo:'Autonomous demo mode', demoHelp:'Works without an API key', scenario:'Operation scenario', choose:'Select a situation', extra:'Additional instructions', optional2:'OPTIONAL', promptHint:'For example: prioritize urgent medicine delivery…', analyze:'Run AI analysis and simulation', analyzing:'Analyzing situation…', analyzingTitle:'AI DISPATCHER ANALYZING', analyzingText:'Coordinating ground equipment and checking load balance…', balance:'Load control', center:'Center of gravity', aftZone:'AFT', safeZone:'SAFE RANGE', frontZone:'FORWARD', frontHold:'Forward hold', aftHold:'Aft hold', tonnes:'t', autoBalance:'AI auto-balance', loadFront:'Load into Hold 1', loadAft:'Load into Hold 2', fleet:'Ground fleet', overviewButton:'OVERVIEW →', ready:'Ready', reserve:'Standby', tug:'Apron tug', refueler:'Fuel truck', model:'Aircraft model', visualization:'3D VISUALIZATION', upload:'Upload .glb aircraft model', uploadHelp:'.glb and .gltf formats · local', prototype:'RESEARCH PROTOTYPE', engine:'SCENE ENGINE', systemState:'STANDBY', xray:'Transparent fuselage', xrayOn:'Opaque fuselage', reset:'Reset scene', frontLoadButton:'Load container into forward hold', aftLoadButton:'Load container into aft hold', toggleDoors:'Open / close cargo doors', openHold:'Open / close hold door', unload:'Unload container', send:'Send to aircraft', return:'Return to base', close:'Close', aircraft:'A330F freighter', frontTitle:'Forward hold', aftTitle:'Aft hold', loader1Title:'Loader 01', loader2Title:'Loader 02', tugTitle:'Apron tug', uldTitle:'ULD container', aircraftDesc:'Wide-body freighter · Stand C-12', frontDesc:'Forward main-deck section · up to 8 ULDs', aftDesc:'Aft main-deck section · up to 8 ULDs', loader1Desc:'Blue high-loader · priority shipments', loader2Desc:'Green container loader · standard shipments', tugDesc:'Fuel truck · standby position', uldDesc:'Main-deck air cargo container', registration:'REGISTRATION', readiness:'READINESS', loaded:'LOADED', cg:'CENTER OF GRAVITY', quantity:'LOAD', mass:'MASS', capacity:'CAPACITY', status:'STATUS', battery:'BATTERY', fuel:'FUEL', class:'CLASS', condition:'CONDITION', hold1:'Forward hold', hold2:'Aft hold', urgentCargo:'E-commerce · priority', regularCargo:'Standard', onApron:'On apron', waitAI:'AI distributed ULDs across both holds. Load balance optimized.', balanceReport:'AUTO-BALANCE COMPLETE', noCargo:'Load at least two containers to auto-balance', allLoaded:'All containers are loaded', full:'Hold full: maximum 8 ULDs', noHoldCargo:'There are no containers in this hold yet', keyNeeded:'Enter a Gemini API key or enable demo mode', noGemini:'Could not get a response from Gemini', considered:'Considered', min:'min', turnaround:'TURNAROUND TIME', fuelSaving:'FUEL SAVINGS', cgMetric:'LOAD BALANCE · CG', modelLoaded:'Model loaded and scaled to fit the scene.', modelError:'Could not load the model. Use .glb for reliable import.', operating:'Ready to perform the operation', languageLabel:'Choose interface language', scenarioNames:['Connecting flight delay','Load imbalance · 14 tonnes','Peak apron demand'],
    scenarios:{delay:{title:'CONNECTING FLIGHT DELAY',prompt:'The connecting flight is delayed by 35 minutes. Priority e-commerce shipments must make the connection. Reprioritize loading and ground logistics.',answer:'Priority ULD handling is elevated. Loader 01 is routed to stand C-12 via the shortest path. Load the forward hold first and keep standard shipments in the staging area. Estimated connection time recovered: 18 minutes.'},imbalance:{title:'LOAD IMBALANCE · 14 TONNES',prompt:'An additional 14 tonnes have been added to the cargo plan. Check the center of gravity and recommend a safe distribution between forward and aft holds.',answer:'A center-of-gravity shift risk was detected. Distribute containers between Hold 1 and Hold 2 by alternating their individual masses. Run auto-balance and confirm the load manifest before closing the doors.'},peak:{title:'PEAK APRON DEMAND',prompt:'Three aircraft are being handled on the apron at the same time. Optimize ground-equipment sequencing and prevent route intersections.',answer:'Equipment flows are separated into safe corridors. Loader 01 gets priority routing for urgent shipments, while Loader 02 uses the outer side of the stand. The tug remains on standby. No GPS route conflicts detected.'}},
    inspectors:{aircraft:{kicker:'AIRCRAFT',title:'A330F freighter',desc:'Wide-body freighter · Stand C-12'},front:{kicker:'CARGO HOLD 01',title:'Forward hold',desc:'Forward main-deck section · up to 8 ULDs'},aft:{kicker:'CARGO HOLD 02',title:'Aft hold',desc:'Aft main-deck section · up to 8 ULDs'},loader1:{kicker:'GROUND FLEET · E-COMMERCE',title:'Loader 01',desc:'Blue high-loader · priority shipments'},loader2:{kicker:'GROUND FLEET · STANDARD',title:'Loader 02',desc:'Green container loader · standard shipments'},tug:{kicker:'GROUND FLEET · SERVICE',title:'Apron tug',desc:'Fuel truck · standby position'},uld:{kicker:'UNIT LOAD DEVICE · ULD',title:'ULD container',desc:'Main-deck air cargo container'}},
    toast:{doors:'Cargo door positions changed',loaded:'loaded into',unloaded:'unloaded',sent1:'Loader 01 dispatched to the aircraft',sent2:'Loader 02 dispatched to the aircraft',returned1:'Loader 01 returning to base',returned2:'Loader 02 returning to base',tug:'Tug called to the aircraft',help:'Hover over the aircraft or equipment to inspect it. Drag the scene to orbit the camera.',reset:'Scene reset. Equipment and containers returned to their starting positions.'}
  }
};
let language = 'ru';
let currentAnalysis = null;
const actionLog=[];
let latestFullAudit=null;
let aiServerOnline=false;
let aiServerReachable=false;
Object.assign(TRANSLATIONS.ru,{sceneTitle:'Перрон'});
Object.assign(TRANSLATIONS.kk,{sceneTitle:'Перрон'});
Object.assign(TRANSLATIONS.en,{sceneTitle:'Apron'});
Object.assign(TRANSLATIONS.ru,{custom:{title:'Приём и ИИ-сортировка груза',tag:'AWB · LOAD CONTROL',intro:'Введите описание и вес: система определит категорию, контейнер, отсек и инструкцию обработки.',nameLabel:'Название или описание груза',namePlaceholder:'Например: Вакцина Pfizer, Срочные посылки e-commerce, Литиевые батареи...',weightLabel:'Вес груза, кг',sortButton:'Рассчитать и отсортировать груз (ИИ)',analyzing:'Анализ груза…',invalid:'Введите описание и вес от 10 до 15 000 кг.',resultTitle:'Результат сортировки',awb:'Накладная AWB',category:'Категория',temperature:'Температурный режим',uld:'Авиационный контейнер',quantity:'Количество контейнеров',hold:'Рекомендованный отсек',slot:'Приоритет размещения',mac:'Прогноз центровки',handling:'Инструкция бригаде',load:'Загрузить в сцену и Loadsheet',scanning:'Груз добавлен в очередь. Рентген-сканирование и отправка погрузчика запущены.',demoBadge:'Автономный анализатор',apiBadge:'Анализ Gemini',error:'Не удалось получить JSON-анализ Gemini. Проверьте ключ и соединение.',standard:'Стандартный груз',pharma:'Фармацевтика (Cold Chain)',dangerous:'Опасный груз (Dangerous Goods)',urgent:'Срочный транзит',front:'Cargo Hold 1',aft:'Cargo Hold 2',cold:'Хранить при +2°C…+8°C; передать в рефрижераторную зону.',dg:'Перевозить только после специального рентген-контроля и допуска DG.',express:'Приоритетная загрузка; разместить у люка для первой выгрузки.',normal:'Обычная обработка при +18°C; закрепить груз по инструкции.',slotA1:'Слот A1 у люка · первая выгрузка',slotDG:'Изолированный слот DG',slotBalanced:'Слот выбран по текущей центровке'}});
Object.assign(TRANSLATIONS.kk,{custom:{title:'Жүкті қабылдау және ЖИ сұрыптауы',tag:'AWB · LOAD CONTROL',intro:'Сипаттама мен салмақты енгізіңіз: жүйе санатты, контейнерді, бөлімді және өңдеу нұсқауын анықтайды.',nameLabel:'Жүк атауы немесе сипаттамасы',namePlaceholder:'Мысалы: Pfizer вакцинасы, шұғыл e-commerce сәлемдемелері, литий батареялары...',weightLabel:'Жүк салмағы, кг',sortButton:'Жүкті есептеп, сұрыптау (ЖИ)',analyzing:'Жүк талдануда…',invalid:'Сипаттама мен 10–15 000 кг аралығындағы салмақты енгізіңіз.',resultTitle:'Сұрыптау нәтижесі',awb:'AWB жүкқұжаты',category:'Санаты',temperature:'Температура режимі',uld:'Әуе контейнері',quantity:'Контейнер саны',hold:'Ұсынылатын бөлім',slot:'Орналастыру басымдығы',mac:'Орталықтандыру болжамы',handling:'Бригадаға нұсқау',load:'Сахнаға және Loadsheet-ке тиеу',scanning:'Жүк кезекке қосылды. Рентген-сканерлеу және тиегішті жіберу басталды.',demoBadge:'Автономды талдау',apiBadge:'Gemini талдауы',error:'Gemini JSON талдауын алу мүмкін болмады. Кілт пен байланысты тексеріңіз.',standard:'Стандартты жүк',pharma:'Фармацевтика (Cold Chain)',dangerous:'Қауіпті жүк (Dangerous Goods)',urgent:'Шұғыл транзит',front:'Cargo Hold 1',aft:'Cargo Hold 2',cold:'+2°C…+8°C температурасында сақтау; рефрижератор аймағына жіберу.',dg:'Арнайы рентген-бақылауы мен DG рұқсатынан кейін ғана тасымалдау.',express:'Шұғыл тиеу; бірінші түсіру үшін люк жанында орналастыру.',normal:'+18°C температурасында стандартты өңдеу; нұсқаулыққа сай бекіту.',slotA1:'Люк жанындағы A1 ұясы · бірінші түсіру',slotDG:'Оқшауланған DG ұясы',slotBalanced:'Ұя ағымдағы центровкаға сай таңдалды'}});
Object.assign(TRANSLATIONS.en,{custom:{title:'Cargo Intake & AI Sorting',tag:'AWB · LOAD CONTROL',intro:'Enter a cargo description and weight. The system assigns a category, container, hold, and handling note.',nameLabel:'Cargo name or description',namePlaceholder:'For example: Pfizer vaccine, urgent e-commerce parcels, lithium batteries…',weightLabel:'Cargo weight, kg',sortButton:'Calculate and sort cargo (AI)',analyzing:'Analyzing cargo…',invalid:'Enter a description and a weight from 10 to 15,000 kg.',resultTitle:'Sorting result',awb:'AWB number',category:'Category',temperature:'Temperature range',uld:'Aircraft container',quantity:'Container quantity',hold:'Recommended hold',slot:'Placement priority',mac:'Predicted balance',handling:'Ground crew note',load:'Add to scene and Loadsheet',scanning:'Cargo added to the queue. X-Ray screening and loader dispatch started.',demoBadge:'Autonomous analyzer',apiBadge:'Gemini analysis',error:'Gemini JSON analysis failed. Check the key and connection.',standard:'Standard cargo',pharma:'Pharmaceutical (Cold Chain)',dangerous:'Dangerous Goods',urgent:'Urgent transit',front:'Cargo Hold 1',aft:'Cargo Hold 2',cold:'Keep at +2°C…+8°C; transfer to the refrigerated zone.',dg:'Transport only after special X-Ray screening and DG clearance.',express:'Load as priority; place by the hatch for first unloading.',normal:'Handle at +18°C and secure according to the load instructions.',slotA1:'A1 hatch slot · first to unload',slotDG:'Isolated DG slot',slotBalanced:'Slot selected to preserve current balance'}});
Object.assign(TRANSLATIONS.ru,{parked:'На стоянке',enroute:'В пути',litres:'л'});
Object.assign(TRANSLATIONS.kk,{parked:'Тұрақта',enroute:'Жолда',litres:'л'});
Object.assign(TRANSLATIONS.en,{parked:'On stand',enroute:'En route',litres:'L'});
Object.assign(TRANSLATIONS.ru,{overview:'Общий вид перрона',holdsView:'Грузовые отсеки (Load Control)',gps:'Вид сверху (GPS/ГЛОНАСС)',gpsPosition:'КООРДИНАТЫ GPS/ГЛОНАСС',cargoMass:'МАССА ГРУЗА',openStatus:'Люки открыты',closedStatus:'Люки закрыты'});
Object.assign(TRANSLATIONS.kk,{overview:'Перронның жалпы көрінісі',holdsView:'Жүк бөлімдері (Load Control)',gps:'Жоғарыдан көрініс (GPS/ГЛОНАСС)',gpsPosition:'GPS/ГЛОНАСС КООРДИНАТТАРЫ',cargoMass:'ЖҮК МАССАСЫ',openStatus:'Люктер ашық',closedStatus:'Люктер жабық'});
Object.assign(TRANSLATIONS.en,{overview:'Apron overview',holdsView:'Cargo holds (Load Control)',gps:'Top view (GPS/GLONASS)',gpsPosition:'GPS/GLONASS COORDINATES',cargoMass:'CARGO MASS',openStatus:'Doors open',closedStatus:'Doors closed'});
Object.assign(TRANSLATIONS.ru,{optional:'ПО ЖЕЛАНИЮ',serverChecking:'Автономный режим готов',serverReady:'Gemini готов к запросу',serverMissingKey:'Для Gemini нужен ваш API-ключ',serverOffline:'Автономный демо-режим',serverOfflineHelp:'Введите собственный API-ключ или оставьте включённым автономный режим',serverHelp:'Ключ остаётся в этом браузере',checkServer:'Проверить ключ Gemini',apiBadgeReady:'GEMINI ГОТОВ',apiBadgeDemo:'ДЕМО ГОТОВО',apiBadgeOffline:'НУЖЕН КЛЮЧ'});
Object.assign(TRANSLATIONS.kk,{optional:'ҚАЛАУ БОЙЫНША',serverChecking:'Автономды режим дайын',serverReady:'Gemini сұрауға дайын',serverMissingKey:'Gemini үшін жеке API кілті қажет',serverOffline:'Автономды демо режимі',serverOfflineHelp:'Жеке API кілтін енгізіңіз немесе автономды режимді қосулы қалдырыңыз',serverHelp:'Кілт осы браузерде қалады',checkServer:'Gemini кілтін тексеру',apiBadgeReady:'GEMINI ДАЙЫН',apiBadgeDemo:'ДЕМО ДАЙЫН',apiBadgeOffline:'КІЛТ ҚАЖЕТ'});
Object.assign(TRANSLATIONS.en,{optional:'OPTIONAL',serverChecking:'Autonomous mode is ready',serverReady:'Gemini is ready for a request',serverMissingKey:'Gemini requires your API key',serverOffline:'Autonomous demo mode',serverOfflineHelp:'Enter your own API key or keep autonomous mode enabled',serverHelp:'The key stays in this browser',checkServer:'Check Gemini key',apiBadgeReady:'GEMINI READY',apiBadgeDemo:'DEMO READY',apiBadgeOffline:'KEY NEEDED'});
Object.assign(TRANSLATIONS.ru,{apiKeyLabel:'Gemini API Key',apiKeyPlaceholder:'Вставьте свой Gemini API Key',apiKeyNote:'Ключ хранится только в этом браузере. Для публичной демонстрации рекомендуем автономный режим.',directKeyReady:'Ключ Gemini введён',directKeyDetail:'Запрос к Gemini отправится только после вашего действия',demoReady:'ДЕМО РЕЖИМ',serverMissingKey:'Для Gemini нужен ваш API-ключ',serverOffline:'Gemini не подключён',serverOfflineHelp:'Введите собственный API-ключ или оставьте включённым автономный режим',serverHelp:'Ключ остаётся в этом браузере',checkServer:'Проверить ключ Gemini',liveWeatherLoading:'Open-Meteo · загружается текущая погода…',liveWeatherReady:'Open-Meteo · обновлено',liveWeatherOffline:'Open-Meteo недоступен · показан демо-сценарий',liveWeatherScenario:'Выбран учебный погодный сценарий',webglTitle:'3D-сцена недоступна',webglDescription:'В этом браузере WebGL отключён или не поддерживается. Включите аппаратное ускорение либо откройте сайт в современном браузере. Панель управления остаётся доступна.',turnaround:'ВРЕМЯ ОБСЛУЖИВАНИЯ · TURNAROUND',cgMetric:'ЦЕНТРОВКА · MAC %',fuelSaving:'ЭКОНОМИЯ АВИАТОПЛИВА',balanced:'БАЛАНС В НОРМЕ',unbalanced:'ТРЕБУЕТ КОРРЕКЦИИ',efficiencyPending:'после AI-расчёта',efficiencyResult:'сокращение расчётного времени',fuelResult:'расчётная экономия'});
Object.assign(TRANSLATIONS.kk,{apiKeyLabel:'Gemini API кілті',apiKeyPlaceholder:'Gemini API кілтін енгізіңіз',apiKeyNote:'Кілт тек осы браузерде сақталады. Ашық көрсетілім үшін автономды режимді қолданған жөн.',directKeyReady:'Gemini кілті енгізілді',directKeyDetail:'Gemini сұрауы тек өзіңіз жібергенде орындалады',demoReady:'ДЕМО РЕЖИМІ',serverMissingKey:'Gemini үшін жеке API кілті қажет',serverOffline:'Gemini қосылмаған',serverOfflineHelp:'Жеке API кілтін енгізіңіз немесе автономды режимді қосулы қалдырыңыз',serverHelp:'Кілт осы браузерде қалады',checkServer:'Gemini кілтін тексеру',liveWeatherLoading:'Open-Meteo · ағымдағы ауа райы жүктелуде…',liveWeatherReady:'Open-Meteo · жаңартылды',liveWeatherOffline:'Open-Meteo қолжетімсіз · демо сценарийі көрсетілді',liveWeatherScenario:'Оқу ауа райы сценарийі таңдалды',webglTitle:'3D көрінісі қолжетімсіз',webglDescription:'Бұл браузерде WebGL өшірулі немесе қолдау көрсетілмейді. Аппараттық жеделдетуді қосыңыз немесе заманауи браузерді ашыңыз. Басқару панелі қолжетімді болып қалады.',turnaround:'ҚЫЗМЕТ КӨРСЕТУ УАҚЫТЫ · TURNAROUND',cgMetric:'ОРТАЛЫҚТАНДЫРУ · MAC %',fuelSaving:'ӘУЕ ОТЫНЫН ҮНЕМДЕУ',balanced:'ТЕПЕ-ТЕҢДІК ҚАЛЫПТЫ',unbalanced:'ТҮЗЕТУ ҚАЖЕТ',efficiencyPending:'AI есебінен кейін',efficiencyResult:'есептік уақыттың қысқаруы',fuelResult:'есептік үнем'});
Object.assign(TRANSLATIONS.en,{apiKeyLabel:'Gemini API Key',apiKeyPlaceholder:'Enter your Gemini API Key',apiKeyNote:'The key is stored in this browser only. Autonomous demo mode is recommended for public demos.',directKeyReady:'Gemini key entered',directKeyDetail:'Gemini is called only when you submit a request',demoReady:'DEMO MODE',serverMissingKey:'Gemini requires your API key',serverOffline:'Gemini is not connected',serverOfflineHelp:'Enter your own API key or keep autonomous mode enabled',serverHelp:'The key stays in this browser',checkServer:'Check Gemini key',liveWeatherLoading:'Open-Meteo · loading current weather…',liveWeatherReady:'Open-Meteo · updated',liveWeatherOffline:'Open-Meteo unavailable · showing demo scenario',liveWeatherScenario:'Training weather scenario selected',webglTitle:'3D scene unavailable',webglDescription:'WebGL is disabled or unsupported in this browser. Enable hardware acceleration or open this site in a modern browser. The control panel is still available.',turnaround:'TURNAROUND TIME',cgMetric:'LOAD BALANCE · MAC %',fuelSaving:'AVIATION FUEL SAVINGS',balanced:'BALANCE WITHIN RANGE',unbalanced:'CORRECTION NEEDED',efficiencyPending:'after AI calculation',efficiencyResult:'estimated time reduction',fuelResult:'estimated savings'});
Object.assign(TRANSLATIONS.ru,{optional:'ПО ЖЕЛАНИЮ',refreshWeather:'Обновить погоду',liveWeatherAt:'обновлено'});
Object.assign(TRANSLATIONS.kk,{optional:'ҚАЛАУ БОЙЫНША',refreshWeather:'Ауа райын жаңарту',liveWeatherAt:'жаңартылды'});
Object.assign(TRANSLATIONS.en,{optional:'OPTIONAL',refreshWeather:'Refresh weather',liveWeatherAt:'updated'});
Object.assign(TRANSLATIONS.ru,{hubTitle:'Воздушные коридоры и хабы РК',hubTag:'ЕВРОПА · АЗИЯ',europe:'ЕВРОПА',kazakhstan:'КАЗАХСТАН',asia:'АЗИЯ',airportGroup:'Аэропорты Казахстана',routeOrigin:'Аэропорт вылета',routeDestination:'Аэропорт назначения',terminalLoad:'Терминал',freightStatus:'Приём грузов',receivingOpen:'Приём открыт',receivingBusy:'Высокая загрузка',receivingLimited:'Приём ограничен',routeSameHub:'Выберите разные аэропорты.',flightTime:'Время полёта',corridorLoad:'Загрузка коридора',routeDistance:'Расстояние',routeProposed:'Маршрут рассчитан',routeAssigned:'Рейс назначен',assignRoute:'Проверить ТО и назначить рейс ИИ',maintenanceReady:'Борт исправен · допущен к вылету',maintenanceDue:'Требуется плановый осмотр — замена борта ИИ',maintenanceReplacement:'ИИ назначил резервный борт',maintenanceBlocked:'Нет доступного борта с допуском на этот маршрут',maintenanceRemaining:'До ТО',hoursShort:'ч',minutesShort:'мин',airportAria:'Выбрать аэропорт назначения',routeFlight:'Рейс KZ 214',lsRoute:'Маршрут',lsFlightTime:'Время полёта',lsCorridorLoad:'Коридор',statusLabel:'Статус'});
Object.assign(TRANSLATIONS.kk,{hubTitle:'ҚР әуе дәліздері мен хабтары',hubTag:'ЕУРОПА · АЗИЯ',europe:'ЕУРОПА',kazakhstan:'ҚАЗАҚСТАН',asia:'АЗИЯ',airportGroup:'Қазақстан әуежайлары',routeOrigin:'Ұшу әуежайы',routeDestination:'Баратын әуежай',terminalLoad:'Терминал',freightStatus:'Жүк қабылдау',receivingOpen:'Қабылдау ашық',receivingBusy:'Жүктеме жоғары',receivingLimited:'Қабылдау шектеулі',routeSameHub:'Әртүрлі әуежайларды таңдаңыз.',flightTime:'Ұшу уақыты',corridorLoad:'Дәліз жүктемесі',routeDistance:'Қашықтық',routeProposed:'Бағыт есептелді',routeAssigned:'Рейс тағайындалды',assignRoute:'ТҚ тексеріп, ЖИ рейсті тағайындасын',maintenanceReady:'Әуе кемесі жарамды · ұшуға рұқсат',maintenanceDue:'Жоспарлы тексеріс қажет — ЖИ әуе кемесін ауыстырады',maintenanceReplacement:'ЖИ резервтік әуе кемесін тағайындады',maintenanceBlocked:'Бұл бағытқа рұқсаты бар әуе кемесі жоқ',maintenanceRemaining:'ТҚ-ға дейін',hoursShort:'сағ',minutesShort:'мин',airportAria:'Баратын әуежайды таңдау',routeFlight:'KZ 214 рейсі',lsRoute:'Бағыт',lsFlightTime:'Ұшу уақыты',lsCorridorLoad:'Дәліз',statusLabel:'Күйі'});
Object.assign(TRANSLATIONS.en,{hubTitle:'Kazakhstan air corridors & hubs',hubTag:'EUROPE · ASIA',europe:'EUROPE',kazakhstan:'KAZAKHSTAN',asia:'ASIA',airportGroup:'Kazakhstan airports',routeOrigin:'Departure airport',routeDestination:'Destination airport',terminalLoad:'Terminal',freightStatus:'Cargo receiving',receivingOpen:'Receiving open',receivingBusy:'High demand',receivingLimited:'Receiving limited',routeSameHub:'Choose two different airports.',flightTime:'Flight time',corridorLoad:'Corridor load',routeDistance:'Distance',routeProposed:'Route calculated',routeAssigned:'Flight assigned',assignRoute:'Check maintenance & assign with AI',maintenanceReady:'Aircraft serviceable · cleared for departure',maintenanceDue:'Scheduled inspection due — AI aircraft replacement',maintenanceReplacement:'AI assigned a reserve aircraft',maintenanceBlocked:'No cleared aircraft is available for this route',maintenanceRemaining:'Until maintenance',hoursShort:'h',minutesShort:'min',airportAria:'Select destination airport',routeFlight:'Flight KZ 214',lsRoute:'Route',lsFlightTime:'Flight time',lsCorridorLoad:'Corridor',statusLabel:'Status'});
const I18N_TARGETS = {
  active:['.live-status','first'], help:['#help-button','aria-label'], helpTitle:['#help-button','title'], airport:['.scene-heading .eyebrow','text'], stand:['.scene-heading p','text'], weather:['.scene-weather small','text'], urgent:['.scene-legend span:nth-child(1)','first'], standard:['.scene-legend span:nth-child(2)','first'], route:['.scene-legend span:nth-child(3)','first'], camera:['.view-switcher','aria-label'], overview:['.view-button[data-view="overview"]','text'], holdsView:['.view-button[data-view="cargo"]','text'], gps:['.view-button[data-view="gps"]','text'], zoomIn:['#zoom-in','aria-label'], zoomOut:['#zoom-out','aria-label'], hint:['.scene-hint','last'], loading:['#scene-loader span:last-child','text'], coordinates:['.viewport-footer span:nth-child(2)','first'], simulation:['.viewport-footer span:nth-child(3)','first'], idle:['#sim-state','text'], dispatcher:['.control-panel','aria-label'], ops:['.panel-title-row .eyebrow','text'], dispatcherTitle:['.panel-title-row h2','text'], intro:['.panel-intro','text'], gemini:['.api-section .section-heading h3','text'], optional:['.optional-label','text'], enterKey:['#api-key','placeholder'], apiKeyLabel:['[data-api-key-label]','text'], apiKeyNote:['[data-api-key-note]','text'], showKey:['#toggle-key','aria-label'], demo:['.demo-toggle strong','text'], demoHelp:['.demo-toggle small','text'], scenario:['.scenario-section .section-heading h3','text'], choose:['.scenario-section>.field-label','text'], extra:['.prompt-label','first'], optional2:['.prompt-label span','text'], promptHint:['#prompt-input','placeholder'], analyze:['#run-analysis span:nth-child(2)','text'], balance:['.balance-section .section-heading h3','text'], center:['.cg-summary>span','first'], aftZone:['.cg-zones span:nth-child(1)','text'], safeZone:['.cg-zones span:nth-child(2)','text'], frontZone:['.cg-zones span:nth-child(3)','text'], frontHold:['.hold-row:nth-of-type(1) .hold-label b','text'], aftHold:['.hold-row:nth-of-type(3) .hold-label b','text'], autoBalance:['#auto-balance','first'], loadFront:['#load-front','last'], loadAft:['#load-aft','last'], fleet:['.fleet-section .section-heading h3','text'], overviewButton:['#fleet-refresh','text'], tug:['.fleet-item[data-object="tug"] b','text'], model:['.model-section .section-heading h3','text'], visualization:['.model-type','text'], upload:['.upload-button b','text'], uploadHelp:['.upload-button small','text'], prototype:['.panel-footer span:last-child','first'], xray:['#xray-toggle [data-mode-label]','text'], reset:['#reset-scene span','text']
};
function setTarget(key,value){const [selector,mode]=I18N_TARGETS[key]||[];if(!selector)return;const element=document.querySelector(selector);if(!element)return;if(mode==='text')element.textContent=value;else if(mode==='placeholder'||mode==='title'||mode==='aria-label')element.setAttribute(mode,value);else{const nodes=[...element.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE);if(mode==='first'&&nodes[0])nodes[0].nodeValue=` ${value} `;if(mode==='last'&&nodes.at(-1))nodes.at(-1).nodeValue=` ${value} `;}}
function t(key){return TRANSLATIONS[language][key]??TRANSLATIONS.ru[key]??key;}
const WAREHOUSE_TEXT={
  ru:{title:'Интеллектуальная сортировка AWB',tag:'СКЛАД · РЕЙСЫ',intro:'Примите партию по электронной накладной, распределите её по зонам и сформируйте загрузочную ведомость.',awbLabel:'Номер электронной накладной AWB',awbPlaceholder:'Например, 999-12345675',cargoLabel:'Тип груза в партии',quantityLabel:'Количество ULD',types:['Стандартный e-commerce','Фармацевтика · +2…+8 °C','Опасный груз · Dangerous Goods'],sortButton:'Автосортировка ИИ',sorting:'ИИ распределяет партию…',delayButton:'Задержка стыковочного рейса (погодные условия)',accepted:'AWB принята и партия отсортирована',awb:'AWB',count:'ULD',zone:'Зона склада',hold:'План загрузки',flight:'Рейс',status:'Статус',ecommerce:'E-commerce · приоритетная сортировка',pharma:'Холодовая зона · +2…+8 °C',dangerous:'Изолированная зона · Dangerous Goods',front:'Передний отсек · Hold 1',aft:'Задний отсек · Hold 2',priority:'Срочный транзит',standard:'Стандартный транзит',queued:'Готово к загрузке',rerouted:'Перенаправлено до посадки',specialSlot:'Отклонён · требуется спецслот',loadsheet:'ЗАГРУЗОЧНАЯ ВЕДОМОСТЬ · LOADSHEET',batchCount:'Позиций в накладной',allCount:'Всего ULD',unknownType:'Неизвестный тип груза',invalidQuantity:'Введите количество ULD от 1 до 12.',delayTitle:'Погодная задержка: план транзита обновлён',delayEmpty:'Сначала отсортируйте хотя бы одну партию срочного транзитного груза.',delaySummary:'Срочные партии перенаправлены на ближайший альтернативный рейс до посадки борта.',alternative:'Ближайший альтернативный рейс KZ 218 · вылет через 42 мин',transit:'Срочный транзит',manifestNote:'Учебная модель: зоны, рейсы и тайминги показаны для демонстрации алгоритма.'},
  kk:{title:'AWB интеллектуалды сұрыптау',tag:'ҚОЙМА · РЕЙСТЕР',intro:'Электрондық жүкқұжат бойынша партияны қабылдап, қойма аймақтарына бөліп, тиеу ведомосын жасаңыз.',awbLabel:'AWB электрондық жүкқұжатының нөмірі',awbPlaceholder:'Мысалы, 999-12345675',cargoLabel:'Партиядағы жүк түрі',quantityLabel:'ULD саны',types:['Стандартты e-commerce','Фармацевтика · +2…+8 °C','Қауіпті жүк · Dangerous Goods'],sortButton:'ЖИ арқылы сұрыптау',sorting:'ЖИ жүкті бөліп жатыр…',delayButton:'Түйісу рейсінің кешігуі (ауа райы)',accepted:'AWB қабылданып, жүк сұрыпталды',awb:'AWB',count:'ULD',zone:'Қойма аймағы',hold:'Тиеу жоспары',flight:'Рейс',status:'Күйі',ecommerce:'E-commerce · басым сұрыптау',pharma:'Суық аймақ · +2…+8 °C',dangerous:'Оқшауланған аймақ · Dangerous Goods',front:'Алдыңғы бөлім · Hold 1',aft:'Артқы бөлім · Hold 2',priority:'Шұғыл транзит',standard:'Стандартты транзит',queued:'Тиеуге дайын',rerouted:'Ұшақ қонбай тұрып ауыстырылды',specialSlot:'Қабылданбады · арнайы слот қажет',loadsheet:'ТИЕУ ВЕДОМОСЫ · LOADSHEET',batchCount:'Жүкқұжаттағы орындар',allCount:'Барлық ULD',unknownType:'Жүк түрі белгісіз',invalidQuantity:'ULD санын 1 мен 12 аралығында енгізіңіз.',delayTitle:'Ауа райына байланысты кешігу: транзит жоспары жаңартылды',delayEmpty:'Алдымен кемінде бір шұғыл транзит партиясын сұрыптаңыз.',delaySummary:'Шұғыл партиялар ұшақ қонбай тұрып ең жақын балама рейске ауыстырылды.',alternative:'Ең жақын балама рейс KZ 218 · 42 минуттан кейін',transit:'Шұғыл транзит',manifestNote:'Оқу үлгісі: аймақтар, рейстер және уақыт алгоритмді көрсету үшін берілген.'},
  en:{title:'Intelligent AWB sorting',tag:'WAREHOUSE · FLIGHTS',intro:'Receive an e-AWB batch, route it to warehouse zones, and prepare a loading manifest.',awbLabel:'Electronic air waybill number',awbPlaceholder:'For example, 999-12345675',cargoLabel:'Shipment type',quantityLabel:'ULD quantity',types:['Standard e-commerce','Pharmaceutical · +2…+8 °C','Dangerous Goods'],sortButton:'AI auto-sort',sorting:'AI is routing the shipment…',delayButton:'Connecting flight delay (weather conditions)',accepted:'AWB accepted and shipment sorted',awb:'AWB',count:'ULD',zone:'Warehouse zone',hold:'Load plan',flight:'Flight',status:'Status',ecommerce:'E-commerce · priority sorting',pharma:'Cold-chain zone · +2…+8 °C',dangerous:'Isolated zone · Dangerous Goods',front:'Forward hold · Hold 1',aft:'Aft hold · Hold 2',priority:'Urgent transit',standard:'Standard transit',queued:'Ready for loading',rerouted:'Rerouted before aircraft arrival',specialSlot:'Rejected · special slot required',loadsheet:'LOADING MANIFEST · LOADSHEET',batchCount:'Lines in AWB',allCount:'Total ULDs',unknownType:'Unknown cargo type',invalidQuantity:'Enter a ULD quantity from 1 to 12.',delayTitle:'Weather delay: transit plan updated',delayEmpty:'Sort at least one urgent transit shipment first.',delaySummary:'Urgent shipments were rerouted to the nearest alternative flight before the aircraft arrives.',alternative:'Nearest alternative flight KZ 218 · departs in 42 min',transit:'Urgent transit',manifestNote:'Training simulation: zones, flights and timings illustrate the routing algorithm.'}
};
// Строки терминального Computer Vision хранятся в основном словаре интерфейса,
// чтобы переключатель языка обновлял и новый модуль приёма грузов.
Object.assign(TRANSLATIONS.ru,{terminal:{title:'Терминал: AWB, рентген-контроль и Computer Vision',tag:'ПРИЁМ ГРУЗА',intro:'Смоделируйте приём одной грузовой единицы. Проверка формирует AWB и добавляет допущенный груз в очередь погрузки.',typeLabel:'Тип груза для сканирования',ecommerce:'Стандартный e-commerce',pharma:'Фармацевтика · +4 °C',dangerous:'Опасный груз · Dangerous Goods',tempTest:'Смоделировать отклонение температуры фармгруза',scanButton:'Сканировать новый груз (Computer Vision)',cardTitle:'РЕЗУЛЬТАТ СКАНИРОВАНИЯ · AWB',dimensions:'Габариты',mass:'Масса',xray:'Рентген-контроль',passed:'Допущен к рейсу',dangerFlag:'Опасный груз · требуется спецслот',temperature:'Температурный режим',tempNormal:'Норма · рефрижератор не требуется',tempReefer:'Требуется рефрижератор',vision:'Computer Vision · габариты распознаны',gateReady:'Сканер: груз допущен',gateDanger:'Сканер: опасный груз · спецслот',unit:'кг'}});
Object.assign(TRANSLATIONS.kk,{terminal:{title:'Терминал: AWB, рентген-бақылау және Computer Vision',tag:'ЖҮКТІ ҚАБЫЛДАУ',intro:'Бір жүк бірлігін қабылдауды модельдеңіз. Тексеру AWB жасап, рұқсат етілген жүкті тиеу кезегіне қосады.',typeLabel:'Сканерлеуге арналған жүк түрі',ecommerce:'Стандартты e-commerce',pharma:'Фармацевтика · +4 °C',dangerous:'Қауіпті жүк · Dangerous Goods',tempTest:'Фармацевтикалық жүктің температура ауытқуын модельдеу',scanButton:'Жаңа жүкті сканерлеу (Computer Vision)',cardTitle:'СКАНЕРЛЕУ НӘТИЖЕСІ · AWB',dimensions:'Өлшемдері',mass:'Массасы',xray:'Рентген-бақылау',passed:'Рейске рұқсат етілді',dangerFlag:'Қауіпті жүк · арнайы слот қажет',temperature:'Температура режимі',tempNormal:'Қалыпты · рефрижератор қажет емес',tempReefer:'Рефрижератор қажет',vision:'Computer Vision · өлшемдері анықталды',gateReady:'Сканер: жүк рұқсат етілді',gateDanger:'Сканер: қауіпті жүк · арнайы слот',unit:'кг'}});
Object.assign(TRANSLATIONS.en,{terminal:{title:'Terminal: AWB, X-Ray screening & Computer Vision',tag:'CARGO INTAKE',intro:'Simulate intake for one cargo unit. Screening creates an AWB and queues cleared freight for loading.',typeLabel:'Cargo type to scan',ecommerce:'Standard e-commerce',pharma:'Pharmaceutical · +4 °C',dangerous:'Dangerous Goods',tempTest:'Simulate a pharmaceutical temperature excursion',scanButton:'Scan new cargo (Computer Vision)',cardTitle:'SCAN RESULT · AWB',dimensions:'Dimensions',mass:'Mass',xray:'X-Ray screening',passed:'Cleared for flight',dangerFlag:'Dangerous cargo · special slot required',temperature:'Temperature control',tempNormal:'In range · reefer not required',tempReefer:'Reefer required',vision:'Computer Vision · dimensions recognized',gateReady:'Scanner: cargo cleared',gateDanger:'Scanner: dangerous cargo · special slot',unit:'kg'}});
Object.assign(TRANSLATIONS.ru,{loadsheetButton:'Сформировать Loadsheet (Жүктеу картасы)',safetyTitle:'Регламент безопасности перрона',safetyTag:'≤ 20 КМ/Ч',speedLabel:'Скорость спецтехники',applySpeed:'Применить',extraFleetTitle:'Дополнительная техника на перроне',stairs:'Пассажирский трап',belt:'Багажный ленточный транспортёр',deicing:'Машина противообледенительной обработки',loadsheetKicker:'ДОКУМЕНТ РЕЙСА',loadsheetTitle:'Загрузочная ведомость рейса',printPdf:'Печать / Сохранить PDF',close:'Закрыть',lsFlight:'Рейс',lsAircraft:'Воздушное судно',lsType:'Тип ULD',lsHold:'Грузовой отсек',lsSlot:'Слот',lsWeight:'Масса, т',lsTotal:'Итоговый вес',lsMac:'Расчётный индекс MAC',lsEmpty:'На борту пока нет контейнеров. Загрузите ULD, чтобы сформировать ведомость.',lsPriority:'Приоритетный транзит · выгрузить первым',lsStandard:'Стандартный груз',lsHoldFront:'Cargo Hold 1 · передний',lsHoldAft:'Cargo Hold 2 · задний',priorityPlaced:'Срочный транзит размещён первым: Cargo Hold 1 · Slot A1.',safetyFuelWarning:'Заправка и погрузка не могут выполняться одновременно. Заправка поставлена в очередь до завершения погрузки.',safetyLoadWarning:'Идёт заправка топливом. Погрузка поставлена в безопасную очередь до возвращения тягача.',safetySpeedWarning:'Скорость выше регламента 20 км/ч. Скорость автоматически ограничена до 20 км/ч.',safetyQueueStarted:'Безопасная очередь операций продолжена.'});
Object.assign(TRANSLATIONS.kk,{loadsheetButton:'Жүктеу картасын (Loadsheet) жасау',safetyTitle:'Перрон қауіпсіздігі регламенті',safetyTag:'≤ 20 КМ/САҒ',speedLabel:'Арнайы техниканың жылдамдығы',applySpeed:'Қолдану',extraFleetTitle:'Перрондағы қосымша техника',stairs:'Жолаушылар трапы',belt:'Жүк тасымалдау конвейері',deicing:'Мұздануға қарсы өңдеу көлігі',loadsheetKicker:'ӘУЕ РЕЙСІ ҚҰЖАТЫ',loadsheetTitle:'Рейстің жүк ведомосы',printPdf:'Басып шығару / PDF сақтау',close:'Жабу',lsFlight:'Рейс',lsAircraft:'Әуе кемесі',lsType:'ULD түрі',lsHold:'Жүк бөлімі',lsSlot:'Слот',lsWeight:'Массасы, т',lsTotal:'Жалпы салмақ',lsMac:'Есептік MAC индексі',lsEmpty:'Бортта контейнер жоқ. Ведомос жасау үшін ULD жүктеңіз.',lsPriority:'Басым транзит · алдымен түсіру',lsStandard:'Стандартты жүк',lsHoldFront:'Cargo Hold 1 · алдыңғы',lsHoldAft:'Cargo Hold 2 · артқы',priorityPlaced:'Шұғыл транзит бірінші орналастырылды: Cargo Hold 1 · Slot A1.',safetyFuelWarning:'Жанармай құю мен тиеуді қатар орындауға болмайды. Тиеу аяқталғанша жанармай құю кезекке қойылды.',safetyLoadWarning:'Жанармай құю жүріп жатыр. Тартқыш қайтқанша тиеу қауіпсіз кезекке қойылды.',safetySpeedWarning:'Жылдамдық 20 км/сағ регламентінен жоғары. Жылдамдық автоматты түрде 20 км/сағ-қа шектелді.',safetyQueueStarted:'Қауіпсіз операциялар кезегі жалғасты.'});
Object.assign(TRANSLATIONS.en,{loadsheetButton:'Generate Loadsheet (Жүктеу картасы)',safetyTitle:'Apron Safety Rules',safetyTag:'≤ 20 KM/H',speedLabel:'Ground equipment speed',applySpeed:'Apply',extraFleetTitle:'Additional apron equipment',stairs:'Passenger boarding stairs',belt:'Baggage belt conveyor',deicing:'De-icing truck',loadsheetKicker:'FLIGHT DOCUMENT',loadsheetTitle:'Flight Loadsheet',printPdf:'Print / Save PDF',close:'Close',lsFlight:'Flight',lsAircraft:'Aircraft',lsType:'ULD type',lsHold:'Cargo hold',lsSlot:'Slot',lsWeight:'Mass, t',lsTotal:'Total cargo mass',lsMac:'Estimated MAC index',lsEmpty:'No containers are onboard. Load ULDs to generate the manifest.',lsPriority:'Priority transit · unload first',lsStandard:'Standard cargo',lsHoldFront:'Cargo Hold 1 · forward',lsHoldAft:'Cargo Hold 2 · aft',priorityPlaced:'Urgent transit cargo assigned first: Cargo Hold 1 · Slot A1.',safetyFuelWarning:'Refueling and cargo loading cannot run at the same time. Refueling is queued until loading is complete.',safetyLoadWarning:'Refueling is active. Cargo loading is queued until the tug returns.',safetySpeedWarning:'Speed exceeds the 20 km/h apron limit. It has been automatically capped at 20 km/h.',safetyQueueStarted:'The safe operation queue has resumed.'});
Object.assign(TRANSLATIONS.ru,{safetySpeedApplied:'Скорость техники обновлена.'});
Object.assign(TRANSLATIONS.kk,{safetySpeedApplied:'Арнайы техниканың жылдамдығы жаңартылды.'});
Object.assign(TRANSLATIONS.en,{safetySpeedApplied:'Ground equipment speed updated.'});
Object.assign(TRANSLATIONS.ru.terminal,{standard:'Стандартный груз'});
Object.assign(TRANSLATIONS.kk.terminal,{standard:'Стандартты жүк'});
Object.assign(TRANSLATIONS.en.terminal,{standard:'Standard cargo'});
Object.assign(TRANSLATIONS.ru,{dispatcherMode:'Режим диспетчера (Симуляция)',trainerMode:'Режим тренажёра (Обучение студентов)',trainingTask:'ПРАКТИЧЕСКАЯ ЗАДАЧА',trainerTitle:'Тренажёр авиационного колледжа',newTask:'Новая задача',taskWaiting:'Выберите «Новая задача», чтобы начать тренировку.',scoreLabel:'Оценка выполнения',taskA:'Примите 3 контейнера: 1 фармацевтический при +4°C и 2 стандартных. Проведите каждый через рентген-контроль, загрузите в отсеки, удержите MAC в диапазоне 18–32% и отправьте погрузчик по регламенту.',taskB:'Примите 3 контейнера: 1 срочный e-commerce, 1 фармацевтический при +4°C и 1 стандартный. Проведите каждый через X-Ray, поместите срочный транзит в Cargo Hold 1 · Slot A1, проверьте MAC 18–32% и отправьте погрузчик, не превышая 20 км/ч.',fbScan:'Примите контейнеры требуемых типов через сканер AWB и X-Ray.',fbType:'Состав партии не совпадает с заданием: проверьте типы и количество.',fbXray:'Есть груз, не прошедший X-Ray, либо ещё не проверенный груз.',fbPharma:'Проверьте фармгруз: температура должна быть от +2 до +8°C.',fbLoad:'Загрузите требуемое число контейнеров на борт.',fbMac:'Центровка вне учебного диапазона 18–32% MAC.',fbPriority:'Срочный e-commerce контейнер должен занять Cargo Hold 1 · Slot A1.',fbDispatch:'Отправьте High-Loader к борту и дождитесь завершения маршрута.',fbSpeed:'Нарушение скорости: на перроне допускается не более 20 км/ч.',fbFuel:'Заправка и погрузка были запрошены одновременно; соблюдайте безопасную очередность.',fbPerfect:'Все критерии выполнены. Отличная работа!',fbNoTask:'Начните задачу кнопкой «Новая задача».',fbExtraCargo:'В партию добавлены лишние контейнеры; сверяйтесь с заданием.'});
Object.assign(TRANSLATIONS.kk,{dispatcherMode:'Диспетчер режимі (Симуляция)',trainerMode:'Тренажёр режимі (Студенттерді оқыту)',trainingTask:'ПРАКТИКАЛЫҚ ТАПСЫРМА',trainerTitle:'Авиациялық колледж тренажёры',newTask:'Жаңа тапсырма',taskWaiting:'Жаттығуды бастау үшін «Жаңа тапсырма» түймесін басыңыз.',scoreLabel:'Орындау бағасы',taskA:'3 контейнер қабылдаңыз: +4°C температурадағы 1 фармацевтикалық және 2 стандартты жүк. Әрқайсын рентген-бақылаудан өткізіп, бөлімдерге тиеңіз, MAC көрсеткішін 18–32% аралығында ұстаңыз және тиегішті регламентке сай жіберіңіз.',taskB:'3 контейнер қабылдаңыз: 1 шұғыл e-commerce, +4°C температурадағы 1 фармацевтикалық және 1 стандартты жүк. X-Ray тексеруінен өткізіп, шұғыл транзитті Cargo Hold 1 · Slot A1 ұясына орналастырыңыз, MAC 18–32% екенін тексеріп, тиегішті 20 км/сағ шегінен асырмай жіберіңіз.',fbScan:'AWB және X-Ray сканері арқылы тапсырмада көрсетілген жүк түрлері мен санын қабылдаңыз.',fbType:'Партия құрамы тапсырмаға сәйкес емес: жүк түрлері мен санын тексеріңіз.',fbXray:'X-Ray тексеруінен өтпеген немесе әлі тексерілмеген жүк бар.',fbPharma:'Фармацевтикалық жүктің температурасын +2…+8°C аралығында ұстаңыз.',fbLoad:'Қажетті контейнер санын бортқа тиеңіз.',fbMac:'Центровка оқу диапазонынан тыс: MAC 18–32% болуы керек.',fbPriority:'Шұғыл e-commerce контейнерін Cargo Hold 1 · Slot A1 ұясына қойыңыз.',fbDispatch:'High-Loader тиегішін бортқа жіберіп, маршруттың аяқталуын күтіңіз.',fbSpeed:'Жылдамдық регламенті бұзылды: перронда 20 км/сағ-тан аспау керек.',fbFuel:'Жанармай құю мен тиеу қатар сұралды; қауіпсіз кезектілікті сақтаңыз.',fbPerfect:'Барлық талап орындалды. Жарайсыз!',fbNoTask:'«Жаңа тапсырма» түймесімен бастаңыз.',fbExtraCargo:'Партияға артық контейнер қосылған; тапсырма талаптарын тексеріңіз.'});
Object.assign(TRANSLATIONS.en,{dispatcherMode:'Dispatcher Mode (Simulation)',trainerMode:'Training Mode (Student Learning)',trainingTask:'PRACTICAL EXERCISE',trainerTitle:'Aviation College Trainer',newTask:'New task',taskWaiting:'Select “New task” to begin training.',scoreLabel:'Task score',taskA:'Receive 3 containers: 1 pharmaceutical shipment at +4°C and 2 standard shipments. Pass each through X-Ray, load them into the holds, keep MAC between 18–32%, and dispatch a loader within apron rules.',taskB:'Receive 3 containers: 1 urgent e-commerce, 1 pharmaceutical at +4°C, and 1 standard shipment. X-Ray screen them, place urgent transit cargo in Cargo Hold 1 · Slot A1, check MAC is 18–32%, and dispatch a loader without exceeding 20 km/h.',fbScan:'Scan the required cargo types and quantities through AWB and X-Ray intake.',fbType:'The shipment mix does not match the task. Check the cargo types and quantities.',fbXray:'At least one shipment has not passed X-Ray or is not screened yet.',fbPharma:'Keep pharmaceutical cargo between +2 and +8°C.',fbLoad:'Load the required number of containers onto the aircraft.',fbMac:'Load balance is outside the training target of 18–32% MAC.',fbPriority:'The urgent e-commerce container must occupy Cargo Hold 1 · Slot A1.',fbDispatch:'Send a High-Loader to the aircraft and let its route complete.',fbSpeed:'Speed rule breached: apron equipment must stay at or below 20 km/h.',fbFuel:'Refueling and loading were requested at the same time. Follow the safe sequence.',fbPerfect:'All criteria met. Excellent work!',fbNoTask:'Start by selecting “New task”.',fbExtraCargo:'The shipment has extra containers. Check the task requirements.'});
Object.assign(TRANSLATIONS.ru,{weatherTitle:'Метеорадар и погодные условия',weatherTag:'METAR · LIVE',weatherModeLabel:'Погодный сценарий',weatherClear:'Ясно (+18°C, ветер 4 м/с)',weatherStorm:'Боковой ветер и гроза (18 м/с)',weatherSnow:'Снегопад и обледенение (-7°C)',windDirectionLabel:'Направление ветра',windSpeedLabel:'Скорость ветра',runwayFrictionLabel:'Коэффициент сцепления ВПП',weatherTemperatureLabel:'Температура воздуха',windShort:'ВЕТЕР',weatherStormNotice:'Боковой ветер и гроза: стыковочный рейс задержан. Транзитные грузы перенаправлены на следующий доступный борт.',weatherSnowNotice:'Снегопад и обледенение: сцепление ВПП снижено. De-icing truck выехал к самолёту перед вылетом.'});
Object.assign(TRANSLATIONS.kk,{weatherTitle:'Метеорадар және ауа райы жағдайлары',weatherTag:'METAR · LIVE',weatherModeLabel:'Ауа райы сценарийі',weatherClear:'Ашық (+18°C, жел 4 м/с)',weatherStorm:'Бүйірлік жел және найзағай (18 м/с)',weatherSnow:'Қар және мұздану (-7°C)',windDirectionLabel:'Жел бағыты',windSpeedLabel:'Жел жылдамдығы',runwayFrictionLabel:'ҰҚЖ ілінісу коэффициенті',weatherTemperatureLabel:'Ауа температурасы',windShort:'ЖЕЛ',weatherStormNotice:'Бүйірлік жел мен найзағайға байланысты түйісу рейсі кешіктірілді. Транзит жүктері келесі қолжетімді рейске ауыстырылды.',weatherSnowNotice:'Қар мен мұздану: ҰҚЖ ілінісуі төмендеді. Ұшар алдында De-icing truck ұшаққа жіберілді.'});
Object.assign(TRANSLATIONS.en,{weatherTitle:'Weather Radar & Conditions',weatherTag:'METAR · LIVE',weatherModeLabel:'Weather scenario',weatherClear:'Clear (+18°C, wind 4 m/s)',weatherStorm:'Crosswind & thunderstorm (18 m/s)',weatherSnow:'Snowfall & icing (-7°C)',windDirectionLabel:'Wind direction',windSpeedLabel:'Wind speed',runwayFrictionLabel:'Runway friction coefficient',weatherTemperatureLabel:'Air temperature',windShort:'WIND',weatherStormNotice:'Crosswind and thunderstorm: connecting flight delayed. Transit cargo rerouted to the next available flight.',weatherSnowNotice:'Snow and icing: runway friction is reduced. De-icing truck dispatched to the aircraft before departure.'});
Object.assign(TRANSLATIONS.ru,{weatherTag:'OPEN-METEO · LIVE',windSpeedLabel:'Скорость ветра',runwayFrictionLabel:'Сцепление ВПП · оценка',liveWeatherLoading:'Алматы · Open-Meteo · загрузка погоды…',liveWeatherReady:'Алматы · Open-Meteo · обновлено'});
Object.assign(TRANSLATIONS.kk,{weatherTag:'OPEN-METEO · LIVE',windSpeedLabel:'Жел жылдамдығы',runwayFrictionLabel:'ҰҚЖ ілінісуі · бағалау',liveWeatherLoading:'Алматы · Open-Meteo · ауа райы жүктелуде…',liveWeatherReady:'Алматы · Open-Meteo · жаңартылды'});
Object.assign(TRANSLATIONS.en,{weatherTag:'OPEN-METEO · LIVE',windSpeedLabel:'Wind speed',runwayFrictionLabel:'Runway friction · estimate',liveWeatherLoading:'Almaty · Open-Meteo · loading weather…',liveWeatherReady:'Almaty · Open-Meteo · updated'});
Object.assign(TRANSLATIONS.ru,{windUnit:'м/с'});Object.assign(TRANSLATIONS.kk,{windUnit:'м/с'});Object.assign(TRANSLATIONS.en,{windUnit:'m/s'});
Object.assign(TRANSLATIONS.ru,{aircraftSelect:'Выберите самолёт',aircraftGroup:'Выбрать модель самолёта',visualization:'ПРОЦЕДУРНЫЕ 3D-МОДЕЛИ'});
Object.assign(TRANSLATIONS.kk,{aircraftSelect:'Ұшақты таңдаңыз',aircraftGroup:'Ұшақ моделін таңдау',visualization:'ПРОЦЕДУРАЛЫҚ 3D-МОДЕЛЬДЕР'});
Object.assign(TRANSLATIONS.en,{aircraftSelect:'Select an aircraft',aircraftGroup:'Choose an aircraft model',visualization:'PROCEDURAL 3D MODELS'});
Object.assign(TRANSLATIONS.ru,{fullAudit:{title:'Итоговый анализ сессии',tag:'ЖУРНАЛ ДЕЙСТВИЙ · GEMINI',intro:'Соберите журнал загрузки, центровки, погоды и операций техники в таблицу заключения.',button:'Сформировать полный анализ',running:'Передаю журнал действий на анализ…',sourceDemo:'Автономное заключение по данным текущей сессии',sourceGemini:'Заключение Gemini по журналу текущей сессии',sourceFallback:'Локальное заключение: Gemini недоступен',summaryTitle:'Общее заключение',eventCount:'Записано действий',tableArea:'Раздел',tableEvidence:'Данные сессии',tableConclusion:'Заключение',tableRecommendation:'Рекомендация',tableStatus:'Статус',statusOk:'Норма',statusWarning:'Проверить',statusRisk:'Риск',cargoArea:'Груз и досмотр',balanceArea:'Центровка',safetyArea:'Техника и безопасность',routeArea:'Погода и маршрут',shipments:'грузовых записей',scans:'досмотров',front:'Передний отсек',aft:'Задний отсек',mac:'Центровка MAC',dispatches:'выездов техники',violations:'зафиксированных предупреждений',route:'Маршрут',weather:'Погода',cargoFinding:'Сводка по принятым и загруженным грузам сформирована.',cargoRecommendation:'Сверьте AWB и завершите загрузку контейнеров, ожидающих у терминала.',cargoEmpty:'За сессию грузы не принимались.',balanceGood:'Расчётный центр тяжести находится в целевом диапазоне 25–32% MAC.',balanceWarning:'Центровка выходит за целевой диапазон 25–32% MAC.',balanceRecommendation:'Проверьте распределение массы и выполните автобалансировку перед вылетом.',safetyGood:'В журнале нет предупреждений о нарушении регламента.',safetyWarning:'В сессии есть предупреждения по безопасности или погоде.',safetyRecommendation:'Соблюдайте очерёдность операций и ограничение скорости перронной техники.',routeGood:'Маршрут и выбранный погодный сценарий доступны для проверки диспетчером.',routeWarning:'Погода или состояние маршрута требуют дополнительной проверки.',routeRecommendation:'Подтвердите маршрут и условия вылета перед закрытием ведомости.',summaryGood:'Сессия обработана. Проверьте строки таблицы перед утверждением рейса.',summaryWarning:'Есть пункты для проверки перед утверждением рейса.',summaryFallback:'Gemini не ответил. Ниже показан локальный расчёт по журналу действий.',empty:'Действий пока нет; заключение построено по текущему состоянию сцены.'}});
Object.assign(TRANSLATIONS.kk,{fullAudit:{title:'Сессияның қорытынды талдауы',tag:'ӘРЕКЕТТЕР ЖУРНАЛЫ · GEMINI',intro:'Жүк тиеу, центровка, ауа райы және техника әрекеттерін қорытынды кестеге жинаңыз.',button:'Толық талдауды құру',running:'Әрекеттер журналы талдауға жіберілуде…',sourceDemo:'Ағымдағы сессия деректері бойынша автономды қорытынды',sourceGemini:'Ағымдағы сессия журналы бойынша Gemini қорытындысы',sourceFallback:'Жергілікті қорытынды: Gemini қолжетімсіз',summaryTitle:'Жалпы қорытынды',eventCount:'Журналдағы әрекет',tableArea:'Бөлім',tableEvidence:'Сессия деректері',tableConclusion:'Қорытынды',tableRecommendation:'Ұсыныс',tableStatus:'Күйі',statusOk:'Қалыпты',statusWarning:'Тексеру',statusRisk:'Қауіп',cargoArea:'Жүк және тексеру',balanceArea:'Центровка',safetyArea:'Техника және қауіпсіздік',routeArea:'Ауа райы және бағыт',shipments:'жүк жазбасы',scans:'тексеру',front:'Алдыңғы бөлім',aft:'Артқы бөлім',mac:'MAC центровкасы',dispatches:'техника шығуы',violations:'қауіпсіздік ескертуі',route:'Бағыт',weather:'Ауа райы',cargoFinding:'Қабылданған және тиелген жүктердің жиынтығы жасалды.',cargoRecommendation:'AWB деректерін тексеріп, терминалда күтіп тұрған контейнерлерді тиеңіз.',cargoEmpty:'Сессияда жүк қабылданбады.',balanceGood:'Есептелген ауырлық орталығы мақсатты 25–32% MAC аралығында.',balanceWarning:'Центровка мақсатты 25–32% MAC аралығынан тыс.',balanceRecommendation:'Ұшар алдында салмақ бөлінісін тексеріп, автоматты теңгеруді іске қосыңыз.',safetyGood:'Журналда қауіпсіздік ережесін бұзу ескертуі жоқ.',safetyWarning:'Сессияда қауіпсіздік немесе ауа райы ескертулері бар.',safetyRecommendation:'Операциялардың ретін және перрон техникасының жылдамдық шегін сақтаңыз.',routeGood:'Бағыт пен таңдалған ауа райы сценарийін диспетчер тексере алады.',routeWarning:'Ауа райы немесе бағыт күйін қосымша тексеру қажет.',routeRecommendation:'Жүкқұжатты жабу алдында бағыт пен ұшу жағдайларын растаңыз.',summaryGood:'Сессия талданды. Рейсті бекітпей тұрып кестені тексеріңіз.',summaryWarning:'Рейсті бекіту алдында тексерілетін тармақтар бар.',summaryFallback:'Gemini жауап бермеді. Төменде әрекеттер журналы бойынша жергілікті есеп берілген.',empty:'Әрекет әлі тіркелмеген; қорытынды сахнаның ағымдағы күйі бойынша жасалды.'}});
Object.assign(TRANSLATIONS.en,{fullAudit:{title:'Session Final Analysis',tag:'ACTION LOG · GEMINI',intro:'Compile cargo, balance, weather, and ground-equipment activity into a conclusion table.',button:'Generate full analysis',running:'Sending the session log for analysis…',sourceDemo:'Autonomous conclusion from the current session',sourceGemini:'Gemini conclusion from the current session log',sourceFallback:'Local conclusion: Gemini is unavailable',summaryTitle:'Overall conclusion',eventCount:'Logged actions',tableArea:'Area',tableEvidence:'Session data',tableConclusion:'Conclusion',tableRecommendation:'Recommendation',tableStatus:'Status',statusOk:'OK',statusWarning:'Review',statusRisk:'Risk',cargoArea:'Cargo and screening',balanceArea:'Load balance',safetyArea:'Equipment and safety',routeArea:'Weather and route',shipments:'cargo records',scans:'screenings',front:'Forward hold',aft:'Aft hold',mac:'MAC balance',dispatches:'equipment dispatches',violations:'safety alerts',route:'Route',weather:'Weather',cargoFinding:'A summary of received and loaded freight was prepared.',cargoRecommendation:'Check AWBs and finish loading containers waiting at the terminal.',cargoEmpty:'No cargo was received during this session.',balanceGood:'The calculated centre of gravity is within the target 25–32% MAC range.',balanceWarning:'The balance is outside the target 25–32% MAC range.',balanceRecommendation:'Review the mass distribution and run auto-balance before departure.',safetyGood:'No safety-procedure alerts were logged.',safetyWarning:'This session contains safety or weather alerts.',safetyRecommendation:'Keep the apron operation order and equipment speed limit.',routeGood:'The dispatcher can review the route and selected weather scenario.',routeWarning:'Weather or route status needs further review.',routeRecommendation:'Confirm the route and departure conditions before closing the Loadsheet.',summaryGood:'The session has been analyzed. Review the table before approving the flight.',summaryWarning:'Some items need review before flight approval.',summaryFallback:'Gemini did not respond. A local analysis of the action log is shown below.',empty:'No actions have been logged yet; this conclusion uses the current scene state.'}});
let pendingHumanAction=null;
Object.assign(TRANSLATIONS.ru,{
  sceneSector:'ALA Cargo Apron · сектор грузовых операций',dgBlocked:'Опасный груз допускается только в изолированный задний слот после сканирования.',
  scenarioNames:['Задержка стыковочного рейса','Дисбаланс загрузки · 14 тонн груза','Пиковая нагрузка на перроне','Алматы (ALA): Зимний туман и пиковый транзит Европа–Азия'],
  scenarios:{...TRANSLATIONS.ru.scenarios,almatyWinter:{title:'АЛМАТЫ (ALA) · ЗИМНИЙ ТУМАН И ПИКОВЫЙ ТРАНЗИТ',selectTitle:'Алматы (ALA): Зимний туман и пиковый транзит Европа–Азия',prompt:'Зимний туман и пиковый транзит Европа–Азия в международном аэропорту Алматы (ALA). Перераспределите срочные грузы, учтите видимость, отправьте De-icing и разведите маршруты техники.',answer:'Сценарий ALA активирован: Алматы выбран начальным пунктом, включена модель снега и обледенения, De-icing направлен к борту. Предложено перенаправить срочный транзит на следующий доступный рейс. Погрузчики двигаются по очереди для снижения риска затора. Для начала операций нужно подтверждение оператора.'}},
  ethics:{title:'Этика ИИ, безопасность и прозрачность',tag:'ИИ · КОНТРОЛЬ ЧЕЛОВЕКА',geminiLabel:'Gemini API',geminiText:' — языковой анализ диспетчерской ситуации и классификация описания груза.',mathLabel:'Локальные алгоритмы',mathText:' — расчёт MAC % и маршрутов GPS/ГЛОНАСС; вычисления детерминированы.',privacy:'Перед передачей описания груза ИИ маскирует адреса почты, телефоны и 12-значные идентификаторы. Вводите только данные для учебного сценария.',dg:'Опасный груз допускается только после сканирования и в изолированный слот; загрузка в неподходящий отсек блокируется.',disclaimer:'Это учебный прототип. Проверки не заменяют сертифицированные процедуры IATA и решение ответственного специалиста.',waiting:'ИИ предлагает план; погрузка начнётся только после подтверждения оператором.',confirm:'Подтвердить решение ИИ',confirmed:'Решение подтверждено оператором. Выполняется безопасная очерёдность операций.',explanationTitle:'Обоснование решения',pending:'Ожидает подтверждения оператора',rationale:'Расчёт MAC {mac}%: передний отсек {front} т, задний {aft} т. Погода: {weather}. Приоритет: {priority}. Ограничения отсеков и безопасности проверяются локально.'},
  passport:{button:'ZERTTE 2026 • Паспорт',kicker:'ZERTTE CHAMPIONSHIP 2026 · ИИ',title:'Паспорт проекта Smart Air-Logistics',intro:'Карта проекта по семи направлениям оценки, заявленным для презентации.',criteria:['Алматы и актуальность: хаб ALA, координаты Open-Meteo и зимний транзитный сценарий.','Технический уровень ИИ: Gemini для языкового анализа; MAC и маршруты рассчитываются локально.','Рабочий прототип: 3D-сцена, техника, ULD, Loadsheet и сценарии операций.','Исходный код и воспроизводимость: локальные файлы проекта; публичная ссылка GitHub не подключена.','Практическая значимость: учебная модель сортировки и координации перрона ALA.','Этика и безопасность: маскирование типовых идентификаторов, отдельная обработка DG, подтверждение оператором.','Устойчивость демонстрации: автономный режим без Gemini; 3D и расчёты выполняются в браузере.'],turnaround:'Модельная цель Turnaround',fuel:'Модельная цель экономии топлива',note:'Показатели — расчётные цели симуляции, а не результаты натурных измерений. Паспорт не является официальной оценкой жюри.',close:'Закрыть'},
  almatyWinterNotice:'Зимний сценарий ALA: туман и пиковый транзит. Включена модель обледенения, De-icing направлен к борту; техника выезжает по очереди.'
});
Object.assign(TRANSLATIONS.kk,{
  sceneSector:'ALA Cargo Apron · жүк операциялары секторы',dgBlocked:'Қауіпті жүк сканерден кейін тек оқшауланған артқы слотқа қабылданады.',
  scenarioNames:['Түйісу рейсінің кешігуі','Жүктеме теңгерімсіздігі · 14 тонна','Перрондағы ең жоғары жүктеме','Алматы (ALA): қысқы тұман және Еуропа–Азия транзитінің шыңы'],
  scenarios:{...TRANSLATIONS.kk.scenarios,almatyWinter:{title:'АЛМАТЫ (ALA) · ҚЫСҚЫ ТҰМАН ЖӘНЕ ТРАНЗИТ ШЫҢЫ',selectTitle:'Алматы (ALA): қысқы тұман және Еуропа–Азия транзитінің шыңы',prompt:'Алматы халықаралық әуежайындағы (ALA) қысқы тұман мен Еуропа–Азия транзитінің ең жоғары жүктемесі. Шұғыл жүктерді бөліп, көріну шектеулерін ескеріп, De-icing көлігін жіберіп, техника бағыттарын ажыратыңыз.',answer:'ALA сценарийі қосылды: Алматы бағыттың бастапқы нүктесі ретінде таңдалды, қар мен мұздану моделі іске қосылып, De-icing ұшаққа жіберілді. Шұғыл транзит жүктерін келесі рейске ауыстыру ұсынылды. Кептеліс қаупін азайту үшін тиегіштер кезекпен қозғалады. Операцияны бастау үшін оператор растауы қажет.'}},
  ethics:{title:'ЖИ әдебі, қауіпсіздік және ашықтық',tag:'ЖИ · АДАМ БАҚЫЛАУЫ',geminiLabel:'Gemini API',geminiText:' — диспетчерлік жағдайды мәтіндік талдау және жүк сипаттамасын жіктеу.',mathLabel:'Жергілікті алгоритмдер',mathText:' — MAC % және GPS/ГЛОНАСС бағыттарын детерминді есептеу.',privacy:'Жүк сипаттамасын ЖИ-ге жібермес бұрын электрондық пошта, телефон және 12 таңбалы идентификаторлар бүркемеленеді. Тек оқу тапсырмасына қажет деректерді енгізіңіз.',dg:'Қауіпті жүк сканерден өткеннен кейін оқшауланған слотқа ғана қабылданады; жарамсыз бөлімге тиеу бұғатталады.',disclaimer:'Бұл — оқу прототипі. Тексерулер IATA сертификатталған рәсімдерін және жауапты маман шешімін алмастырмайды.',waiting:'ЖИ жоспар ұсынады; тиеу оператор растағаннан кейін ғана басталады.',confirm:'ЖИ шешімін растау',confirmed:'Шешім оператор тарапынан расталды. Қауіпсіз кезектілік орындалады.',explanationTitle:'Шешімнің негіздемесі',pending:'Оператор растауын күтуде',rationale:'MAC есебі {mac}%: алдыңғы бөлім {front} т, артқы бөлім {aft} т. Ауа райы: {weather}. Басымдық: {priority}. Бөлім мен қауіпсіздік шектеулері жергілікті тексеріледі.'},
  passport:{button:'ZERTTE 2026 • Жоба паспорты',kicker:'ZERTTE CHAMPIONSHIP 2026 · ЖИ',title:'Smart Air-Logistics жобасының паспорты',intro:'Жоба таныстырылымына берілген жеті бағалау бағыты бойынша қысқаша карта.',criteria:['Алматы және өзектілік: ALA хабы, Open-Meteo координаттары және қысқы транзит сценарийі.','ЖИ техникалық деңгейі: Gemini мәтіндік талдау үшін; MAC пен бағыттар жергілікті есептеледі.','Жұмыс прототипі: 3D көрініс, техника, ULD, Loadsheet және операция сценарийлері.','Бастапқы код және қайталану мүмкіндігі: жоба файлдары жергілікті; GitHub сілтемесі қосылмаған.','Практикалық маңызы: ALA перронын үйлестіру мен жүк тиеудің оқу моделі.','ЖИ әдебі мен қауіпсіздігі: деректерді бүркемелеу, DG жүгін бөлек өңдеу және оператор растауы.','Демонстрация тұрақтылығы: Gemini-сіз автономды режим; 3D мен есептеулер браузерде орындалады.'],turnaround:'Turnaround модельдік мақсаты',fuel:'Жанармай үнемінің модельдік мақсаты',note:'Көрсеткіштер — симуляцияның есептік мақсаттары, нақты өлшем емес. Бұл паспорт қазылардың ресми бағасы болып саналмайды.',close:'Жабу'},
  almatyWinterNotice:'ALA қысқы сценарийі: тұман және транзит шыңы. Мұздану моделі қосылды, De-icing ұшаққа жіберілді; техника кезекпен қозғалады.'
});
Object.assign(TRANSLATIONS.en,{
  sceneSector:'ALA Cargo Apron · cargo operations sector',dgBlocked:'Dangerous goods are allowed only in the isolated aft slot after screening.',
  scenarioNames:['Connecting flight delay','Load imbalance · 14 tonnes','Apron peak demand','Almaty (ALA): Winter fog and peak Europe–Asia transit'],
  scenarios:{...TRANSLATIONS.en.scenarios,almatyWinter:{title:'ALMATY (ALA) · WINTER FOG AND PEAK TRANSIT',selectTitle:'Almaty (ALA): Winter fog and peak Europe–Asia transit',prompt:'Winter fog and peak Europe–Asia transit at Almaty International Airport (ALA). Reallocate urgent cargo, account for reduced visibility, dispatch De-icing, and separate ground-equipment routes.',answer:'ALA scenario activated: Almaty is the route origin, the snow and icing model is active, and De-icing is dispatched to the aircraft. Rerouting urgent transit to the next available flight is recommended. Loaders are queued sequentially to reduce congestion risk. Operator confirmation is required before starting the operation.'}},
  ethics:{title:'AI Ethics, Safety & Transparency',tag:'AI · HUMAN CONTROL',geminiLabel:'Gemini API',geminiText:' — language-model analysis of dispatch context and cargo descriptions.',mathLabel:'Local algorithms',mathText:' — deterministic MAC % and GPS/GLONASS route calculations.',privacy:'Email addresses, phone numbers, and 12-digit identifiers are masked before cargo descriptions are sent to AI. Enter only information needed for the training scenario.',dg:'Dangerous goods are accepted only after screening and into an isolated slot; loading into an unsuitable hold is blocked.',disclaimer:'This is a training prototype. Its checks do not replace certified IATA procedures or a responsible specialist’s decision.',waiting:'AI proposes a plan; loading starts only after operator confirmation.',confirm:'Confirm AI recommendation',confirmed:'Operator confirmed the recommendation. Safe operation sequencing is in progress.',explanationTitle:'Decision rationale',pending:'Waiting for operator confirmation',rationale:'Calculated MAC {mac}%: forward hold {front} t, aft hold {aft} t. Weather: {weather}. Priority: {priority}. Hold and safety restrictions are checked locally.'},
  passport:{button:'ZERTTE 2026 • Project Passport',kicker:'ZERTTE CHAMPIONSHIP 2026 · AI',title:'Smart Air-Logistics project passport',intro:'A project overview mapped to the seven evaluation areas provided for the presentation.',criteria:['Almaty relevance: ALA hub, Open-Meteo coordinates, and a winter transit scenario.','AI technical level: Gemini for language analysis; MAC and routes are calculated locally.','Working prototype: 3D scene, equipment, ULDs, Loadsheet, and operational scenarios.','Source code and reproducibility: local project files; no public GitHub link is connected.','Practical value: training model for cargo sorting and ALA apron coordination.','AI ethics and safety: common identifiers masked, DG handled separately, operator confirmation.','Reliable demo: autonomous mode without Gemini; 3D and calculations run in the browser.'],turnaround:'Modeled Turnaround target',fuel:'Modeled fuel-saving target',note:'These are simulation targets, not measurements from real operations. This passport is not an official jury score.',close:'Close'},
  almatyWinterNotice:'ALA winter scenario: fog and peak transit. Icing simulation is active and De-icing is dispatched; equipment movement is queued.'
});
const ZERTTE_AI_RUBRIC={
  kk:[
    'Алматы қаласы үшін өзектілігі және жаңалығы — 15 балл.',
    'ЖИ шешімінің техникалық деңгейі — 25 балл.',
    'Жұмыс істейтін прототип — 15 балл.',
    'GitHub репозиторийінің сапасы — 15 балл.',
    'Практикалық маңыздылығы — 10 балл.',
    'ЖИ этикасы мен қауіпсіздігі — 5 балл.',
    'Жобаны қорғау сапасы — 15 балл.'
  ],
  ru:[
    'Актуальность для Алматы и новизна — 15 баллов.',
    'Технический уровень решения ИИ — 25 баллов.',
    'Работающий прототип — 15 баллов.',
    'Качество репозитория GitHub — 15 баллов.',
    'Практическая значимость — 10 баллов.',
    'Этика ИИ и безопасность — 5 баллов.',
    'Качество защиты проекта — 15 баллов.'
  ],
  en:[
    'Almaty relevance and novelty — 15 points.',
    'Technical level of the AI solution — 25 points.',
    'Working prototype — 15 points.',
    'GitHub repository quality — 15 points.',
    'Practical significance — 10 points.',
    'AI ethics and safety — 5 points.',
    'Quality of the project defense — 15 points.'
  ]
};
for(const [locale,criteria] of Object.entries(ZERTTE_AI_RUBRIC)){if(TRANSLATIONS[locale]?.passport)TRANSLATIONS[locale].passport.criteria=criteria;}
function applyEthicsLanguage(){const words=TRANSLATIONS[language].ethics;document.querySelectorAll('[data-ethics]').forEach(node=>{const key=node.dataset.ethics;if(words[key])node.textContent=words[key];});const passport=TRANSLATIONS[language].passport;document.querySelectorAll('[data-passport]').forEach(node=>{const key=node.dataset.passport;if(passport[key])node.textContent=passport[key];});if($('#passport-criteria')){const list=$('#passport-criteria');list.replaceChildren();passport.criteria.forEach((criterion,index)=>{const item=document.createElement('li');item.value=index+1;item.textContent=criterion;list.append(item);});}if(currentAnalysis&&!currentAnalysis.pending)renderDecisionRationale();}
function openProjectPassport(){applyEthicsLanguage();$('#project-passport-modal').showModal();}
on($('#open-project-passport'),'click',openProjectPassport);
on($('#close-project-passport'),'click',()=>$('#project-passport-modal').close());on($('#close-project-passport-done'),'click',()=>$('#project-passport-modal').close());
on($('#project-passport-modal'),'click',event=>{if(event.target===$('#project-passport-modal'))$('#project-passport-modal').close();});
function maskPersonalData(value){return String(value||'').replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[email masked]').replace(/(?<!\d)(?:\+?\d[\s().-]?){10,15}(?!\d)/g,'[phone masked]').replace(/(?<!\d)\d{12}(?!\d)/g,'[ID masked]');}
function currentWeatherLabel(){const words=TRANSLATIONS[language];return weatherMode==='snow'?words.weatherSnow:weatherMode==='storm'?words.weatherStorm:words.weatherClear;}
function renderDecisionRationale(){const node=$('#ai-rationale');if(!node)return;const analysis=currentAnalysis;if(!analysis||analysis.pending){node.hidden=true;return;}const words=TRANSLATIONS[language].ethics;const priority=analysis.scenarioId==='almatyWinter'?TRANSLATIONS[language].scenarios.almatyWinter.selectTitle:analysis.scenarioId==='delay'?TRANSLATIONS[language].scenarios.delay.selectTitle||TRANSLATIONS[language].scenarios.delay.title:TRANSLATIONS[language].scenarios[analysis.scenarioId]?.title||'?';node.hidden=false;node.replaceChildren();const title=document.createElement('strong');title.textContent=words.explanationTitle;const detail=document.createElement('span');detail.textContent=words.rationale.replace('{mac}',cgValue().toFixed(1)).replace('{front}',weightIn('front').toFixed(1)).replace('{aft}',weightIn('aft').toFixed(1)).replace('{weather}',currentWeatherLabel()).replace('{priority}',priority);node.append(title,detail);}
function setPendingHumanAction(action){pendingHumanAction=action;const button=$('#confirm-ai-decision'),status=$('#operator-decision-status');button.hidden=!action;status.dataset.state=action?'pending':'idle';status.textContent=action?TRANSLATIONS[language].ethics.pending:TRANSLATIONS[language].ethics.waiting;}
function confirmHumanDecision(){if(!pendingHumanAction)return;const action=pendingHumanAction;setPendingHumanAction(null);performanceMetricsApplied=true;updateOperationalIndicators();$('#operator-decision-status').dataset.state='confirmed';$('#operator-decision-status').textContent=TRANSLATIONS[language].ethics.confirmed;if(currentAnalysis)renderAnalysisResult();if(latestCustomCargoResult)renderCustomCargoResult(latestCustomCargoResult);recordAction('operator_confirmed',action.type);if(action.type==='dispatch'){if(action.scenarioId==='almatyWinter')rerouteUrgentShipments(false);autoBalanceAfterDispatch=holdContents.front.length+holdContents.aft.length>=2;const epoch=simulationEpoch,dispatch=vehicle=>{if(!vehicle.userData.animating&&!vehicle.userData.servicing&&!vehicle.userData.atAircraft)moveVehicle(vehicle);};dispatch(loader1);setTimeout(()=>{if(epoch===simulationEpoch)dispatch(loader2);},1250);if(action.scenarioId!=='almatyWinter'&&weatherMode!=='snow'&&!tug.userData.animating&&!tug.userData.servicing&&!tug.userData.atAircraft)moveVehicle(tug);finishDispatchIfReady(epoch);}else if(action.type==='cargo'){const {cargoUnits,unitHolds}=action;for(let index=0;index<cargoUnits.length;index++){const unit=cargoUnits[index],hold=unitHolds[index],vehicle=hold==='front'?loader1:loader2;const started=index===0&&renderer&&!webglLost?moveVehicle(vehicle,false,unit,hold):false;if(!started)addCargo(hold,unit);}renderWarehouseManifest();refreshMetrics();updateOperationalIndicators();}renderLoadsheet();updateTrainerProgress();}
on($('#confirm-ai-decision'),'click',confirmHumanDecision);

const warehouseShipments=[];let awbSequence=1;let disruptionNotice=null;
const AIRPORT_HUBS=[{id:'astana',name:{ru:'Астана',kk:'Астана',en:'Astana'},iata:'NQZ',lat:51.1215,lon:71.4667,load:68},{id:'almaty',name:{ru:'Алматы',kk:'Алматы',en:'Almaty'},iata:'ALA',lat:43.3521,lon:77.0405,load:83},{id:'shymkent',name:{ru:'Шымкент',kk:'Шымкент',en:'Shymkent'},iata:'CIT',lat:42.3642,lon:69.4789,load:54},{id:'aktau',name:{ru:'Ақтау',kk:'Ақтау',en:'Aktau'},iata:'SCO',lat:43.8600,lon:51.0919,load:41},{id:'atyrau',name:{ru:'Атырау',kk:'Атырау',en:'Atyrau'},iata:'GUW',lat:47.1219,lon:51.8214,load:47}];
let selectedRoute={origin:'almaty',destination:'astana',flightMinutes:0,distanceKm:0,corridorLoad:0,assigned:false};
function applyWarehouseLanguage(){const words=WAREHOUSE_TEXT[language];document.querySelectorAll('[data-warehouse]').forEach(node=>{const key=node.dataset.warehouse;if(words[key])node.textContent=words[key];});$('#awb-number').placeholder=words.awbPlaceholder;const options=[...$('#cargo-type').options];options.forEach((option,index)=>option.textContent=words.types[index]||option.textContent);if(warehouseShipments.length)renderWarehouseManifest();if(disruptionNotice)renderDisruptionNotice();}
function applyTerminalLanguage(){const words=TRANSLATIONS[language].terminal;document.querySelectorAll('[data-terminal]').forEach(node=>{const key=node.dataset.terminal;if(words[key])node.textContent=words[key];});if($('#terminal-cargo-card').dataset.awb)renderTerminalCargoCard($('#terminal-cargo-card').dataset.awb);}
let safetyNoticeKey=null;
function applyExtraLanguage(){const words=TRANSLATIONS[language];document.querySelectorAll('[data-extra]').forEach(node=>{const key=node.dataset.extra;if(words[key])node.textContent=words[key];});$('#apron-speed').setAttribute('aria-label',words.speedLabel);$('#loadsheet-close').setAttribute('aria-label',words.close);if(safetyNoticeKey)showSafetyNotice(safetyNoticeKey);if($('#loadsheet-modal').open)renderLoadsheet();}
function renderWarehouseManifest(){const result=$('#warehouse-result'),words=WAREHOUSE_TEXT[language];if(!warehouseShipments.length){result.hidden=true;return;}result.hidden=false;result.replaceChildren();const heading=document.createElement('h4');heading.textContent=words.loadsheet;result.append(heading);const summary=document.createElement('div');summary.className='warehouse-summary';const count=warehouseShipments.reduce((sum,item)=>sum+item.quantity,0);summary.innerHTML=`<span class="warehouse-chip">${words.batchCount}: ${warehouseShipments.length}</span><span class="warehouse-chip">${words.allCount}: ${count}</span>`;result.append(summary);const wrap=document.createElement('div');wrap.className='loadsheet-wrap';const table=document.createElement('table');table.className='loadsheet';const head=document.createElement('thead');const headRow=document.createElement('tr');[words.awb,words.count,words.zone,words.hold,words.flight,words.status].forEach(text=>{const th=document.createElement('th');th.textContent=text;headRow.append(th);});head.append(headRow);table.append(head);const body=document.createElement('tbody');for(const item of warehouseShipments){const row=document.createElement('tr');const status=item.statusKey==='rerouted'?words.rerouted:item.statusKey==='special-slot'?words.specialSlot:words.queued;[item.awb,String(item.quantity),words[item.zoneKey],words[item.holdKey],item.flight,status].forEach((text,index)=>{const cell=document.createElement('td');cell.textContent=text;if(index===2)cell.className=`zone-${item.type}`;if(index===5&&item.statusKey==='special-slot')cell.className='scan-danger-text';row.append(cell);});body.append(row);}table.append(body);wrap.append(table);result.append(wrap);const note=document.createElement('p');note.className='warehouse-intro';note.textContent=words.manifestNote;result.append(note);}
function renderDisruptionNotice(){const result=$('#disruption-result'),words=WAREHOUSE_TEXT[language];result.hidden=!disruptionNotice;if(!disruptionNotice)return;result.replaceChildren();if(disruptionNotice==='empty'){result.textContent=words.delayEmpty;return;}const heading=document.createElement('h4');heading.textContent=words.delayTitle;const summary=document.createElement('div');summary.className='warehouse-alert';summary.textContent=words.delaySummary;const flight=document.createElement('p');flight.textContent=words.alternative;result.append(heading,summary,flight);}
function applyLanguage(){const dictionary=TRANSLATIONS[language];document.documentElement.lang=dictionary.lang;document.title=`Smart Air-Logistics — ${dictionary.dispatcherTitle}`;canvas.setAttribute('aria-label',dictionary.airport);$('.viewport-panel').setAttribute('aria-label',dictionary.airport);$('.scene-heading h1').firstChild.nodeValue=`${dictionary.sceneTitle} `;for(const [key] of Object.entries(I18N_TARGETS))setTarget(key,dictionary[key]??'');setTarget('xray',dictionary[xrayEnabled?'xrayOn':'xray']);$('#front-hold-label').textContent=dictionary.frontHold;$('#aft-hold-label').textContent=dictionary.aftHold;document.querySelectorAll('.hold-row .hold-label small').forEach(label=>{const textNodes=[...label.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE);if(textNodes.length>1)textNodes.at(-1).nodeValue=` ${dictionary.tonnes}`;});$('#local-clock').setAttribute('aria-label',dictionary.clockLocale);$('.language-switch').setAttribute('aria-label',dictionary.languageLabel);document.querySelectorAll('[data-language]').forEach(button=>{const active=button.dataset.language===language;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});document.querySelectorAll('#scenario-select option').forEach((option,index)=>option.textContent=dictionary.scenarios[option.value]?.selectTitle||dictionary.scenarioNames[index]);$('#scene-sector-label').textContent=dictionary.sceneSector;const fleetRows=[['loader1Title',dictionary.urgentCargo],['loader2Title',dictionary.regularCargo],['tugTitle',dictionary.refueler]];document.querySelectorAll('.fleet-item').forEach((row,index)=>{row.querySelector('b').textContent=dictionary[fleetRows[index][0]];row.querySelector('small').textContent=`${fleetRows[index][1]} · ${index===2?dictionary.reserve:dictionary.ready}`;});document.querySelectorAll('.operational-metrics>div>span').forEach((label,index)=>label.textContent=[dictionary.turnaround,dictionary.cgMetric,dictionary.fuelSaving][index]);$('#retry-ai-server').setAttribute('aria-label',dictionary.checkServer);const serverStatus=$('#api-server-status'),hasDirectKey=Boolean(document.querySelector('#api-key')?.value.trim());serverStatus.dataset.state=hasDirectKey?'key-entered':aiServerOnline?'ready':aiServerReachable?'missing-key':'offline';$('#api-status-title').textContent=hasDirectKey?dictionary.directKeyReady:aiServerOnline?dictionary.serverReady:aiServerReachable?dictionary.serverMissingKey:dictionary.serverOffline;$('#api-status-detail').textContent=hasDirectKey?dictionary.directKeyDetail:aiServerReachable?dictionary.serverHelp:dictionary.serverOfflineHelp;if(currentAnalysis)renderAnalysisResult();if(pendingHumanAction){$('#confirm-ai-decision').hidden=false;$('#operator-decision-status').textContent=dictionary.ethics.pending;}if(selectedKey&&!$('#inspector-card').hidden)pointerCard(selectedKey);refreshMetrics();updateOperationalIndicators();}
function applySceneTranslations(){const doorLabel=$('#toggle-cargo-doors-label');if(doorLabel)doorLabel.textContent=TRANSLATIONS[language].toggleDoors;}
function applyAircraftPickerLanguage(){const dictionary=TRANSLATIONS[language];const heading=$('.aircraft-picker-section .section-heading h3'),group=$('.aircraft-choices');if(heading)heading.textContent=dictionary.aircraftSelect;if(group)group.setAttribute('aria-label',dictionary.aircraftGroup);}
function applyPublishLanguage(){const words=TRANSLATIONS[language];$('[data-api-key-label]').textContent=words.apiKeyLabel;$('#api-key').placeholder=words.apiKeyPlaceholder; $('[data-api-key-note]').textContent=words.apiKeyNote;document.querySelectorAll('[data-webgl]').forEach(node=>{if(words[node.dataset.webgl])node.textContent=words[node.dataset.webgl];});$('.api-section .optional-label').textContent=words.optional;}
try{language=localStorage.getItem('smart-air-language-v2')||'kk';}catch{}if(!TRANSLATIONS[language])language='kk';

const trainingTaskTemplates=[{textKey:'taskA',requirements:{pharma:1,standard:2},requiresPrioritySlot:false},{textKey:'taskB',requirements:{ecommerce:1,pharma:1,standard:1},requiresPrioritySlot:true}];
let appMode='dispatcher',activeTrainingTask=null,trainingTaskSequence=0,previousTrainingTemplate=-1,lastTrainerProgressRefresh=0;
function applyTrainerLanguage(){const words=TRANSLATIONS[language];document.querySelectorAll('[data-trainer-ui]').forEach(node=>{const key=node.dataset.trainerUi;if(words[key])node.textContent=words[key];});if(activeTrainingTask)$('#trainer-task-text').textContent=words[activeTrainingTask.template.textKey];if(appMode==='trainer')updateTrainerProgress();}
function startTrainingTask(){resetScene();let index=Math.floor(Math.random()*trainingTaskTemplates.length);if(trainingTaskTemplates.length>1&&index===previousTrainingTemplate)index=(index+1)%trainingTaskTemplates.length;previousTrainingTemplate=index;activeTrainingTask={id:++trainingTaskSequence,template:trainingTaskTemplates[index],violations:new Set()};for(const vehicle of [loader1,loader2,tug]){vehicle.userData.trainingTaskId=null;vehicle.userData.trainingTaskDispatchProgress=0;}$('#trainer-task-text').textContent=TRANSLATIONS[language][activeTrainingTask.template.textKey];updateTrainerProgress();}
function setApplicationMode(mode){appMode=mode;const trainer=mode==='trainer';$('#trainer-panel').hidden=!trainer;document.querySelectorAll('[data-mode]').forEach(button=>{const active=button.dataset.mode===mode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});if(trainer&&!activeTrainingTask)startTrainingTask();else updateTrainerProgress();}
function recordTrainerViolation(key){if(appMode!=='trainer'||!activeTrainingTask)return;activeTrainingTask.violations.add(key);updateTrainerProgress();}
function updateTrainerProgress(){
  if(!$('#trainer-panel'))return;const words=TRANSLATIONS[language];if(!activeTrainingTask){$('#trainer-score').textContent='0%';$('#trainer-score-bar').style.width='0%';$('#trainer-feedback').replaceChildren();return;}
  const task=activeTrainingTask,required=task.template.requirements,requiredTotal=Object.values(required).reduce((sum,count)=>sum+count,0),scanned=warehouseShipments.filter(item=>item.trainingTaskId===task.id),counts={};for(const item of scanned){const type=item.trainingType||item.type;counts[type]=(counts[type]||0)+1;}
  const matches=Object.entries(required).reduce((sum,[type,count])=>sum+Math.min(count,counts[type]||0),0),passedCount=Object.entries(required).reduce((sum,[type,count])=>sum+Math.min(count,scanned.filter(item=>(item.trainingType||item.type)===type&&item.securityPassed).length),0),validPharma=Math.min(required.pharma||0,scanned.filter(item=>(item.trainingType||item.type)==='pharma'&&item.securityPassed&&item.temperatureC>=2&&item.temperatureC<=8).length);
  const aboard=[...holdContents.front,...holdContents.aft].filter(item=>item.userData.trainingTaskId===task.id),loadedCorrect=Object.entries(required).reduce((sum,[type,count])=>sum+Math.min(count,aboard.filter(item=>item.userData.trainingType===type).length),0),cg=cgValue(),cgDistance=cg<18?18-cg:cg>32?cg-32:0;
  const dispatchProgress=Math.max(0,...[loader1,loader2].filter(vehicle=>vehicle.userData.trainingTaskId===task.id).map(vehicle=>vehicle.userData.trainingTaskDispatchProgress||0));
  const ecommerceA1=aboard.some(item=>item.userData.trainingType==='ecommerce'&&item.userData.slotCode==='A1'),priorityPoints=task.template.requiresPrioritySlot?(ecommerceA1?5:0):5;
  const score=Math.floor(25*matches/requiredTotal+15*passedCount/requiredTotal+10*validPharma/(required.pharma||1)+15*loadedCorrect/requiredTotal+(loadedCorrect>=requiredTotal?Math.max(0,15-cgDistance*1.5):0)+10*dispatchProgress+Math.max(0,5-task.violations.size*5)+priorityPoints);
  $('#trainer-score').textContent=`${score}%`;$('#trainer-score-bar').style.width=`${score}%`;
  const feedback=[];if(scanned.length<requiredTotal)feedback.push(words.fbScan);else if(matches<requiredTotal)feedback.push(words.fbType);if(scanned.length>requiredTotal)feedback.push(words.fbExtraCargo);if(passedCount<requiredTotal)feedback.push(words.fbXray);if(validPharma<(required.pharma||0))feedback.push(words.fbPharma);if(loadedCorrect<requiredTotal)feedback.push(words.fbLoad);if(loadedCorrect>=requiredTotal&&cgDistance>0)feedback.push(words.fbMac);if(task.template.requiresPrioritySlot&&!ecommerceA1)feedback.push(words.fbPriority);if(dispatchProgress<1)feedback.push(words.fbDispatch);if(task.violations.has('speed'))feedback.push(words.fbSpeed);if(task.violations.has('fuelOverlap')||task.violations.has('loadDuringFuel'))feedback.push(words.fbFuel);if(score>=100)feedback.splice(0,feedback.length,words.fbPerfect);else if(!feedback.length)feedback.push(words.fbNoTask);
  const list=$('#trainer-feedback');list.replaceChildren();for(const [index,message]of feedback.entries()){const item=document.createElement('p');item.textContent=message;item.className=score>=100?'trainer-good':index===0?'trainer-info':'';list.append(item);}
}

// Smart Air-Logistics — локальный учебный прототип. API-ключ используется только в браузере.
function $(selector) {
  return document.querySelector(selector);
}
function timeoutSignal(timeoutMs){
  if(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')return AbortSignal.timeout(timeoutMs);
  const controller=new AbortController();
  const timer=window.setTimeout(()=>controller.abort(),timeoutMs);
  controller.signal.addEventListener('abort',()=>window.clearTimeout(timer),{once:true});
  return controller.signal;
}
function on(target,eventName,handler,options){
  const element=typeof target==='string'?document.querySelector(target):target;
  if(!element||typeof element.addEventListener!=='function'){
    console.warn(`Skipped ${eventName} handler: element not found`,target);
    return null;
  }
  element.addEventListener(eventName,handler,options);
  return element;
}
const canvas = $('#scene-canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#101d27');
scene.fog = new THREE.Fog('#101d27', 48, 105);
const standardSceneFog=scene.fog;
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 180);
camera.position.set(26, 22, 31);
camera.lookAt(0,0,0);
let renderer=null,webglLost=false;
let firstSceneFrame=false;
function showWebGLFallback(message='Видеодрайвер не смог отрисовать 3D-сцену. Обновите страницу; панель управления остаётся доступна.'){
  webglLost=true;canvas.hidden=true;$('#webgl-fallback').hidden=false;
  const description=$('#webgl-fallback [data-webgl="description"]');if(description)description.textContent=message;
  $('#scene-loader').classList.add('loaded');
}
try{
  // Передаём canvas самому Three.js: это надёжнее, чем заранее вручную
  // создавать WebGL-контекст и затем передавать его в renderer.
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
}catch(error){console.error('Не удалось создать WebGL renderer:',error);showWebGLFallback();}
if(renderer){
  try{renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;}
  catch(error){console.error('3D Init Error:',error);renderer.dispose();renderer=null;showWebGLFallback('Ошибка настройки WebGL. Панель управления остаётся доступна. Проверьте драйвер видеокарты и перезагрузите страницу.');}
}
if(renderer){on(renderer.domElement,'webglcontextlost',event=>{event.preventDefault();showWebGLFallback();});on(renderer.domElement,'webglcontextrestored',()=>{webglLost=false;canvas.hidden=false;$('#webgl-fallback').hidden=true;resize();});}
const fallbackControls={target:new THREE.Vector3(0,0,0),mouseButtons:{},touches:{},update(){},dollyIn(){},dollyOut(){}};
let controls=fallbackControls;
if(renderer){try{controls=new OrbitControls(camera,renderer.domElement);}catch(error){console.error('3D Init Error: OrbitControls:',error);renderer.dispose();renderer=null;showWebGLFallback('Не удалось запустить управление камерой. Панель управления остаётся доступна.');}}
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.enableRotate = true;
controls.enableZoom = true;
controls.enablePan = true;
controls.rotateSpeed = 0.62;
controls.zoomSpeed = 0.82;
controls.panSpeed = 0.68;
controls.screenSpacePanning = true;
controls.mouseButtons.LEFT = THREE.MOUSE.ROTATE;
controls.mouseButtons.MIDDLE = THREE.MOUSE.DOLLY;
controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;
if(controls.touches){controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;}
controls.target.set(0, 0, 0);
controls.update();
controls.minDistance = 9;
controls.maxDistance = 58;
controls.maxPolarAngle = Math.PI * 0.49;

const mat = (color, roughness = 0.62, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const materials = {
  concrete: mat('#37444a', 0.94), concreteLine: mat('#d5b84e', 0.8), whiteLine: mat('#d7dfd8', 0.85),
  terminal: mat('#303d43', 0.82), terminalLight: mat('#63737a', 0.7), door: mat('#18272e', 0.76),
  plane: mat('#e3e7e8', 0.34, 0.18), planeAccent: mat('#8ca0a6', 0.36, 0.32), militaryPlane: mat('#687580', 0.56, 0.18), militaryAccent: mat('#414c58', 0.48, 0.24), dreamlifterBlue: mat('#315f9a', 0.4, 0.2), glass: mat('#244a5b', 0.18, 0.35, { transparent: true, opacity: 0.78, metalness: 0.35 }),
  rubber: mat('#111719', 0.91), wheelHub: mat('#91a0a0', 0.34, 0.65), blue: mat('#2388d2', 0.36, 0.25), green: mat('#35a66a', 0.4, 0.2), orange: mat('#ed8b31', 0.42, 0.16),
  uldBlue: mat('#316b96', 0.57, 0.25), uldGreen: mat('#57916e', 0.57, 0.2), metal: mat('#758589', 0.36, 0.72), dark: mat('#15232a', 0.7, 0.22),
  lamp: new THREE.MeshStandardMaterial({ color: '#d8e3ce', emissive: '#e5f6c6', emissiveIntensity: 1.4 }),
  cyanLine: new THREE.MeshBasicMaterial({ color: '#4bc4d7', transparent: true, opacity: 0.78 }),
  gpsLine: new THREE.MeshBasicMaterial({ color: '#c4f35b', transparent: true, opacity: 0.9 })
};
scene.add(new THREE.AmbientLight('#d9e7ed',.7));
const hemi = new THREE.HemisphereLight('#d8edf4', '#58625c', 2.1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff5df', 3.8); sun.position.set(-16, 28, 13); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -35; sun.shadow.camera.right = 35; sun.shadow.camera.top = 35; sun.shadow.camera.bottom = -35; sun.shadow.bias = -0.0002; scene.add(sun);
const fill = new THREE.DirectionalLight('#8cc9e6', 0.9); fill.position.set(12, 14, -22); scene.add(fill);

function mesh(geometry, material, parent, position = [0, 0, 0], name = '') {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position); object.castShadow = true; object.receiveShadow = true;
  if (name) object.name = name;
  parent.add(object); return object;
}
function box(parent, size, position, material, name = '') { return mesh(new THREE.BoxGeometry(...size), material, parent, position, name); }
function cylinder(parent, radiusTop, radiusBottom, length, position, material, axis = 'y', segments = 24) {
  const object = mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, length, segments, 1), material, parent, position);
  if (axis === 'x') object.rotation.z = Math.PI / 2;
  if (axis === 'z') object.rotation.x = Math.PI / 2;
  return object;
}
function line(points, material, parent = scene, radius = 0.035) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(32, points.length * 12), radius, 6, false), material);
  tube.receiveShadow = true; parent.add(tube); return tube;
}
function cargoFuselageGeometry(length, radius, doorRanges) {
  const geometry = new THREE.BufferGeometry();
  const axialSegments = 144, radialSegments = 72, rowLength = radialSegments + 1;
  const vertices = [], indices = [];
  for (let axial = 0; axial <= axialSegments; axial++) {
    const x = -length / 2 + length * axial / axialSegments;
    for (let radial = 0; radial <= radialSegments; radial++) {
      const theta = Math.PI * 2 * radial / radialSegments;
      vertices.push(x, radius * Math.cos(theta), radius * Math.sin(theta));
    }
  }
  for (let axial = 0; axial < axialSegments; axial++) {
    const xMid = -length / 2 + length * (axial + .5) / axialSegments;
    for (let radial = 0; radial < radialSegments; radial++) {
      const thetaMid = Math.PI * 2 * (radial + .5) / radialSegments;
      const isCargoDoorOpening = thetaMid > .72 && thetaMid < 2.42 && doorRanges.some(([minX,maxX]) => xMid > minX && xMid < maxX);
      if (isCargoDoorOpening) continue;
      const a = axial * rowLength + radial;
      const b = (axial + 1) * rowLength + radial;
      const c = b + 1;
      const d = a + 1;
      indices.push(a,c,b,a,d,c);
    }
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
function cargoDoorGeometry(width, radius, hingeY, arcSegments = 28) {
  const geometry = new THREE.BufferGeometry();
  const widthSegments = 12, columns = arcSegments + 1, vertices = [], indices = [];
  const topAngle = .72, bottomAngle = 2.42;
  for (let across = 0; across <= widthSegments; across++) {
    const x = -width / 2 + width * across / widthSegments;
    for (let arc = 0; arc <= arcSegments; arc++) {
      const theta = topAngle + (bottomAngle - topAngle) * arc / arcSegments;
      vertices.push(x, 3.45 + radius * Math.cos(theta) - hingeY, radius * Math.sin(theta));
    }
  }
  for (let across = 0; across < widthSegments; across++) for (let arc = 0; arc < arcSegments; arc++) {
    const a = across * columns + arc, b = (across + 1) * columns + arc, c = b + 1, d = a + 1;
    indices.push(a,c,b,a,d,c);
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices); geometry.computeVertexNormals(); geometry.computeBoundingSphere();
  return geometry;
}

// Перрон: фактура бетона, разметка стоянки и зона движения.
const ground = mesh(new THREE.PlaneGeometry(150, 120), materials.concrete, scene, [0, -0.12, 0]);
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
const apron = box(scene, [52, 0.12, 33], [0, -0.015, 1], mat('#465257', 0.92)); apron.castShadow = false;
// Лёгкие швы бетонных плит
for (let x = -25; x <= 25; x += 5) box(scene, [0.025, 0.012, 32], [x, 0.052, 1], mat('#687174', 0.95));
for (let z = -14; z <= 17; z += 5) box(scene, [51, 0.012, 0.025], [0, 0.052, z], mat('#687174', 0.95));
// Жёлтый контур стоянки и направляющие линии
line([[-13, .085, -9], [-13, .085, -13], [12, .085, -13], [12, .085, -9]], materials.concreteLine, scene, .055);
line([[-13, .085, 10], [-13, .085, 14], [12, .085, 14], [12, .085, 10]], materials.concreteLine, scene, .055);
line([[-18, .09, -1.4], [-13, .09, -1.4]], materials.whiteLine, scene, .045);
line([[12, .09, -1.4], [18, .09, -1.4]], materials.whiteLine, scene, .045);
// Разметка колёс и безопасных дорожек
for (const z of [-11.8, 12.8]) for (const x of [-10, -5, 0, 5, 10]) box(scene, [1.2, .018, .055], [x, .085, z], materials.whiteLine);
for (const x of [-24, 24]) line([[x, .09, -14], [x, .09, 15]], materials.concreteLine, scene, .045);

// Грузовой терминал на дальней стороне перрона.
const terminalGroup = new THREE.Group(); terminalGroup.position.set(0, 0, -25); scene.add(terminalGroup);
box(terminalGroup, [40, 8.2, 5], [0, 4.1, -1.4], materials.terminal, 'Здание грузового терминала');
box(terminalGroup, [41, .45, 5.5], [0, 8.42, -1.4], materials.terminalLight);
box(terminalGroup, [40, .42, 5.5], [0, .22, -1.4], mat('#202d32', .84));
for (let i = 0; i < 5; i++) {
  const x = -15 + i * 7.5;
  box(terminalGroup, [4.2, 4.7, .12], [x, 2.75, 1.18], materials.door, `Ворота ${i + 1}`);
  for (let y = .8; y < 5; y += .8) box(terminalGroup, [3.7, .035, .04], [x, y, 1.27], materials.terminalLight);
  box(terminalGroup, [4.7, .17, .22], [x, 5.25, 1.2], mat(i === 0 ? '#42a9e5' : '#b7c1bd', .45, .1));
}
box(terminalGroup, [12, 2.3, .2], [0, 6.8, 1.19], mat('#26363b', .5));
for (let i = 0; i < 8; i++) box(terminalGroup, [.14, 1.35, .08], [-5.2 + i * 1.48, 6.75, 1.32], i % 2 ? mat('#34464a') : mat('#66767a'));

// Рамка рентген-сканера на проходе от терминала к перрону.
const scanGate = new THREE.Group(); scanGate.position.set(0, 0, -20.2); scene.add(scanGate);
const scanGateMetal = mat('#586b70', .36, .72);
box(scanGate,[.22,3.3,.28],[-2.05,1.65,0],scanGateMetal,'Стойка рентген-сканера');
box(scanGate,[.22,3.3,.28],[2.05,1.65,0],scanGateMetal);
box(scanGate,[4.32,.24,.32],[0,3.22,0],scanGateMetal,'Рамка Computer Vision и X-Ray');
const scannerStatusMaterial=new THREE.MeshStandardMaterial({color:'#7be49a',emissive:'#4bdb7b',emissiveIntensity:1.4,roughness:.32});
const scannerStatusLamp=box(scanGate,[.42,.14,.12],[0,3.43,.03],scannerStatusMaterial,'Индикатор допуска груза');
const scanCurtainMaterial=new THREE.MeshBasicMaterial({color:'#54e5d0',transparent:true,opacity:.42});
for(let x=-1.65;x<=1.66;x+=.33)box(scanGate,[.025,2.85,.025],[x,1.58,.03],scanCurtainMaterial);
const scanFloor=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.9),new THREE.MeshBasicMaterial({color:'#51cdd4',transparent:true,opacity:.09,side:THREE.DoubleSide}));
scanFloor.rotation.x=-Math.PI/2;scanFloor.position.set(0,.07,0);scanGate.add(scanFloor);
let scannerPreview=null,scannerPreviewProgress=0,scannerPreviewColor='#7be49a';

// Ветроуказатель на краю перрона: горизонтальный конус вращается по азимуту ветра.
const windsock=new THREE.Group();windsock.position.set(-23,0,12);scene.add(windsock);
cylinder(windsock,.08,.11,3.1,[0,1.55,0],materials.metal,'y',14);
cylinder(windsock,.38,.42,.16,[0,.08,0],materials.dark,'y',18);
const windSockPivot=new THREE.Group();windSockPivot.position.set(0,3.05,0);windsock.add(windSockPivot);
const sockWhite=mat('#e8e2ca',.72),sockOrange=mat('#ee743e',.55);
cylinder(windSockPivot,.19,.25,.52,[.26,0,0],sockOrange,'x',14);
cylinder(windSockPivot,.13,.19,.52,[.78,0,0],sockWhite,'x',14);
cylinder(windSockPivot,.075,.13,.58,[1.33,0,0],sockOrange,'x',14);
cylinder(windSockPivot,.012,.075,.34,[1.79,0,0],sockWhite,'x',14);
line([[0,2.8,0],[-.9,1.6,.3]],materials.metal,windsock,.025);

const lightPylons = [];
for (const [x, z] of [[-22, -18], [22, -18], [-24, 15], [24, 15]]) {
  const pole = cylinder(scene, .11, .22, 11, [x, 5.5, z], materials.metal);
  cylinder(scene, .45, .5, .15, [x, .12, z], materials.dark);
  const arm = box(scene, [2.8, .12, .16], [x + (x < 0 ? 1 : -1), 10.85, z], materials.metal);
  for (let i = 0; i < 3; i++) {
    const lamp = mesh(new THREE.BoxGeometry(.4, .18, .35), materials.lamp, scene, [x + (x < 0 ? .2 + i * .65 : -.2 - i * .65), 10.7, z]);
    const light = new THREE.PointLight('#e9f4d3', .32, 17, 2); light.position.copy(lamp.position); scene.add(light);
  }
  lightPylons.push(pole, arm);
}

// Самолёт собирается из примитивов вдоль оси X.
const planePivot = new THREE.Group(); planePivot.position.set(0, 0, 0); scene.add(planePivot);
let planeVisual = new THREE.Group(); planeVisual.name = 'Стандартная модель самолёта'; planePivot.add(planeVisual);
const AIRCRAFT_MODELS = {
  dreamlifter: { label: { ru: 'Boeing 747-400 LCF Dreamlifter', kk: 'Boeing 747-400 LCF Dreamlifter', en: 'Boeing 747-400 LCF Dreamlifter' }, short: { ru: 'Dreamlifter', kk: 'Dreamlifter', en: 'Dreamlifter' } },
  c17: { label: { ru: 'Boeing C-17 Globemaster III', kk: 'Boeing C-17 Globemaster III', en: 'Boeing C-17 Globemaster III' }, short: { ru: 'C-17 Globemaster III', kk: 'C-17 Globemaster III', en: 'C-17 Globemaster III' } },
  generic: { label: { ru: 'Двухдвигательный грузовой самолёт · тип не определён', kk: 'Қос қозғалтқышты жүк ұшағы · түрі анықталмаған', en: 'Twin-engine freighter · type unidentified' }, short: { ru: 'Двухдвигательный', kk: 'Қос қозғалтқышты', en: 'Twin-engine' } }
};
let selectedAircraftModel = 'dreamlifter';
let uploadedModelName = '';
function createAircraft(parent, modelId = selectedAircraftModel) {
  const aircraft = new THREE.Group(); parent.add(aircraft);
  const aircraftPaint = modelId === 'c17' ? materials.militaryPlane : materials.plane;
  const aircraftAccent = modelId === 'c17' ? materials.militaryAccent : materials.planeAccent;
  // Гладкая оболочка фюзеляжа с настоящими проёмами двух грузовых люков.
  const fuselage = mesh(cargoFuselageGeometry(20.2, 1.05, [[-5.98,-.52],[2.18,6.52]]), aircraftPaint, aircraft, [0,3.45,0], 'Фюзеляж с грузовыми проёмами');
  fuselage.name = 'Фюзеляж';
  const nose = mesh(new THREE.SphereGeometry(1, 32, 20), aircraftPaint, aircraft, [-10, 3.45, 0], 'Носовой обтекатель'); nose.scale.set(1.55, .84, .84);
  const tailCone = mesh(new THREE.ConeGeometry(.96, 2.8, 32), aircraftPaint, aircraft, [10.9, 3.45, 0]); tailCone.rotation.z = -Math.PI / 2;
  // Кабина пилотов: панорамное остекление и делители
  const cockpit = mesh(new THREE.SphereGeometry(1, 24, 14), materials.glass, aircraft, [-8.55, 4.07, 0]); cockpit.scale.set(1.45, .6, .91);
  for (const z of [-.43, .43]) {
    const pane = box(aircraft, [.035, .57, .035], [-8.8, 4.1, z], aircraftAccent); pane.rotation.z = -.17;
  }
  box(aircraft, [.08, .12, 1.5], [-8.2, 4.2, 0], aircraftAccent);
  // Стреловидные крылья — экструзия контура с тонким скруглённым профилем
  function wingShape(points, thickness, material, y) {
    const shape = new THREE.Shape(); shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]); shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .12, bevelThickness: .075, curveSegments: 8 });
    // Координаты контура заданы в X/Z, а ExtrudeGeometry строится в X/Y: укладываем профиль горизонтально.
    g.rotateX(-Math.PI / 2);
    const w = mesh(g, material, aircraft, [0, y - thickness / 2, 0]); w.castShadow = true; return w;
  }
  wingShape([[-1.2,-1.1],[1.3,-1.1],[8.0,-9.3],[8.8,-9.7],[7.6,-7.4],[2.5,0],[7.6,7.4],[8.8,9.7],[8.0,9.3],[1.3,1.1],[-1.2,1.1]], .32, aircraftPaint, modelId === 'c17' ? 4.05 : 3.08);
  if (modelId === 'dreamlifter') {
    // Верхняя надстройка отличает нестандартный увеличенный грузовой фюзеляж Dreamlifter.
    const hump = mesh(new THREE.SphereGeometry(1, 48, 32), aircraftPaint, aircraft, [-2.4, 4.02, 0], 'Увеличенная верхняя палуба Dreamlifter');
    hump.scale.set(7.5, 1.0, 1.13);
  }
  // Закрылки и законцовки
  for (const side of [-1, 1]) {
    const wingtip = box(aircraft, [.48, modelId === 'c17' ? .7 : .28, .45], [8.05, modelId === 'c17' ? 4.35 : 3.18, side * 9.25], aircraftAccent); wingtip.rotation.y = side * -.12;
    const nav = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 10), mat(side > 0 ? '#ff4c48' : '#5ac4ff', .24, .2, { emissive: side > 0 ? '#ff251a' : '#248dff', emissiveIntensity: 1.6 })); nav.position.set(8.1, 3.25, side * 9.52); aircraft.add(nav); nav.userData.navLight = true;
    line([[1.9,modelId === 'c17' ? 4.23 : 3.27,side*2],[5.7,modelId === 'c17' ? 4.23 : 3.27,side*6.3]], aircraftAccent, aircraft, .045);
    box(aircraft, [3.8, .07, .28], [4.35, 3.29, side * 5.25], mat('#b6c3c4', .38, .35));
  }
  // Горизонтальные стабилизаторы и киль
  wingShape([[8.4,-.55],[9.1,-.55],[11.7,-3.5],[12.1,-3.6],[11.5,-2.5],[9.8,0],[11.5,2.5],[12.1,3.6],[11.7,3.5],[9.1,.55],[8.4,.55]], .24, aircraftPaint, modelId === 'c17' ? 6.35 : 4.05);
  const finShape = new THREE.Shape(); finShape.moveTo(8.6,3.8); finShape.lineTo(11.3,3.8); finShape.lineTo(12.4,7.1); finShape.lineTo(12.1,7.35); finShape.lineTo(10.6,7.0); finShape.lineTo(9.4,4.5); finShape.closePath();
  const fin = mesh(new THREE.ExtrudeGeometry(finShape, { depth: .35, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 2 }), modelId === 'dreamlifter' ? materials.dreamlifterBlue : aircraftPaint, aircraft, [0, 0, -.175]);
  // Два подкрыльевых турбовентиляторных двигателя
  const fanAssemblies = [];
  const engineStations = modelId === 'generic' ? [[-5.0,2.65],[5.0,2.65]] : modelId === 'c17' ? [[-6.25,4.25],[-2.35,1.55],[2.35,1.55],[6.25,4.25]] : [[-7.0,4.55],[-3.6,1.55],[3.6,1.55],[7.0,4.55]];
  for (const [z,x] of engineStations) {
    const side = Math.sign(z), y = modelId === 'c17' ? 2.55 : 1.65;
    const radius = modelId === 'generic' ? .82 : modelId === 'dreamlifter' ? .71 : .67;
    const engine = cylinder(aircraft, radius, radius + .12, 3.8, [x, y, z], aircraftAccent, 'x', 32); engine.name = `Двигатель ${side > 0 ? 'правый' : 'левый'} ${Math.abs(z).toFixed(1)}`;
    cylinder(aircraft, radius * .82, radius * .9, .18, [x - 1.92, y, z], materials.dark, 'x', 32);
    cylinder(aircraft, radius * .74, radius * .74, .08, [x - 2.03, y, z], materials.metal, 'x', 32);
    const fan = new THREE.Group(); fan.position.set(x - 1.94, y, z); fan.rotation.y = Math.PI / 2; aircraft.add(fan);
    cylinder(fan, .12, .12, .12, [0, 0, 0], materials.metal, 'z', 16);
    for (let i = 0; i < 16; i++) {
      const blade = mesh(new THREE.BoxGeometry(.09, radius * .67, .035), aircraftAccent, fan, [0, radius * .48, 0]); blade.rotation.z = i * Math.PI / 8; blade.rotation.x = -.16;
    }
    fanAssemblies.push(fan);
    // Крепление двигателя к крылу
    const wingRootZ = Math.sign(z) * Math.min(Math.abs(z) - .35, 8.8);
    line([[x + .25, y + .35, z],[x + 1.05,modelId === 'c17' ? 3.95 : 3.05,wingRootZ]], materials.metal, aircraft, .105);
  }
  // Шасси, стойки, тормоза и пары колёс
  function wheel(x, y, z, radius = .45, width = .25) {
    const w = cylinder(aircraft, radius, radius, width, [x,y,z], materials.rubber, 'z', 20);
    cylinder(aircraft, radius * .42, radius * .42, width + .025, [x,y,z + width * .12], materials.wheelHub, 'z', 16);
  }
  line([[-7.2,3.0,0],[-7.7,1.0,0]], materials.metal, aircraft, .095); wheel(-7.78,.52,0,.48,.36);
  if (modelId !== 'c17') for (const z of [-3.5, 3.5]) {
    line([[2.7,3.0,z*.75],[3.2,1.1,z]], materials.metal, aircraft, .12);
    for (const offset of [-.35,.35]) wheel(3.35,.62,z+offset,.59,.32);
    box(aircraft,[.23,.08,1.35],[3.22,1.28,z],mat('#788586',.4,.65));
  }
  if (modelId === 'c17') {
    // У C-17 по три стойки тележки на каждой стороне и выраженная кормовая рампа.
    for (const side of [-1, 1]) {
      line([[3.2,3.0,side*2.8],[3.75,1.0,side*3.45]], materials.metal, aircraft, .11);
      for (let axle=0;axle<3;axle++) for (const pair of [-.23,.23]) wheel(3.55+axle*.58,.58,side*3.45+pair,.42,.22);
    }
    const ramp = box(aircraft,[3.0,.18,.12],[10.35,2.45,0],materials.militaryAccent,'Кормовая грузовая рампа C-17');
    ramp.rotation.z = -.3;
  }
  if (modelId === 'generic') {
// Ряды небольших иллюминаторов подчёркивают пассажирский силуэт типового лайнера.
    const windowMaterial = new THREE.MeshStandardMaterial({color:'#182a36',metalness:.2,roughness:.3,emissive:'#0b1821',emissiveIntensity:.2});
    for (const side of [-1,1]) for (let x=-6.7; x<=7.2; x+=.48) {
      const window = mesh(new THREE.SphereGeometry(.075,10,8),windowMaterial,aircraft,[x,3.93,side*.96]);
      window.scale.set(1,.72,.2);
    }
  }
  // Внутренние грузовые ниши, пол главной палубы, роликовые дорожки и откидные створки.
  const doors = {};
  for (const [hold, x, width] of [['front',-3.25,5.3],['aft',4.35,4.2]]) {
    box(aircraft,[width-.22,1.42,.08],[x,3.48,-.82],mat('#26343a',.88,.04),hold==='front'?'Cargo Hold 1 · внутренняя стенка':'Cargo Hold 2 · внутренняя стенка');
    box(aircraft,[width-.12,.12,1.46],[x,2.75,-.02],mat('#48565a',.72,.16),hold==='front'?'Cargo Hold 1 · пол':'Cargo Hold 2 · пол');
    for(const z of [-.49,.49])box(aircraft,[width-.32,.055,.09],[x,2.84,z],materials.metal);
    const door = new THREE.Group(); door.name = hold === 'front' ? 'Передний грузовой отсек' : 'Задний грузовой отсек';
    door.position.set(x,4.25,0); aircraft.add(door);
    const panel = mesh(cargoDoorGeometry(width-.08,1.075,4.25),mat('#75888c',.34,.42),door,[0,0,0],door.name);
    panel.userData.clickable = hold === 'front' ? 'holdFront' : 'holdAft';
    for (let i=0;i<5;i++) {
      const ribX=-(width-.5)/2+i*(width-.5)/4;
      const ribPoints=[];
      for(let step=0;step<=8;step++){const theta=.72+(2.42-.72)*step/8;ribPoints.push([ribX,3.45+1.105*Math.cos(theta)-4.25,1.105*Math.sin(theta)]);}
      line(ribPoints,materials.planeAccent,door,.022);
    }
    door.userData.hold = hold; door.userData.closedY = 0; doors[hold] = door;
    // Усиленный контур проёма, заметный при открытом люке и в X-Ray.
    for(const edgeX of [-1,1])box(aircraft,[.105,1.62,.1],[x+edgeX*(width/2),3.48,1.015],materials.dark);
    box(aircraft,[width+.12,.105,.1],[x,4.25,1.015],materials.dark);
    box(aircraft,[width+.12,.105,.1],[x,2.71,1.015],materials.dark);
    // Направляющие грузовой палубы внутри обоих отсеков.
    for(let i=0;i<4;i++)box(aircraft,[.055,.08,1.12],[x-width/2+.32+i*(width-.64)/3,2.88,.03],materials.metal);
  }
  aircraft.userData = { type:'aircraft', clickable:'aircraft', modelId, label:AIRCRAFT_MODELS[modelId].label[language], doors, fans:fanAssemblies, navLights:aircraft.children.filter(o=>o.userData.navLight) };
  return aircraft;
}
createAircraft(planeVisual, selectedAircraftModel);
function selectAircraftModel(modelId) {
  if (!AIRCRAFT_MODELS[modelId]) return;
  simulationEpoch++;
  setHover(null);
  doorsOpen = { front: false, aft: false };
  selectedAircraftModel = modelId;
  uploadedModelName = '';
  const oldVisual = planeVisual;
  planePivot.remove(oldVisual);
  oldVisual.traverse(object => { if (object.geometry) object.geometry.dispose(); });
  planeVisual = new THREE.Group();
  planeVisual.name = AIRCRAFT_MODELS[modelId].label[language];
  planePivot.add(planeVisual);
  createAircraft(planeVisual, modelId);
  $('#toggle-cargo-doors').disabled = false;
  if (xrayEnabled) setXray(true);
  updateAircraftChoiceSelection(modelId);
  applyAircraftTranslations();
  if (selectedKey === 'aircraft' && !$('#inspector-card').hidden) pointerCard('aircraft');
}
function updateAircraftChoiceSelection(modelId) {
  document.querySelectorAll('[data-aircraft-model]').forEach(button => {
    const active = button.dataset.aircraftModel === modelId;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
function applyAircraftTranslations() {
  for (const [id, model] of Object.entries(AIRCRAFT_MODELS)) {
    const label = $(`#model-label-${id}`);
    if (label) label.textContent = model.short[language];
    const button = document.querySelector(`[data-aircraft-model="${id}"]`);
    if (button) button.title = model.label[language];
  }
  const aircraft = planeVisual.children.find(child => child.userData?.type === 'aircraft');
  if (aircraft && AIRCRAFT_MODELS[aircraft.userData.modelId]) {
    aircraft.userData.label = AIRCRAFT_MODELS[aircraft.userData.modelId].label[language];
    planeVisual.name = aircraft.userData.label;
  }
}
document.querySelectorAll('[data-aircraft-model]').forEach(button => on(button,'click', () => selectAircraftModel(button.dataset.aircraftModel)));
const cargoRoot = new THREE.Group(); cargoRoot.name='Контейнеры в отсеках'; planePivot.add(cargoRoot);
const holdContents = { front: [], aft: [] };
const holdSlots = { front: [], aft: [] };
for(const [hold,x,width] of [['front',-3.25,5.3],['aft',4.35,4.2]]){
  for(let row=0;row<2;row++)for(let i=0;i<4;i++)holdSlots[hold].push(new THREE.Vector3(x-width/2+.55+i*(width-1.1)/3,2.9,row===0?-.58:.58));
}
const holdSlotCodes={front:['A1','B1','C1','D1','A2','B2','C2','D2'],aft:['E1','F1','G1','H1','E2','F2','G2','H2']};

// Спецтехника, контейнеры и постоянные GPS-маршруты.
function makeVehicle(name, colorMaterial, position, kind) {
  const root = new THREE.Group(); root.position.set(...position); root.name=name; scene.add(root);
  const body = box(root,[2.4,.76,1.35],[0,1.0,0],colorMaterial,name);
  box(root,[1.05,.75,1.1],[-.48,1.72,0],mat('#24343b',.35,.2));
  box(root,[.75,.48,1.12],[-.48,1.76,.02],materials.glass);
  box(root,[1.4,.12,1.42],[.45,.65,0],materials.dark);
  const wheels=[];
  for(const x of [-.72,.78]) for(const z of [-.7,.7]){ cylinder(root,.33,.33,.2,[x,.43,z],materials.rubber,'z',16); wheels.push(root.children[root.children.length-1]); }
  const platform=new THREE.Group(); platform.position.set(.82,1.42,0); root.add(platform);
  if(kind==='loader'){
    box(platform,[2.05,.15,1.85],[.72,.12,0],materials.metal);
    for(const z of [-.74,.74]){
      line([[.05,.05,z*.72],[.8,1.25,z]],materials.metal,platform,.07);
      line([[.35,.08,z*.72],[1.15,1.22,z]],materials.metal,platform,.06);
    }
    box(platform,[.13,1.1,.12],[1.18,.7,.74],colorMaterial);
    box(platform,[.13,1.1,.12],[1.18,.7,-.74],colorMaterial);
  } else {
    cylinder(root,.76,.76,1.95,[.1,1.55,0],colorMaterial,'x',20);
    cylinder(root,.72,.72,1.7,[.1,1.55,0],colorMaterial,'x',24);
    box(root,[.14,.18,.14],[.4,1.86,.73],mat('#ebdcbb',.3));
  }
  const lights=[]; for(const z of [-.48,.48]){ const lamp=mesh(new THREE.SphereGeometry(.11,10,8),mat('#fff0a4',.2,.1,{emissive:'#ffbc46',emissiveIntensity:.8}),root,[-1.22,1.24,z]); lights.push(lamp); }
  const beaconColor=kind==='loader'?(colorMaterial===materials.blue?'#48caff':'#7cff91'):'#ffb34f';
  const beacon=new THREE.Group();beacon.position.set(0,3.05,0);root.add(beacon);
  const beaconStem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.03,.46,10),new THREE.MeshBasicMaterial({color:beaconColor,transparent:true,opacity:.62}));beaconStem.position.y=-.27;beacon.add(beaconStem);
  const beaconCore=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),new THREE.MeshBasicMaterial({color:beaconColor,transparent:true,opacity:.9,depthWrite:false}));beacon.add(beaconCore);
  const beaconRing=new THREE.Mesh(new THREE.TorusGeometry(.29,.025,8,32),new THREE.MeshBasicMaterial({color:beaconColor,transparent:true,opacity:.9}));beaconRing.rotation.x=Math.PI/2;beacon.add(beaconRing);
  const beaconHalo=new THREE.Mesh(new THREE.TorusGeometry(.42,.012,6,32),new THREE.MeshBasicMaterial({color:beaconColor,transparent:true,opacity:.45}));beaconHalo.rotation.x=Math.PI/2;beacon.add(beaconHalo);
  const beaconLight=new THREE.PointLight(beaconColor,1.25,5);beacon.add(beaconLight);
  const badgeCanvas=document.createElement('canvas');badgeCanvas.width=512;badgeCanvas.height=96;const badgeContext=badgeCanvas.getContext('2d');
  badgeContext.fillStyle='#07131de8';badgeContext.strokeStyle=beaconColor;badgeContext.lineWidth=5;badgeContext.beginPath();badgeContext.roundRect(4,4,504,88,20);badgeContext.fill();badgeContext.stroke();
  badgeContext.fillStyle=beaconColor;badgeContext.font='700 32px monospace';badgeContext.textAlign='center';badgeContext.textBaseline='middle';badgeContext.fillText('GPS / GLONASS  ·  18 km/h',256,48);
  const badgeTexture=new THREE.CanvasTexture(badgeCanvas);badgeTexture.colorSpace=THREE.SRGBColorSpace;
  const badge=new THREE.Sprite(new THREE.SpriteMaterial({map:badgeTexture,transparent:true,depthTest:false}));badge.position.y=.68;badge.scale.set(3.25,.61,1);beacon.add(badge);
  const clickable=kind==='loader'?(name.includes('1')?'loader1':'loader2'):'tug';
  root.userData={type:kind==='loader'?'loader':'tug',clickable,label:name,platform,wheels,lights,beacon,beaconCore,beaconRing,beaconHalo,beaconLight,badge,basePosition:new THREE.Vector3(...position),colorMaterial,routeProgress:0,routeDistance:0,speedKmh:18,lastCargoWeight:0,animating:false,servicing:false,atAircraft:false,returning:false};
  body.userData.clickable=clickable;
  return root;
}
const loader1=makeVehicle('High-Loader 1 · e-commerce и медикаменты',materials.blue,[-17,0,-17],'loader');
const loader2=makeVehicle('High-Loader 2 · стандартный груз',materials.green,[-8,0,-17],'loader');
const tug=makeVehicle('Топливозаправщик / тягач',materials.orange,[1,0,-17],'tug');
loader1.userData.routeId='loader1';loader2.userData.routeId='loader2';tug.userData.routeId='tug';
function addSupportTruck(name,position,color){const root=new THREE.Group();root.name=name;root.position.set(...position);scene.add(root);box(root,[2.35,.78,1.25],[0,.92,0],mat(color,.48,.12),name);box(root,[.88,.8,1.12],[-.48,1.68,0],materials.glass);for(const x of [-.72,.76])for(const z of [-.65,.65])cylinder(root,.29,.29,.16,[x,.34,z],materials.rubber,'z',14);return root;}
const passengerStairs=addSupportTruck('Пассажирский трап',[11,0,6],'#5b8d9a');
box(passengerStairs,[3.3,.15,1.25],[1.75,2.03,0],materials.metal).rotation.z=-.43;
for(let step=0;step<8;step++){const stair=box(passengerStairs,[.42,.12,1.05],[.25+step*.37,.75+step*.18,0],mat('#aab9b7',.65,.18));stair.rotation.z=-.43;}
for(const z of [-.51,.51])line([[.05,.68,z],[3.3,2.55,z]],materials.metal,passengerStairs,.055);
const baggageConveyor=addSupportTruck('Багажный ленточный транспортёр',[-14,0,-8],'#d18b43');
const conveyorBelt=box(baggageConveyor,[3.4,.14,.86],[1.65,1.65,0],mat('#252d31',.8,.1));conveyorBelt.rotation.z=-.2;
for(const x of [.3,2.9])cylinder(baggageConveyor,.09,.09,.92, [x,1.58,0],materials.metal,'z',12);
const deicingTruck=addSupportTruck('De-icing truck',[15,0,-14],'#d9a42d');
cylinder(deicingTruck,.58,.58,1.28,[.35,1.72,0],mat('#d2d8d6',.42,.34),'x',20);
box(deicingTruck,[.13,.16,.13],[1.1,2.2,.65],mat('#252e31',.45,.4));
line([[.1,2.35,-.6],[1.15,4.05,-.6],[3.25,4.05,-.6]],materials.orange,deicingTruck,.085);
const deicingBasePosition=deicingTruck.position.clone();let deicingDispatch=null;
function dispatchDeicingTruck(){if(deicingDispatch)return;const destination=new THREE.Vector3(8,0,1);const curve=new THREE.CatmullRomCurve3([deicingBasePosition.clone(),new THREE.Vector3(14,0,-9),new THREE.Vector3(11,0,-5),new THREE.Vector3(9,0,-2),destination]);deicingDispatch={curve,distance:0,length:curve.getLength(),waiting:0,returning:false};}
function animateDeicingTruck(delta){if(!deicingDispatch)return;const state=deicingDispatch;if(state.waiting>0){state.waiting-=delta;if(state.waiting<=0){state.returning=true;state.curve=new THREE.CatmullRomCurve3(state.curve.points.slice().reverse());state.distance=0;state.length=state.curve.getLength();}return;}state.distance=Math.min(state.length,state.distance+delta*2.8);const progress=state.length?state.distance/state.length:1;deicingTruck.position.copy(state.curve.getPointAt(progress));const tangent=state.curve.getTangentAt(progress);deicingTruck.rotation.y=Math.atan2(tangent.x,tangent.z);if(progress>=1){if(state.returning){deicingTruck.position.copy(deicingBasePosition);deicingTruck.rotation.set(0,0,0);deicingDispatch=null;}else state.waiting=2.5;}}
let snowParticles=null,snowParticleSpeeds=[];
function enableSnowParticles(){if(snowParticles)return;const count=720,positions=new Float32Array(count*3);snowParticleSpeeds=new Float32Array(count);for(let i=0;i<count;i++){positions[i*3]=-28+Math.random()*56;positions[i*3+1]=Math.random()*19+.5;positions[i*3+2]=-30+Math.random()*48;snowParticleSpeeds[i]=2.4+Math.random()*3.2;}const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));const material=new THREE.PointsMaterial({color:'#d9f1f6',size:.14,transparent:true,opacity:.86,depthWrite:false,sizeAttenuation:true});snowParticles=new THREE.Points(geometry,material);snowParticles.name='Анимированный снегопад';scene.add(snowParticles);}
function disableSnowParticles(){if(!snowParticles)return;scene.remove(snowParticles);snowParticles.geometry.dispose();snowParticles.material.dispose();snowParticles=null;snowParticleSpeeds=[];}
function makeULD(name, material, position, weight=2.5){
  const root=new THREE.Group(); root.position.set(...position); root.name=name; scene.add(root);
  const base=box(root,[1.75,.18,1.55],[0,.1,0],materials.metal);
  const body=mesh(new THREE.BoxGeometry(1.45,1.42,1.32),material,root,[0,.88,0],name);
  body.geometry.translate(0,.04,0); body.userData.clickable='uld';
  box(root,[1.52,.09,1.38],[0,1.65,0],mat('#d0d5cb',.52,.15));
  for(let i=0;i<4;i++) box(root,[.035,1.12,.035],[-.58+i*.39,.9,.68],mat('#99afb0',.55,.2));
  const cargoClass=material===materials.uldBlue?'urgent':'standard';root.userData={type:'uld',clickable:'uld',label:name,weight,body,basePosition:new THREE.Vector3(...position),cargoClass,priorityTransit:cargoClass==='urgent',containerType:'AKE / LD3',loaded:false}; return root;
}
const ulds=[makeULD('ULD · Срочная посылка 01',materials.uldBlue,[-17,0,-21],2.4),makeULD('ULD · Срочная посылка 02',materials.uldBlue,[-13,0,-21],2.1),makeULD('ULD · Стандартный груз 03',materials.uldGreen,[-8,0,-21],3.0),makeULD('ULD · Стандартный груз 04',materials.uldGreen,[-4,0,-21],2.6)];
// GPS/ГЛОНАСС-маршруты обходят ворота и подходят к переднему или заднему грузовому люку.
const routePaths={
  loader1:[[-17,.18,-17],[-17,.18,-12],[-16,.18,-7],[-13,.18,-3],[-9,.18,.3],[-6.1,.18,2.25],[-4.7,.18,2.25]],
  loader2:[[-8,.18,-17],[-7,.18,-12],[-5,.18,-8],[-2,.18,-4],[1,.18,-1],[3.5,.18,1.5],[5.2,.18,2.3]],
  tug:[[1,.18,-17],[4,.18,-13],[8,.18,-9],[12,.18,-4],[14,.18,2],[12,.18,7]]
};
const routeLines={};
const routeColors={loader1:'#42c9ff',loader2:'#a8f05a',tug:'#ffad45'};
for(const id of Object.keys(routePaths)){
  const pts=routePaths[id].map(point=>new THREE.Vector3(...point));
  const route=new THREE.Group();route.name=`Траектория GPS/ГЛОНАСС · ${id}`;route.userData.dots=[];
  const glowCurve=new THREE.CatmullRomCurve3(pts);
  const glow=new THREE.Mesh(new THREE.TubeGeometry(glowCurve,Math.max(64,pts.length*16),.095,8,false),new THREE.MeshBasicMaterial({color:routeColors[id],transparent:true,opacity:.19,depthWrite:false}));
  glow.position.y=.02;route.add(glow);route.userData.glow=glow;
  const trajectory=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:routeColors[id],transparent:true,opacity:.98}));
  trajectory.name='GPS/ГЛОНАСС · линия маршрута';route.add(trajectory);route.userData.trajectory=trajectory;
  scene.add(route);route.visible=false;routeLines[id]=route;
  for(let i=0;i<pts.length-1;i++){
    const a=pts[i],b=pts[i+1],length=a.distanceTo(b);
    for(let d=.35;d<length;d+=1.05){const p=a.clone().lerp(b,d/length);const dot=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshBasicMaterial({color:routeColors[id]}));dot.position.copy(p).add(new THREE.Vector3(0,.05,0));route.add(dot);route.userData.dots.push(dot);}
  }
}
// Слоты для контейнеров и отметки ULD у ворот
for(const x of [-17,-13,-8,-4]){box(scene,[2,.07,1.8],[x,.08,-21],materials.dark);line([[x-1,.12,-22],[x+1,.12,-22]],materials.concreteLine,scene,.025);}

// Raycaster: наводка эмиссией и карточка инспектора по клику.
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
let hovered=null, selectedKey=null, selectedObject=null, highlighted=[];
const interactiveRoots=[planePivot,loader1,loader2,tug,...ulds];
function locateClickable(object){let node=object;while(node&&node!==scene){if(node.userData.clickable)return node;node=node.parent;}if(object.parent?.userData?.type)return object.parent;return null;}
function clearHighlight(){for(const {material,emissive,intensity} of highlighted){if(material.emissive){material.emissive.copy(emissive);material.emissiveIntensity=intensity;}}highlighted=[];}
function highlightObject(root,on){if(!on)return;const changed=new Set();root.traverse(o=>{if(!o.isMesh||!o.material)return;const list=Array.isArray(o.material)?o.material:[o.material];for(const material of list){if(material.emissive&&!changed.has(material)){changed.add(material);highlighted.push({material,emissive:material.emissive.clone(),intensity:material.emissiveIntensity});material.emissive.set('#83d75e');material.emissiveIntensity=.65;}}});}
function highlightTarget(root){const key=getKey(root);if(key==='aircraft')return planeVisual;if(key==='holdFront'||key==='holdAft')return inspectionObject(key);if(key==='loader1')return loader1;if(key==='loader2')return loader2;if(key==='tug')return tug;if(key==='uld'){let node=root;while(node&&node!==scene){if(node.userData?.type==='uld')return node;node=node.parent;}}return root;}
function setHover(root){if(root===hovered)return;clearHighlight();hovered=root;if(root)highlightObject(highlightTarget(root),true);canvas.style.cursor=root?'pointer':'grab';}
function inspectionObject(key){
  const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');
  if(key==='aircraft')return planePivot;
  if(key==='holdFront')return aircraft?.userData?.doors?.front||planePivot;
  if(key==='holdAft')return aircraft?.userData?.doors?.aft||planePivot;
  if(key==='loader1')return loader1;if(key==='loader2')return loader2;if(key==='tug')return tug;
  if(key==='uld'){
    let node=selectedObject;while(node&&node!==scene){if(node.userData?.type==='uld')return node;node=node.parent;}
  }
  return planePivot;
}
function gpsCoordinates(key){
  const worldPosition=inspectionObject(key).getWorldPosition(new THREE.Vector3());
  const latitude=43.23333+worldPosition.z*.0000135;
  const longitude=76.95000+worldPosition.x*.000018;
  return `${latitude.toFixed(5)}° N · ${longitude.toFixed(5)}° E`;
}
const pointerCard=(key)=>{
  const card=$('#inspector-card');const stats=$('#inspector-stats');const actions=$('#inspector-actions');
  const definitions={
    aircraft:{kicker:'ВОЗДУШНОЕ СУДНО',title:'Грузовой самолёт A330F',desc:'Широкофюзеляжный грузовой борт · Стоянка C-12',stats:[['РЕГИСТРАЦИЯ','UP-A330'],['ГОТОВНОСТЬ','На стоянке'],['ЗАГРУЖЕНО',`${totalWeight().toFixed(1)} т`],['ЦЕНТРОВКА',`${cgValue().toFixed(1)}% MAC`]],actions:[['toggle-doors','Открыть / закрыть грузовые люки'],['load-front','Загрузить контейнер в передний отсек'],['load-aft','Загрузить контейнер в задний отсек'],['autobalance','Автобалансировка ИИ']]},
    holdFront:{kicker:'ГРУЗОВОЙ ОТСЕК 01',title:'Передний отсек',desc:'Передняя секция главной палубы · до 8 ULD',stats:[['ЗАГРУЗКА',`${holdContents.front.length} / 8 ULD`],['МАССА',`${weightIn('front').toFixed(1)} т`]],actions:[['toggle-front','Открыть / закрыть люк'],['load-front','Загрузить контейнер'],['unload-front','Выгрузить контейнер']]},
    holdAft:{kicker:'ГРУЗОВОЙ ОТСЕК 02',title:'Задний отсек',desc:'Задняя секция главной палубы · до 8 ULD',stats:[['ЗАГРУЗКА',`${holdContents.aft.length} / 8 ULD`],['МАССА',`${weightIn('aft').toFixed(1)} т`]],actions:[['toggle-aft','Открыть / закрыть люк'],['load-aft','Загрузить контейнер'],['unload-aft','Выгрузить контейнер']]},
    loader1:{kicker:'НАЗЕМНЫЙ ПАРК · E-COMMERCE',title:'High-Loader 1',desc:'Синий погрузчик · срочные e-commerce грузы и медикаменты',stats:[['ГРУЗОПОДЪЁМНОСТЬ','7.5 т'],['СТАТУС',loader1.userData.animating?'В пути':loader1.userData.servicing?'Загрузка у борта':loader1.userData.atAircraft?'У борта':'Готов'],['СКОРОСТЬ',`${loader1.userData.speedKmh} км/ч · лимит 20`],['АККУМУЛЯТОР','94%']],actions:[[loader1.userData.atAircraft?'return-loader1':'send-loader1',loader1.userData.atAircraft?'Вернуть на базу':'Отправить к самолёту'],['load-front','Загрузить ULD в Hold 1']]},
    loader2:{kicker:'НАЗЕМНЫЙ ПАРК · СТАНДАРТ',title:'High-Loader 2',desc:'Зелёный погрузчик · стандартные контейнеры',stats:[['ГРУЗОПОДЪЁМНОСТЬ','9.0 т'],['СТАТУС',loader2.userData.animating?'В пути':loader2.userData.servicing?'Загрузка у борта':loader2.userData.atAircraft?'У борта':'Готов'],['СКОРОСТЬ',`${loader2.userData.speedKmh} км/ч · лимит 20`],['АККУМУЛЯТОР','88%']],actions:[[loader2.userData.atAircraft?'return-loader2':'send-loader2',loader2.userData.atAircraft?'Вернуть на базу':'Отправить к самолёту'],['load-aft','Загрузить ULD в Hold 2']]},
    tug:{kicker:'НАЗЕМНЫЙ ПАРК · ОБСЛУЖИВАНИЕ',title:'Топливозаправщик / тягач',desc:'Оранжевая перронная машина · GPS/ГЛОНАСС',stats:[['ТОПЛИВО','18 400 л'],['СТАТУС',tug.userData.animating?'В пути':tug.userData.atAircraft?'У борта':'Готов'],['СКОРОСТЬ',`${tug.userData.speedKmh} км/ч · лимит 20`],['ГОТОВНОСТЬ','100%']],actions:[[tug.userData.atAircraft?'return-tug':'send-tug',tug.userData.atAircraft?'Вернуть на базу':'Подать к самолёту']]},
    uld:{kicker:'ГРУЗОВАЯ ЕДИНИЦА · ULD',title:'Контейнер ULD',desc:'Авиационный контейнер для главной палубы',stats:[['МАССА','2.4 т'],['СОСТОЯНИЕ','На перроне'],['КЛАСС','Стандарт']],actions:[['load-front','Загрузить в Hold 1'],['load-aft','Загрузить в Hold 2']]}
  };
  const data=definitions[key];if(!data)return;
  const words=TRANSLATIONS[language],localized=words.inspectors[key];if(localized)Object.assign(data,localized);
  if (key === 'aircraft') { data.title = uploadedModelName || AIRCRAFT_MODELS[selectedAircraftModel].label[language]; data.desc = uploadedModelName ? `${uploadedModelName} · ${language==='en'?'user model':language==='kk'?'пайдаланушы моделі':'пользовательская модель'}` : selectedAircraftModel === 'generic' ? AIRCRAFT_MODELS.generic.label[language] : words.inspectors.aircraft.desc; }
  const vehicleStatus=vehicle=>vehicle.userData.animating?(language==='en'?'En route':language==='kk'?'Жолда':'В пути'):vehicle.userData.servicing?(language==='en'?'Loading at aircraft':language==='kk'?'Бортқа тиеу':'Загрузка у борта'):vehicle.userData.atAircraft?(language==='en'?'At aircraft':language==='kk'?'Әуе кемесінің жанында':'У борта'):words.ready;
  if (key === 'loader1') { data.title='High-Loader 1';data.stats=[['ГРУЗОПОДЪЁМНОСТЬ','7.5 т'],['СТАТУС',vehicleStatus(loader1)],['СКОРОСТЬ','18 km/h · 15–20'],['АККУМУЛЯТОР','94%']];data.actions=[[loader1.userData.atAircraft?'return-loader1':'send-loader1',loader1.userData.atAircraft?words.return:words.send],['load-front',words.frontLoadButton]]; }
  if (key === 'loader2') { data.title='High-Loader 2';data.stats=[['ГРУЗОПОДЪЁМНОСТЬ','9.0 т'],['СТАТУС',vehicleStatus(loader2)],['СКОРОСТЬ','18 km/h · 15–20'],['АККУМУЛЯТОР','88%']];data.actions=[[loader2.userData.atAircraft?'return-loader2':'send-loader2',loader2.userData.atAircraft?words.return:words.send],['load-aft',words.aftLoadButton]]; }
  if (key === 'tug') { data.stats=[['ТОПЛИВО','18 400 л'],['СТАТУС',vehicleStatus(tug)],['СКОРОСТЬ','18 km/h · 15–20'],['ГОТОВНОСТЬ','100%']];data.actions=[[tug.userData.atAircraft?'return-tug':'send-tug',tug.userData.atAircraft?words.return:words.send]]; }
  if (key === 'aircraft') data.stats.push([words.cargoMass,`${totalWeight().toFixed(1)} ${words.tonnes}`]);
  if (key === 'holdFront'||key === 'holdAft') data.stats.push([words.status,doorsOpen[key==='holdFront'?'front':'aft']?words.openStatus:words.closedStatus]);
  if (key === 'loader1'||key === 'loader2') {const vehicle=key==='loader1'?loader1:loader2;data.stats.push([words.cargoMass,`${(vehicle.userData.cargo?.userData.weight??vehicle.userData.lastCargoWeight??0).toFixed(1)} ${words.tonnes}`]);}
  if (key === 'tug') data.stats.push([words.cargoMass,`0.0 ${words.tonnes}`]);
  if (key === 'uld') {let item=inspectionObject('uld');data.title=item.userData?.label||data.title;data.stats=[['МАССА',`${(item.userData?.weight||0).toFixed(1)} ${words.tonnes}`],['СТАТУС',item.userData?.loaded?words.loaded:item.userData?.reservedBy?words.enroute:words.onApron],['КЛАСС',item.userData?.cargoClass==='urgent'?words.urgentCargo:words.regularCargo]];}
  data.stats.push(['GPS/ГЛОНАСС',gpsCoordinates(key)]);
  const statNames={'РЕГИСТРАЦИЯ':words.registration,'ГОТОВНОСТЬ':words.readiness,'ЗАГРУЖЕНО':words.loaded,'ЦЕНТРОВКА':words.cg,'ЗАГРУЗКА':words.quantity,'МАССА':words.mass,'МАССА ГРУЗА':words.mass,'ГРУЗОПОДЪЁМНОСТЬ':words.capacity,'СКОРОСТЬ':language==='en'?'SPEED':language==='kk'?'ЖЫЛДАМДЫҚ':'СКОРОСТЬ','GPS/ГЛОНАСС':words.gpsPosition,'СТАТУС':words.status,'АККУМУЛЯТОР':words.battery,'ТОПЛИВО':words.fuel,'СОСТОЯНИЕ':words.condition,'КЛАСС':words.class};
  const statValues={'На стоянке':words.parked,'В пути':words.enroute,'Готов':words.ready,'В резерве':words.reserve,'На перроне':words.onApron,'Стандарт':words.regularCargo};
  const actionNames={'toggle-doors':words.toggleDoors,'toggle-front':words.openHold,'toggle-aft':words.openHold,'load-front':words.frontLoadButton,'load-aft':words.aftLoadButton,'unload-front':words.unload,'unload-aft':words.unload,'autobalance':words.autoBalance,'send-loader1':words.send,'return-loader1':words.return,'send-loader2':words.send,'return-loader2':words.return,'send-tug':words.send,'return-tug':words.return};
  data.stats=data.stats.map(([label,value])=>[statNames[label]||label,(statValues[value]||value).replaceAll(' т',` ${words.tonnes}`).replaceAll(' л',` ${words.litres}`)]);
  data.actions=data.actions.map(([action,label])=>[action,actionNames[action]||label]);
  $('#inspector-kicker').textContent=data.kicker;$('#inspector-title').textContent=data.title;$('#inspector-description').textContent=data.desc;
  stats.innerHTML=data.stats.map(s=>`<div class="inspector-stat"><span>${s[0]}</span><b>${s[1]}</b></div>`).join('');
  actions.innerHTML=data.actions.map(a=>`<button class="inspector-action" data-action="${a[0]}">${a[1]}</button>`).join('');
  const selectedVehicle=key==='loader1'?loader1:key==='loader2'?loader2:key==='tug'?tug:null;
  const movementButton=actions.querySelector('[data-action^="send-"], [data-action^="return-"]');
  if(movementButton&&selectedVehicle)movementButton.disabled=selectedVehicle.userData.animating||selectedVehicle.userData.servicing;
  card.hidden=false;
};
function getKey(root){if(!root)return null;const id=root.userData.clickable;if(id)return id;if(root.userData.type==='aircraft')return'aircraft';if(root.userData.type==='loader')return root===loader1?'loader1':'loader2';if(root.userData.type==='tug')return'tug';if(root.userData.type==='uld')return'uld';return null;}
let pointerDownPosition=null;
on(canvas,'pointerdown',event=>{pointerDownPosition={x:event.clientX,y:event.clientY};cameraTransition=null;},{passive:true});
on(canvas,'pointermove',event=>{const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(interactiveRoots,true);const found=hits.map(h=>locateClickable(h.object)).find(Boolean);setHover(found);});
on(canvas,'pointerleave',()=>setHover(null));
on(canvas,'click',event=>{const dragged=pointerDownPosition&&Math.hypot(event.clientX-pointerDownPosition.x,event.clientY-pointerDownPosition.y)>5;pointerDownPosition=null;if(dragged||!hovered)return;const key=getKey(hovered);if(key){selectedKey=key;selectedObject=hovered;pointerCard(key);recordAction('scene_object_inspected',key);}});
on(canvas,'pointercancel',()=>{pointerDownPosition=null;setHover(null);});
on(window,'keydown',event=>{if(event.key==='Escape'&&!$('#inspector-card').hidden){$('#inspector-card').hidden=true;selectedKey=null;selectedObject=null;}});
on($('#inspector-close'),'click',()=>{$('#inspector-card').hidden=true;selectedKey=null;selectedObject=null;});

function weightIn(hold){return holdContents[hold].reduce((sum,item)=>sum+item.userData.weight,0);}
function totalWeight(){return weightIn('front')+weightIn('aft');}
function cgValue(){const front=weightIn('front'),aft=weightIn('aft'),total=front+aft;return THREE.MathUtils.clamp(28.4+(aft-front)*1.18+(total-8)*.16,15,35);}
// Для физического наклона используем отдельное сглаживание в цикле.
let targetPitch=0;
function refreshMetrics(){const front=weightIn('front'),aft=weightIn('aft'),total=front+aft,cg=cgValue();$('#cg-value').innerHTML=`${cg.toFixed(1)}<span>% MAC</span>`;$('#cg-marker').style.left=`${THREE.MathUtils.mapLinear(cg,15,35,0,100)}%`;$('#cg-marker').classList.toggle('danger',cg<18||cg>32);$('#cg-marker').classList.toggle('warning',(cg>=18&&cg<22)||(cg>28&&cg<=32));$('#front-weight').textContent=front.toFixed(1);$('#aft-weight').textContent=aft.toFixed(1);$('#front-capacity').textContent=holdContents.front.length;$('#aft-capacity').textContent=holdContents.aft.length;$('#front-meter').style.width=`${holdContents.front.length/8*100}%`;$('#aft-meter').style.width=`${holdContents.aft.length/8*100}%`;targetPitch=THREE.MathUtils.clamp((front-aft)*.0038,-.085,.085);$('#sim-state').textContent=total?t('operation'):t('idle');}
function updateDoors(hold,open){const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');const door=aircraft?.userData?.doors?.[hold];if(!door)return false;door.userData.target=open?1:0;return true;}
let doorsOpen={front:false,aft:false};
function toggleDoors(hold=null){const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');if(!aircraft?.userData?.doors){toast(t('modelError'));return;}const holds=hold?[hold]:['front','aft'];for(const h of holds){doorsOpen[h]=!doorsOpen[h];updateDoors(h,doorsOpen[h]);}toast(t('toast').doors);if(selectedKey&&!$('#inspector-card').hidden)pointerCard(selectedKey);}
on($('#toggle-cargo-doors'),'click',()=>toggleDoors());
let simulationEpoch=0;
let autoBalanceAfterDispatch=false;
function finishDispatchIfReady(epoch){
  if(!autoBalanceAfterDispatch||epoch!==simulationEpoch)return;
  if([loader1,loader2].some(vehicle=>vehicle.userData.animating||vehicle.userData.servicing))return;
  autoBalanceAfterDispatch=false;
  if(holdContents.front.length+holdContents.aft.length>=2)autoBalance();
}
function availableULD(vehicle=null){const cargoClass=vehicle===loader1?'urgent':vehicle===loader2?'standard':null;const eligible=ulds.filter(item=>!item.userData.loaded&&!item.userData.reservedBy&&item.userData.xrayPassed!==false&&!item.userData.requiresSpecialSlot&&!item.userData.requiresReefer&&(!cargoClass||item.userData.cargoClass===cargoClass));return eligible.find(item=>item.userData.scanned)||eligible[0];}
function setCargoSlot(item,hold,index){const slot=holdSlots[hold][index];item.position.copy(slot);item.userData.slotCode=holdSlotCodes[hold][index];}
function addCargo(hold,source=availableULD()){
  if(!source){toast(t('allLoaded'));return false;}
  const isDG=Boolean(source.userData.requiresSpecialSlot||source.userData.category==='dangerous');
  if(isDG){
    if(hold!=='aft'||source.userData.xrayPassed!==true){toast(TRANSLATIONS[language].dgBlocked);return false;}
    if(holdContents.aft.some(item=>!(item.userData.requiresSpecialSlot||item.userData.category==='dangerous'))){toast(TRANSLATIONS[language].dgBlocked);return false;}
  }else if(hold==='aft'&&holdContents.aft.some(item=>item.userData.requiresSpecialSlot||item.userData.category==='dangerous')){toast(TRANSLATIONS[language].dgBlocked);return false;}
  if(refuelingActive()&&!safetyQueueDispatching){recordTrainerViolation('loadDuringFuel');if(!pendingCargoLoads.some(load=>load.source===source))pendingCargoLoads.push({hold,source});showSafetyNotice('safetyLoadWarning');toast(TRANSLATIONS[language].safetyLoadWarning);return false;}
  const priority=source.userData.priorityTransit||source.userData.cargoClass==='urgent';
  if(priority&&hold!=='front'){hold='front';toast(TRANSLATIONS[language].priorityPlaced);}
  if(isDG&&holdContents.aft.length>=8){toast(t('full'));return false;}
  if(holdContents[hold].length>=8){toast(t('full'));return false;}
  const occupied=new Set(holdContents[hold].map(item=>item.userData.slotCode));
  if(priority&&occupied.has('A1')){const current=holdContents[hold].find(item=>item.userData.slotCode==='A1'),freeIndex=holdSlotCodes.front.findIndex((code,index)=>index>0&&!occupied.has(code));if(current&&freeIndex>=0){occupied.delete('A1');setCargoSlot(current,hold,freeIndex);occupied.add(holdSlotCodes.front[freeIndex]);}}
  const slotIndex=isDG?holdSlotCodes.aft.findIndex((code,index)=>!occupied.has(code)):priority&&!occupied.has('A1')?0:holdSlotCodes[hold].findIndex(code=>!occupied.has(code));
  if(slotIndex<0){toast(t('full'));return false;}
  source.userData.loaded=true;source.userData.hold=hold;source.userData.reservedBy=null;source.visible=true;source.rotation.set(0,0,0);source.scale.setScalar(.86);cargoRoot.add(source);setCargoSlot(source,hold,slotIndex);if(isDG)source.userData.slotCode=`DG-${String(slotIndex+1).padStart(2,'0')}`;
  if(!doorsOpen[hold]){doorsOpen[hold]=true;updateDoors(hold,true);}holdContents[hold].push(source);refreshMetrics();updateTrainerProgress();
  recordAction('cargo_loaded',`${source.userData.label||'ULD'}\u00b7${source.userData.weight.toFixed(1)} t\u00b7${hold==='front'?'Cargo Hold 1':'Cargo Hold 2'}\u00b7${source.userData.slotCode||'slot'}`);
  source.scale.setScalar(.08);tweens.push({type:'scale',object:source,from:.08,to:.86,duration:700,elapsed:0});toast(`ULD ${ulds.indexOf(source)+1} ${t('toast').loaded} ${t(hold==='front'?'frontHold':'aftHold')} ? ${source.userData.weight.toFixed(1)} ${t('tonnes')}`);return true;
}
function removeCargo(hold){const item=holdContents[hold].pop();if(!item){toast(t('noHoldCargo'));return;}item.userData.loaded=false;item.userData.hold=null;item.userData.slotCode=null;item.userData.reservedBy=null;scene.add(item);item.scale.setScalar(1);item.position.copy(item.userData.basePosition);recordAction('cargo_unloaded',`${item.userData.label||'ULD'} · ${hold==='front'?'Cargo Hold 1':'Cargo Hold 2'}`);refreshMetrics();updateTrainerProgress();toast(`${item.userData.label} ${t('toast').unloaded}`);}
on($('#load-front'),'click',()=>addCargo('front'));on($('#load-aft'),'click',()=>addCargo('aft'));on($('#auto-balance'),'click',autoBalance);
const clock=new THREE.Clock();
function autoBalance(){
  const items=[...holdContents.front,...holdContents.aft];if(items.length<2){toast(t('noCargo'));return;}
  const best=[...items].sort((a,b)=>b.userData.weight-a.userData.weight);holdContents.front=[];holdContents.aft=[];
  for(const item of best.filter(item=>item.userData.priorityTransit||item.userData.cargoClass==='urgent')){holdContents.front.push(item);item.userData.hold='front';setCargoSlot(item,'front',holdContents.front.length-1);}
  for(const item of best.filter(item=>!item.userData.priorityTransit&&item.userData.cargoClass!=='urgent')){const target=weightIn('front')<=weightIn('aft')?'front':'aft';holdContents[target].push(item);item.userData.hold=target;setCargoSlot(item,target,holdContents[target].length-1);}
  recordAction('auto_balance',`${holdContents.front.length} forward / ${holdContents.aft.length} aft · MAC ${cgValue().toFixed(1)}%`);refreshMetrics();updateTrainerProgress();toast(t('waitAI'));
  const result=$('#analysis-result');result.hidden=false;const report=document.createElement('strong');report.textContent=t('balanceReport');result.replaceChildren(report,document.createTextNode(`${t('waitAI')} ${cgValue().toFixed(1)}% MAC.`));
}
function renderLoadsheet(){
  const words=TRANSLATIONS[language],content=$('#loadsheet-content'),loaded=[...holdContents.front.map(item=>({item,hold:'front'})),...holdContents.aft.map(item=>({item,hold:'aft'}))];content.replaceChildren();
  const meta=document.createElement('div');meta.className='loadsheet-meta';
  const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');
  const routeOrigin=AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.origin),routeDestination=AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.destination);
  const routeLabel=routeOrigin&&routeDestination?`${routeOrigin.name[language]} → ${routeDestination.name[language]}`:'—';
  for(const value of [`${words.lsFlight}: KZ 214`,`${words.lsRoute}: ${routeLabel}`,`${words.lsFlightTime}: ${formatRouteTime(selectedRoute.flightMinutes)}`,`${words.lsCorridorLoad}: ${selectedRoute.corridorLoad}%`,`${words.lsAircraft}: ${aircraft?.userData.label||t('aircraft')}`,`${words.lsTotal}: ${totalWeight().toFixed(2)} ${t('tonnes')}`,`${words.lsMac}: ${cgValue().toFixed(1)}%`]){const chip=document.createElement('span');chip.textContent=value;meta.append(chip);}content.append(meta);
  if(!loaded.length){const empty=document.createElement('p');empty.className='loadsheet-empty';empty.textContent=words.lsEmpty;content.append(empty);return;}
  const table=document.createElement('table');table.className='loadsheet-table';const head=document.createElement('thead'),headRow=document.createElement('tr');
  [WAREHOUSE_TEXT[language].awb,words.lsType,words.lsHold,words.lsSlot,words.lsWeight,words.status].forEach(label=>{const th=document.createElement('th');th.textContent=label;headRow.append(th);});head.append(headRow);table.append(head);
  const body=document.createElement('tbody');loaded.forEach(({item,hold},index)=>{const row=document.createElement('tr'),priority=hold==='front'&&(item.userData.priorityTransit||item.userData.cargoClass==='urgent'),values=[item.userData.awb||`ULD-${String(index+1).padStart(3,'0')}`,item.userData.containerType||'AKE / LD3',hold==='front'?words.lsHoldFront:words.lsHoldAft,`Slot ${item.userData.slotCode||'—'}${priority?` · ${words.lsPriority}`:''}`,item.userData.weight.toFixed(2),priority?words.lsPriority:words.lsStandard];values.forEach(value=>{const td=document.createElement('td');td.textContent=value;row.append(td);});body.append(row);});table.append(body);content.append(table);
}
on($('#make-loadsheet'),'click',()=>{renderLoadsheet();$('#loadsheet-modal').showModal();});
on($('#loadsheet-close'),'click',()=>$('#loadsheet-modal').close());on($('#loadsheet-done'),'click',()=>$('#loadsheet-modal').close());
on($('#loadsheet-print'),'click',()=>window.print());
on($('#loadsheet-modal'),'click',event=>{if(event.target===$('#loadsheet-modal'))$('#loadsheet-modal').close();});

const tweens=[];let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800);}
const safeOperationQueue=[],pendingCargoLoads=[];let safetyQueueDispatching=false;
function showSafetyNotice(key){safetyNoticeKey=key;recordAction('safety_alert',key);const notice=$('#safety-notice');notice.textContent=TRANSLATIONS[language][key]||'';notice.hidden=!notice.textContent;}
function cargoLoadingActive(){return [loader1,loader2].some(vehicle=>vehicle.userData.animating||vehicle.userData.servicing);}
function refuelingActive(){return tug.userData.fueling||tug.userData.atAircraft||(tug.userData.animating&&!tug.userData.returning);}
function queueSafeOperation(vehicle){if(!safeOperationQueue.includes(vehicle))safeOperationQueue.push(vehicle);}
function processSafeOperationQueue(){if(safetyQueueDispatching||(!safeOperationQueue.length&&!pendingCargoLoads.length)||cargoLoadingActive()||refuelingActive())return;setTimeout(()=>{if(cargoLoadingActive()||refuelingActive())return;safetyQueueDispatching=true;if(pendingCargoLoads.length){const load=pendingCargoLoads.shift();addCargo(load.hold,load.source);safetyQueueDispatching=false;processSafeOperationQueue();return;}const vehicle=safeOperationQueue.shift();const started=vehicle?moveVehicle(vehicle,false):false;safetyQueueDispatching=false;if(started){showSafetyNotice('safetyQueueStarted');toast(TRANSLATIONS[language].safetyQueueStarted);}},200);}
function moveVehicle(vehicle,returning=false,cargoOverride=null,holdOverride=null){
  const data=vehicle.userData,id=data.routeId;
  if(data.animating||data.servicing)return false;
  if(!routePaths[id])return false;
  if(!returning&&!safetyQueueDispatching){
    if(data.speedKmh>20){recordTrainerViolation('speed');data.speedKmh=20;$('#apron-speed').value='20';showSafetyNotice('safetySpeedWarning');toast(TRANSLATIONS[language].safetySpeedWarning);}
    if(vehicle===tug&&cargoLoadingActive()){recordTrainerViolation('fuelOverlap');queueSafeOperation(vehicle);showSafetyNotice('safetyFuelWarning');toast(TRANSLATIONS[language].safetyFuelWarning);return false;}
    if(vehicle!==tug&&refuelingActive()){recordTrainerViolation('loadDuringFuel');queueSafeOperation(vehicle);showSafetyNotice('safetyLoadWarning');toast(TRANSLATIONS[language].safetyLoadWarning);return false;}
    if(safeOperationQueue.length){queueSafeOperation(vehicle);showSafetyNotice(vehicle===tug?'safetyFuelWarning':'safetyLoadWarning');return false;}
  }
  if(vehicle===tug&&returning)data.fueling=false;
  const path=returning?[...routePaths[id]].reverse():routePaths[id];
  data.animating=true;data.servicing=false;data.returning=returning;data.deliveryHold=holdOverride||(vehicle===loader1?'front':'aft');data.route=path.map(p=>new THREE.Vector3(...p));data.routeDistance=0;data.routeProgress=0;data.runEpoch=simulationEpoch;if(!returning&&appMode==='trainer'&&activeTrainingTask){data.trainingTaskId=activeTrainingTask.id;data.trainingTaskDispatchProgress=Math.max(data.trainingTaskDispatchProgress||0,0);updateTrainerProgress();}
  data.routeLength=data.route.slice(1).reduce((sum,point,index)=>sum+point.distanceTo(data.route[index]),0);
  routeLines[id].userData.inUse=true;routeLines[id].visible=true;for(const dot of routeLines[id].userData.dots)dot.visible=true;
  if(!returning&&vehicle!==tug){
    const item=cargoOverride||availableULD(vehicle);
    if(item){data.cargo=item;data.lastCargoWeight=item.userData.weight;item.userData.reservedBy=id;item.visible=true;vehicle.platform.add(item);item.position.set(.55,.28,0);item.rotation.set(0,0,0);item.scale.setScalar(.54);}
  }
  if(selectedKey===id&&!$('#inspector-card').hidden)pointerCard(id);
  if(!returning)recordAction('equipment_dispatch',`${data.routeId} · ${data.speedKmh} km/h · ${data.deliveryHold==='front'?'Cargo Hold 1':'Cargo Hold 2'}`);
  return true;
}
function animateVehicle(vehicle,delta){
  const data=vehicle.userData;
  const pulse=.66+.34*(.5+.5*Math.sin(elapsed*5+(data.routeId==='loader2'?1.5:0)));
  data.beaconCore.material.opacity=pulse;data.beaconCore.scale.setScalar(.82+.28*pulse);data.beaconRing.rotation.z+=delta*1.2;data.beaconHalo.material.opacity=.2+.25*pulse;data.beaconLight.intensity=.5+pulse;
  if(data.servicing||!data.animating)return;
  const path=data.route,scaleMetersPerUnit=1.5,speedUnitsPerSecond=(data.speedKmh/3.6)/scaleMetersPerUnit;
  data.routeDistance=Math.min(data.routeLength,data.routeDistance+speedUnitsPerSecond*delta);data.routeProgress=data.routeLength?data.routeDistance/data.routeLength:1;
  if(data.trainingTaskId===activeTrainingTask?.id&&!data.returning){data.trainingTaskDispatchProgress=Math.max(data.trainingTaskDispatchProgress||0,data.routeProgress);if(elapsed-lastTrainerProgressRefresh>.35){lastTrainerProgressRefresh=elapsed;updateTrainerProgress();}}
  let remaining=data.routeDistance,index=0;
  while(index<path.length-2){const segment=path[index].distanceTo(path[index+1]);if(remaining<=segment)break;remaining-=segment;index++;}
  const segmentLength=path[index].distanceTo(path[index+1]);const local=segmentLength?THREE.MathUtils.clamp(remaining/segmentLength,0,1):1;
  const pos=path[index].clone().lerp(path[index+1],local);vehicle.position.set(pos.x,0,pos.z);
  const direction=path[index+1].clone().sub(path[index]);const desiredYaw=Math.atan2(direction.z,-direction.x);vehicle.rotation.y=THREE.MathUtils.damp(vehicle.rotation.y,desiredYaw,5,delta);
  for(const wheel of data.wheels)wheel.rotation.z-=delta*(data.speedKmh/3.6);
  const route=routeLines[data.routeId]?.userData.glow;if(route)route.material.opacity=.12+.12*(.5+.5*Math.sin(elapsed*4));
  if(data.routeProgress>=1){
    data.animating=false;data.atAircraft=!data.returning;data.servicing=!data.returning&&vehicle!==tug;if(vehicle===tug)data.fueling=!data.returning;data.platform.userData.target=1.42;
    if(selectedKey===data.routeId&&!$('#inspector-card').hidden)pointerCard(data.routeId);
    const item=data.cargo,completedEpoch=data.runEpoch,wasReturning=data.returning;data.routeProgress=1;
    if(data.servicing){
      data.platform.userData.target=2.7;
      setTimeout(()=>{
        if(completedEpoch!==simulationEpoch)return;
        const hold=data.deliveryHold||(vehicle===loader1?'front':'aft');
        if(item){data.cargo=null;addCargo(hold,item);}
        data.platform.userData.target=1.42;
        setTimeout(()=>{if(completedEpoch!==simulationEpoch)return;data.servicing=false;data.deliveryHold=null;if(selectedKey===data.routeId)pointerCard(data.routeId);finishDispatchIfReady(completedEpoch);processSafeOperationQueue();},850);
      },1250);
    }else if(wasReturning){data.returning=false;data.atAircraft=false;data.fueling=false;data.platform.userData.target=1.42;finishDispatchIfReady(completedEpoch);processSafeOperationQueue();}
    else{data.servicing=false;finishDispatchIfReady(completedEpoch);processSafeOperationQueue();}
    if(selectedKey===data.routeId&&!data.servicing)pointerCard(data.routeId);updateTrainerProgress();
  }
}

function runAction(action){
  if(action==='toggle-doors'){toggleDoors();return;}
  if(action==='toggle-front'){toggleDoors('front');return;}if(action==='toggle-aft'){toggleDoors('aft');return;}
  if(action==='load-front'){addCargo('front');return;}if(action==='load-aft'){addCargo('aft');return;}
  if(action==='unload-front'){removeCargo('front');return;}if(action==='unload-aft'){removeCargo('aft');return;}
  if(action==='autobalance'){autoBalance();return;}
  if(action==='send-loader1'){if(moveVehicle(loader1))toast(t('toast').sent1);return;}if(action==='send-loader2'){if(moveVehicle(loader2))toast(t('toast').sent2);return;}
  if(action==='return-loader1'){moveVehicle(loader1,true);toast(t('toast').returned1);return;}if(action==='return-loader2'){moveVehicle(loader2,true);toast(t('toast').returned2);return;}
  if(action==='send-tug'){if(moveVehicle(tug))toast(t('toast').tug);return;}
  if(action==='return-tug'){if(moveVehicle(tug,true))toast(t('toast').returned1);}
}
on($('#fleet-refresh'),'click',()=>setCameraView('overview'));
on($('#apply-apron-speed'),'click',()=>{const requested=Number($('#apron-speed').value),safeSpeed=Math.min(requested,20);[loader1,loader2,tug].forEach(vehicle=>vehicle.userData.speedKmh=safeSpeed);if(requested>20){recordTrainerViolation('speed');$('#apron-speed').value='20';showSafetyNotice('safetySpeedWarning');toast(TRANSLATIONS[language].safetySpeedWarning);}else{showSafetyNotice('safetySpeedApplied');toast(`${TRANSLATIONS[language].safetySpeedApplied} ${safeSpeed} km/h`);}updateTrainerProgress();});
document.querySelectorAll('.fleet-item').forEach(button=>on(button,'click',()=>{const key=button.dataset.object;selectedKey=key;const target=key==='loader1'?loader1:key==='loader2'?loader2:tug;selectedObject=target;pointerCard(key);cameraTransition={fromPosition:camera.position.clone(),toPosition:target.position.clone().add(new THREE.Vector3(8,6,9)),fromTarget:controls.target.clone(),toTarget:target.position.clone().add(new THREE.Vector3(0,1.2,0)),elapsed:0,duration:700};}));
on($('#inspector-actions'),'click',event=>{const button=event.target.closest('[data-action]');if(!button)return;runAction(button.dataset.action);if(!button.dataset.action.startsWith('toggle'))$('#inspector-card').hidden=true;});
// (Удаляем локальные обработчики карточки перед делегированным обработчиком.)
let cameraTransition=null;
function setCameraView(view){
  const presets={overview:{position:new THREE.Vector3(19,17,24),target:new THREE.Vector3(0,2,0)},cargo:{position:new THREE.Vector3(-1,10,18),target:new THREE.Vector3(0,3,0)},gps:{position:new THREE.Vector3(1,32,1),target:new THREE.Vector3(0,0,0)}};
  const preset=presets[view]||presets.overview;
  document.querySelectorAll('.view-button').forEach(button=>{const active=button.dataset.view===view;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  cameraTransition={fromPosition:camera.position.clone(),toPosition:preset.position,fromTarget:controls.target.clone(),toTarget:preset.target,elapsed:0,duration:900};
  for(const id of Object.keys(routeLines)){routeLines[id].visible=view==='gps'||routeLines[id].userData.inUse;for(const dot of routeLines[id].userData.dots)dot.visible=routeLines[id].visible;}
}
document.querySelectorAll('.view-button').forEach(button=>on(button,'click',()=>setCameraView(button.dataset.view)));
on($('#zoom-in'),'click',()=>{controls.dollyIn(1.18);controls.update();});on($('#zoom-out'),'click',()=>{controls.dollyOut(1.18);controls.update();});
on($('#help-button'),'click',()=>toast(t('toast').help));

// В опубликованный код не помещается ключ: пользователь вводит его сам, поле хранится только в localStorage браузера.
const demoInput=$('#demo-mode');
const apiKeyInput=$('#api-key');
try{apiKeyInput.value=localStorage.getItem('smart-air-gemini-api-key')||'';}catch{}
on(apiKeyInput,'input',()=>{try{if(apiKeyInput.value.trim())localStorage.setItem('smart-air-gemini-api-key',apiKeyInput.value.trim());else localStorage.removeItem('smart-air-gemini-api-key');}catch{}updateAIbadge();});
on($('#toggle-key'),'click',()=>{const reveal=apiKeyInput.type==='password';apiKeyInput.type=reveal?'text':'password';const label=TRANSLATIONS[language][reveal?'hideKey':'showKey'];$('#toggle-key').setAttribute('aria-label',label);$('#toggle-key').title=label;});
try{localStorage.removeItem('smart-air-gemini-key');}catch{}
function updateAIbadge(){const dictionary=TRANSLATIONS[language],hasDirectKey=Boolean(apiKeyInput.value.trim()),demoReady=demoInput.checked;const textNodes=[...$('.ai-badge').childNodes].filter(node=>node.nodeType===Node.TEXT_NODE);if(textNodes.length)textNodes.at(-1).nodeValue=` ${hasDirectKey?dictionary.apiBadgeReady:demoReady?dictionary.apiBadgeDemo:dictionary.apiBadgeOffline}`;const status=$('#api-server-status');status.dataset.state=hasDirectKey?'key-entered':demoReady?'demo':'offline';$('#api-status-title').textContent=hasDirectKey?dictionary.directKeyReady:demoReady?dictionary.demoReady:dictionary.serverMissingKey;$('#api-status-detail').textContent=hasDirectKey?dictionary.directKeyDetail:demoReady?dictionary.serverOfflineHelp:dictionary.serverOfflineHelp;}
try{const savedDemoMode=localStorage.getItem('smart-air-demo-mode-v1');demoInput.checked=savedDemoMode===null?true:savedDemoMode==='true';}catch{demoInput.checked=true;}
on(demoInput,'change',()=>{try{localStorage.setItem('smart-air-demo-mode-v1',String(demoInput.checked));}catch{}updateAIbadge();});
function renderAnalysisResult(){const result=$('#analysis-result');if(!currentAnalysis){result.hidden=true;result.replaceChildren();return;}const dictionary=TRANSLATIONS[language],scenario=dictionary.scenarios[currentAnalysis.scenarioId];result.hidden=false;if(currentAnalysis.pending){const heading=document.createElement('strong');heading.textContent=dictionary.analyzingTitle;result.replaceChildren(heading,document.createTextNode(dictionary.analyzingText));return;}const heading=document.createElement('strong');heading.textContent=scenario.title;const answer=currentAnalysis.answer||scenario.answer;const text=document.createElement('p');text.textContent=answer+(currentAnalysis.extra?`\n\n${dictionary.considered}: ${maskPersonalData(currentAnalysis.extra)}`:'');result.replaceChildren(heading,text);renderDecisionRationale();const rationale=$('#ai-rationale');if(rationale&&!rationale.hidden){const copy=rationale.cloneNode(true);copy.removeAttribute('id');copy.classList.add('analysis-rationale');result.append(copy);}if(pendingHumanAction?.type==='dispatch'){const button=document.createElement('button');button.type='button';button.className='load-button confirm-ai-button';button.textContent=dictionary.ethics.confirm;on(button,'click',confirmHumanDecision);result.append(button);}}
on($('#sort-awb'),'click',()=>{
  const words=WAREHOUSE_TEXT[language],type=$('#cargo-type').value,quantity=Number($('#cargo-quantity').value);
  if(!['ecommerce','pharma','dangerous'].includes(type)){toast(words.unknownType);return;}
  if(!Number.isInteger(quantity)||quantity<1||quantity>12){toast(words.invalidQuantity);$('#cargo-quantity').focus();return;}
  const awb=$('#awb-number').value.trim()||`999-${String(12345000+awbSequence++).padStart(8,'0')}`;
  const rules={ecommerce:{zoneKey:'ecommerce',holdKey:'front',flight:'KZ 214',priority:true},pharma:{zoneKey:'pharma',holdKey:'front',flight:'KZ 214',priority:true},dangerous:{zoneKey:'dangerous',holdKey:'aft',flight:'KZ 218',priority:false}};
  const rule=rules[type];warehouseShipments.push({awb,type,quantity,zoneKey:rule.zoneKey,holdKey:rule.holdKey,flight:rule.flight,priority:rule.priority,statusKey:'queued'});
  $('#awb-number').value='';disruptionNotice=null;renderWarehouseManifest();renderDisruptionNotice();
  const result=$('#warehouse-result');result.scrollIntoView({behavior:'smooth',block:'nearest'});toast(`${words.accepted} · ${awb}`);
});
const WEATHER_PRESETS={clear:{temperature:18,windSpeed:4,azimuth:240,friction:.82,icon:'☀'},storm:{temperature:13,windSpeed:18,azimuth:90,friction:.46,icon:'⛈'},snow:{temperature:-7,windSpeed:8,azimuth:330,friction:.27,icon:'❄'}};
let weatherMode='clear',weatherNoticeKey=null,currentLiveWeather=null,liveWeatherState='loading',manualWeatherOverride=false;
function renderLiveWeatherStatus(){const words=TRANSLATIONS[language],label=$('#live-weather-label'),container=$('#live-weather-status');container.dataset.state=liveWeatherState==='ready'?'ready':liveWeatherState==='scenario'?'scenario':liveWeatherState==='offline'?'offline':'loading';if(liveWeatherState==='ready'){const time=new Intl.DateTimeFormat(TRANSLATIONS[language].clockLocale,{timeZone:'Asia/Almaty',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());label.textContent=`${words.liveWeatherReady} · ${time}`;}else label.textContent=words[liveWeatherState==='offline'?'liveWeatherOffline':liveWeatherState==='scenario'?'liveWeatherScenario':'liveWeatherLoading'];$('#refresh-live-weather').setAttribute('aria-label',words.refreshWeather);$('#refresh-live-weather').title=words.refreshWeather;}
function updateWeatherReadouts(){const preset=currentLiveWeather||WEATHER_PRESETS[weatherMode],words=TRANSLATIONS[language],temp=`${preset.temperature>0?'+':''}${preset.temperature}°C`,friction=preset.friction.toFixed(2).replace('.',language==='en'?'.':',');$('#weather-wind-direction').textContent=`${preset.azimuth}°`;$('#weather-wind-speed').textContent=`${preset.windSpeed} ${words.windUnit}`;$('#weather-runway-friction').textContent=friction;$('#weather-temperature').textContent=temp;$('#scene-weather-icon').textContent=preset.icon;$('#scene-weather-temperature').textContent=temp;$('#scene-weather-wind').textContent=`${words.windShort} ${preset.windSpeed} ${words.windUnit} · ${preset.azimuth}°`;$('.scene-weather').dataset.mode=weatherMode;windSockPivot.rotation.y=THREE.MathUtils.degToRad(preset.azimuth);windSockPivot.rotation.z=-Math.min(.34,preset.windSpeed/75);}
function renderWeatherNotice(){const node=$('#weather-notice');if(!weatherNoticeKey){node.hidden=true;node.textContent='';node.classList.remove('is-snow');return;}node.hidden=false;node.textContent=TRANSLATIONS[language][weatherNoticeKey];node.classList.toggle('is-snow',weatherNoticeKey==='weatherSnowNotice');}
function applyWeatherLanguage(){const words=TRANSLATIONS[language];document.querySelectorAll('[data-weather-ui]').forEach(node=>{const key=node.dataset.weatherUi;if(words[key])node.textContent=words[key];});document.querySelectorAll('[data-weather-option]').forEach(option=>{const key=`weather${option.dataset.weatherOption[0].toUpperCase()}${option.dataset.weatherOption.slice(1)}`;if(words[key])option.textContent=words[key];});$('#weather-mode').setAttribute('aria-label',words.weatherModeLabel);updateWeatherReadouts();renderWeatherNotice();renderLiveWeatherStatus();}
const MAINTENANCE_HOURS={dreamlifter:6.2,c17:.65,generic:3.4};
function hubName(hub){return hub.name[language]||hub.name.ru;}
function formatRouteTime(minutes){const words=TRANSLATIONS[language];if(!Number.isFinite(minutes)||minutes<1)return '—';const hours=Math.floor(minutes/60),rest=minutes%60;return hours?`${hours} ${words.hoursShort} ${rest} ${words.minutesShort}`:`${rest} ${words.minutesShort}`;}
function corridorLoadFor(origin,destination){const weatherPenalty=weatherMode==='storm'?15:weatherMode==='snow'?8:0;return Math.min(99,Math.round((origin.load+destination.load)/2+weatherPenalty));}
function calculateRegionalRoute(){
  const words=TRANSLATIONS[language],origin=AIRPORT_HUBS.find(hub=>hub.id===$('#route-origin').value),destination=AIRPORT_HUBS.find(hub=>hub.id===$('#route-destination').value);
  selectedRoute={...selectedRoute,origin:origin?.id||'',destination:destination?.id||'',assigned:false};$('#maintenance-card').dataset.state='ready';
  if(!origin||!destination||origin.id===destination.id){$('#regional-route-summary').textContent=words.routeSameHub;$('#maintenance-status').textContent=words.routeSameHub;$('#maintenance-aircraft').textContent='';return;}
  const radians=value=>value*Math.PI/180,lat1=radians(origin.lat),lat2=radians(destination.lat),deltaLat=radians(destination.lat-origin.lat),deltaLon=radians(destination.lon-origin.lon);
  const a=Math.sin(deltaLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(deltaLon/2)**2,distance=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))*1.12;
  const weatherFactor=weatherMode==='storm'?1.14:weatherMode==='snow'?1.08:1,minutes=Math.ceil((distance/(780/weatherFactor)+.28)*60),load=corridorLoadFor(origin,destination);
  selectedRoute={origin:origin.id,destination:destination.id,distanceKm:Math.round(distance),flightMinutes:minutes,corridorLoad:load,assigned:false};
  const summary=$('#regional-route-summary');summary.replaceChildren();summary.classList.toggle('is-busy',load>=75);summary.classList.remove('is-assigned');document.querySelectorAll('.hub-airport').forEach(button=>button.classList.toggle('selected',button.dataset.hub===destination.id));
  const heading=document.createElement('strong');heading.textContent=`${hubName(origin)} (${origin.iata}) → ${hubName(destination)} (${destination.iata})`;
  const details=document.createElement('div');details.className='route-result-metrics';
  for(const [label,value] of [[words.flightTime,formatRouteTime(minutes)],[words.routeDistance,`${Math.round(distance)} km`],[words.corridorLoad,`${load}%`]]){const metric=document.createElement('span');metric.innerHTML=`<small>${label}</small><b>${value}</b>`;details.append(metric);}
  summary.append(heading,details);const maintenanceDue=MAINTENANCE_HOURS[selectedAircraftModel]<minutes/60;$('#maintenance-card').dataset.state=maintenanceDue?'due':'ready';$('#maintenance-status').textContent=maintenanceDue?words.maintenanceDue:words.maintenanceReady;$('#maintenance-aircraft').textContent=`${AIRCRAFT_MODELS[selectedAircraftModel].short[language]} · ${words.maintenanceRemaining}: ${MAINTENANCE_HOURS[selectedAircraftModel].toFixed(1)} ${words.hoursShort}`;
}
function renderHubAirports(){
  const words=TRANSLATIONS[language],container=$('#hub-airports');container.replaceChildren();
  for(const hub of AIRPORT_HUBS){const card=document.createElement('button');card.type='button';card.className=`hub-airport${hub.id===selectedRoute.destination?' selected':''}`;card.dataset.hub=hub.id;card.setAttribute('aria-label',`${hubName(hub)} · ${words.terminalLoad} ${hub.load}% · ${words.airportAria}`);
    const top=document.createElement('span');top.className='hub-airport-top';const name=document.createElement('b');name.textContent=hubName(hub);const code=document.createElement('i');code.textContent=hub.iata;top.append(name,code);
    const load=document.createElement('span');load.className='hub-load-line';const label=document.createElement('small');label.textContent=words.terminalLoad;const percent=document.createElement('b');percent.textContent=`${hub.load}%`;load.append(label,percent);
    const bar=document.createElement('span');bar.className='hub-load-track';const fill=document.createElement('i');fill.style.width=`${hub.load}%`;bar.append(fill);
    const status=document.createElement('span');status.className=`hub-receiving ${hub.load>=80?'is-busy':hub.load>=65?'is-limited':'is-open'}`;status.textContent=hub.load>=80?words.receivingBusy:hub.load>=65?words.receivingLimited:words.receivingOpen;
    card.append(top,load,bar,status);on(card,'click',()=>{if($('#route-destination').value===hub.id){const alternate=AIRPORT_HUBS.find(item=>item.id!==hub.id);$('#route-origin').value=alternate?.id||hub.id;}$('#route-destination').value=hub.id;calculateRegionalRoute();});container.append(card);
  }
  container.setAttribute('aria-label',words.airportGroup);
}
function applyHubsLanguage(){
  const words=TRANSLATIONS[language];document.querySelectorAll('[data-hub-ui]').forEach(node=>{const key=node.dataset.hubUi;if(words[key])node.textContent=words[key];});
  for(const role of ['origin','destination']){const select=$(`#route-${role}`),previous=select.value|| (role==='origin'?'almaty':'astana');select.replaceChildren();for(const hub of AIRPORT_HUBS){const option=document.createElement('option');option.value=hub.id;option.textContent=`${hubName(hub)} · ${hub.iata}`;select.append(option);}select.value=AIRPORT_HUBS.some(hub=>hub.id===previous)?previous:(role==='origin'?'almaty':'astana');}
  $('#route-origin').setAttribute('aria-label',words.routeOrigin);$('#route-destination').setAttribute('aria-label',words.routeDestination);$('#assign-regional-route').querySelector('[data-hub-ui="assignRoute"]').textContent=words.assignRoute;
  renderHubAirports();calculateRegionalRoute();
}
function assignRegionalRoute(){
  const words=TRANSLATIONS[language];if(!selectedRoute.origin||!selectedRoute.destination||selectedRoute.origin===selectedRoute.destination){toast(words.routeSameHub);return;}
  const requiredHours=selectedRoute.flightMinutes/60,remaining=MAINTENANCE_HOURS[selectedAircraftModel];let messageKey='maintenanceReady';
  if(remaining<requiredHours){messageKey='maintenanceDue';const replacement=['dreamlifter','generic','c17'].find(model=>model!==selectedAircraftModel&&MAINTENANCE_HOURS[model]>=requiredHours);
    if(replacement){selectAircraftModel(replacement);messageKey='maintenanceReplacement';}else{$('#maintenance-card').dataset.state='blocked';$('#maintenance-status').textContent=words.maintenanceBlocked;$('#maintenance-aircraft').textContent='';toast(words.maintenanceBlocked);return;}
  }
  selectedRoute.assigned=true;recordAction('route_assigned',`${selectedRoute.origin} \u2192 ${selectedRoute.destination} \u00b7 ${formatRouteTime(selectedRoute.flightMinutes)} \u00b7 ${AIRCRAFT_MODELS[selectedAircraftModel].short[language]}`);$('#maintenance-card').dataset.state=messageKey==='maintenanceReady'?'ready':'replacement';$('#maintenance-status').textContent=words[messageKey];$('#maintenance-aircraft').textContent=`${AIRCRAFT_MODELS[selectedAircraftModel].short[language]} · ${words.routeAssigned} · ${formatRouteTime(selectedRoute.flightMinutes)}`;
  $('#regional-route-summary').classList.add('is-assigned');toast(`${words.routeAssigned}: ${AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.origin).name[language]} → ${AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.destination).name[language]}`);
}
on($('#route-origin'),'change',calculateRegionalRoute);on($('#route-destination'),'change',calculateRegionalRoute);on($('#assign-regional-route'),'click',assignRegionalRoute);
function rerouteUrgentShipments(includeAllTransit=false){const candidates=warehouseShipments.filter(item=>includeAllTransit||item.priority),pending=candidates.filter(item=>item.statusKey!=='rerouted');pending.forEach(item=>{item.flight='KZ 218';item.statusKey='rerouted';});disruptionNotice=candidates.length?'rerouted':'empty';renderWarehouseManifest();renderDisruptionNotice();return pending.length;}
function setWeatherMode(mode,{manual=true}={}){if(!WEATHER_PRESETS[mode])return;if(manual){currentLiveWeather=null;manualWeatherOverride=true;liveWeatherState='scenario';renderLiveWeatherStatus();}weatherMode=mode;$('#weather-mode').value=mode;updateWeatherReadouts();if(manual)recordAction('weather_selected',mode);
  if(mode==='snow'){enableSnowParticles();scene.background.set('#81919a');scene.fog=new THREE.FogExp2('#aab8bd',.022);weatherNoticeKey='weatherSnowNotice';dispatchDeicingTruck();}
  else{disableSnowParticles();scene.background.set(mode==='storm'?'#171a27':'#101d27');scene.fog=standardSceneFog;if(mode==='storm'){weatherNoticeKey='weatherStormNotice';rerouteUrgentShipments(true);}else weatherNoticeKey=null;}
  renderWeatherNotice();if($('#route-origin').options.length)calculateRegionalRoute();
}
on($('#weather-mode'),'change',event=>setWeatherMode(event.target.value));
async function fetchLiveWeather(){
  if(manualWeatherOverride)return;
  liveWeatherState='loading';renderLiveWeatherStatus();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const query=new URLSearchParams({latitude:'43.3521',longitude:'77.0405',current:'temperature_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m',wind_speed_unit:'ms',timezone:'Asia/Almaty'});
    const response=await fetch(`https://api.open-meteo.com/v1/forecast?${query}`,{signal:controller.signal,cache:'no-store'});
    if(!response.ok)throw new Error(`Open-Meteo ${response.status}`);
    const data=await response.json();if(manualWeatherOverride)return;const current=data.current;if(!current||!Number.isFinite(current.temperature_2m)||!Number.isFinite(current.wind_speed_10m))throw new Error('Weather response is incomplete');
    const code=Number(current.weather_code),temperature=Number(current.temperature_2m),windSpeed=Number(current.wind_speed_10m),precipitation=Number(current.precipitation)||0;
    const snow=(code>=71&&code<=77)||code===85||code===86,thunder=code>=95&&code<=99,mode=(snow||(temperature<=0&&precipitation>0))?'snow':(windSpeed>=15||thunder)?'storm':'clear';
    currentLiveWeather={temperature,windSpeed,azimuth:Number(current.wind_direction_10m)||0,friction:mode==='snow'?.27:mode==='storm'?.46:precipitation>0?.56:.82,icon:mode==='snow'?'❄':thunder?'⛈':precipitation>0?'🌧':windSpeed>=12?'🌬':code<=1?'☀':'☁'};
    liveWeatherState='ready';setWeatherMode(mode,{manual:false});renderLiveWeatherStatus();
  }catch{if(manualWeatherOverride)return;currentLiveWeather=null;liveWeatherState='offline';renderLiveWeatherStatus();updateWeatherReadouts();}
  finally{clearTimeout(timeout);}
}
on($('#refresh-live-weather'),'click',()=>{manualWeatherOverride=false;fetchLiveWeather();});
on($('#simulate-connection-delay'),'click',()=>{
  rerouteUrgentShipments();
});
function renderTerminalCargoCard(awb){
  const card=$('#terminal-cargo-card'),words=TRANSLATIONS[language].terminal,item=warehouseShipments.find(shipment=>shipment.awb===awb&&shipment.dimensions);
  if(!item)return;card.hidden=false;card.dataset.awb=awb;card.classList.toggle('is-danger',item.type==='dangerous');card.replaceChildren();
  const heading=document.createElement('h4');heading.textContent=words.cardTitle;const number=document.createElement('strong');number.className='terminal-awb-number';number.textContent=item.awb;
  const grid=document.createElement('div');grid.className='terminal-scan-grid';
  const addField=(label,value,className='')=>{const block=document.createElement('div');block.className='terminal-scan-field';const title=document.createElement('span');title.textContent=label;const detail=document.createElement('b');detail.textContent=value;if(className)detail.className=className;block.append(title,detail);grid.append(block);};
  addField(words.dimensions,`${item.dimensions.join(' × ')} mm`);addField(words.mass,`${item.massKg} ${words.unit}`);addField(words.xray,item.type==='dangerous'?words.dangerFlag:words.passed,item.type==='dangerous'?'scan-danger-text':'scan-pass-text');
  if(item.type==='pharma')addField(`${words.temperature} · ${item.temperatureC.toFixed(1)} °C`,item.temperatureC>8?words.tempReefer:words.tempNormal,item.temperatureC>8?'scan-danger-text':'scan-pass-text');
  const footer=document.createElement('p');footer.className='terminal-scan-footnote';footer.textContent=words.vision;card.append(heading,number,grid,footer);
}
function startScannerPreview(passed){
  if(scannerPreview){scene.remove(scannerPreview);scannerPreview=null;}
  scannerPreview=new THREE.Group();const color=passed?'#61f19a':'#ff514e',glow=mat(color,.42,.12,{emissive:color,emissiveIntensity:.8});
  box(scannerPreview,[1.45,.16,1.18],[0,.16,0],materials.metal);box(scannerPreview,[1.16,1.02,.92],[0,.76,0],glow,'Груз проходит сканер');
  box(scannerPreview,[1.22,.08,.98],[0,1.32,0],materials.terminalLight);scannerPreview.position.set(0,0,-23.4);scene.add(scannerPreview);scannerPreviewProgress=0;scannerPreviewColor=color;
  scannerStatusMaterial.color.set(color);scannerStatusMaterial.emissive.set(color);scannerStatusMaterial.needsUpdate=true;
}
on($('#scan-new-cargo'),'click',()=>{
  const type=$('#terminal-cargo-type').value,sequence=awbSequence++,awb=`999-${String(12345000+sequence).padStart(8,'0')}`;
  const profiles={ecommerce:[[[1200,1000,1450],248],[[1180,980,1320],192],[[1250,1050,1580],315]],standard:[[[1200,1000,1400],235],[[1180,980,1320],208],[[1250,1050,1500],282]],pharma:[[[1100,900,1250],186],[[1150,950,1380],224],[[1080,880,1200],172]],dangerous:[[[1000,1000,1180],425],[[1150,980,1260],510],[[950,850,1100],360]]};
  const [dimensions,massKg]=profiles[type][sequence%profiles[type].length],temperatureC=type==='pharma'?($('#simulate-temp-excursion').checked?9.2:4.0):null;
  const dangerous=type==='dangerous',rule={ecommerce:{zoneKey:'ecommerce',holdKey:'front',flight:'KZ 214',priority:true},standard:{zoneKey:'ecommerce',holdKey:'aft',flight:'KZ 214',priority:false},pharma:{zoneKey:'pharma',holdKey:'front',flight:'KZ 214',priority:true},dangerous:{zoneKey:'dangerous',holdKey:'aft',flight:'KZ 218',priority:false}}[type];
  const cargo=makeULD(`ULD · AWB ${awb}`,type==='ecommerce'?materials.uldBlue:materials.uldGreen,[-19+(ulds.filter(unit=>unit.userData.scanned).length%7)*5.2,0,-18.2],massKg/1000);
  const trainingTaskId=appMode==='trainer'?activeTrainingTask?.id:null;
  cargo.userData.cargoClass=dangerous?'dangerous':type==='ecommerce'?'urgent':'standard';cargo.userData.priorityTransit=type==='ecommerce';cargo.userData.scanned=true;cargo.userData.xrayPassed=!dangerous;cargo.userData.requiresSpecialSlot=dangerous;cargo.userData.requiresReefer=type==='pharma'&&temperatureC>8;cargo.userData.awb=awb;cargo.userData.temperatureC=temperatureC;cargo.userData.massKg=massKg;cargo.userData.trainingTaskId=trainingTaskId;cargo.userData.trainingType=type;ulds.push(cargo);interactiveRoots.push(cargo);
  if(dangerous)cargo.userData.body.material=mat('#aa3c40',.5,.12,{emissive:'#8e2327',emissiveIntensity:.28});
  warehouseShipments.push({awb,type,trainingType:type,trainingTaskId,quantity:1,...rule,statusKey:dangerous?'special-slot':'queued',dimensions,massKg,temperatureC,securityPassed:!dangerous});recordAction('cargo_screened',`${awb} \u00b7 ${type} \u00b7 ${massKg} kg \u00b7 ${dangerous?'DG requires special slot':'X-Ray passed'}`);
  scannerPreviewProgress=0;startScannerPreview(!dangerous);renderTerminalCargoCard(awb);renderWarehouseManifest();updateTrainerProgress();
  $('#warehouse-result').scrollIntoView({behavior:'smooth',block:'nearest'});
});
function inferCustomCargoType(description){
  const value=String(description||'').toLocaleLowerCase();
  if(/батар|аккум|хим|опасн|қауіпті|газ|lithium|danger|hazard|batter/.test(value))return'dangerous';
  if(/вакцин|vaccine|лекар|медикамент|дәрі|фармацев|фармац|pharma|cold chain|cold/.test(value))return'pharma';
  if(/срочн|транзит|шұғыл|посыл|сәлемдем|экспресс|express|e-commerce|ecommerce|mail/.test(value))return'urgent';
  return'standard';
}
function balancedCargoHold(weightKg,priority=false){
  if(priority)return'front';
  const tonnes=weightKg/1000,score=hold=>{
    if(hold==='aft'&&holdContents.aft.some(item=>item.userData.requiresSpecialSlot||item.userData.category==='dangerous'))return Number.POSITIVE_INFINITY;
    const front=weightIn('front')+(hold==='front'?tonnes:0),aft=weightIn('aft')+(hold==='aft'?tonnes:0),total=front+aft;
    const mac=THREE.MathUtils.clamp(28.4+(aft-front)*1.18+(total-8)*.16,15,35);
    const outside=mac<25?25-mac:mac>32?mac-32:0;
    return outside*100+Math.abs(mac-28.5);
  };
  return score('front')<=score('aft')?'front':'aft';
}
function localCustomCargoAnalysis(name,weightKg){
  const type=inferCustomCargoType(name),words=TRANSLATIONS[language].custom,priority=type==='urgent',hold=balancedCargoHold(weightKg,priority);
  const slot=type==='dangerous'?words.slotDG:priority?words.slotA1:words.slotBalanced;
  return{type,category:words[type],temperature:type==='pharma'?'+4°C':'+18°C',uldType:'AKE (LD3)',quantity:Math.ceil(weightKg/1500),recommendedHold:hold==='front'?1:2,slotPriority:slot,handlingNote:words[type==='pharma'?'cold':type==='dangerous'?'dg':priority?'express':'normal'],source:words.demoBadge};
}
function parseJsonObject(text){
  const clean=String(text||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
  const start=clean.indexOf('{'),end=clean.lastIndexOf('}');if(start<0||end<=start)throw new Error('Gemini response did not contain a JSON object');
  const parsed=JSON.parse(clean.slice(start,end+1));if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Error('Invalid cargo JSON');return parsed;
}
let latestCustomCargoResult=null;
function renderCustomCargoResult(result){
  latestCustomCargoResult=result;
  const box=$('#custom-cargo-result'),words=TRANSLATIONS[language].custom;box.replaceChildren();box.hidden=false;box.dataset.category=result.type;
  const heading=document.createElement('h4');heading.textContent=`${words.resultTitle} · ${words[result.sourceMode==='demo'?'demoBadge':'apiBadge']}`;box.append(heading);
  const details=document.createElement('dl');
  for(const [label,value] of [[words.awb,result.awb],[words.category,words[result.type]],[words.temperature,result.temperature],[words.uld,`${result.uldType} · ${result.quantity}×`],[words.hold,words[result.hold]],[words.slot,result.type==='dangerous'?words.slotDG:result.type==='urgent'?words.slotA1:words.slotBalanced],[words.mac,`${result.mac.toFixed(1)}%`]]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;details.append(dt,dd);}
  const note=document.createElement('p');note.className='custom-cargo-note';note.textContent=result.language===language&&result.handlingNote?result.handlingNote:TRANSLATIONS[language].custom[result.type==='pharma'?'cold':result.type==='dangerous'?'dg':result.type==='urgent'?'express':'normal'];
  const rationale=document.createElement('p');rationale.className='custom-cargo-note';rationale.textContent=TRANSLATIONS[language].ethics.rationale.replace('{mac}',result.mac.toFixed(1)).replace('{front}',weightIn('front').toFixed(1)).replace('{aft}',weightIn('aft').toFixed(1)).replace('{weather}',currentWeatherLabel()).replace('{priority}',result.type==='urgent'?TRANSLATIONS[language].custom.slotA1:TRANSLATIONS[language].custom[result.type]);
  box.append(details,note,rationale);
  const actions=document.createElement('div');actions.className='custom-cargo-actions';const loadButton=document.createElement('button');loadButton.type='button';loadButton.textContent=words.load;on(loadButton,'click',()=>{renderLoadsheet();$('#loadsheet-modal').showModal();});actions.append(loadButton);if(pendingHumanAction?.type==='cargo'){const confirmButton=document.createElement('button');confirmButton.type='button';confirmButton.textContent=TRANSLATIONS[language].ethics.confirm;on(confirmButton,'click',confirmHumanDecision);actions.append(confirmButton);}box.append(actions);
}
function applyCustomCargoLanguage(){const words=TRANSLATIONS[language].custom;document.querySelectorAll('[data-custom]').forEach(node=>{const key=node.dataset.custom;if(words[key])node.textContent=words[key];});$('#custom-cargo-name').placeholder=words.namePlaceholder;if(latestCustomCargoResult)renderCustomCargoResult(latestCustomCargoResult);}
function applyCustomCargo(name,weightKg,analysis){
  const safeName=maskPersonalData(name),words=TRANSLATIONS[language].custom,type=inferCustomCargoType(`${safeName} ${analysis.category||''}`),priority=type==='urgent';
  const count=Math.ceil(weightKg/1500),awb=`465-${String(Math.floor(10000000+Math.random()*90000000))}`;
  const hold=type==='dangerous'?'aft':priority?'front':balancedCargoHold(weightKg,false);
  if(type==='dangerous'&&holdContents.aft.some(item=>!(item.userData.requiresSpecialSlot||item.userData.category==='dangerous'))){toast(TRANSLATIONS[language].dgBlocked);return;}
  const remaining={front:8-holdContents.front.length,aft:8-holdContents.aft.length},unitHolds=[];
  if(type==='dangerous'){
    if(count>remaining.aft||count>8){toast(t('full'));return;}
    for(let i=0;i<count;i++)unitHolds.push('aft');
  }else{
    for(let i=0;i<count;i++){let target=unitHolds.length===0?hold:(remaining[hold]>0?hold:hold==='front'?'aft':'front');if(remaining[target]<=0)target=target==='front'?'aft':'front';if(remaining[target]<=0)break;unitHolds.push(target);remaining[target]--;}
    if(unitHolds.length<count){toast(t('full'));return;}
  }
  const category=words[type],temperature=type==='pharma'?(analysis.temperature||'+4?C'):'+18?C',slotPriority=type==='dangerous'?words.slotDG:priority?words.slotA1:(analysis.slotPriority||words.slotBalanced),color=type==='dangerous'?'#d64d55':type==='pharma'?'#43bce7':priority?'#2388d2':'#35a66a',cargoMaterial=mat(color,.48,.18,{emissive:type==='dangerous'?'#641a20':'#000000',emissiveIntensity:type==='dangerous'?.18:0}),cargoUnits=[];
  for(let i=0;i<count;i++){
    const shareKg=i===count-1?weightKg-(count-1)*1500:Math.min(1500,weightKg/count),cargo=makeULD(`${safeName} ? AWB ${awb} ? ULD ${i+1}`,cargoMaterial,[-2+(i%3)*1.5,0,-23.5-Math.floor(i/3)*1.7],shareKg/1000);
    cargo.userData.cargoClass=priority&&i===0?'urgent':'standard';cargo.userData.priorityTransit=priority&&i===0;cargo.userData.xrayPassed=true;cargo.userData.requiresSpecialSlot=type==='dangerous';cargo.userData.requiresReefer=type==='pharma';cargo.userData.scanned=true;cargo.userData.awb=awb;cargo.userData.containerType='AKE / LD3';cargo.userData.category=type;cargo.userData.massKg=shareKg;cargo.userData.slotCode=type==='dangerous'?`DG-${String(i+1).padStart(2,'0')}`:priority&&i===0?'A1':null;cargo.userData.label=`${safeName} ? ${awb}`;cargoUnits.push(cargo);ulds.push(cargo);interactiveRoots.push(cargo);
  }
  warehouseShipments.push({awb,type,quantity:count,zoneKey:type==='dangerous'?'dangerous':type==='pharma'?'pharma':'ecommerce',holdKey:hold==='front'?'front':'aft',flight:'KZ 214',statusKey:type==='dangerous'?'special-slot':'queued',dimensions:[1200,1000,1400],massKg:weightKg,temperatureC:type==='pharma'?4:null,securityPassed:true});recordAction('custom_cargo_sorted',`${awb} ? ${weightKg} kg ? ${category} ? ${count} ULD ? hold ${hold==='front'?1:2}`);
  const frontAdded=unitHolds.filter(itemHold=>itemHold==='front').length*weightKg/count/1000,aftAdded=unitHolds.filter(itemHold=>itemHold==='aft').length*weightKg/count/1000,mac=THREE.MathUtils.clamp(28.4+(weightIn('aft')+aftAdded-weightIn('front')-frontAdded)*1.18+(weightIn('front')+weightIn('aft')+weightKg/1000-8)*.16,15,35);
  const result={...analysis,type,category,temperature,quantity:count,uldType:analysis.uldType||'AKE (LD3)',hold:hold==='front'?'front':'aft',recommendedHold:hold==='front'?1:2,slotPriority,handlingNote:analysis.handlingNote||words[type==='pharma'?'cold':type==='dangerous'?'dg':priority?'express':'normal'],awb,mac,language,sourceMode:analysis.sourceMode||((demoInput.checked||!navigator.onLine)?'demo':'api')};
  setPendingHumanAction({type:'cargo',cargoUnits,unitHolds});renderCustomCargoResult(result);renderWarehouseManifest();startScannerPreview(type!=='dangerous');refreshMetrics();updateOperationalIndicators();
  const node=$('#operator-decision-status');node.textContent=TRANSLATIONS[language].ethics.pending;node.dataset.state='pending';toast(words.scanning);
}
async function sortCustomCargo(){
  const name=$('#custom-cargo-name').value.trim(),weightInput=$('#custom-cargo-weight'),weightKg=Number(weightInput.value),button=$('#sort-custom-cargo'),words=TRANSLATIONS[language].custom;
  if(!name||!Number.isFinite(weightKg)||weightKg<10||weightKg>15000){toast(words.invalid);return;}
  button.disabled=true;button.querySelector('span:nth-child(2)').textContent=words.analyzing;
  try{
    let analysis;
    if(demoInput.checked||!navigator.onLine)analysis=localCustomCargoAnalysis(maskPersonalData(name),weightKg);
    else{
      const state={frontTonnes:weightIn('front').toFixed(2),aftTonnes:weightIn('aft').toFixed(2),cgPercent:cgValue().toFixed(1)};
      if(apiKeyInput.value.trim()){
        const languageName={kk:'Kazakh',ru:'Russian',en:'English'}[language];
        const systemInstruction=`You are an airport air-cargo load-control AI. Respond strictly in ${languageName}. Analyze the cargo name, mass, current forward and aft holds, and CG. Return only one JSON object with fields category, temperature, uldType, recommendedHold (number 1 or 2), slotPriority, handlingNote. category must be the localized equivalent of one of: Standard cargo, Pharmaceutical Cold Chain, Dangerous Goods, Urgent transit. Use +2°C to +8°C for pharmaceuticals, +18°C for standard freight, AKE (LD3) for up to 1500 kg per container, calculate container quantity as ceil(weight/1500), preserve a 25–32% MAC CG when possible, place urgent transit in A1 and DG in an isolated DG slot.`;
        const requestBody={systemInstruction:{parts:[{text:systemInstruction}]},contents:[{role:'user',parts:[{text:JSON.stringify({cargoName:maskPersonalData(name),weightKg,frontHoldTonnes:state.frontTonnes,aftHoldTonnes:state.aftTonnes,currentMacPercent:state.cgPercent})}]}],generationConfig:{responseMimeType:'application/json',temperature:.15,maxOutputTokens:500}};
        const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(apiKeyInput.value.trim())}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(requestBody),signal:timeoutSignal(65000)});const payload=await response.json();if(!response.ok)throw new Error(payload.error?.message||`HTTP ${response.status}`);const text=(payload.candidates?.[0]?.content?.parts||[]).map(part=>part.text||'').join('\n');analysis=parseJsonObject(text);analysis.source=words.apiBadge;
      }else{
        const response=await fetch('./api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'sort-cargo',language,name:maskPersonalData(name),weightKg,state}),signal:timeoutSignal(65000)});const payload=await response.json();if(!response.ok)throw new Error(payload.error||`HTTP ${response.status}`);analysis=payload.result;analysis.source=words.apiBadge;
      }
    }
    applyCustomCargo(name,weightKg,analysis);
  }catch(error){console.error('Cargo sorting failed:',error);if(!demoInput.checked){const offline=localCustomCargoAnalysis(name,weightKg);offline.sourceMode='demo';applyCustomCargo(name,weightKg,offline);toast(words.error);}else{const output=$('#custom-cargo-result');output.hidden=false;output.dataset.category='dangerous';output.textContent=`${words.error} ${error.message}`;toast(words.error);}}
  finally{button.disabled=false;button.querySelector('span:nth-child(2)').textContent=TRANSLATIONS[language].custom.sortButton;}
}
on($('#sort-custom-cargo'),'click',sortCustomCargo);
async function analyze(){
  const button=$('#run-analysis'),result=$('#analysis-result'),scenarioId=$('#scenario-select').value,analysisLanguage=language,dictionary=TRANSLATIONS[analysisLanguage],scenario=dictionary.scenarios[scenarioId],extra=maskPersonalData($('#prompt-input').value.trim()),runEpoch=simulationEpoch;
  if(scenarioId==='almatyWinter'){
    $('#route-origin').value='almaty';if($('#route-destination').value==='almaty')$('#route-destination').value='astana';
    calculateRegionalRoute();setWeatherMode('snow');weatherNoticeKey='almatyWinterNotice';renderWeatherNotice();
    recordAction('almaty_winter_scenario','ALA winter fog and peak Europe-Asia transit');
  }
  recordAction('dispatcher_analysis',scenario.title);
  const browserApiKey=apiKeyInput.value.trim();
  currentAnalysis={scenarioId,extra,pending:true,isAI:false,answer:''};
  button.disabled=true;button.querySelector('span:nth-child(2)').textContent=dictionary.analyzing;result.hidden=false;
  const pendingHeading=document.createElement('strong');pendingHeading.textContent=dictionary.analyzingTitle;result.replaceChildren(pendingHeading,document.createTextNode(dictionary.analyzingText));
  let answer=scenario.answer,usedAI=false;
  try{
    if(!demoInput.checked&&navigator.onLine){
      const state={frontTonnes:weightIn('front').toFixed(1),aftTonnes:weightIn('aft').toFixed(1),cgPercent:cgValue().toFixed(1),groundEquipment:['High-Loader 1','High-Loader 2','De-icing truck'],warehouseAWB:warehouseShipments.length,airport:'Almaty (ALA)',weather:weatherMode};
      if(browserApiKey){
        const languageName={kk:'Kazakh',ru:'Russian',en:'English'}[analysisLanguage];
        const systemInstruction=`You are an airport AI dispatcher. Respond strictly in ${languageName}. Return exactly three concise numbered recommendations: 1) flights and cargo sorting; 2) aircraft balance with MAC %; 3) ground equipment and GPS/GLONASS. State that recommendations require operator confirmation. Do not claim actions were completed.`;
        const prompt=`Scenario: ${scenario.prompt}\nOperator instruction: ${extra||'none'}\nState: ALA Cargo Apron, forward hold ${state.frontTonnes} t, aft hold ${state.aftTonnes} t, MAC ${state.cgPercent}%, weather mode ${state.weather}, AWB batches ${state.warehouseAWB}. Do not include personal data. Give three recommendations.`;
        const requestBody={systemInstruction:{parts:[{text:systemInstruction}]},contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:.3,maxOutputTokens:650}};
        const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(browserApiKey)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(requestBody),signal:timeoutSignal(45000)});
        const payload=await response.json();if(!response.ok)throw new Error(payload.error?.message||`HTTP ${response.status}`);answer=(payload.candidates?.[0]?.content?.parts||[]).map(part=>part.text||'').join('\n').trim()||scenario.answer;usedAI=true;
      }else{
        const response=await fetch('./api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language:analysisLanguage,scenario:scenario.prompt,extra,state}),signal:timeoutSignal(45000)});
        const payload=await response.json();if(!response.ok)throw new Error(payload.error||`HTTP ${response.status}`);answer=payload.answer||scenario.answer;usedAI=true;
      }
    }
  }catch(error){console.warn('AI unavailable; using offline dispatch plan:',error.message);answer=scenario.answer;}
  if(runEpoch!==simulationEpoch){button.disabled=false;button.querySelector('span:nth-child(2)').textContent=TRANSLATIONS[language].analyze;return;}
  currentAnalysis.pending=false;currentAnalysis.isAI=usedAI;currentAnalysis.answer=answer;
  setPendingHumanAction({type:'dispatch',scenarioId});renderAnalysisResult();
  performanceMetricsApplied=false;updateOperationalIndicators();
  button.disabled=false;button.querySelector('span:nth-child(2)').textContent=TRANSLATIONS[language].analyze;
}
on($('#run-analysis'),'click',analyze);

// Импорт GLB/GLTF заменяет визуальную модель стандартного борта.
on($('#model-file'),'change',event=>{
  const file=event.target.files?.[0];if(!file)return;const loader=new GLTFLoader();const url=URL.createObjectURL(file);
  loader.load(url,gltf=>{
    const model=gltf.scene;const bounds=new THREE.Box3().setFromObject(model);const size=bounds.getSize(new THREE.Vector3());const center=bounds.getCenter(new THREE.Vector3());
    const largestDimension=Math.max(size.x,size.y,size.z);if(!Number.isFinite(largestDimension)||largestDimension<=0){URL.revokeObjectURL(url);toast(t('modelError'));event.target.value='';return;}
    const scale=21/largestDimension;model.scale.setScalar(scale);model.position.set(-center.x*scale,3.45-center.y*scale,-center.z*scale);
    model.traverse(object=>{if(object.isMesh){object.castShadow=true;object.receiveShadow=true;object.userData.clickable='aircraft';}});
    setHover(null);const previousVisual=planeVisual;planePivot.remove(previousVisual);previousVisual.traverse(object=>{if(object.geometry)object.geometry.dispose();});planeVisual=model;planePivot.add(model);model.userData.type='aircraft';model.userData.label=file.name;uploadedModelName=file.name;updateAircraftChoiceSelection(null);$('#toggle-cargo-doors').disabled=true;
    if(xrayEnabled)setXray(true);toast(`${file.name}: ${t('modelLoaded')}`);URL.revokeObjectURL(url);event.target.value='';
  },undefined,error=>{console.error(error);toast(t('modelError'));URL.revokeObjectURL(url);event.target.value='';});
});

let xrayEnabled=false;
const originalMaterialState=new WeakMap();
function setXray(enabled){
  xrayEnabled=enabled;
  planeVisual.traverse(object=>{if(!object.isMesh||!object.material)return;for(const material of Array.isArray(object.material)?object.material:[object.material]){if(enabled){if(!originalMaterialState.has(material))originalMaterialState.set(material,{transparent:material.transparent,opacity:material.opacity,depthWrite:material.depthWrite});material.transparent=true;material.opacity=.35;material.depthWrite=false;material.needsUpdate=true;}else{const original=originalMaterialState.get(material);if(original){material.transparent=original.transparent;material.opacity=original.opacity;material.depthWrite=original.depthWrite;material.needsUpdate=true;originalMaterialState.delete(material);}}}});
  $('#xray-toggle').classList.toggle('active',enabled);$('#xray-toggle').setAttribute('aria-pressed',String(enabled));$('#scene-wrap').classList.toggle('xray-active',enabled);setTarget('xray',TRANSLATIONS[language][enabled?'xrayOn':'xray']);
}
on($('#xray-toggle'),'click',()=>setXray(!xrayEnabled));
function auditSnapshot(){
  const route=`${AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.origin)?.name[language]||selectedRoute.origin||'-'}\u2192${AIRPORT_HUBS.find(hub=>hub.id===selectedRoute.destination)?.name[language]||selectedRoute.destination||'-'}`;
  return {aircraft:AIRCRAFT_MODELS[selectedAircraftModel]?.short[language]||selectedAircraftModel,route,routeAssigned:Boolean(selectedRoute.assigned),weather:weatherMode,frontHoldTonnes:Number(weightIn('front').toFixed(2)),aftHoldTonnes:Number(weightIn('aft').toFixed(2)),macPercent:Number(cgValue().toFixed(1)),cargoRecords:warehouseShipments.length,cargoMassKg:warehouseShipments.reduce((sum,item)=>sum+(Number(item.massKg)||0),0),xrayPassed:warehouseShipments.filter(item=>item.securityPassed).length,securityAlerts:warehouseShipments.filter(item=>item.statusKey==='special-slot').length,equipment:{loader1:{moving:Boolean(loader1.userData.animating),atAircraft:Boolean(loader1.userData.atAircraft),speedKmh:loader1.userData.speedKmh},loader2:{moving:Boolean(loader2.userData.animating),atAircraft:Boolean(loader2.userData.atAircraft),speedKmh:loader2.userData.speedKmh},tug:{moving:Boolean(tug.userData.animating),fueling:Boolean(tug.userData.fueling)}},safetyNotice:Boolean(safetyNoticeKey)};
}
function recordAction(type,details=''){
  try{actionLog.push({time:new Date().toISOString(),type:String(type).slice(0,64),details:String(details).slice(0,220),state:auditSnapshot()});if(actionLog.length>120)actionLog.splice(0,actionLog.length-120);}catch(error){console.debug('Could not add session audit entry:',error);}
}
function localFullAudit(session,events,words){
  const cg=Number(session.macPercent)||28.4,hasCargo=Number(session.cargoRecords)>0,hasSafety=Boolean(session.safetyNotice)||Number(session.securityAlerts)>0||events.some(item=>item.type==='safety_alert')||session.weather==='storm'||session.weather==='snow',assigned=Boolean(session.routeAssigned);
  const warnings=Number(cg<25||cg>32)+Number(hasSafety)+Number(!assigned)+Number(!hasCargo);
  const weatherName=TRANSLATIONS[language][session.weather==='storm'?'weatherStorm':session.weather==='snow'?'weatherSnow':'weatherClear']||session.weather;
  return {summary:warnings?words.summaryWarning:words.summaryGood,rows:[
    {area:words.cargoArea,evidence:`${session.cargoRecords} ${words.shipments}; ${session.cargoMassKg} kg; ${session.xrayPassed} ${words.scans}; ${events.length} ${words.eventCount}`,conclusion:hasCargo?words.cargoFinding:words.cargoEmpty,recommendation:hasCargo?words.cargoRecommendation:words.cargoRecommendation,status:hasCargo?'ok':'warning'},
    {area:words.balanceArea,evidence:`${words.front}: ${session.frontHoldTonnes} t; ${words.aft}: ${session.aftHoldTonnes} t; ${words.mac}: ${cg}%`,conclusion:cg>=25&&cg<=32?words.balanceGood:words.balanceWarning,recommendation:words.balanceRecommendation,status:cg>=25&&cg<=32?'ok':'warning'},
    {area:words.safetyArea,evidence:`${events.filter(item=>item.type==='equipment_dispatch').length} ${words.dispatches}; ${session.securityAlerts} ${words.violations}; ${weatherName}`,conclusion:hasSafety?words.safetyWarning:words.safetyGood,recommendation:words.safetyRecommendation,status:hasSafety?'warning':'ok'},
    {area:words.routeArea,evidence:`${words.route}: ${session.route}; ${words.weather}: ${weatherName}; ${events.filter(item=>item.type==='route_assigned').length} route assignment(s)`,conclusion:assigned?words.routeGood:words.routeWarning,recommendation:words.routeRecommendation,status:assigned?'ok':'warning'}
  ]};
}
function renderFullAudit(report,source,eventCount){
  const result=$('#full-audit-result'),words=TRANSLATIONS[language].fullAudit;if(!result)return;result.dataset.source=source===words.sourceFallback?'fallback':source===words.sourceDemo?'demo':'gemini';
  const rows=Array.isArray(report?.rows)?report.rows.slice(0,8):[];result.replaceChildren();
  const meta=document.createElement('p');meta.className='full-audit-meta';meta.textContent=`${source} \u00b7 ${words.eventCount}: ${eventCount}`;result.append(meta);
  const summary=document.createElement('p');summary.className='full-audit-summary';summary.textContent=`${words.summaryTitle}: ${String(report?.summary||words.summaryWarning).slice(0,700)}`;result.append(summary);
  const wrap=document.createElement('div');wrap.className='full-audit-table-wrap';const table=document.createElement('table');table.className='full-audit-table';
  const head=document.createElement('thead'),headRow=document.createElement('tr');for(const label of [words.tableArea,words.tableEvidence,words.tableConclusion,words.tableRecommendation,words.tableStatus]){const th=document.createElement('th');th.scope='col';th.textContent=label;headRow.append(th);}head.append(headRow);table.append(head);
  const body=document.createElement('tbody');for(const item of rows){const row=document.createElement('tr'),status=['risk','warning','ok'].includes(item.status)?item.status:'warning';row.dataset.status=status;for(const [index,value] of [item.area,item.evidence,item.conclusion,item.recommendation,status==='ok'?words.statusOk:status==='risk'?words.statusRisk:words.statusWarning].entries()){const cell=document.createElement('td');cell.textContent=String(value||'-').slice(0,index===1?360:500);row.append(cell);}body.append(row);}table.append(body);wrap.append(table);result.append(wrap);
}
function applyFullAuditLanguage(){
  const words=TRANSLATIONS[language].fullAudit;document.querySelectorAll('[data-audit-ui]').forEach(el=>{const key=el.dataset.auditUi;if(words[key])el.textContent=words[key];});
  const intro=document.querySelector('[data-audit-ui="intro"]');if(intro)intro.textContent=words.intro;
  if(latestFullAudit)renderFullAudit(latestFullAudit.report,latestFullAudit.sourceLabel,latestFullAudit.eventCount);
}
async function runFullAudit(){
  const button=$('#run-full-audit'),label=button?.querySelector('[data-audit-ui="button"]'),result=$('#full-audit-result');if(!button||button.disabled)return;
  const auditLanguage=language,words=TRANSLATIONS[auditLanguage].fullAudit,events=actionLog.slice(-120).map(({time,type,details})=>({time,type,details:String(details).slice(0,70)})),session=auditSnapshot(),payload={action:'full-audit',language:auditLanguage,session,actions:events};
  button.disabled=true;if(label)label.textContent=words.running;if(result){result.hidden=false;result.textContent=words.running;}
  let report,sourceLabel;
  try{
    if(demoInput.checked){report=localFullAudit(session,events,words);sourceLabel=words.sourceDemo;}
    else{
      let answer;
      const browserApiKey=apiKeyInput?.value.trim();
      if(browserApiKey){const languageName={kk:'Kazakh',ru:'Russian',en:'English'}[auditLanguage],body={systemInstruction:{parts:[{text:`You are an airport-operations auditor. Analyze only the supplied session snapshot and action log. Reply strictly in ${languageName}. Never claim an action occurred unless supported by the log. Return valid JSON only: {"summary":"...","rows":[{"area":"...","evidence":"...","conclusion":"...","recommendation":"...","status":"ok|warning|risk"}]}. Include concise rows for cargo/security, aircraft balance (MAC %), apron equipment/safety, and route/weather.`}]},contents:[{role:'user',parts:[{text:JSON.stringify({session,actions:events})}]}],generationConfig:{temperature:.2,maxOutputTokens:1200,responseMimeType:'application/json'}};const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(browserApiKey)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:timeoutSignal(65000)});const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`HTTP ${response.status}`);answer=(data.candidates?.[0]?.content?.parts||[]).map(part=>part.text||'').join('\n').trim();sourceLabel=words.sourceGemini;}
      else{const response=await fetch('./api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:timeoutSignal(65000)});const data=await response.json();if(!response.ok)throw new Error(data.error||`HTTP ${response.status}`);report=data.audit;sourceLabel=words.sourceGemini;}
      if(answer){report=JSON.parse(answer.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));}
      if(!report||!Array.isArray(report.rows))throw new Error('Gemini returned an invalid audit table');
    }
  }catch(error){console.error('Full session audit failed:',error);report=localFullAudit(session,events,words);report.summary=`${words.summaryFallback} ${report.summary}`;sourceLabel=words.sourceFallback;}
  latestFullAudit={report,sourceLabel,eventCount:events.length};if(result)result.hidden=false;renderFullAudit(report,sourceLabel,events.length);button.disabled=false;if(label)label.textContent=TRANSLATIONS[language].fullAudit.button;
}
on($('#run-full-audit'),'click',runFullAudit);
function resetScene(){
  recordAction('scene_reset','Scene reset; equipment and cargo returned to base.');
  simulationEpoch++;autoBalanceAfterDispatch=false;performanceMetricsApplied=false;tweens.length=0;
  safeOperationQueue.length=0;pendingCargoLoads.length=0;pendingHumanAction=null;$('#confirm-ai-decision').hidden=true;$('#operator-decision-status').dataset.state='idle';$('#operator-decision-status').textContent=TRANSLATIONS[language].ethics.waiting;safetyQueueDispatching=false;tug.userData.fueling=false;safetyNoticeKey=null;$('#safety-notice').hidden=true;$('#apron-speed').value='18';if($('#loadsheet-modal').open)$('#loadsheet-modal').close();
  if(scannerPreview){scene.remove(scannerPreview);scannerPreview=null;}scannerPreviewProgress=0;scannerStatusMaterial.color.set('#7be49a');scannerStatusMaterial.emissive.set('#4bdb7b');scannerStatusLamp.material.emissiveIntensity=1.4;
  for(const vehicle of [loader1,loader2,tug]){vehicle.userData.animating=false;vehicle.userData.servicing=false;vehicle.userData.atAircraft=false;vehicle.userData.returning=false;vehicle.userData.speedKmh=18;vehicle.userData.routeProgress=0;vehicle.userData.routeDistance=0;vehicle.userData.cargo=null;vehicle.userData.trainingTaskId=null;vehicle.userData.trainingTaskDispatchProgress=0;vehicle.position.copy(vehicle.userData.basePosition);vehicle.rotation.set(0,0,0);vehicle.userData.wheels.forEach(wheel=>wheel.rotation.z=0);vehicle.userData.platform.position.set(.82,1.42,0);vehicle.userData.platform.userData.target=1.42;}
  ulds.forEach(item=>{scene.add(item);item.userData.loaded=false;item.userData.hold=null;item.userData.slotCode=null;item.userData.reservedBy=null;item.visible=true;item.scale.setScalar(1);item.position.copy(item.userData.basePosition);item.rotation.set(0,0,0);});
  holdContents.front.length=0;holdContents.aft.length=0;
  const gpsView=$('.view-button.active')?.dataset.view==='gps';for(const id of Object.keys(routeLines)){routeLines[id].userData.inUse=false;routeLines[id].visible=gpsView;for(const dot of routeLines[id].userData.dots)dot.visible=gpsView;}
  doorsOpen={front:false,aft:false};for(const hold of ['front','aft']){const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');const door=aircraft?.userData.doors?.[hold];if(door){door.userData.target=0;door.rotation.set(0,0,0);}}
  targetPitch=0;planePivot.rotation.set(0,0,0);if(xrayEnabled)setXray(false);
  selectedKey=null;selectedObject=null;setHover(null);$('#inspector-card').hidden=true;$('#analysis-result').hidden=true;$('#analysis-result').replaceChildren();currentAnalysis=null;$('#run-analysis').disabled=false;$('#run-analysis span:nth-child(2)').textContent=t('analyze');
  refreshMetrics();updateOperationalIndicators();updateTrainerProgress();toast(TRANSLATIONS[language].toast.reset);
}
on($('#reset-scene'),'click',resetScene);

// Индикаторы обслуживания и экономии — живая модельная оценка, не реальный прогноз.
let performanceMetricsApplied=false;
function updateOperationalIndicators(){const total=totalWeight(),cg=cgValue(),reduction=15+Math.min(5,total*.2),turnaround=Math.round(48*(1-reduction/100)),saving=2+Math.min(2,total*.15),cards=document.querySelectorAll('.metric-value'),subs=document.querySelectorAll('.metric-sub');if(cards.length===3){cards[0].textContent=performanceMetricsApplied?`${turnaround} ${t('min')}`:'—';cards[1].textContent=`${cg.toFixed(1)}%`;cards[2].textContent=performanceMetricsApplied?`${saving.toFixed(1)}%`:'—';if(subs.length===3){subs[0].textContent=performanceMetricsApplied?`−${reduction.toFixed(0)}% · ${t('efficiencyResult')}`:t('efficiencyPending');subs[1].textContent=cg>=18&&cg<=32?t('balanced'):t('unbalanced');subs[2].textContent=performanceMetricsApplied?t('fuelResult'):t('efficiencyPending');subs[1].classList.toggle('metric-balanced',cg>=18&&cg<=32);subs[1].classList.toggle('metric-warning',cg<18||cg>32);}}}
// Обновляем нижние три живых метрики, оставляя интерфейс компактным.
const metrics=document.createElement('section');metrics.className='operational-metrics';metrics.innerHTML='<div><span class="metric-label"></span><b class="metric-value">—</b><small class="metric-sub"></small></div><div><span class="metric-label"></span><b class="metric-value">28.4%</b><small class="metric-sub"></small></div><div><span class="metric-label"></span><b class="metric-value">—</b><small class="metric-sub"></small></div>';
const panelFooter=document.querySelector('.panel-footer');document.querySelector('.control-panel').insertBefore(metrics,panelFooter);
// Изначальная отрисовка показателей
updateOperationalIndicators();

// Часы, анимация дверей, лопастей, навигационных огней и техники.
let elapsed=0;let lastTime=performance.now();let lastInspectorRefresh=0;
function resize(){
  if(!renderer||webglLost)return;
  const wrap=$('#scene-wrap'),rect=wrap?.getBoundingClientRect();
  const width=Math.floor(rect?.width||wrap?.clientWidth||0),height=Math.floor(rect?.height||wrap?.clientHeight||0);
  if(width<1||height<1)return;
  renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
}
if('ResizeObserver' in window){try{new ResizeObserver(resize).observe($('#scene-wrap'));}catch(error){console.warn('ResizeObserver unavailable; using window resize',error);}}
on(window,'resize',resize);requestAnimationFrame(resize);resize();
function animate(now){requestAnimationFrame(animate);try{const delta=Math.min((now-lastTime)/1000,.05);lastTime=now;elapsed+=delta;
  if(cameraTransition){cameraTransition.elapsed=Math.min(cameraTransition.elapsed+delta*1000,cameraTransition.duration);const p=cameraTransition.elapsed/cameraTransition.duration,eased=p*p*(3-2*p);camera.position.lerpVectors(cameraTransition.fromPosition,cameraTransition.toPosition,eased);controls.target.lerpVectors(cameraTransition.fromTarget,cameraTransition.toTarget,eased);if(p>=1)cameraTransition=null;}
  controls.update();
  animateDeicingTruck(delta);
  if(snowParticles){const positions=snowParticles.geometry.attributes.position,array=positions.array,wind=WEATHER_PRESETS[weatherMode];for(let i=0;i<snowParticleSpeeds.length;i++){const offset=i*3;array[offset+1]-=snowParticleSpeeds[i]*delta;array[offset]+=(wind.windSpeed/18)*.48*delta;if(array[offset+1]<0){array[offset+1]=16+Math.random()*5;array[offset]=-28+Math.random()*56;array[offset+2]=-30+Math.random()*48;}if(array[offset]>29)array[offset]=-29;}positions.needsUpdate=true;}
  if(scannerPreview){scannerPreviewProgress=Math.min(1,scannerPreviewProgress+delta*.48);scannerPreview.position.z=THREE.MathUtils.lerp(-23.4,-17.2,scannerPreviewProgress);scannerStatusLamp.material.emissiveIntensity=.9+Math.sin(elapsed*13)*.55;if(scannerPreviewProgress>=1){scene.remove(scannerPreview);scannerPreview=null;scannerStatusLamp.material.emissiveIntensity=1.4;}}
  // Обновляем демпфирование наклона самолёта.
  planePivot.rotation.z=THREE.MathUtils.damp(planePivot.rotation.z,targetPitch,2.2,delta);
  const aircraft=planeVisual.children.find(child=>child.userData?.type==='aircraft');
  if(aircraft){for(const fan of aircraft.userData.fans||[])fan.rotation.z+=delta*14;for(const light of aircraft.userData.navLights||[])light.visible=Math.sin(elapsed*4)>-.15;for(const hold of ['front','aft']){const door=aircraft.userData.doors?.[hold];if(door?.userData.target!==undefined){const target=door.userData.target?-1.18:0;door.rotation.x=THREE.MathUtils.damp(door.rotation.x,target,4,delta);}}}
  for(let i=tweens.length-1;i>=0;i--){const tween=tweens[i];tween.elapsed+=delta*1000;const t=THREE.MathUtils.clamp(tween.elapsed/tween.duration,0,1);const eased=t*t*(3-2*t);tween.object.scale.setScalar(THREE.MathUtils.lerp(tween.from,tween.to,eased));if(t>=1)tweens.splice(i,1);}
  for(const vehicle of [loader1,loader2,tug]){animateVehicle(vehicle,delta);const p=vehicle.userData.platform;if(p?.userData.target!==undefined)p.position.y=THREE.MathUtils.damp(p.position.y,p.userData.target,2.2,delta);}
  if(selectedKey&&!$('#inspector-card').hidden&&elapsed-lastInspectorRefresh>1){lastInspectorRefresh=elapsed;pointerCard(selectedKey);}
  if(Math.floor(elapsed)!==Math.floor(elapsed-delta)){const nowDate=new Date();$('#local-clock').textContent=new Intl.DateTimeFormat(TRANSLATIONS[language].clockLocale,{timeZone:'Asia/Qyzylorda',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(nowDate);updateOperationalIndicators();}
  if(renderer&&!webglLost){
    try{
      renderer.render(scene,camera);
      if(!firstSceneFrame){
        firstSceneFrame=true;
        // Один пиксель может попасть на тень или тёмную часть модели; успешный render — надёжный признак кадра.
        $('#scene-loader').classList.add('loaded');
      }
    }catch(error){console.error('Ошибка отрисовки 3D-сцены:',error);showWebGLFallback('Браузер запустил интерфейс, но не смог отрисовать 3D. Проверьте аппаратное ускорение Chrome и обновите страницу.');}
  }
  }catch(error){console.error('Ошибка кадра симуляции:',error);showWebGLFallback('Внутренняя ошибка 3D-кадра. Панель управления доступна; обновите страницу, чтобы запустить сцену заново.');}
}
requestAnimationFrame(animate);
setTimeout(()=>{if(!firstSceneFrame&&!webglLost)showWebGLFallback('3D-сцена не получила первый кадр за 8 секунд. Обновите Chrome и включите аппаратное ускорение. Панель управления доступна.');},8000);
refreshMetrics();

// Сглаживание шкал метрик синхронно с размещением грузов.
const loadFrontButton=$('#load-front'),loadAftButton=$('#load-aft');
for(const button of [loadFrontButton,loadAftButton])on(button,'click',()=>{setTimeout(()=>{refreshMetrics();updateOperationalIndicators();},20);});
on($('#auto-balance'),'click',()=>setTimeout(()=>{refreshMetrics();updateOperationalIndicators();},20));
document.querySelectorAll('[data-language]').forEach(button=>on(button,'click',()=>{language=button.dataset.language;try{localStorage.setItem('smart-air-language-v2',language);}catch{}applyLanguage();applyPublishLanguage();applySceneTranslations();applyAircraftTranslations();applyWarehouseLanguage();applyTerminalLanguage();applyExtraLanguage();applyTrainerLanguage();applyWeatherLanguage();applyHubsLanguage();applyCustomCargoLanguage();applyEthicsLanguage();updateAIbadge();}));
document.querySelectorAll('[data-language]').forEach(button=>on(button,'click',applyAircraftPickerLanguage));
document.querySelectorAll('[data-language]').forEach(button=>on(button,'click',applyFullAuditLanguage));
document.querySelectorAll('[data-mode]').forEach(button=>on(button,'click',()=>setApplicationMode(button.dataset.mode)));
on($('#new-training-task'),'click',startTrainingTask);
on($('#retry-ai-server'),'click',()=>{if(apiKeyInput.value.trim())toast(TRANSLATIONS[language].directKeyDetail);else{apiKeyInput.focus();toast(TRANSLATIONS[language].serverOfflineHelp);}});
applyLanguage();
applyFullAuditLanguage();
actionLog.push({time:new Date().toISOString(),type:'session_started',details:'Initial simulator state',state:auditSnapshot()});
applyAircraftPickerLanguage();
applyPublishLanguage();
applySceneTranslations();
applyAircraftTranslations();
applyWarehouseLanguage();
applyTerminalLanguage();
applyExtraLanguage();
applyTrainerLanguage();
applyWeatherLanguage();
applyHubsLanguage();
applyCustomCargoLanguage();
applyEthicsLanguage();
updateAIbadge();
fetchLiveWeather();
setInterval(()=>{if(!manualWeatherOverride)fetchLiveWeather();},15*60*1000);
on(document,'click',event=>{const target=event.target.closest?.('button');if(!target||['run-full-audit','run-analysis','sort-custom-cargo'].includes(target.id))return;const text=target.textContent.replace(/\s+/g,' ').trim();if(text)recordAction('ui_action',text);});
on(document,'change',event=>{const target=event.target;if(!target.matches('select,input[type=checkbox],input[type=number]')||target.id==='api-key')return;recordAction('setting_changed',`${target.getAttribute('aria-label')||target.id}: ${target.type==='checkbox'?String(target.checked):String(target.value).slice(0,100)}`);});
document.documentElement.dataset.appReady='true';





