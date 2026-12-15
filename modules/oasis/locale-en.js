(() => {
  const storageKey = "oceanua-language";
  const strings = {
    "Введіть власний розрахунок посадки за площею саду та відстанню між деревами. Полив розраховується для введеної кількості. Дерева понад місткість ділянки не виживуть.": "Enter the tree count you calculated from the orchard area and the spacing between trees. Irrigation is calculated for that count. Trees planted above the plot capacity will not survive.",
    "(м² — це одиниця площі, а не об’єму).": "(m² measures area, whereas m³ measures volume).",
    "Тобто в нашому тесті залишаємо в басейні дамби щонайменше обсяг найменшого місячного притоку — 4 000 м³. Це спрощене припущення, а не універсальна гідрологічна норма. Комп’ютерний орієнтир враховує резерв під час добору басейну дамби. Симулятор не обмежує водозабір у проєкті учня: можна помилитися, а фактичний залишок води буде видно у звіті.": "In this Test, keep at least 4,000 m³ in the reservoir, equal to the lowest monthly inflow. This is a simplifying assumption for the exercise. The computer benchmark includes this reserve when sizing the reservoir. The simulation allows the student's design to withdraw more water, and the report shows what remains.",
    "У комп’ютерному розрахунку залишок із кінця грудня переноситься на наступне 1 січня.": "In the computer calculation, the water remaining at the end of December carries over to the following January 1.",
    "Доступні форми залежать від рівня: легкий — циліндричний басейн дамби; середній — циліндрична або конусоподібна; складний — усі три форми. Крок довжини в симуляторі — 1 м. Позначення: h — глибина води в басейні дамби, яку модель прирівнює до висоти греблі; h* = min(h, 10 м) — ефективна глибина (після 10 м місткість вже не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": "Available shapes depend on the level. Easy uses a cylindrical reservoir, Medium offers cylindrical or conical shapes, and Hard offers all three shapes. The length changes in 1 m steps. The model treats the dam height h as the water depth. The effective depth h* = min(h, 10 m) caps the capacity at 10 m. L is the length of the flooded river channel from the waterfall to the dam.",
    "— його довжина, а": "is its length, and",
    "— глибина води в поперечному півкруглому перерізі, яка в моделі дорівнює висоті дамби.": "is the depth of water in the semicircular cross-section, which equals the dam height in the model.",
    "h — висота греблі, яку в цій моделі вважаємо глибиною басейну дамби; h* — ефективна глибина, що використовується в об’ємі (понад 10 м вона не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": "The model uses the dam height h as the reservoir depth, caps the effective depth h* at 10 m for volume calculations, and uses L for the length of the flooded channel from the waterfall to the dam.",
    "Переріз — півколо радіуса h*, витягнуте вздовж русла на довжину L.": "The cross-section is a semicircle with radius h*, extended along the channel for a length L.",
    "Вістря — біля водоспаду; діаметр основи — 2h*, довжина конуса вздовж русла — L.": "The tip is at the waterfall. The base diameter is 2h*, and the cone extends a length L along the channel.",
    "Модель — половина еліпсоїда. Півосі: L ÷ 2 уздовж русла та h* у двох поперечних напрямках.": "The model uses half an ellipsoid with a semi-axis of L ÷ 2 along the channel and a semi-axis of h* in each transverse direction.",
    "Перегляньте водний баланс, залишок води, кількість живих дерев та підсумкові бали. Склад балів залежить від обраного рівня складності.": "Review the water balance, remaining storage, surviving trees, and final score. The scoring categories depend on the difficulty level.",
    "Рівень складності": "Difficulty level",
    "Гребля загалом": "Total dam cost",
    "Труба на 100 м": "Pipe per 100 m",
    "Усього": "Total",
    "Місткість греблі": "Dam storage capacity",
    "Магістральна труба": "Main pipe",
    "Скид води понад мінімум": "River release above the minimum",
    "Подача нижча за місячну потребу": "Supply falls short of monthly demand",
    "річного притоку недостатньо для вибраного скиду та повного поливу": "annual inflow cannot cover the selected release and full irrigation",
    "місткості басейну дамби недостатньо для сезонного перенесення води": "the reservoir is too small to carry water across seasons",
    "У річці нижче греблі не було води через відсутній скид": "There was no water in the river below the dam because there was no release",
    "Перевірено": "Checked",
    "Округліть розрахункову потужність насоса вгору з кроком 0,1 кВт. Якщо різниця з точним розрахунком становить до 0,1 кВт включно, симулятор автоматично скорочує час, щоб округлення не призвело до зайвого відбору води. За більшої різниці насос працює за повним графіком у межах доступної енергії. Вода, подана понад потребу саду, зменшує запас басейну й відображається у звіті.": "Round the calculated pump power up in 0.1 kW steps. If the difference from the exact calculation is at most 0.1 kW, the simulator automatically shortens the schedule so that rounding does not cause excess water withdrawal. For larger differences, it uses the full schedule within the available energy. Water supplied beyond the orchard’s demand reduces reservoir storage and is shown in the report.",
    "Якщо округлення потужності збільшує подачу, симулятор скорочує час роботи за різниці до 0,1 кВт включно.": "If rounding power increases the flow, the simulator shortens runtime for a difference of up to and including 0.1 kW.",
    "Симулятор округлює потужність насоса до кроку 0,1 кВт і за потреби автоматично скорочує час його роботи, щоб вкластися в об’єм, відведений на полив.": "The simulator rounds pump power to a 0.1 kW step and shortens its schedule as needed to stay within the volume allocated to irrigation.",
    "З акумулятором насос може працювати до 24 годин на добу.": "With a battery, the pump can run for up to 24 hours per day.",
    "Графік насоса": "Pump schedule",
    "Повний графік у межах доступної енергії": "Full schedule within the available energy",
    "Час скорочено через округлення": "Runtime reduced to compensate for rounding",
    "Час за розрахунковим графіком": "Planned runtime",
    "Вода понад потребу саду": "Water supplied beyond orchard demand",
    "Вода понад потребу саду за рік": "Water supplied beyond orchard demand over the year",
    "Надлишок": "Excess",
    "У легкому варіанті басейн розраховано на один місяць. У середньому кілька посушливих місяців можуть іти поспіль. Коли річка дає менше води, ніж іде на полив і постійний скид, різницю покривають водою, накопиченою у вологі місяці.": "Easy mode sizes the basin for one month. In Medium mode, several dry months can come in a row. When river inflow falls short of irrigation and the constant release, water stored during wet months covers the difference.",
    "У тесті щомісяця потрібно 11 950 м³. Із них 7 950 м³ іде на полив, а 4 000 м³ — на скид. Від цієї суми відніміть притік, щоб дізнатися, скільки води треба взяти із запасу.": "The Test needs 11,950 m³ each month, with 7,950 m³ for irrigation and 4,000 m³ for the release. Subtract the inflow from that total to find how much water must come from storage.",
    "Липень — 11 950 − 5 000 = 6 950 м³": "July — 11,950 − 5,000 = 6,950 m³",
    "Серпень — 11 950 − 4 000 = 7 950 м³": "August — 11,950 − 4,000 = 7,950 m³",
    "Вересень — 11 950 − 6 000 = 5 950 м³": "September — 11,950 − 6,000 = 5,950 m³",
    "За три місяці із запасу піде 20 850 м³. Після вересня в басейні ще має залишитися 4 000 м³ екологічного резерву. Тому до початку липня потрібно накопичити 24 850 м³ води.": "Over the three months, the basin supplies 20,850 m³ from storage. Another 4,000 m³ must remain as the ecological reserve after September. The basin therefore needs to store 24,850 m³ by the start of July.",
    "Потрібна місткість = 20 850 + 4 000 = 24 850 м³": "Required capacity = 20,850 + 4,000 = 24,850 m³",
    "Якби на початку липня в басейні було 15 950 м³, як у легкому тесті, наприкінці серпня залишилося б лише 1 050 м³. Це вже менше за екологічний резерв, а попереду ще вересень.": "If the basin held 15,950 m³ at the start of July, as in the Easy Test, only 1,050 m³ would remain at the end of August. That is already below the ecological reserve, with September still to come.",
    "Це розрахунок для дробового скиду. У тесті цілий скид 16 216 м³/міс. дає близько 27 851 м³ і на початку, і наприкінці року. Найменший залишок — близько 4 017 м³ у листопаді.": "This calculation uses a fractional release. In the Test, a whole-number release of 16,216 m³/month gives about 27,851 m³ at both the start and end of the year. The lowest storage is about 4,017 m³ in November.",
    "Орієнтир для скиду — найменший місячний притік року. Поле приймає цілі м³/міс. Стрілки ←/→ змінюють скид на 1 м³/міс. Допустиме відхилення від орієнтира — до 1 000 м³/міс. Той самий скид діє всі 12 місяців.": "Use the lowest monthly inflow of the year as the release target. Enter whole m³/month. The ←/→ keys change the release by 1 m³/month. The allowed difference from the target is up to 1,000 m³/month. The same release applies to all 12 months.",
    "У тесті за множника опадів ×1,0 найменший притік у серпні — 4 000 м³. Установіть 4 000 м³/міс.": "In the Test with a ×1.0 rainfall multiplier, August has the lowest inflow at 4,000 m³. Set the release to 4,000 m³/month.",
    "Знайдіть найменший притік серед 12 місяців у календарі й установіть це значення в полі «Постійний скид у річку». Цей скид застосовується протягом усього року.": "Find the lowest inflow among all 12 months on the calendar and enter that value in “Constant river release”. Use this release throughout the year.",
    "Доберіть сезонний запас води.": "Size the seasonal water reserve.",
    "У вологі місяці надлишок води переливається через дамбу. Грудневий залишок переходить на 1 січня.": "In wet months, excess water spills over the dam. December’s remaining water carries over to January 1.",
    "У середньому тесті циліндричний басейн дамби заввишки 7 м і завдовжки 323 м має місткість близько 24 861 м³. Басейн затоплює 64 дерева. Це базова кількість для порівняння з комп’ютерним орієнтиром.": "In the Medium Test, the cylindrical basin is 7 m high and 323 m long and holds about 24,861 m³. It floods 64 trees, the baseline for comparison with the computer reference.",
    "У середньому тесті за розрахункової подачі води виживають усі 1 000 пальм. Базові 64 затоплені дерева відповідають комп’ютерному орієнтиру. Від залікової кількості віднімаються лише дерева, затоплені понад цей орієнтир.": "In the Medium Test, all 1,000 palms survive with the designed water supply. The 64 flooded trees match the computer reference. Only trees flooded beyond this number are deducted from the count used for scoring.",
    "Середній тест починається із циліндричним басейном завдовжки 323 м і заввишки 7 м та зі скидом 4 000 м³/міс. Насос — 1,1 кВт, труба — 52 мм, панелі — 2,2 кВт, акумулятор — 13,5 кВт·год.": "The Medium Test starts with a cylindrical basin 323 m long and 7 m high and a release of 4,000 m³/month. The pump is 1.1 kW, the pipe is 52 mm, the panels are 2.2 kW, and the battery is 13.5 kWh.",
    "Орієнтир — найменший місячний притік року": "The target is the lowest monthly inflow of the year",
    "Якщо постійний скид відрізняється від найменшого місячного притоку більш ніж на 1 000 м³/міс., знімається 1 бал": "Deduct 1 point if the constant release differs from the lowest monthly inflow by more than 1,000 m³/month",
    "Залишок у басейні нижчий за екологічний резерв": "Reservoir storage is below the ecological reserve",
    "Скид за мінімальним притоком": "Release at the minimum monthly inflow",
    "стійкого орієнтира не знайдено": "no sustainable reference found",
    "Об’єм обчислюється з висоти й довжини та округлюється до цілих м³.": "The volume is calculated from the height and length and rounded to whole m³.",
    "Довжина басейну — відстань від водоспаду до греблі. Виставте висоту, потім доберіть довжину за показником об’єму. Зміна довжини зберігає вибрану висоту.": "Basin length is the distance from the waterfall to the dam. Set the height, then use the displayed volume to adjust the length. Changing the length keeps the selected height.",
    "Висоту греблі можна задати до 20 м. У розрахунку глибина басейну обмежена 10 м, тому за тієї самої довжини висота понад 10 м не збільшує об’єм.": "The dam height can be set up to 20 m. The model caps the basin depth at 10 m, so a taller dam holds the same volume at a fixed length.",
    "За тієї самої довжини висота понад 10 м не збільшує об’єм басейну.": "At the same length, raising the dam above 10 m leaves the basin volume unchanged.",
    "Розрахуйте потрібний об’єм басейну дамби.": "Calculate the required dam reservoir volume.",
    "Перепад за позначками на карті становить 110 м − 100 м = 10 м. Греблю можна підняти до 20 м, але для місткості враховуються перші 10 м. Якщо розрахований об’єм дробовий, підберіть найближчий достатній об’єм у цілих м³. У тесті висота 10 м і довжина 101,54 м дають 15 950 м³.": "The elevation labels show a difference of 110 m − 100 m = 10 m. The dam can be raised to 20 m, while capacity uses the first 10 m. If your target is fractional, use the nearest whole volume that covers it. In the test, a height of 10 m and a length of 101.54 m give 15,950 m³.",
    "За об’ємом басейну симулятор автоматично розрахує потужність насоса та внутрішній діаметр труби. Потужність сонячних панелей і ємність акумулятора розрахуйте й задайте самостійно.": "The simulator automatically calculates pump power and the pipe’s inner diameter from the basin volume. Calculate and enter the solar panel power and battery capacity yourself.",
    "Встановіть висоту греблі": "Set the dam height to",
    "10 м. Потім": "10 m. Then",
    "доберіть довжину від водоспаду до греблі": "adjust the length from the waterfall to the dam",
    ", щоб значення в рамці": ", so the value in",
    "досягло розрахованого об’єму.": "reaches the volume you calculated.",
    "Значення можна виставляти мишею. Для точного налаштування виберіть повзунок мишею або клавішею Tab і натискайте стрілки ←/→ або ↑/↓.": "You can use the mouse to set values. To fine-tune a setting, select its slider with the mouse or Tab, then press ←/→ or ↑/↓.",
    "На легкому рівні Shift зі стрілкою змінює висоту й довжину більшим кроком.": "In Easy mode, holding Shift while pressing an arrow key adjusts the height or length in larger steps.",
    "Потужність панелей вимірюється у кВт. Для денної та нічної роботи насоса оберіть панелі з удвічі більшою потужністю, ніж у насоса. Удень панелі живлять насос і заряджають акумулятор.": "Panel power is measured in kW. For daytime and nighttime pump operation, choose panels with twice the pump's power. During the day, the panels power the pump and charge the battery.",
    "Ємність акумулятора вимірюється у кВт·год. Уночі насос працює від акумулятора до 12 годин. Для роботи протягом усієї ночі помножте потужність насоса (кВт) на 12 годин. Якщо ємність акумулятора або заряд від панелей недостатні, насос працюватиме менше.": "Battery capacity is measured in kWh. At night, the battery powers the pump for up to 12 hours. For a full night, multiply pump power (kW) by 12 hours. If battery capacity or charge from the panels is insufficient, the pump runs for fewer hours.",
    "спочатку": "first",
    "виберіть рівень складності": "choose a difficulty level",
    ", потім натисніть": ", then select",
    ", щоб створити завдання. Розрахуйте всі параметри та внесіть значення у відповідні поля на екрані. Після цього натисніть": ", to create a task. Calculate the parameters and enter them in the matching fields on the screen. Then select",
    "натисніть": "select",
    ", а потім": ", then",
    ". Кнопка": ". The",
    "щоразу завантажує той самий набір параметрів.": "button always loads the same set of parameters.",
    "«Підготовка симуляції»": "“Prepare simulation”",
    "«Запустити симуляцію»": "“Run simulation”",
    "«Тест»": "“Test”",
    "уже вказано 1 000. Натисніть на цю назву, щоб перейти до поля й змінити число. Якщо посадити більше за розрахункову місткість, надлишкові дерева загинуть через загущення посадки, навіть якщо води достатньо. У звіті ці втрати зазначено окремо як «Втрати через загущення».": "already contains 1,000. Select this label to jump to the field and change the number. If you plant more than the calculated capacity, the excess trees will die from overcrowding even if there is enough water. The report lists these separately under “Losses from overcrowding”.",
    "«Об’єм басейну дамби, м³»": "“Dam reservoir volume, m³”",
    "У тесті симулятор підбирає насос 1,1 кВт і трубу 52 мм.": "In the test, the simulator selects a 1.1 kW pump and a 52 mm pipe.",
    "Потужність сонячних панелей — 2,2 кВт": "Solar panel power — 2.2 kW",
    "Ємність акумулятора — 13,5 кВт·год": "Battery capacity — 13.5 kWh",
    "Постійний скид у річку — 4 000 м³/міс.": "Constant river release — 4,000 m³/month",
    "Розрахуйте живлення насоса.": "Size the pump's power supply.",
    "У моделі день і ніч тривають по 12 годин. Удень панелі живлять насос і заряджають акумулятор. Уночі акумулятор живить насос, поки панелі не виробляють енергії.": "In the model, day and night each last 12 hours. During the day, the panels power the pump and charge the battery. At night, the battery powers the pump while the panels generate no electricity.",
    "Потужність панелей (кВт) = 2 × потужність насоса (кВт)": "Panel power (kW) = 2 × pump power (kW)",
    "Ємність акумулятора (кВт·год) = потужність насоса (кВт) × 12 год": "Battery capacity (kWh) = pump power (kW) × 12 h",
    "Налаштуйте скид у річку.": "Set the river release.",
    "У полі «Постійний скид у річку» встановіть об’єм, що дорівнює притоку за розрахунковий місяць. Такий скид підтримує течію нижче греблі та зберігає дерева в заплаві.": "Set “Constant river release” to the same volume as the inflow for the simulated month. This keeps water flowing below the dam and protects the trees in the floodplain.",
    "До об’єму поливу за місяць додайте два місячні притоки. Один об’єм піде на скид у річку, другий має залишитися в басейні як екологічний резерв.": "Add twice the monthly inflow to the irrigation volume. One inflow volume is released into the river and the other stays in the reservoir as an ecological reserve.",
    "Об’єм басейну = полив за місяць + місячний притік (скид) + місячний притік (резерв)": "Reservoir volume = monthly irrigation + monthly inflow (release) + monthly inflow (reserve)",
    "7 950 м³ + 4 000 м³ + 4 000 м³ = 15 950 м³": "7,950 m³ + 4,000 m³ + 4,000 m³ = 15,950 m³",
    "Доберіть висоту й довжину греблі.": "Choose the dam height and length.",
    "Встановіть висоту 10 м.": "Set the height to 10 m.",
    "За того самого об’єму нижча гребля потребує довшого басейну й затоплює більше дерев у заплаві. Дерева, затоплені понад комп’ютерний оптимум, віднімаються із залікової кількості та зменшують оцінку.": "For the same volume, a lower dam needs a longer basin and floods more floodplain trees. Trees flooded beyond the computer benchmark are subtracted from the count used for scoring, reducing the score.",
    "Помножте площу в гектарах на 10 000, щоб отримати квадратні метри. Поділіть на площу для одного дерева й округліть униз. Для свого завдання використайте площу саду та крок садіння під панорамою.": "Multiply the area in hectares by 10,000 to get square metres. Divide by the area per tree and round down. For your task, use the orchard area and planting distance shown below the panorama.",
    "Приклад на тестових даних": "Worked example",
    "Схема перетворення об’єму води з літрів у кубічні метри": "Diagram showing how to convert water volume from litres to cubic metres",
    "1 000 л": "1,000 L",
    "Один кубічний метр вміщує 1 000 літрів. Щоб перевести літри в кубічні метри, поділіть об’єм у літрах на 1 000.": "One cubic metre holds 1,000 litres. To convert litres to cubic metres, divide the volume in litres by 1,000.",
    "1 000 дерев × 265 л/дерево/добу = 265 000 л/добу": "1,000 trees × 265 L/tree/day = 265,000 L/day",
    "265 000 л/добу × 30 діб = 7 950 000 л": "265,000 L/day × 30 days = 7,950,000 L",
    "7 950 000 л ÷ 1 000 л/м³ = 7 950 м³": "7,950,000 L ÷ 1,000 L/m³ = 7,950 m³",
    "Поперечний переріз — півколо; вода показана в нижній частині": "Semicircular cross-section with water in the lower half",
    "Ти порушив екосистему.": "You broke the ecosystem.",
    "Ґрета йде за тобою.": "Greta is coming for you!",
    "Сад всихає від правого краю до насоса. Частка сухих дерев на панорамі відповідає втратам від посухи. Після першого місяця без фактичного скиду русло нижче греблі й дерева на берегах залишаються сухими до кінця симуляції. Якщо залишок у басейні нижчий за екологічний резерв, видно порожній басейн із загиблою рибою. Резерв дорівнює найменшому місячному притоку.": "The orchard dries from its right edge toward the pump. The share of dry trees in the scene reflects drought losses. After the first month with zero actual release, the riverbed below the dam and the trees on its banks stay dry through the end of the simulation. If storage falls below the ecological reserve, the scene shows an empty basin with dead fish. The reserve equals the lowest monthly inflow.",
    "Залишок у басейні менший за місячний притік": "Reservoir storage is below the month's inflow.",
    "немає скиду": "no release",
    "Нульовий скид. Перелив показано окремо у водному балансі.": "No river release. Overflow is shown separately in the water balance.",
    "Потужність насоса дорівнює годинній подачі (м³/год), помноженій на 0,0908 кВт·год/м³. Подачу визначають за об’ємом для поливу й часом роботи насоса. Мінімум — 0,1 Вт.": "Pump power is hourly throughput (m³/hour) multiplied by 0.0908 kWh/m³. Throughput depends on the irrigation volume and operating time. The minimum is 0.1 W.",
    "Внутрішній діаметр визначається за витратою Q і швидкістю води v = 1,5 м/с: D = √(4Q ÷ (πv)). Витрату Q отримуємо з об’єму для поливу й часу роботи насоса.": "The inner diameter uses flow Q and water velocity v = 1.5 m/s: D = √(4Q ÷ (πv)). Divide the irrigation volume by the pump's operating time to obtain Q.",
    "Фактичний полив:": "Water applied:",
    "Залишилося дерев": "Trees remaining",
    "Модель": "Model",
    "Помісячний звіт": "Monthly report",
    "Подача обладнання / факт, м³": "Equipment capacity / actual supply, m³",
    "Втрати від браку поливу": "Losses from insufficient irrigation",
    "Втрати через загущення": "Losses from overcrowding",
    "Скид, м³": "Release, m³",
    "Притік, м³": "Inflow, m³",
    "Залишок, м³": "Storage, m³",
    "Перелив, м³": "Overflow, m³",
    "Мінімальна потужність насоса на легкому рівні — 0,1 Вт. Якщо басейн замалий, полив і далі обмежують доступна вода та діаметр труби.": "In Easy mode, the minimum pump power is 0.1 W. If the reservoir is too small, available water and pipe diameter still limit irrigation.",
    "Вт": "W",
    "0,1 Вт": "0.1 W",
    "Полив розраховується для введеної кількості. Дерева понад місткість ділянки не виживуть.": "Irrigation is calculated for the entered tree count. Trees planted above the plot capacity will not survive.",
    "Розрахуйте кількість дерев.": "Calculate the number of trees.",
    "Помножте площу в гектарах на 10 000 і поділіть на квадрат кроку садіння в метрах. Округліть униз і введіть кількість дерев. У тесті 10 га з кроком 10 м дають 1 000 пальм.": "Multiply the area in hectares by 10,000 and divide by the square of the planting distance in metres. Round down and enter the tree count. In the test, 10 ha with 10 m spacing gives 1,000 palms.",
    "Розрахуйте полив за місяць.": "Calculate one month of irrigation.",
    "Помножте кількість дерев на добову норму в літрах і на 30 днів. Поділіть результат на 1 000, щоб отримати кубічні метри.": "Multiply the number of trees by the daily allowance in litres and by 30 days. Divide by 1,000 to get cubic metres.",
    "1 000 × 265 × 30 = 7 950 000 л → 7 950 м³": "1,000 × 265 × 30 = 7,950,000 L → 7,950 m³",
    "Введіть об’єм басейну дамби.": "Enter the dam reservoir volume.",
    "Легкий варіант. Розрахунок охоплює один місяць. Місткість басейну дамби дорівнює потребі в поливі плюс два місячні притоки: один на скид у річку, другий на екологічний резерв. Форма басейну дамби — циліндрична.": "Easy mode. The calculation covers one month. The dam reservoir capacity equals irrigation demand plus twice the monthly inflow: one volume for downstream release and one for the ecological reserve. The reservoir is cylindrical.",
    "Об’єм басейну дамби, м³": "Dam reservoir volume, m³",
    "Автоматично": "Automatic",
    "Автоматично за об’ємом води для поливу та розрахунковим часом роботи насоса.": "Calculated from the irrigation volume and the planned pump operating time.",
    "Введіть об’єм басейну дамби": "Enter the dam reservoir volume",
    "Початковий запас до притоку": "Starting storage before inflow",
    "Фактичний скид у річку": "Actual river release",
    "Екологічний резерв за умовою": "Target ecological reserve",
    "Під час підготовки значення дорівнює місячному притоку. Його можна змінити. Вода на скид відводиться після резервування води для екосистеми басейну дамби.": "Preparation sets this to the monthly inflow. You can change it. Water is released after setting aside the reserve for the reservoir ecosystem.",
    "STEM · Екосистема Оазис": "STEM · Oasis Ecosystem",
    "Фоновий звук": "Ambient sound",
    "Вимкнути фоновий звук": "Mute ambient sound",
    "Увімкнути фоновий звук": "Enable ambient sound",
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
    "Довжина басейну дамби": "Basin length",
    "Місткість басейну дамби": "Basin capacity",
    "Запас у повній басейну дамби на початок": "Full-basin storage at the start",
    "Усього води на початок балансу": "Total water at the start of the balance",
    "Фактична подача на полив": "Actual irrigation supply",
    "Перелив": "Overflow",
    "Залишок у басейні дамби": "Water remaining in the basin",
    "Затоплено басейном дамби": "Trees flooded by the dam basin",
    "Затоплено понад комп’ютерний оптимум": "Trees flooded beyond the computer optimum",
    "Дерева наприкінці розрахунку": "Trees at the end of the calculation",
    "Заліковий урожай після врахування надлишкового затоплення": "Scoreable harvest after excess flooding",
    "Що оцінюється": "Scoring category",
    "Підсумок місяця": "Month summary",
    "Підсумок року": "Year summary",
    "Середній варіант. Водний баланс обчислюється послідовно для всіх 12 місяців із перенесенням залишку води. Для цього рівня доступні циліндричний і конусоподібний басейни дамби.": "Medium mode. The water balance is calculated in sequence for all 12 months, carrying remaining water forward. Cylindrical and cone-shaped basins are available at this level.",
    "Складний варіант. Повторюється повний водний баланс за 12 місяців; затоплені басейном дамби дерева показуються окремо, але від залікового врожаю віднімається лише їх кількість понад комп’ютерний оптимум. Також оцінюються місткість, обладнання та скид у річку. Додатково підсумовуються кредити за греблю, насос, трубу, панелі, акумулятор і саджанці; перевитрата проти комп’ютерного орієнтира зменшує бал. Форма басейну дамби випадково обирається з трьох: циліндрична, конусоподібна або еліпсоїдна.": "Hard mode. The full water balance is calculated for all 12 months. Flooded trees are listed separately, but only the number above the computer optimum is deducted from the scoreable harvest. Basin capacity, equipment, and river release are also scored. Credits for the dam, pump, pipe, solar panels, battery, and seedlings are totaled; spending above the computer benchmark lowers the score. Basin shape is randomly selected from all three: cylindrical, cone-shaped, or ellipsoid-shaped.",
    "Середній варіант. Водний баланс обчислюється послідовно для всіх 12 місяців із перенесенням залишку води. Дерева в зоні басейну дамби не зникають у помісячному підрахунку; наприкінці вони показуються окремо, а від залікового врожаю віднімається лише затоплення понад комп’ютерний оптимум. Оцінюються також місткість, обладнання та скид у річку. Грошові витрати й економічний штраф не рахуються. Форма басейну дамби випадково обирається між циліндричною та конусоподібною.": "Medium mode. The water balance is calculated for all 12 months, carrying remaining water forward. Trees in the basin do not disappear from the monthly count; at the end they are listed separately, and only flooding above the computer optimum is deducted from the scoreable harvest. Basin capacity, equipment, and river release are also scored. Monetary costs and economic penalties are not counted. The basin shape is randomly selected between cylindrical and cone-shaped.",
    "У кінці затоплені басейном дамби дерева буде показано окремо й віднято від залікового врожаю.": "At the end, trees flooded by the basin are listed separately and deducted from the scoreable harvest.",
    "Оцінка врожаю враховує дерева після помісячного розрахунку за мінусом затоплених басейном дамби. Перевитрати кредитів віднімаються окремо наприкінці.": "The harvest score uses the trees remaining after the monthly simulation, minus those flooded by the basin. Credit overspending is deducted separately at the end.",
    "Оцінка враховує річний водний баланс без грошових витрат і економічного штрафу.": "The score considers the annual water balance without monetary costs or an economic penalty.",
    "Оцінка враховує втрати від нестачі води й лише дерева, затоплені понад комп’ютерний оптимум.": "The score counts water-shortage losses and only trees flooded beyond the computer optimum.",
    "Оцінка враховує водний баланс і економічний штраф за перевитрату кредитів.": "The score considers the water balance and an economic penalty for spending above the credit benchmark.",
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
    "Запас у повній басейну дамби на початок": "Starting storage in the full basin",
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
    "Затоплено басейном дамби (не зменшує помісячний підрахунок)": "Flooded by the dam basin (not subtracted from monthly counts)",
    "Дерева після поливу за місяць": "Trees after monthly irrigation",
    "Заліковий урожай після віднімання затоплених дерев": "Scoreable harvest after subtracting flooded trees",
    "Залікова частка дерев після поливу й віднімання затоплених": "Scoreable share of trees after irrigation and subtracting flooded trees",
    "Затоплено басейном дамби (рахуються окремо в підсумку)": "Flooded by the dam basin (counted separately in the summary)",
    "Заплава:": "Floodplain:",
    "бракувало скиду": "insufficient river release",
    "Підсумок дерев": "Tree summary",
    "Показник": "Measure",
    "Кількість": "Count",
    "Дерева у помісячній симуляції": "Trees in the monthly simulation",
    "Затоплено басейном дамби (рахуються окремо)": "Flooded by the dam basin (counted separately)",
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
    "Параметри греблі та скиду": "Dam and release settings",
    "Обладнання для поливу": "Irrigation equipment",
    "Довжина від водоспаду до греблі": "Distance from waterfall to dam",
    "Це довжина затопленої ділянки русла від водоспаду до греблі. Її вплив на об’єм залежить від вибраної форми басейну дамби.": "This is the length of the flooded river channel from the waterfall to the dam. Its effect on volume depends on the selected basin shape.",
    "Довжина водосховища вздовж русла": "Reservoir length along the river channel",
    "Вартість довжини:": "Length cost:",
    "Висота греблі": "Dam height",
    "Підказка про висоту греблі": "Help about dam height",
    "Для розрахунку місткості використовується висота h* = min(h, 10 м). Вона задає радіус перерізу циліндричного басейну дамби, радіус основи конуса та дві поперечні півосі еліпсоїдного басейну дамби.": "Capacity uses the effective height h* = min(h, 10 m). It defines the cylinder basin’s cross-section radius, the cone base radius, and the two transverse semi-axes of the ellipsoid basin.",
    "Понад 10 м місткість не зростає.": "Capacity stays the same above 10 m.",
    "Висота понад 10 м не збільшує місткість басейну дамби, не затоплює додаткових дерев і не має окремого штрафу, але збільшує витрати й може знизити оцінку.": "A height above 10 m does not increase reservoir capacity, flood additional trees, or add a separate penalty. It increases costs and may lower the score.",
    "Форма басейну дамби": "Basin shape",
    "Підказка про форму басейну дамби": "Help about basin shape",
    "Довжина L — відстань руслом від водоспаду до греблі. Висота h — висота греблі, яку в цій моделі вважаємо глибиною басейну дамби.": "Length L is the distance along the river channel from the waterfall to the dam. Height h is the dam height, treated as the basin depth in this model.",
    "Форма басейну дамби": "Reservoir basin shape",
    "Циліндрична": "Cylindrical",
    "Конусоподібна": "Cone-shaped",
    "Еліпсоїдна": "Ellipsoid-shaped",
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
    "Режим залежить від ємності акумулятора": "Operating mode depends on battery capacity",
    "День і ніч тривають по 12 годин. З акумулятором насос може працювати вночі; фактична тривалість залежить від доступної енергії панелей і ємності акумулятора.": "Day and night each last 12 hours. With a battery, the pump can also run at night; actual operating time depends on available solar energy and battery capacity.",
    "Потужність насоса": "Pump power",
    "Підказка про потужність насоса": "Help about pump power",
    "Без акумулятора насос працює умовні 12 годин удень; з акумулятором може працювати також уночі. Максимум 4,8 кВт — удвічі більше за розрахункову потребу саду площею 10 га з найбільшим водоспоживанням.": "Without a battery, the pump operates for 12 hours during the day; with a battery, it can also run at night. The 4.8 kW maximum is twice the calculated need of a 10 ha garden with the highest water demand.",
    "Потужність насоса в кіловатах": "Pump power in kilowatts",
    "Потужність сонячних панелей": "Solar panel capacity",
    "Підказка про сонячні панелі": "Help about solar panels",
    "Потужність сонячних панелей у кіловатах": "Solar panel capacity in kilowatts",
    "Ємність акумулятора": "Battery capacity",
    "Підказка про акумулятор": "Help about the battery",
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
    ". Поле учня дозволяє вводити скид від 0 м³/місяць; відхилення від безпечного розрахункового значення впливає на оцінку. У балансі враховуйте потребу саду в поливі. Продуктивність насоса й труби лише обмежує подачу води. Перевірте також запас на початок року та місткість басейну.": ". The student field allows a release from 0 m³/month; deviations from the safe calculated value affect the score. Use the orchard's irrigation demand in the water balance. The pump and pipe capacity only limit delivery. Check the initial storage and basin capacity as well.",
    "R = 4 000 м³/місяць": "R = 4,000 m³/month",
    "Окремо підсумовувати притоки за рік не потрібно.": "There is no need to add up the inflows for the year.",
    "Тобто обсяг, що надходить у розрахунковий місяць, задаємо і як постійний скид. Окремо підсумовувати притоки за рік не потрібно.": "In other words, the amount entering during the calculation month is also used as the constant release. There is no need to add up inflows for the year.",
    "Доступні форми залежать від рівня: легкий — циліндричний басейн дамби; середній — циліндрична або конусоподібна; складний — усі три форми. Крок довжини в симуляторі — 1 м. Позначення: h — висота греблі, яку модель вважає глибиною басейну дамби; h* = min(h, 10 м) — ефективна глибина (після 10 м місткість вже не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": "Available shapes depend on difficulty: Easy — cylindrical basin; Medium — cylindrical or cone-shaped; Hard — all three shapes. Basin length changes in 1 m steps. Symbols: h is the dam height, treated as basin depth; h* = min(h, 10 m) is the effective depth (capacity does not grow above 10 m); L is the length of flooded channel from the waterfall to the dam.",
    "Горизонтальна циліндричний басейн дамби: довжина L уздовж русла, висота води h у півкруглому перерізі": "Horizontal cylindrical basin: length L along the channel and water height h in the semicircular cross-section",
    "Циліндричний басейн дамби лежить уздовж русла:": "The cylindrical basin lies along the channel:",
    " — його довжина, а ": " is its length, and ",
    " — глибина води в поперечному півкруглому перерізі.": " is the water depth in the semicircular cross-section.",
    "Легкий рівень:": "Easy level:",
    "Циліндричний басейн дамби лежить уздовж русла: вода займає нижню півкруглу частину, L — довжина, h — глибина води, що дорівнює висоті греблі": "The cylindrical basin lies along the channel. Water fills the lower semicircular section; L is its length and h is the water depth, equal to the dam height.",
    "Циліндричний басейн дамби лежить уздовж русла:": "The cylindrical basin lies along the channel:",
    " — її довжина, а ": " is its length, and ",
    " — глибина води в поперечному півкруглому перерізі, яка в моделі дорівнює висоті дамби.": " is the water depth in the semicircular cross-section, equal to the dam height in the model.",
    " використовується лише циліндричний басейн дамби. Її об’єм:": " only a cylindrical basin is used. Its volume is:",
    "На кожен метр довжини припадає площа півкруга π × h*² ÷ 2. Помножте її на L, щоб отримати об’єм у м³.": "Each metre of length holds the area of a semicircle, π × h*² ÷ 2. Multiply it by L to get the volume in m³.",
    " У тесті легкого рівня h = 10 м і L = 4 м:": " In the Easy Test, h = 10 m and L = 4 m:",
    "V = 50π × 4 ≈ 628 м³": "V = 50π × 4 ≈ 628 m³",
    "Це повна стартова басейн дамби для демонстрації; вона затоплює 0 пальм. Довжину 4 м не розраховано для сезонного запасу: сезонний розрахунок у легкому варіанті пропущено.": "This is a full starter basin for demonstration; it floods 0 date palms. The 4 m length was not calculated for seasonal storage: the seasonal calculation is omitted in Easy mode.",
    "Для кожної висоти визначте за позначками на карті довжину затопленого русла, потрібну для сезонного запасу води. У кожній картці виберіть правильну формулу об’єму відповідної форми. Для еліпсоїдного басейну дамби модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями h*.": "For each height, use the map markers to find the flooded channel length needed for seasonal storage. Choose the correct volume formula in each shape card. The ellipsoid-shaped basin is modelled as half an ellipsoid, with semi-axis L ÷ 2 along the channel and two transverse semi-axes of h*.",
    "На складному рівні в тесті вибрано циліндричний басейн дамби. За h = 10 м маємо h* = 10 м; на кожен метр довжини припадає": "The Hard Test uses a cylindrical basin. At h = 10 m, h* = 10 m; each metre of length holds",
    "π × 10² ÷ 2 = 50π ≈ 157,08 м³": "π × 10² ÷ 2 = 50π ≈ 157.08 m³",
    "За h = 10 м на кожен метр довжини припадає ": "At h = 10 m, each metre of length holds ",
    ". У тесті на початку місяця басейн дамби повна, а за місяць саду потрібно 7 950 м³. У місячному балансі притік 4 000 м³ і скид 4 000 м³ взаємно компенсуються, тож їхній чистий внесок у запас дорівнює нулю. Оскільки весь притік скидається в річку, він не дає води для поливу; полив забезпечує запас, накопичений у повній басейну дамби до початку місяця. Отже, початкова місткість має покривати потребу в поливі: ": ". In the Test, the basin starts the month full and the orchard needs 7,950 m³ for irrigation. In the monthly balance, the 4,000 m³ inflow and 4,000 m³ release cancel each other, so their net contribution to storage is zero. Since all inflow is released to the river, it does not provide irrigation water; irrigation comes from the storage accumulated in the full basin before the month begins. The starting capacity must therefore cover the irrigation demand: ",
    "Мінімальна довжина циліндричного басейну дамби: ": "Minimum length of the cylindrical basin: ",
    "Місткість повної басейну дамби: ": "Capacity of the full basin: ",
    "Перевірка балансу: ": "Water balance check: ",
    "8 011 + 4 000 − 7 950 − 4 000 ≈ 61 м³": "8,011 + 4,000 − 7,950 − 4,000 ≈ 61 m³",
    "Потрібна довжина:": "Required length:",
    "Округлюємо вгору — 555 м. Місткість:": "Round up to 555 m. Capacity:",
    "За правилом моделі басейн дамби завдовжки 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм. Вони залишаються живими, але віднімаються від залікового врожаю.": "Under the model rule, a 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms. They remain alive but are deducted from the scoreable harvest.",
    "Для порівняння, за h = 9 м знадобилося б 686 м і було б затоплено 137 пальм. Вищий басейн дамби коротший і затоплює менше дерев; кредитна вартість залежить від обох величин.": "For comparison, at h = 9 m the basin would need to be 686 m long and would flood 137 palms. A higher basin is shorter and floods fewer trees; its credit cost depends on both dimensions.",
    "Лише на складному рівні кредитна вартість впливає на оцінку. Формула:": "Credit costs affect the score only in Hard mode. The formula is:",
    "Для тестового варіанта h = 10 м:": "For the test setup at h = 10 m:",
    " кредитів; за h = 9 м:": " credits; at h = 9 m:",
    " кредитів. Тож вищий варіант у цьому прикладі коротший, затоплює менше дерев і навіть має меншу сумарну вартість. Якщо жоден басейн дамби не вміщує Cпотр, режим без переливу неможливий у межах ігрової довжини.": " credits. So in this example, the higher option is shorter, floods fewer trees, and even costs less overall. If no basin can hold Cneed, a no-overflow setup is impossible within the playable length.",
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
    "уже вказано 1 000. Натисніть на цю назву, щоб перейти до поля й змінити число. Якщо посадити більше за розрахункову місткість, надлишкові дерева загинуть через загущення посадки, навіть якщо води достатньо.": "already contains 1,000. Select this label to jump to the field and change the number. If you plant more than the calculated capacity, the excess trees will die from overcrowding even if there is enough water.",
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
    "Для тестового прикладу беремо складний рівень складності й множник ×1,0. Притоки за січень—грудень:": "For this test example, choose Hard mode and a ×1.0 rainfall multiplier. Inflows from January to December are:",
    "48 000, 43 000, 38 000, 27 000, 21 000, 16 000, 5 000, 4 000, 6 000, 13 000, 21 000, 48 000 м³": "48,000, 43,000, 38,000, 27,000, 21,000, 16,000, 5,000, 4,000, 6,000, 13,000, 21,000, and 48,000 m³",
    "Додаємо їх:": "Add them together:",
    "Σ притоків = 290 000 м³/рік": "Σ inflows = 290,000 m³/year",
    "Віднімаємо річну потребу саду й ділимо решту порівну на 12 місяців:": "Subtract the orchard's annual demand and divide the remainder equally across 12 months:",
    "R = (290 000 − 95 400) ÷ 12 = 16 216,7 м³/місяць": "R = (290,000 − 95,400) ÷ 12 = 16,216.7 m³/month",
    "У полі вводиться ціле число, тому для ручного прикладу беремо 16 216 м³/місяць — округлюємо вниз, щоб не завищити скид; різниця за рік становить лише 8 м³. Найменший притік — 4 000 м³ у серпні, тож": "The field accepts whole numbers, so for the hand calculation use 16,216 m³/month, rounding down to avoid overestimating the release; the annual difference is only 8 m³. The lowest inflow is 4,000 m³ in August, so",
    "Rmin = 4 000 м³/місяць": "Rmin = 4,000 m³/month",
    ". Розрахований скид більший за мінімально обов’язковий, тому такого річного обсягу води вистачає і на полив, і на цей скид. На легкому рівні тест навмисно спрощений: притік становить 48 000 м³ кожного місяця, а початкова басейн дамби повна (довжина 4 м, висота 10 м).": ". The calculated release is above the required minimum, so the annual water supply is enough for both irrigation and this release. The Easy mode test is intentionally simplified: inflow is 48,000 m³ every month and the reservoir starts full (4 m long, 10 m high).",
    "Врахуйте екологічний резерв басейну дамби.": "Allow for the reservoir's ecological reserve.",
    "Це недоторканний залишковий об’єм води, рекомендований для збереження водної екосистеми водосховища. Як навчальний орієнтир прийміть резерв, що дорівнює притоку річки за найпосушливіший місяць:": "This is the minimum water volume recommended to preserve the reservoir's aquatic ecosystem. For this learning model, use a reserve equal to the river's inflow in its driest month:",
    "Sекол = min(притікi)": "Seco = min(inflowᵢ)",
    "Sекол = min(притікi) = 4 000 м³": "Seco = min(inflowᵢ) = 4,000 m³",
    "Тобто в нашому тесті залишаємо в басейні дамби щонайменше обсяг найменшого місячного притоку — 4 000 м³.": "In this Test, keep at least the lowest monthly inflow, 4,000 m³, in the reservoir.",
    "Це спрощене припущення, а не універсальна гідрологічна норма. З екологічного погляду басейн дамби не слід спорожнювати повністю — залишайте цей запас води. Комп’ютерний орієнтир враховує резерв під час добору басейну дамби. Симулятор не обмежує водозабір у проєкті учня: можна помилитися, а фактичний залишок води буде видно у звіті.": "This is a simplified assumption, not a universal hydrological standard. The reservoir should not be completely drained; keep this water reserve. The computer benchmark accounts for the reserve when sizing the reservoir. The simulation does not restrict student water use, so mistakes are possible; the actual remaining volume appears in the report.",
    "Розрахуйте сезонний запас води.": "Calculate seasonal water storage.",
    "Для кожного місяця обчисліть": "For each month, calculate",
    "Δi = притікi − R − Wмісяць; Pk = Δ1 + … + Δk": "Δi = inflowᵢ − R − Wmonth; Pk = Δ1 + … + Δk",
    "Потрібний запас на 1 січня з урахуванням екологічного резерву:": "Required storage on January 1, including the ecological reserve:",
    "Sсіч = Sекол + max(0, −min(P0…P12))": "SJan = Seco + max(0, −min(P0…P12))",
    "Необхідна місткість басейну дамби без переливу:": "Required reservoir capacity without overflow:",
    "Cпотр = Sекол + max(P0…P12) − min(P0…P12)": "Cneeded = Seco + max(P0…P12) − min(P0…P12)",
    "Комп’ютер переносить Sсіч із залишку за грудень попереднього року.": "The computer benchmark carries SJan forward from the previous December's remaining storage.",
    "Для кожного місяця від притоку віднімаємо постійний скид 16 216,7 м³ і полив 7 950 м³. Отримуємо щомісячну зміну запасу:": "For each month, subtract the constant release of 16,216.7 m³ and irrigation of 7,950 m³ from its inflow. This gives the monthly storage change:",
    "Δ: +23 833, +18 833, +13 833, +2 833, −3 167, −8 167, −19 167, −20 167, −18 167, −11 167, −3 167, +23 833 м³": "Δ: +23,833, +18,833, +13,833, +2,833, −3,167, −8,167, −19,167, −20,167, −18,167, −11,167, −3,167, +23,833 m³",
    "Додаємо зміни послідовно від січня — так знаходимо накопичений запас P:": "Add these changes in sequence from January to find cumulative storage P:",
    "P: +23 833, +42 667, +56 500, +59 333, +56 167, +48 000, +28 833, +8 667, −9 500, −20 667, −23 833, 0 м³": "P: +23,833, +42,667, +56,500, +59,333, +56,167, +48,000, +28,833, +8,667, −9,500, −20,667, −23,833, 0 m³",
    "Найбільший сезонний запас — 59 333 м³, а найбільший дефіцит до початкового запасу — 23 833 м³. Додаємо екологічні 4 000 м³:": "The seasonal high point is 59,333 m³, and the largest deficit from the starting level is 23,833 m³. Add the 4,000 m³ ecological reserve:",
    "Sсіч = 4 000 + 23 833 = 27 833 м³": "SJan = 4,000 + 23,833 = 27,833 m³",
    "Щоб умістити весь сезонний розмах, потрібен басейн дамби:": "To hold the full seasonal range, the reservoir needs this capacity:",
    "Cпотр = 4 000 + 59 333 − (−23 833) = 87 166 м³": "Cneeded = 4,000 + 59,333 − (−23,833) = 87,166 m³",
    "Доберіть форму, довжину та висоту греблі.": "Choose the basin shape, dam length, and height.",
    "Продовжуємо тестовий приклад.": "Continuing the Test example.",
    "На середньому рівні в тесті вибрано циліндричний басейн дамби. Її об’єм:": "In Medium mode, the Test selects a cylindrical basin. Its volume:",
    "За h = 10 м ефективна глибина h* = 10 м; на кожен метр довжини припадає 50π ≈ 157,08 м³. Тому": "At h = 10 m, the effective depth h* = 10 m; each metre of length holds 50π ≈ 157.08 m³. Therefore,",
    "Lmin = 87 166 ÷ 157,08 ≈ 554,9 м": "Lmin = 87,166 ÷ 157.08 ≈ 554.9 m",
    "Округлюємо довжину вгору до цілого метра: 555 м. Місткість буде близько": "Round the length up to a whole metre: 555 m. The capacity is about",
    "V = 50π × 555 ≈ 87 179 м³": "V = 50π × 555 ≈ 87,179 m³",
    "За правилом моделі довжина 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм. Вони залишаються серед живих, але наприкінці віднімаються від залікового врожаю. Для конусного басейну дамби потрібна інша довжина, бо коефіцієнт у формулі об’єму інший.": "By the model's rule, a 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms. They remain alive, but are deducted from the scoreable harvest at the end. A cone-shaped basin needs a different length because its volume formula uses a different coefficient.",
    "За прикладом циліндрична гребля коштує 555 + 10 × 100 = 1 555 умовних кредитів. Це вартість у кредитній моделі; вона впливає на оцінку лише на складному рівні.": "In this example, the cylindrical dam costs 555 + 10 × 100 = 1,555 credits. This is the model's credit cost; it affects the score only in Hard mode.",
    "Для кожної висоти визначте за позначками на карті довжину затопленого русла, потрібну для сезонного запасу води. Крок довжини в симуляторі — 1 м. Висоту понад 10 м можна вибрати для помилки: місткість басейну дамби не зросте, а вартість збільшиться. Для еліпсоїдного басейну дамби модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями, що дорівнюють ефективній глибині басейну дамби. Нижче наведені доступні на цьому рівні форми басейну дамби. У кожній картці виберіть правильну формулу об’єму відповідної форми:": "For each height, use the map's elevation markings to determine the flooded channel length needed for the seasonal water reserve. Length changes in 1 m steps. A height above 10 m is allowed as a mistake: basin capacity will not increase, but cost will. The ellipsoid basin is modeled as half an ellipsoid with semi-axis L ÷ 2 along the channel and two transverse semi-axes equal to the effective basin depth. The shapes available at this level are listed below. In each card, choose the correct volume formula for that shape:",
    "Ця методика розрахунку охоплює шість предметів: географію, фізику, біологію, математику, економіку та інформатику.": "This calculation method covers six subjects: geography, physics, biology, mathematics, economics, and computer science.",
    "За кожної висоти h від 1 до 10 м визначте необхідну довжину затопленого русла за географічними позначками висот на карті, щоб умістити розрахований сезонний запас. Крок довжини в симуляторі — 1 м. Висоту понад 10 м можна вибрати для помилки: місткість басейну дамби не зросте, а вартість збільшиться. Форма не змінюється автоматично. Для еліпсоїдного басейну дамби модель — половина еліпсоїда з піввіссю L ÷ 2 уздовж русла та двома поперечними півосями, що дорівнюють ефективній глибині басейну дамби. У кожній картці виберіть формулу об’єму відповідної форми:": "For each height h from 1 to 10 m, use the map's elevation markings to determine the flooded channel length needed to hold the calculated seasonal storage. Length changes in 1 m steps. A height above 10 m is allowed as a mistake: capacity will not increase, but cost will. The shape does not change automatically. The ellipsoid basin is modeled as half an ellipsoid with semi-axis L ÷ 2 along the channel and two transverse semi-axes equal to the effective basin depth. Choose the volume formula for each shape in its card:",
    "Позначення:": "Notation:",
    " h — висота греблі, яку в цій моделі вважаємо глибиною басейну дамби; h* — ефективна глибина, що використовується в об’ємі (понад 10 м вона не зростає); L — довжина затопленої ділянки русла від водоспаду до греблі.": " h is the dam height, treated as basin depth in this model; h* is the effective depth used for volume (it does not increase above 10 m); L is the length of the flooded channel from the waterfall to the dam.",
    "Частина циліндра.": "Cylinder section.",
    "Циліндричний басейн дамби.": "Cylindrical basin.",
    " Переріз — півколо радіуса h*, витягнуте вздовж русла на довжину L.": " The cross-section is a semicircle with radius h*, extended along the channel for length L.",
    "h* = min(h, 10); V = (π × h*² ÷ 2) × L": "h* = min(h, 10); V = (π × h*² ÷ 2) × L",
    "Частина конуса.": "Cone section.",
    "Конусоподібний басейн дамби.": "Cone-shaped basin.",
    " Вістря — біля водоспаду; діаметр основи — 2h*, довжина конуса вздовж русла — L.": " The tip is at the waterfall; the base diameter is 2h*, and the cone length follows the channel for L.",
    "h* = min(h, 10); V = (π × h*² × L) ÷ 3": "h* = min(h, 10); V = (π × h*² × L) ÷ 3",
    "Еліпсоїдний басейн дамби.": "Ellipsoid-shaped basin.",
    " Модель — половина еліпсоїда. Півосі: L ÷ 2 уздовж русла та h* у двох поперечних напрямках.": " The model is half an ellipsoid. Its semi-axes are L ÷ 2 along the channel and h* in both transverse directions.",
    "V = (2 × π × (L ÷ 2) × h*²) ÷ 3 = (π × L × h*²) ÷ 3": "V = (2 × π × (L ÷ 2) × h*²) ÷ 3 = (π × L × h*²) ÷ 3",
    "Як розрахувати об’єм півциліндричного басейну дамби довжиною L?": "How do you calculate the volume of a half-cylinder basin with length L?",
    "Чотири варіанти формули об’єму циліндричного басейну дамби": "Four formula choices for the cylinder basin volume",
    "Як розрахувати об’єм конічного басейну дамби з діаметром основи 2h* і довжиною L?": "How do you calculate the volume of a cone basin with base diameter 2h* and length L?",
    "Чотири варіанти формули об’єму конічного басейну дамби": "Four formula choices for the cone basin volume",
    "Півосі половини еліпсоїда дорівнюють L ÷ 2, h* і h*. Яка формула об’єму правильна?": "The semi-axes of half the ellipsoid are L ÷ 2, h*, and h*. Which volume formula is correct?",
    "Чотири варіанти формули об’єму еліпсоїдного басейну дамби": "Four formula choices for the ellipsoid basin volume",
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
    "Порівняйте варіанти: комп’ютер спочатку зберігає найбільший урожай, а серед варіантів з однаковим урожаєм обирає дешевшу греблю; за однакової вартості надає перевагу варіанту з меншою площею затоплення дерев. Якщо жоден басейн дамби не вміщує Cпотр, режим без переливу неможливий у межах ігрової довжини.": "Compare the options: the computer first maximizes the harvest, then chooses the cheaper dam when harvests are equal. If costs are also equal, it prefers the option that floods fewer trees. If no reservoir can hold Cneeded, a no-overflow design is not possible within the simulation's maximum length.",
    "Розрахуйте насос і магістральну трубу.": "Calculate the pump and main pipe.",
    "Ґрета з’являється, коли залишок води в басейні або фактичний скид у річку падає до нуля чи в саду не залишається живих дерев.": "Greta appears when reservoir storage or the actual release into the river drops to zero, or when no living trees remain in the orchard.",
    "На середньому рівні симулятор сам підбирає внутрішній діаметр труби за добовою потребою саду. З акумулятором розрахунок ведеться на 24 години роботи на добу, без нього — на 12. Діаметр округлюється вгору до цілого міліметра.": "In Medium mode, the simulator sizes the pipe from the orchard’s daily water demand. It assumes 24 operating hours per day with a battery and 12 without one. The diameter is rounded up to the next whole millimetre.",
    "Розрахуйте потужність насоса.": "Calculate pump power.",
    "Насос працює з акумулятором до 24 годин на добу. Добову потребу 265 м³ переводимо в секунди:": "With a battery, the pump can run up to 24 hours a day. Convert the daily demand of 265 m³ to seconds:",
    "Q = 265 ÷ (24 × 3 600) = 0,00307 м³/с": "Q = 265 ÷ (24 × 3,600) = 0.00307 m³/s",
    "За швидкості води 1,5 м/с діаметр труби:": "At a water speed of 1.5 m/s, the pipe diameter is:",
    "D = 2 × √(Q ÷ (π × 1,5)) ≈ 0,051 м = 51 мм": "D = 2 × √(Q ÷ (π × 1.5)) ≈ 0.051 m = 51 mm",
    "Округлюємо вгору — потрібна труба щонайменше 52 мм. Для насоса спочатку переводимо добову подачу в годинну: 265 ÷ 24 = 11,04 м³/год. За модельного енергетичного коефіцієнта 0,0908 кВт·год/м³ потрібно": "Round up to a pipe diameter of at least 52 mm. For the pump, first convert the daily flow to an hourly rate: 265 ÷ 24 = 11.04 m³/hour. With the model's energy factor of 0.0908 kWh/m³, the required power is",
    "11,04 × 0,0908 ≈ 1,003 кВт": "11.04 × 0.0908 ≈ 1.003 kW",
    "Тому беремо наступний крок регулятора — 1,1 кВт. Ці значення трохи перевищують розрахункову потребу, щоб обладнання мало достатню продуктивність. У цьому прикладі різниця становить близько 0,097 кВт. Симулятор автоматично компенсує округлення, скорочуючи час роботи насоса. Так насос подає розрахунковий об’єм для поливу без зайвого відбору води з басейну.": "So choose the next slider step, 1.1 kW. These values slightly exceed the calculated demand to provide enough equipment capacity. In this example, the difference is about 0.097 kW. The simulator automatically compensates for rounding by shortening the pump’s runtime. This supplies the calculated irrigation volume without drawing excess water from the reservoir.",
    "Pнасоса ≈ Qнасоса × 0,0908 (кВт); 1 кВт ≈ 11 013 л/год": "Ppump ≈ Qpump × 0.0908 (kW); 1 kW ≈ 11,013 L/hour",
    "Wдень": "Wday",
    "— загальний об’єм води, потрібний саду за добу, у м³. Обчисліть його за кількістю дерев і добовою нормою на одне дерево:": "— the total water volume the garden needs each day, in m³. Calculate it from the number of trees and the daily water requirement per tree:",
    "Wдень = кількість дерев × л/дерево/добу ÷ 1 000": "Wday = number of trees × L/tree/day ÷ 1,000",
    "Для труби використовуйте Q у м³/с і швидкість v = 1,5 м/с. Щоб знайти Q, поділіть добовий об’єм Wдень на кількість годин роботи насоса за день, помножену на 3 600 секунд за годину:": "For the pipe, use Q in m³/s and a flow speed of v = 1.5 m/s. To find Q, divide the daily volume Wday by the pump's operating hours per day multiplied by 3,600 seconds per hour:",
    "Q = Wдень ÷ (години роботи насоса за день × 3 600)": "Q = Wday ÷ (pump operating hours per day × 3,600)",
    "Так добовий об’єм переводиться у витрату за секунду; з акумулятором насос може працювати 24 години, без нього — 12 годин удень. Формулу діаметра та докладне пояснення знайдете у картці:": "This converts the daily volume to a flow rate per second. With a battery, the pump can run for 24 hours; without one, it runs for 12 daytime hours. The pipe diameter formula and a detailed explanation are in the learning card:",
    "Як знайти внутрішній діаметр D труби за витратою Q і швидкістю потоку v?": "How do you find a pipe's inner diameter D from flow rate Q and flow speed v?",
    "Чотири варіанти формули діаметра труби": "Four answer choices for the pipe diameter formula",
    "Поперечний переріз басейну дамби — півкруг радіуса h, тому його площа A = π × h² ÷ 2. Помножте площу на довжину водосховища L: V = A × L. Підставляйте h і L у метрах; об’єм отримаєте в м³.": "The reservoir cross-section is a semicircle with radius h, so its area is A = π × h² ÷ 2. Multiply the area by reservoir length L: V = A × L. Enter h and L in metres; the volume will be in m³.",
    "Витрата пов’язана з площею круглого перерізу формулою Q = A × v, де A = π × D² ÷ 4. Виразіть діаметр: D = √(4Q ÷ (π × v)) = 2 × √(Q ÷ (π × v)). Підставляйте Q у м³/с, v — у м/с: спочатку D отримаєте в метрах, потім помножте на 1 000, щоб отримати міліметри.": "Flow rate and circular cross-sectional area are related by Q = A × v, where A = π × D² ÷ 4. Rearrange for diameter: D = √(4Q ÷ (π × v)) = 2 × √(Q ÷ (π × v)). Use Q in m³/s and v in m/s: D is first calculated in metres, then multiply by 1,000 to convert it to millimetres.",
    "Спочатку насос забирає min(запас у басейні дамби + місячний притік, межа обладнання), де межа обладнання — менше зі значень продуктивності насоса та пропускної здатності труби. Потім фактичний скид нижче греблі дорівнює min(залишок води після поливу, заданий скид). Частка потреби живих дерев, покрита поливом, визначає їхнє виживання; за нестачі води кількість дерев зменшується пропорційно, а подальша потреба рахується за тими, що вижили.": "The pump first draws the smaller of (reservoir storage + monthly inflow) and the equipment limit; the equipment limit is the lower of pump capacity and pipe capacity. The actual downstream release is then the smaller of the water remaining after irrigation and the selected release. The share of living trees' water demand met by irrigation determines their survival. If water is insufficient, the number of trees decreases proportionally, and later demand is recalculated for the survivors.",
    "Доберіть сонячні панелі й акумулятор.": "Choose solar panels and a battery.",
    "Для нічної роботи панелей має вистачати і на насос удень, і на заряджання акумулятора. У тесті потужність панелей — удвічі більша за насос:": "The panels must power the pump during the day and charge the battery for nighttime operation. In the Test, panel capacity is twice the pump rating:",
    "2 × 1,1 = 2,2 кВт": "2 × 1.1 = 2.2 kW",
    "Акумулятор має живити насос 12 годин:": "The battery must run the pump for 12 hours:",
    "1,1 кВт × 12 год = 13,2 кВт·год": "1.1 kW × 12 h = 13.2 kWh",
    "Регулятор задає ємність кроками по 0,5 кВт·год, тому тест округлює її вгору до 13,5 кВт·год.": "The slider changes capacity in 0.5 kWh steps, so the Test rounds up to 13.5 kWh.",
    "Укажіть потужність панелей і ємність акумулятора. День і ніч у моделі тривають по 12 годин; перевірте, як вибрані значення впливають на полив і результат річної симуляції.": "Enter the panel capacity and battery size. Day and night each last 12 hours in this model. See how your choices affect irrigation and the annual simulation result.",
    "Перевірте результат симуляції.": "Review the simulation results.",
    "Що очікувати від тестового прикладу.": "What to expect from the Test example.",
    "У складному тесті басейн дамби затоплює 226 дерев — рівно стільки, скільки передбачає комп’ютерний оптимум.": "In the Hard Test, the basin floods 173 trees—the same number as the computer optimum.",
    "Тому всі 1 000 дерев залишаються заліковими й тест дає 12 балів за відповідності інших параметрів оптимуму.": "Therefore, all 1,000 trees count toward the harvest, and the Test awards 12 points when the other parameters match the optimum.",
    "Басейн дамби затоплює 10 пальм — стільки ж, скільки оптимальна конфігурація для цього місячного балансу, тому заліковими залишаються всі 1 000 дерев і результат становить 12 із 12.": "The basin floods 10 palms—the same number as the optimum for this monthly balance—so all 1,000 trees count toward the harvest and the result is 12 out of 12.",
    "У будь-якому рівні віднімаються лише дерева, затоплені понад комп’ютерний оптимум.": "At every difficulty level, only trees flooded beyond the computer optimum are deducted.",
    "У звіті окремо перевірте втрати від нестачі води, затоплені дерева, перевищення оптимуму, перелив і залишок у басейні дамби.": "In the report, check water-shortage losses, flooded trees, the amount above the optimum, overflow, and remaining basin storage separately.",
    "Це стільки ж, скільки затоплює комп’ютерна оптимальна конфігурація, тому ці 10 пальм не віднімаються від урожаю: заліковими залишаються всі 1 000 дерев. Віднімається лише затоплення понад комп’ютерний оптимум. У легкому варіанті сезонний запас та окремий екологічний резерв не розраховуються.": "This is the same number flooded by the computer's optimal setup, so these 10 palms are not deducted from the harvest: all 1,000 trees count. Only flooding above the computer optimum is deducted. Easy mode does not calculate seasonal storage or a separate ecological reserve.",
    "У легкому варіанті сезонний запас та окремий екологічний резерв не розраховуються.": "Easy mode does not calculate seasonal storage or a separate ecological reserve.",
    "За правилом моделі басейн дамби завдовжки 555 м затоплює ⌊2 × 555 ÷ 10⌋ = 111 пальм.": "Under the model rule, the 555 m basin floods ⌊2 × 555 ÷ 10⌋ = 111 date palms.",
    "За розрахункової подачі води всі 1 000 пальм отримують потрібний полив.": "With the calculated water supply, all 1,000 date palms receive the required irrigation.",
    "Витрати на обладнання на легкому рівні не знижують бал.": "Equipment costs do not reduce the Easy score.",
    "Це відповідає затопленню комп’ютерного оптимуму, тому базові 111 пальм не віднімаються від залікового врожаю. Для порівняння, за h = 9 м знадобилося б 686 м і було б затоплено 137 пальм — на 26 понад оптимум; саме це перевищення віднімається. Вищий басейн дамби коротший й затоплює менше дерев; кредитна вартість залежить від обох величин.": "This matches the computer optimum, so the baseline 111 palms are not deducted from the scoreable harvest. For comparison, at h = 9 m the basin would need to be 686 m long and would flood 137 palms—26 above the optimum; only that excess is deducted. A higher basin is shorter and floods fewer trees; credit cost depends on both dimensions.",
    "Перегляньте щомісячний звіт, залишок води, кількість живих дерев та підсумкові бали. Запропоновану систему кредитів та оцінювання наведено наприкінці цього довідника.": "Review the monthly report, remaining water, living tree count, and final score. The proposed credit and scoring system appears at the end of this guide.",
    "Контрольний приклад:": "Worked example:",
    "Контрольний приклад для складного тесту:": "Check example for the Hard Test:",
    "10 га фінікових пальм із кроком 10 м — 1 000 дерев; крапельний полив — 265 м³/добу, 7 950 м³/місяць і 95 400 м³/рік. Розрахунок сезонної місткості: близько 87 166 м³; циліндричний басейн дамби завдовжки 555 м і заввишки 10 м вміщує близько 87 179 м³. Орієнтир обладнання: насос 1,1 кВт, труба 52 мм, панелі 2,2 кВт, акумулятор 13,5 кВт·год. Це приклад для пояснення математики; значення в полях тесту можуть округлюватися до кроку відповідного регулятора.": "10 ha of date palms spaced 10 m apart — 1,000 trees; drip irrigation — 265 m³/day, 7,950 m³/month, and 95,400 m³/year. Calculated seasonal capacity: about 87,166 m³; a cylindrical basin 555 m long and 10 m high holds about 87,179 m³. Equipment reference: 1.1 kW pump, 52 mm pipe, 2.2 kW panels, and 13.5 kWh battery. This example explains the math; values in the Test fields may be rounded to the step size of each slider.",
    "Запропонована система кредитів та оцінювання": "Proposed credit and scoring system",
    "Стаття": "Item",
    "Умовна вартість": "Estimated cost",
    "Бали": "Points",
    "Довжина греблі": "Dam length",
    "7 кредитів за 1 м": "7 credits per metre",
    "Висота греблі": "Dam height",
    "3 800 кредитів за 1 м": "3,800 credits per metre",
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
    "кредитів · 7 кредитів/м.": "credits · 7 credits/m.",
    "кредитів · 10 кредитів/кВт·год.": "credits · 10 credits/kWh.",
    "кредитів · 100 кредитів/кВт.": "credits · 100 credits/kW.",
    "кредитів · 100 кредитів/м.": "credits · 100 credits/m.",
    "кредитів · 3 800 кредитів/м.": "credits · 3,800 credits/m.",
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
    "Як підібрати вигідну греблю на складному рівні": "How to find the most economical dam in Hard mode",
    "Для кожної висоти, за якої вистачає фактичного об’єму, зчитайте два значення з екрана. Кількість затоплених дерев у заплаві видно під повзунком довжини. Собівартість одного посадженого дерева для цієї висоти показано біля поля посадки.": "For each height that gives enough actual storage, read two numbers from the screen. The count of flooded riparian trees appears below the length slider. The cost per planted tree for that height appears next to the planting field.",
    "Змініть висоту й повторіть розрахунок з оновленими числами на екрані. Виберіть найменшу суму серед варіантів із достатнім об’ємом та однаковим поливом. Після симуляції звірте розрахунок вибраного варіанта у підсумковому звіті. Програма обчислює його без округлення проміжних значень.": "Change the height and repeat the calculation using the updated numbers on screen. Choose the lowest sum among designs with enough storage and the same irrigation. After running the simulation, check your calculation for the chosen design in the final report. The simulator calculates it without rounding intermediate values.",
    "У тесті для 1 000 пальм потрібен циліндричний басейн місткістю близько 87 167 м³. Для кожної висоти беріть найкоротшу довжину, що вміщує цей об’єм. Обладнання й саджанці коштують 1 725 кредитів.": "The test with 1,000 date palms needs a cylindrical basin holding approximately 87,167 m³. At each height, use the shortest length that holds this volume. Equipment and seedlings cost 1,725 credits.",
    "За висоти 7 м на екрані видно 36 256 кредитів за проєкт, 36,26 кредиту за одне посаджене дерево й 226 затоплених дерев. Вартість затоплених дерев за числами з екрана становить 226 × 36,26 = 8 194,76 кредиту. Разом із вартістю проєкту це 36 256 + 8 194,76 = 44 450,76 кредиту. У підсумковому звіті програма використовує точну собівартість 36,256 і показує 44 449,86 кредиту.": "At 7 m, the screen shows a project cost of 36,256 credits, a cost of 36.26 credits per planted tree, and 226 flooded trees. Using the displayed numbers, the cost of the flooded trees is 226 × 36.26 = 8,194.76 credits. Adding the project cost gives 36,256 + 8,194.76 = 44,450.76 credits. In the final report, the simulator uses the exact unit cost of 36.256 and shows 44,449.86 credits.",
    "За висоти 6 м собівартість нижча, 35,32 кредиту, і затоплюється 308 дерев. Сума для порівняння становить 46 197,25 кредиту. За висоти 7 м сума менша, тому в тесті вибираємо 7 м.": "At 6 m, cost per planted tree is lower, at 35.32 credits, and 308 riparian trees are flooded. The comparison total is 46,197.25 credits. The 7 m design has the lower total and wins in the test.",
    "Висота, м": "Height, m",
    "Довжина, м": "Length, m",
    "Затоплено в заплаві": "Floodplain trees flooded",
    "Кредитів на посаджене дерево": "Credits per planted tree",
    "Це розрахунок для дробового скиду. У тесті цілий скид 16 216 м³/міс. дає близько 27 878 м³ і на початку, і наприкінці року. Найменший залишок — близько 4 044 м³ у листопаді.": "This calculation uses a fractional release rate. In Test, the whole-number release of 16,216 m³/month gives about 27,878 m³ at the start and end of the year. The lowest storage, in November, is about 4,044 m³.",
    "10 га фінікових пальм із кроком 10 м — 1 000 дерев. Крапельний полив — 265 м³/добу, 7 950 м³/місяць і 95 400 м³/рік. Комп’ютерний орієнтир — циліндричний басейн завдовжки 1 133 м і заввишки 7 м, місткість близько 87 206 м³. Обладнання — насос 1,1 кВт, труба 52 мм, панелі 2,2 кВт і акумулятор 13,5 кВт·год.": "Ten hectares of date palms with 10 m spacing support 1,000 trees. Drip irrigation requires 265 m³/day, 7,950 m³/month and 95,400 m³/year. The benchmark is a cylindrical basin 1,133 m long and 7 m high, with a capacity of about 87,206 m³. Equipment: a 1.1 kW pump, 52 mm pipe, 2.2 kW panels and a 13.5 kWh battery.",
    "Перевитрату ділять на собівартість одного посадженого дерева в комп’ютерному орієнтирі.": "Divide the overspend by the benchmark cost per planted tree.",
    "У складному варіанті перевитрата кредитів у розрахунку на посаджене дерево дає окремий економічний штраф, пропорційний до 6 балів за врожай. Затоплення заплави враховується в екологічній оцінці. За постійний скид, що відрізняється від орієнтира більш ніж на 1 000 м³/міс., знімається 1 бал. Перелив показується у водному балансі.": "In Hard mode, credit overspend translated into planted trees results in a separate economic penalty proportional to the six harvest points. Floodplain flooding is assessed separately. A fixed release that differs from the guide value by more than 1,000 m³/month costs one point. Overflow is listed in the water balance.",
    "Кредити на одне дерево з урахуванням затоплення": "Credits per tree after accounting for flooding",
    "Перевірка достатньої сезонної місткості": "Check for adequate seasonal storage",
    "Висоту добирайте для кожного завдання. Для 10 га фінікових пальм і циліндричного басейну при множнику опадів ×1,0 оптимум становить 7 м, при ×1,5 — 8 м, при ×2,0 — 9 м. У випадкових завданнях складного рівня щонайменше три висоти дозволяють умістити сезонний запас.": "Choose the height separately for each scenario. For 10 hectares of date palms and a cylindrical basin, the optimum is 7 m at ×1.0 rainfall, 8 m at ×1.5, and 9 m at ×2.0. Random scenarios in Hard mode have at least three heights that can hold the seasonal reserve.",
    "Перевитрата в еквіваленті дерев": "Overspend in equivalent trees",
    "Дерев збережено від затоплення проти орієнтира": "Trees saved from flooding relative to the benchmark",
    "Економічне відрахування в еквіваленті дерев": "Economic deduction in equivalent trees",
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
    "Загальна вартість проєкту": "Total project cost",
    "Затоплені дерева в заплаві": "Flooded floodplain trees",
    "Собівартість одного посадженого дерева": "Cost per planted tree",
    "Потрібний об’єм басейну, м³": "Required basin volume, m³",
    "Фактичний об’єм басейну, м³": "Actual basin volume, m³",
    "Введіть свій об’єм і змінюйте висоту. Довжина підбирається автоматично.": "Enter your volume and adjust the height. The length updates automatically.",
    "Задайте висоту греблі, щоб підібрати довжину.": "Set the dam height to calculate the length.",
    "За цієї висоти для заданого об’єму потрібна довжина понад 2 000 м.": "This height requires a length beyond 2,000 m for the entered volume.",
    "Поточна довжина дає менший об’єм за введений.": "The current length gives a smaller volume than the target.",
    "Введіть розрахований об’єм басейну": "Enter the calculated basin volume",
    "Почніть із висоти 10 м і зменшуйте її по одному метру. Програма підбирає найкоротшу цілу довжину для того самого об’єму. Якщо потрібна довжина перевищує 2 000 м, менші висоти вже не підійдуть.": "Start at 10 m and reduce the height by one metre at a time. The simulator selects the shortest whole-metre length for the same volume. Once the required length exceeds 2,000 m, lower heights are unsuitable.",
    "На середньому рівні розрахуйте висоту й довжину самостійно за формулою вибраної форми басейну, а потім задайте обидва розміри повзунками.": "In Medium mode, calculate the height and length from the formula for the selected basin shape, then set both dimensions using the sliders.",
    "Помножте кількість затоплених дерев на собівартість одного дерева, показану для цієї висоти. Додайте вартість затоплених дерев до загальної вартості проєкту й запишіть суму для порівняння.": "Multiply the number of flooded trees by the cost per tree shown for that height. Add the cost of the flooded trees to the total project cost and record the comparison sum.",
    "Труба й енергія": "Pipe and energy",
    "Гребля": "Dam",
    "Умовна вартість затоплення": "Estimated flood cost",
    "Сума для порівняння": "Comparison total",
    "Порівняння кроків 5 і 10 м": "Comparing 5 m and 10 m spacing",
    "В обох завданнях — 800 посаджених дерев, циліндричний басейн близько 95 883 м³ і множник опадів ×1,1. Для кроку 5 м беремо 2 га граната, для кроку 10 м — 8 га фінікових пальм. У таблиці показано суму для порівняння в кредитах.": "Both scenarios have 800 planted trees, a cylindrical basin of about 95,883 m³ and a rainfall multiplier of ×1.1. The 5 m spacing scenario uses 2 hectares of pomegranates; the 10 m spacing scenario uses 8 hectares of date palms. The table shows comparison totals in credits.",
    "За висоти 8 м басейн завдовжки 954 м затоплює 381 дерево за кроку 5 м і 190 дерев за кроку 10 м. Найменша сума для кроку 5 м виходить за висоти 9 м, для кроку 10 м — за висоти 8 м.": "At a height of 8 m, the 954 m basin floods 381 trees with 5 m spacing and 190 trees with 10 m spacing. The lowest comparison total is at 9 m for 5 m spacing and at 8 m for 10 m spacing.",
    "Крок 5 м": "5 m spacing",
    "Крок 10 м": "10 m spacing",
    "Економічний штраф": "Economic penalty",
    "Скид": "Release",
    "Усього відрахувань": "Total deductions",
    "Штраф за нестачу екологічного резерву": "Penalty for falling below the ecological reserve",
    "Найменший залишок у басейні за рік": "Lowest reservoir storage during the year",
    "Якщо наприкінці хоча б одного місяця в басейні залишилося менше води за екологічний резерв, з підсумку віднімається 1 бал за симуляцію, навіть якщо всі дерева в саду вижили.": "If reservoir storage falls below the ecological reserve at the end of any month, deduct one point for the simulation, even if all orchard trees survive.",
    "низький запас": "low reserve",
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
    "у басейні дамби, м³": "in reservoir, m³",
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
    "Довідкова кількість дерев заплави, яким бракувало води за нульового скиду; це не дерева саду під басейном дамби": "Reference count of floodplain trees short of water when river release is zero; these are not the orchard trees under the dam basin",
    "Посадка дерев на ": "Trees planted on ",
    "Максимальна місячна подача насоса": "Maximum monthly pump supply",
    "Місячна пропускна здатність труби": "Monthly pipe capacity",
    "Довжина водосховища": "Reservoir length",
    "Дерев у зоні затоплення греблею": "Trees in the dam's flooded area",
    "Об’єм басейну дамби": "Reservoir volume",
    "Запас на початок січня з грудня минулого року": "Storage carried into January from the previous December",
    "басейн дамби менший за розрахунковий залишок": "reservoir is smaller than the calculated carryover",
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
    "У басейні дамби не вистачило води": "Not enough water in the reservoir",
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
      uk: /^([\d.,\s]+) дерев$/,
      en: /^([\d., ]+) trees?$/,
      toEn: (m) => numberToEnglish(m[1]) + (numberToEnglish(m[1]) === "1" ? " tree" : " trees"),
      toUk: (m) => numberToUkrainian(m[1]) + " дерев"
    },
    {
      uk: /^([\d.,\s]+) із ([\d.,\s]+)$/,
      en: /^([\d., ]+) of ([\d., ]+)$/,
      toEn: (m) => numberToEnglish(m[1]) + " of " + numberToEnglish(m[2]),
      toUk: (m) => numberToUkrainian(m[1]) + " із " + numberToUkrainian(m[2])
    },
    {
      uk: /^Посадка дерев на ([\d.,\s]+) га$/,
      en: /^Tree planting on ([\d., ]+) ha$/,
      toEn: (m) => "Tree planting on " + numberToEnglish(m[1]) + " ha",
      toUk: (m) => "Посадка дерев на " + numberToUkrainian(m[1]) + " га"
    },
    {
      uk: /^([\d.,\s]+) мм \(мінімум ([\d.,\s]+) мм\)$/,
      en: /^([\d., ]+) mm \(minimum ([\d., ]+) mm\)$/,
      toEn: (m) => numberToEnglish(m[1]) + " mm (minimum " + numberToEnglish(m[2]) + " mm)",
      toUk: (m) => numberToUkrainian(m[1]) + " мм (мінімум " + numberToUkrainian(m[2]) + " мм)"
    },
    {
      uk: /^([\d.,\s]+) мм · ([\d.,\s]+) дерев, (\d+) год$/,
      en: /^([\d., ]+) mm · ([\d., ]+) trees, (\d+) h$/,
      toEn: (m) => numberToEnglish(m[1]) + " mm · " + numberToEnglish(m[2]) + " trees, " + m[3] + " h",
      toUk: (m) => numberToUkrainian(m[1]) + " мм · " + numberToUkrainian(m[2]) + " дерев, " + m[3] + " год"
    },
    {
      uk: /^([\d.,\s]+) кВт \/ ([\d.,\s]+) л\/год$/,
      en: /^([\d., ]+) kW \/ ([\d., ]+) L\/h$/,
      toEn: (m) => numberToEnglish(m[1]) + " kW / " + numberToEnglish(m[2]) + " L/h",
      toUk: (m) => numberToUkrainian(m[1]) + " кВт / " + numberToUkrainian(m[2]) + " л/год"
    },
    {
      uk: /^([+−-]?)([\d.,\s]+) кредиту\/дерево$/,
      en: /^([+−-]?)([\d., ]+) credits\/tree$/,
      toEn: (m) => m[1] + numberToEnglish(m[2]) + " credits/tree",
      toUk: (m) => m[1] + numberToUkrainian(m[2]) + " кредиту/дерево"
    },
    {
      uk: /^([\d.,\s]+) Вт$/,
      en: /^([\d., ]+) W$/,
      toEn: (m) => numberToEnglish(m[1]) + " W",
      toUk: (m) => numberToUkrainian(m[1]) + " Вт"
    },
    {
      uk: /^Дані готові · один місяць · (\S+)$/,
      en: /^Data ready · one month · (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/,
      toEn: (m) => "Data ready · one month · " + translateValue(m[1][0].toUpperCase() + m[1].slice(1), "en"),
      toUk: (m) => "Дані готові · один місяць · " + translateValue(m[1], "uk").toLowerCase()
    },
    {
      uk: /^(.+) · ([\d\s\u00a0,]+) → ([\d\s\u00a0,]+) дерев$/,
      en: /^(.+) · ([\d, ]+) → ([\d, ]+) trees$/,
      toEn: (m) => `${translateValue(m[1], "en")} · ${numberToEnglish(m[2])} → ${numberToEnglish(m[3])} trees`,
      toUk: (m) => `${translateValue(m[1], "uk")} · ${numberToUkrainian(m[2])} → ${numberToUkrainian(m[3])} дерев`
    },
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
      uk: /^(Дані готові: |Комп’ютерні дані тесту готові\. )([^·]+) · притік ([\d\s\u00a0,]+) м³ за один місяць · (\d+) га · (.+?)( · початкова басейн дамби повна\.)?\.?$/,
      en: /^(Data ready: |Computer test data ready\. )(\w+) · inflow ([\d, ]+) m³ for one month · (\d+) ha · (.+?)( · the basin starts full\.)?\.?$/,
      toEn: (m) => `${m[1].startsWith("Комп’ютерні") ? "Computer test data ready. " : "Data ready: "}${translateValue(m[2].trim(), "en")} · inflow ${numberToEnglish(m[3])} m³ for one month · ${m[4]} ha · ${translateValue(m[5], "en")}${m[6] ? " · the basin starts full." : ""}${m[1].startsWith("Комп’ютерні") ? "." : ""}`,
      toUk: (m) => `${m[1].startsWith("Computer") ? "Комп’ютерні дані тесту готові. " : "Дані готові: "}${translateValue(m[2].trim(), "uk")} · притік ${numberToUkrainian(m[3])} м³ за один місяць · ${m[4]} га · ${translateValue(m[5], "uk")}${m[6] ? " · початкова басейн дамби повна." : ""}${m[1].startsWith("Computer") ? "." : ""}`
    },
    {
      uk: /^(Дані готові: |Комп’ютерні дані тесту готові\. )однаковий притік ([\d\s\u00a0,]+) м³\/міс\. упродовж 12 місяців · (\d+) га · (.+?)( · початкова басейн дамби повна\.)?$/,
      en: /^(Data ready: |Computer test data ready\. )same inflow ([\d, ]+) m³\/month for all 12 months · (\d+) ha · (.+?)( · the basin starts full\.)?$/,
      toEn: (m) => `${m[1].startsWith("Комп’ютерні") ? "Computer test data ready. " : "Data ready: "}same inflow ${numberToEnglish(m[2])} m³/month for all 12 months · ${m[3]} ha · ${translateValue(m[4], "en")}${m[5] ? " · the basin starts full." : ""}`,
      toUk: (m) => `${m[1].startsWith("Computer") ? "Комп’ютерні дані тесту готові. " : "Дані готові: "}однаковий притік ${numberToUkrainian(m[2])} м³/міс. упродовж 12 місяців · ${m[3]} га · ${translateValue(m[4], "uk")}${m[5] ? " · початкова басейн дамби повна." : ""}`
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
      uk: /^Басейн дамби на 1 січ\.: (.*)$/,
      en: /^Reservoir on Jan 1: (.*)$/,
      toEn: (m) => `Reservoir on Jan 1: ${m[1]}`,
      toUk: (m) => `Басейн дамби на 1 січ.: ${m[1]}`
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
      uk: /^Посаджено ([\d\s\u00a0,]+) · наприкінці року залишилося ([\d\s\u00a0,]+)(?: дерев)?( · стійкого орієнтира(?: без переливу)? не знайдено)?$/,
      en: /^Trees planted: ([\d, ]+) · remaining at year end: ([\d, ]+) trees( · no stable(?: no-overflow)? benchmark was found)?$/,
      toEn: (m) => "Trees planted: " + numberToEnglish(m[1]) + " · remaining at year end: " + numberToEnglish(m[2]) +
        " trees" + (m[3] ? " · no stable" + (m[3].includes("без переливу") ? " no-overflow" : "") + " benchmark was found" : ""),
      toUk: (m) => "Посаджено " + numberToUkrainian(m[1]) + " · наприкінці року залишилося " + numberToUkrainian(m[2]) +
        (m[3] ? " · стійкого орієнтира" + (m[3].includes("no-overflow") ? " без переливу" : "") + " не знайдено" : "")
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
    const compact = String(value).replace(/\s/g, "");
    const normalized = /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(compact) ? compact.replace(/,/g, "") : compact.replace(",", ".");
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
        .replace(/^Басейн дамби на 1 січ\.: /, "Reservoir on Jan 1: ")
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
        .replace(/^Reservoir on Jan 1: /, "Басейн дамби на 1 січ.: ")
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
    root.lang = language;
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
    const fromLocalParent = window.location.protocol === "file:" && event.origin === "null";
    if (event.source === window.parent && (fromLocalParent || event.origin === window.location.origin) && event.data?.type === "oceanua-language") setLanguage(event.data.language);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey) setLanguage(event.newValue);
  });
  setLanguage(language);
})();
