(() => {
  const storageKey = "oceanua-language";
  const strings = {
    "STEM · Екосистема Оазис": "STEM · Oasis Ecosystem",
    "Охоплює шість предметів: географію, фізику, біологію, математику, економіку та інформатику.": "Covers six subjects: geography, physics, biology, mathematics, economics, and computer science.",
    "Дозволяє виконати інженерний розрахунок зрошуваного саду та змоделювати ріст дерев у ньому протягом року.": "Enables engineering calculations for an irrigated orchard and a simulation of tree growth in the orchard over a year.",
    "Оазис — це симуляція інженерного розрахунку системи поливу дерев для вирощування зрошуваного саду в пустелі.": "Oasis is a simulation for engineering the irrigation system of a desert orchard.",
    "Методика розрахунку охоплює шість предметів: географію, фізику, біологію, математику, економіку та інформатику.": "The calculation guide covers six subjects: geography, physics, biology, mathematics, economics, and computer science.",
    "Ілюстрація оазису: річка, гори, дерева та лінії висот": "Oasis illustration: river, mountains, trees, and elevation lines",
    "Ти порушив екосистему. Ґрета йде за тобою.": "You broke the ecosystem. Greta is coming for you!",
    "Прототип: Уед-Уарзазат, Марокко · притік 1:500": "Prototype: Oued Ouarzazate, Morocco · inflow scale 1:500",
    "Уед-Уарзазат — сезонна річка на півдні Марокко, поблизу міста Уарзазат; вона належить до басейну річки Драа. У навчальній моделі притік задано з коефіцієнтом масштабування 1:500 — це розрахунковий прототип, а не точне відтворення фактичного водного режиму річки.": "Oued Ouarzazate is a seasonal river in southern Morocco, near the city of Ouarzazate, in the Drâa River basin. In this learning model, inflow is scaled at 1:500. This is a calculated prototype, not an exact reproduction of the river's actual water regime.",
    "Тест": "Test",
    "Довідка": "Guide",
    "Легкий варіант": "Easy mode",
    "Середній варіант": "Medium mode",
    "Складний варіант": "Hard mode",
    "Баланс води за 12 місяців": "12-month water balance",
    "Баланс води за один місяць": "One-month water balance",
    "Параметр": "Parameter",
    "Проєкт учня": "Student project",
    "Комп’ютерний оптимум": "Computer optimum",
    "Посаджено дерев": "Trees planted",
    "Довжина чаші": "Basin length",
    "Місткість чаші": "Basin capacity",
    "Запас у повній чаші на початок": "Full-basin storage at the start",
    "Усього води на початок балансу": "Total water at the start of the balance",
    "Фактична подача на полив": "Actual irrigation supply",
    "Перелив": "Overflow",
    "Залишок у чаші": "Water remaining in the basin",
    "Затоплено чашею греблі": "Trees flooded by the dam basin",
    "Затоплено понад комп’ютерний оптимум": "Trees flooded beyond the computer optimum",
    "Дерева наприкінці розрахунку": "Trees at the end of the calculation",
    "Заліковий урожай після врахування надлишкового затоплення": "Scoreable harvest after excess flooding",
    "Що оцінюється": "Scoring category",
    "Підсумок місяця": "Month summary",
    "Підсумок року": "Year summary",
    "Легкий варіант. Симуляція рахує один місяць. У тесті це найпосушливіший місяць модельного року — серпень із притоком 4 000 м³. На початок місяця чаша повна. Наприкінці місяця затоплені чашею дерева показуються окремо; необхідні для комп’ютерного оптимуму затоплені дерева не віднімаються від залікового врожаю, віднімається лише перевищення над оптимумом. Сезонний запас, екологічний резерв і грошові штрафи не розраховуються. Форма чаші: лише циліндрична.": "Easy mode. The simulation calculates one month. The Test uses the driest month of the model year, August, with an inflow of 4,000 m³. The basin starts the month full. At month end, flooded trees are listed separately; trees flooded as part of the computer optimum are not deducted from the scoreable harvest, only the excess above that optimum is deducted. Seasonal storage, ecological reserve, and monetary penalties are not calculated. Only a cylindrical basin is available.",
    "Середній варіант. Водний баланс обчислюється послідовно для всіх 12 місяців із перенесенням залишку води. Для цього рівня доступні циліндрична та конусоподібна чаші.": "Medium mode. The water balance is calculated in sequence for all 12 months, carrying remaining water forward. Cylindrical and cone-shaped basins are available at this level.",
    "Складний варіант. Повторюється повний водний баланс за 12 місяців; затоплені чашею дерева показуються окремо, але від залікового врожаю віднімається лише їх кількість понад комп’ютерний оптимум. Також оцінюються місткість, обладнання та скид у річку. Додатково підсумовуються кредити за греблю, насос, трубу, панелі, акумулятор і саджанці; перевитрата проти комп’ютерного орієнтира зменшує бал. Форма чаші випадково обирається з трьох: циліндрична, конусоподібна або еліпсоїдна.": "Hard mode. The full water balance is calculated for all 12 months. Flooded trees are listed separately, but only the number above the computer optimum is deducted from the scoreable harvest. Basin capacity, equipment, and river release are also scored. Credits for the dam, pump, pipe, solar panels, battery, and seedlings are totaled; spending above the computer benchmark lowers the score. Basin shape is randomly selected from all three: cylindrical, cone-shaped, or ellipsoid-shaped.",
    "Середній варіант. Водний баланс обчислюється послідовно для всіх 12 місяців із перенесенням залишку води. Дерева в зоні чаші не зникають у помісячному підрахунку; наприкінці вони показуються окремо, а від залікового врожаю віднімається лише затоплення понад комп’ютерний оптимум. Оцінюються також місткість, обладнання та скид у річку. Грошові витрати й економічний штраф не рахуються. Форма чаші випадково обирається між циліндричною та конусоподібною.": "Medium mode. The water balance is calculated for all 12 months, carrying remaining water forward. Trees in the basin do not disappear from the monthly count; at the end they are listed separately, and only flooding above the computer optimum is deducted from the scoreable harvest. Basin capacity, equipment, and river release are also scored. Monetary costs and economic penalties are not counted. The basin shape is randomly selected between cylindrical and cone-shaped.",
    "У кінці затоплені чашею дерева буде показано окремо й віднято від залікового врожаю.": "At the end, trees flooded by the basin are listed separately and deducted from the scoreable harvest.",
    "Оцінка врожаю враховує дерева після помісячного розрахунку за мінусом затоплених чашею. Перевитрати кредитів віднімаються окремо наприкінці.": "The harvest score uses the trees remaining after the monthly simulation, minus those flooded by the basin. Credit overspending is deducted separately at the end.",
    "Оцінка враховує річний водний баланс без грошових витрат і економічного штрафу.": "The score considers the annual water balance without monetary costs or an economic penalty.",
    "Оцінка враховує втрати від нестачі води й лише дерева, затоплені понад комп’ютерний оптимум.": "The score counts water-shortage losses and only trees flooded beyond the computer optimum.",
    "Оцінка враховує водний баланс і економічний штраф за перевитрату кредитів.": "The score considers the water balance and an economic penalty for spending above the credit benchmark.",
    " · початкова чаша повна.": " · the basin starts full.",
    "Дані готові · однаковий притік · 12 місяців": "Data ready · same inflow · 12 months",
    "однаковий притік ": "same inflow ",
    " м³/міс. упродовж 12 місяців · ": " m³/month for all 12 months · ",
    " м³/міс.": " m³/month",
    "Дерев після поливу": "Trees after irrigation",
    "Однаковий місячний притік упродовж 12 місяців": "Same monthly inflow for all 12 months",
    "Водний баланс · притік однаковий усі 12 місяців": "Water balance · same inflow all 12 months",
    "Крок симуляції": "Simulation step",
    "Розрахунковий місяць": "Calculation month",
    "Місячний притік": "Monthly inflow",
    "Місяць": "Month",
    "Дерева на початку → наприкінці": "Trees at start → end",
    "Водний баланс за один місяць · ": "One-month water balance · ",
    "1 із 12": "1 of 12",
    "Перший крок повторюваного місячного балансу": "First step of the repeated monthly balance",
    "Один крок повторюваного місячного балансу": "One step of the repeated monthly balance",
    "Перший крок": "First step",
    "Запас у повній чаші на початок": "Starting storage in the full basin",
    "Усього води на початок балансу": "Total water available at the start of the balance",
    "Потреба саду в поливі": "Garden irrigation demand",
    "Фактична подача на полив": "Water actually supplied for irrigation",
    "Що оцінюється": "Scoring criterion",
    "Частка дерев, які пережили полив": "Share of trees that survived irrigation",
    "Початковий запас, м³": "Starting storage, m³",
    "Потреба, м³": "Demand, m³",
    "Полив, м³": "Irrigation, m³",
    "Виживання саду за місяць": "Garden survival for the month",
    "Залишилося після розрахунку": "remaining after the simulation",
    "Затоплено чашею греблі (не зменшує помісячний підрахунок)": "Flooded by the dam basin (not subtracted from monthly counts)",
    "Дерева після поливу за місяць": "Trees after monthly irrigation",
    "Заліковий урожай після віднімання затоплених дерев": "Scoreable harvest after subtracting flooded trees",
    "Залікова частка дерев після поливу й віднімання затоплених": "Scoreable share of trees after irrigation and subtracting flooded trees",
    "Затоплено чашею греблі (рахуються окремо в підсумку)": "Flooded by the dam basin (counted separately in the summary)",
    "Заплава:": "Floodplain:",
    "бракувало скиду": "insufficient river release",
    "Підсумок дерев": "Tree summary",
    "Показник": "Measure",
    "Кількість": "Count",
    "Дерева у помісячній симуляції": "Trees in the monthly simulation",
    "Затоплено чашею греблі (рахуються окремо)": "Flooded by the dam basin (counted separately)",
    "Затоплено понад комп’ютерний оптимум": "Flooded beyond the computer optimum",
    "Заліковий урожай після врахування надлишкового затоплення": "Scoreable harvest after accounting for excess flooding",
    "Заліковий урожай після віднімання лише надлишкового затоплення": "Scoreable harvest after deducting only excess flooding",
    "Залікова частка дерев з урахуванням лише надлишкового затоплення": "Scoreable share of trees, deducting only excess flooding",
    "Залікова частка дерев після поливу й надлишкового затоплення": "Scoreable share of trees after irrigation and excess flooding",
    "Заплава: довідково": "Floodplain: reference",
    "Натисніть «Підготовка симуляції», щоб отримати завдання": "Select “Prepare simulation” to get a task",
    "Річне моделювання росту саду": "Annual garden growth simulation",
    "(Притік: м³/кількість дерев)": "(Inflow: m³ / number of trees)",
    "Притік: —": "Inflow: —",
    "Притік: ": "Inflow: ",
    "дерев": "trees",
    "Підготовка симуляції": "Prepare simulation",
    "Закрити": "Close",
    "Підготувати нову симуляцію": "Prepare a new simulation",
    "Запустити симуляцію": "Run simulation",
    "Симуляція триває…": "Simulation running…",
    "Параметри завдання буде створено випадково": "Task parameters will be generated at random",
    "Поточні витрати: 0 кредитів · гребля 0 · труба й енергія 0 · саджанці 0 кредитів.": "Current cost: 0 credits · dam 0 · pipe and energy 0 · seedlings 0 credits.",
    "Балів із 12": "Score out of 12",
    "Дерев": "Trees",
    "Дерев у помісячній симуляції": "Trees in the monthly simulation",
    "Сад ·": "Garden ·",
    "Культура": "Crop",
    "Фінікова пальма": "Date palm",
    "Цитрус": "Citrus",
    "Олива": "Olive",
    "Інжир": "Fig",
    "Гранат": "Pomegranate",
    "Зизифус": "Jujube",
    "Фісташка справжня (Pistacia vera)": "True pistachio (Pistacia vera)",
    "Атласький кедр (Cedrus atlantica)": "Atlas cedar (Cedrus atlantica)",
    "Акація раддіана (Vachellia raddiana)": "Acacia raddiana (Vachellia raddiana)",
    "Тамариск (Tamarix spp.)": "Tamarisk (Tamarix spp.)",
    "Ялівець фінікійський (Juniperus phoenicea)": "Phoenicean juniper (Juniperus phoenicea)",
    "Фісташка атласька (Pistacia atlantica)": "Atlas pistachio (Pistacia atlantica)",
    "Крапельний полив на дерево:": "Drip irrigation per tree:",
    "Крок садіння:": "Planting spacing:",
    "Саджанці:": "Seedlings:",
    "Посаджено дерев на": "Trees planted on",
    "Введіть власний розрахунок посадки за площею саду та відстанню між деревами. У першому місяці враховується вся задана кількість; дерева понад місткість саду зникнуть із наступного місяця.": "Enter your own planting calculation using the garden area and spacing between trees. The full number you enter is counted in the first month; trees above the garden's capacity disappear starting in the next month.",
    "Ваш розрахунок": "Your calculation",
    "Параметри саду": "Garden parameters",
    "Площа саду, призначена випадково": "Garden area assigned at random",
    "Культура, призначена випадково": "Crop assigned at random",
    "Коефіцієнт притоку, призначений випадково": "Inflow multiplier assigned at random",
    "Кількість дерев за розрахунком учня": "Tree count calculated by the student",
    "Водосховище та магістральна труба": "Reservoir and main pipe",
    "Довжина від водоспаду до греблі": "Distance from waterfall to dam",
    "Це довжина затопленої ділянки русла від водоспаду до греблі. Її вплив на об’єм залежить від вибраної форми чаші.": "This is the length of the flooded river channel from the waterfall to the dam. Its effect on volume depends on the selected basin shape.",
    "Довжина водосховища вздовж русла": "Reservoir length along the river channel",
    "Вартість довжини:": "Length cost:",
    "Висота греблі": "Dam height",
    "Підказка про висоту греблі": "Help about dam height",
    "Для розрахунку місткості використовується висота h* = min(h, 10 м). Вона задає радіус перерізу циліндричної чаші, радіус основи конуса та дві поперечні півосі еліпсоїдної чаші. Понад 10 м місткість не зростає, але вартість продовжує зростати.": "Capacity uses the effective height h* = min(h, 10 m). It defines the cylinder basin's cross-section radius, the cone base radius, and the two transverse semi-axes of the ellipsoid basin. Above 10 m, capacity stays the same while cost continues to rise.",
    "Форма чаші": "Basin shape",
    "Підказка про форму чаші": "Help about basin shape",
    "Довжина L — відстань руслом від водоспаду до греблі. Висота h — висота греблі, яку в цій моделі вважаємо глибиною чаші.": "Length L is the distance along the river channel from the waterfall to the dam. Height h is the dam height, treated as the basin depth in this model.",
    "Форма чаші водосховища": "Reservoir basin shape",
    "Циліндрична": "Cylindrical",
    "Конусоподібна": "Cone-shaped",
    "Еліпсоїдна": "Ellipsoid-shaped",
    "натисніть «Тест», а потім «Запустити симуляцію». Кнопка «Тест» щоразу завантажує той самий набір параметрів.": "Select “Test”, then “Run simulation”. The Test button always loads the same set of parameters.",
    "Висота греблі в метрах": "Dam height in metres",
    "Вартість висоти:": "Height cost:",
    "Постійний скид у річку": "Constant river release",
    "Підказка про постійний скид": "Help about constant release",
    "Це об’єм води, який щомісяця залишається в річці нижче греблі. Учень може обрати й 0 м³/міс.; за нульового скиду вода нижче греблі не підтримується.": "This is the volume of water released each month downstream of the dam. A student may choose 0 m³/month; with zero release, no water is maintained downstream.",
    "Мінімальне значення — 0 м³/міс., тож можна помилитися з екологічним скидом. Для навчального орієнтира рекомендований скид не нижчий за притік найпосушливішого місяця; відхилення від безпечного розрахункового значення впливає на бал.": "The minimum is 0 m³/month, so a student can make an error in the ecological release. The learning benchmark recommends a release at least as high as the driest month's inflow; deviation from the safe calculated value affects the score.",
    "Постійний місячний скид води в річку": "Constant monthly water release into the river",
    "Точне значення, м³/міс.": "Exact value, m³/month",
    "Точне значення постійного скиду": "Exact constant release value",
    "Вибирайте ціле число; стрілки ←/→ змінюють скид на 1 м³/міс. Дробова частина відкидається. Відхилення скиду до 1 000 м³/міс. не знижує оцінку. Перелив наведено в балансі води для довідки; він не впливає на оцінку.": "Choose a whole number; the ←/→ keys change the release by 1 m³/month. Fractions are discarded. A release within 1,000 m³/month of the target does not lower the score. Overflow is shown in the water balance for reference and does not affect the score.",
    "Можна ввести ціле значення від 0; стрілки ←/→ змінюють скид на 1 м³/міс. Дробова частина відкидається. Відхилення до 1 000 м³/міс. від безпечного розрахункового скиду не знижує оцінку. Перелив наведено в балансі для довідки; він не впливає на оцінку.": "Enter a whole number from 0; the ←/→ keys change the release by 1 m³/month. Fractions are discarded. A release within 1,000 m³/month of the safe calculated value does not lower the score. Overflow is shown in the balance for reference and does not affect the score.",
    "Підказка про довжину водосховища": "Help about reservoir length",
    "Діаметр труби": "Pipe diameter",
    "Внутрішній діаметр труби": "Pipe inner diameter",
    "Підказка про діаметр труби": "Help about pipe diameter",
    "Скористайтеся формулою з методики розрахунку: за витратою та допустимою швидкістю потоку визначте площу перерізу, а потім внутрішній діаметр труби.": "Use the formula in the calculation guide: find the cross-sectional area from the flow rate and permitted flow speed, then calculate the pipe's inner diameter.",
    "Внутрішній діаметр магістральної труби": "Main pipe inner diameter",
    "Межа шкали:": "Scale maximum:",
    "Вартість на 100 м:": "Cost per 100 m:",
    "Вартість:": "Cost:",
    "Насос та енергія": "Pump and energy",
    "Насос та енергія": "Pump and energy",
    "Режим залежить від ємності акумулятора": "Operating mode depends on battery capacity",
    "День і ніч тривають по 12 годин. З акумулятором насос може працювати вночі; фактична тривалість залежить від доступної енергії панелей і ємності акумулятора.": "Day and night each last 12 hours. With a battery, the pump can also run at night; actual operating time depends on available solar energy and battery capacity.",
    "Потужність насоса": "Pump power",
    "Підказка про потужність насоса": "Help about pump power",
    "Без акумулятора насос працює умовні 12 годин удень; з акумулятором може працювати також уночі. Максимум 4,8 кВт — удвічі більше за розрахункову потребу саду площею 10 га з найбільшим водоспоживанням.": "Without a battery, the pump operates for 12 hours during the day; with a battery, it can also run at night. The 4.8 kW maximum is twice the calculated need of a 10 ha garden with the highest water demand.",
    "Потужність насоса в кіловатах": "Pump power in kilowatts",
    "Потужність сонячних панелей": "Solar panel capacity",
    "Підказка про сонячні панелі": "Help about solar panels",
    "Потужність панелей вимірюється у кВт. Верхня межа приблизно у 2,3 раза перевищує максимальну потужність насоса; рекомендована потужність панелей — 2× потужності насоса.": "Panel capacity is measured in kW. The upper limit is about 2.3 times the maximum pump power; the recommended panel capacity is twice the pump power.",
    "Потужність сонячних панелей у кіловатах": "Solar panel capacity in kilowatts",
    "Ємність акумулятора": "Battery capacity",
    "Підказка про акумулятор": "Help about the battery",
    "Ємність вимірюється у кВт·год. Верхня межа дорівнює 15 годинам роботи насоса на максимальній потужності; рекомендована ємність — 12× потужності насоса.": "Capacity is measured in kWh. The upper limit equals 15 hours of pump operation at maximum power; the recommended capacity is 12 times the pump power.",
    "Ємність акумулятора в кіловат-годинах": "Battery capacity in kilowatt-hours",
    "Вартість потужності:": "Capacity cost:",
    "Вартість ємності:": "Battery cost:",
    "Підказка про кількість дерев": "Help about tree count",
    "Кредити за вибраними параметрами: 0": "Credits for selected parameters: 0",
    "Покрокова методика розрахунку": "Step-by-step calculation guide",
    "Закрити методику": "Close the guide",
    "Коефіцієнт опадів:": "Rainfall multiplier:",
    "від 1 до 2 випадково обирається під час підготовки даних; він однаково змінює кожен місячний притік. Множник у поточному завданні: ×": "A value from 1 to 2 is selected at random when the task is prepared; it scales every monthly inflow equally. Multiplier for this task: ×",
    "Порядок роботи:": "How to use the simulation:",
    "спочатку виберіть рівень складності, потім натисніть «Підготовка симуляції», щоб створити завдання. Розрахуйте всі параметри та внесіть значення у відповідні поля на екрані. Після цього натисніть «Запустити симуляцію».": "First choose a difficulty level, then select “Prepare simulation” to create a task. Calculate all parameters and enter the values in the matching fields on the screen. Then select “Run simulation”.",
    "Для демонстрації та тесту:": "For a demonstration or test:",
    "Орієнтир для крапельного поливу:": "Drip irrigation reference:",
    "добові норми в моделі відповідають спекотному сезону. База для фінікової пальми — 265 л/дерево/добу за крапельного поливу, приблизно 0,33 від орієнтира 800 л за звичайного поливу. Норми нових видів оцінено пропорційно за відносними коефіцієнтами потреби у воді та відстанню між деревами. Це навчальні оцінки, а не готові агрономічні рекомендації.": "The daily rates in this model represent the hot season. The date palm baseline is 265 L/tree/day with drip irrigation, about 0.33 of the 800 L reference for conventional irrigation. New species rates are estimated proportionally from relative water-demand coefficients and tree spacing. These are educational estimates, not ready-to-use agronomic recommendations.",
    "Розрахуйте посадку.": "Calculate the planting layout.",
    "Для одного розрахункового місяця беремо 30 днів:": "For one calculation month, use 30 days:",
    "На легкому рівні симуляція розраховує лише один вибраний місяць; у тесті це найпосушливіший місяць — серпень.": "At the Easy level, the simulation calculates only one selected month; the Test uses the driest month, August.",
    "Рахуємо 30 днів у місяці, а потім 12 місяців у році:": "Use 30 days per month and then 12 months per year:",
    "Отже, 265 000 — це літри, потрібні саду за добу, а не за місяць: 265 000 л/добу = 265 м³/добу. Це модель спекотного сезону: опади та випаровування не віднімаються.": "So 265,000 is the number of litres the orchard needs per day, not per month: 265,000 L/day = 265 m³/day. This models a hot season; rainfall and evaporation are not subtracted.",
    "У легкому варіанті розбираємо один місяць. Для цього спрощеного розрахунку приймаємо постійний скид рівним притоку:": "In Easy mode, we work through one month. For this simplified calculation, set the constant river release equal to the inflow:",
    "R = притік": "R = inflow",
    "У тесті місячний притік становить 48 000 м³, тому задаємо R = 48 000 м³/місяць. Окремо підсумовувати притоки за рік не потрібно.": "In the Test, monthly inflow is 48,000 m³, so set R = 48,000 m³/month. There is no need to add up inflows for the year.",
    "У легкому варіанті рахуємо один місяць. Для тесту беремо найпосушливіший місяць модельного року — серпень:": "In Easy mode, calculate one month. The Test uses the driest month of the model year, August:",
    "притік = 4 000 м³": "inflow = 4,000 m³",
    "За умовою легкого прикладу еталонний скид дорівнює притоку:": "For this Easy example, the benchmark release equals the inflow:",
    "Поле учня дозволяє ввести значення від 0 м³/місяць, тому можна помилитися з потрібним скидом.": "The student field allows values from 0 m³/month, so the release can be set incorrectly.",
    ". Поле учня дозволяє вводити скид від 0 м³/місяць; відхилення від безпечного розрахункового значення впливає на оцінку. Розрахований скид перевищує Rmin, тому розрахункового притоку достатньо і для поливу, і для цього скиду.": ". The student field allows a release from 0 m³/month; deviations from the safe calculated value affect the score. The calculated release is above Rmin, so the modeled inflow is sufficient for both irrigation and this release.",
    "R = 4 000 м³/місяць": "R = 4,000 m³/month",
    "Окремо підсумовувати притоки за рік не потрібно.": "There is no need to add up the inflows for the year.",
    "Тобто обсяг, що надходить у розрахунковий місяць, задаємо і як постійний скид. Окремо підсумовувати притоки за рік не потрібно.": "In other words, the amount entering during the calculation month is also used as the constant release. There is no need to add up inflows for the year.",
    "Доступні форми залежать від рівня: легкий — циліндрична чаша; середній — циліндрична або конусоподібна; складний — усі три форми. Крок довжини в симуляторі — 1 м. Позначення: h — висота греблі, яку модель вважає глибиною чаші; h* = min(h, 10 м) — ефективна глибина (після 10 м місткість вже не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": "Available shapes depend on difficulty: Easy — cylindrical basin; Medium — cylindrical or cone-shaped; Hard — all three shapes. Basin length changes in 1 m steps. Symbols: h is the dam height, treated as basin depth; h* = min(h, 10 m) is the effective depth (capacity does not grow above 10 m); L is the length of flooded channel from the waterfall to the dam.",
    "Горизонтальна циліндрична чаша: довжина L уздовж русла, висота води h у півкруглому перерізі": "Horizontal cylindrical basin: length L along the channel and water height h in the semicircular cross-section",
    "Циліндрична чаша лежить уздовж русла:": "The cylindrical basin lies along the channel:",
    " — її довжина, а ": " is its length, and ",
    " — глибина води в поперечному півкруглому перерізі.": " is the water depth in the semicircular cross-section.",
    "Легкий рівень:": "Easy level:",
    "Циліндрична чаша лежить уздовж русла: вода займає нижню півкруглу частину, L — довжина, h — глибина води, що дорівнює висоті греблі": "The cylindrical basin lies along the channel. Water fills the lower semicircular section; L is its length and h is the water depth, equal to the dam height.",
    "Циліндрична чаша лежить уздовж русла:": "The cylindrical basin lies along the channel:",
    " — її довжина, а ": " is its length, and ",
    " — глибина води в поперечному півкруглому перерізі, яка в моделі дорівнює висоті дамби.": " is the water depth in the semicircular cross-section, equal to the dam height in the model.",
    " використовується лише циліндрична чаша. Її об’єм:": " only a cylindrical basin is used. Its volume is:",
    "На кожен метр довжини припадає площа півкруга π × h*² ÷ 2. Помножте її на L, щоб отримати об’єм у м³.": "Each metre of length holds the area of a semicircle, π × h*² ÷ 2. Multiply it by L to get the volume in m³.",
    " У тесті легкого рівня h = 10 м і L = 4 м:": " In the Easy Test, h = 10 m and L = 4 m:",
    "V = 50π × 4 ≈ 628 м³": "V = 50π × 4 ≈ 628 m³",
    "Це повна стартова чаша для демонстрації; вона затоплює 0 пальм. Довжину 4 м не розраховано для сезонного запасу: сезонний розрахунок у легкому варіанті пропущено.": "This is a full starter basin for demonstration; it floods 0 date palms. The 4 m length was not calculated for seasonal storage: the seasonal calculation is omitted in Easy mode.",
    "Для кожної висоти визначте за позначками на карті довжину затопленого русла, потрібну для сезонного запасу води. У кожній картці виберіть правильну формулу об’єму відповідної форми. Для еліпсоїдної чаші модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями h*.": "For each height, use the map markers to find the flooded channel length needed for seasonal storage. Choose the correct volume formula in each shape card. The ellipsoid-shaped basin is modelled as half an ellipsoid, with semi-axis L ÷ 2 along the channel and two transverse semi-axes of h*.",
    "На середньому рівні в тесті вибрана циліндрична чаша. За h = 10 м маємо h* = 10 м; на кожен метр довжини припадає": "The Medium Test uses a cylindrical basin. At h = 10 m, h* = 10 m; each metre of length holds",
    "π × 10² ÷ 2 = 50π ≈ 157,08 м³": "π × 10² ÷ 2 = 50π ≈ 157.08 m³",
    "За h = 10 м на кожен метр довжини припадає ": "At h = 10 m, each metre of length holds ",
    ". У тесті на початку місяця чаша повна, а за місяць саду потрібно 7 950 м³. У місячному балансі притік 4 000 м³ і скид 4 000 м³ взаємно компенсуються, тож їхній чистий внесок у запас дорівнює нулю. Оскільки весь притік скидається в річку, він не дає води для поливу; полив забезпечує запас, накопичений у повній чаші до початку місяця. Отже, початкова місткість має покривати потребу в поливі: ": ". In the Test, the basin starts the month full and the orchard needs 7,950 m³ for irrigation. In the monthly balance, the 4,000 m³ inflow and 4,000 m³ release cancel each other, so their net contribution to storage is zero. Since all inflow is released to the river, it does not provide irrigation water; irrigation comes from the storage accumulated in the full basin before the month begins. The starting capacity must therefore cover the irrigation demand: ",
    "Vпотр = 7 950 м³": "Vneeded = 7,950 m³",
    "Мінімальна довжина циліндричної чаші: ": "Minimum length of the cylindrical basin: ",
    "Lmin = ⌈7 950 ÷ 157,08⌉ = 51 м": "Lmin = ⌈7,950 ÷ 157.08⌉ = 51 m",
    "Місткість повної чаші: ": "Capacity of the full basin: ",
    "V = 50π × 51 ≈ 8 011 м³": "V = 50π × 51 ≈ 8,011 m³",
    "Перевірка балансу: ": "Water balance check: ",
    "8 011 + 4 000 − 7 950 − 4 000 ≈ 61 м³": "8,011 + 4,000 − 7,950 − 4,000 ≈ 61 m³",
    "Наприкінці місяця в чаші залишається приблизно 61 м³, а у річку справді скинуто 4 000 м³. Чаша затоплює ⌊2 × 51 ÷ 10⌋ = 10 пальм; вони залишаються живими, але віднімаються від залікового врожаю. У легкому варіанті сезонний запас та окремий екологічний резерв не розраховуються.": "At month end, about 61 m³ remains in the basin, and 4,000 m³ has been released to the river. The basin floods ⌊2 × 51 ÷ 10⌋ = 10 date palms. They remain alive but are deducted from the scoreable harvest. Easy mode does not calculate seasonal storage or a separate ecological reserve.",
    "Потрібна довжина:": "Required length:",
    "Округлюємо вгору — 555 м. Місткість:": "Round up to 555 m. Capacity:",
    "За правилом моделі чаша завдовжки 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм. Вони залишаються живими, але віднімаються від залікового врожаю.": "Under the model rule, a 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms. They remain alive but are deducted from the scoreable harvest.",
    "Для порівняння, за h = 9 м знадобилося б 686 м і було б затоплено 137 пальм. Вища чаша коротша й затоплює менше дерев; кредитна вартість залежить від обох величин.": "For comparison, at h = 9 m the basin would need to be 686 m long and would flood 137 palms. A higher basin is shorter and floods fewer trees; its credit cost depends on both dimensions.",
    "Лише на складному рівні кредитна вартість впливає на оцінку. Формула:": "Credit costs affect the score only in Hard mode. The formula is:",
    "Для тестового варіанта h = 10 м:": "For the test setup at h = 10 m:",
    " кредитів; за h = 9 м:": " credits; at h = 9 m:",
    " кредитів. Тож вищий варіант у цьому прикладі коротший, затоплює менше дерев і навіть має меншу сумарну вартість. Якщо жодна чаша не вміщує Cпотр, режим без переливу неможливий у межах ігрової довжини.": " credits. So in this example, the higher option is shorter, floods fewer trees, and even costs less overall. If no basin can hold Cneed, a no-overflow setup is impossible within the playable length.",
    "За квадратної схеми:": "For a square planting grid:",
    "Кількість дерев = ⌊площа (га) × 10 000 ÷ крок²⌋": "Number of trees = ⌊area (ha) × 10,000 ÷ spacing²⌋",
    "Схема ділянки площею 1 гектар: 100 метрів на 100 метрів": "Diagram of a 1-hectare plot: 100 metres by 100 metres",
    "Три дерева квадратною схемою з кроком 10 метрів у двох напрямках": "Three trees on a square grid with 10-metre spacing in both directions",
    "100 м": "100 m",
    "1 га": "1 ha",
    "10 м": "10 m",
    "Один гектар — це квадратна ділянка 100 м × 100 м, тобто 10 000 м².": "One hectare is a square plot measuring 100 m × 100 m, or 10,000 m².",
    "За кроку 10 м між деревами в рядку та 10 м між рядами на одне дерево припадає 10 м × 10 м = 100 м².": "With 10 m between trees in a row and 10 m between rows, each tree occupies 10 m × 10 m = 100 m².",
    "Приклад на тестових даних:": "Example using the test data:",
    "площа саду — 10 га, фінікові пальми, крок садіння — 10 м.": "the orchard area is 10 ha, with date palms spaced 10 m apart.",
    "10 га × 10 000 м²/га ÷ (10 м × 10 м) = 1 000 пальм": "10 ha × 10,000 m²/ha ÷ (10 m × 10 m) = 1,000 date palms",
    "Це гранична місткість саду. У полі «Посаджено дерев» укажіть власну кількість. Якщо посадити більше за розрахункову місткість, надлишкові дерева загинуть через загущення посадки, навіть якщо води достатньо.": "This is the orchard's maximum capacity. Enter your own number in “Trees planted”. If you plant more than the calculated capacity, the excess trees will die from overcrowding even if there is enough water.",
    "Це гранична місткість саду. У тесті в полі": "This is the orchard's maximum capacity. In the Test, the field",
    "«Посаджено дерев на 10 га»": "“Trees planted on 10 ha”",
    " уже вказано 1 000. Натисніть на цю назву, щоб перейти до поля й змінити число. Якщо посадити більше за розрахункову місткість, надлишкові дерева загинуть через загущення посадки, навіть якщо води достатньо.": " already contains 1,000. Select this label to jump to the field and change the number. If you plant more than the calculated capacity, the excess trees will die from overcrowding even if there is enough water.",
    "Nмісць = ⌊площа (га) × 10 000 ÷ крок²⌋": "Nslots = ⌊area (ha) × 10,000 ÷ spacing²⌋",
    "Наприклад, 10 га та крок пальми 10 м: 100 000 ÷ 100 = 1 000 пальм. Це гранична місткість саду; у полі «Посаджено дерев» укажіть власну кількість.": "For example, 10 ha with date palms spaced 10 m apart: 100,000 ÷ 100 = 1,000 trees. This is the garden's maximum capacity; enter your own number in “Trees planted”.",
    "Визначте потребу саду у воді.": "Calculate the garden's water demand.",
    "Wдень = N × л/дерево/добу ÷ 1 000": "Wday = N × L/tree/day ÷ 1,000",
    "Wмісяць = Wдень × 30; Wрік = Wмісяць × 12": "Wmonth = Wday × 30; Wyear = Wmonth × 12",
    "Це модель спекотного сезону: на цьому рівні опади та випаровування не віднімаються.": "This models a hot season; rainfall and evaporation are not subtracted at this level.",
    "Спочатку знайдемо добову потребу. У тесті — 1 000 пальм, для кожної модель задає 265 л крапельного поливу на добу.": "First, calculate the daily demand. The Test uses 1,000 date palms, each assigned 265 L of drip irrigation per day.",
    "Wдень = 1 000 × 265 л ÷ 1 000 л/м³ = 265 м³/добу": "Wday = 1,000 × 265 L ÷ 1,000 L/m³ = 265 m³/day",
    "Тут ділимо на 1 000, бо": "We divide by 1,000 because",
    "1 м³ = 1 000 л": "1 m³ = 1,000 L",
    "(м² — це одиниця площі, а не об’єму). Далі рахуємо 30 днів у місяці, а потім 12 місяців у році:": "(m² measures area, not volume). Next, use 30 days per month and 12 months per year:",
    "Wмісяць = 265 × 30 = 7 950 м³/місяць = 7 950 000 л/місяць": "Wmonth = 265 × 30 = 7,950 m³/month = 7,950,000 L/month",
    "Wрік = 7 950 × 12 = 95 400 м³/рік": "Wyear = 7,950 × 12 = 95,400 m³/year",
    "Отже, 265 000 — це літри, потрібні саду за добу, а не за місяць: 265 000 л/добу = 265 м³/добу. Це модель спекотного сезону: на цьому рівні опади та випаровування не віднімаються.": "So 265,000 is the number of litres the orchard needs per day, not per month: 265,000 L/day = 265 m³/day. This models a hot season; rainfall and evaporation are not subtracted at this level.",
    "Визначте притік і постійний скид.": "Calculate inflow and constant release.",
    "Площу, культуру та коефіцієнт опадів випадково задає кнопка підготовки. Кожен місячний притік дорівнює табличному профілю, помноженому на випадковий коефіцієнт. Мінімальний скид Rmin — найменший місячний притік. Для повного поливу та однакового запасу на початку кожного року розрахунковий постійний скид:": "The Prepare button assigns the garden area, crop, and rainfall multiplier at random. Each monthly inflow equals the table value multiplied by the random multiplier. The minimum release, Rmin, is the lowest monthly inflow. For full irrigation and the same storage at the start of each year, calculate the constant release as:",
    "R = (Σ притоків за 12 міс. − Wрік) ÷ 12": "R = (Σ inflows over 12 months − Wyear) ÷ 12",
    "Якщо R нижче Rmin, за такого обов’язкового скиду сад не можна повністю поливати.": "If R is below Rmin, the required release makes it impossible to fully irrigate the garden.",
    "Для тестового прикладу беремо середній рівень складності й множник ×1,0. Притоки за січень—грудень:": "For this test example, choose Medium mode and a ×1.0 rainfall multiplier. Inflows from January to December are:",
    "48 000, 43 000, 38 000, 27 000, 21 000, 16 000, 5 000, 4 000, 6 000, 13 000, 21 000, 48 000 м³": "48,000, 43,000, 38,000, 27,000, 21,000, 16,000, 5,000, 4,000, 6,000, 13,000, 21,000, and 48,000 m³",
    "Додаємо їх:": "Add them together:",
    "Σ притоків = 290 000 м³/рік": "Σ inflows = 290,000 m³/year",
    "Віднімаємо річну потребу саду й ділимо решту порівну на 12 місяців:": "Subtract the orchard's annual demand and divide the remainder equally across 12 months:",
    "R = (290 000 − 95 400) ÷ 12 = 16 216,7 м³/місяць": "R = (290,000 − 95,400) ÷ 12 = 16,216.7 m³/month",
    "У полі вводиться ціле число, тому для ручного прикладу беремо 16 216 м³/місяць — округлюємо вниз, щоб не завищити скид; різниця за рік становить лише 8 м³. Найменший притік — 4 000 м³ у серпні, тож": "The field accepts whole numbers, so for the hand calculation use 16,216 m³/month, rounding down to avoid overestimating the release; the annual difference is only 8 m³. The lowest inflow is 4,000 m³ in August, so",
    "Rmin = 4 000 м³/місяць": "Rmin = 4,000 m³/month",
    ". Розрахований скид більший за мінімально обов’язковий, тому такого річного обсягу води вистачає і на полив, і на цей скид. На легкому рівні тест навмисно спрощений: притік становить 48 000 м³ кожного місяця, а початкова чаша повна (довжина 4 м, висота 10 м).": ". The calculated release is above the required minimum, so the annual water supply is enough for both irrigation and this release. The Easy mode test is intentionally simplified: inflow is 48,000 m³ every month and the reservoir starts full (4 m long, 10 m high).",
    "Врахуйте екологічний резерв чаші.": "Allow for the reservoir's ecological reserve.",
    "Це недоторканний залишковий об’єм води, рекомендований для збереження водної екосистеми водосховища. Як навчальний орієнтир прийміть резерв, що дорівнює притоку річки за найпосушливіший місяць:": "This is the minimum water volume recommended to preserve the reservoir's aquatic ecosystem. For this learning model, use a reserve equal to the river's inflow in its driest month:",
    "Sекол = min(притікi)": "Seco = min(inflowᵢ)",
    "Sекол = min(притікi) = 4 000 м³": "Seco = min(inflowᵢ) = 4,000 m³",
    "Тобто в нашому тесті залишаємо в чаші щонайменше обсяг найменшого місячного притоку — 4 000 м³.": "In this Test, keep at least the lowest monthly inflow, 4,000 m³, in the reservoir.",
    "Це спрощене припущення, а не універсальна гідрологічна норма. З екологічного погляду чашу не слід спорожнювати повністю — залишайте цей запас води. Комп’ютерний орієнтир враховує резерв під час добору чаші. Симулятор не обмежує водозабір у проєкті учня: можна помилитися, а фактичний залишок води буде видно у звіті.": "This is a simplified assumption, not a universal hydrological standard. The reservoir should not be completely drained; keep this water reserve. The computer benchmark accounts for the reserve when sizing the reservoir. The simulation does not restrict student water use, so mistakes are possible; the actual remaining volume appears in the report.",
    "Розрахуйте сезонний запас води.": "Calculate seasonal water storage.",
    "Для кожного місяця обчисліть": "For each month, calculate",
    "Δi = притікi − R − Wмісяць; Pk = Δ1 + … + Δk": "Δi = inflowᵢ − R − Wmonth; Pk = Δ1 + … + Δk",
    "Потрібний запас на 1 січня з урахуванням екологічного резерву:": "Required storage on January 1, including the ecological reserve:",
    "Sсіч = Sекол + max(0, −min(P0…P12))": "SJan = Seco + max(0, −min(P0…P12))",
    "Необхідна місткість чаші без переливу:": "Required reservoir capacity without overflow:",
    "Cпотр = Sекол + max(P0…P12) − min(P0…P12)": "Cneeded = Seco + max(P0…P12) − min(P0…P12)",
    "Комп’ютер переносить Sсіч із залишку за грудень попереднього року.": "The computer benchmark carries SJan forward from the previous December's remaining storage.",
    "Для кожного місяця від притоку віднімаємо постійний скид 16 216,7 м³ і полив 7 950 м³. Отримуємо щомісячну зміну запасу:": "For each month, subtract the constant release of 16,216.7 m³ and irrigation of 7,950 m³ from its inflow. This gives the monthly storage change:",
    "Δ: +23 833, +18 833, +13 833, +2 833, −3 167, −8 167, −19 167, −20 167, −18 167, −11 167, −3 167, +23 833 м³": "Δ: +23,833, +18,833, +13,833, +2,833, −3,167, −8,167, −19,167, −20,167, −18,167, −11,167, −3,167, +23,833 m³",
    "Додаємо зміни послідовно від січня — так знаходимо накопичений запас P:": "Add these changes in sequence from January to find cumulative storage P:",
    "P: +23 833, +42 667, +56 500, +59 333, +56 167, +48 000, +28 833, +8 667, −9 500, −20 667, −23 833, 0 м³": "P: +23,833, +42,667, +56,500, +59,333, +56,167, +48,000, +28,833, +8,667, −9,500, −20,667, −23,833, 0 m³",
    "Найбільший сезонний запас — 59 333 м³, а найбільший дефіцит до початкового запасу — 23 833 м³. Додаємо екологічні 4 000 м³:": "The seasonal high point is 59,333 m³, and the largest deficit from the starting level is 23,833 m³. Add the 4,000 m³ ecological reserve:",
    "Sсіч = 4 000 + 23 833 = 27 833 м³": "SJan = 4,000 + 23,833 = 27,833 m³",
    "Щоб умістити весь сезонний розмах, потрібна чаша:": "To hold the full seasonal range, the reservoir needs this capacity:",
    "Cпотр = 4 000 + 59 333 − (−23 833) = 87 166 м³": "Cneeded = 4,000 + 59,333 − (−23,833) = 87,166 m³",
    "Доберіть форму, довжину та висоту греблі.": "Choose the basin shape, dam length, and height.",
    "Продовжуємо тестовий приклад.": "Continuing the Test example.",
    "На середньому рівні в тесті вибрана циліндрична чаша. Її об’єм:": "In Medium mode, the Test selects a cylindrical basin. Its volume:",
    "За h = 10 м ефективна глибина h* = 10 м; на кожен метр довжини припадає 50π ≈ 157,08 м³. Тому": "At h = 10 m, the effective depth h* = 10 m; each metre of length holds 50π ≈ 157.08 m³. Therefore,",
    "Lmin = 87 166 ÷ 157,08 ≈ 554,9 м": "Lmin = 87,166 ÷ 157.08 ≈ 554.9 m",
    "Округлюємо довжину вгору до цілого метра: 555 м. Місткість буде близько": "Round the length up to a whole metre: 555 m. The capacity is about",
    "V = 50π × 555 ≈ 87 179 м³": "V = 50π × 555 ≈ 87,179 m³",
    "За правилом моделі довжина 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм. Вони залишаються серед живих, але наприкінці віднімаються від залікового врожаю. Для конусної чаші потрібна інша довжина, бо коефіцієнт у формулі об’єму інший.": "By the model's rule, a 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms. They remain alive, but are deducted from the scoreable harvest at the end. A cone-shaped basin needs a different length because its volume formula uses a different coefficient.",
    "За прикладом циліндрична гребля коштує 555 + 10 × 100 = 1 555 умовних кредитів. Це вартість у кредитній моделі; вона впливає на оцінку лише на складному рівні.": "In this example, the cylindrical dam costs 555 + 10 × 100 = 1,555 credits. This is the model's credit cost; it affects the score only in Hard mode.",
    "Для кожної висоти визначте за позначками на карті довжину затопленого русла, потрібну для сезонного запасу води. Крок довжини в симуляторі — 1 м. Висоту понад 10 м можна вибрати для помилки: місткість чаші не зросте, а вартість збільшиться. Для еліпсоїдної чаші модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями, що дорівнюють ефективній глибині чаші. Нижче наведені доступні на цьому рівні форми чаші. У кожній картці виберіть правильну формулу об’єму відповідної форми:": "For each height, use the map's elevation markings to determine the flooded channel length needed for the seasonal water reserve. Length changes in 1 m steps. A height above 10 m is allowed as a mistake: basin capacity will not increase, but cost will. The ellipsoid basin is modeled as half an ellipsoid with semi-axis L ÷ 2 along the channel and two transverse semi-axes equal to the effective basin depth. The shapes available at this level are listed below. In each card, choose the correct volume formula for that shape:",
    "Ця методика розрахунку охоплює шість предметів: географію, фізику, біологію, математику, економіку та інформатику.": "This calculation method covers six subjects: geography, physics, biology, mathematics, economics, and computer science.",
    "За кожної висоти h від 1 до 10 м визначте необхідну довжину затопленого русла за географічними позначками висот на карті, щоб умістити розрахований сезонний запас. Крок довжини в симуляторі — 1 м. Висоту понад 10 м можна вибрати для помилки: місткість чаші не зросте, а вартість збільшиться. Форма не змінюється автоматично. Для еліпсоїдної чаші модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями, що дорівнюють ефективній глибині чаші. У кожній картці виберіть формулу об’єму відповідної форми:": "For each height h from 1 to 10 m, use the map's elevation markings to determine the flooded channel length needed to hold the calculated seasonal storage. Length changes in 1 m steps. A height above 10 m is allowed as a mistake: capacity will not increase, but cost will. The shape does not change automatically. The ellipsoid basin is modeled as half an ellipsoid with semi-axis L ÷ 2 along the channel and two transverse semi-axes equal to the effective basin depth. Choose the volume formula for each shape in its card:",
    "Позначення:": "Notation:",
    " h — висота греблі, яку в цій моделі вважаємо глибиною чаші; h* — ефективна глибина, що використовується в об’ємі (понад 10 м вона не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": " h is the dam height, treated as basin depth in this model; h* is the effective depth used for volume (it does not increase above 10 m); L is the length of the flooded channel from the waterfall to the dam.",
    "Частина циліндра.": "Cylinder section.",
    "Циліндрична чаша.": "Cylindrical basin.",
    " Переріз — півколо радіуса h*, витягнуте вздовж русла на довжину L.": " The cross-section is a semicircle with radius h*, extended along the channel for length L.",
    "h* = min(h, 10); V = (π × h*² ÷ 2) × L": "h* = min(h, 10); V = (π × h*² ÷ 2) × L",
    "Частина конуса.": "Cone section.",
    "Конусоподібна чаша.": "Cone-shaped basin.",
    " Вістря — біля водоспаду; діаметр основи — 2h*, довжина конуса вздовж русла — L.": " The tip is at the waterfall; the base diameter is 2h*, and the cone length follows the channel for L.",
    "h* = min(h, 10); V = (π × h*² × L) ÷ 3": "h* = min(h, 10); V = (π × h*² × L) ÷ 3",
    "Еліпсоїдна чаша.": "Ellipsoid-shaped basin.",
    " Модель — половина еліпсоїда. Півосі: L ÷ 2 уздовж русла та h* у двох поперечних напрямках.": " The model is half an ellipsoid. Its semi-axes are L ÷ 2 along the channel and h* in both transverse directions.",
    "V = (2 × π × (L ÷ 2) × h*²) ÷ 3 = (π × L × h*²) ÷ 3": "V = (2 × π × (L ÷ 2) × h*²) ÷ 3 = (π × L × h*²) ÷ 3",
    "Як розрахувати об’єм півциліндричної чаші довжиною L?": "How do you calculate the volume of a half-cylinder basin with length L?",
    "Чотири варіанти формули об’єму циліндричної чаші": "Four formula choices for the cylinder basin volume",
    "Як розрахувати об’єм конічної чаші з діаметром основи 2h* і довжиною L?": "How do you calculate the volume of a cone basin with base diameter 2h* and length L?",
    "Чотири варіанти формули об’єму конічної чаші": "Four formula choices for the cone basin volume",
    "Півосі половини еліпсоїда дорівнюють L ÷ 2, h* і h*. Яка формула об’єму правильна?": "The semi-axes of half the ellipsoid are L ÷ 2, h*, and h*. Which volume formula is correct?",
    "Чотири варіанти формули об’єму еліпсоїдної чаші": "Four formula choices for the ellipsoid basin volume",
    "V = π × h*² × L": "V = π × h*² × L",
    "V = (π × h*² ÷ 2) × L": "V = (π × h*² ÷ 2) × L",
    "V = 2 × π × h* × L": "V = 2 × π × h* × L",
    "V = π × h*² ÷ (2 × L)": "V = π × h*² ÷ (2 × L)",
    "V = (π × h*² × L) ÷ 2": "V = (π × h*² × L) ÷ 2",
    "V = (π × h*² × L) ÷ 3": "V = (π × h*² × L) ÷ 3",
    "V = (π × h* × L²) ÷ 3": "V = (π × h* × L²) ÷ 3",
    "V = (π × h*²) ÷ (3 × L)": "V = (π × h*²) ÷ (3 × L)",
    "V = π × L × h*²": "V = π × L × h*²",
    "V = (2 × π × L × h*²) ÷ 3": "V = (2 × π × L × h*²) ÷ 3",
    "V = (π × L × h*²) ÷ 3": "V = (π × L × h*²) ÷ 3",
    "V = (π × L × h*²) ÷ 2": "V = (π × L × h*²) ÷ 2",
    "Площа півкруглого перерізу дорівнює A = π × h*² ÷ 2. Помножте її на довжину русла L. Для місткості беріть h* = min(h, 10 м), а h і L підставляйте в метрах: результат буде в м³.": "The area of the semicircular cross-section is A = π × h*² ÷ 2. Multiply it by channel length L. Use h* = min(h, 10 m) for capacity and enter h and L in metres; the result is in m³.",
    "Радіус круглої основи дорівнює h*, бо її діаметр 2h*. Об’єм конуса — третина добутку площі основи на довжину L: V = (π × h*² × L) ÷ 3. Для місткості h* = min(h, 10 м).": "The circular base radius is h* because its diameter is 2h*. A cone's volume is one third of its base area times length L: V = (π × h*² × L) ÷ 3. Use h* = min(h, 10 m) for capacity.",
    "Якщо Lmin ≤ 2 000 м, перевірте вартість": "If Lmin ≤ 2,000 m, calculate the cost using",
    "Кгреблі = L × 1 + h × 100 кредитів": "Cdam = L × 1 + h × 100 credits",
    "Якщо Lmin ≤ 2 000 м, перевірте вартість": "If Lmin ≤ 2,000 m, calculate the cost using",
    "Кгреблі = L × 1 + h × 100 кредитів": "Cdam = L × 1 + h × 100 credits",
    "Модель — половина еліпсоїда з півосями a = L ÷ 2 уздовж русла, b = h* і c = h* у двох поперечних напрямках. Об’єм половини еліпсоїда: V = (2 ÷ 3) × π × a × b × c = (π × L × h*²) ÷ 3. Тут h* = min(h, 10 м); довжину й глибину підставляйте в метрах, результат буде в м³.": "The model is half an ellipsoid with semi-axes a = L ÷ 2 along the channel and b = h*, c = h* in the two transverse directions. Its volume is V = (2 ÷ 3) × π × a × b × c = (π × L × h*²) ÷ 3. Use h* = min(h, 10 m), and enter length and depth in metres; the result is in m³.",
    "Порівняйте варіанти: комп’ютер спочатку зберігає найбільший урожай, а серед варіантів з однаковим урожаєм обирає дешевшу греблю; за однакової вартості надає перевагу варіанту з меншою площею затоплення дерев. Якщо жодна чаша не вміщує Cпотр, режим без переливу неможливий у межах ігрової довжини.": "Compare the options: the computer first maximizes the harvest, then chooses the cheaper dam when harvests are equal. If costs are also equal, it prefers the option that floods fewer trees. If no reservoir can hold Cneeded, a no-overflow design is not possible within the simulation's maximum length.",
    "Розрахуйте насос і магістральну трубу.": "Calculate the pump and main pipe.",
    "Насос працює з акумулятором до 24 годин на добу. Добову потребу 265 м³ переводимо в секунди:": "With a battery, the pump can run up to 24 hours a day. Convert the daily demand of 265 m³ to seconds:",
    "Q = 265 ÷ (24 × 3 600) = 0,00307 м³/с": "Q = 265 ÷ (24 × 3,600) = 0.00307 m³/s",
    "За швидкості води 1,5 м/с діаметр труби:": "At a water speed of 1.5 m/s, the pipe diameter is:",
    "D = 2 × √(Q ÷ (π × 1,5)) ≈ 0,051 м = 51 мм": "D = 2 × √(Q ÷ (π × 1.5)) ≈ 0.051 m = 51 mm",
    "Округлюємо вгору — потрібна труба щонайменше 52 мм. Для насоса спочатку переводимо добову подачу в годинну: 265 ÷ 24 = 11,04 м³/год. За модельного енергетичного коефіцієнта 0,0908 кВт·год/м³ потрібно": "Round up to a pipe diameter of at least 52 mm. For the pump, first convert the daily flow to an hourly rate: 265 ÷ 24 = 11.04 m³/hour. With the model's energy factor of 0.0908 kWh/m³, the required power is",
    "11,04 × 0,0908 ≈ 1,003 кВт": "11.04 × 0.0908 ≈ 1.003 kW",
    "Тому беремо наступний крок регулятора — 1,1 кВт. Ці значення трохи перевищують розрахункову потребу, щоб обладнання мало достатню продуктивність.": "So choose the next slider step, 1.1 kW. These values slightly exceed the calculated demand to provide enough equipment capacity.",
    "У комп’ютерному варіанті насос працює 24 години на добу з акумулятором.": "In the computer benchmark, the pump runs 24 hours a day with a battery.",
    "Pнасоса ≈ Qнасоса × 0,0908 (кВт); 1 кВт ≈ 11 013 л/год": "Ppump ≈ Qpump × 0.0908 (kW); 1 kW ≈ 11,013 L/hour",
    "Wдень": "Wday",
    "— загальний об’єм води, потрібний саду за добу, у м³. Обчисліть його за кількістю дерев і добовою нормою на одне дерево:": "— the total water volume the garden needs each day, in m³. Calculate it from the number of trees and the daily water requirement per tree:",
    "Wдень = кількість дерев × л/дерево/добу ÷ 1 000": "Wday = number of trees × L/tree/day ÷ 1,000",
    "Для труби використовуйте Q у м³/с і швидкість v = 1,5 м/с. Щоб знайти Q, поділіть добовий об’єм Wдень на кількість годин роботи насоса за день, помножену на 3 600 секунд за годину:": "For the pipe, use Q in m³/s and a flow speed of v = 1.5 m/s. To find Q, divide the daily volume Wday by the pump's operating hours per day multiplied by 3,600 seconds per hour:",
    "Q = Wдень ÷ (години роботи насоса за день × 3 600)": "Q = Wday ÷ (pump operating hours per day × 3,600)",
    "Так добовий об’єм переводиться у витрату за секунду; з акумулятором насос може працювати 24 години, без нього — 12 годин удень. Формулу діаметра та докладне пояснення знайдете у картці:": "This converts the daily volume to a flow rate per second. With a battery, the pump can run for 24 hours; without one, it runs for 12 daytime hours. The pipe diameter formula and a detailed explanation are in the learning card:",
    "Як знайти внутрішній діаметр D труби за витратою Q і швидкістю потоку v?": "How do you find a pipe's inner diameter D from flow rate Q and flow speed v?",
    "Чотири варіанти формули діаметра труби": "Four answer choices for the pipe diameter formula",
    "Поперечний переріз чаші — півкруг радіуса h, тому його площа A = π × h² ÷ 2. Помножте площу на довжину водосховища L: V = A × L. Підставляйте h і L у метрах; об’єм отримаєте в м³.": "The reservoir cross-section is a semicircle with radius h, so its area is A = π × h² ÷ 2. Multiply the area by reservoir length L: V = A × L. Enter h and L in metres; the volume will be in m³.",
    "Витрата пов’язана з площею круглого перерізу формулою Q = A × v, де A = π × D² ÷ 4. Виразіть діаметр: D = √(4Q ÷ (π × v)) = 2 × √(Q ÷ (π × v)). Підставляйте Q у м³/с, v — у м/с: спочатку D отримаєте в метрах, потім помножте на 1 000, щоб отримати міліметри.": "Flow rate and circular cross-sectional area are related by Q = A × v, where A = π × D² ÷ 4. Rearrange for diameter: D = √(4Q ÷ (π × v)) = 2 × √(Q ÷ (π × v)). Use Q in m³/s and v in m/s: D is first calculated in metres, then multiply by 1,000 to convert it to millimetres.",
    "Спочатку насос забирає min(запас у чаші + місячний притік, межа обладнання), де межа обладнання — менше зі значень продуктивності насоса та пропускної здатності труби. Потім фактичний скид нижче греблі дорівнює min(залишок води після поливу, заданий скид). Частка потреби живих дерев, покрита поливом, визначає їхнє виживання; за нестачі води кількість дерев зменшується пропорційно, а подальша потреба рахується за тими, що вижили.": "The pump first draws the smaller of (reservoir storage + monthly inflow) and the equipment limit; the equipment limit is the lower of pump capacity and pipe capacity. The actual downstream release is then the smaller of the water remaining after irrigation and the selected release. The share of living trees' water demand met by irrigation determines their survival. If water is insufficient, the number of trees decreases proportionally, and later demand is recalculated for the survivors.",
    "Доберіть сонячні панелі й акумулятор.": "Choose solar panels and a battery.",
    "Для нічної роботи панелей має вистачати і на насос удень, і на заряджання акумулятора. У тесті потужність панелей — удвічі більша за насос:": "The panels must power the pump during the day and charge the battery for nighttime operation. In the Test, panel capacity is twice the pump rating:",
    "2 × 1,1 = 2,2 кВт": "2 × 1.1 = 2.2 kW",
    "Акумулятор має живити насос 12 годин:": "The battery must run the pump for 12 hours:",
    "1,1 кВт × 12 год = 13,2 кВт·год": "1.1 kW × 12 h = 13.2 kWh",
    "Регулятор задає ємність кроками по 0,5 кВт·год, тому тест округлює її вгору до 13,5 кВт·год.": "The slider changes capacity in 0.5 kWh steps, so the Test rounds up to 13.5 kWh.",
    "Укажіть потужність панелей і ємність акумулятора. День і ніч у моделі тривають по 12 годин; перевірте, як вибрані значення впливають на полив і результат річної симуляції.": "Enter the panel capacity and battery size. Day and night each last 12 hours in this model. See how your choices affect irrigation and the annual simulation result.",
    "Перевірте результат симуляції.": "Review the simulation results.",
    "Що очікувати від тестового прикладу.": "What to expect from the Test example.",
    "У середньому/складному тесті чаша затоплює 111 дерев — рівно стільки, скільки передбачає комп’ютерний оптимум.": "In the Medium/Hard Test, the basin floods 111 trees—the same number as the computer optimum.",
    "Тому всі 1 000 дерев залишаються заліковими й тест дає 12 балів за відповідності інших параметрів оптимуму.": "Therefore, all 1,000 trees count toward the harvest, and the Test awards 12 points when the other parameters match the optimum.",
    "Чаша затоплює 10 пальм — стільки ж, скільки оптимальна конфігурація для цього місячного балансу, тому заліковими залишаються всі 1 000 дерев і результат становить 12 із 12.": "The basin floods 10 palms—the same number as the optimum for this monthly balance—so all 1,000 trees count toward the harvest and the result is 12 out of 12.",
    "У будь-якому рівні віднімаються лише дерева, затоплені понад комп’ютерний оптимум.": "At every difficulty level, only trees flooded beyond the computer optimum are deducted.",
    "У звіті окремо перевірте втрати від нестачі води, затоплені дерева, перевищення оптимуму, перелив і залишок у чаші.": "In the report, check water-shortage losses, flooded trees, the amount above the optimum, overflow, and remaining basin storage separately.",
    "Це стільки ж, скільки затоплює комп’ютерна оптимальна конфігурація, тому ці 10 пальм не віднімаються від урожаю: заліковими залишаються всі 1 000 дерев. Віднімається лише затоплення понад комп’ютерний оптимум. У легкому варіанті сезонний запас та окремий екологічний резерв не розраховуються.": "This is the same number flooded by the computer's optimal setup, so these 10 palms are not deducted from the harvest: all 1,000 trees count. Only flooding above the computer optimum is deducted. Easy mode does not calculate seasonal storage or a separate ecological reserve.",
    "Наприкінці місяця в чаші залишається приблизно 61 м³, а у річку справді скинуто 4 000 м³.": "At month end, about 61 m³ remains in the basin, and 4,000 m³ is released into the river.",
    "У легкому варіанті сезонний запас та окремий екологічний резерв не розраховуються.": "Easy mode does not calculate seasonal storage or a separate ecological reserve.",
    "За правилом моделі чаша завдовжки 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм.": "Under the model rule, the 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms.",
    "За розрахункової подачі води всі 1 000 пальм отримують потрібний полив.": "With the calculated water supply, all 1,000 date palms receive the required irrigation.",
    "На легкому рівні тест показує найпосушливіший місяць — серпень: притік і скид становлять по 4 000 м³, чаша вміщує близько 8 011 м³, а після поливу в ній залишається близько 61 м³.": "The Easy Test shows the driest month, August: inflow and release are 4,000 m³ each, the basin holds about 8,011 m³, and about 61 m³ remains after irrigation.",
    "Витрати на обладнання на легкому рівні не знижують бал.": "Equipment costs do not reduce the Easy score.",
    "Це відповідає затопленню комп’ютерного оптимуму, тому базові 111 пальм не віднімаються від залікового врожаю. Для порівняння, за h = 9 м знадобилося б 686 м і було б затоплено 137 пальм — на 26 понад оптимум; саме це перевищення віднімається. Вища чаша коротша й затоплює менше дерев; кредитна вартість залежить від обох величин.": "This matches the computer optimum, so the baseline 111 palms are not deducted from the scoreable harvest. For comparison, at h = 9 m the basin would need to be 686 m long and would flood 137 palms—26 above the optimum; only that excess is deducted. A higher basin is shorter and floods fewer trees; credit cost depends on both dimensions.",
    "За розрахункової подачі води всі 1 000 пальм отримують потрібний полив. Однак чаша затоплює 111 дерев, тому заліковий урожай становить 1 000 − 111 = 889 дерев. У звіті окремо перевірте втрати від нестачі води, кількість дерев у зоні чаші (їх віднімуть від урожаю), перелив і залишок у чаші. На легкому рівні тест показує найпосушливіший місяць — серпень: притік і скид становлять по 4 000 м³, чаша вміщує близько 8 011 м³, а після поливу в ній залишається близько 61 м³. У зоні чаші — 10 пальм, тому заліковий урожай дорівнює 1 000 − 10 = 990 дерев, а оцінка — 12 × 990 ÷ 1 000 = 11,88 бала (на екрані 11,9). Це пояснює, чому тест не показує рівно 12 балів: затоплені чашею дерева віднімаються від урожаю, хоча залишаються живими в помісячному підрахунку. Витрати на обладнання на легкому рівні не знижують бал.": "With the calculated water supply, all 1,000 date palms receive the required irrigation. The basin floods 111 trees in the Medium Test, so the scoreable harvest is 1,000 − 111 = 889 trees. In the report, check water-shortage losses, trees in the basin area (deducted from the harvest), overflow, and remaining storage. The Easy Test uses the driest month, August: inflow and release are 4,000 m³ each, the basin holds about 8,011 m³, and about 61 m³ remains after irrigation. The basin floods 10 palms, so the scoreable harvest is 1,000 − 10 = 990 trees and the score is 12 × 990 ÷ 1,000 = 11.88 points (shown as 11.9). This is why the Test does not show exactly 12 points: trees flooded by the basin are deducted from the harvest even though they remain alive in the monthly count. Equipment costs do not reduce the Easy score.",
    "Перегляньте щомісячний звіт, залишок води, кількість живих дерев та підсумкові бали. Запропоновану систему кредитів та оцінювання наведено наприкінці цього довідника.": "Review the monthly report, remaining water, living tree count, and final score. The proposed credit and scoring system appears at the end of this guide.",
    "Контрольний приклад:": "Worked example:",
    "Контрольний приклад для середнього тесту:": "Check example for the Medium Test:",
    "10 га фінікових пальм із кроком 10 м — 1 000 дерев; крапельний полив — 265 м³/добу, 7 950 м³/місяць і 95 400 м³/рік. Розрахунок сезонної місткості: близько 87 166 м³; циліндрична чаша завдовжки 555 м і заввишки 10 м вміщує близько 87 179 м³. Орієнтир обладнання: насос 1,1 кВт, труба 52 мм, панелі 2,2 кВт, акумулятор 13,5 кВт·год. Це приклад для пояснення математики; значення в полях тесту можуть округлюватися до кроку відповідного регулятора.": "10 ha of date palms spaced 10 m apart — 1,000 trees; drip irrigation — 265 m³/day, 7,950 m³/month, and 95,400 m³/year. Calculated seasonal capacity: about 87,166 m³; a cylindrical basin 555 m long and 10 m high holds about 87,179 m³. Equipment reference: 1.1 kW pump, 52 mm pipe, 2.2 kW panels, and 13.5 kWh battery. This example explains the math; values in the Test fields may be rounded to the step size of each slider.",
    "Запропонована система кредитів та оцінювання": "Proposed credit and scoring system",
    "Стаття": "Item",
    "Умовна вартість": "Estimated cost",
    "Бали": "Points",
    "Довжина греблі": "Dam length",
    "100 кредитів за 100 м": "100 credits per 100 m",
    "Висота греблі": "Dam height",
    "100 кредитів за 1 м": "100 credits per 1 m",
    "враховується в економічному вирахуванні": "included in the economic deduction",
    "Достатня місткість греблі": "Adequate dam capacity",
    "Порівняння з об’ємом комп’ютерного орієнтира": "Compared with the computer benchmark volume",
    "Збереження дерев від затоплення": "Trees preserved from flooding",
    "Повний бал, якщо затоплено не більше, ніж у комп’ютерному орієнтирі": "Full point if no more trees are flooded than in the computer benchmark",
    "Насос": "Pump",
    "100 кредитів за 1 кВт": "100 credits per 1 kW",
    "до 0,75 за достатню подачу": "up to 0.75 for sufficient flow",
    "Магістральна труба, 100 м": "Main pipe, 100 m",
    "5 кредитів за 1 мм діаметра": "5 credits per 1 mm of diameter",
    "до 0,75 за достатній діаметр": "up to 0.75 for sufficient diameter",
    "Сонячні панелі": "Solar panels",
    "до 0,75 за достатню потужність": "up to 0.75 for sufficient capacity",
    "Акумулятор": "Battery",
    "10 кредитів за 1 кВт·год": "10 credits per 1 kWh",
    "кредитів (5 кредитів/мм).": "credits (5 credits/mm).",
    "кредитів · 1 кредит/м.": "credits · 1 credit/m.",
    "кредитів · 10 кредитів/кВт·год.": "credits · 10 credits/kWh.",
    "кредитів · 100 кредитів/кВт.": "credits · 100 credits/kW.",
    "кредитів · 100 кредитів/м.": "credits · 100 credits/m.",
    "кредитів · 100 кредитів/м. Висота понад 10 м не збільшує місткість чаші, не затоплює додаткових дерев і не має окремого штрафу, але збільшує витрати й може знизити оцінку.": "credits · 100 credits/m. A height above 10 m does not increase reservoir capacity, flood additional trees, or add a separate penalty; it only increases costs and may lower the score.",
    "до 0,75 за достатню ємність": "up to 0.75 for sufficient capacity",
    "Саджанці": "Seedlings",
    "1 кредит за дерево": "1 credit per tree",
    "включено до собівартості": "included in the unit cost",
    "Кількість вирощених дерев": "Number of trees grown",
    "6 × вирощені дерева ÷ комп’ютерний орієнтир; перевитрата кредитів не впливає на цей бал": "6 × trees grown ÷ computer benchmark; excess credits do not affect this score",
    "до 6": "up to 6",
    "Скид у річку": "River release",
    "Бали за збільшення скиду до безпечного максимуму": "Points for increasing release up to the safe maximum",
    "до 1": "up to 1",
    "Штраф за скид": "Release penalty",
    "Якщо постійний скид відрізняється від безпечного максимуму більш ніж на 1 000 м³/міс., знімається 1 бал": "A 1-point deduction applies if constant release differs from the safe maximum by more than 1,000 m³/month",
    "Базова сума": "Base score",
    "Урожай — 6, обладнання — 5, додатковий скид — 1": "Harvest — 6, equipment — 5, additional release — 1",
    "до 12": "up to 12",
    "Перевитрата кредитів": "Excess credits",
    "Кредити понад комп’ютерний орієнтир віднімаються після нарахування балів": "Credits above the computer benchmark are deducted after points are awarded",
    "штраф": "penalty",
    "Спочатку нараховуються бали за фактично вирощені дерева та достатню потужність обладнання. Потім перевитрата кредитів переводиться в еквівалент дерев і окремим штрафом віднімається від базової суми; вона не зменшує 6 балів за повний урожай. Фактична кількість живих дерев при цьому не змінюється. Гребля отримує до 1 бала за достатню місткість і до 1 бала за збереження дерев. За насос, трубу, панелі й акумулятор нараховується по 0,75 бала. Максимальний безпечний скид і залишок на початок січня розраховуються за повторюваним річним балансом. Якщо постійний скид відрізняється від безпечного максимуму більш ніж на 1 000 м³/міс., знімається 1 бал. Перелив наведено в щомісячному водному балансі для довідки; за нього не знімаються бали незалежно від об’єму.": "Points are first awarded for trees actually grown and adequate equipment capacity. Excess credits are then converted into an equivalent number of trees and deducted separately from the base score; this does not reduce the 6 points for a full harvest or change the actual number of surviving trees. The dam can earn up to 1 point for adequate capacity and up to 1 point for preserving trees. The pump, pipe, solar panels, and battery can each earn 0.75 points. The maximum safe release and January starting storage use a repeating annual water balance. A 1-point deduction applies if constant release differs from the safe maximum by more than 1,000 m³/month. Overflow is shown in the monthly water balance for reference and never reduces the score.",
    "Порівняння з комп’ютерним орієнтиром": "Compared with the computer benchmark",
    "Кредити проєкту": "Project credits",
    "Бали за категоріями": "Points by category",
    "Стаття витрат": "Cost item",
    "Проєкт учня": "Student project",
    "Комп’ютерний орієнтир": "Computer benchmark",
    "Різниця": "Difference",
    "Собівартість одного вирощеного дерева": "Unit cost per tree grown",
    "кредиту/дерево": "credits/tree",
    "Категорія": "Category",
    "Економічний штраф": "Economic penalty",
    "Скид": "Release",
    "Усього відрахувань": "Total deductions",
    "Підсумкова оцінка": "Final score",
    "Параметр": "Parameter",
    "Місяць": "Month",
    "Притік": "Inflow",
    "річки, м³": "river, m³",
    "Скид": "Release",
    "у річку, м³": "to river, m³",
    "Подача обладнання": "Equipment supply",
    "/ факт, м³": "/ actual, m³",
    "Залишок": "Storage",
    "у чаші, м³": "in reservoir, m³",
    "Дерева:": "Trees:",
    "початок → кінець": "start → end",
    "Втрати дерев, шт.": "Tree losses",
    "Брак": "Insufficient",
    "поливу": "irrigation",
    "Понад місткість": "Above garden",
    "саду": "capacity",
    "У заплаві": "In river floodplain",
    "Втрати через нестачу доступної води, потужності насоса чи енергії або пропускної здатності труби": "Losses caused by insufficient available water, pump or solar power, or pipe capacity",
    "Дерева, посаджені понад розрахункову місткість ділянки за вибраного кроку садіння": "Trees planted above the garden's calculated capacity for the selected spacing",
    "Довідкова кількість дерев заплави, яким бракувало води за нульового скиду; це не дерева саду під чашею греблі": "Reference count of floodplain trees short of water when river release is zero; these are not the orchard trees under the dam basin",
    "Посадка дерев на ": "Trees planted on ",
    "Максимальна місячна подача насоса": "Maximum monthly pump supply",
    "Місячна пропускна здатність труби": "Monthly pipe capacity",
    "Довжина водосховища": "Reservoir length",
    "Дерев у зоні затоплення греблею": "Trees in the dam's flooded area",
    "Об’єм чаші": "Reservoir volume",
    "Запас на початок січня з грудня минулого року": "Storage carried into January from the previous December",
    "чаша менша за розрахунковий залишок": "reservoir is smaller than the calculated carryover",
    "грудневий залишок орієнтира": "benchmark December carryover",
    "Залишок після грудня цього року": "Storage remaining after this December",
    "стійкого перенесення немає": "no stable carryover is possible",
    "перенесення на січень": "carried into January",
    "Робота насоса": "Pump operating time",
    "Робота насоса (день / ніч)": "Pump operation (day / night)",
    "Внутрішній діаметр труби": "Pipe inner diameter",
    "мінімум ": "minimum ",
    "Потужність насоса / подача": "Pump power / flow",
    "Дерев наприкінці року": "Trees at year end",
    "Симуляцію використано · підготуйте нове випадкове завдання": "This simulation has been used · prepare a new random task",
    "Дані готові · очікує запуску · 12 місяців": "Data ready · waiting to start · 12 months",
    "Очікує запуску": "Waiting to start",
    "Підготуйте нове випадкове завдання перед наступною симуляцією.": "Prepare a new random task before the next simulation.",
    "Спочатку натисніть «Підготовка симуляції»": "First select “Prepare simulation”",
    "Не знайдено підготовлений комп’ютерний розрахунок. Натисніть «Підготовка симуляції» ще раз.": "No prepared computer calculation was found. Select “Prepare simulation” again.",
    "Введіть цілу кількість дерев": "Enter a whole number of trees",
    "Рік завершено · залишилося ": "Year complete · ",
    " завершено · залишилося ": " complete · ",
    " дерев": " trees remaining",
    "Посаджено ": "Trees planted: ",
    " · наприкінці року залишилося ": " · remaining at year end: ",
    " · наприкінці ": " · remaining at end of ",
    " · притік ": " · inflow ",
    " дерев · притік ": " trees · inflow ",
    " · стійкого орієнтира без переливу не знайдено": " · no stable no-overflow benchmark was found",
    "Підготуйте дані": "Prepare the data",
    "Комп’ютерні дані тесту готові. ": "Computer test data ready. ",
    "Дані готові: ": "Data ready: ",
    " га · ": " ha · ",
    " · опади ×": " · rainfall ×",
    ". Залишок за грудень оптимального розрахунку, перенесений на 1 січня: ": ". Optimized December carryover, transferred to January 1: ",
    " м³.": " m³.",
    " Можна змінити параметри й натиснути «Запустити симуляцію».": " You can change the parameters and select “Run simulation”.",
    "Параметри завдання буде випадково підготовлено після натискання кнопки.": "Task parameters will be generated at random when you select the button.",
    "Поточні витрати: ": "Current cost: ",
    " кредитів · гребля ": " credits · dam ",
    " · труба й енергія ": " · pipe and energy ",
    " · саджанці ": " · seedlings ",
    "Насос: ": "Pump: ",
    " год/добу за доступної енергії": " h/day with available energy",
    "мало води": "low water",
    "насос/енергія": "pump/energy",
    "труба": "pipe",
    "суха річка": "dry river",
    "У чаші не вистачило води": "Not enough water in the reservoir",
    "Обмеження насоса або енергії": "Pump or energy limitation",
    "Труба обмежила подачу": "Pipe limited the water supply",
    "Під час спорудження греблі загинуло ": "During dam construction, ",
    " пойменних дерев": " floodplain trees died",
    "Через нульовий фактичний скид загинуло ": "With zero actual release, ",
    " дерев заплави": " river floodplain trees died",
    " · на початок ": " · starting with ",
    " дерев · 12 місяців": " trees · 12 months",
    " · посаджено ": " · planted: ",
    "Тест підготовлено · комп’ютерні параметри завантажено · очікує запуску": "Test ready · computer parameters loaded · waiting to start",
    "Не вдалося підготувати комп’ютерні параметри тесту.": "Could not prepare the computer test parameters.",
    "Січ": "Jan",
    "Лют": "Feb",
    "Бер": "Mar",
    "Кві": "Apr",
    "Тра": "May",
    "Чер": "Jun",
    "Лип": "Jul",
    "Сер": "Aug",
    "Вер": "Sep",
    "Жов": "Oct",
    "Лис": "Nov",
    "Гру": "Dec",
    "1 міс. · січ": "Month 1 · Jan",
    "Комп’ютерні дані тесту готові.": "Computer test data ready.",
    "Залишок після грудня попереднього року за оптимальним комп’ютерним розрахунком": "Storage carried over from the previous December in the optimized computer calculation",
    "Притік річки та кількість дерев за місяцями": "Monthly river inflow and tree count",
    "Перебіг симуляції": "Simulation progress",
    "Відкрити довідник і методику розрахунку": "Open the guide and calculation method",
    "Підготувати симуляцію з комп’ютерними параметрами тесту": "Prepare a simulation with the computer test parameters",
    "Підготувати комп’ютерні дані тесту; симуляція запускається окремою кнопкою": "Prepare computer test data; start the simulation with the separate button",
    "Висота": "Height",
    "Площа": "Area",
    "кредитів": "credits",
    "га": "ha",
    "дерев": "trees",
    "м": "m",
    "мм": "mm",
    "л/добу": "L/day",
    "кВт": "kW",
    "кВт·год": "kWh",
    "м³/міс.": "m³/month",
    "Множник у поточному завданні: ×": "Multiplier for this task: ×",
    "Оберіть": "Select",
    "Ти порушив екосистему. Ґрета йде за тобою.": "You broke the ecosystem. Greta is coming for you!"
  };
  const reverse = Object.fromEntries(Object.entries(strings).map(([uk, en]) => [en, uk]));
  const dynamicPatterns = [
    {
      uk: /^Водний баланс за один місяць · (Січ|Лют|Бер|Кві|Тра|Чер|Лип|Сер|Вер|Жов|Лис|Гру)$/,
      en: /^One-month water balance · (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/,
      toEn: (m) => `One-month water balance · ${translateValue(m[1], "en")}`,
      toUk: (m) => `Водний баланс за один місяць · ${translateValue(m[1], "uk")}`
    },
    {
      uk: /^(Січ|Лют|Бер|Кві|Тра|Чер|Лип|Сер|Вер|Жов|Лис|Гру) завершено · залишилося ([\d\s\u00a0,]+) дерев$/,
      en: /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) complete · ([\d, ]+) trees remaining$/,
      toEn: (m) => `${translateValue(m[1], "en")} complete · ${numberToEnglish(m[2])} trees remaining`,
      toUk: (m) => `${translateValue(m[1], "uk")} завершено · залишилося ${numberToUkrainian(m[2])} дерев`
    },
    {
      uk: /^Посаджено ([\d\s\u00a0,]+) · наприкінці місяця залишилося ([\d\s\u00a0,]+) дерев · притік ([\d\s\u00a0,]+) м³$/,
      en: /^Trees planted: ([\d, ]+) · remaining at month end: ([\d, ]+) trees · inflow ([\d, ]+) m³$/,
      toEn: (m) => `Trees planted: ${numberToEnglish(m[1])} · remaining at month end: ${numberToEnglish(m[2])} trees · inflow ${numberToEnglish(m[3])} m³`,
      toUk: (m) => `Посаджено ${numberToUkrainian(m[1])} · наприкінці місяця залишилося ${numberToUkrainian(m[2])} дерев · притік ${numberToUkrainian(m[3])} м³`
    },
    {
      uk: /^Посаджено ([\d\s\u00a0,]+) · наприкінці (Січ|Лют|Бер|Кві|Тра|Чер|Лип|Сер|Вер|Жов|Лис|Гру) залишилося ([\d\s\u00a0,]+) дерев · притік ([\d\s\u00a0,]+) м³$/,
      en: /^Trees planted: ([\d, ]+) · remaining at end of (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec): ([\d, ]+) trees · inflow ([\d, ]+) m³$/,
      toEn: (m) => `Trees planted: ${numberToEnglish(m[1])} · remaining at end of ${translateValue(m[2], "en")}: ${numberToEnglish(m[3])} trees · inflow ${numberToEnglish(m[4])} m³`,
      toUk: (m) => `Посаджено ${numberToUkrainian(m[1])} · наприкінці ${translateValue(m[2], "uk")} залишилося ${numberToUkrainian(m[3])} дерев · притік ${numberToUkrainian(m[4])} м³`
    },
    {
      uk: /^(Дані готові: |Комп’ютерні дані тесту готові\. )([^·]+) · притік ([\d\s\u00a0,]+) м³ за один місяць · (\d+) га · (.+?)( · початкова чаша повна\.)?\.?$/,
      en: /^(Data ready: |Computer test data ready\. )(\w+) · inflow ([\d, ]+) m³ for one month · (\d+) ha · (.+?)( · the basin starts full\.)?\.?$/,
      toEn: (m) => `${m[1].startsWith("Комп’ютерні") ? "Computer test data ready. " : "Data ready: "}${translateValue(m[2].trim(), "en")} · inflow ${numberToEnglish(m[3])} m³ for one month · ${m[4]} ha · ${translateValue(m[5], "en")}${m[6] ? " · the basin starts full." : ""}${m[1].startsWith("Комп’ютерні") ? "." : ""}`,
      toUk: (m) => `${m[1].startsWith("Computer") ? "Комп’ютерні дані тесту готові. " : "Дані готові: "}${translateValue(m[2].trim(), "uk")} · притік ${numberToUkrainian(m[3])} м³ за один місяць · ${m[4]} га · ${translateValue(m[5], "uk")}${m[6] ? " · початкова чаша повна." : ""}${m[1].startsWith("Computer") ? "." : ""}`
    },
    {
      uk: /^(Дані готові: |Комп’ютерні дані тесту готові\. )однаковий притік ([\d\s\u00a0,]+) м³\/міс\. упродовж 12 місяців · (\d+) га · (.+?)( · початкова чаша повна\.)?$/,
      en: /^(Data ready: |Computer test data ready\. )same inflow ([\d, ]+) m³\/month for all 12 months · (\d+) ha · (.+?)( · the basin starts full\.)?$/,
      toEn: (m) => `${m[1].startsWith("Комп’ютерні") ? "Computer test data ready. " : "Data ready: "}same inflow ${numberToEnglish(m[2])} m³/month for all 12 months · ${m[3]} ha · ${translateValue(m[4], "en")}${m[5] ? " · the basin starts full." : ""}`,
      toUk: (m) => `${m[1].startsWith("Computer") ? "Комп’ютерні дані тесту готові. " : "Дані готові: "}однаковий притік ${numberToUkrainian(m[2])} м³/міс. упродовж 12 місяців · ${m[3]} га · ${translateValue(m[4], "uk")}${m[5] ? " · початкова чаша повна." : ""}`
    },
    {
      uk: /^Посаджено ([\d\s\u00a0,]+) · наприкінці року залишилося ([\d\s\u00a0,]+) дерев · однаковий притік ([\d\s\u00a0,]+) м³\/міс\.$/,
      en: /^Trees planted: ([\d, ]+) · remaining at year end: ([\d, ]+) trees · same inflow ([\d, ]+) m³\/month$/,
      toEn: (m) => `Trees planted: ${numberToEnglish(m[1])} · remaining at year end: ${numberToEnglish(m[2])} trees · same inflow ${numberToEnglish(m[3])} m³/month`,
      toUk: (m) => `Посаджено ${numberToUkrainian(m[1])} · наприкінці року залишилося ${numberToUkrainian(m[2])} дерев · однаковий притік ${numberToUkrainian(m[3])} м³/міс.`
    },
    {
      uk: /^Притік: (.*)$/,
      en: /^Inflow: (.*)$/,
      toEn: (m) => `Inflow: ${m[1]}`,
      toUk: (m) => `Притік: ${m[1]}`
    },
    {
      uk: /^Чаша на 1 січ\.: (.*)$/,
      en: /^Reservoir on Jan 1: (.*)$/,
      toEn: (m) => `Reservoir on Jan 1: ${m[1]}`,
      toUk: (m) => `Чаша на 1 січ.: ${m[1]}`
    },
    {
      uk: /^(Дані готові: |Комп’ютерні дані тесту готові\. )(\d+) га · (.+) · опади ×([\d,.]+)\. Залишок за грудень оптимального розрахунку, перенесений на 1 січня: ([\d\s\u00a0,]+) м³\.( Можна змінити параметри й натиснути «Запустити симуляцію»\.)?$/,
      en: /^(Data ready: |Computer test data ready\. )(\d+) ha · (.+) · rainfall ×([\d.]+)\. Optimized December carryover, transferred to January 1: ([\d, ]+) m³\.( You can change the parameters and select “Run simulation”\.)?$/,
      toEn: (m) => `${m[1].startsWith("Комп’ютер") ? "Computer test data ready. " : "Data ready: "}${m[2]} ha · ${translateValue(m[3], "en")} · rainfall ×${m[4].replace(",", ".")}. Optimized December carryover, transferred to January 1: ${numberToEnglish(m[5])} m³.${m[6] ? " You can change the parameters and select “Run simulation”." : ""}`,
      toUk: (m) => `${m[1].startsWith("Computer") ? "Комп’ютерні дані тесту готові. " : "Дані готові: "}${m[2]} га · ${translateValue(m[3], "uk")} · опади ×${m[4].replace(".", ",")}. Залишок за грудень оптимального розрахунку, перенесений на 1 січня: ${numberToUkrainian(m[5])} м³.${m[6] ? " Можна змінити параметри й натиснути «Запустити симуляцію»." : ""}`
    },
    {
      uk: /^Поточні витрати: ([\d\s\u00a0,]+) кредитів · гребля ([\d\s\u00a0,]+) · труба й енергія ([\d\s\u00a0,]+) · саджанці ([\d\s\u00a0,]+) кредитів\.$/,
      en: /^Current cost: ([\d, ]+) credits · dam ([\d, ]+) · pipe and energy ([\d, ]+) · seedlings ([\d, ]+) credits\.$/,
      toEn: (m) => `Current cost: ${numberToEnglish(m[1])} credits · dam ${numberToEnglish(m[2])} · pipe and energy ${numberToEnglish(m[3])} · seedlings ${numberToEnglish(m[4])} credits.`,
      toUk: (m) => `Поточні витрати: ${numberToUkrainian(m[1])} кредитів · гребля ${numberToUkrainian(m[2])} · труба й енергія ${numberToUkrainian(m[3])} · саджанці ${numberToUkrainian(m[4])} кредитів.`
    },
    {
      uk: /^Насос: ([\d,.]+) год\/добу за доступної енергії$/,
      en: /^Pump: ([\d.]+) h\/day with available energy$/,
      toEn: (m) => `Pump: ${m[1].replace(",", ".")} h/day with available energy`,
      toUk: (m) => `Насос: ${m[1].replace(".", ",")} год/добу за доступної енергії`
    },
    {
      uk: /^Насос: день ([\d,.]+)\/12 год на сонячній енергії · ніч ([\d,.]+)\/12 год на акумуляторі$/,
      en: /^Pump: day ([\d.]+)\/12 h on solar · night ([\d.]+)\/12 h on battery$/,
      toEn: (m) => "Pump: day " + m[1].replace(",", ".") + "/12 h on solar · night " + m[2].replace(",", ".") + "/12 h on battery",
      toUk: (m) => "Насос: день " + m[1].replace(".", ",") + "/12 год на сонячній енергії · ніч " + m[2].replace(".", ",") + "/12 год на акумуляторі"
    },
    {
      uk: /^([\d,.]+) \/ ([\d,.]+) год\/добу$/,
      en: /^([\d.]+) \/ ([\d.]+) h\/day$/,
      toEn: (m) => m[1].replace(",", ".") + " / " + m[2].replace(",", ".") + " h/day",
      toUk: (m) => m[1].replace(".", ",") + " / " + m[2].replace(".", ",") + " год/добу"
    },
    {
      uk: /^Посаджено ([\d\s\u00a0,]+) · наприкінці року залишилося ([\d\s\u00a0,]+) дерев( · стійкого орієнтира без переливу не знайдено)?$/,
      en: /^Trees planted: ([\d, ]+) · remaining at year end: ([\d, ]+) trees( · no stable no-overflow benchmark was found)?$/,
      toEn: (m) => `Trees planted: ${numberToEnglish(m[1])} · remaining at year end: ${numberToEnglish(m[2])} trees${m[3] ? " · no stable no-overflow benchmark was found" : ""}`,
      toUk: (m) => `Посаджено ${numberToUkrainian(m[1])} · наприкінці року залишилося ${numberToUkrainian(m[2])} дерев${m[3] ? " · стійкого орієнтира без переливу не знайдено" : ""}`
    },
    {
      uk: /^Рік завершено · залишилося ([\d\s\u00a0,]+) дерев$/,
      en: /^Year complete · ([\d, ]+) trees remaining$/,
      toEn: (m) => `Year complete · ${numberToEnglish(m[1])} trees remaining`,
      toUk: (m) => `Рік завершено · залишилося ${numberToUkrainian(m[1])} дерев`
    },
    {
      uk: /^(.+) · на початок ([\d\s\u00a0,]+) дерев$/,
      en: /^(.+) · starting with ([\d, ]+) trees$/,
      toEn: (m) => `${translateValue(m[1], "en")} · starting with ${numberToEnglish(m[2])} trees`,
      toUk: (m) => `${translateValue(m[1], "uk")} · на початок ${numberToUkrainian(m[2])} дерев`
    },
    {
      uk: /^(.+) · посаджено ([\d\s\u00a0,]+) · на початок ([\d\s\u00a0,]+)$/,
      en: /^(.+) · planted: ([\d, ]+) · starting with ([\d, ]+)$/,
      toEn: (m) => `${translateValue(m[1], "en")} · planted: ${numberToEnglish(m[2])} · starting with ${numberToEnglish(m[3])}`,
      toUk: (m) => `${translateValue(m[1], "uk")} · посаджено ${numberToUkrainian(m[2])} · на початок ${numberToUkrainian(m[3])}`
    },
    {
      uk: /^Знайдено закладів: (\d+) із (\d+)$/,
      en: /^Institutions found: (\d+) of (\d+)$/,
      toEn: (m) => `Institutions found: ${m[1]} of ${m[2]}`,
      toUk: (m) => `Знайдено закладів: ${m[1]} із ${m[2]}`
    },
    {
      uk: /^Дані готові · на початок року ([\d\s\u00a0]+) дерев · 12 місяців$/,
      en: /^Data ready · ([\d, ]+) trees at start of year · 12 months$/,
      toEn: (m) => `Data ready · ${numberToEnglish(m[1])} trees at start of year · 12 months`,
      toUk: (m) => `Дані готові · на початок року ${numberToUkrainian(m[1])} дерев · 12 місяців`
    }
  ];

  function numberToEnglish(value) {
    const normalized = String(value).replace(/[\s\u00a0]/g, "").replace(/,(?=\d{3}(?:$|\.))/g, "").replace(",", ".");
    const number = Number(normalized);
    return Number.isFinite(number) ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(number) : String(value);
  }

  function numberToUkrainian(value) {
    const number = Number(String(value).replace(/[\s\u00a0,]/g, ""));
    return Number.isFinite(number) ? new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 2 }).format(number) : String(value);
  }

  function translateValue(value, language) {
    const source = String(value ?? "");
    const trimmed = source.trim();
    if (!trimmed) return source;
    let translated = language === "en" ? strings[trimmed] : reverse[trimmed];
    if (!translated) {
      for (const rule of dynamicPatterns) {
        const match = trimmed.match(language === "en" ? rule.uk : rule.en);
        if (match) {
          translated = language === "en" ? rule.toEn(match) : rule.toUk(match);
          break;
        }
      }
    }
    if (!translated && language === "en") {
      const candidate = trimmed
        .replace(/^Правильно\. /, "Correct. ")
        .replace(/^Правильна відповідь: /, "Correct answer: ")
        .replace(/^перелив ([\d\s\u00a0,]+) м³$/, (_, n) => `overflow ${numberToEnglish(n)} m³`)
        .replace(/^Притік: /, "Inflow: ")
        .replace(/^Чаша на 1 січ\.: /, "Reservoir on Jan 1: ")
        .replace(/^Посаджено дерев на$/, "Trees planted on")
        .replace(/^(\d+) міс\. · січ$/, "Month $1 · Jan")
        .replace(/^(\d+) міс\.$/, "Month $1")
        .replace(/· Перевірено /, "· Checked ")
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) га$/, (_, n) => `${numberToEnglish(n)} ha`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) кВт·год$/, (_, n) => `${numberToEnglish(n)} kWh`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) кВт$/, (_, n) => `${numberToEnglish(n)} kW`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) м³\/міс\.$/, (_, n) => `${numberToEnglish(n)} m³/month`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) л\/добу$/, (_, n) => `${numberToEnglish(n)} L/day`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) м³$/, (_, n) => `${numberToEnglish(n)} m³`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) мм$/, (_, n) => `${numberToEnglish(n)} mm`)
        .replace(/^([\d\s\u00a0]+(?:[,.]\d+)?) м$/, (_, n) => `${numberToEnglish(n)} m`)
        .replace(/^×\s*([\d\s\u00a0]+),([\d])$/, (_, n, d) => `× ${numberToEnglish(n)}.${d}`)
        .replace(/(\d),(\d)(?=\s*(?:kW|kWh|L\/day|m³|mm|m\b))/, "$1.$2");
      const partialCandidate = candidate
        .replace(/м³/g, "m³")
        .replace(/ м\/с/g, " m/s")
        .replace(/ пойменних дерев/g, " floodplain trees")
        .replace(/ дерев заплави/g, " river floodplain trees");
      if (partialCandidate !== trimmed) translated = partialCandidate;
    }
    if (!translated && language === "uk") {
      const candidate = trimmed
        .replace(/^Correct\. /, "Правильно. ")
        .replace(/^Correct answer: /, "Правильна відповідь: ")
        .replace(/^overflow ([\d, ]+) m³$/, (_, n) => `перелив ${numberToUkrainian(n)} м³`)
        .replace(/^Inflow: /, "Притік: ")
        .replace(/^Reservoir on Jan 1: /, "Чаша на 1 січ.: ")
        .replace(/^([\d, ]+(?:\.\d+)?) ha$/, (_, n) => `${numberToUkrainian(n)} га`)
        .replace(/^([\d, ]+(?:\.\d+)?) kWh$/, (_, n) => `${numberToUkrainian(n)} кВт·год`)
        .replace(/^([\d, ]+(?:\.\d+)?) kW$/, (_, n) => `${numberToUkrainian(n)} кВт`)
        .replace(/^([\d, ]+(?:\.\d+)?) m³\/month$/, (_, n) => `${numberToUkrainian(n)} м³/міс.`)
        .replace(/^([\d, ]+(?:\.\d+)?) L\/day$/, (_, n) => `${numberToUkrainian(n)} л/добу`)
        .replace(/^([\d, ]+(?:\.\d+)?) m³$/, (_, n) => `${numberToUkrainian(n)} м³`)
        .replace(/^([\d, ]+(?:\.\d+)?) mm$/, (_, n) => `${numberToUkrainian(n)} мм`)
        .replace(/^([\d, ]+(?:\.\d+)?) m$/, (_, n) => `${numberToUkrainian(n)} м`)
        .replace(/^×\s*(\d)\.(\d)$/, "× $1,$2")
        .replace(/Checked/g, "Перевірено")
        .replace(/m³/g, "м³")
        .replace(/ m\/s/g, " м/с")
        .replace(/ floodplain trees/g, " пойменних дерев")
        .replace(/ river floodplain trees/g, " дерев заплави");
      if (candidate !== trimmed) translated = candidate;
    }
    let partial = translated || trimmed;
    const pairs = Object.entries(strings)
      .filter(([sourceText]) => sourceText.length >= 18)
      .map(([uk, en]) => language === "en" ? [uk, en] : [en, uk])
      .sort((a, b) => b[0].length - a[0].length);
    pairs.forEach(([sourceText, targetText]) => {
      if (partial.includes(sourceText)) partial = partial.split(sourceText).join(targetText);
    });
    if (partial !== (translated || trimmed)) translated = partial;
    if (!translated) return source;
    const start = source.indexOf(trimmed);
    return source.slice(0, start) + translated + source.slice(start + trimmed.length);
  }

  const attributes = ["aria-label", "title", "alt", "placeholder", "data-answer-label", "data-explanation"];

  function localizeNode(node, language) {
    if (node.nodeType === Node.TEXT_NODE) {
      const next = translateValue(node.nodeValue, language);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    for (const name of attributes) {
      if (!node.hasAttribute(name)) continue;
      const current = node.getAttribute(name);
      const next = translateValue(current, language);
      if (next !== current) node.setAttribute(name, next);
    }
    if (node.matches("option")) {
      const next = translateValue(node.textContent, language);
      if (next !== node.textContent) node.textContent = next;
    }
  }

  function localizeTree(node, language) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      localizeNode(node, language);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) localizeNode(walker.currentNode, language);
    localizeNode(node, language);
    node.querySelectorAll("*").forEach((element) => localizeNode(element, language));
  }

  let language = "uk";
  try {
    language = localStorage.getItem(storageKey) === "en" ? "en" : "uk";
  } catch {}

  const root = document.getElementById("oasis-simulation");
  if (!root) return;
  function setLanguage(nextLanguage) {
    language = nextLanguage === "en" ? "en" : "uk";
    window.OCEANUA_OASIS_LANGUAGE = language;
    document.documentElement.lang = language;
    document.title = language === "en" ? "STEM · Oasis Ecosystem" : "STEM · Екосистема Оазис";
    root.dataset.language = language;
    window.OCEANUA_OASIS_REFRESH_LABELS?.();
    localizeTree(root, language);
  }

  if ("MutationObserver" in window) {
    new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "characterData") localizeNode(record.target, language);
        else if (record.type === "attributes") localizeNode(record.target, language);
        else record.addedNodes.forEach((node) => localizeTree(node, language));
      });
    }).observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attributes });
  }
  window.addEventListener("message", (event) => {
    if (event.origin === window.location.origin && event.data?.type === "oceanua-language") setLanguage(event.data.language);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey) setLanguage(event.newValue);
  });
  setLanguage(language);
})();
