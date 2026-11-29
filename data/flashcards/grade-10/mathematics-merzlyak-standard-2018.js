(function () {
  window.OCEANUA_NMT = window.OCEANUA_NMT || { years: {} };
  const years = window.OCEANUA_NMT.years;
  years["10 клас"] = years["10 клас"] || { label: "10 клас", subjects: {} };
  years["10 клас"].subjects["mathematics_merzlyak_standard_10_2018"] = {
    "label": "Математика (стандартний рівень) — Мерзляк, Номіровський, Полонський, Якір, 2018",
    "bookTitle": "Математика: алгебра і початки аналізу та геометрія. Рівень стандарту",
    "authors": [
      "Мерзляк А. Г.",
      "Номіровський Д. А.",
      "Полонський В. Б.",
      "Якір М. С."
    ],
    "year": 2018,
    "publisher": "Гімназія",
    "isbn": "",
    "sourceFolder": "Математика_10_2018",
    "sourceStatus": "complete",
    "sourceStatusNote": "Включено всі готові записи ТЕСТИ; проблемні ID позначені needs_revision і автоматично не потрапляють до активного набору.",
    "variants": [
      {
        "id": "section-01",
        "label": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:01.01",
            "sourceCardId": "01.01",
            "sourceReference": "ДЖЕРЕЛО 01.01; PDF с. 7.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>За якої умови f($x_{0}$) є найбільшим значенням f на $M \\subset D(f)$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x_{0} \\notin M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\notin M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "Б",
                "text": "$x_{0} \\in M$ і $f(x) < f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) &lt; f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "В",
                "text": "$x_{0} \\in M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "Г",
                "text": "$x_{0} \\in M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Найбільше значення є значенням функції в деякій точці M. Усі інші значення на M не перевищують його; рівність допускається. Джерело: PDF с. 7.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:01.02",
            "sourceCardId": "01.02",
            "sourceReference": "ДЖЕРЕЛО 01.02; PDF с. 7.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>За якої умови f($x_{0}$) є найменшим значенням f на $M \\subset D(f)$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x_{0} \\notin M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\notin M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "Б",
                "text": "$x_{0} \\in M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) \\ge f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "В",
                "text": "$x_{0} \\in M$ і $f(x) > f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) &gt; f(x_{0})$ для кожного $x \\in M$</p>"
              },
              {
                "key": "Г",
                "text": "$x_{0} \\in M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$",
                "textHtml": "<p>$x_{0} \\in M$ і $f(x) \\le f(x_{0})$ для кожного $x \\in M$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Найменше значення досягається у множині M. Усі значення функції на цій множині не менші за нього. Джерело: PDF с. 7.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:01.03.a",
            "sourceCardId": "01.03.a",
            "sourceReference": "ДЖЕРЕЛО 01.03.a; PDF с. 7.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Як позначають найбільше значення f на множині M?</p>",
            "options": [
              {
                "key": "А",
                "text": "$min_M f(x)$",
                "textHtml": "<p>$min_M f(x)$</p>"
              },
              {
                "key": "Б",
                "text": "$max_M f(x)$",
                "textHtml": "<p>$max_M f(x)$</p>"
              },
              {
                "key": "В",
                "text": "D(f)",
                "textHtml": "<p>D(f)</p>"
              },
              {
                "key": "Г",
                "text": "\\(f^{-1}(M)\\)",
                "textHtml": "<p>\\(f^{-1}(M)\\)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У позначенні максимуму індекс M задає множину, на якій порівнюють значення функції; max означає найбільше з них. Джерело: PDF с. 7.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:01.03.b",
            "sourceCardId": "01.03.b",
            "sourceReference": "ДЖЕРЕЛО 01.03.b; PDF с. 7.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Як позначають найменше значення f на множині M?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(f^{-1}(M)\\)",
                "textHtml": "<p>\\(f^{-1}(M)\\)</p>"
              },
              {
                "key": "Б",
                "text": "$max_M f(x)$",
                "textHtml": "<p>$max_M f(x)$</p>"
              },
              {
                "key": "В",
                "text": "$min_M f(x)$",
                "textHtml": "<p>$min_M f(x)$</p>"
              },
              {
                "key": "Г",
                "text": "D(f)",
                "textHtml": "<p>D(f)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Для мінімуму так само вказують множину M, але min позначає найменше досягнуте значення f(x). Джерело: PDF с. 7.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:01.04",
            "sourceCardId": "01.04",
            "sourceReference": "ДЖЕРЕЛО 01.04; PDF с. 8.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Яка умова визначає парну функцію на симетричній відносно нуля області D(f)?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(f(-x)=-f(x)\\) для всіх \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=-f(x)\\) для всіх \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(f(-x)=f(x)\\) для одного \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=f(x)\\) для одного \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(f(-x)=f(x)\\) для всіх \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=f(x)\\) для всіх \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(f(-x)=\\frac{1}{f(x)}\\) для всіх ненульових \\(f(x)\\)",
                "textHtml": "<p>\\(f(-x)=\\frac{1}{f(x)}\\) для всіх ненульових \\(f(x)\\)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Парність означає рівність значень у протилежних аргументах для всієї області. Симетричність забезпечує наявність обох аргументів. Джерело: PDF с. 8.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:01.05",
            "sourceCardId": "01.05",
            "sourceReference": "ДЖЕРЕЛО 01.05; PDF с. 8.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Яка умова визначає непарну функцію на симетричній відносно нуля області D(f)?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(f(-x)=-f(x)\\) для всіх \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=-f(x)\\) для всіх \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(f(-x)=f(x)+x\\) для всіх \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=f(x)+x\\) для всіх \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(f(-x)=-f(x)\\) для одного \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=-f(x)\\) для одного \\(x\\in D(f)\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(f(-x)=f(x)\\) для всіх \\(x\\in D(f)\\)",
                "textHtml": "<p>\\(f(-x)=f(x)\\) для всіх \\(x\\in D(f)\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "За непарності зміна знака аргументу змінює знак значення. Рівність має виконуватися для кожного допустимого аргументу. Джерело: PDF с. 8.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:01.06",
            "sourceCardId": "01.06",
            "sourceReference": "ДЖЕРЕЛО 01.06; PDF с. 8.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Яку симетрію гарантує парність функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Відносно прямої $y = x$",
                "textHtml": "<p>Відносно прямої $y = x$</p>"
              },
              {
                "key": "Б",
                "text": "Відносно осі ординат",
                "textHtml": "<p>Відносно осі ординат</p>"
              },
              {
                "key": "В",
                "text": "Відносно осі абсцис",
                "textHtml": "<p>Відносно осі абсцис</p>"
              },
              {
                "key": "Г",
                "text": "Відносно початку координат",
                "textHtml": "<p>Відносно початку координат</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Значення у протилежних аргументах однакові. Відповідні точки мають протилежні абсциси й однакові ординати — це симетрія відносно Oy. Джерело: PDF с. 8.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:01.07",
            "sourceCardId": "01.07",
            "sourceReference": "ДЖЕРЕЛО 01.07; PDF с. 9.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_01_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§1. Найбільше і найменше значення функції. Парні та непарні функції",
            "questionHtml": "<p>Яку симетрію гарантує непарність функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Осьову симетрію відносно осі абсцис",
                "textHtml": "<p>Осьову симетрію відносно осі абсцис</p>"
              },
              {
                "key": "Б",
                "text": "Осьову симетрію відносно прямої $y = x$",
                "textHtml": "<p>Осьову симетрію відносно прямої $y = x$</p>"
              },
              {
                "key": "В",
                "text": "Осьову симетрію відносно осі ординат",
                "textHtml": "<p>Осьову симетрію відносно осі ординат</p>"
              },
              {
                "key": "Г",
                "text": "Центральну симетрію відносно початку координат",
                "textHtml": "<p>Центральну симетрію відносно початку координат</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У протилежних аргументах значення також протилежні. Обидві координати змінюють знак, тому графік центрально симетричний відносно (0; 0). Джерело: PDF с. 9.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-02",
        "label": "§2. Степенева функція з натуральним показником",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:02.01",
            "sourceCardId": "02.01",
            "sourceReference": "ДЖЕРЕЛО 02.01; PDF с. 13.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Яка формула задає степеневу функцію з натуральним показником n?</p>",
            "options": [
              {
                "key": "А",
                "text": "$y = n$ˣ$, n \\in \\mathbb{N}$",
                "textHtml": "<p>$y = n$ˣ$, n \\in \\mathbb{N}$</p>"
              },
              {
                "key": "Б",
                "text": "$y = x^{n}, n \\in \\mathbb{N}$",
                "textHtml": "<p>$y = x^{n}, n \\in \\mathbb{N}$</p>"
              },
              {
                "key": "В",
                "text": "$y = nx, n \\in \\mathbb{N}$, для довільного n",
                "textHtml": "<p>$y = nx, n \\in \\mathbb{N}$, для довільного n</p>"
              },
              {
                "key": "Г",
                "text": "$y = x + n, n \\in \\mathbb{N}$",
                "textHtml": "<p>$y = x + n, n \\in \\mathbb{N}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У степеневій функції змінна є основою степеня, а натуральний показник сталий. Натуральний степінь має зміст для всіх дійсних аргументів. Джерело: PDF с. 13.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.a",
            "sourceCardId": "02.02.a",
            "sourceReference": "ДЖЕРЕЛО 02.02.a; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Область визначення функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Б",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Натуральний степінь визначений для додатних, від’ємних аргументів і нуля. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.b",
            "sourceCardId": "02.02.b",
            "sourceReference": "ДЖЕРЕЛО 02.02.b; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Область значень функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Г",
                "text": "\\((-\\infty;0]\\)",
                "textHtml": "<p>\\((-\\infty;0]\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Парний степінь невід’ємний, дорівнює нулю при $x = 0$ і може набувати кожного додатного значення. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.c",
            "sourceCardId": "02.02.c",
            "sourceReference": "ДЖЕРЕЛО 02.02.c; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Нулі функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              },
              {
                "key": "Б",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              },
              {
                "key": "В",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              },
              {
                "key": "Г",
                "text": "Кожне $x \\in \\mathbb{R}$ є нулем",
                "textHtml": "<p>Кожне $x \\in \\mathbb{R}$ є нулем</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Натуральний степінь числа дорівнює нулю тоді й лише тоді, коли основа нульова. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.d",
            "sourceCardId": "02.02.d",
            "sourceReference": "ДЖЕРЕЛО 02.02.d; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Знак значень функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Має знак, протилежний аргументу при $x \\ne 0$",
                "textHtml": "<p>Має знак, протилежний аргументу при $x \\ne 0$</p>"
              },
              {
                "key": "Б",
                "text": "Має знак аргументу при $x \\ne 0$",
                "textHtml": "<p>Має знак аргументу при $x \\ne 0$</p>"
              },
              {
                "key": "В",
                "text": "Додатна при $x \\ne 0$",
                "textHtml": "<p>Додатна при $x \\ne 0$</p>"
              },
              {
                "key": "Г",
                "text": "Від’ємна при $x \\ne 0$",
                "textHtml": "<p>Від’ємна при $x \\ne 0$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Парна кількість від’ємних множників дає додатний добуток. При $x = 0$ значення нульове. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.e",
            "sourceCardId": "02.02.e",
            "sourceReference": "ДЖЕРЕЛО 02.02.e; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Парність функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "Б",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              },
              {
                "key": "В",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "Г",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Для парного n маємо $(-x)^{n}=x^{n}$ для кожного дійсного x; тому відповідна степенева функція має парність. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:02.02.f",
            "sourceCardId": "02.02.f",
            "sourceReference": "ДЖЕРЕЛО 02.02.f; PDF с. 13, 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Монотонність функції $y = x^{n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Спадає на \\((-\\infty;0]\\), зростає на \\([0;+\\infty)\\)",
                "textHtml": "<p>Спадає на \\((-\\infty;0]\\), зростає на \\([0;+\\infty)\\)</p>"
              },
              {
                "key": "Б",
                "text": "Зростає на \\((-\\infty;0]\\), спадає на \\([0;+\\infty)\\)",
                "textHtml": "<p>Зростає на \\((-\\infty;0]\\), спадає на \\([0;+\\infty)\\)</p>"
              },
              {
                "key": "В",
                "text": "Спадає на всій $\\mathbb{R}$",
                "textHtml": "<p>Спадає на всій $\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "Зростає на всій $\\mathbb{R}$",
                "textHtml": "<p>Зростає на всій $\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Зі збільшенням від’ємного аргументу його модуль зменшується, а на невід’ємній півосі — збільшується. Парний степінь відповідно спадає й зростає. Джерело: PDF с. 13,14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.a",
            "sourceCardId": "02.03.a",
            "sourceReference": "ДЖЕРЕЛО 02.03.a; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Область визначення функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Будь-яке дійсне число можна піднести до натурального степеня. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.b",
            "sourceCardId": "02.03.b",
            "sourceReference": "ДЖЕРЕЛО 02.03.b; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Область значень функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Непарний степінь набуває від’ємних, нульового та додатних значень; кожне дійсне значення досягається. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.c",
            "sourceCardId": "02.03.c",
            "sourceReference": "ДЖЕРЕЛО 02.03.c; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Нулі функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              },
              {
                "key": "Б",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              },
              {
                "key": "В",
                "text": "Кожне $x \\in \\mathbb{R}$ є нулем",
                "textHtml": "<p>Кожне $x \\in \\mathbb{R}$ є нулем</p>"
              },
              {
                "key": "Г",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Рівність $x^{n} = 0$ за натурального n еквівалентна $x = 0$. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.d",
            "sourceCardId": "02.03.d",
            "sourceReference": "ДЖЕРЕЛО 02.03.d; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Знак значень функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Додатна при $x < 0$, від’ємна при $x > 0$",
                "textHtml": "<p>Додатна при $x &lt; 0$, від’ємна при $x &gt; 0$</p>"
              },
              {
                "key": "Б",
                "text": "Від’ємна при кожному $x \\ne 0$",
                "textHtml": "<p>Від’ємна при кожному $x \\ne 0$</p>"
              },
              {
                "key": "В",
                "text": "Від’ємна при $x < 0$, додатна при $x > 0$",
                "textHtml": "<p>Від’ємна при $x &lt; 0$, додатна при $x &gt; 0$</p>"
              },
              {
                "key": "Г",
                "text": "Додатна при кожному $x \\ne 0$",
                "textHtml": "<p>Додатна при кожному $x \\ne 0$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Непарна кількість від’ємних множників зберігає від’ємний знак, а степінь додатного числа додатний. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.e",
            "sourceCardId": "02.03.e",
            "sourceReference": "ДЖЕРЕЛО 02.03.e; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Парність функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Б",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              },
              {
                "key": "В",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "Г",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Для непарного n маємо $(-x)^{n}=-x^{n}$ для кожного дійсного x; отже значення функції змінює знак разом із аргументом. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:02.03.f",
            "sourceCardId": "02.03.f",
            "sourceReference": "ДЖЕРЕЛО 02.03.f; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Монотонність функції $y = x^{n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Зростає на всій $\\mathbb{R}$",
                "textHtml": "<p>Зростає на всій $\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "Спадає на всій $\\mathbb{R}$",
                "textHtml": "<p>Спадає на всій $\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "Зростає на \\((-\\infty;0]\\), спадає на \\([0;+\\infty)\\)",
                "textHtml": "<p>Зростає на \\((-\\infty;0]\\), спадає на \\([0;+\\infty)\\)</p>"
              },
              {
                "key": "Г",
                "text": "Спадає на \\((-\\infty;0]\\), зростає на \\([0;+\\infty)\\)",
                "textHtml": "<p>Спадає на \\((-\\infty;0]\\), зростає на \\([0;+\\infty)\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Якщо $x_{1}<x_{2}$ і n непарне натуральне, то $x_{1}^{n}<x_{2}^{n}$; це також справджується при $n=1$, коли функція є $y=x$.\n\n--- Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 14,
            "externalId": "mathematics-merzlyak-standard-2018:02.04",
            "sourceCardId": "02.04",
            "sourceReference": "ДЖЕРЕЛО 02.04; PDF с. 14, 15.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_02_ТЕСТИ_14.md",
            "type": "single",
            "topic": "§2. Степенева функція з натуральним показником",
            "questionHtml": "<p>Яке твердження правильно описує графік $y=x^{n}$, якщо n — парне натуральне число?</p>",
            "options": [
              {
                "key": "А",
                "text": "Він симетричний відносно осі ординат, має область значень $[0,+\\infty)$, спадає до нуля зліва та зростає справа.",
                "textHtml": "<p>Він симетричний відносно осі ординат, має область значень $[0,+\\infty)$, спадає до нуля зліва та зростає справа.</p>"
              },
              {
                "key": "Б",
                "text": "Він симетричний відносно початку координат і набуває всіх дійсних значень.",
                "textHtml": "<p>Він симетричний відносно початку координат і набуває всіх дійсних значень.</p>"
              },
              {
                "key": "В",
                "text": "Він визначений лише при $x>0$ і має область значень $(0,+\\infty)$.",
                "textHtml": "<p>Він визначений лише при $x&gt;0$ і має область значень $(0,+\\infty)$.</p>"
              },
              {
                "key": "Г",
                "text": "Він строго зростає на всій числовій прямій.",
                "textHtml": "<p>Він строго зростає на всій числовій прямій.</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Для парного n маємо $(-x)^{n}=x^{n}$, тому функція парна. Її область значень — $[0,+\\infty)$; вона спадає на $(-\\infty,0]$ і зростає на $[0,+\\infty)$. Джерело: PDF с. 14,15.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-03",
        "label": "§3. Степенева функція із цілим показником",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:03.01",
            "sourceCardId": "03.01",
            "sourceReference": "ДЖЕРЕЛО 03.01; PDF с. 17.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Яка умова на показник відповідає означенню степеневої функції із цілим показником?</p>",
            "options": [
              {
                "key": "А",
                "text": "$y = x^{n}, n \\in \\mathbb{R}$ без обмеження цілісності",
                "textHtml": "<p>$y = x^{n}, n \\in \\mathbb{R}$ без обмеження цілісності</p>"
              },
              {
                "key": "Б",
                "text": "$y = x^{n}, n \\in \\mathbb{N}$ без інших цілих показників",
                "textHtml": "<p>$y = x^{n}, n \\in \\mathbb{N}$ без інших цілих показників</p>"
              },
              {
                "key": "В",
                "text": "$y = x^{n}, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$y = x^{n}, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$y = n$ˣ$, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$y = n$ˣ$, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Цілі показники охоплюють додатні, від’ємні числа та нуль. Область визначення залежить від випадку показника. Джерело: PDF с. 17.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:03.02",
            "sourceCardId": "03.02",
            "sourceReference": "ДЖЕРЕЛО 03.02; PDF с. 17.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Яка фігура є графіком $y = x^{0}$ у цьому підручнику?</p>",
            "options": [
              {
                "key": "А",
                "text": "Пряма $x = 1$ з вилученою точкою (1; 0)",
                "textHtml": "<p>Пряма $x = 1$ з вилученою точкою (1; 0)</p>"
              },
              {
                "key": "Б",
                "text": "Уся пряма $y = 1$ без вилучених точок",
                "textHtml": "<p>Уся пряма $y = 1$ без вилучених точок</p>"
              },
              {
                "key": "В",
                "text": "Пряма $y = 0$ з вилученою точкою (0; 0)",
                "textHtml": "<p>Пряма $y = 0$ з вилученою точкою (0; 0)</p>"
              },
              {
                "key": "Г",
                "text": "Пряма $y = 1$ з вилученою точкою (0; 1)",
                "textHtml": "<p>Пряма $y = 1$ з вилученою точкою (0; 1)</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Нульовий степінь ненульового числа дорівнює одиниці. Оскільки $x = 0$ не входить до області визначення, на горизонтальній прямій вилучено одну точку. Джерело: PDF с. 17.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.a",
            "sourceCardId": "03.03.a",
            "sourceReference": "ДЖЕРЕЛО 03.03.a; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Область визначення функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "За парного n знаменник $x^{n}$ додатний для будь-якого $x\\ne0$; при $x=0$ вираз $\\frac{1}{x^{n}}$ не визначений. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.b",
            "sourceCardId": "03.03.b",
            "sourceReference": "ДЖЕРЕЛО 03.03.b; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Область значень функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Б",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Оскільки n парне, для кожного $x\\ne0$ маємо $(-x)^{-n}=x^{-n}$. Протилежні допустимі аргументи дають однакові значення, тому функція парна. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.c",
            "sourceCardId": "03.03.c",
            "sourceReference": "ДЖЕРЕЛО 03.03.c; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Нулі функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              },
              {
                "key": "Б",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              },
              {
                "key": "В",
                "text": "Кожне $x \\ne 0$ є нулем",
                "textHtml": "<p>Кожне $x \\ne 0$ є нулем</p>"
              },
              {
                "key": "Г",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "За парного n і ненульового x маємо $x^{n}>0$, тому обернене число $\\frac{1}{x^{n}}$ додатне й не може дорівнювати нулю. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.d",
            "sourceCardId": "03.03.d",
            "sourceReference": "ДЖЕРЕЛО 03.03.d; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Знак значень функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Має знак, протилежний аргументу при $x \\ne 0$",
                "textHtml": "<p>Має знак, протилежний аргументу при $x \\ne 0$</p>"
              },
              {
                "key": "Б",
                "text": "Має знак аргументу при $x \\ne 0$",
                "textHtml": "<p>Має знак аргументу при $x \\ne 0$</p>"
              },
              {
                "key": "В",
                "text": "Від’ємна при $x \\ne 0$",
                "textHtml": "<p>Від’ємна при $x \\ne 0$</p>"
              },
              {
                "key": "Г",
                "text": "Додатна при $x \\ne 0$",
                "textHtml": "<p>Додатна при $x \\ne 0$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Парний степінь кожного ненульового x додатний; обернене до нього число також додатне. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.e",
            "sourceCardId": "03.03.e",
            "sourceReference": "ДЖЕРЕЛО 03.03.e; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Парність функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "Б",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "В",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Г",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Оскільки n парне, для кожного $x\\ne0$ маємо $(-x)^{-n}=x^{-n}$. Протилежні допустимі аргументи дають однакове значення, тому функція парна. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:03.03.f",
            "sourceCardId": "03.03.f",
            "sourceReference": "ДЖЕРЕЛО 03.03.f; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Монотонність функції $y = x^{-n}$, якщо n — парне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Зростає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)",
                "textHtml": "<p>Зростає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "Б",
                "text": "Зростає на \\((-\\infty;0)\\), спадає на \\((0;+\\infty)\\)",
                "textHtml": "<p>Зростає на \\((-\\infty;0)\\), спадає на \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "В",
                "text": "Спадає на \\((-\\infty;0)\\), зростає на \\((0;+\\infty)\\)",
                "textHtml": "<p>Спадає на \\((-\\infty;0)\\), зростає на \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "Г",
                "text": "Спадає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)",
                "textHtml": "<p>Спадає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "На від’ємній півосі наближення x до нуля зліва зменшує \\(x^{n}\\) і збільшує \\(\\frac{1}{x^{n}}\\); на додатній півосі збільшення \\(x^{n}\\) зменшує обернену величину. Отже, функція зростає на \\((-\\infty;0)\\) і спадає на \\((0;+\\infty)\\). Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.a",
            "sourceCardId": "03.04.a",
            "sourceReference": "ДЖЕРЕЛО 03.04.a; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Область визначення функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "За непарного n степінь $x^{n}$ існує і для від’ємних x; у дробі $\\frac{1}{x^{n}}$ заборонено лише нульовий знаменник. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.b",
            "sourceCardId": "03.04.b",
            "sourceReference": "ДЖЕРЕЛО 03.04.b; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Область значень функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Для непарного n знак степеня змінюється разом зі знаком x, тому $(-x)^{-n}=-x^{-n}$. Область визначення виключає лише нуль і симетрична відносно нього, отже функція непарна. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.c",
            "sourceCardId": "03.04.c",
            "sourceReference": "ДЖЕРЕЛО 03.04.c; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Нулі функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              },
              {
                "key": "Б",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              },
              {
                "key": "В",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              },
              {
                "key": "Г",
                "text": "Кожне $x \\ne 0$ є нулем",
                "textHtml": "<p>Кожне $x \\ne 0$ є нулем</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Для непарного n знак $\\frac{1}{x^{n}}$ залежить від x, але чисельник дробу дорівнює 1, тож нулів функція не має. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.d",
            "sourceCardId": "03.04.d",
            "sourceReference": "ДЖЕРЕЛО 03.04.d; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Знак значень функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємна при всіх $x \\ne 0$",
                "textHtml": "<p>Від’ємна при всіх $x \\ne 0$</p>"
              },
              {
                "key": "Б",
                "text": "Додатна при $x < 0$, від’ємна при $x > 0$",
                "textHtml": "<p>Додатна при $x &lt; 0$, від’ємна при $x &gt; 0$</p>"
              },
              {
                "key": "В",
                "text": "Від’ємна при $x < 0$, додатна при $x > 0$",
                "textHtml": "<p>Від’ємна при $x &lt; 0$, додатна при $x &gt; 0$</p>"
              },
              {
                "key": "Г",
                "text": "Додатна при всіх $x \\ne 0$",
                "textHtml": "<p>Додатна при всіх $x \\ne 0$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Непарний степінь зберігає знак основи, і обернення не змінює його: значення від’ємні при $x<0$ та додатні при $x>0$. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.e",
            "sourceCardId": "03.04.e",
            "sourceReference": "ДЖЕРЕЛО 03.04.e; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Парність функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Б",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              },
              {
                "key": "В",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "Г",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Для непарного n маємо $(-x)^{-n}=-x^{-n}$ при $x\\ne0$. Область визначення виключає нуль і є симетричною відносно нього, отже функція непарна. Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 14,
            "externalId": "mathematics-merzlyak-standard-2018:03.04.f",
            "sourceCardId": "03.04.f",
            "sourceReference": "ДЖЕРЕЛО 03.04.f; PDF с. 17, 18, 19, 20.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Монотонність функції $y = x^{-n}$, якщо n — непарне натуральне число:</p>",
            "options": [
              {
                "key": "А",
                "text": "Зростає на \\((-\\infty;0)\\), спадає на \\((0;+\\infty)\\)",
                "textHtml": "<p>Зростає на \\((-\\infty;0)\\), спадає на \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "Б",
                "text": "Спадає на \\((-\\infty;0)\\), зростає на \\((0;+\\infty)\\)",
                "textHtml": "<p>Спадає на \\((-\\infty;0)\\), зростає на \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "В",
                "text": "Зростає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)",
                "textHtml": "<p>Зростає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)</p>"
              },
              {
                "key": "Г",
                "text": "Спадає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)",
                "textHtml": "<p>Спадає на кожному з проміжків \\((-\\infty;0)\\) і \\((0;+\\infty)\\)</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "На додатній півосі збільшення знаменника зменшує обернену величину. На від’ємній півосі за парного n функція зростає, за непарного — спадає. Монотонність установлюють окремо на кожному проміжку, нуль виключено.\n\n--- Джерело: PDF с. 17,18,19,20.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 15,
            "externalId": "mathematics-merzlyak-standard-2018:03.05",
            "sourceCardId": "03.05",
            "sourceReference": "ДЖЕРЕЛО 03.05; PDF с. 18, 19.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_03_ТЕСТИ_15.md",
            "type": "single",
            "topic": "§3. Степенева функція із цілим показником",
            "questionHtml": "<p>Які властивості має графік $y=x^{-n}$, якщо n — непарне натуральне число?</p>",
            "options": [
              {
                "key": "А",
                "text": "Функція визначена також при $x=0$ і проходить через початок координат.",
                "textHtml": "<p>Функція визначена також при $x=0$ і проходить через початок координат.</p>"
              },
              {
                "key": "Б",
                "text": "Функція непарна, її гілки лежать у I та III чвертях, і вона спадає на $(-\\infty,0)$ та $(0,+\\infty)$.",
                "textHtml": "<p>Функція непарна, її гілки лежать у I та III чвертях, і вона спадає на $(-\\infty,0)$ та $(0,+\\infty)$.</p>"
              },
              {
                "key": "В",
                "text": "Функція парна, додатна на обох проміжках області визначення та має гілки в I і II чвертях.",
                "textHtml": "<p>Функція парна, додатна на обох проміжках області визначення та має гілки в I і II чвертях.</p>"
              },
              {
                "key": "Г",
                "text": "Функція зростає на обох проміжках області визначення і набуває лише додатних значень.",
                "textHtml": "<p>Функція зростає на обох проміжках області визначення і набуває лише додатних значень.</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Для непарного n функція $x^{-n}=\\frac{1}{x^{n}}$ непарна, від’ємна при $x<0$ і додатна при $x>0$. Вона спадає на кожному з проміжків області визначення, тому гілки лежать у I та III чвертях. Джерело: PDF с. 18,19.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-04",
        "label": "§4. Означення кореня n-го степеня",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:04.01",
            "sourceCardId": "04.01",
            "sourceReference": "ДЖЕРЕЛО 04.01; PDF с. 21, 22, 23.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Що означає, що b є коренем n-го степеня з a, де $n \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{b}{n}= a$",
                "textHtml": "<p>$\\frac{b}{n}= a$</p>"
              },
              {
                "key": "Б",
                "text": "$a^{n} = b$",
                "textHtml": "<p>$a^{n} = b$</p>"
              },
              {
                "key": "В",
                "text": "$nb = a$",
                "textHtml": "<p>$nb = a$</p>"
              },
              {
                "key": "Г",
                "text": "$b^{n} = a$",
                "textHtml": "<p>$b^{n} = a$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Означення пов’язує корінь із піднесенням до степеня: піднесення b до n повинне дати підкореневе число a. Джерело: PDF с. 21,22,23.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:04.02",
            "sourceCardId": "04.02",
            "sourceReference": "ДЖЕРЕЛО 04.02; PDF с. 22, 25.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Для яких дійсних a існує корінь $(2k+1)$-го степеня з a, якщо $k \\in \\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Лише для $a \\ge 0$",
                "textHtml": "<p>Лише для $a \\ge 0$</p>"
              },
              {
                "key": "Б",
                "text": "Для всіх $a \\in \\mathbb{R}$",
                "textHtml": "<p>Для всіх $a \\in \\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "Лише для $a > 0$",
                "textHtml": "<p>Лише для $a &gt; 0$</p>"
              },
              {
                "key": "Г",
                "text": "Лише для $a \\ne 0$",
                "textHtml": "<p>Лише для $a \\ne 0$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Непарний степінь може дорівнювати будь-якому дійсному числу. Тому непарний корінь існує для від’ємних, нульового й додатних підкореневих значень. Джерело: PDF с. 22,25.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:04.03",
            "sourceCardId": "04.03",
            "sourceReference": "ДЖЕРЕЛО 04.03; PDF с. 23.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Які умови визначають арифметичний корінь n-го степеня b з невід’ємного a?</p>",
            "options": [
              {
                "key": "А",
                "text": "$b > 0$ і $b^{n} = a$ для всіх $a \\ge 0$",
                "textHtml": "<p>$b &gt; 0$ і $b^{n} = a$ для всіх $a \\ge 0$</p>"
              },
              {
                "key": "Б",
                "text": "$b \\ge 0$ і $b^{n} = a$",
                "textHtml": "<p>$b \\ge 0$ і $b^{n} = a$</p>"
              },
              {
                "key": "В",
                "text": "$b \\ge 0$ і $a^{n} = b$",
                "textHtml": "<p>$b \\ge 0$ і $a^{n} = b$</p>"
              },
              {
                "key": "Г",
                "text": "$b \\le 0$ і $b^{n} = a$",
                "textHtml": "<p>$b \\le 0$ і $b^{n} = a$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Невід’ємність відрізняє арифметичний корінь від будь-якого кореня рівняння. При $a = 0$ арифметичний корінь також дорівнює нулю. Джерело: PDF с. 23.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:04.04",
            "sourceCardId": "04.04",
            "sourceReference": "ДЖЕРЕЛО 04.04; PDF с. 23, 25.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>За якої умови існує дійсний арифметичний корінь 2k-го степеня з a, де $k \\in \\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a > 0$",
                "textHtml": "<p>$a &gt; 0$</p>"
              },
              {
                "key": "Б",
                "text": "$a \\in \\mathbb{R}$ без обмежень",
                "textHtml": "<p>$a \\in \\mathbb{R}$ без обмежень</p>"
              },
              {
                "key": "В",
                "text": "$a \\ge 0$",
                "textHtml": "<p>$a \\ge 0$</p>"
              },
              {
                "key": "Г",
                "text": "$a \\ne 0$",
                "textHtml": "<p>$a \\ne 0$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Парний степінь дійсного числа не може бути від’ємним. При нульовому підкореневому числі корінь існує й дорівнює нулю. Джерело: PDF с. 23,25.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.a",
            "sourceCardId": "04.05.a",
            "sourceReference": "ДЖЕРЕЛО 04.05.a; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Область визначення функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Корінь непарного степеня визначений для від’ємних, нульових і додатних підкореневих чисел, отже x може бути будь-яким дійсним. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.b",
            "sourceCardId": "04.05.b",
            "sourceReference": "ДЖЕРЕЛО 04.05.b; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Область значень функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Б",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Для кожного дійсного y можна взяти $x=y^{n}$; тоді $\\sqrt[n]{x}=y$, тому функція набуває всіх дійсних значень. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.c",
            "sourceCardId": "04.05.c",
            "sourceReference": "ДЖЕРЕЛО 04.05.c; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Нулі функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Кожен допустимий x є нулем",
                "textHtml": "<p>Кожен допустимий x є нулем</p>"
              },
              {
                "key": "Б",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              },
              {
                "key": "В",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              },
              {
                "key": "Г",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Непарний корінь дорівнює нулю тоді й лише тоді, коли підкореневе число x дорівнює нулю. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.d",
            "sourceCardId": "04.05.d",
            "sourceReference": "ДЖЕРЕЛО 04.05.d; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Знак значень функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємна при $x = 0$",
                "textHtml": "<p>Від’ємна при $x = 0$</p>"
              },
              {
                "key": "Б",
                "text": "Від’ємна при $x < 0$, додатна при $x > 0$",
                "textHtml": "<p>Від’ємна при $x &lt; 0$, додатна при $x &gt; 0$</p>"
              },
              {
                "key": "В",
                "text": "Додатна при $x = 0$",
                "textHtml": "<p>Додатна при $x = 0$</p>"
              },
              {
                "key": "Г",
                "text": "Від’ємна при $x > 0$",
                "textHtml": "<p>Від’ємна при $x &gt; 0$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Непарний корінь має знак підкореневого числа: від’ємний при $x<0$ і додатний при $x>0$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.e",
            "sourceCardId": "04.05.e",
            "sourceReference": "ДЖЕРЕЛО 04.05.e; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Парність функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Б",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "В",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "Г",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Для кожного дійсного x непарний корінь із -x дорівнює числу, протилежному кореню з x. Це виконує умову непарності на всій області $\\mathbb{R}$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.f",
            "sourceCardId": "04.05.f",
            "sourceReference": "ДЖЕРЕЛО 04.05.f; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Монотонність функції $y = \\sqrt[n]{x}$, якщо n — непарне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Стала на всій області визначення",
                "textHtml": "<p>Стала на всій області визначення</p>"
              },
              {
                "key": "Б",
                "text": "Спадає на всій області визначення",
                "textHtml": "<p>Спадає на всій області визначення</p>"
              },
              {
                "key": "В",
                "text": "Зростає на всій області визначення",
                "textHtml": "<p>Зростає на всій області визначення</p>"
              },
              {
                "key": "Г",
                "text": "Зростає до $x = 1$, далі спадає",
                "textHtml": "<p>Зростає до $x = 1$, далі спадає</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Функція $x\\mapsto x^{n}$ з непарним n зростає на R, тому обернена до неї функція кореня також зростає. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:04.05.g",
            "sourceCardId": "04.05.g",
            "sourceReference": "ДЖЕРЕЛО 04.05.g; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Яке твердження правильно описує $y=\\sqrt[n]{x}$ для непарного натурального $n&gt;1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Області визначення й значень — $[0,+\\infty)$; функція не є парною і зростає.",
                "textHtml": "<p>Області визначення й значень — $[0,+\\infty)$; функція не є парною і зростає.</p>"
              },
              {
                "key": "Б",
                "text": "Області визначення й значень — $\\mathbb{R}$; функція непарна і спадає.",
                "textHtml": "<p>Області визначення й значень — $\\mathbb{R}$; функція непарна і спадає.</p>"
              },
              {
                "key": "В",
                "text": "Області визначення й значень — $\\mathbb{R}$; функція непарна і зростає.",
                "textHtml": "<p>Області визначення й значень — $\\mathbb{R}$; функція непарна і зростає.</p>"
              },
              {
                "key": "Г",
                "text": "Область визначення — $(0,+\\infty)$, область значень — $\\mathbb{R}\\setminus\\{0\\}$; функція непарна.",
                "textHtml": "<p>Область визначення — $(0,+\\infty)$, область значень — $\\mathbb{R}\\setminus\\{0\\}$; функція непарна.</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "За непарного показника корінь визначений для кожного дійсного x і набуває всіх дійсних значень. Він є непарною зростаючою функцією.\n\n--- Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.a",
            "sourceCardId": "04.06.a",
            "sourceReference": "ДЖЕРЕЛО 04.06.a; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Область визначення функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Арифметичний корінь парного степеня є дійсним лише за невід’ємного підкореневого числа, тому x має бути не меншим від нуля. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.b",
            "sourceCardId": "04.06.b",
            "sourceReference": "ДЖЕРЕЛО 04.06.b; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Область значень функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "В",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Арифметичний корінь парного степеня невід’ємний; будь-яке $y\\ge0$ досягається при $x=y^{n}$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 14,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.c",
            "sourceCardId": "04.06.c",
            "sourceReference": "ДЖЕРЕЛО 04.06.c; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Нулі функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Нулів немає",
                "textHtml": "<p>Нулів немає</p>"
              },
              {
                "key": "Б",
                "text": "Єдиний нуль $x = 0$",
                "textHtml": "<p>Єдиний нуль $x = 0$</p>"
              },
              {
                "key": "В",
                "text": "Нулі $x =$ -1 і $x = 1$",
                "textHtml": "<p>Нулі $x =$ -1 і $x = 1$</p>"
              },
              {
                "key": "Г",
                "text": "Кожен допустимий x є нулем",
                "textHtml": "<p>Кожен допустимий x є нулем</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "На області $x\\ge0$ арифметичний корінь парного степеня дорівнює нулю тільки при $x=0$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 15,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.d",
            "sourceCardId": "04.06.d",
            "sourceReference": "ДЖЕРЕЛО 04.06.d; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Знак значень функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємна при $x > 0$",
                "textHtml": "<p>Від’ємна при $x &gt; 0$</p>"
              },
              {
                "key": "Б",
                "text": "Додатна при $x = 0$",
                "textHtml": "<p>Додатна при $x = 0$</p>"
              },
              {
                "key": "В",
                "text": "Від’ємна при $x = 0$",
                "textHtml": "<p>Від’ємна при $x = 0$</p>"
              },
              {
                "key": "Г",
                "text": "Додатна при $x > 0$",
                "textHtml": "<p>Додатна при $x &gt; 0$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Парний корінь визначений лише при $x\\ge0$; він додатний для $x>0$ і нульовий при $x=0$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 16,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.e",
            "sourceCardId": "04.06.e",
            "sourceReference": "ДЖЕРЕЛО 04.06.e; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Парність функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "Б",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "В",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "Г",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Непарний корінь має симетричну область $\\mathbb{R}$ і протилежні значення у протилежних аргументах. Область парного кореня $[0; +\\infty)$ несиметрична відносно нуля. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 17,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.f",
            "sourceCardId": "04.06.f",
            "sourceReference": "ДЖЕРЕЛО 04.06.f; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Монотонність функції $y = \\sqrt[n]{x}$, якщо n — парне натуральне число, $n &gt; 1$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Стала на всій області визначення",
                "textHtml": "<p>Стала на всій області визначення</p>"
              },
              {
                "key": "Б",
                "text": "Зростає на всій області визначення",
                "textHtml": "<p>Зростає на всій області визначення</p>"
              },
              {
                "key": "В",
                "text": "Спадає на всій області визначення",
                "textHtml": "<p>Спадає на всій області визначення</p>"
              },
              {
                "key": "Г",
                "text": "Зростає до $x = 1$, далі спадає",
                "textHtml": "<p>Зростає до $x = 1$, далі спадає</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "На $[0,+\\infty)$ функція $x\\mapsto x^{n}$ з парним n зростає; її обернена функція кореня зберігає цей порядок.\n\n--- Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 18,
            "externalId": "mathematics-merzlyak-standard-2018:04.06.g",
            "sourceCardId": "04.06.g",
            "sourceReference": "ДЖЕРЕЛО 04.06.g; PDF с. 24.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_04_ТЕСТИ_18.md",
            "type": "single",
            "topic": "§4. Означення кореня n-го степеня",
            "questionHtml": "<p>Які області визначення й значень має функція $y=\\sqrt[2k]{x}$, де $k\\in\\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Область визначення — $\\mathbb{R}$, область значень — $\\mathbb{R}$; функція непарна і зростає.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}$, область значень — $\\mathbb{R}$; функція непарна і зростає.</p>"
              },
              {
                "key": "Б",
                "text": "Область визначення — $[0,+\\infty)$, область значень — $\\mathbb{R}$; функція зростає.",
                "textHtml": "<p>Область визначення — $[0,+\\infty)$, область значень — $\\mathbb{R}$; функція зростає.</p>"
              },
              {
                "key": "В",
                "text": "Область визначення — $\\mathbb{R}$, область значень — $[0,+\\infty)$; функція парна.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}$, область значень — $[0,+\\infty)$; функція парна.</p>"
              },
              {
                "key": "Г",
                "text": "Області визначення й значень — $[0,+\\infty)$; функція зростає, має нуль при $x=0$ і додатна при $x>0$.",
                "textHtml": "<p>Області визначення й значень — $[0,+\\infty)$; функція зростає, має нуль при $x=0$ і додатна при $x&gt;0$.</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Арифметичний корінь парного степеня існує для невід’ємного підкореневого числа й сам невід’ємний. Функція зростає на $[0,+\\infty)$, тому обидві її області дорівнюють $[0,+\\infty)$. Джерело: PDF с. 24.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-05",
        "label": "§5. Властивості кореня n-го степеня",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:05.01.a",
            "sourceCardId": "05.01.a",
            "sourceReference": "ДЖЕРЕЛО 05.01.a; PDF с. 27, 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Чому дорівнює корінь $(2k+1)$-го степеня з $a^{2k+1}$, якщо $a \\in \\mathbb{R}$ і $k \\in \\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "-a",
                "textHtml": "<p>-a</p>"
              },
              {
                "key": "Б",
                "text": "$\\left|a\\right|$",
                "textHtml": "<p>$\\left|a\\right|$</p>"
              },
              {
                "key": "В",
                "text": "a",
                "textHtml": "<p>a</p>"
              },
              {
                "key": "Г",
                "text": "$a^{2}$",
                "textHtml": "<p>$a^{2}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Число a при піднесенні до степеня $2k+1$ дає підкореневий вираз. Оскільки непарний корінь єдиний, результатом є a. Джерело: PDF с. 27,28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:05.01.b",
            "sourceCardId": "05.01.b",
            "sourceReference": "ДЖЕРЕЛО 05.01.b; PDF с. 27, 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Чому дорівнює арифметичний корінь 2k-го степеня з $a^{2k}$, якщо $a \\in \\mathbb{R}$ і $k \\in \\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "-a",
                "textHtml": "<p>-a</p>"
              },
              {
                "key": "Б",
                "text": "a",
                "textHtml": "<p>a</p>"
              },
              {
                "key": "В",
                "text": "$\\left|a\\right|$",
                "textHtml": "<p>$\\left|a\\right|$</p>"
              },
              {
                "key": "Г",
                "text": "$a^{2}$",
                "textHtml": "<p>$a^{2}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Модуль невід’ємний і його 2k-й степінь дорівнює $a^{2k}$. Саме ці дві умови визначають арифметичний корінь. Джерело: PDF с. 27,28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:05.02",
            "sourceCardId": "05.02",
            "sourceReference": "ДЖЕРЕЛО 05.02; PDF с. 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Яка рівність виражає правило «корінь із добутку» за умов $a \\ge 0, b \\ge 0, n \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt[n]{ab} =\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
                "textHtml": "<p>$\\sqrt[n]{ab} =\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
                "textHtml": "<p>$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$</p>"
              },
              {
                "key": "В",
                "text": "$\\sqrt[n]{ab} = \\sqrt[n]{a} + \\sqrt[n]{b}$",
                "textHtml": "<p>$\\sqrt[n]{ab} = \\sqrt[n]{a} + \\sqrt[n]{b}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt[n]{ab} = a \\cdot \\sqrt[n]{b}$",
                "textHtml": "<p>$\\sqrt[n]{ab} = a \\cdot \\sqrt[n]{b}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Добуток двох невід’ємних коренів невід’ємний. Його n-й степінь дорівнює ab, тому він є арифметичним коренем із добутку. Джерело: PDF с. 28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:05.03",
            "sourceCardId": "05.03",
            "sourceReference": "ДЖЕРЕЛО 05.03; PDF с. 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Яка рівність виражає правило «корінь із частки» за умов $a \\ge 0, b &gt; 0, n \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
                "textHtml": "<p>$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt[n]{\\frac{a}{b}} = \\sqrt[n]{a}$ - $\\sqrt[n]{b}$",
                "textHtml": "<p>$\\sqrt[n]{\\frac{a}{b}} = \\sqrt[n]{a}$ - $\\sqrt[n]{b}$</p>"
              },
              {
                "key": "В",
                "text": "$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{b}}{\\sqrt[n]{a}}$",
                "textHtml": "<p>$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{b}}{\\sqrt[n]{a}}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{a}}{b}$",
                "textHtml": "<p>$\\sqrt[n]{\\frac{a}{b}} =\\frac{\\sqrt[n]{a}}{b}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Додатність b забезпечує ненульовий знаменник. Частка коренів невід’ємна й при піднесенні до n дає $\\frac{a}{b}$. Джерело: PDF с. 28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:05.04",
            "sourceCardId": "05.04",
            "sourceReference": "ДЖЕРЕЛО 05.04; PDF с. 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Яка рівність виражає правило «степінь кореня» за умов $a \\ge 0, n,k \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(\\sqrt[n]{a})^{k}=\\sqrt[n]{ka}$",
                "textHtml": "<p>$(\\sqrt[n]{a})^{k}=\\sqrt[n]{ka}$</p>"
              },
              {
                "key": "Б",
                "text": "$(\\sqrt[n]{a})^{k}=\\sqrt[nk]{a}$",
                "textHtml": "<p>$(\\sqrt[n]{a})^{k}=\\sqrt[nk]{a}$</p>"
              },
              {
                "key": "В",
                "text": "$(\\sqrt[n]{a})^{k}=\\sqrt[k]{a^{n}}$",
                "textHtml": "<p>$(\\sqrt[n]{a})^{k}=\\sqrt[k]{a^{n}}$</p>"
              },
              {
                "key": "Г",
                "text": "$(\\sqrt[n]{a})^{k}=\\sqrt[n]{a^{k}}$",
                "textHtml": "<p>$(\\sqrt[n]{a})^{k}=\\sqrt[n]{a^{k}}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "За $a\\ge0$ арифметичний корінь і його натуральний степінь невід’ємні. Рівність перевіряємо піднесенням до степеня $n$: $((\\sqrt[n]{a})^{k})^{n}=a^{k}$. Отже, $(\\sqrt[n]{a})^{k}$ є арифметичним коренем n-го степеня з $a^{k}$. Джерело: PDF с. 28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:05.05",
            "sourceCardId": "05.05",
            "sourceReference": "ДЖЕРЕЛО 05.05; PDF с. 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Яка рівність виражає правило «корінь із кореня» за умов $a \\ge 0, n,k \\in \\mathbb{N}, n &gt; 1, k &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[nk]{a}$",
                "textHtml": "<p>$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[nk]{a}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[n]{a^{k}}$",
                "textHtml": "<p>$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[n]{a^{k}}$</p>"
              },
              {
                "key": "В",
                "text": "$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[n+k]{a}$",
                "textHtml": "<p>$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[n+k]{a}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[k]{a^{n}}$",
                "textHtml": "<p>$\\sqrt[k]{\\sqrt[n]{a}} = \\sqrt[k]{a^{n}}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Для вкладених коренів показники перемножують. Невід’ємний результат при піднесенні до nk дає a. Джерело: PDF с. 28.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:05.06",
            "sourceCardId": "05.06",
            "sourceReference": "ДЖЕРЕЛО 05.06; PDF с. 28.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_05_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§5. Властивості кореня n-го степеня",
            "questionHtml": "<p>Яка рівність виражає правило «друга теорема про корінь із степеня» за умов $a \\ge 0, n,k \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt[n]{a^{nk}} = a^{n+k}$",
                "textHtml": "<p>$\\sqrt[n]{a^{nk}} = a^{n+k}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt[n]{a^{nk}} = a^{\\frac{n}{k}}$",
                "textHtml": "<p>$\\sqrt[n]{a^{nk}} = a^{\\frac{n}{k}}$</p>"
              },
              {
                "key": "В",
                "text": "$\\sqrt[n]{a^{nk}} = a^{k}$",
                "textHtml": "<p>$\\sqrt[n]{a^{nk}} = a^{k}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt[n]{a^{nk}} = a^{n}$",
                "textHtml": "<p>$\\sqrt[n]{a^{nk}} = a^{n}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Число $a^{k}$ невід’ємне, а його n-й степінь дорівнює $a^{nk}$. Отже, воно є шуканим арифметичним коренем. Джерело: PDF с. 28.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-06",
        "label": "§6. Означення та властивості степеня з раціональним показником",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:06.01",
            "sourceCardId": "06.01",
            "sourceReference": "ДЖЕРЕЛО 06.01; PDF с. 34.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Як означено $a^{\\frac{m}{n}}$, якщо $a &gt; 0, m \\in \\mathbb{Z}, n \\in \\mathbb{N}, n &gt; 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt[n]{ma}$",
                "textHtml": "<p>$\\sqrt[n]{ma}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{a^{m}}{n}$",
                "textHtml": "<p>$\\frac{a^{m}}{n}$</p>"
              },
              {
                "key": "В",
                "text": "$\\sqrt[n]{a^{m}}$",
                "textHtml": "<p>$\\sqrt[n]{a^{m}}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt[m]{a^{n}}$",
                "textHtml": "<p>$\\sqrt[m]{a^{n}}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Корінь n-го степеня з $a^{m}$ при піднесенні до n дає $a^{m}$. Додатність основи забезпечує узгодженість раціонального степеня та його властивостей. Джерело: PDF с. 34.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:06.02",
            "sourceCardId": "06.02",
            "sourceReference": "ДЖЕРЕЛО 06.02; PDF с. 34.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Чому дорівнює $0^{\\frac{m}{n}}$, якщо $m,n \\in \\mathbb{N}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "1",
                "textHtml": "<p>1</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{n}{m}$",
                "textHtml": "<p>$\\frac{n}{m}$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{m}{n}$",
                "textHtml": "<p>$\\frac{m}{n}$</p>"
              },
              {
                "key": "Г",
                "text": "0",
                "textHtml": "<p>0</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Показник $\\frac{m}{n}$ додатний. За означенням нуль у кожному додатному раціональному степені дорівнює нулю. Джерело: PDF с. 34.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:06.03.a",
            "sourceCardId": "06.03.a",
            "sourceReference": "ДЖЕРЕЛО 06.03.a; PDF с. 35.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Який запис є означенням степеневої функції з раціональним показником?</p>",
            "options": [
              {
                "key": "А",
                "text": "$y =\\frac{r}{x}, r \\in \\mathbb{Q}$ для довільного показника",
                "textHtml": "<p>$y =\\frac{r}{x}, r \\in \\mathbb{Q}$ для довільного показника</p>"
              },
              {
                "key": "Б",
                "text": "$y=r^{x}, r \\in \\mathbb{Q}$",
                "textHtml": "<p>$y=r^{x}, r \\in \\mathbb{Q}$</p>"
              },
              {
                "key": "В",
                "text": "$y=x^{r}, r \\in \\mathbb{Q}$",
                "textHtml": "<p>$y=x^{r}, r \\in \\mathbb{Q}$</p>"
              },
              {
                "key": "Г",
                "text": "$y = x + r, r \\in \\mathbb{Q}$",
                "textHtml": "<p>$y = x + r, r \\in \\mathbb{Q}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У степеневій функції змінний аргумент є основою, а сталий раціональний показник задає степінь. Джерело: PDF с. 35.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:06.03.b",
            "sourceCardId": "06.03.b",
            "sourceReference": "ДЖЕРЕЛО 06.03.b; PDF с. 34, 35.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка область визначення $y = x^{\\frac{m}{n}}$, якщо $\\frac{m}{n}$ — додатний нескоротний дріб із $n &gt; 1$ за означенням цього підручника?</p>",
            "options": [
              {
                "key": "А",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "В",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Для додатного дробового показника це видання дозволяє основу $x=0$; від’ємні x до області означення не входять. Джерело: PDF с. 34,35.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:06.03.c",
            "sourceCardId": "06.03.c",
            "sourceReference": "ДЖЕРЕЛО 06.03.c; PDF с. 34, 35.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка область визначення $y = x^{\\frac{m}{n}}$, якщо $\\frac{m}{n}$ — від’ємний нескоротний дріб із $n &gt; 1$ за означенням цього підручника?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Від’ємний показник задає обернену величину, тому нульова основа виключена; додатні основи дозволені. Джерело: PDF с. 34,35.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.a",
            "sourceCardId": "06.04.a",
            "sourceReference": "ДЖЕРЕЛО 06.04.a; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a&gt;0$ і $p,q\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a^{p}\\cdot a^{q}=a^{pq}$",
                "textHtml": "<p>$a^{p}\\cdot a^{q}=a^{pq}$</p>"
              },
              {
                "key": "Б",
                "text": "$a^{p}\\cdot a^{q}=a^{p-q}$",
                "textHtml": "<p>$a^{p}\\cdot a^{q}=a^{p-q}$</p>"
              },
              {
                "key": "В",
                "text": "$a^{p}\\cdot a^{q}=a^{\\frac{p}{q}}$",
                "textHtml": "<p>$a^{p}\\cdot a^{q}=a^{\\frac{p}{q}}$</p>"
              },
              {
                "key": "Г",
                "text": "$a^{p}\\cdot a^{q}=a^{p+q}$",
                "textHtml": "<p>$a^{p}\\cdot a^{q}=a^{p+q}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Для додатної основи добуток степенів з раціональними показниками дорівнює степеню тієї самої основи із сумою показників: $a^{p}\\cdot a^{q}=a^{p+q}$. Умова $a>0$ забезпечує означеність усіх раціональних степенів. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.b",
            "sourceCardId": "06.04.b",
            "sourceReference": "ДЖЕРЕЛО 06.04.b; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a&gt;0$ і $p,q\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{a^{p}}{a^{q}}=a^{p+q}$",
                "textHtml": "<p>$\\frac{a^{p}}{a^{q}}=a^{p+q}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{a^{p}}{a^{q}}=a^{pq}$",
                "textHtml": "<p>$\\frac{a^{p}}{a^{q}}=a^{pq}$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{a^{p}}{a^{q}}=a^{q-p}$",
                "textHtml": "<p>$\\frac{a^{p}}{a^{q}}=a^{q-p}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{a^{p}}{a^{q}}=a^{p-q}$",
                "textHtml": "<p>$\\frac{a^{p}}{a^{q}}=a^{p-q}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "При діленні степенів з однаковою додатною основою від показника чисельника віднімають показник знаменника: $\\frac{a^{p}}{a^{q}}=a^{p-q}$. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.c",
            "sourceCardId": "06.04.c",
            "sourceReference": "ДЖЕРЕЛО 06.04.c; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a&gt;0$ і $p,q\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(a^{p})^{q}=a^{pq}$",
                "textHtml": "<p>$(a^{p})^{q}=a^{pq}$</p>"
              },
              {
                "key": "Б",
                "text": "$(a^{p})^{q}=a^{p+q}$",
                "textHtml": "<p>$(a^{p})^{q}=a^{p+q}$</p>"
              },
              {
                "key": "В",
                "text": "$(a^{p})^{q}=a^{p-q}$",
                "textHtml": "<p>$(a^{p})^{q}=a^{p-q}$</p>"
              },
              {
                "key": "Г",
                "text": "$(a^{p})^{q}=a^{\\frac{p}{q}}$",
                "textHtml": "<p>$(a^{p})^{q}=a^{\\frac{p}{q}}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Під час піднесення степеня до степеня показники множать: $(a^{p})^{q}=a^{pq}$ за $a>0$ і $p,q\\in\\mathbb{Q}$. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.d",
            "sourceCardId": "06.04.d",
            "sourceReference": "ДЖЕРЕЛО 06.04.d; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a&gt;0$ і $p\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a^{-p}=-a^{p}$",
                "textHtml": "<p>$a^{-p}=-a^{p}$</p>"
              },
              {
                "key": "Б",
                "text": "$a^{-p}=a^{p}$",
                "textHtml": "<p>$a^{-p}=a^{p}$</p>"
              },
              {
                "key": "В",
                "text": "$a^{-p}=\\frac{1}{(ap)}$",
                "textHtml": "<p>$a^{-p}=\\frac{1}{(ap)}$</p>"
              },
              {
                "key": "Г",
                "text": "$a^{-p}=\\frac{1}{a^{p}}$",
                "textHtml": "<p>$a^{-p}=\\frac{1}{a^{p}}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Від’ємний показник означає обернене значення степеня з протилежним показником: $a^{-p}=\\frac{1}{a^{p}}$. За $a>0$ знаменник ненульовий. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.e",
            "sourceCardId": "06.04.e",
            "sourceReference": "ДЖЕРЕЛО 06.04.e; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a,b&gt;0$ і $p\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(ab)^{p}=a^{p}+b^{p}$",
                "textHtml": "<p>$(ab)^{p}=a^{p}+b^{p}$</p>"
              },
              {
                "key": "Б",
                "text": "$(ab)^{p}=a^{p}b$",
                "textHtml": "<p>$(ab)^{p}=a^{p}b$</p>"
              },
              {
                "key": "В",
                "text": "$(ab)^{p}=a^{p}b^{p}$",
                "textHtml": "<p>$(ab)^{p}=a^{p}b^{p}$</p>"
              },
              {
                "key": "Г",
                "text": "$(ab)^{p}=ab^{p}$",
                "textHtml": "<p>$(ab)^{p}=ab^{p}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Раціональний степінь добутку додатних чисел дорівнює добутку їхніх степенів: $(ab)^{p}=a^{p}b^{p}$. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:06.04.f",
            "sourceCardId": "06.04.f",
            "sourceReference": "ДЖЕРЕЛО 06.04.f; PDF с. 35, 36.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_06_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§6. Означення та властивості степеня з раціональним показником",
            "questionHtml": "<p>Яка рівність виражає правило для степенів за умов $a,b&gt;0$ і $p\\in\\mathbb{Q}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b}$",
                "textHtml": "<p>$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b}$</p>"
              },
              {
                "key": "Б",
                "text": "$(\\frac{a}{b})^{p}=\\frac{b^{p}}{a^{p}}$",
                "textHtml": "<p>$(\\frac{a}{b})^{p}=\\frac{b^{p}}{a^{p}}$</p>"
              },
              {
                "key": "В",
                "text": "$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b^{p-1}}$",
                "textHtml": "<p>$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b^{p-1}}$</p>"
              },
              {
                "key": "Г",
                "text": "$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b^{p}}$",
                "textHtml": "<p>$(\\frac{a}{b})^{p}=\\frac{a^{p}}{b^{p}}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Степінь частки додатних чисел дорівнює частці відповідних степенів: $(\\frac{a}{b})^{p}=\\frac{a^{p}}{b^{p}}$. Умова $a,b>0$ гарантує допустимі основи. Джерело: PDF с. 35,36.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-07",
        "label": "§7. Ірраціональні рівняння",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_07_ТЕСТИ_4.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:07.01",
            "sourceCardId": "07.01",
            "sourceReference": "ДЖЕРЕЛО 07.01; PDF с. 40.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_07_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§7. Ірраціональні рівняння",
            "questionHtml": "<p>Яка ознака визначає ірраціональне рівняння?</p>",
            "options": [
              {
                "key": "А",
                "text": "Невідоме входить лише в цілих невід’ємних степенях",
                "textHtml": "<p>Невідоме входить лише в цілих невід’ємних степенях</p>"
              },
              {
                "key": "Б",
                "text": "Усі коефіцієнти мають бути ірраціональними числами",
                "textHtml": "<p>Усі коефіцієнти мають бути ірраціональними числами</p>"
              },
              {
                "key": "В",
                "text": "Змінна входить тільки до знаменника дробу",
                "textHtml": "<p>Змінна входить тільки до знаменника дробу</p>"
              },
              {
                "key": "Г",
                "text": "Змінна міститься під знаком кореня",
                "textHtml": "<p>Змінна міститься під знаком кореня</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Назва характеризує спосіб входження змінної у рівняння. Наявність змінної під радикалом є визначальною ознакою. Джерело в підручнику: PDF с. 40.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:07.02",
            "sourceCardId": "07.02",
            "sourceReference": "ДЖЕРЕЛО 07.02; PDF с. 39.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_07_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§7. Ірраціональні рівняння",
            "questionHtml": "<p>Що гарантує піднесення обох визначених дійсних частин рівняння до одного непарного натурального степеня?</p>",
            "options": [
              {
                "key": "А",
                "text": "Втрату всіх від’ємних коренів",
                "textHtml": "<p>Втрату всіх від’ємних коренів</p>"
              },
              {
                "key": "Б",
                "text": "Перетворення будь-якого рівняння на тотожність",
                "textHtml": "<p>Перетворення будь-якого рівняння на тотожність</p>"
              },
              {
                "key": "В",
                "text": "Рівносильність на області визначеності початкового рівняння",
                "textHtml": "<p>Рівносильність на області визначеності початкового рівняння</p>"
              },
              {
                "key": "Г",
                "text": "Обов’язкову появу хоча б одного стороннього кореня",
                "textHtml": "<p>Обов’язкову появу хоча б одного стороннього кореня</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Непарний степінь є строго зростаючим на $\\mathbb{R}$, тому рівність степенів зберігає й відновлює рівність початкових чисел. Джерело: PDF с. 39.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:07.03",
            "sourceCardId": "07.03",
            "sourceReference": "ДЖЕРЕЛО 07.03; PDF с. 40, 41.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_07_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§7. Ірраціональні рівняння",
            "questionHtml": "<p>Що можна стверджувати про піднесення обох частин рівняння до одного парного натурального степеня?</p>",
            "options": [
              {
                "key": "А",
                "text": "Отримуємо наслідок, який може мати сторонні корені",
                "textHtml": "<p>Отримуємо наслідок, який може мати сторонні корені</p>"
              },
              {
                "key": "Б",
                "text": "Завжди отримуємо рівносильне рівняння без додаткових умов",
                "textHtml": "<p>Завжди отримуємо рівносильне рівняння без додаткових умов</p>"
              },
              {
                "key": "В",
                "text": "Завжди отримуємо рівняння без дійсних коренів",
                "textHtml": "<p>Завжди отримуємо рівняння без дійсних коренів</p>"
              },
              {
                "key": "Г",
                "text": "Обов’язково втрачаємо кожен початковий корінь",
                "textHtml": "<p>Обов’язково втрачаємо кожен початковий корінь</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Парний степінь приховує відмінність знаків. Тому рівність парних степенів сама по собі не гарантує рівність початкових частин. Джерело в підручнику: PDF с. 40, 41.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:07.04",
            "sourceCardId": "07.04",
            "sourceReference": "ДЖЕРЕЛО 07.04; PDF с. 40, 41.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_07_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§7. Ірраціональні рівняння",
            "questionHtml": "<p>Як перевірити, чи знайдений кандидат не є стороннім коренем?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вилучити всі від’ємні кандидати без підстановки",
                "textHtml": "<p>Вилучити всі від’ємні кандидати без підстановки</p>"
              },
              {
                "key": "Б",
                "text": "Перевірити лише в останньому перетвореному рівнянні",
                "textHtml": "<p>Перевірити лише в останньому перетвореному рівнянні</p>"
              },
              {
                "key": "В",
                "text": "Підставити його в початкове рівняння та перевірити визначеність і рівність",
                "textHtml": "<p>Підставити його в початкове рівняння та перевірити визначеність і рівність</p>"
              },
              {
                "key": "Г",
                "text": "Залишити всі додатні кандидати без підстановки",
                "textHtml": "<p>Залишити всі додатні кандидати без підстановки</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Перетворення може розширити множину кандидатів. Початкове рівняння визначає справжню множину розв’язків, тому перевіряють саме його. Джерело в підручнику: PDF с. 40, 41.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-08",
        "label": "§8. Радіанна міра кутів",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_08_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:08.01",
            "sourceCardId": "08.01",
            "sourceReference": "ДЖЕРЕЛО 08.01; PDF с. 49.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_08_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§8. Радіанна міра кутів",
            "questionHtml": "<p>Яка дуга відповідає центральному куту 1 рад у колі радіуса R?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дуга довжини $\\pi R$",
                "textHtml": "<p>Дуга довжини $\\pi R$</p>"
              },
              {
                "key": "Б",
                "text": "Дуга довжини R",
                "textHtml": "<p>Дуга довжини R</p>"
              },
              {
                "key": "В",
                "text": "Дуга довжини 2R",
                "textHtml": "<p>Дуга довжини 2R</p>"
              },
              {
                "key": "Г",
                "text": "Дуга довжини $2\\pi R$",
                "textHtml": "<p>Дуга довжини $2\\pi R$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "За означенням одного радіана довжина відповідної дуги дорівнює радіусу. Відношення $\\frac{l}{R}$ у цьому випадку дорівнює 1. Джерело: PDF с. 49.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:08.02",
            "sourceCardId": "08.02",
            "sourceReference": "ДЖЕРЕЛО 08.02; PDF с. 50.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_08_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§8. Радіанна міра кутів",
            "questionHtml": "<p>Яка точна радіанна міра кута $1^\\circ$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{180}{\\pi}$ рад",
                "textHtml": "<p>$\\frac{180}{\\pi}$ рад</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{1}{180}$ рад",
                "textHtml": "<p>$\\frac{1}{180}$ рад</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{\\pi}{90}$ рад",
                "textHtml": "<p>$\\frac{\\pi}{90}$ рад</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\pi}{180}$ рад",
                "textHtml": "<p>$\\frac{\\pi}{180}$ рад</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Півколу відповідають $180^\\circ$ та $\\pi$ рад. Один градус становить $\\frac{1}{180}$ цієї міри, тобто $\\frac{\\pi}{180}$ рад. Джерело: PDF с. 50.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:08.03",
            "sourceCardId": "08.03",
            "sourceReference": "ДЖЕРЕЛО 08.03; PDF с. 51.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_08_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§8. Радіанна міра кутів",
            "questionHtml": "<p>За якою формулою обчислюють довжину дуги радіуса R з радіанною мірою $\\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$l = 2\\pi\\alpha R$",
                "textHtml": "<p>$l = 2\\pi\\alpha R$</p>"
              },
              {
                "key": "Б",
                "text": "$l = \\alpha R$",
                "textHtml": "<p>$l = \\alpha R$</p>"
              },
              {
                "key": "В",
                "text": "$l =\\frac{\\alpha R}{180}$",
                "textHtml": "<p>$l =\\frac{\\alpha R}{180}$</p>"
              },
              {
                "key": "Г",
                "text": "$l =\\frac{\\alpha}{R}$",
                "textHtml": "<p>$l =\\frac{\\alpha}{R}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Радіанна міра дорівнює відношенню $\\frac{l}{R}$. Помноживши на R, отримуємо довжину $l = \\alpha R$. Джерело: PDF с. 51.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-09",
        "label": "§9. Тригонометричні функції числового аргументу",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:09.01.a",
            "sourceCardId": "09.01.a",
            "sourceReference": "ДЖЕРЕЛО 09.01.a; PDF с. 55, 56, 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чим є косинус кута повороту $\\alpha$, якщо P(x; y) — відповідна точка одиничного кола?</p>",
            "options": [
              {
                "key": "А",
                "text": "Відношення $\\frac{y}{x}$ при $x \\ne 0$",
                "textHtml": "<p>Відношення $\\frac{y}{x}$ при $x \\ne 0$</p>"
              },
              {
                "key": "Б",
                "text": "Абсциса x",
                "textHtml": "<p>Абсциса x</p>"
              },
              {
                "key": "В",
                "text": "Відстань OP",
                "textHtml": "<p>Відстань OP</p>"
              },
              {
                "key": "Г",
                "text": "Ордината y",
                "textHtml": "<p>Ордината y</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Косинус — перша координата точки одиничного кола. Джерело: PDF с. 55,56,57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:09.01.b",
            "sourceCardId": "09.01.b",
            "sourceReference": "ДЖЕРЕЛО 09.01.b; PDF с. 55, 56, 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чим є синус кута повороту $\\alpha$, якщо P(x; y) — відповідна точка одиничного кола?</p>",
            "options": [
              {
                "key": "А",
                "text": "Ордината y",
                "textHtml": "<p>Ордината y</p>"
              },
              {
                "key": "Б",
                "text": "Абсциса x",
                "textHtml": "<p>Абсциса x</p>"
              },
              {
                "key": "В",
                "text": "Відстань OP",
                "textHtml": "<p>Відстань OP</p>"
              },
              {
                "key": "Г",
                "text": "Відношення $\\frac{x}{y}$ при $y \\ne 0$",
                "textHtml": "<p>Відношення $\\frac{x}{y}$ при $y \\ne 0$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Синус — друга координата точки одиничного кола. Джерело: PDF с. 55,56,57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:09.01.c",
            "sourceCardId": "09.01.c",
            "sourceReference": "ДЖЕРЕЛО 09.01.c; PDF с. 55, 56, 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чим є тангенс кута повороту $\\alpha$, якщо P(x; y) — відповідна точка одиничного кола?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{\\sin \\alpha}{\\cos \\alpha}$, якщо $\\cos \\alpha \\ne 0$",
                "textHtml": "<p>$\\frac{\\sin \\alpha}{\\cos \\alpha}$, якщо $\\cos \\alpha \\ne 0$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin \\alpha + \\cos \\alpha$",
                "textHtml": "<p>$\\sin \\alpha + \\cos \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$\\sin \\alpha \\cdot \\cos \\alpha$",
                "textHtml": "<p>$\\sin \\alpha \\cdot \\cos \\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\cos \\alpha}{\\sin \\alpha}$, якщо $\\sin \\alpha \\ne 0$",
                "textHtml": "<p>$\\frac{\\cos \\alpha}{\\sin \\alpha}$, якщо $\\sin \\alpha \\ne 0$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Тангенс є відношенням ординати до абсциси точки кола. Нульова абсциса виключає ділення. Джерело: PDF с. 55,56,57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:09.02.a",
            "sourceCardId": "09.02.a",
            "sourceReference": "ДЖЕРЕЛО 09.02.a; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Область визначення функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              },
              {
                "key": "Б",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Синус є ординатою кінцевої точки обертання на одиничному колі, тож кожне дійсне x допустиме. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:09.02.b",
            "sourceCardId": "09.02.b",
            "sourceReference": "ДЖЕРЕЛО 09.02.b; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Область визначення функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "$[0; +\\infty)$",
                "textHtml": "<p>$[0; +\\infty)$</p>"
              },
              {
                "key": "В",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Г",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Косинус є абсцисою кінцевої точки для повороту на x; такий поворот визначений для будь-якого дійсного x. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:09.03.a",
            "sourceCardId": "09.03.a",
            "sourceReference": "ДЖЕРЕЛО 09.03.a; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Область значень функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "[0; 1]",
                "textHtml": "<p>[0; 1]</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              },
              {
                "key": "Г",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Значення синуса є ординатою точки одиничного кола, а ординати цього кола лежать між −1 та 1. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:09.03.b",
            "sourceCardId": "09.03.b",
            "sourceReference": "ДЖЕРЕЛО 09.03.b; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Область значень функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Б",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "[0; 1]",
                "textHtml": "<p>[0; 1]</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Косинус задає абсцису точки одиничного кола; вона не може бути меншою за −1 чи більшою за 1. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:09.04.a",
            "sourceCardId": "09.04.a",
            "sourceReference": "ДЖЕРЕЛО 09.04.a; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чому дорівнює $\\sin(\\alpha + 2\\pi n)$, якщо $n \\in \\mathbb{Z}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sin \\alpha$",
                "textHtml": "<p>$\\sin \\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin \\alpha \\cdot n$",
                "textHtml": "<p>$\\sin \\alpha \\cdot n$</p>"
              },
              {
                "key": "В",
                "text": "$\\sin \\alpha + 2\\pi n$",
                "textHtml": "<p>$\\sin \\alpha + 2\\pi n$</p>"
              },
              {
                "key": "Г",
                "text": "-$\\sin \\alpha$",
                "textHtml": "<p>-$\\sin \\alpha$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Додавання $2\\pi n$ означає n повних обертів; кінцева точка й її ордината, тобто синус, залишаються тими самими. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:09.04.b",
            "sourceCardId": "09.04.b",
            "sourceReference": "ДЖЕРЕЛО 09.04.b; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чому дорівнює $\\cos(\\alpha + 2\\pi n)$, якщо $n \\in \\mathbb{Z}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\cos \\alpha$",
                "textHtml": "<p>$\\cos \\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "-$\\cos \\alpha$",
                "textHtml": "<p>-$\\cos \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$\\cos \\alpha + 2\\pi n$",
                "textHtml": "<p>$\\cos \\alpha + 2\\pi n$</p>"
              },
              {
                "key": "Г",
                "text": "$\\cos \\alpha \\cdot n$",
                "textHtml": "<p>$\\cos \\alpha \\cdot n$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Після цілої кількості повних обертів абсциса кінцевої точки не змінюється, отже косинус має період $2\\pi$. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:09.05",
            "sourceCardId": "09.05",
            "sourceReference": "ДЖЕРЕЛО 09.05; PDF с. 56, 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Які аргументи виключено з області визначення $y = \\operatorname{tg} x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x = 2\\pi k, k \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi k, k \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x =\\frac{\\pi}{2}+ \\pi k, k \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi k, k \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = \\pi k, k \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi k, k \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =\\frac{\\pi}{4}+ \\pi k, k \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{4}+ \\pi k, k \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У формулі $\\operatorname{tg} x =\\frac{\\sin x}{\\cos x}$ знаменник не може бути нульовим. Косинус дорівнює нулю при $\\frac{\\pi}{2}+ \\pi k$. Джерело: PDF с. 56,57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:09.06",
            "sourceCardId": "09.06",
            "sourceReference": "ДЖЕРЕЛО 09.06; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Яка область значень $y = \\operatorname{tg} x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$(0; +\\infty)$",
                "textHtml": "<p>$(0; +\\infty)$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Тангенс не обмежений проміжком координат одиничного кола: відношення $\\frac{\\sin x}{\\cos x}$ може набувати будь-якого дійсного значення. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:09.07",
            "sourceCardId": "09.07",
            "sourceReference": "ДЖЕРЕЛО 09.07; PDF с. 57.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_09_ТЕСТИ_12.md",
            "type": "single",
            "topic": "§9. Тригонометричні функції числового аргументу",
            "questionHtml": "<p>Чому дорівнює $\\operatorname{tg}(\\alpha + \\pi n)$, якщо $n \\in \\mathbb{Z}$ і $\\operatorname{tg} \\alpha$ визначений?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\operatorname{tg} \\alpha$",
                "textHtml": "<p>$\\operatorname{tg} \\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$\\operatorname{tg} \\alpha + \\pi n$",
                "textHtml": "<p>$\\operatorname{tg} \\alpha + \\pi n$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{1}{\\operatorname{tg} \\alpha}$",
                "textHtml": "<p>$\\frac{1}{\\operatorname{tg} \\alpha}$</p>"
              },
              {
                "key": "Г",
                "text": "-$\\operatorname{tg} \\alpha$",
                "textHtml": "<p>-$\\operatorname{tg} \\alpha$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Обидва значення координат одночасно змінюють знак при повороті на $\\pi$. Їхнє відношення незмінне, тому тангенс повторюється через $\\pi$. Джерело: PDF с. 57.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-10",
        "label": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:10.01.1",
            "sourceCardId": "10.01.1",
            "sourceReference": "ДЖЕРЕЛО 10.01.1; PDF с. 59, 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Коли $\\alpha$ називають кутом I чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті</p>"
              },
              {
                "key": "Б",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті</p>"
              },
              {
                "key": "В",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті</p>"
              },
              {
                "key": "Г",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У I чверті обидві координати кінцевої точки додатні: $x>0$ і $y>0$; точки на осях до чвертей не належать. Джерело: PDF с. 59,60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:10.01.2",
            "sourceCardId": "10.01.2",
            "sourceReference": "ДЖЕРЕЛО 10.01.2; PDF с. 59, 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Коли $\\alpha$ називають кутом II чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті</p>"
              },
              {
                "key": "Б",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті</p>"
              },
              {
                "key": "В",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті</p>"
              },
              {
                "key": "Г",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Для II чверті абсциса кінцевої точки від’ємна, а ордината додатна: $x<0$, $y>0$. Джерело: PDF с. 59,60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:10.01.3",
            "sourceCardId": "10.01.3",
            "sourceReference": "ДЖЕРЕЛО 10.01.3; PDF с. 59, 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Коли $\\alpha$ називають кутом III чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті</p>"
              },
              {
                "key": "Б",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті</p>"
              },
              {
                "key": "В",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті</p>"
              },
              {
                "key": "Г",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У III чверті кінцева точка розташована ліворуч і нижче початку координат, тобто $x<0$ та $y<0$. Джерело: PDF с. 59,60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:10.01.4",
            "sourceCardId": "10.01.4",
            "sourceReference": "ДЖЕРЕЛО 10.01.4; PDF с. 59, 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Коли $\\alpha$ називають кутом IV чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у II чверті</p>"
              },
              {
                "key": "Б",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у III чверті</p>"
              },
              {
                "key": "В",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у IV чверті</p>"
              },
              {
                "key": "Г",
                "text": "Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті",
                "textHtml": "<p>Кінцева точка повороту \\(P_{0}(1;0)\\) на \\(\\alpha\\) лежить у I чверті</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "IV чверть охоплює точки з додатною абсцисою та від’ємною ординатою: $x>0$, $y<0$. Джерело: PDF с. 59,60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.11",
            "sourceCardId": "10.02.11",
            "sourceReference": "ДЖЕРЕЛО 10.02.11; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\sin \\alpha$, якщо $\\alpha$ — кут I чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Б",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У 1-й чверті обидві координати додатні. Значення sin визначає знак ординати y, тому воно додатний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.12",
            "sourceCardId": "10.02.12",
            "sourceReference": "ДЖЕРЕЛО 10.02.12; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\cos \\alpha$, якщо $\\alpha$ — кут I чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "Б",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У 1-й чверті обидві координати додатні. Значення cos визначає знак абсциси x, тому воно додатний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.13",
            "sourceCardId": "10.02.13",
            "sourceReference": "ДЖЕРЕЛО 10.02.13; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\operatorname{tg} \\alpha$, якщо $\\alpha$ — кут I чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Б",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "В",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "Г",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У I чверті координати $x$ і $y$ додатні, тому $\\operatorname{tg}\\alpha=\\frac{y}{x}>0$. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.21",
            "sourceCardId": "10.02.21",
            "sourceReference": "ДЖЕРЕЛО 10.02.21; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\sin \\alpha$, якщо $\\alpha$ — кут II чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "Б",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У 2-й чверті x від’ємна, y додатна. Значення sin визначає знак ординати y, тому воно додатний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.22",
            "sourceCardId": "10.02.22",
            "sourceReference": "ДЖЕРЕЛО 10.02.22; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\cos \\alpha$, якщо $\\alpha$ — кут II чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "Б",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У 2-й чверті x від’ємна, y додатна. Значення cos визначає знак абсциси x, тому воно від’ємний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.23",
            "sourceCardId": "10.02.23",
            "sourceReference": "ДЖЕРЕЛО 10.02.23; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\operatorname{tg} \\alpha$, якщо $\\alpha$ — кут II чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Б",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "В",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Г",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "У II чверті $x<0$, а $y>0$, тому $\\operatorname{tg}\\alpha=\\frac{y}{x}<0$. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.31",
            "sourceCardId": "10.02.31",
            "sourceReference": "ДЖЕРЕЛО 10.02.31; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\sin \\alpha$, якщо $\\alpha$ — кут III чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "Б",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "В",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Г",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У 3-й чверті обидві координати від’ємні. Значення sin визначає знак ординати y, тому воно від’ємний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.32",
            "sourceCardId": "10.02.32",
            "sourceReference": "ДЖЕРЕЛО 10.02.32; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\cos \\alpha$, якщо $\\alpha$ — кут III чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "Б",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У 3-й чверті обидві координати від’ємні. Значення cos визначає знак абсциси x, тому воно від’ємний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.33",
            "sourceCardId": "10.02.33",
            "sourceReference": "ДЖЕРЕЛО 10.02.33; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\operatorname{tg} \\alpha$, якщо $\\alpha$ — кут III чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "Б",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "В",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "Г",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "У III чверті $x<0$ і $y<0$, тому $\\operatorname{tg}\\alpha=\\frac{y}{x}>0$. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 14,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.41",
            "sourceCardId": "10.02.41",
            "sourceReference": "ДЖЕРЕЛО 10.02.41; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\sin \\alpha$, якщо $\\alpha$ — кут IV чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "Б",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "В",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Г",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У 4-й чверті x додатна, y від’ємна. Значення sin визначає знак ординати y, тому воно від’ємний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 15,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.42",
            "sourceCardId": "10.02.42",
            "sourceReference": "ДЖЕРЕЛО 10.02.42; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\cos \\alpha$, якщо $\\alpha$ — кут IV чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "Б",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              },
              {
                "key": "В",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Г",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "У 4-й чверті x додатна, y від’ємна. Значення cos визначає знак абсциси x, тому воно додатний. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 16,
            "externalId": "mathematics-merzlyak-standard-2018:10.02.43",
            "sourceCardId": "10.02.43",
            "sourceReference": "ДЖЕРЕЛО 10.02.43; PDF с. 60.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Який знак має $\\operatorname{tg} \\alpha$, якщо $\\alpha$ — кут IV чверті?</p>",
            "options": [
              {
                "key": "А",
                "text": "Може бути додатним або від’ємним у межах цієї чверті",
                "textHtml": "<p>Може бути додатним або від’ємним у межах цієї чверті</p>"
              },
              {
                "key": "Б",
                "text": "Від’ємний",
                "textHtml": "<p>Від’ємний</p>"
              },
              {
                "key": "В",
                "text": "Додатний",
                "textHtml": "<p>Додатний</p>"
              },
              {
                "key": "Г",
                "text": "Дорівнює нулю",
                "textHtml": "<p>Дорівнює нулю</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У IV чверті $x>0$, а $y<0$, тому $\\operatorname{tg}\\alpha=\\frac{y}{x}<0$. Джерело: PDF с. 60.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 17,
            "externalId": "mathematics-merzlyak-standard-2018:10.03.a",
            "sourceCardId": "10.03.a",
            "sourceReference": "ДЖЕРЕЛО 10.03.a; PDF с. 60, 61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Яка рівність описує парність функції \\(\\cos\\) на її області визначення?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\cos(-\\alpha)=\\cos\\alpha\\)",
                "textHtml": "<p>\\(\\cos(-\\alpha)=\\cos\\alpha\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\cos(-\\alpha)=-\\cos\\alpha\\)",
                "textHtml": "<p>\\(\\cos(-\\alpha)=-\\cos\\alpha\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\cos(-\\alpha)=\\sin\\alpha\\)",
                "textHtml": "<p>\\(\\cos(-\\alpha)=\\sin\\alpha\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\cos(-\\alpha)=-\\sin\\alpha\\)",
                "textHtml": "<p>\\(\\cos(-\\alpha)=-\\sin\\alpha\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Косинус задає абсцису точки кола; при зміні напрямку повороту абсциса не змінюється: $\\cos(-\\alpha)=\\cos\\alpha$. Джерело: PDF с. 60, 61.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 18,
            "externalId": "mathematics-merzlyak-standard-2018:10.03.b",
            "sourceCardId": "10.03.b",
            "sourceReference": "ДЖЕРЕЛО 10.03.b; PDF с. 60, 61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Яка рівність описує парність функції \\(\\sin\\) на її області визначення?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\sin(-\\alpha)=\\cos\\alpha\\)",
                "textHtml": "<p>\\(\\sin(-\\alpha)=\\cos\\alpha\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\sin(-\\alpha)=-\\sin\\alpha\\)",
                "textHtml": "<p>\\(\\sin(-\\alpha)=-\\sin\\alpha\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\sin(-\\alpha)=-\\cos\\alpha\\)",
                "textHtml": "<p>\\(\\sin(-\\alpha)=-\\cos\\alpha\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\sin(-\\alpha)=\\sin\\alpha\\)",
                "textHtml": "<p>\\(\\sin(-\\alpha)=\\sin\\alpha\\)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Синус задає ординату точки кола; відбиття відносно горизонтальної осі змінює її знак: $\\sin(-\\alpha)=-\\sin\\alpha$. Джерело: PDF с. 60, 61.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 19,
            "externalId": "mathematics-merzlyak-standard-2018:10.03.c",
            "sourceCardId": "10.03.c",
            "sourceReference": "ДЖЕРЕЛО 10.03.c; PDF с. 60, 61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_10_ТЕСТИ_19.md",
            "type": "single",
            "topic": "§10. Знаки значень тригонометричних функцій. Парність і непарність тригонометричних функцій",
            "questionHtml": "<p>Яка рівність описує парність функції \\(\\operatorname{tg}\\) на її області визначення?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\operatorname{tg}(-\\alpha)=\\operatorname{tg}\\alpha\\)",
                "textHtml": "<p>\\(\\operatorname{tg}(-\\alpha)=\\operatorname{tg}\\alpha\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\operatorname{tg}(-\\alpha)=1+\\operatorname{tg}\\alpha\\)",
                "textHtml": "<p>\\(\\operatorname{tg}(-\\alpha)=1+\\operatorname{tg}\\alpha\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\operatorname{tg}(-\\alpha)=-\\operatorname{tg}\\alpha\\)",
                "textHtml": "<p>\\(\\operatorname{tg}(-\\alpha)=-\\operatorname{tg}\\alpha\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\operatorname{tg}(-\\alpha)=\\frac{1}{\\operatorname{tg}\\alpha}\\)",
                "textHtml": "<p>\\(\\operatorname{tg}(-\\alpha)=\\frac{1}{\\operatorname{tg}\\alpha}\\)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Оскільки $\\operatorname{tg}\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$, непарність синуса й парність косинуса дають $\\operatorname{tg}(-\\alpha)=-\\operatorname{tg}\\alpha$. Джерело: PDF с. 60, 61.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-11",
        "label": "§11. Властивості та графіки тригонометричних функцій",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:11.01",
            "sourceCardId": "11.01",
            "sourceReference": "ДЖЕРЕЛО 11.01; PDF с. 63.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Яка умова визначає періодичність f?</p>",
            "options": [
              {
                "key": "А",
                "text": "Існує $T \\ne 0$, і для всіх $x \\in D(f)$ визначені та рівні $f(x-T), f(x), f(x+T)$",
                "textHtml": "<p>Існує $T \\ne 0$, і для всіх $x \\in D(f)$ визначені та рівні $f(x-T), f(x), f(x+T)$</p>"
              },
              {
                "key": "Б",
                "text": "Для всіх \\(x\\in D(f)\\) виконується \\(f(x+T)=-f(x)\\) без інших умов",
                "textHtml": "<p>Для всіх \\(x\\in D(f)\\) виконується \\(f(x+T)=-f(x)\\) без інших умов</p>"
              },
              {
                "key": "В",
                "text": "Існує $T \\ne 0$, і лише для одного x виконується $f(x+T) = f(x)$",
                "textHtml": "<p>Існує $T \\ne 0$, і лише для одного x виконується $f(x+T) = f(x)$</p>"
              },
              {
                "key": "Г",
                "text": "Існує $T = 0$, і для всіх $x \\in D(f)$ виконується $f(x+T) = f(x)$",
                "textHtml": "<p>Існує $T = 0$, і для всіх $x \\in D(f)$ виконується $f(x+T) = f(x)$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Періодичність означає повторення значень через сталий ненульовий зсув на всій області. Область має допускати ці зсуви. Джерело: PDF с. 63.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:11.02",
            "sourceCardId": "11.02",
            "sourceReference": "ДЖЕРЕЛО 11.02; PDF с. 63, 64.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Як називають найменший додатний період функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Найбільший додатний період",
                "textHtml": "<p>Найбільший додатний період</p>"
              },
              {
                "key": "Б",
                "text": "Найменший додатний період, якщо він існує",
                "textHtml": "<p>Найменший додатний період, якщо він існує</p>"
              },
              {
                "key": "В",
                "text": "Будь-яке число, для якого функція визначена",
                "textHtml": "<p>Будь-яке число, для якого функція визначена</p>"
              },
              {
                "key": "Г",
                "text": "Нульовий зсув аргументу",
                "textHtml": "<p>Нульовий зсув аргументу</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Головний період визначають серед усіх додатних періодів як найменший. Для деяких періодичних функцій такого числа може не бути. Джерело в підручнику: PDF с. 63, 64.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.a",
            "sourceCardId": "11.03.a",
            "sourceReference": "ДЖЕРЕЛО 11.03.a; PDF с. 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область визначення функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Кут повороту можна задати будь-яким дійсним числом; тому значення синуса існує для кожного $x \\in \\mathbb{R}$. Джерело: PDF с. 69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.b",
            "sourceCardId": "11.03.b",
            "sourceReference": "ДЖЕРЕЛО 11.03.b; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область значень функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "В",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Ордината точки одиничного кола змінюється лише в межах від -1 до 1 і досягає обох меж. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.c",
            "sourceCardId": "11.03.c",
            "sourceReference": "ДЖЕРЕЛО 11.03.c; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Головний період функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\pi$",
                "textHtml": "<p>$\\pi$</p>"
              },
              {
                "key": "Б",
                "text": "$2\\pi$",
                "textHtml": "<p>$2\\pi$</p>"
              },
              {
                "key": "В",
                "text": "$4\\pi$",
                "textHtml": "<p>$4\\pi$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\pi}{2}$",
                "textHtml": "<p>$\\frac{\\pi}{2}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Через повний оберт положення точки повторюється; найменший додатний період синуса дорівнює $2\\pi$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.d",
            "sourceCardId": "11.03.d",
            "sourceReference": "ДЖЕРЕЛО 11.03.d; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Нулі функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Синус нульовий тоді, коли точка лежить на горизонтальній осі, тобто $x = \\pi n, n \\in \\mathbb{Z}$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.e",
            "sourceCardId": "11.03.e",
            "sourceReference": "ДЖЕРЕЛО 11.03.e; PDF с. 60–61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Парність функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Б",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "В",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "Г",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "За переходу від $x$ до $-x$ ордината змінює знак: $\\sin(-x)=-\\sin x$, отже синус непарний. Джерело: PDF с. 60–61.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.f",
            "sourceCardId": "11.03.f",
            "sourceReference": "ДЖЕРЕЛО 11.03.f; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки зростання функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\left[-\\frac{\\pi}{2}+2\\pi n;\\frac{\\pi}{2}+2\\pi n\\right],\\ n\\in\\mathbb{Z}\\)",
                "textHtml": "<p>\\(\\left[-\\frac{\\pi}{2}+2\\pi n;\\frac{\\pi}{2}+2\\pi n\\right],\\ n\\in\\mathbb{Z}\\)</p>"
              },
              {
                "key": "В",
                "text": "$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Від \\( -\\frac{\\pi}{2}+2\\pi n\\) до \\(\\frac{\\pi}{2}+2\\pi n\\) синус піднімається від -1 до 1. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.g",
            "sourceCardId": "11.03.g",
            "sourceReference": "ДЖЕРЕЛО 11.03.g; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки спадання функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\left[-\\frac{\\pi}{2}+2\\pi n;\\frac{\\pi}{2}+2\\pi n\\right],\\ n\\in\\mathbb{Z}\\)",
                "textHtml": "<p>\\(\\left[-\\frac{\\pi}{2}+2\\pi n;\\frac{\\pi}{2}+2\\pi n\\right],\\ n\\in\\mathbb{Z}\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Від \\(\\frac{\\pi}{2}+2\\pi n\\) до \\(\\frac{3\\pi}{2}+2\\pi n\\) ордината зменшується від 1 до -1. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.h",
            "sourceCardId": "11.03.h",
            "sourceReference": "ДЖЕРЕЛО 11.03.h; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найбільше значення функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "0",
                "textHtml": "<p>0</p>"
              },
              {
                "key": "Б",
                "text": "1",
                "textHtml": "<p>1</p>"
              },
              {
                "key": "В",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "Г",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Значення 1 — найвища ордината кола; синус досягає її при $x =\\frac{\\pi}{2}+2\\pi n$. Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.i",
            "sourceCardId": "11.03.i",
            "sourceReference": "ДЖЕРЕЛО 11.03.i; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найменше значення функції $y = \\sin x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "Б",
                "text": "0",
                "textHtml": "<p>0</p>"
              },
              {
                "key": "В",
                "text": "1",
                "textHtml": "<p>1</p>"
              },
              {
                "key": "Г",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Значення -1 — найнижча ордината; воно виникає при $x =$ -$\\frac{\\pi}{2}+2\\pi n$. Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:11.03.j",
            "sourceCardId": "11.03.j",
            "sourceReference": "ДЖЕРЕЛО 11.03.j; PDF с. 64, 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Який набір властивостей правильно описує функцію $y=\\sin x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, нулі $x=\\pi n$; функція непарна.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, нулі $x=\\pi n$; функція непарна.</p>"
              },
              {
                "key": "Б",
                "text": "Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, нулі $x=\\frac{\\pi}{2}+\\pi n$; функція парна.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, нулі $x=\\frac{\\pi}{2}+\\pi n$; функція парна.</p>"
              },
              {
                "key": "В",
                "text": "Область визначення — $\\frac{\\mathbb{R}\\setminus\\{\\pi}{2}+\\pi n\\}$, область значень — $\\mathbb{R}$, період $\\pi$; функція непарна.",
                "textHtml": "<p>Область визначення — $\\frac{\\mathbb{R}\\setminus\\{\\pi}{2}+\\pi n\\}$, область значень — $\\mathbb{R}$, період $\\pi$; функція непарна.</p>"
              },
              {
                "key": "Г",
                "text": "Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, усі нулі мають вигляд $x=2\\pi n$.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}$, область значень — $[-1,1]$, період $2\\pi$, усі нулі мають вигляд $x=2\\pi n$.</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Синус визначений для всіх дійсних x, набуває значень від −1 до 1, має головний період $2\\pi$ і є непарною функцією. Його нулі — усі цілі кратні $\\pi$.\n\n--- Джерело: PDF с. 64,65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.a",
            "sourceCardId": "11.04.a",
            "sourceReference": "ДЖЕРЕЛО 11.04.a; PDF с. 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область визначення функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              },
              {
                "key": "Б",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Для кожного дійсного кута повороту визначена абсциса точки кола, тому область косинуса — $\\mathbb{R}$. Джерело: PDF с. 69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 14,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.b",
            "sourceCardId": "11.04.b",
            "sourceReference": "ДЖЕРЕЛО 11.04.b; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область значень функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "Г",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Абсциса одиничного кола охоплює проміжок від -1 до 1 включно. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 15,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.c",
            "sourceCardId": "11.04.c",
            "sourceReference": "ДЖЕРЕЛО 11.04.c; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Головний період функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{\\pi}{2}$",
                "textHtml": "<p>$\\frac{\\pi}{2}$</p>"
              },
              {
                "key": "Б",
                "text": "$2\\pi$",
                "textHtml": "<p>$2\\pi$</p>"
              },
              {
                "key": "В",
                "text": "$4\\pi$",
                "textHtml": "<p>$4\\pi$</p>"
              },
              {
                "key": "Г",
                "text": "$\\pi$",
                "textHtml": "<p>$\\pi$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Положення точки повторюється після цілого оберту; найменший додатний період косинуса — $2\\pi$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 16,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.d",
            "sourceCardId": "11.04.d",
            "sourceReference": "ДЖЕРЕЛО 11.04.d; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Нулі функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Косинус обертається в нуль на вертикальній осі кола, тобто при $x =\\frac{\\pi}{2}+\\pi n$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 17,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.e",
            "sourceCardId": "11.04.e",
            "sourceReference": "ДЖЕРЕЛО 11.04.e; PDF с. 60–61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Парність функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              },
              {
                "key": "Б",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "В",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              },
              {
                "key": "Г",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Віддзеркалення точки кола відносно осі абсцис не змінює її $x$-координату, тому $\\cos(-x)=\\cos x$. Джерело: PDF с. 60–61.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 18,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.f",
            "sourceCardId": "11.04.f",
            "sourceReference": "ДЖЕРЕЛО 11.04.f; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки зростання функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              },
              {
                "key": "В",
                "text": "$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$[\\pi + 2\\pi n; 2\\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\pi + 2\\pi n; 2\\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "На $[\\pi+2\\pi n; 2\\pi+2\\pi n]$ абсциса зростає від -1 до 1. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 19,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.g",
            "sourceCardId": "11.04.g",
            "sourceReference": "ДЖЕРЕЛО 11.04.g; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки спадання функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              },
              {
                "key": "Б",
                "text": "$[\\pi + 2\\pi n; 2\\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\pi + 2\\pi n; 2\\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "На $[2\\pi n; \\pi+2\\pi n]$ значення косинуса спадають від 1 до -1. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 20,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.h",
            "sourceCardId": "11.04.h",
            "sourceReference": "ДЖЕРЕЛО 11.04.h; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найбільше значення функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "0",
                "textHtml": "<p>0</p>"
              },
              {
                "key": "Б",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              },
              {
                "key": "В",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "Г",
                "text": "1",
                "textHtml": "<p>1</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Крайня права точка має x-координату 1 і відповідає кутам $2\\pi n$. Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 21,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.i",
            "sourceCardId": "11.04.i",
            "sourceReference": "ДЖЕРЕЛО 11.04.i; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найменше значення функції $y = \\cos x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              },
              {
                "key": "Б",
                "text": "0",
                "textHtml": "<p>0</p>"
              },
              {
                "key": "В",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "Г",
                "text": "1",
                "textHtml": "<p>1</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Крайній лівій точці належить абсциса -1; відповідні кути $x = \\pi+2\\pi n$. Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 22,
            "externalId": "mathematics-merzlyak-standard-2018:11.04.j",
            "sourceCardId": "11.04.j",
            "sourceReference": "ДЖЕРЕЛО 11.04.j; PDF с. 66, 67, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Який набір властивостей правильно описує функцію $y=\\cos x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Нулі мають вигляд $x=\\pi n$; функція непарна, має період $2\\pi$ та область значень $[-1,1]$.",
                "textHtml": "<p>Нулі мають вигляд $x=\\pi n$; функція непарна, має період $2\\pi$ та область значень $[-1,1]$.</p>"
              },
              {
                "key": "Б",
                "text": "Нулі мають вигляд $x=\\frac{\\pi}{2}+\\pi n$; функція парна, має період $2\\pi$ та область значень $[-1,1]$.",
                "textHtml": "<p>Нулі мають вигляд $x=\\frac{\\pi}{2}+\\pi n$; функція парна, має період $2\\pi$ та область значень $[-1,1]$.</p>"
              },
              {
                "key": "В",
                "text": "Нулі мають вигляд $x=\\frac{\\pi}{2}+2\\pi n$; функція парна, має період $2\\pi$ та область значень $[-1,1]$.",
                "textHtml": "<p>Нулі мають вигляд $x=\\frac{\\pi}{2}+2\\pi n$; функція парна, має період $2\\pi$ та область значень $[-1,1]$.</p>"
              },
              {
                "key": "Г",
                "text": "Область визначення виключає $\\frac{\\pi}{2}+\\pi n$; функція непарна, має період $\\pi$ та набуває всіх дійсних значень.",
                "textHtml": "<p>Область визначення виключає $\\frac{\\pi}{2}+\\pi n$; функція непарна, має період $\\pi$ та набуває всіх дійсних значень.</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Косинус має область значень $[-1,1]$, головний період $2\\pi$ і є парною функцією. Усі його нулі задаються формулою $x=\\frac{\\pi}{2}+\\pi n$, де $n\\in\\mathbb{Z}$.\n\n--- Джерело: PDF с. 66,67,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 23,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.a",
            "sourceCardId": "11.05.a",
            "sourceReference": "ДЖЕРЕЛО 11.05.a; PDF с. 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область визначення функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              },
              {
                "key": "В",
                "text": "$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2} + \\pi n \\mid n \\in \\mathbb{Z}\\right\\}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Дріб $\\frac{\\sin x}{\\cos x}$ існує лише за ненульового $\\cos x$, отже виключаються $x = \\frac{\\pi}{2}+\\pi n$. Джерело: PDF с. 69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 24,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.b",
            "sourceCardId": "11.05.b",
            "sourceReference": "ДЖЕРЕЛО 11.05.b; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Область значень функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\mathbb{R}$",
                "textHtml": "<p>$\\mathbb{R}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\mathbb{R}\\setminus\\{0\\}$",
                "textHtml": "<p>$\\mathbb{R}\\setminus\\{0\\}$</p>"
              },
              {
                "key": "В",
                "text": "[-1; 1]",
                "textHtml": "<p>[-1; 1]</p>"
              },
              {
                "key": "Г",
                "text": "(-1; 1)",
                "textHtml": "<p>(-1; 1)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "На будь-якій одній неперервній гілці тангенс приймає значення від як завгодно малих до як завгодно великих; його область значень — $\\mathbb{R}$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 25,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.c",
            "sourceCardId": "11.05.c",
            "sourceReference": "ДЖЕРЕЛО 11.05.c; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Головний період функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\pi$",
                "textHtml": "<p>$\\pi$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{\\pi}{2}$",
                "textHtml": "<p>$\\frac{\\pi}{2}$</p>"
              },
              {
                "key": "В",
                "text": "$4\\pi$",
                "textHtml": "<p>$4\\pi$</p>"
              },
              {
                "key": "Г",
                "text": "$2\\pi$",
                "textHtml": "<p>$2\\pi$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "При додаванні $\\pi$ обидві координати точки кола міняють знак, тому їхнє відношення не змінюється; період дорівнює $\\pi$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 26,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.d",
            "sourceCardId": "11.05.d",
            "sourceReference": "ДЖЕРЕЛО 11.05.d; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Нулі функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{4}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{3}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Нуль тангенса виникає, коли чисельник $\\sin x$ дорівнює нулю й знаменник не нульовий: $x=\\pi n$. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 27,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.e",
            "sourceCardId": "11.05.e",
            "sourceReference": "ДЖЕРЕЛО 11.05.e; PDF с. 60–61.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Парність функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Ні парна, ні непарна",
                "textHtml": "<p>Ні парна, ні непарна</p>"
              },
              {
                "key": "Б",
                "text": "Одночасно парна й непарна",
                "textHtml": "<p>Одночасно парна й непарна</p>"
              },
              {
                "key": "В",
                "text": "Непарна",
                "textHtml": "<p>Непарна</p>"
              },
              {
                "key": "Г",
                "text": "Парна",
                "textHtml": "<p>Парна</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "$\\operatorname{tg}(-x)=\\frac{\\sin(-x)}{\\cos(-x)}$. Чисельник дорівнює $-\\sin x$, а знаменник — $\\cos x$, отже $\\operatorname{tg}(-x)=-\\operatorname{tg}x$. Джерело: PDF с. 60–61.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 28,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.f",
            "sourceCardId": "11.05.f",
            "sourceReference": "ДЖЕРЕЛО 11.05.f; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки зростання функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[2\\pi n; \\pi + 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{2}+ 2\\pi n;\\frac{3\\pi}{2}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "\\(\\left(-\\frac{\\pi}{2}+\\pi n;\\frac{\\pi}{2}+\\pi n\\right),\\ n\\in\\mathbb{Z}\\)",
                "textHtml": "<p>\\(\\left(-\\frac{\\pi}{2}+\\pi n;\\frac{\\pi}{2}+\\pi n\\right),\\ n\\in\\mathbb{Z}\\)</p>"
              },
              {
                "key": "Г",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Між сусідніми виключеними аргументами значення тангенса строго збільшуються. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 29,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.g",
            "sourceCardId": "11.05.g",
            "sourceReference": "ДЖЕРЕЛО 11.05.g; PDF с. 64, 65, 66, 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Проміжки спадання функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$",
                "textHtml": "<p>$[\\frac{\\pi}{4}+ 2\\pi n;\\frac{3\\pi}{4}+ 2\\pi n], n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\left(-\\frac{\\pi}{2}+\\pi n;\\frac{\\pi}{2}+\\pi n\\right),\\ n\\in\\mathbb{Z}\\)",
                "textHtml": "<p>\\(\\left(-\\frac{\\pi}{2}+\\pi n;\\frac{\\pi}{2}+\\pi n\\right),\\ n\\in\\mathbb{Z}\\)</p>"
              },
              {
                "key": "В",
                "text": "Уся область визначення без поділу на проміжки",
                "textHtml": "<p>Уся область визначення без поділу на проміжки</p>"
              },
              {
                "key": "Г",
                "text": "Проміжків спадання немає",
                "textHtml": "<p>Проміжків спадання немає</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Тангенс зростає на кожному проміжку визначення, тому спадних проміжків немає. Джерело: PDF с. 64,65,66,67,68,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 30,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.h",
            "sourceCardId": "11.05.h",
            "sourceReference": "ДЖЕРЕЛО 11.05.h; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найбільше значення функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "Б",
                "text": "1",
                "textHtml": "<p>1</p>"
              },
              {
                "key": "В",
                "text": "0",
                "textHtml": "<p>0</p>"
              },
              {
                "key": "Г",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Поблизу вертикальних асимптот значення можуть бути як завгодно великими, тому максимального значення немає. Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 31,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.i",
            "sourceCardId": "11.05.i",
            "sourceReference": "ДЖЕРЕЛО 11.05.i; PDF с. 65, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Найменше значення функції $y = \\operatorname{tg} x$:</p>",
            "options": [
              {
                "key": "А",
                "text": "-1",
                "textHtml": "<p>-1</p>"
              },
              {
                "key": "Б",
                "text": "Не існує",
                "textHtml": "<p>Не існує</p>"
              },
              {
                "key": "В",
                "text": "1",
                "textHtml": "<p>1</p>"
              },
              {
                "key": "Г",
                "text": "0",
                "textHtml": "<p>0</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Тангенс також не обмежений знизу, отже мінімум не досягається.\n\n--- Джерело: PDF с. 65,69.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 32,
            "externalId": "mathematics-merzlyak-standard-2018:11.05.j",
            "sourceCardId": "11.05.j",
            "sourceReference": "ДЖЕРЕЛО 11.05.j; PDF с. 67, 68, 69.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_11_ТЕСТИ_32.md",
            "type": "single",
            "topic": "§11. Властивості та графіки тригонометричних функцій",
            "questionHtml": "<p>Який набір властивостей правильно описує функцію $y=\\operatorname{tg}x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вона визначена на всій $\\mathbb{R}$, має область значень $[-1,1]$ і період $2\\pi$.",
                "textHtml": "<p>Вона визначена на всій $\\mathbb{R}$, має область значень $[-1,1]$ і період $2\\pi$.</p>"
              },
              {
                "key": "Б",
                "text": "Вона визначена на всій $\\mathbb{R}$, має область значень $[-1,1]$, є непарною й має період $2\\pi$.",
                "textHtml": "<p>Вона визначена на всій $\\mathbb{R}$, має область значень $[-1,1]$, є непарною й має період $2\\pi$.</p>"
              },
              {
                "key": "В",
                "text": "Область визначення — $\\frac{\\mathbb{R}\\setminus\\{\\pi}{2}+\\pi n:n\\in\\mathbb{Z}\\}$, область значень — $\\mathbb{R}$, головний період — $\\pi$.",
                "textHtml": "<p>Область визначення — $\\frac{\\mathbb{R}\\setminus\\{\\pi}{2}+\\pi n:n\\in\\mathbb{Z}\\}$, область значень — $\\mathbb{R}$, головний період — $\\pi$.</p>"
              },
              {
                "key": "Г",
                "text": "Область визначення — $\\mathbb{R}\\setminus\\{\\pi n:n\\in\\mathbb{Z}\\}$, область значень — $\\mathbb{R}$, головний період — $\\pi$.",
                "textHtml": "<p>Область визначення — $\\mathbb{R}\\setminus\\{\\pi n:n\\in\\mathbb{Z}\\}$, область значень — $\\mathbb{R}$, головний період — $\\pi$.</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Тангенс не визначений у точках $\\frac{\\pi}{2}+\\pi n$, набуває всіх дійсних значень і має головний період $\\pi$. Він зростає на кожному проміжку області визначення. Джерело: PDF с. 67,68,69.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-12",
        "label": "§12. Основні співвідношення між тригонометричними функціями одного й того самого аргументу",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_12_ТЕСТИ_2.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:12.01",
            "sourceCardId": "12.01",
            "sourceReference": "ДЖЕРЕЛО 12.01; PDF с. 72, 73.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_12_ТЕСТИ_2.md",
            "type": "single",
            "topic": "§12. Основні співвідношення між тригонометричними функціями одного й того самого аргументу",
            "questionHtml": "<p>Яка тотожність виражає зв’язок квадратів синуса й косинуса одного аргументу?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sin \\alpha + \\cos \\alpha = 1$",
                "textHtml": "<p>$\\sin \\alpha + \\cos \\alpha = 1$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha = 1$",
                "textHtml": "<p>$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha = 1$</p>"
              },
              {
                "key": "В",
                "text": "$\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$",
                "textHtml": "<p>$\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sin \\alpha \\cdot \\cos \\alpha = 1$",
                "textHtml": "<p>$\\sin \\alpha \\cdot \\cos \\alpha = 1$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Координати одиничного кола мають суму квадратів 1. Це справедливо для будь-якого кута повороту. Джерело: PDF с. 72,73.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:12.02",
            "sourceCardId": "12.02",
            "sourceReference": "ДЖЕРЕЛО 12.02; PDF с. 73.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_12_ТЕСТИ_2.md",
            "type": "single",
            "topic": "§12. Основні співвідношення між тригонометричними функціями одного й того самого аргументу",
            "questionHtml": "<p>Яка тотожність пов’язує тангенс і косинус за $\\cos \\alpha \\ne 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$1 + \\operatorname{tg}^{2}\\alpha =\\frac{1}{\\sin^{2}\\alpha}$",
                "textHtml": "<p>$1 + \\operatorname{tg}^{2}\\alpha =\\frac{1}{\\sin^{2}\\alpha}$</p>"
              },
              {
                "key": "Б",
                "text": "$1 + \\operatorname{tg}^{2}\\alpha =\\frac{1}{\\cos^{2}\\alpha}$",
                "textHtml": "<p>$1 + \\operatorname{tg}^{2}\\alpha =\\frac{1}{\\cos^{2}\\alpha}$</p>"
              },
              {
                "key": "В",
                "text": "1 - $\\operatorname{tg}^{2}\\alpha =\\frac{1}{\\cos^{2}\\alpha}$",
                "textHtml": "<p>1 - $\\operatorname{tg}^{2}\\alpha =\\frac{1}{\\cos^{2}\\alpha}$</p>"
              },
              {
                "key": "Г",
                "text": "$1 + \\operatorname{tg}^{2}\\alpha = \\cos^{2}\\alpha$",
                "textHtml": "<p>$1 + \\operatorname{tg}^{2}\\alpha = \\cos^{2}\\alpha$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Ділення основної тотожності на ненульовий квадрат косинуса дає $\\operatorname{tg}^{2}\\alpha + 1 =\\frac{1}{\\cos^{2}\\alpha}$. Умова ненульовості зберігає визначеність. Джерело: PDF с. 73.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-13",
        "label": "§13. Формули додавання",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:13.01",
            "sourceCardId": "13.01",
            "sourceReference": "ДЖЕРЕЛО 13.01; PDF с. 76.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює \\(\\cos(\\alpha-\\beta)\\) для всіх $\\alpha,\\beta \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta\\)</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "При косинусі різниці додають добуток косинусів і добуток синусів. Джерело: PDF с. 76.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:13.02",
            "sourceCardId": "13.02",
            "sourceReference": "ДЖЕРЕЛО 13.02; PDF с. 76.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\cos(\\alpha+\\beta)$ для всіх $\\alpha,\\beta \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\cos \\alpha \\cos \\beta + \\sin \\alpha \\sin \\beta$",
                "textHtml": "<p>$\\cos \\alpha \\cos \\beta + \\sin \\alpha \\sin \\beta$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$",
                "textHtml": "<p>$\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$</p>"
              },
              {
                "key": "В",
                "text": "$\\sin \\alpha$ $\\cos \\beta$ - $\\cos \\alpha$ $\\sin \\beta$",
                "textHtml": "<p>$\\sin \\alpha$ $\\cos \\beta$ - $\\cos \\alpha$ $\\sin \\beta$</p>"
              },
              {
                "key": "Г",
                "text": "$\\cos \\alpha$ $\\cos \\beta$ - $\\sin \\alpha$ $\\sin \\beta$",
                "textHtml": "<p>$\\cos \\alpha$ $\\cos \\beta$ - $\\sin \\alpha$ $\\sin \\beta$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Для косинуса суми між добутками косинусів і синусів стоїть мінус. Джерело: PDF с. 76.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:13.03",
            "sourceCardId": "13.03",
            "sourceReference": "ДЖЕРЕЛО 13.03; PDF с. 76.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\sin(\\alpha+\\beta)$ для всіх $\\alpha,\\beta \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\cos \\alpha$ $\\cos \\beta$ - $\\sin \\alpha$ $\\sin \\beta$",
                "textHtml": "<p>$\\cos \\alpha$ $\\cos \\beta$ - $\\sin \\alpha$ $\\sin \\beta$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin \\alpha$ $\\cos \\beta$ - $\\cos \\alpha$ $\\sin \\beta$",
                "textHtml": "<p>$\\sin \\alpha$ $\\cos \\beta$ - $\\cos \\alpha$ $\\sin \\beta$</p>"
              },
              {
                "key": "В",
                "text": "$\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$",
                "textHtml": "<p>$\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$</p>"
              },
              {
                "key": "Г",
                "text": "$\\cos \\alpha \\cos \\beta + \\sin \\alpha \\sin \\beta$",
                "textHtml": "<p>$\\cos \\alpha \\cos \\beta + \\sin \\alpha \\sin \\beta$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Синус суми є сумою двох перехресних добутків синуса та косинуса. Джерело: PDF с. 76.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:13.04",
            "sourceCardId": "13.04",
            "sourceReference": "ДЖЕРЕЛО 13.04; PDF с. 76.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює \\(\\sin(\\alpha-\\beta)\\) для всіх $\\alpha,\\beta \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta\\)",
                "textHtml": "<p>\\(\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta\\)</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У формулі синуса різниці порядок аргументів визначає порядок перехресних добутків і знак мінус. Джерело: PDF с. 76.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:13.05",
            "sourceCardId": "13.05",
            "sourceReference": "ДЖЕРЕЛО 13.05; PDF с. 76, 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\operatorname{tg}(\\alpha+\\beta)=\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$ за умов $\\cos\\alpha\\ne0$, $\\cos\\beta\\ne0$ і $\\cos(\\alpha+\\beta)\\ne0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\operatorname{tg}(\\alpha+\\beta)=\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\operatorname{tg}(\\alpha+\\beta)=\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              },
              {
                "key": "В",
                "text": "$\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta$",
                "textHtml": "<p>$\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta$</p>"
              },
              {
                "key": "Г",
                "text": "$\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Із формул додавання ділимо синус суми на косинус суми; після скорочення на $\\cos\\alpha\\cos\\beta$ у знаменнику залишається $1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta$. Джерело: PDF с. 76,77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:13.06",
            "sourceCardId": "13.06",
            "sourceReference": "ДЖЕРЕЛО 13.06; PDF с. 76, 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\operatorname{tg}(\\alpha-\\beta)=\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$ за умов $\\cos\\alpha\\ne0$, $\\cos\\beta\\ne0$ і $\\cos(\\alpha-\\beta)\\ne0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\operatorname{tg}(\\alpha-\\beta)=\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\operatorname{tg}(\\alpha-\\beta)=\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\dfrac{\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              },
              {
                "key": "В",
                "text": "$\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta$",
                "textHtml": "<p>$\\operatorname{tg}\\alpha-\\operatorname{tg}\\beta$</p>"
              },
              {
                "key": "Г",
                "text": "$\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",
                "textHtml": "<p>$\\dfrac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Із формул додавання ділимо синус різниці на косинус різниці; після скорочення на $\\cos\\alpha\\cos\\beta$ у знаменнику залишається $1+\\operatorname{tg}\\alpha\\operatorname{tg}\\beta$. Джерело: PDF с. 76,77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:13.07.a",
            "sourceCardId": "13.07.a",
            "sourceReference": "ДЖЕРЕЛО 13.07.a; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\cos 2\\alpha$ для всіх $\\alpha \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha$",
                "textHtml": "<p>$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "2 $\\sin \\alpha$ $\\cos \\alpha$",
                "textHtml": "<p>2 $\\sin \\alpha$ $\\cos \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$\\cos^{2}\\alpha + \\sin^{2}\\alpha$",
                "textHtml": "<p>$\\cos^{2}\\alpha + \\sin^{2}\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "$\\cos^{2}\\alpha$ - $\\sin^{2}\\alpha$",
                "textHtml": "<p>$\\cos^{2}\\alpha$ - $\\sin^{2}\\alpha$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Поклавши $\\beta = \\alpha$ у формулі косинуса суми, отримуємо різницю квадратів косинуса й синуса. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:13.07.b",
            "sourceCardId": "13.07.b",
            "sourceReference": "ДЖЕРЕЛО 13.07.b; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\cos 2\\alpha$ для всіх $\\alpha \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$1 - 2\\cos^{2}\\alpha$",
                "textHtml": "<p>$1 - 2\\cos^{2}\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$2\\cos^{2}\\alpha - 1$",
                "textHtml": "<p>$2\\cos^{2}\\alpha - 1$</p>"
              },
              {
                "key": "В",
                "text": "$2\\cos^{2}\\alpha + 1$",
                "textHtml": "<p>$2\\cos^{2}\\alpha + 1$</p>"
              },
              {
                "key": "Г",
                "text": "$\\cos^{2}\\alpha - 1$",
                "textHtml": "<p>$\\cos^{2}\\alpha - 1$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Замінивши $\\sin^{2}\\alpha$ на $1-\\cos^{2}\\alpha$ у різниці квадратів, дістаємо $\\cos 2\\alpha=2\\cos^{2}\\alpha-1$. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:13.07.c",
            "sourceCardId": "13.07.c",
            "sourceReference": "ДЖЕРЕЛО 13.07.c; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\cos 2\\alpha$ для всіх $\\alpha \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$1 - 2\\sin^{2}\\alpha$",
                "textHtml": "<p>$1 - 2\\sin^{2}\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$1 - \\sin^{2}\\alpha$",
                "textHtml": "<p>$1 - \\sin^{2}\\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$1 + 2\\sin^{2}\\alpha$",
                "textHtml": "<p>$1 + 2\\sin^{2}\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "$2\\sin^{2}\\alpha - 1$",
                "textHtml": "<p>$2\\sin^{2}\\alpha - 1$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Заміна $\\cos^{2}\\alpha$ на $1-\\sin^{2}\\alpha$ в різниці квадратів дає $1-2\\sin^{2}\\alpha$. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:13.07.d",
            "sourceCardId": "13.07.d",
            "sourceReference": "ДЖЕРЕЛО 13.07.d; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\sin 2\\alpha$ для всіх $\\alpha \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha$",
                "textHtml": "<p>$\\sin^{2}\\alpha$ - $\\cos^{2}\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sin \\alpha + \\cos \\alpha$",
                "textHtml": "<p>$\\sin \\alpha + \\cos \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "2 $\\sin \\alpha$ $\\cos \\alpha$",
                "textHtml": "<p>2 $\\sin \\alpha$ $\\cos \\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sin^{2}\\alpha + \\cos^{2}\\alpha$",
                "textHtml": "<p>$\\sin^{2}\\alpha + \\cos^{2}\\alpha$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У формулі синуса суми при $\\beta=\\alpha$ два перехресні добутки однакові, тому їхня сума дорівнює 2sin $\\alpha$ $\\cos \\alpha$. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:13.07.e",
            "sourceCardId": "13.07.e",
            "sourceReference": "ДЖЕРЕЛО 13.07.e; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\operatorname{tg} 2\\alpha$, якщо $\\cos \\alpha \\ne 0$ та $\\cos 2\\alpha \\ne 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{2\\operatorname{tg}^{2}\\alpha}{(1-\\operatorname{tg} \\alpha)}$",
                "textHtml": "<p>$\\frac{2\\operatorname{tg}^{2}\\alpha}{(1-\\operatorname{tg} \\alpha)}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{2\\operatorname{tg} \\alpha}{(1-\\operatorname{tg}^{2}\\alpha)}$",
                "textHtml": "<p>$\\frac{2\\operatorname{tg} \\alpha}{(1-\\operatorname{tg}^{2}\\alpha)}$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{2\\operatorname{tg} \\alpha}{(1+\\operatorname{tg}^{2}\\alpha)}$",
                "textHtml": "<p>$\\frac{2\\operatorname{tg} \\alpha}{(1+\\operatorname{tg}^{2}\\alpha)}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\operatorname{tg} \\alpha}{(1-\\operatorname{tg}^{2}\\alpha)}$",
                "textHtml": "<p>$\\frac{\\operatorname{tg} \\alpha}{(1-\\operatorname{tg}^{2}\\alpha)}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У формулі тангенса суми рівні аргументи дають подвоєний тангенс у чисельнику й $1-\\operatorname{tg}^{2}\\alpha$ у знаменнику. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:13.08.a",
            "sourceCardId": "13.08.a",
            "sourceReference": "ДЖЕРЕЛО 13.08.a; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\sin^{2}\\alpha$ за формулою пониження степеня?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(1-\\cos2\\alpha\\)",
                "textHtml": "<p>\\(1-\\cos2\\alpha\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\frac{1+\\cos2\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1+\\cos2\\alpha}{2}\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\frac{1-\\cos\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1-\\cos\\alpha}{2}\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\frac{1-\\cos2\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1-\\cos2\\alpha}{2}\\)</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Із тотожності $\\cos2\\alpha=1-2\\sin^{2}\\alpha$ виражаємо квадрат синуса: $\\sin^{2}\\alpha=\\frac{(1-\\cos2\\alpha)}{2}$. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:13.08.b",
            "sourceCardId": "13.08.b",
            "sourceReference": "ДЖЕРЕЛО 13.08.b; PDF с. 77.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_13_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§13. Формули додавання",
            "questionHtml": "<p>Який вираз дорівнює $\\cos^{2}\\alpha$ за формулою пониження степеня?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\frac{1+\\cos2\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1+\\cos2\\alpha}{2}\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\frac{1-\\cos2\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1-\\cos2\\alpha}{2}\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\frac{1+\\cos\\alpha}{2}\\)",
                "textHtml": "<p>\\(\\frac{1+\\cos\\alpha}{2}\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(1+\\cos2\\alpha\\)",
                "textHtml": "<p>\\(1+\\cos2\\alpha\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Перетворивши $\\cos2\\alpha=2\\cos^{2}\\alpha-1$, дістаємо $\\cos^{2}\\alpha=\\frac{(1+\\cos2\\alpha)}{2}$. Джерело: PDF с. 77.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-14",
        "label": "§14. Формули зведення",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_14_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:14.01.a",
            "sourceCardId": "14.01.a",
            "sourceReference": "ДЖЕРЕЛО 14.01.a; PDF с. 83.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_14_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§14. Формули зведення",
            "questionHtml": "<p>Як за правилом підручника визначають знак у формулі зведення?</p>",
            "options": [
              {
                "key": "А",
                "text": "Завжди ставлять знак «$+$»",
                "textHtml": "<p>Завжди ставлять знак «$+$»</p>"
              },
              {
                "key": "Б",
                "text": "Завжди ставлять знак «-»",
                "textHtml": "<p>Завжди ставлять знак «-»</p>"
              },
              {
                "key": "В",
                "text": "За знаком самого числа $\\alpha$ для всіх формул",
                "textHtml": "<p>За знаком самого числа $\\alpha$ для всіх формул</p>"
              },
              {
                "key": "Г",
                "text": "За знаком лівої частини, умовно взявши $\\frac{0 < \\alpha < \\pi}{2}$",
                "textHtml": "<p>За знаком лівої частини, умовно взявши $0 &lt; \\alpha &lt;\\frac{\\pi}{2}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "При умовному гострому $\\alpha$ синус і косинус $\\alpha$ додатні. Тому потрібний знак множника визначається знаком функції повного аргументу. Джерело: PDF с. 83.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:14.01.b",
            "sourceCardId": "14.01.b",
            "sourceReference": "ДЖЕРЕЛО 14.01.b; PDF с. 82, 83.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_14_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§14. Формули зведення",
            "questionHtml": "<p>Що відбувається з назвою функції у формулах зведення для $\\frac{\\pi}{2} \\pm \\alpha$ та $\\frac{3\\pi}{2} \\pm \\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Синус і косинус обидва замінюють тангенсом",
                "textHtml": "<p>Синус і косинус обидва замінюють тангенсом</p>"
              },
              {
                "key": "Б",
                "text": "Функцію замінюють її квадратом",
                "textHtml": "<p>Функцію замінюють її квадратом</p>"
              },
              {
                "key": "В",
                "text": "Назва функції завжди зберігається",
                "textHtml": "<p>Назва функції завжди зберігається</p>"
              },
              {
                "key": "Г",
                "text": "Синус замінюють косинусом, а косинус — синусом",
                "textHtml": "<p>Синус замінюють косинусом, а косинус — синусом</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Поворот на непарне число чвертей кола пов’язує абсцису з ординатою. Тому змінюється назва функції, а знак визначається її положенням. Джерело: PDF с. 82,83.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:14.01.c",
            "sourceCardId": "14.01.c",
            "sourceReference": "ДЖЕРЕЛО 14.01.c; PDF с. 83.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_14_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§14. Формули зведення",
            "questionHtml": "<p>Як змінюється назва синуса або косинуса при зведенні аргументу $\\pi \\pm \\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Обидві функції замінюють оберненими величинами",
                "textHtml": "<p>Обидві функції замінюють оберненими величинами</p>"
              },
              {
                "key": "Б",
                "text": "Синус і косинус міняють місцями",
                "textHtml": "<p>Синус і косинус міняють місцями</p>"
              },
              {
                "key": "В",
                "text": "Обидві функції замінюють тангенсом",
                "textHtml": "<p>Обидві функції замінюють тангенсом</p>"
              },
              {
                "key": "Г",
                "text": "Залишається тією самою",
                "textHtml": "<p>Залишається тією самою</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Зсув на $\\pi$ змінює знаки координат, але не міняє їх місцями. Тому назва функції зберігається. Джерело: PDF с. 83.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-15",
        "label": "§15. Рівняння cos x = b",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:15.01",
            "sourceCardId": "15.01",
            "sourceReference": "ДЖЕРЕЛО 15.01; PDF с. 85, 86.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>За якої умови на дійсне b рівняння $\\cos x = b$ має корені?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\left|b\\right| \\ge 1$",
                "textHtml": "<p>$\\left|b\\right| \\ge 1$</p>"
              },
              {
                "key": "Б",
                "text": "$b \\in \\mathbb{R}$ без обмежень",
                "textHtml": "<p>$b \\in \\mathbb{R}$ без обмежень</p>"
              },
              {
                "key": "В",
                "text": "$\\left|b\\right| < 1$",
                "textHtml": "<p>$\\left|b\\right| &lt; 1$</p>"
              },
              {
                "key": "Г",
                "text": "$\\left|b\\right| \\le 1$",
                "textHtml": "<p>$\\left|b\\right| \\le 1$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Область значень косинуса — замкнений проміжок [-1; 1]. Крайні значення також досягаються. Джерело: PDF с. 85,86.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:15.02",
            "sourceCardId": "15.02",
            "sourceReference": "ДЖЕРЕЛО 15.02; PDF с. 86, 87.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Скільки дійсних коренів на всій $\\mathbb{R}$ має $\\cos x = b$ за $\\left|b\\right| \\le 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Жодного",
                "textHtml": "<p>Жодного</p>"
              },
              {
                "key": "Б",
                "text": "Нескінченно багато",
                "textHtml": "<p>Нескінченно багато</p>"
              },
              {
                "key": "В",
                "text": "Рівно один",
                "textHtml": "<p>Рівно один</p>"
              },
              {
                "key": "Г",
                "text": "Рівно два",
                "textHtml": "<p>Рівно два</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Періодичність косинуса повторює кожний корінь через $2\\pi$. Тому навіть за $b = \\pm1$ множина коренів нескінченна. Джерело: PDF с. 86,87.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:15.03",
            "sourceCardId": "15.03",
            "sourceReference": "ДЖЕРЕЛО 15.03; PDF с. 87.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Які умови визначають $\\alpha = \\arccos b$ за $\\left|b\\right| \\le 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\alpha\\in[0;\\pi]\\) і \\(\\cos\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[0;\\pi]\\) і \\(\\cos\\alpha=b\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\operatorname{tg}\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\operatorname{tg}\\alpha=b\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\alpha\\in[0;\\pi]\\) і \\(\\sin\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[0;\\pi]\\) і \\(\\sin\\alpha=b\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\cos\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\cos\\alpha=b\\)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "На \\([0;\\pi]\\) косинус строго спадає від 1 до -1, тому для кожного допустимого b існує єдиний відповідний \\(\\alpha\\). Джерело: PDF с. 87.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:15.04",
            "sourceCardId": "15.04",
            "sourceReference": "ДЖЕРЕЛО 15.04; PDF с. 87, 88.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\cos x = b$ за $\\left|b\\right| \\le 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x=(-1)^{n}\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=(-1)^{n}\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x=\\pm\\arccos b+2\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\pm\\arccos b+2\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x=\\pm\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\pm\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x=\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\arccos b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "На одиничному колі рівнянню $\\cos x=b$ відповідають кути $\\arccos b$ і $-\\arccos b$; додавання всіх періодів $2\\pi n$ дає обидві родини коренів. Джерело: PDF с. 87,88.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:15.05.a",
            "sourceCardId": "15.05.a",
            "sourceReference": "ДЖЕРЕЛО 15.05.a; PDF с. 88.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\cos x = 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Косинус дорівнює 1 у правій точці одиничного кола. Після кожного повного оберту вона повторюється, тому $x = 2\\pi n$. Джерело: PDF с. 88.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:15.05.b",
            "sourceCardId": "15.05.b",
            "sourceReference": "ДЖЕРЕЛО 15.05.b; PDF с. 88.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\cos x = 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Нульова абсциса маємо на вертикальній осі одиничного кола, при кутах $\\frac{\\pi}{2}$ і $\\frac{3\\pi}{2}$. Усі такі кути записуються як $x =\\frac{\\pi}{2}+ \\pi n$. Джерело: PDF с. 88.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:15.05.c",
            "sourceCardId": "15.05.c",
            "sourceReference": "ДЖЕРЕЛО 15.05.c; PDF с. 88.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_15_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§15. Рівняння cos x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\cos x =$ -1?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi + 2\\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Абсциса -1 відповідає лівій точці одиничного кола. Її досягають при $x = \\pi+2\\pi n$. Джерело: PDF с. 88.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-16",
        "label": "§16. Рівняння sin x = b і tg x = b",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:16.01",
            "sourceCardId": "16.01",
            "sourceReference": "ДЖЕРЕЛО 16.01; PDF с. 90.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>За якої умови на дійсне b рівняння $\\sin x = b$ має корені?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\left|b\\right| \\ge 1$",
                "textHtml": "<p>$\\left|b\\right| \\ge 1$</p>"
              },
              {
                "key": "Б",
                "text": "$\\left|b\\right| < 1$",
                "textHtml": "<p>$\\left|b\\right| &lt; 1$</p>"
              },
              {
                "key": "В",
                "text": "$b \\in \\mathbb{R}$ без обмежень",
                "textHtml": "<p>$b \\in \\mathbb{R}$ без обмежень</p>"
              },
              {
                "key": "Г",
                "text": "$\\left|b\\right| \\le 1$",
                "textHtml": "<p>$\\left|b\\right| \\le 1$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Синус набуває всіх і лише значень замкненого проміжку [-1; 1]. Джерело: PDF с. 90.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:16.02",
            "sourceCardId": "16.02",
            "sourceReference": "ДЖЕРЕЛО 16.02; PDF с. 92.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Які умови визначають $\\alpha = \\arcsin b$ за $\\left|b\\right| \\le 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\alpha\\in[0;\\pi]\\) і \\(\\sin\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[0;\\pi]\\) і \\(\\sin\\alpha=b\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\sin\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\sin\\alpha=b\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\sin\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\sin\\alpha=b\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\cos\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\cos\\alpha=b\\)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "На замкненому проміжку \\([-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) синус зростає від -1 до 1, забезпечуючи єдине значення арксинуса. Джерело: PDF с. 92.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:16.03",
            "sourceCardId": "16.03",
            "sourceReference": "ДЖЕРЕЛО 16.03; PDF с. 91, 92.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\sin x = b$ за $\\left|b\\right| \\le 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x=\\arcsin b+2\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\arcsin b+2\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x=\\pm\\arcsin b+2\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\pm\\arcsin b+2\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x=(-1)^{n}\\arcsin b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=(-1)^{n}\\arcsin b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x=\\arcsin b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\arcsin b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Формула $x=(-1)^{n}\\arcsin b+\\pi n$ об’єднує корені $\\arcsin b+2\\pi k$ і $\\pi-\\arcsin b+2\\pi k$ для всіх цілих $k$. Джерело: PDF с. 91,92.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:16.04.a",
            "sourceCardId": "16.04.a",
            "sourceReference": "ДЖЕРЕЛО 16.04.a; PDF с. 90.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\sin x = 1$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Синус дорівнює 1 у верхній точці одиничного кола, при куті $\\frac{\\pi}{2}$; додавання $2\\pi n$ дає всі повні оберти. Джерело: PDF с. 90.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:16.04.b",
            "sourceCardId": "16.04.b",
            "sourceReference": "ДЖЕРЕЛО 16.04.b; PDF с. 90.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\sin x = 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Синус дорівнює нулю на горизонтальній осі, тобто при цілих кратних $\\pi$: $x=\\pi n$. Джерело: PDF с. 90.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:16.04.c",
            "sourceCardId": "16.04.c",
            "sourceReference": "ДЖЕРЕЛО 16.04.c; PDF с. 90.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\sin x =$ -1?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x = \\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = \\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x = 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x = 2\\pi n, n \\in \\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$",
                "textHtml": "<p>$x =$ -$\\frac{\\pi}{2}+ 2\\pi n, n \\in \\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Значення −1 відповідає нижній точці кола з кутом $\\frac{-\\pi}{2}$; усі повторення мають вигляд $\\frac{-\\pi}{2}+2\\pi n$. Джерело: PDF с. 90.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:16.05",
            "sourceCardId": "16.05",
            "sourceReference": "ДЖЕРЕЛО 16.05; PDF с. 93.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>За яких дійсних b рівняння $\\operatorname{tg} x = b$ має розв’язки?</p>",
            "options": [
              {
                "key": "А",
                "text": "Тільки за $\\left|b\\right| < 1$",
                "textHtml": "<p>Тільки за $\\left|b\\right| &lt; 1$</p>"
              },
              {
                "key": "Б",
                "text": "Для всіх $b \\in \\mathbb{R}$",
                "textHtml": "<p>Для всіх $b \\in \\mathbb{R}$</p>"
              },
              {
                "key": "В",
                "text": "Тільки за $\\left|b\\right| \\le 1$",
                "textHtml": "<p>Тільки за $\\left|b\\right| \\le 1$</p>"
              },
              {
                "key": "Г",
                "text": "Тільки за $b \\ne 0$",
                "textHtml": "<p>Тільки за $b \\ne 0$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "На \\((-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) тангенс зростає й набуває всіх дійсних значень. Кожне b має на цьому проміжку єдиний базовий корінь. Джерело: PDF с. 93.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:16.06",
            "sourceCardId": "16.06",
            "sourceReference": "ДЖЕРЕЛО 16.06; PDF с. 93, 94.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Які умови визначають $\\alpha = \\operatorname{arctg} b$ для $b \\in \\mathbb{R}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\sin\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\sin\\alpha=b\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\alpha\\in[0;\\pi]\\) і \\(\\operatorname{tg}\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[0;\\pi]\\) і \\(\\operatorname{tg}\\alpha=b\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\operatorname{tg}\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in(-\\frac{\\pi}{2};\\frac{\\pi}{2})\\) і \\(\\operatorname{tg}\\alpha=b\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\operatorname{tg}\\alpha=b\\)",
                "textHtml": "<p>\\(\\alpha\\in[-\\frac{\\pi}{2};\\frac{\\pi}{2}]\\) і \\(\\operatorname{tg}\\alpha=b\\)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Єдиність забезпечує строго зростаюча гілка тангенса. Відкриті кінці відповідають виключеним нулям косинуса. Джерело: PDF с. 93,94.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:16.07",
            "sourceCardId": "16.07",
            "sourceReference": "ДЖЕРЕЛО 16.07; PDF с. 94.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_16_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§16. Рівняння sin x = b і tg x = b",
            "questionHtml": "<p>Яка формула задає всі корені $\\operatorname{tg} x = b$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x=\\operatorname{arctg}b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\operatorname{arctg}b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Б",
                "text": "$x=\\pm\\operatorname{arctg}b+2\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\pm\\operatorname{arctg}b+2\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "В",
                "text": "$x=\\operatorname{arctg}b+2\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=\\operatorname{arctg}b+2\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              },
              {
                "key": "Г",
                "text": "$x=(-1)^{n}\\operatorname{arctg}b+\\pi n,\\quad n\\in\\mathbb{Z}$",
                "textHtml": "<p>$x=(-1)^{n}\\operatorname{arctg}b+\\pi n,\\quad n\\in\\mathbb{Z}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Тангенс має період $\\pi$, тому від одного кута $\\operatorname{arctg}b$ усі корені отримують додаванням $\\pi n$, де $n\\in\\mathbb{Z}$. Джерело: PDF с. 94.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-17",
        "label": "§18. Задачі про миттєву швидкість і дотичну до графіка функції",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_18_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:18.01",
            "sourceCardId": "18.01",
            "sourceReference": "ДЖЕРЕЛО 18.01; PDF с. 103, 104.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_18_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§18. Задачі про миттєву швидкість і дотичну до графіка функції",
            "questionHtml": "<p>Яка формула визначає приріст f у точці $x_{0}$ за допустимого приросту аргументу $\\Delta x$?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\Delta f=f(x_{0}+\\Delta x)-f(x_{0})\\)",
                "textHtml": "<p>\\(\\Delta f=f(x_{0}+\\Delta x)-f(x_{0})\\)</p>"
              },
              {
                "key": "Б",
                "text": "$\\Delta f =\\frac{f(x_{0}+\\Delta x)}{f(x_{0})}$",
                "textHtml": "<p>$\\Delta f =\\frac{f(x_{0}+\\Delta x)}{f(x_{0})}$</p>"
              },
              {
                "key": "В",
                "text": "\\(\\Delta f=f(x_{0})-f(x_{0}+\\Delta x)\\)",
                "textHtml": "<p>\\(\\Delta f=f(x_{0})-f(x_{0}+\\Delta x)\\)</p>"
              },
              {
                "key": "Г",
                "text": "$\\Delta f = f(\\Delta x)$",
                "textHtml": "<p>$\\Delta f = f(\\Delta x)$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Приріст — зміна значення, тому від нового значення віднімають початкове. Це не саме значення функції при прирості аргументу. Джерело: PDF с. 103,104.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:18.02",
            "sourceCardId": "18.02",
            "sourceReference": "ДЖЕРЕЛО 18.02; PDF с. 105, 106.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_18_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§18. Задачі про миттєву швидкість і дотичну до графіка функції",
            "questionHtml": "<p>Як обчислюють миттєву швидкість за координатою s(t), якщо відповідна границя існує?</p>",
            "options": [
              {
                "key": "А",
                "text": "$v(t_{0}) =\\frac{s(t_{0})}{t_{0}}$",
                "textHtml": "<p>$v(t_{0}) =\\frac{s(t_{0})}{t_{0}}$</p>"
              },
              {
                "key": "Б",
                "text": "$v(t_{0}) =\\frac{\\lim_{\\Delta t\\to0} \\Delta t}{\\Delta s}$",
                "textHtml": "<p>$v(t_{0}) =\\frac{\\lim_{\\Delta t\\to0} \\Delta t}{\\Delta s}$</p>"
              },
              {
                "key": "В",
                "text": "$v(t_{0}) = \\lim_{\\Delta t\\to0} \\Delta s$",
                "textHtml": "<p>$v(t_{0}) = \\lim_{\\Delta t\\to0} \\Delta s$</p>"
              },
              {
                "key": "Г",
                "text": "$v(t_{0}) =\\frac{\\lim_{\\Delta t\\to0} \\Delta s}{\\Delta t}$",
                "textHtml": "<p>$v(t_{0}) =\\frac{\\lim_{\\Delta t\\to0} \\Delta s}{\\Delta t}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Частка $\\frac{\\Delta s}{\\Delta t}$ задає середню швидкість за проміжок. Її границя при зменшенні проміжку до нуля дає швидкість у момент $t_{0}$. Джерело: PDF с. 105,106.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:18.03",
            "sourceCardId": "18.03",
            "sourceReference": "ДЖЕРЕЛО 18.03; PDF с. 107, 109.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_18_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§18. Задачі про миттєву швидкість і дотичну до графіка функції",
            "questionHtml": "<p>Яка границя визначає кутовий коефіцієнт невертикальної дотичної в $x_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\frac{\\lim_{\\Delta x\\to0} \\Delta f}{\\Delta x}$",
                "textHtml": "<p>$\\frac{\\lim_{\\Delta x\\to0} \\Delta f}{\\Delta x}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{f(x_{0})}{x_{0}}$",
                "textHtml": "<p>$\\frac{f(x_{0})}{x_{0}}$</p>"
              },
              {
                "key": "В",
                "text": "$\\lim_{\\Delta x\\to0} \\Delta f$",
                "textHtml": "<p>$\\lim_{\\Delta x\\to0} \\Delta f$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\lim_{\\Delta x\\to0} \\Delta x}{\\Delta f}$",
                "textHtml": "<p>$\\frac{\\lim_{\\Delta x\\to0} \\Delta x}{\\Delta f}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Нахил січної задається відношенням зміни ординати до зміни абсциси. Граничний нахил є нахилом дотичної. Джерело: PDF с. 107,109.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-18",
        "label": "§19. Поняття похідної",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_19_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:19.01",
            "sourceCardId": "19.01",
            "sourceReference": "ДЖЕРЕЛО 19.01; PDF с. 109.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_19_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§19. Поняття похідної",
            "questionHtml": "<p>Яка границя є похідною f у $x_{0}$, якщо вона існує як скінченне число?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\lim_{\\Delta x\\to0} [f(x_{0}+\\Delta x)-f(x_{0})]$",
                "textHtml": "<p>$\\lim_{\\Delta x\\to0} [f(x_{0}+\\Delta x)-f(x_{0})]$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{\\lim_{\\Delta x\\to0} f(x_{0}+\\Delta x)}{\\Delta x}$",
                "textHtml": "<p>$\\frac{\\lim_{\\Delta x\\to0} f(x_{0}+\\Delta x)}{\\Delta x}$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{\\lim_{\\Delta x\\to0} [f(x_{0}+\\Delta x)-f(x_{0})]}{\\Delta x}$",
                "textHtml": "<p>$\\frac{\\lim_{\\Delta x\\to0} [f(x_{0}+\\Delta x)-f(x_{0})]}{\\Delta x}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{\\lim_{\\Delta x\\to0} [f(x_{0})-f(x_{0}+\\Delta x)]}{\\Delta x}$",
                "textHtml": "<p>$\\frac{\\lim_{\\Delta x\\to0} [f(x_{0})-f(x_{0}+\\Delta x)]}{\\Delta x}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У чисельнику стоїть приріст функції, у знаменнику — відповідний ненульовий приріст аргументу. Границя цього відношення визначає похідну. Джерело: PDF с. 109.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:19.02",
            "sourceCardId": "19.02",
            "sourceReference": "ДЖЕРЕЛО 19.02; PDF с. 109, 110.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_19_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§19. Поняття похідної",
            "questionHtml": "<p>Що означає числове значення похідної $f'(x_{0})$ з геометричного погляду?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кутовий коефіцієнт дотичної в ($x_{0}$; f($x_{0}$))",
                "textHtml": "<p>Кутовий коефіцієнт дотичної в ($x_{0}$; f($x_{0}$))</p>"
              },
              {
                "key": "Б",
                "text": "Ординату точки графіка з абсцисою $x_{0}$",
                "textHtml": "<p>Ординату точки графіка з абсцисою $x_{0}$</p>"
              },
              {
                "key": "В",
                "text": "Кут нахилу дотичної в радіанах без застосування тангенса",
                "textHtml": "<p>Кут нахилу дотичної в радіанах без застосування тангенса</p>"
              },
              {
                "key": "Г",
                "text": "Довжину відрізка дотичної між координатними осями",
                "textHtml": "<p>Довжину відрізка дотичної між координатними осями</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Похідна є границею кутових коефіцієнтів січних. Тому вона задає нахил дотичної, тобто тангенс її кута нахилу. Джерело: PDF с. 109,110.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:19.03",
            "sourceCardId": "19.03",
            "sourceReference": "ДЖЕРЕЛО 19.03; PDF с. 109, 110.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_19_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§19. Поняття похідної",
            "questionHtml": "<p>Яка миттєва швидкість відповідає закону руху s(t) у момент $t_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Прискорення у $t_{0}$",
                "textHtml": "<p>Прискорення у $t_{0}$</p>"
              },
              {
                "key": "Б",
                "text": "Переміщення за довільний проміжок часу",
                "textHtml": "<p>Переміщення за довільний проміжок часу</p>"
              },
              {
                "key": "В",
                "text": "Миттєва швидкість у $t_{0}$",
                "textHtml": "<p>Миттєва швидкість у $t_{0}$</p>"
              },
              {
                "key": "Г",
                "text": "Координата точки у $t_{0}$",
                "textHtml": "<p>Координата точки у $t_{0}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Похідна координати за часом є границею середніх швидкостей. Це й визначає миттєву швидкість. Джерело: PDF с. 109,110.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-19",
        "label": "§20. Правила обчислення похідних",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_20_ТЕСТИ_4.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:20.01.a",
            "sourceCardId": "20.01.a",
            "sourceReference": "ДЖЕРЕЛО 20.01.a; PDF с. 114.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_20_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§20. Правила обчислення похідних",
            "questionHtml": "<p>Як обчислюють $(f+g)'$ у точці диференційовності f і g?</p>",
            "options": [
              {
                "key": "А",
                "text": "$f' + g'$",
                "textHtml": "<p>$f' + g'$</p>"
              },
              {
                "key": "Б",
                "text": "f′ - g′",
                "textHtml": "<p>f′ - g′</p>"
              },
              {
                "key": "В",
                "text": "f′g′",
                "textHtml": "<p>f′g′</p>"
              },
              {
                "key": "Г",
                "text": "$f'g + fg'$",
                "textHtml": "<p>$f'g + fg'$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Приріст суми є сумою приростів. Після ділення на $\\Delta x$ та переходу до границі отримуємо суму похідних. Джерело: PDF с. 114.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:20.01.b",
            "sourceCardId": "20.01.b",
            "sourceReference": "ДЖЕРЕЛО 20.01.b; PDF с. 115.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_20_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§20. Правила обчислення похідних",
            "questionHtml": "<p>Як обчислюють (kf)′ за сталого k та диференційовної f?</p>",
            "options": [
              {
                "key": "А",
                "text": "kf′",
                "textHtml": "<p>kf′</p>"
              },
              {
                "key": "Б",
                "text": "kf",
                "textHtml": "<p>kf</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{f'}{k}$",
                "textHtml": "<p>$\\frac{f'}{k}$</p>"
              },
              {
                "key": "Г",
                "text": "k′f′",
                "textHtml": "<p>k′f′</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Сталий множник залишається у прирості функції й може бути винесений за границю. Похідна самої сталої дорівнює нулю. Джерело: PDF с. 115.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:20.02",
            "sourceCardId": "20.02",
            "sourceReference": "ДЖЕРЕЛО 20.02; PDF с. 114.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_20_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§20. Правила обчислення похідних",
            "questionHtml": "<p>Як обчислюють (fg)′ у точці диференційовності f і g?</p>",
            "options": [
              {
                "key": "А",
                "text": "$f'g + fg'$",
                "textHtml": "<p>$f'g + fg'$</p>"
              },
              {
                "key": "Б",
                "text": "f′g - fg′",
                "textHtml": "<p>f′g - fg′</p>"
              },
              {
                "key": "В",
                "text": "$f' + g'$",
                "textHtml": "<p>$f' + g'$</p>"
              },
              {
                "key": "Г",
                "text": "f′g′",
                "textHtml": "<p>f′g′</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Зміна добутку враховує зміну кожного множника. Тому результат містить два доданки, а не лише добуток похідних. Джерело: PDF с. 114.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:20.03",
            "sourceCardId": "20.03",
            "sourceReference": "ДЖЕРЕЛО 20.03; PDF с. 115, 116.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_20_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§20. Правила обчислення похідних",
            "questionHtml": "<p>Як обчислюють \\(\\left(\\frac{f}{g}\\right)'\\) за диференційовних f,g та \\(g\\ne0\\)?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\frac{fg'-f'g}{g^{2}}\\)",
                "textHtml": "<p>\\(\\frac{fg'-f'g}{g^{2}}\\)</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{f'}{g'}$",
                "textHtml": "<p>$\\frac{f'}{g'}$</p>"
              },
              {
                "key": "В",
                "text": "$\\frac{(f'g+fg')}{g^{2}}$",
                "textHtml": "<p>$\\frac{(f'g+fg')}{g^{2}}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\frac{(f'g-fg')}{g^{2}}$",
                "textHtml": "<p>$\\frac{(f'g-fg')}{g^{2}}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Порядок різниці важливий: похідна чисельника множиться на знаменник, потім віднімають добуток чисельника на похідну знаменника. Ненульовість g забезпечує визначеність частки. Джерело: PDF с. 115,116.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-20",
        "label": "§21. Рівняння дотичної",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_21_ТЕСТИ_1.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:21.01",
            "sourceCardId": "21.01",
            "sourceReference": "ДЖЕРЕЛО 21.01; PDF с. 118.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_21_ТЕСТИ_1.md",
            "type": "single",
            "topic": "§21. Рівняння дотичної",
            "questionHtml": "<p>Яке рівняння має дотична до графіка диференційовної f в точці з абсцисою $x_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$y = f'(x_{0})x + f(x_{0})$ без урахування $x_{0}$",
                "textHtml": "<p>$y = f'(x_{0})x + f(x_{0})$ без урахування $x_{0}$</p>"
              },
              {
                "key": "Б",
                "text": "$y = f'(x_{0})(x-x_{0}) + f(x_{0})$",
                "textHtml": "<p>$y = f'(x_{0})(x-x_{0}) + f(x_{0})$</p>"
              },
              {
                "key": "В",
                "text": "$y = f(x_{0})(x-x_{0}) + f'(x_{0})$",
                "textHtml": "<p>$y = f(x_{0})(x-x_{0}) + f'(x_{0})$</p>"
              },
              {
                "key": "Г",
                "text": "$y = f'(x_{0})(x+x_{0}) + f(x_{0})$",
                "textHtml": "<p>$y = f'(x_{0})(x+x_{0}) + f(x_{0})$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Рівняння прямої через відому точку з відомим нахилом має вигляд $y-f(x_{0})=f'(x_{0})(x-x_{0})$. Перенесення f($x_{0}$) праворуч дає формулу. Джерело: PDF с. 118.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-21",
        "label": "§22. Ознаки зростання і спадання функції",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_22_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:22.01",
            "sourceCardId": "22.01",
            "sourceReference": "ДЖЕРЕЛО 22.01; PDF с. 120.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_22_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§22. Ознаки зростання і спадання функції",
            "questionHtml": "<p>Якою є диференційовна f на проміжку I, якщо $f'(x) = 0$ для всіх $x \\in I$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Стала",
                "textHtml": "<p>Стала</p>"
              },
              {
                "key": "Б",
                "text": "Обов’язково має один максимум",
                "textHtml": "<p>Обов’язково має один максимум</p>"
              },
              {
                "key": "В",
                "text": "Строго спадає",
                "textHtml": "<p>Строго спадає</p>"
              },
              {
                "key": "Г",
                "text": "Строго зростає",
                "textHtml": "<p>Строго зростає</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Якщо похідна всюди нульова на проміжку, функція не змінює значення між його точками й є сталою. Джерело: PDF с. 120.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:22.02",
            "sourceCardId": "22.02",
            "sourceReference": "ДЖЕРЕЛО 22.02; PDF с. 120.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_22_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§22. Ознаки зростання і спадання функції",
            "questionHtml": "<p>Якою є диференційовна f на проміжку I, якщо $f'(x) &gt; 0$ для всіх $x \\in I$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Має максимум у кожній точці",
                "textHtml": "<p>Має максимум у кожній точці</p>"
              },
              {
                "key": "Б",
                "text": "Стала",
                "textHtml": "<p>Стала</p>"
              },
              {
                "key": "В",
                "text": "Спадає",
                "textHtml": "<p>Спадає</p>"
              },
              {
                "key": "Г",
                "text": "Зростає",
                "textHtml": "<p>Зростає</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Додатна похідна на всьому проміжку означає, що зі збільшенням x зростає і значення функції. Джерело: PDF с. 120.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:22.03",
            "sourceCardId": "22.03",
            "sourceReference": "ДЖЕРЕЛО 22.03; PDF с. 120.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_22_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§22. Ознаки зростання і спадання функції",
            "questionHtml": "<p>Якою є диференційовна f на проміжку I, якщо $f'(x) &lt; 0$ для всіх $x \\in I$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Стала",
                "textHtml": "<p>Стала</p>"
              },
              {
                "key": "Б",
                "text": "Зростає",
                "textHtml": "<p>Зростає</p>"
              },
              {
                "key": "В",
                "text": "Має мінімум у кожній точці",
                "textHtml": "<p>Має мінімум у кожній точці</p>"
              },
              {
                "key": "Г",
                "text": "Спадає",
                "textHtml": "<p>Спадає</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Від’ємна похідна на всьому проміжку означає спадання функції при русі вправо вздовж проміжку. Джерело: PDF с. 120.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-22",
        "label": "§23. Точки екстремуму функції",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:23.01",
            "sourceCardId": "23.01",
            "sourceReference": "ДЖЕРЕЛО 23.01; PDF с. 123.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§23. Точки екстремуму функції",
            "questionHtml": "<p>Яка умова означає, що (a; b) є околом $x_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$x_{0} = b$",
                "textHtml": "<p>$x_{0} = b$</p>"
              },
              {
                "key": "Б",
                "text": "$a \\le x_{0} \\le b$ без інших умов",
                "textHtml": "<p>$a \\le x_{0} \\le b$ без інших умов</p>"
              },
              {
                "key": "В",
                "text": "$a < x_{0} < b$",
                "textHtml": "<p>$a &lt; x_{0} &lt; b$</p>"
              },
              {
                "key": "Г",
                "text": "$x_{0} = a$",
                "textHtml": "<p>$x_{0} = a$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Окіл містить саму точку та близькі аргументи з обох боків. Відкриті кінці не входять до проміжку. Джерело: PDF с. 123.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:23.02",
            "sourceCardId": "23.02",
            "sourceReference": "ДЖЕРЕЛО 23.02; PDF с. 123, 124.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§23. Точки екстремуму функції",
            "questionHtml": "<p>Яка умова визначає точку максимуму $x_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Існує окіл $x_{0}$, де $f(x) \\ge f(x_{0})$ для всіх x",
                "textHtml": "<p>Існує окіл $x_{0}$, де $f(x) \\ge f(x_{0})$ для всіх x</p>"
              },
              {
                "key": "Б",
                "text": "$f'(x_{0}) = 0$ без інших умов",
                "textHtml": "<p>$f'(x_{0}) = 0$ без інших умов</p>"
              },
              {
                "key": "В",
                "text": "Існує окіл $x_{0}$, де $f(x) \\le f(x_{0})$ для всіх x",
                "textHtml": "<p>Існує окіл $x_{0}$, де $f(x) \\le f(x_{0})$ для всіх x</p>"
              },
              {
                "key": "Г",
                "text": "$f(x_{0}) = 0$ без інших умов",
                "textHtml": "<p>$f(x_{0}) = 0$ без інших умов</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У точці локального максимуму $f(x_{0})$ не менше за значення в усіх достатньо близьких точках; рівність допускається. Джерело: PDF с. 123,124.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:23.03",
            "sourceCardId": "23.03",
            "sourceReference": "ДЖЕРЕЛО 23.03; PDF с. 123, 124.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§23. Точки екстремуму функції",
            "questionHtml": "<p>Яка умова визначає точку мінімуму $x_{0}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$f(x_{0}) = 0$ без інших умов",
                "textHtml": "<p>$f(x_{0}) = 0$ без інших умов</p>"
              },
              {
                "key": "Б",
                "text": "Існує окіл $x_{0}$, де $f(x) \\le f(x_{0})$ для всіх x",
                "textHtml": "<p>Існує окіл $x_{0}$, де $f(x) \\le f(x_{0})$ для всіх x</p>"
              },
              {
                "key": "В",
                "text": "$f'(x_{0}) = 0$ без інших умов",
                "textHtml": "<p>$f'(x_{0}) = 0$ без інших умов</p>"
              },
              {
                "key": "Г",
                "text": "Існує окіл $x_{0}$, де $f(x) \\ge f(x_{0})$ для всіх x",
                "textHtml": "<p>Існує окіл $x_{0}$, де $f(x) \\ge f(x_{0})$ для всіх x</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "У локальному мінімумі значення $f(x_{0})$ не перевищує значень функції в достатньо близькому околі. Джерело: PDF с. 123,124.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:23.04",
            "sourceCardId": "23.04",
            "sourceReference": "ДЖЕРЕЛО 23.04; PDF с. 125.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§23. Точки екстремуму функції",
            "questionHtml": "<p>Яке розташування знаків похідної гарантує точку максимуму $x_{0}$ для диференційовної f в околі?</p>",
            "options": [
              {
                "key": "А",
                "text": "$f' < 0$ з обох боків",
                "textHtml": "<p>$f' &lt; 0$ з обох боків</p>"
              },
              {
                "key": "Б",
                "text": "$f' \\ge 0$ ліворуч, $f' \\le 0$ праворуч",
                "textHtml": "<p>$f' \\ge 0$ ліворуч, $f' \\le 0$ праворуч</p>"
              },
              {
                "key": "В",
                "text": "$f' > 0$ з обох боків",
                "textHtml": "<p>$f' &gt; 0$ з обох боків</p>"
              },
              {
                "key": "Г",
                "text": "$f' \\le 0$ ліворуч, $f' \\ge 0$ праворуч",
                "textHtml": "<p>$f' \\le 0$ ліворуч, $f' \\ge 0$ праворуч</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Зліва невід’ємна похідна дає неспадання до $x_{0}$, а справа непозитивна — спадання після нього, отже це локальний максимум. Джерело: PDF с. 125.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:23.05",
            "sourceCardId": "23.05",
            "sourceReference": "ДЖЕРЕЛО 23.05; PDF с. 125.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_23_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§23. Точки екстремуму функції",
            "questionHtml": "<p>Яке розташування знаків похідної гарантує точку мінімуму $x_{0}$ для диференційовної f в околі?</p>",
            "options": [
              {
                "key": "А",
                "text": "$f' \\le 0$ ліворуч, $f' \\ge 0$ праворуч",
                "textHtml": "<p>$f' \\le 0$ ліворуч, $f' \\ge 0$ праворуч</p>"
              },
              {
                "key": "Б",
                "text": "$f' \\ge 0$ ліворуч, $f' \\le 0$ праворуч",
                "textHtml": "<p>$f' \\ge 0$ ліворуч, $f' \\le 0$ праворуч</p>"
              },
              {
                "key": "В",
                "text": "$f' > 0$ з обох боків",
                "textHtml": "<p>$f' &gt; 0$ з обох боків</p>"
              },
              {
                "key": "Г",
                "text": "$f' < 0$ з обох боків",
                "textHtml": "<p>$f' &lt; 0$ з обох боків</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Для мінімуму напрям зміни протилежний: похідна непозитивна ліворуч і невід’ємна праворуч від $x_{0}$. Джерело: PDF с. 125.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-23",
        "label": "§24. Найбільше і найменше значення функції",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_24_ТЕСТИ_1.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:24.01",
            "sourceCardId": "24.01",
            "sourceReference": "ДЖЕРЕЛО 24.01; PDF с. 128, 129.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_24_ТЕСТИ_1.md",
            "type": "single",
            "topic": "§24. Найбільше і найменше значення функції",
            "questionHtml": "<p>Який план визначає найбільше та найменше значення диференційовної f на [a; b]?</p>",
            "options": [
              {
                "key": "А",
                "text": "Знайти $f'=0$ і порівняти всі стаціонарні точки без відбору за відрізком",
                "textHtml": "<p>Знайти $f'=0$ і порівняти всі стаціонарні точки без відбору за відрізком</p>"
              },
              {
                "key": "Б",
                "text": "Обчислити лише f(a) і f(b) без аналізу внутрішніх точок",
                "textHtml": "<p>Обчислити лише f(a) і f(b) без аналізу внутрішніх точок</p>"
              },
              {
                "key": "В",
                "text": "Знайти $f'=0$ на відрізку й порівняти значення f у цих точках та в a,b",
                "textHtml": "<p>Знайти $f'=0$ на відрізку й порівняти значення f у цих точках та в a,b</p>"
              },
              {
                "key": "Г",
                "text": "Порівняти тільки значення f′ на кінцях відрізка",
                "textHtml": "<p>Порівняти тільки значення f′ на кінцях відрізка</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Крайні значення можуть досягатися всередині відрізка або на його кінцях. Порівняння всіх відповідних значень охоплює обидва випадки. Джерело: PDF с. 128,129.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-24",
        "label": "§25. Побудова графіків функцій",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.a",
            "sourceCardId": "25.01.a",
            "sourceReference": "ДЖЕРЕЛО 25.01.a; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «область визначення» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Знайти D(f)",
                "textHtml": "<p>Знайти D(f)</p>"
              },
              {
                "key": "Б",
                "text": "Знайти тільки головний період",
                "textHtml": "<p>Знайти тільки головний період</p>"
              },
              {
                "key": "В",
                "text": "Знайти тільки нулі",
                "textHtml": "<p>Знайти тільки нулі</p>"
              },
              {
                "key": "Г",
                "text": "Знайти тільки E(f)",
                "textHtml": "<p>Знайти тільки E(f)</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Область визначення задає допустимі аргументи та проміжки подальшого дослідження. Джерело в підручнику: PDF с. 131, 132.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.b",
            "sourceCardId": "25.01.b",
            "sourceReference": "ДЖЕРЕЛО 25.01.b; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «парність» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Знайти лише E(f)",
                "textHtml": "<p>Знайти лише E(f)</p>"
              },
              {
                "key": "Б",
                "text": "Дослідити симетричність D(f) та порівняти f(-x) з f(x) і -f(x)",
                "textHtml": "<p>Дослідити симетричність D(f) та порівняти f(-x) з f(x) і -f(x)</p>"
              },
              {
                "key": "В",
                "text": "Перевірити тільки знак f(1)",
                "textHtml": "<p>Перевірити тільки знак f(1)</p>"
              },
              {
                "key": "Г",
                "text": "Порівняти тільки f(0) з нулем",
                "textHtml": "<p>Порівняти тільки f(0) з нулем</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Парність або непарність дає відповідну симетрію графіка; симетричність області є необхідною. Джерело в підручнику: PDF с. 131, 132.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.c",
            "sourceCardId": "25.01.c",
            "sourceReference": "ДЖЕРЕЛО 25.01.c; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «нулі функції» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Розв’язати $f(x) = 1$",
                "textHtml": "<p>Розв’язати $f(x) = 1$</p>"
              },
              {
                "key": "Б",
                "text": "Розв’язати $f(x) = 0$ в D(f)",
                "textHtml": "<p>Розв’язати $f(x) = 0$ в D(f)</p>"
              },
              {
                "key": "В",
                "text": "Розв’язати лише $f'(x) = 0$",
                "textHtml": "<p>Розв’язати лише $f'(x) = 0$</p>"
              },
              {
                "key": "Г",
                "text": "Вибрати лише кінці D(f)",
                "textHtml": "<p>Вибрати лише кінці D(f)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Нулі дають точки перетину графіка з віссю абсцис. Джерело: PDF с. 131,132.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.d",
            "sourceCardId": "25.01.d",
            "sourceReference": "ДЖЕРЕЛО 25.01.d; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «монотонність» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Визначити проміжки тільки за парністю",
                "textHtml": "<p>Визначити проміжки тільки за парністю</p>"
              },
              {
                "key": "Б",
                "text": "Вважати знак f тотожним знаку f′",
                "textHtml": "<p>Вважати знак f тотожним знаку f′</p>"
              },
              {
                "key": "В",
                "text": "Порівняти тільки f(0) та f(1)",
                "textHtml": "<p>Порівняти тільки f(0) та f(1)</p>"
              },
              {
                "key": "Г",
                "text": "Дослідити знак похідної на допустимих проміжках",
                "textHtml": "<p>Дослідити знак похідної на допустимих проміжках</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Знак похідної допомагає визначити зростання та спадання; область ділять за критичними й виключеними точками. Джерело в підручнику: PDF с. 131, 132.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.e",
            "sourceCardId": "25.01.e",
            "sourceReference": "ДЖЕРЕЛО 25.01.e; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «екстремуми» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Назвати кожен нуль f′ екстремумом без дослідження",
                "textHtml": "<p>Назвати кожен нуль f′ екстремумом без дослідження</p>"
              },
              {
                "key": "Б",
                "text": "Назвати кожен нуль f точкою екстремуму",
                "textHtml": "<p>Назвати кожен нуль f точкою екстремуму</p>"
              },
              {
                "key": "В",
                "text": "Знайти точки екстремуму та значення f у них",
                "textHtml": "<p>Знайти точки екстремуму та значення f у них</p>"
              },
              {
                "key": "Г",
                "text": "Вважати кінці кожної гілки єдиними екстремумами",
                "textHtml": "<p>Вважати кінці кожної гілки єдиними екстремумами</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Не лише кандидат, а поведінка функції поблизу нього визначає екстремум. Значення f задає ординату відповідної точки графіка. Джерело в підручнику: PDF с. 131, 132.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:25.01.f",
            "sourceCardId": "25.01.f",
            "sourceReference": "ДЖЕРЕЛО 25.01.f; PDF с. 131, 132.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_25_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§25. Побудова графіків функцій",
            "questionHtml": "<p>Яка дія відповідає етапу «інші особливості» у плані дослідження функції?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вважати будь-яку функцію періодичною",
                "textHtml": "<p>Вважати будь-яку функцію періодичною</p>"
              },
              {
                "key": "Б",
                "text": "Ігнорувати розриви й виключені аргументи",
                "textHtml": "<p>Ігнорувати розриви й виключені аргументи</p>"
              },
              {
                "key": "В",
                "text": "Перевірити періодичність і поведінку біля важливих точок",
                "textHtml": "<p>Перевірити періодичність і поведінку біля важливих точок</p>"
              },
              {
                "key": "Г",
                "text": "Обмежитися довільним з’єднанням кількох точок",
                "textHtml": "<p>Обмежитися довільним з’єднанням кількох точок</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Додаткові властивості залежать від конкретної функції. План рекомендаційний і може бути доповнений для правильної побудови. Джерело в підручнику: PDF с. 131, 132.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-25",
        "label": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:27.01",
            "sourceCardId": "27.01",
            "sourceReference": "ДЖЕРЕЛО 27.01; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Який термін позначає вихідні об’єкти аксіоматичного курсу, прийняті без означень?</p>",
            "options": [
              {
                "key": "А",
                "text": "Складені означення",
                "textHtml": "<p>Складені означення</p>"
              },
              {
                "key": "Б",
                "text": "Наслідки теорем",
                "textHtml": "<p>Наслідки теорем</p>"
              },
              {
                "key": "В",
                "text": "Доведені теореми",
                "textHtml": "<p>Доведені теореми</p>"
              },
              {
                "key": "Г",
                "text": "Основні поняття",
                "textHtml": "<p>Основні поняття</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Курс потребує вихідних об’єктів, від яких будують подальші означення. Їх не визначають через інші введені об’єкти, тому вони утворюють початкову понятійну основу. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:27.02",
            "sourceCardId": "27.02",
            "sourceReference": "ДЖЕРЕЛО 27.02; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Яка трійка є вихідною понятійною основою цього курсу просторової геометрії?</p>",
            "options": [
              {
                "key": "А",
                "text": "Площина, куб, піраміда",
                "textHtml": "<p>Площина, куб, піраміда</p>"
              },
              {
                "key": "Б",
                "text": "Точка, пряма, площина",
                "textHtml": "<p>Точка, пряма, площина</p>"
              },
              {
                "key": "В",
                "text": "Точка, відрізок, трикутник",
                "textHtml": "<p>Точка, відрізок, трикутник</p>"
              },
              {
                "key": "Г",
                "text": "Пряма, коло, куля",
                "textHtml": "<p>Пряма, коло, куля</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Просторові фігури й їхні властивості описують через точкові, лінійні та площинні об’єкти. Тому саме ця трійка прийнята як основа без попередніх означень. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:27.03",
            "sourceCardId": "27.03",
            "sourceReference": "ДЖЕРЕЛО 27.03; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Якою має бути множина спільних точок для випадку перетину прямої з площиною?</p>",
            "options": [
              {
                "key": "А",
                "text": "Порожня множина",
                "textHtml": "<p>Порожня множина</p>"
              },
              {
                "key": "Б",
                "text": "Дві різні точки",
                "textHtml": "<p>Дві різні точки</p>"
              },
              {
                "key": "В",
                "text": "Усі точки прямої",
                "textHtml": "<p>Усі точки прямої</p>"
              },
              {
                "key": "Г",
                "text": "Одна точка",
                "textHtml": "<p>Одна точка</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Єдиний спільний елемент визначає точку проходження прямої через площину. Дві різні спільні точки за аксіоматикою вже зумовлюють належність усієї прямої площині, тому точна кількість є суттєвою. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:27.04",
            "sourceCardId": "27.04",
            "sourceReference": "ДЖЕРЕЛО 27.04; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Яку фігуру утворює перетин двох різних площин, що мають спільні точки?</p>",
            "options": [
              {
                "key": "А",
                "text": "Коло",
                "textHtml": "<p>Коло</p>"
              },
              {
                "key": "Б",
                "text": "Усю одну з площин",
                "textHtml": "<p>Усю одну з площин</p>"
              },
              {
                "key": "В",
                "text": "Пряму",
                "textHtml": "<p>Пряму</p>"
              },
              {
                "key": "Г",
                "text": "Лише одну точку",
                "textHtml": "<p>Лише одну точку</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Просторова аксіоматика задає спільну лінію різних площин як пряму. Оскільки площини різні, їхній перетин не є цілою площиною; у тексті саме ця множина точок визначає випадок перетину. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:27.05.a",
            "sourceCardId": "27.05.a",
            "sourceReference": "ДЖЕРЕЛО 27.05.a; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Який зміст має перенесення планіметричної аксіоматики у просторовий курс?</p>",
            "options": [
              {
                "key": "А",
                "text": "Усі точки простору через це належать одній площині",
                "textHtml": "<p>Усі точки простору через це належать одній площині</p>"
              },
              {
                "key": "Б",
                "text": "Її правила діють усередині кожної окремої площини",
                "textHtml": "<p>Її правила діють усередині кожної окремої площини</p>"
              },
              {
                "key": "В",
                "text": "Жодна плоска теорема не застосовується до фігур у просторі",
                "textHtml": "<p>Жодна плоска теорема не застосовується до фігур у просторі</p>"
              },
              {
                "key": "Г",
                "text": "Її правила діють лише в одній наперед вибраній площині",
                "textHtml": "<p>Її правила діють лише в одній наперед вибраній площині</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Кожна площина може розглядатися як середовище плоскої геометрії. Тому для фігур у ній зберігаються відповідні аксіоми та доведені на їх основі результати, без звуження всього простору до однієї площини. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:27.05.b",
            "sourceCardId": "27.05.b",
            "sourceReference": "ДЖЕРЕЛО 27.05.b; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Який набір даних за А2 достатній для існування та єдиності площини?</p>",
            "options": [
              {
                "key": "А",
                "text": "Три точки однієї прямої",
                "textHtml": "<p>Три точки однієї прямої</p>"
              },
              {
                "key": "Б",
                "text": "Одна довільна точка",
                "textHtml": "<p>Одна довільна точка</p>"
              },
              {
                "key": "В",
                "text": "Дві довільні точки",
                "textHtml": "<p>Дві довільні точки</p>"
              },
              {
                "key": "Г",
                "text": "Три неколінеарні точки",
                "textHtml": "<p>Три неколінеарні точки</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Невироджена трійка точок фіксує площинне положення. Саме відсутність спільної прямої є обмеженням, яке разом з існуванням дає єдиність площини. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:27.05.c",
            "sourceCardId": "27.05.c",
            "sourceReference": "ДЖЕРЕЛО 27.05.c; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Пряма має дві різні точки у площині. Який висновок дає відповідна аксіома?</p>",
            "options": [
              {
                "key": "А",
                "text": "Пряма більше не має інших спільних точок із площиною",
                "textHtml": "<p>Пряма більше не має інших спільних точок із площиною</p>"
              },
              {
                "key": "Б",
                "text": "Усі точки прямої лежать у площині",
                "textHtml": "<p>Усі точки прямої лежать у площині</p>"
              },
              {
                "key": "В",
                "text": "У площині лежать лише ці дві точки прямої",
                "textHtml": "<p>У площині лежать лише ці дві точки прямої</p>"
              },
              {
                "key": "Г",
                "text": "Пряма не може належати цій площині",
                "textHtml": "<p>Пряма не може належати цій площині</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Дві різні точки фіксують пряму, і площинна аксіома включає її повністю. Тому висновок стосується всієї лінії, а не тільки даної пари точок. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:27.05.d",
            "sourceCardId": "27.05.d",
            "sourceReference": "ДЖЕРЕЛО 27.05.d; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Дві різні площини проходять через ту саму точку. Який висновок обов’язковий?</p>",
            "options": [
              {
                "key": "А",
                "text": "Їхня єдина спільна точка є заданою",
                "textHtml": "<p>Їхня єдина спільна точка є заданою</p>"
              },
              {
                "key": "Б",
                "text": "Вони не мають інших спільних точок",
                "textHtml": "<p>Вони не мають інших спільних точок</p>"
              },
              {
                "key": "В",
                "text": "Вони мають спільну пряму через цю точку",
                "textHtml": "<p>Вони мають спільну пряму через цю точку</p>"
              },
              {
                "key": "Г",
                "text": "Вони мають спільне коло через задану точку",
                "textHtml": "<p>Вони мають спільне коло через задану точку</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Спільна точка виключає розміщення без перетину. Аксіома задає лінію перетину як пряму, а сама точка належить цій лінії, оскільки вона спільна для обох площин. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:27.06.a",
            "sourceCardId": "27.06.a",
            "sourceReference": "ДЖЕРЕЛО 27.06.a; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Коли пряма та точка визначають єдину площину за теоремою 27.1?</p>",
            "options": [
              {
                "key": "А",
                "text": "Коли точка належить прямій",
                "textHtml": "<p>Коли точка належить прямій</p>"
              },
              {
                "key": "Б",
                "text": "За будь-якого розміщення точки без обмежень",
                "textHtml": "<p>За будь-якого розміщення точки без обмежень</p>"
              },
              {
                "key": "В",
                "text": "Лише коли точка є серединою відрізка на прямій",
                "textHtml": "<p>Лише коли точка є серединою відрізка на прямій</p>"
              },
              {
                "key": "Г",
                "text": "Коли точка не належить прямій",
                "textHtml": "<p>Коли точка не належить прямій</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Зовнішня точка разом із двома точками лінії утворює неколінеарну трійку. Вона задає одну площину, що містить і лінію, а єдиність трійки виключає другу площину з тими самими даними. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:27.06.b",
            "sourceCardId": "27.06.b",
            "sourceReference": "ДЖЕРЕЛО 27.06.b; PDF с. 142, 143, 144, 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Який результат дають дві різні прямі, що мають одну спільну точку?</p>",
            "options": [
              {
                "key": "А",
                "text": "Через обидві не проходить жодна площина",
                "textHtml": "<p>Через обидві не проходить жодна площина</p>"
              },
              {
                "key": "Б",
                "text": "Через обидві проходить безліч площин",
                "textHtml": "<p>Через обидві проходить безліч площин</p>"
              },
              {
                "key": "В",
                "text": "Через обидві проходить рівно одна площина",
                "textHtml": "<p>Через обидві проходить рівно одна площина</p>"
              },
              {
                "key": "Г",
                "text": "Через обидві обов’язково проходять дві різні площини",
                "textHtml": "<p>Через обидві обов’язково проходять дві різні площини</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "На одній лінії можна вибрати точку поза іншою. Ці дані визначають площину, а дві спільні з нею точки першої лінії включають усю цю лінію. Єдиність випливає з попереднього наслідку. Джерело в підручнику: PDF с. 142, 143, 144, 145, 146, 147.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:27.07",
            "sourceCardId": "27.07",
            "sourceReference": "ДЖЕРЕЛО 27.07; PDF с. 145, 146, 147.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_27_ТЕСТИ_11.md",
            "type": "single",
            "topic": "§27. Основні поняття стереометрії. Аксіоми стереометрії",
            "questionHtml": "<p>Який варіант точно перелічує всі способи задання площини, названі в §27?</p>",
            "options": [
              {
                "key": "А",
                "text": "Три точки на одній прямій; пряма й точка на ній; дві паралельні прямі",
                "textHtml": "<p>Три точки на одній прямій; пряма й точка на ній; дві паралельні прямі</p>"
              },
              {
                "key": "Б",
                "text": "Три неколінеарні точки; пряма й точка на ній; дві прямі, що перетинаються",
                "textHtml": "<p>Три неколінеарні точки; пряма й точка на ній; дві прямі, що перетинаються</p>"
              },
              {
                "key": "В",
                "text": "Три неколінеарні точки; пряма й точка поза нею; дві прямі, що перетинаються",
                "textHtml": "<p>Три неколінеарні точки; пряма й точка поза нею; дві прямі, що перетинаються</p>"
              },
              {
                "key": "Г",
                "text": "Три неколінеарні точки; пряма й точка поза нею; дві паралельні прямі",
                "textHtml": "<p>Три неколінеарні точки; пряма й точка поза нею; дві паралельні прямі</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У §27 названо три випадки: неколінеарна трійка точок, пряма із зовнішньою точкою та дві прямі, що перетинаються. Їхню єдиність встановлюють аксіома А2 і теореми 27.1–27.2. Джерело в підручнику: PDF с. 145, 146, 147.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-26",
        "label": "§28. Просторові фігури. Початкові відомості про многогранники",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:28.01",
            "sourceCardId": "28.01",
            "sourceReference": "ДЖЕРЕЛО 28.01; PDF с. 149–151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яка з наведених просторових фігур є многогранником, тобто має поверхню, складену з многокутників?</p>",
            "options": [
              {
                "key": "А",
                "text": "Циліндр.",
                "textHtml": "<p>Циліндр.</p>"
              },
              {
                "key": "Б",
                "text": "Конус.",
                "textHtml": "<p>Конус.</p>"
              },
              {
                "key": "В",
                "text": "Куля.",
                "textHtml": "<p>Куля.</p>"
              },
              {
                "key": "Г",
                "text": "Призма.",
                "textHtml": "<p>Призма.</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Поверхня призми складається з многокутників: двох рівних основ і бічних граней. У циліндра, конуса й кулі поверхні не складаються лише з многокутників. Джерело в підручнику: PDF с. 149–151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:28.02",
            "sourceCardId": "28.02",
            "sourceReference": "ДЖЕРЕЛО 28.02; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Який об’єкт є гранню многогранника?</p>",
            "options": [
              {
                "key": "А",
                "text": "Многокутник його поверхні",
                "textHtml": "<p>Многокутник його поверхні</p>"
              },
              {
                "key": "Б",
                "text": "Вершина многокутника поверхні",
                "textHtml": "<p>Вершина многокутника поверхні</p>"
              },
              {
                "key": "В",
                "text": "Сторона многокутника поверхні",
                "textHtml": "<p>Сторона многокутника поверхні</p>"
              },
              {
                "key": "Г",
                "text": "Довільна внутрішня точка фігури",
                "textHtml": "<p>Довільна внутрішня точка фігури</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Грань є двовимірною частиною поверхні. Її межа й кутові точки мають інші назви, тому саму грань потрібно відрізняти від ребер і вершин. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:28.03.a",
            "sourceCardId": "28.03.a",
            "sourceReference": "ДЖЕРЕЛО 28.03.a; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Який елемент грані відповідає ребру просторової фігури?</p>",
            "options": [
              {
                "key": "А",
                "text": "Довільна діагональ грані",
                "textHtml": "<p>Довільна діагональ грані</p>"
              },
              {
                "key": "Б",
                "text": "Весь многокутник грані",
                "textHtml": "<p>Весь многокутник грані</p>"
              },
              {
                "key": "В",
                "text": "Сторона многокутної грані",
                "textHtml": "<p>Сторона многокутної грані</p>"
              },
              {
                "key": "Г",
                "text": "Вершина многокутної грані",
                "textHtml": "<p>Вершина многокутної грані</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Межа грані складається зі сторін-відрізків. Саме ці граничні елементи називають ребрами, зберігаючи відмінність від діагоналей, кутових точок і самої поверхневої частини. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:28.03.b",
            "sourceCardId": "28.03.b",
            "sourceReference": "ДЖЕРЕЛО 28.03.b; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яке зіставлення елемента й геометричного типу правильне?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вершина — многокутник; ребро — точка; грань — відрізок",
                "textHtml": "<p>Вершина — многокутник; ребро — точка; грань — відрізок</p>"
              },
              {
                "key": "Б",
                "text": "Вершина — точка; ребро — многокутник; грань — відрізок",
                "textHtml": "<p>Вершина — точка; ребро — многокутник; грань — відрізок</p>"
              },
              {
                "key": "В",
                "text": "Вершина — точка; ребро — відрізок; грань — многокутник",
                "textHtml": "<p>Вершина — точка; ребро — відрізок; грань — многокутник</p>"
              },
              {
                "key": "Г",
                "text": "Вершина — відрізок; ребро — многокутник; грань — точка",
                "textHtml": "<p>Вершина — відрізок; ребро — многокутник; грань — точка</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Елементи розрізняються за будовою. Кутовий елемент є точкою, межовий — відрізком, поверхневий — плоским многокутником. Ця відповідність дає точне розуміння термінів. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.a",
            "sourceCardId": "28.04.a",
            "sourceReference": "ДЖЕРЕЛО 28.04.a; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яка будова відповідає піраміді?</p>",
            "options": [
              {
                "key": "А",
                "text": "Одна многокутна основа та трикутні бічні грані зі спільною вершиною",
                "textHtml": "<p>Одна многокутна основа та трикутні бічні грані зі спільною вершиною</p>"
              },
              {
                "key": "Б",
                "text": "Поверхня без плоских многокутних граней",
                "textHtml": "<p>Поверхня без плоских многокутних граней</p>"
              },
              {
                "key": "В",
                "text": "Дві рівні основи та бічні паралелограми",
                "textHtml": "<p>Дві рівні основи та бічні паралелограми</p>"
              },
              {
                "key": "Г",
                "text": "Усі грані — рівні квадрати",
                "textHtml": "<p>Усі грані — рівні квадрати</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Пірамідальна будова об’єднує сторони основи з однією зовнішньою вершиною. Тому бічні грані є трикутниками, а основа — одним многокутником. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.b",
            "sourceCardId": "28.04.b",
            "sourceReference": "ДЖЕРЕЛО 28.04.b; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Які грані названо бічними у призмі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дві рівні многокутні основи",
                "textHtml": "<p>Дві рівні многокутні основи</p>"
              },
              {
                "key": "Б",
                "text": "Паралелограми, що сполучають її дві основи",
                "textHtml": "<p>Паралелограми, що сполучають її дві основи</p>"
              },
              {
                "key": "В",
                "text": "Криволінійні частини поверхні",
                "textHtml": "<p>Криволінійні частини поверхні</p>"
              },
              {
                "key": "Г",
                "text": "Трикутники зі спільною зовнішньою вершиною",
                "textHtml": "<p>Трикутники зі спільною зовнішньою вершиною</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Основи — дві рівні многокутні грані. Решта граней сполучає їхні відповідні сторони й має форму паралелограмів, які й називають бічними. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.c",
            "sourceCardId": "28.04.c",
            "sourceReference": "ДЖЕРЕЛО 28.04.c; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яка фігура є тетраедром?</p>",
            "options": [
              {
                "key": "А",
                "text": "Піраміда з трикутною основою",
                "textHtml": "<p>Піраміда з трикутною основою</p>"
              },
              {
                "key": "Б",
                "text": "Призма з чотирикутними основами",
                "textHtml": "<p>Призма з чотирикутними основами</p>"
              },
              {
                "key": "В",
                "text": "Призма з трикутними основами",
                "textHtml": "<p>Призма з трикутними основами</p>"
              },
              {
                "key": "Г",
                "text": "Піраміда з чотирикутною основою",
                "textHtml": "<p>Піраміда з чотирикутною основою</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Трикутна основа дає три бічні трикутники піраміди. Разом це чотири грані, що відповідає назві та будові тетраедра. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.d",
            "sourceCardId": "28.04.d",
            "sourceReference": "ДЖЕРЕЛО 28.04.d; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яка умова виділяє паралелепіпед серед чотирикутних призм?</p>",
            "options": [
              {
                "key": "А",
                "text": "Основа є довільною трапецією",
                "textHtml": "<p>Основа є довільною трапецією</p>"
              },
              {
                "key": "Б",
                "text": "Основа є довільним чотирикутником без додаткових умов",
                "textHtml": "<p>Основа є довільним чотирикутником без додаткових умов</p>"
              },
              {
                "key": "В",
                "text": "Основа є паралелограмом",
                "textHtml": "<p>Основа є паралелограмом</p>"
              },
              {
                "key": "Г",
                "text": "Основа має лише три сторони",
                "textHtml": "<p>Основа має лише три сторони</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Основу-паралелограм поєднано з призматичною будовою, у якій бічні грані також паралелограми. Ця сукупність дає саме паралелепіпед. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.e",
            "sourceCardId": "28.04.e",
            "sourceReference": "ДЖЕРЕЛО 28.04.e; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Яка ознака визначає прямокутний паралелепіпед?</p>",
            "options": [
              {
                "key": "А",
                "text": "Усі грані обов’язково рівні квадрати",
                "textHtml": "<p>Усі грані обов’язково рівні квадрати</p>"
              },
              {
                "key": "Б",
                "text": "Усі його грані є прямокутниками",
                "textHtml": "<p>Усі його грані є прямокутниками</p>"
              },
              {
                "key": "В",
                "text": "Тільки одна грань є довільним паралелограмом",
                "textHtml": "<p>Тільки одна грань є довільним паралелограмом</p>"
              },
              {
                "key": "Г",
                "text": "Бічні грані є трикутниками зі спільною вершиною",
                "textHtml": "<p>Бічні грані є трикутниками зі спільною вершиною</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Визначальним є прямокутний характер кожної грані. Однаковість усіх довжин для цього виду не вимагається, тому прямокутний паралелепіпед охоплює ширший клас, ніж куб. Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:28.04.f",
            "sourceCardId": "28.04.f",
            "sourceReference": "ДЖЕРЕЛО 28.04.f; PDF с. 149, 150, 151.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_28_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§28. Просторові фігури. Початкові відомості про многогранники",
            "questionHtml": "<p>Які грані має куб?</p>",
            "options": [
              {
                "key": "А",
                "text": "Чотири рівні трикутники",
                "textHtml": "<p>Чотири рівні трикутники</p>"
              },
              {
                "key": "Б",
                "text": "Дві рівні трикутні основи та три паралелограми",
                "textHtml": "<p>Дві рівні трикутні основи та три паралелограми</p>"
              },
              {
                "key": "В",
                "text": "Шість рівних квадратів",
                "textHtml": "<p>Шість рівних квадратів</p>"
              },
              {
                "key": "Г",
                "text": "Шість прямокутників із довільно різними розмірами",
                "textHtml": "<p>Шість прямокутників із довільно різними розмірами</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У кубі квадратна форма й рівність граней виконуються одночасно. Ця додаткова вимога відрізняє його від загального прямокутного паралелепіпеда.\n\n--- Джерело в підручнику: PDF с. 149, 150, 151.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-27",
        "label": "§29. Взаємне розміщення двох прямих у просторі",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:29.01",
            "sourceCardId": "29.01",
            "sourceReference": "ДЖЕРЕЛО 29.01; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Яка додаткова умова перетворює неперетинання просторових прямих на паралельність?</p>",
            "options": [
              {
                "key": "А",
                "text": "Належність обох одній площині",
                "textHtml": "<p>Належність обох одній площині</p>"
              },
              {
                "key": "Б",
                "text": "Відсутність будь-якої спільної площини",
                "textHtml": "<p>Відсутність будь-якої спільної площини</p>"
              },
              {
                "key": "В",
                "text": "Наявність однієї спільної точки",
                "textHtml": "<p>Наявність однієї спільної точки</p>"
              },
              {
                "key": "Г",
                "text": "Належність кожної якійсь площині незалежно від другої",
                "textHtml": "<p>Належність кожної якійсь площині незалежно від другої</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Паралельність у просторі включає спільну площинну основу. Вона разом із неперетинанням відрізняє цей випадок від мимобіжного розміщення. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:29.02",
            "sourceCardId": "29.02",
            "sourceReference": "ДЖЕРЕЛО 29.02; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Як розпізнати мимобіжність за площинним критерієм?</p>",
            "options": [
              {
                "key": "А",
                "text": "Є площина, яка містить обидві лінії без перетину",
                "textHtml": "<p>Є площина, яка містить обидві лінії без перетину</p>"
              },
              {
                "key": "Б",
                "text": "Немає площини, яка містить обидві лінії",
                "textHtml": "<p>Немає площини, яка містить обидві лінії</p>"
              },
              {
                "key": "В",
                "text": "Обидві лінії збігаються",
                "textHtml": "<p>Обидві лінії збігаються</p>"
              },
              {
                "key": "Г",
                "text": "Обидві лінії перетинаються в одній точці",
                "textHtml": "<p>Обидві лінії перетинаються в одній точці</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Мимобіжне положення є просторовим випадком, що не зводиться до однієї площини. Неперетинання при цьому випливає з відсутності спільної площинної основи. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:29.03",
            "sourceCardId": "29.03",
            "sourceReference": "ДЖЕРЕЛО 29.03; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Який набір вичерпує розміщення двох різних прямих у просторі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Перетинні, паралельні, співпалі",
                "textHtml": "<p>Перетинні, паралельні, співпалі</p>"
              },
              {
                "key": "Б",
                "text": "Перетинні, паралельні, мимобіжні",
                "textHtml": "<p>Перетинні, паралельні, мимобіжні</p>"
              },
              {
                "key": "В",
                "text": "Паралельні, співпалі, перпендикулярні",
                "textHtml": "<p>Паралельні, співпалі, перпендикулярні</p>"
              },
              {
                "key": "Г",
                "text": "Мимобіжні, співпалі, лише перпендикулярні",
                "textHtml": "<p>Мимобіжні, співпалі, лише перпендикулярні</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Перетин дає спільну точку. За її відсутності залишається розрізнити наявність або відсутність спільної площини, що дає паралельний чи мимобіжний випадок. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:29.04.a",
            "sourceCardId": "29.04.a",
            "sourceReference": "ДЖЕРЕЛО 29.04.a; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Який критерій потрібен для паралельності двох відрізків?</p>",
            "options": [
              {
                "key": "А",
                "text": "Лише рівність довжин відрізків",
                "textHtml": "<p>Лише рівність довжин відрізків</p>"
              },
              {
                "key": "Б",
                "text": "Лише відсутність спільних точок у відрізків",
                "textHtml": "<p>Лише відсутність спільних точок у відрізків</p>"
              },
              {
                "key": "В",
                "text": "Паралельність прямих, що містять відрізки",
                "textHtml": "<p>Паралельність прямих, що містять відрізки</p>"
              },
              {
                "key": "Г",
                "text": "Лише відсутність спільної площини",
                "textHtml": "<p>Лише відсутність спільної площини</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Відрізки є частинами прямих, тому геометричний напрям і площинне розміщення визначає повна лінія. Саме її паралельність, а не довжина чи неперетинання коротких частин, є критерієм. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:29.04.b",
            "sourceCardId": "29.04.b",
            "sourceReference": "ДЖЕРЕЛО 29.04.b; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Яке розміщення прямих-носіїв означає мимобіжність відрізків?</p>",
            "options": [
              {
                "key": "А",
                "text": "Відсутність спільної площини для обох носіїв",
                "textHtml": "<p>Відсутність спільної площини для обох носіїв</p>"
              },
              {
                "key": "Б",
                "text": "Паралельні носії у спільній площині",
                "textHtml": "<p>Паралельні носії у спільній площині</p>"
              },
              {
                "key": "В",
                "text": "Носії зі спільною точкою в одній площині",
                "textHtml": "<p>Носії зі спільною точкою в одній площині</p>"
              },
              {
                "key": "Г",
                "text": "Один і той самий носій для обох відрізків",
                "textHtml": "<p>Один і той самий носій для обох відрізків</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Площинний критерій застосовується до повних прямих. Якщо їх неможливо включити до однієї площини, їхні відрізки належать до мимобіжного розміщення. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:29.05",
            "sourceCardId": "29.05",
            "sourceReference": "ДЖЕРЕЛО 29.05; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>Скільки площин містять дві задані паралельні прямі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Жодної",
                "textHtml": "<p>Жодної</p>"
              },
              {
                "key": "Б",
                "text": "Рівно дві",
                "textHtml": "<p>Рівно дві</p>"
              },
              {
                "key": "В",
                "text": "Нескінченно багато",
                "textHtml": "<p>Нескінченно багато</p>"
              },
              {
                "key": "Г",
                "text": "Рівно одна",
                "textHtml": "<p>Рівно одна</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Обидві лінії вже мають спільну площину за означенням. Точка однієї лінії поза іншою забезпечує її єдиність, тому додаткової площини з цими даними немає. Джерело в підручнику: PDF с. 154, 155, 156, 157.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:29.06",
            "sourceCardId": "29.06",
            "sourceReference": "ДЖЕРЕЛО 29.06; PDF с. 154, 155, 156, 157.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_29_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§29. Взаємне розміщення двох прямих у просторі",
            "questionHtml": "<p>За яких умов описані лінії обов’язково мимобіжні?</p>",
            "options": [
              {
                "key": "А",
                "text": "a й b лежать у $\\alpha$ і не мають спільних точок",
                "textHtml": "<p>a й b лежать у $\\alpha$ і не мають спільних точок</p>"
              },
              {
                "key": "Б",
                "text": "a й b лежать у $\\alpha$ та перетинаються в M",
                "textHtml": "<p>a й b лежать у $\\alpha$ та перетинаються в M</p>"
              },
              {
                "key": "В",
                "text": "a лежить у $\\alpha$; b перетинає $\\alpha$ в M; M не лежить на a",
                "textHtml": "<p>a лежить у $\\alpha$; b перетинає $\\alpha$ в M; M не лежить на a</p>"
              },
              {
                "key": "Г",
                "text": "a лежить у $\\alpha$; b перетинає $\\alpha$ в M; M лежить на a",
                "textHtml": "<p>a лежить у $\\alpha$; b перетинає $\\alpha$ в M; M лежить на a</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Точка проходження другої лінії через площину не є точкою першої. Спільна площина обох ліній тоді суперечила б умові одиничного перетину другої з $\\alpha$; це і визначає мимобіжність. Джерело: PDF с. 154,155,156,157.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-28",
        "label": "§30. Паралельність прямої та площини",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:30.01",
            "sourceCardId": "30.01",
            "sourceReference": "ДЖЕРЕЛО 30.01; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Яка умова задає паралельність лінії й площинного об’єкта за означенням теми?</p>",
            "options": [
              {
                "key": "А",
                "text": "Усі точки лінії належать площині",
                "textHtml": "<p>Усі точки лінії належать площині</p>"
              },
              {
                "key": "Б",
                "text": "Вони мають дві різні спільні точки",
                "textHtml": "<p>Вони мають дві різні спільні точки</p>"
              },
              {
                "key": "В",
                "text": "Вони мають одну спільну точку",
                "textHtml": "<p>Вони мають одну спільну точку</p>"
              },
              {
                "key": "Г",
                "text": "Їхній перетин порожній",
                "textHtml": "<p>Їхній перетин порожній</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Визначальна ознака — відсутність спільних елементів. Випадки одиничного перетину та належності лінії площині мають інший зміст, тому їх потрібно розрізняти. Джерело в підручнику: PDF с. 160, 161.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:30.02",
            "sourceCardId": "30.02",
            "sourceReference": "ДЖЕРЕЛО 30.02; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Яка сукупність умов достатня для $a \\parallel \\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "a лежить у $\\alpha$; у $\\alpha$ є пряма b з $a \\parallel b$",
                "textHtml": "<p>a лежить у $\\alpha$; у $\\alpha$ є пряма b з $a \\parallel b$</p>"
              },
              {
                "key": "Б",
                "text": "a не лежить у $\\alpha$; у $\\alpha$ є пряма b з $a \\parallel b$",
                "textHtml": "<p>a не лежить у $\\alpha$; у $\\alpha$ є пряма b з $a \\parallel b$</p>"
              },
              {
                "key": "В",
                "text": "a має дві різні точки в $\\alpha$; у $\\alpha$ є будь-яка пряма b",
                "textHtml": "<p>a має дві різні точки в $\\alpha$; у $\\alpha$ є будь-яка пряма b</p>"
              },
              {
                "key": "Г",
                "text": "a перетинає $\\alpha$; у $\\alpha$ є будь-яка пряма b",
                "textHtml": "<p>a перетинає $\\alpha$; у $\\alpha$ є будь-яка пряма b</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Спільний напрям із площинною лінією дає потрібну геометричну основу. Умова зовнішнього розміщення усуває випадок належності, а можливий одиничний перетин суперечив би паралельності ліній. Джерело: PDF с. 160,161.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:30.03",
            "sourceCardId": "30.03",
            "sourceReference": "ДЖЕРЕЛО 30.03; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Яка перевірка встановлює паралельність відрізка площині?</p>",
            "options": [
              {
                "key": "А",
                "text": "Пряма, що містить відрізок, не має спільних точок із площиною",
                "textHtml": "<p>Пряма, що містить відрізок, не має спільних точок із площиною</p>"
              },
              {
                "key": "Б",
                "text": "Лише один кінець відрізка лежить у площині",
                "textHtml": "<p>Лише один кінець відрізка лежить у площині</p>"
              },
              {
                "key": "В",
                "text": "Обидва кінці відрізка лежать у площині",
                "textHtml": "<p>Обидва кінці відрізка лежать у площині</p>"
              },
              {
                "key": "Г",
                "text": "Відрізок не перетинає площину, незалежно від свого продовження",
                "textHtml": "<p>Відрізок не перетинає площину, незалежно від свого продовження</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Означення використовує повну пряму-носій. Тому відрізок успадковує її паралельний напрям і зовнішнє положення, а не лише локальну відсутність спільних точок. Джерело в підручнику: PDF с. 160, 161.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:30.04.a",
            "sourceCardId": "30.04.a",
            "sourceReference": "ДЖЕРЕЛО 30.04.a; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Площина $\\beta$ містить $a \\parallel \\alpha$ та має з $\\alpha$ спільну пряму b. Як розміщені a й b?</p>",
            "options": [
              {
                "key": "А",
                "text": "Співпалі",
                "textHtml": "<p>Співпалі</p>"
              },
              {
                "key": "Б",
                "text": "Перетинні",
                "textHtml": "<p>Перетинні</p>"
              },
              {
                "key": "В",
                "text": "Мимобіжні",
                "textHtml": "<p>Мимобіжні</p>"
              },
              {
                "key": "Г",
                "text": "Паралельні",
                "textHtml": "<p>Паралельні</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Обидві лінії належать одній площині. Перетин із b дав би точку в $\\alpha$ для лінії, що паралельна $\\alpha$, тому в цій площині залишається паралельне розміщення. Джерело: PDF с. 160,161.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:30.04.b",
            "sourceCardId": "30.04.b",
            "sourceReference": "ДЖЕРЕЛО 30.04.b; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Площини через $a \\parallel b$ перетинаються по c, яка відмінна від a й b. Який висновок дає теорема?</p>",
            "options": [
              {
                "key": "А",
                "text": "c мимобіжна з a й b",
                "textHtml": "<p>c мимобіжна з a й b</p>"
              },
              {
                "key": "Б",
                "text": "$c \\parallel a$ і $c \\parallel b$",
                "textHtml": "<p>$c \\parallel a$ і $c \\parallel b$</p>"
              },
              {
                "key": "В",
                "text": "c перетинає a й b",
                "textHtml": "<p>c перетинає a й b</p>"
              },
              {
                "key": "Г",
                "text": "c перпендикулярна a й b",
                "textHtml": "<p>c перпендикулярна a й b</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Перетин площин узгоджується зі спільним паралельним напрямом заданих ліній. За умови, що третя лінія не збігається з ними, вона має той самий паралельний напрям. Джерело: PDF с. 160,161.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:30.04.c",
            "sourceCardId": "30.04.c",
            "sourceReference": "ДЖЕРЕЛО 30.04.c; PDF с. 160, 161.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_30_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§30. Паралельність прямої та площини",
            "questionHtml": "<p>Відомо $a \\parallel c$ і $b \\parallel c$ для різних прямих. Яке твердження обов’язкове?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a \\perp b$",
                "textHtml": "<p>$a \\perp b$</p>"
              },
              {
                "key": "Б",
                "text": "a і b мимобіжні",
                "textHtml": "<p>a і b мимобіжні</p>"
              },
              {
                "key": "В",
                "text": "$a \\parallel b$",
                "textHtml": "<p>$a \\parallel b$</p>"
              },
              {
                "key": "Г",
                "text": "a і b перетинаються",
                "textHtml": "<p>a і b перетинаються</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Спільна паралельність одній лінії задає однаковий напрям. Просторова теорема забезпечує паралельність двох інших ліній, навіть коли всі три разом не в одній площині. Джерело: PDF с. 160,161.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-29",
        "label": "§31. Паралельність площин",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:31.01",
            "sourceCardId": "31.01",
            "sourceReference": "ДЖЕРЕЛО 31.01; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>Який тип перетину відповідає паралельності площин?</p>",
            "options": [
              {
                "key": "А",
                "text": "Уся площина",
                "textHtml": "<p>Уся площина</p>"
              },
              {
                "key": "Б",
                "text": "Порожня множина",
                "textHtml": "<p>Порожня множина</p>"
              },
              {
                "key": "В",
                "text": "Одна спільна пряма",
                "textHtml": "<p>Одна спільна пряма</p>"
              },
              {
                "key": "Г",
                "text": "Одна спільна точка",
                "textHtml": "<p>Одна спільна точка</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Визначальною є відсутність спільних точок. Це відділяє паралельний випадок від перетину різних площин і від їхнього збігу. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:31.02",
            "sourceCardId": "31.02",
            "sourceReference": "ДЖЕРЕЛО 31.02; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>Яка умова робить дві відповідні паралельні пари достатніми для ознаки паралельності різних площин?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дві задані лінії першої площини паралельні між собою",
                "textHtml": "<p>Дві задані лінії першої площини паралельні між собою</p>"
              },
              {
                "key": "Б",
                "text": "Дві задані лінії першої площини перетинаються",
                "textHtml": "<p>Дві задані лінії першої площини перетинаються</p>"
              },
              {
                "key": "В",
                "text": "Обидві площини збігаються",
                "textHtml": "<p>Обидві площини збігаються</p>"
              },
              {
                "key": "Г",
                "text": "У першій площині задана лише одна лінія",
                "textHtml": "<p>У першій площині задана лише одна лінія</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Перетинні лінії задають два різні напрями площинного положення. Відповідна паралельність у другій площині фіксує їх так, що для різних площин виникає паралельне розміщення. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:31.03",
            "sourceCardId": "31.03",
            "sourceReference": "ДЖЕРЕЛО 31.03; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>Яка властивість визначає паралельність двох многокутників у темі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Лише однакова кількість вершин",
                "textHtml": "<p>Лише однакова кількість вершин</p>"
              },
              {
                "key": "Б",
                "text": "Лише рівність площ многокутників",
                "textHtml": "<p>Лише рівність площ многокутників</p>"
              },
              {
                "key": "В",
                "text": "Паралельність площин, що їх містять",
                "textHtml": "<p>Паралельність площин, що їх містять</p>"
              },
              {
                "key": "Г",
                "text": "Лише відсутність спільних точок самих многокутників",
                "textHtml": "<p>Лише відсутність спільних точок самих многокутників</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Площинне положення визначає просторову орієнтацію фігур. Тому означення використовує їхні площини, а не числові чи локальні характеристики самих областей. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:31.04.a",
            "sourceCardId": "31.04.a",
            "sourceReference": "ДЖЕРЕЛО 31.04.a; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>Скільки площин через задану зовнішню точку паралельні даній площині?</p>",
            "options": [
              {
                "key": "А",
                "text": "Рівно одна",
                "textHtml": "<p>Рівно одна</p>"
              },
              {
                "key": "Б",
                "text": "Рівно дві",
                "textHtml": "<p>Рівно дві</p>"
              },
              {
                "key": "В",
                "text": "Нескінченно багато",
                "textHtml": "<p>Нескінченно багато</p>"
              },
              {
                "key": "Г",
                "text": "Жодної",
                "textHtml": "<p>Жодної</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Зовнішня точка допускає проведення площини з відповідним напрямом. Просторова теорема не тільки дає її існування, а й виключає друге паралельне положення через ту саму точку. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:31.04.b",
            "sourceCardId": "31.04.b",
            "sourceReference": "ДЖЕРЕЛО 31.04.b; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>Третя площина перетнула дві паралельні площини по лініях a й b. Як вони розміщені?</p>",
            "options": [
              {
                "key": "А",
                "text": "Мимобіжно без спільної площини",
                "textHtml": "<p>Мимобіжно без спільної площини</p>"
              },
              {
                "key": "Б",
                "text": "Як одна й та сама пряма",
                "textHtml": "<p>Як одна й та сама пряма</p>"
              },
              {
                "key": "В",
                "text": "Зі спільною точкою перетину",
                "textHtml": "<p>Зі спільною точкою перетину</p>"
              },
              {
                "key": "Г",
                "text": "Паралельно в третій площині",
                "textHtml": "<p>Паралельно в третій площині</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Обидві лінії лежать у січній площині. Вони не можуть зустрітися, бо тоді дві паралельні площини мали б спільний елемент. Це дає площинну паралельність. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:31.04.c",
            "sourceCardId": "31.04.c",
            "sourceReference": "ДЖЕРЕЛО 31.04.c; PDF с. 165, 166.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_31_ТЕСТИ_6.md",
            "type": "single",
            "topic": "§31. Паралельність площин",
            "questionHtml": "<p>За якої умови два відрізки, що сполучають ті самі паралельні площини, обов’язково рівні?</p>",
            "options": [
              {
                "key": "А",
                "text": "Їхні прямі перетинаються під довільним кутом",
                "textHtml": "<p>Їхні прямі перетинаються під довільним кутом</p>"
              },
              {
                "key": "Б",
                "text": "Лише один кінець кожного належить одній площині без умов на другий",
                "textHtml": "<p>Лише один кінець кожного належить одній площині без умов на другий</p>"
              },
              {
                "key": "В",
                "text": "Вони лежать на паралельних прямих",
                "textHtml": "<p>Вони лежать на паралельних прямих</p>"
              },
              {
                "key": "Г",
                "text": "Вони є будь-якими відрізками між площинами без обмежень",
                "textHtml": "<p>Вони є будь-якими відрізками між площинами без обмежень</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Паралельні носії задають спільну площину, в якій межові лінії двох площин також паралельні. Отримана чотирикутна конструкція є паралелограмом, тому його відповідні протилежні сторони рівні. Джерело в підручнику: PDF с. 165, 166.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-30",
        "label": "§32. Паралельне проектування",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_32_ТЕСТИ_4.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:32.01",
            "sourceCardId": "32.01",
            "sourceReference": "ДЖЕРЕЛО 32.01; PDF с. 169, 170.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_32_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§32. Паралельне проектування",
            "questionHtml": "<p>Яка умова напряму потрібна для побудови паралельної проекції кожної просторової точки?</p>",
            "options": [
              {
                "key": "А",
                "text": "Пряма напряму перетинає площину зображення",
                "textHtml": "<p>Пряма напряму перетинає площину зображення</p>"
              },
              {
                "key": "Б",
                "text": "Для кожної точки напрям обирається довільно й незалежно",
                "textHtml": "<p>Для кожної точки напрям обирається довільно й незалежно</p>"
              },
              {
                "key": "В",
                "text": "Пряма напряму лежить у площині зображення",
                "textHtml": "<p>Пряма напряму лежить у площині зображення</p>"
              },
              {
                "key": "Г",
                "text": "Пряма напряму паралельна площині зображення",
                "textHtml": "<p>Пряма напряму паралельна площині зображення</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Трансверсальний напрям забезпечує одне місце перетину кожної проектувальної лінії з площиною. Спільний напрям робить проектування паралельним, а не довільним набором різних променів. Джерело в підручнику: PDF с. 169, 170.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:32.02.a",
            "sourceCardId": "32.02.a",
            "sourceReference": "ДЖЕРЕЛО 32.02.a; PDF с. 169, 170.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_32_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§32. Паралельне проектування",
            "questionHtml": "<p>Який результат дає проектування прямої, паралельної проектувальному напряму?</p>",
            "options": [
              {
                "key": "А",
                "text": "Обов’язково пряма",
                "textHtml": "<p>Обов’язково пряма</p>"
              },
              {
                "key": "Б",
                "text": "Обов’язково коло",
                "textHtml": "<p>Обов’язково коло</p>"
              },
              {
                "key": "В",
                "text": "Одна точка",
                "textHtml": "<p>Одна точка</p>"
              },
              {
                "key": "Г",
                "text": "Обов’язково відрізок ненульової довжини",
                "textHtml": "<p>Обов’язково відрізок ненульової довжини</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Проектувальні лінії для всіх точок такого носія збігаються. Тому вони мають одну й ту саму точку на площині, і лінійний об’єкт вироджується в точковий. Джерело в підручнику: PDF с. 169, 170.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:32.02.b",
            "sourceCardId": "32.02.b",
            "sourceReference": "ДЖЕРЕЛО 32.02.b; PDF с. 169, 170.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_32_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§32. Паралельне проектування",
            "questionHtml": "<p>Які образи можливі для двох паралельних ліній, що не мають проектувального напряму?</p>",
            "options": [
              {
                "key": "А",
                "text": "Тільки дві мимобіжні прямі",
                "textHtml": "<p>Тільки дві мимобіжні прямі</p>"
              },
              {
                "key": "Б",
                "text": "Одна спільна пряма або дві паралельні",
                "textHtml": "<p>Одна спільна пряма або дві паралельні</p>"
              },
              {
                "key": "В",
                "text": "Тільки дві прямі, що перетинаються",
                "textHtml": "<p>Тільки дві прямі, що перетинаються</p>"
              },
              {
                "key": "Г",
                "text": "Обов’язково дві точки за будь-яких умов",
                "textHtml": "<p>Обов’язково дві точки за будь-яких умов</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Паралельне проектування зберігає спільний напрям у площині зображення. Розташування може звести носії до однієї лінії або залишити дві паралельні, але не створює перетинної пари. Джерело в підручнику: PDF с. 169, 170.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:32.02.c",
            "sourceCardId": "32.02.c",
            "sourceReference": "ДЖЕРЕЛО 32.02.c; PDF с. 169, 170.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_32_ТЕСТИ_4.md",
            "type": "single",
            "topic": "§32. Паралельне проектування",
            "questionHtml": "<p>Для якого набору відрізків теорема гарантує незмінність відношення довжин при невиродженому проектуванні?</p>",
            "options": [
              {
                "key": "А",
                "text": "Для відрізків тільки через збереження всіх кутів",
                "textHtml": "<p>Для відрізків тільки через збереження всіх кутів</p>"
              },
              {
                "key": "Б",
                "text": "Лише для відрізків, які стискаються в точку",
                "textHtml": "<p>Лише для відрізків, які стискаються в точку</p>"
              },
              {
                "key": "В",
                "text": "Для будь-яких відрізків довільних різних напрямів",
                "textHtml": "<p>Для будь-яких відрізків довільних різних напрямів</p>"
              },
              {
                "key": "Г",
                "text": "Для відрізків на одній або паралельних прямих",
                "textHtml": "<p>Для відрізків на одній або паралельних прямих</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Носії спільного напряму мають однаковий масштаб у паралельній проекції, тому він скорочується у відношенні. Різні напрями можуть змінюватися по-різному; ця умова не дозволяє узагальнювати результат на всі відрізки. Джерело в підручнику: PDF с. 169, 170.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-31",
        "label": "§33. Кут між прямими в просторі",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:33.01",
            "sourceCardId": "33.01",
            "sourceReference": "ДЖЕРЕЛО 33.01; PDF с. 177, 178.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§33. Кут між прямими в просторі",
            "questionHtml": "<p>Дві прямі утворюють суміжні кути $65^\\circ$ і $115^\\circ$. Яка величина характеризує кут між цими прямими?</p>",
            "options": [
              {
                "key": "А",
                "text": "$65^\\circ$",
                "textHtml": "<p>$65^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$115^\\circ$",
                "textHtml": "<p>$115^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$50^\\circ$",
                "textHtml": "<p>$50^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "За означенням обирають кут, який не перевищує прямого. Серед двох суміжних величин такій умові відповідає $65^\\circ$; вертикальні кути мають ту саму величину. Джерело: PDF с. 177,178.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:33.02",
            "sourceCardId": "33.02",
            "sourceReference": "ДЖЕРЕЛО 33.02; PDF с. 177.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§33. Кут між прямими в просторі",
            "questionHtml": "<p>Яку кутову величину за означенням приписують двом паралельним прямим?</p>",
            "options": [
              {
                "key": "А",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Паралельні прямі мають спільний напрям. Підручник прямо приймає для них нульову величину кута. Джерело: PDF с. 177.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:33.03",
            "sourceCardId": "33.03",
            "sourceReference": "ДЖЕРЕЛО 33.03; PDF с. 177, 178.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§33. Кут між прямими в просторі",
            "questionHtml": "<p>Як побудувати пару прямих для визначення кута між мимобіжними a і b?</p>",
            "options": [
              {
                "key": "А",
                "text": "Через спільну точку провести прямі, відповідно паралельні a і b",
                "textHtml": "<p>Через спільну точку провести прямі, відповідно паралельні a і b</p>"
              },
              {
                "key": "Б",
                "text": "Спроектувати a і b на довільну площину без обмежень",
                "textHtml": "<p>Спроектувати a і b на довільну площину без обмежень</p>"
              },
              {
                "key": "В",
                "text": "Через спільну точку провести дві прямі, обидві паралельні a",
                "textHtml": "<p>Через спільну точку провести дві прямі, обидві паралельні a</p>"
              },
              {
                "key": "Г",
                "text": "З’єднати довільні точки a і b одним відрізком",
                "textHtml": "<p>З’єднати довільні точки a і b одним відрізком</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Паралельне перенесення напрямів утворює перетинну пару, між якою можна виміряти кут. Відповідна паралельність зберігає саме обидва вихідні напрями й робить визначення незалежним від допоміжної точки. Джерело в підручнику: PDF с. 177, 178.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:33.04",
            "sourceCardId": "33.04",
            "sourceReference": "ДЖЕРЕЛО 33.04; PDF с. 177, 178.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§33. Кут між прямими в просторі",
            "questionHtml": "<p>Яка умова достатня для перпендикулярності двох просторових прямих?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кут між їхніми напрямами дорівнює $90^\\circ$",
                "textHtml": "<p>Кут між їхніми напрямами дорівнює $90^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "Вони мимобіжні за будь-якого кута між напрямами",
                "textHtml": "<p>Вони мимобіжні за будь-якого кута між напрямами</p>"
              },
              {
                "key": "В",
                "text": "Вони лежать в одній площині за будь-якого кута",
                "textHtml": "<p>Вони лежать в одній площині за будь-якого кута</p>"
              },
              {
                "key": "Г",
                "text": "Вони перетинаються під будь-яким кутом",
                "textHtml": "<p>Вони перетинаються під будь-яким кутом</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Визначальним є прямий кут. Для мимобіжної пари його встановлюють за відповідно паралельною перетинною парою, тому наявність спільної точки не є окремою необхідною умовою. Джерело: PDF с. 177,178.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:33.05",
            "sourceCardId": "33.05",
            "sourceReference": "ДЖЕРЕЛО 33.05; PDF с. 177, 178.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_33_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§33. Кут між прямими в просторі",
            "questionHtml": "<p>Як перевіряють перпендикулярність двох відрізків у просторі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Встановлюють прямий кут між їхніми прямими-носіями",
                "textHtml": "<p>Встановлюють прямий кут між їхніми прямими-носіями</p>"
              },
              {
                "key": "Б",
                "text": "Встановлюють лише наявність спільного кінця",
                "textHtml": "<p>Встановлюють лише наявність спільного кінця</p>"
              },
              {
                "key": "В",
                "text": "Встановлюють лише відсутність спільної точки",
                "textHtml": "<p>Встановлюють лише відсутність спільної точки</p>"
              },
              {
                "key": "Г",
                "text": "Встановлюють лише рівність їхніх довжин",
                "textHtml": "<p>Встановлюють лише рівність їхніх довжин</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Означення переносить кутову властивість прямих на відрізки, що їм належать. Потрібно порівняти напрями носіїв, незалежно від довжин і розташування кінців. Джерело в підручнику: PDF с. 177, 178.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-32",
        "label": "§34. Перпендикулярність прямої та площини",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:34.01",
            "sourceCardId": "34.01",
            "sourceReference": "ДЖЕРЕЛО 34.01; PDF с. 181, 182.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§34. Перпендикулярність прямої та площини",
            "questionHtml": "<p>Що означає $a \\perp \\alpha$ за означенням?</p>",
            "options": [
              {
                "key": "А",
                "text": "a не має спільних точок із площиною $\\alpha$",
                "textHtml": "<p>a не має спільних точок із площиною $\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "a утворює кут $90^\\circ$ з кожною прямою площини $\\alpha$",
                "textHtml": "<p>a утворює кут $90^\\circ$ з кожною прямою площини $\\alpha$</p>"
              },
              {
                "key": "В",
                "text": "a належить $\\alpha$ і перпендикулярна до однієї її прямої",
                "textHtml": "<p>a належить $\\alpha$ і перпендикулярна до однієї її прямої</p>"
              },
              {
                "key": "Г",
                "text": "a утворює кут $90^\\circ$ лише з однією прямою $\\alpha$",
                "textHtml": "<p>a утворює кут $90^\\circ$ лише з однією прямою $\\alpha$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Вимога охоплює всі напрями в площині. У такому разі пряма проходить крізь площину й має прямий кут із кожним її напрямом, включно з напрямами мимобіжних до неї прямих. Джерело: PDF с. 181,182.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:34.02",
            "sourceCardId": "34.02",
            "sourceReference": "ДЖЕРЕЛО 34.02; PDF с. 181, 182.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§34. Перпендикулярність прямої та площини",
            "questionHtml": "<p>Який критерій визначає перпендикулярність відрізка MN до $\\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "MN перпендикулярний до однієї довільної прямої $\\alpha$",
                "textHtml": "<p>MN перпендикулярний до однієї довільної прямої $\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "Точка M належить $\\alpha$, а N довільна",
                "textHtml": "<p>Точка M належить $\\alpha$, а N довільна</p>"
              },
              {
                "key": "В",
                "text": "Пряма MN перпендикулярна до $\\alpha$",
                "textHtml": "<p>Пряма MN перпендикулярна до $\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "Обидва кінці MN належать $\\alpha$",
                "textHtml": "<p>Обидва кінці MN належать $\\alpha$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Властивість відрізка визначається його носієм. Якщо носій утворює прямі кути з усіма напрямами площини, будь-який його відрізок є перпендикулярним до неї. Джерело: PDF с. 181,182.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:34.03",
            "sourceCardId": "34.03",
            "sourceReference": "ДЖЕРЕЛО 34.03; PDF с. 181, 182.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§34. Перпендикулярність прямої та площини",
            "questionHtml": "<p>Яка перевірка гарантує $c \\perp \\alpha$ за ознакою з теми 9?</p>",
            "options": [
              {
                "key": "А",
                "text": "c перпендикулярна до двох прямих $\\alpha$, які перетинаються",
                "textHtml": "<p>c перпендикулярна до двох прямих $\\alpha$, які перетинаються</p>"
              },
              {
                "key": "Б",
                "text": "c перпендикулярна до двох паралельних прямих $\\alpha$",
                "textHtml": "<p>c перпендикулярна до двох паралельних прямих $\\alpha$</p>"
              },
              {
                "key": "В",
                "text": "c перетинає дві прямі $\\alpha$ під однаковими гострими кутами",
                "textHtml": "<p>c перетинає дві прямі $\\alpha$ під однаковими гострими кутами</p>"
              },
              {
                "key": "Г",
                "text": "c паралельна одній із двох перетинних прямих $\\alpha$",
                "textHtml": "<p>c паралельна одній із двох перетинних прямих $\\alpha$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Два перетинні напрями визначають площину. Перпендикулярність до обох за теоремою поширюється на будь-який напрям цієї площини й дає потрібний висновок. Джерело: PDF с. 181,182.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:34.04",
            "sourceCardId": "34.04",
            "sourceReference": "ДЖЕРЕЛО 34.04; PDF с. 181, 182.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§34. Перпендикулярність прямої та площини",
            "questionHtml": "<p>Відомо, що $a \\parallel b$ та $a \\perp \\alpha$. Який висновок випливає?</p>",
            "options": [
              {
                "key": "А",
                "text": "$b \\subset \\alpha$",
                "textHtml": "<p>$b \\subset \\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "$b \\parallel \\alpha$",
                "textHtml": "<p>$b \\parallel \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$b \\perp \\alpha$",
                "textHtml": "<p>$b \\perp \\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "b перетинає $\\alpha$ під кутом $45^\\circ$",
                "textHtml": "<p>b перетинає $\\alpha$ під кутом $45^\\circ$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Паралельні прямі мають один напрям, тому кут b із кожним напрямом $\\alpha$ такий самий, як для a. Він дорівнює $90^\\circ$, отже, виконується означення перпендикулярності до площини. Джерело: PDF с. 181,182.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:34.05",
            "sourceCardId": "34.05",
            "sourceReference": "ДЖЕРЕЛО 34.05; PDF с. 181, 182.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_34_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§34. Перпендикулярність прямої та площини",
            "questionHtml": "<p>Дві різні прямі перпендикулярні до однієї площини. Як вони розташовані?</p>",
            "options": [
              {
                "key": "А",
                "text": "Перетинаються під гострим кутом",
                "textHtml": "<p>Перетинаються під гострим кутом</p>"
              },
              {
                "key": "Б",
                "text": "Перетинаються під прямим кутом",
                "textHtml": "<p>Перетинаються під прямим кутом</p>"
              },
              {
                "key": "В",
                "text": "Паралельно",
                "textHtml": "<p>Паралельно</p>"
              },
              {
                "key": "Г",
                "text": "Мимобіжно",
                "textHtml": "<p>Мимобіжно</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Перпендикулярність до всієї площини задає єдиний нормальний напрям. Дві різні прямі такого напряму є паралельними за теоремою 34.3. Джерело в підручнику: PDF с. 181, 182.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-33",
        "label": "§35. Перпендикуляр і похила",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:35.01",
            "sourceCardId": "35.01",
            "sourceReference": "ДЖЕРЕЛО 35.01; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>Якою додатковою умовою паралельна проекція на $\\alpha$ стає ортогональною?</p>",
            "options": [
              {
                "key": "А",
                "text": "Проектувальний напрям утворює з $\\alpha$ кут $30^\\circ$",
                "textHtml": "<p>Проектувальний напрям утворює з $\\alpha$ кут $30^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "Проектувальний напрям утворює з $\\alpha$ кут $60^\\circ$",
                "textHtml": "<p>Проектувальний напрям утворює з $\\alpha$ кут $60^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "Проектувальний напрям перпендикулярний до $\\alpha$",
                "textHtml": "<p>Проектувальний напрям перпендикулярний до $\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "Проектувальний напрям утворює з $\\alpha$ кут $45^\\circ$",
                "textHtml": "<p>Проектувальний напрям утворює з $\\alpha$ кут $45^\\circ$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Ортогональність означає проектування по нормалі до площини. Саме кут $90^\\circ$ між напрямом і площиною визначає цей окремий вид паралельного проектування. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:35.02",
            "sourceCardId": "35.02",
            "sourceReference": "ДЖЕРЕЛО 35.02; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>A розташована поза $\\alpha$. Пряма через A, перпендикулярна до $\\alpha$, перетинає $\\alpha$ в B. Як називають AB?</p>",
            "options": [
              {
                "key": "А",
                "text": "Проекція похилої на $\\alpha$",
                "textHtml": "<p>Проекція похилої на $\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "Похила, проведена з A до $\\alpha$",
                "textHtml": "<p>Похила, проведена з A до $\\alpha$</p>"
              },
              {
                "key": "В",
                "text": "Відрізок, паралельний $\\alpha$",
                "textHtml": "<p>Відрізок, паралельний $\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "Перпендикуляр, опущений із A на $\\alpha$",
                "textHtml": "<p>Перпендикуляр, опущений із A на $\\alpha$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Обидва кінці пов’язані з побудовою: A є зовнішньою точкою, B — точкою перетину нормалі з площиною. Відрізок між ними є саме опущеним перпендикуляром. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:35.03",
            "sourceCardId": "35.03",
            "sourceReference": "ДЖЕРЕЛО 35.03; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>Із $A \\notin \\alpha$ опущено перпендикуляр $AB; C \\in \\alpha$ і $C \\ne B$. Яке правильне співвідношення назв?</p>",
            "options": [
              {
                "key": "А",
                "text": "AB — похила; AC — її проекція",
                "textHtml": "<p>AB — похила; AC — її проекція</p>"
              },
              {
                "key": "Б",
                "text": "BC — похила; AC — її проекція",
                "textHtml": "<p>BC — похила; AC — її проекція</p>"
              },
              {
                "key": "В",
                "text": "AC — похила; BC — її проекція",
                "textHtml": "<p>AC — похила; BC — її проекція</p>"
              },
              {
                "key": "Г",
                "text": "AC — перпендикуляр; AB — його проекція",
                "textHtml": "<p>AC — перпендикуляр; AB — його проекція</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Кінець C відмінний від основи B, тому AC має похилий напрям. Після проектування зовнішнього кінця в B отримують відрізок BC, що цілком належить площині. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:35.04",
            "sourceCardId": "35.04",
            "sourceReference": "ДЖЕРЕЛО 35.04; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>AB — перпендикуляр, AC — похила з тієї самої точки A до $\\alpha$. Яке порівняння правильне?</p>",
            "options": [
              {
                "key": "А",
                "text": "$AC = AB$",
                "textHtml": "<p>$AC = AB$</p>"
              },
              {
                "key": "Б",
                "text": "$AC =\\frac{AB}{2}$",
                "textHtml": "<p>$AC =\\frac{AB}{2}$</p>"
              },
              {
                "key": "В",
                "text": "$AC > AB$",
                "textHtml": "<p>$AC &gt; AB$</p>"
              },
              {
                "key": "Г",
                "text": "$AC < AB$",
                "textHtml": "<p>$AC &lt; AB$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Похила є гіпотенузою прямокутного трикутника ABC, а перпендикуляр — катетом. Оскільки C не збігається з B, трикутник невироджений і гіпотенуза строго більша за катет. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:35.05.a",
            "sourceCardId": "35.05.a",
            "sourceReference": "ДЖЕРЕЛО 35.05.a; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>Яке правило правильно визначає відстань від A до $\\alpha$ в усіх випадках?</p>",
            "options": [
              {
                "key": "А",
                "text": "Довжина довільної похилої для $A \\notin \\alpha$; нуль для $A \\in \\alpha$",
                "textHtml": "<p>Довжина довільної похилої для $A \\notin \\alpha$; нуль для $A \\in \\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "Довжина будь-якого відрізка від A до $\\alpha$; одиниця для $A \\in \\alpha$",
                "textHtml": "<p>Довжина будь-якого відрізка від A до $\\alpha$; одиниця для $A \\in \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "Довжина проекції довільної похилої для $A \\notin \\alpha$; одиниця для $A \\in \\alpha$",
                "textHtml": "<p>Довжина проекції довільної похилої для $A \\notin \\alpha$; одиниця для $A \\in \\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "Довжина перпендикуляра для $A \\notin \\alpha$; нуль для $A \\in \\alpha$",
                "textHtml": "<p>Довжина перпендикуляра для $A \\notin \\alpha$; нуль для $A \\in \\alpha$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Перпендикуляр задає найменшу відстань до точок площини. Якщо дана точка вже належить площині, найменша відстань до неї самої дорівнює нулю. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:35.05.b",
            "sourceCardId": "35.05.b",
            "sourceReference": "ДЖЕРЕЛО 35.05.b; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>За умови $a \\parallel \\alpha$ як визначають відстань між ними?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вимірюють перпендикуляр від будь-якої точки a до $\\alpha$",
                "textHtml": "<p>Вимірюють перпендикуляр від будь-якої точки a до $\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "Вимірюють довільний відрізок уздовж a",
                "textHtml": "<p>Вимірюють довільний відрізок уздовж a</p>"
              },
              {
                "key": "В",
                "text": "Вимірюють довжину всієї проекції a на $\\alpha$",
                "textHtml": "<p>Вимірюють довжину всієї проекції a на $\\alpha$</p>"
              },
              {
                "key": "Г",
                "text": "Вимірюють довільний відрізок від точки a до точки $\\alpha$",
                "textHtml": "<p>Вимірюють довільний відрізок від точки a до точки $\\alpha$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Рівновіддаленість усіх точок паралельної прямої забезпечує незалежність результату від вибору точки. Її відстань до площини вимірюється по перпендикуляру. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:35.05.c",
            "sourceCardId": "35.05.c",
            "sourceReference": "ДЖЕРЕЛО 35.05.c; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>Як отримують відстань між різними паралельними $\\alpha$ та $\\beta$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Вимірюють перпендикуляр від довільної точки $\\alpha$ до $\\beta$",
                "textHtml": "<p>Вимірюють перпендикуляр від довільної точки $\\alpha$ до $\\beta$</p>"
              },
              {
                "key": "Б",
                "text": "Вимірюють довільну похилу між $\\alpha$ та $\\beta$",
                "textHtml": "<p>Вимірюють довільну похилу між $\\alpha$ та $\\beta$</p>"
              },
              {
                "key": "В",
                "text": "Вимірюють довільний відрізок у $\\beta$",
                "textHtml": "<p>Вимірюють довільний відрізок у $\\beta$</p>"
              },
              {
                "key": "Г",
                "text": "Вимірюють довільний відрізок у $\\alpha$",
                "textHtml": "<p>Вимірюють довільний відрізок у $\\alpha$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Паралельні площини мають сталу відстань по спільному нормальному напряму. Тому кожний такий перпендикуляр дає ту саму довжину незалежно від обраної початкової точки. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:35.06.a",
            "sourceCardId": "35.06.a",
            "sourceReference": "ДЖЕРЕЛО 35.06.a; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>AC — похила до $\\alpha$, BC — її ортогональна проекція. Відомо $a \\subset \\alpha$ і $a \\perp BC$. Що випливає?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a \\parallel BC$",
                "textHtml": "<p>$a \\parallel BC$</p>"
              },
              {
                "key": "Б",
                "text": "$a \\perp \\alpha$",
                "textHtml": "<p>$a \\perp \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$a \\parallel AC$",
                "textHtml": "<p>$a \\parallel AC$</p>"
              },
              {
                "key": "Г",
                "text": "$a \\perp AC$",
                "textHtml": "<p>$a \\perp AC$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Пряма a перпендикулярна до AB, бо AB є нормаллю до $\\alpha$, і до BC за умовою. Це два перетинні напрями площини ABC, тому a перпендикулярна до неї, зокрема до AC. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:35.06.b",
            "sourceCardId": "35.06.b",
            "sourceReference": "ДЖЕРЕЛО 35.06.b; PDF с. 185, 186, 187, 188.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_35_ТЕСТИ_9.md",
            "type": "single",
            "topic": "§35. Перпендикуляр і похила",
            "questionHtml": "<p>AC — похила до $\\alpha$, BC — її ортогональна проекція; $a \\subset \\alpha$ і $a \\perp AC$. Який висновок дає обернена теорема?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a \\parallel AC$",
                "textHtml": "<p>$a \\parallel AC$</p>"
              },
              {
                "key": "Б",
                "text": "$a \\perp \\alpha$",
                "textHtml": "<p>$a \\perp \\alpha$</p>"
              },
              {
                "key": "В",
                "text": "$a \\perp BC$",
                "textHtml": "<p>$a \\perp BC$</p>"
              },
              {
                "key": "Г",
                "text": "$a \\parallel BC$",
                "textHtml": "<p>$a \\parallel BC$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Похила й нормаль AB визначають площину ABC. Пряма a перпендикулярна до AB через належність $\\alpha$ і до AC за умовою, тому перпендикулярна до всієї ABC, зокрема до проекції BC. Джерело: PDF с. 185,186,187,188.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-34",
        "label": "§36. Кут між прямою та площиною",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_36_ТЕСТИ_3.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:36.01",
            "sourceCardId": "36.01",
            "sourceReference": "ДЖЕРЕЛО 36.01; PDF с. 194, 195.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_36_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§36. Кут між прямою та площиною",
            "questionHtml": "<p>Який кут із $\\alpha$ має пряма, що лежить у $\\alpha$, і пряма, що паралельна $\\alpha$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Відповідно $90^\\circ$ і $0^\\circ$",
                "textHtml": "<p>Відповідно $90^\\circ$ і $0^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "В обох випадках $0^\\circ$",
                "textHtml": "<p>В обох випадках $0^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "В обох випадках $90^\\circ$",
                "textHtml": "<p>В обох випадках $90^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "Відповідно $0^\\circ$ і $90^\\circ$",
                "textHtml": "<p>Відповідно $0^\\circ$ і $90^\\circ$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Обидва випадки мають напрям уздовж площини без нахилу до неї. Підручник визначає їхню кутову величину як нуль, незалежно від наявності спільних точок. Джерело: PDF с. 194,195.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:36.02",
            "sourceCardId": "36.02",
            "sourceReference": "ДЖЕРЕЛО 36.02; PDF с. 194, 195.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_36_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§36. Кут між прямою та площиною",
            "questionHtml": "<p>Який кут між нормаллю до площини та цією площиною?</p>",
            "options": [
              {
                "key": "А",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Нормаль перпендикулярна до площини. Для цього граничного випадку означення прямо встановлює величину прямого кута. Джерело: PDF с. 194,195.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:36.03",
            "sourceCardId": "36.03",
            "sourceReference": "ДЖЕРЕЛО 36.03; PDF с. 194, 195.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_36_ТЕСТИ_3.md",
            "type": "single",
            "topic": "§36. Кут між прямою та площиною",
            "questionHtml": "<p>Пряма a перетинає $\\alpha$ під ненульовим непрямим кутом. З якою прямою порівнюють її напрям, щоб визначити цей кут?</p>",
            "options": [
              {
                "key": "А",
                "text": "З нормаллю до $\\alpha$",
                "textHtml": "<p>З нормаллю до $\\alpha$</p>"
              },
              {
                "key": "Б",
                "text": "З ортогональною проекцією a на $\\alpha$",
                "textHtml": "<p>З ортогональною проекцією a на $\\alpha$</p>"
              },
              {
                "key": "В",
                "text": "З довільною прямою, паралельною a",
                "textHtml": "<p>З довільною прямою, паралельною a</p>"
              },
              {
                "key": "Г",
                "text": "З довільною прямою $\\alpha$ без обмежень",
                "textHtml": "<p>З довільною прямою $\\alpha$ без обмежень</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Проекція виділяє в площині напрям самої похилої. Кут між похилою та цим напрямом і є її нахилом до площини за означенням. Джерело: PDF с. 194,195.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-35",
        "label": "§37. Двогранний кут. Кут між площинами",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:37.01",
            "sourceCardId": "37.01",
            "sourceReference": "ДЖЕРЕЛО 37.01; PDF с. 199.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Яка побудова дає лінійний кут двогранного кута?</p>",
            "options": [
              {
                "key": "А",
                "text": "Два промені з точки ребра, обидва вздовж ребра",
                "textHtml": "<p>Два промені з точки ребра, обидва вздовж ребра</p>"
              },
              {
                "key": "Б",
                "text": "Два промені з однієї точки ребра в різних гранях, обидва перпендикулярні до ребра",
                "textHtml": "<p>Два промені з однієї точки ребра в різних гранях, обидва перпендикулярні до ребра</p>"
              },
              {
                "key": "В",
                "text": "Два довільні промені в одній грані зі спільним початком",
                "textHtml": "<p>Два довільні промені в одній грані зі спільним початком</p>"
              },
              {
                "key": "Г",
                "text": "Два довільні промені з різних точок ребра в різних гранях",
                "textHtml": "<p>Два довільні промені з різних точок ребра в різних гранях</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Спільна вершина на ребрі та два перпендикулярні до нього напрями забезпечують нормальний переріз двогранного кута. Саме такий переріз визначає його лінійний кут. Джерело в підручнику: PDF с. 199.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:37.02",
            "sourceCardId": "37.02",
            "sourceReference": "ДЖЕРЕЛО 37.02; PDF с. 199.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Лінійний кут двогранного кута дорівнює $120^\\circ$. Які величина й вид цього двогранного кута?</p>",
            "options": [
              {
                "key": "А",
                "text": "$180^\\circ$, розгорнутий",
                "textHtml": "<p>$180^\\circ$, розгорнутий</p>"
              },
              {
                "key": "Б",
                "text": "$120^\\circ$, тупий",
                "textHtml": "<p>$120^\\circ$, тупий</p>"
              },
              {
                "key": "В",
                "text": "$90^\\circ$, прямий",
                "textHtml": "<p>$90^\\circ$, прямий</p>"
              },
              {
                "key": "Г",
                "text": "$60^\\circ$, гострий",
                "textHtml": "<p>$60^\\circ$, гострий</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Величину двогранного кута безпосередньо задає його лінійний кут. Тому $120^\\circ$ зберігається у відповіді, а величина між $90^\\circ$ і $180^\\circ$ визначає тупий кут. Джерело: PDF с. 199.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:37.03",
            "sourceCardId": "37.03",
            "sourceReference": "ДЖЕРЕЛО 37.03; PDF с. 200.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Дві площини утворюють суміжні двогранні кути $70^\\circ$ і $110^\\circ$. Який кут між площинами?</p>",
            "options": [
              {
                "key": "А",
                "text": "$70^\\circ$",
                "textHtml": "<p>$70^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$40^\\circ$",
                "textHtml": "<p>$40^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$110^\\circ$",
                "textHtml": "<p>$110^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Означення вимагає обрати величину, не більшу за $90^\\circ$. Тому кут між площинами дорівнює $70^\\circ$, хоча серед утворених ними двогранних кутів є і тупі. Джерело: PDF с. 200.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:37.04",
            "sourceCardId": "37.04",
            "sourceReference": "ДЖЕРЕЛО 37.04; PDF с. 200.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Який кут мають дві різні паралельні площини незалежно від відстані між ними?</p>",
            "options": [
              {
                "key": "А",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Паралельні площини мають однакову орієнтацію. Означення встановлює для них нульовий кут, а відстань описує іншу характеристику взаємного розташування. Джерело: PDF с. 200.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:37.05",
            "sourceCardId": "37.05",
            "sourceReference": "ДЖЕРЕЛО 37.05; PDF с. 201.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>$S$ — площа опуклого многокутника; $\\alpha$ — кут між його площиною та площиною ортогональної проекції, $0^\\circ\\le\\alpha<90^\\circ$. Яка формула задає площу образу?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(S_{\\text{пр}}=S\\cdot\\sin\\alpha\\)",
                "textHtml": "<p>\\(S_{\\text{пр}}=S\\cdot\\sin\\alpha\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(S_{\\text{пр}}=S\\cdot\\cos\\alpha\\)",
                "textHtml": "<p>\\(S_{\\text{пр}}=S\\cdot\\cos\\alpha\\)</p>"
              },
              {
                "key": "В",
                "text": "\\(S_{\\text{пр}}=\\frac{S}{\\cos\\alpha}\\)",
                "textHtml": "<p>\\(S_{\\text{пр}}=\\frac{S}{\\cos\\alpha}\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(S_{\\text{пр}}=S\\cdot(1+\\cos\\alpha)\\)",
                "textHtml": "<p>\\(S_{\\text{пр}}=S\\cdot(1+\\cos\\alpha)\\)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Ортогональне проектування зберігає масштаб уздовж напряму перетину площин і стискає перпендикулярний до нього напрям у $\\cos \\alpha$ разів. Тому площа множиться на $\\cos \\alpha$. Задані умови відповідають формулюванню теореми 37.1. Джерело: PDF с. 201.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:37.06",
            "sourceCardId": "37.06",
            "sourceReference": "ДЖЕРЕЛО 37.06; PDF с. 201.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Яка кутова умова означає $\\alpha \\perp \\beta$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кут між $\\alpha$ і $\\beta$ дорівнює $60^\\circ$",
                "textHtml": "<p>Кут між $\\alpha$ і $\\beta$ дорівнює $60^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "Кут між $\\alpha$ і $\\beta$ дорівнює $0^\\circ$",
                "textHtml": "<p>Кут між $\\alpha$ і $\\beta$ дорівнює $0^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "Кут між $\\alpha$ і $\\beta$ дорівнює $90^\\circ$",
                "textHtml": "<p>Кут між $\\alpha$ і $\\beta$ дорівнює $90^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "Кут між $\\alpha$ і $\\beta$ дорівнює $45^\\circ$",
                "textHtml": "<p>Кут між $\\alpha$ і $\\beta$ дорівнює $45^\\circ$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Перпендикулярність площин визначено через прямий кут між ними. У нормальному перерізі їхні сліди перетинаються під $90^\\circ$, і всі чотири двогранні кути є прямими. Джерело: PDF с. 201.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:37.07",
            "sourceCardId": "37.07",
            "sourceReference": "ДЖЕРЕЛО 37.07; PDF с. 202.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_37_ТЕСТИ_7.md",
            "type": "single",
            "topic": "§37. Двогранний кут. Кут між площинами",
            "questionHtml": "<p>Яка умова достатня для $\\alpha \\perp \\beta$ за ознакою з теми 14?</p>",
            "options": [
              {
                "key": "А",
                "text": "У $\\alpha$ лежить пряма, паралельна $\\beta$",
                "textHtml": "<p>У $\\alpha$ лежить пряма, паралельна $\\beta$</p>"
              },
              {
                "key": "Б",
                "text": "У $\\alpha$ лежить пряма, яка перетинає $\\beta$ під кутом $30^\\circ$",
                "textHtml": "<p>У $\\alpha$ лежить пряма, яка перетинає $\\beta$ під кутом $30^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "Пряма перетину $\\alpha$ і $\\beta$ має довільний напрям",
                "textHtml": "<p>Пряма перетину $\\alpha$ і $\\beta$ має довільний напрям</p>"
              },
              {
                "key": "Г",
                "text": "У $\\alpha$ лежить пряма, перпендикулярна до $\\beta$",
                "textHtml": "<p>У $\\alpha$ лежить пряма, перпендикулярна до $\\beta$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Нормаль до $\\beta$, що належить $\\alpha$, разом із відповідним напрямом у $\\beta$ утворює прямий лінійний кут. Тому кут між $\\alpha$ і $\\beta$ також дорівнює $90^\\circ$. Джерело: PDF с. 202.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-36",
        "label": "§38. Декартові координати точки в просторі",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:38.01",
            "sourceCardId": "38.01",
            "sourceReference": "ДЖЕРЕЛО 38.01; PDF с. 210, 211, 212.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§38. Декартові координати точки в просторі",
            "questionHtml": "<p>Яка конфігурація утворює прямокутну систему координат у просторі?</p>",
            "options": [
              {
                "key": "А",
                "text": "Дві перпендикулярні координатні прямі зі спільним початком",
                "textHtml": "<p>Дві перпендикулярні координатні прямі зі спільним початком</p>"
              },
              {
                "key": "Б",
                "text": "Три координатні прямі, попарно перпендикулярні, зі спільним початком",
                "textHtml": "<p>Три координатні прямі, попарно перпендикулярні, зі спільним початком</p>"
              },
              {
                "key": "В",
                "text": "Три паралельні координатні прямі з окремими початками",
                "textHtml": "<p>Три паралельні координатні прямі з окремими початками</p>"
              },
              {
                "key": "Г",
                "text": "Три прямі зі спільним початком і кутами $60^\\circ$ між кожною парою",
                "textHtml": "<p>Три прямі зі спільним початком і кутами $60^\\circ$ між кожною парою</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "У просторі потрібні три осі. Спільний початок задає точку відліку, а попарна перпендикулярність забезпечує прямокутний характер системи. Джерело: PDF с. 210,211,212.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:38.02",
            "sourceCardId": "38.02",
            "sourceReference": "ДЖЕРЕЛО 38.02; PDF с. 210, 211, 212.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§38. Декартові координати точки в просторі",
            "questionHtml": "<p>Який спосіб визначення координат просторової точки M правильний?</p>",
            "options": [
              {
                "key": "А",
                "text": "Провести через M площини, перпендикулярні до відповідних осей, і взяти координати їхніх перетинів з осями",
                "textHtml": "<p>Провести через M площини, перпендикулярні до відповідних осей, і взяти координати їхніх перетинів з осями</p>"
              },
              {
                "key": "Б",
                "text": "Переставити координати перетинів з осями в довільному порядку",
                "textHtml": "<p>Переставити координати перетинів з осями в довільному порядку</p>"
              },
              {
                "key": "В",
                "text": "Провести через M площини під довільними кутами до осей і взяти будь-які перетини",
                "textHtml": "<p>Провести через M площини під довільними кутами до осей і взяти будь-які перетини</p>"
              },
              {
                "key": "Г",
                "text": "Взяти тільки три невід’ємні відстані від M до початку координат",
                "textHtml": "<p>Взяти тільки три невід’ємні відстані від M до початку координат</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Нормальні до осей площини відокремлюють по одній координаті. Числа на відповідних осях зберігають свої знаки, а порядок x, y, z задає однозначний запис точки. Джерело в підручнику: PDF с. 210, 211, 212.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:38.03",
            "sourceCardId": "38.03",
            "sourceReference": "ДЖЕРЕЛО 38.03; PDF с. 210, 211, 212.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§38. Декартові координати точки в просторі",
            "questionHtml": "<p>Яка формула дає відстань між точками $A(x_1;y_1;z_1)$ і $B(x_2;y_2;z_2)$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
                "textHtml": "<p>$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt{(x_2+x_1)^2+(y_2+y_1)^2+(z_2+z_1)^2}$",
                "textHtml": "<p>$\\sqrt{(x_2+x_1)^2+(y_2+y_1)^2+(z_2+z_1)^2}$</p>"
              },
              {
                "key": "В",
                "text": "$(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2$",
                "textHtml": "<p>$(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2-(z_2-z_1)^2}$",
                "textHtml": "<p>$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2-(z_2-z_1)^2}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Координатні різниці є взаємно перпендикулярними компонентами переміщення. Теорема Піфагора для трьох осей дає саме суму трьох квадратів, після чого добувають невід’ємний корінь. Джерело: PDF с. 210,211,212.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:38.04",
            "sourceCardId": "38.04",
            "sourceReference": "ДЖЕРЕЛО 38.04; PDF с. 210, 211, 212.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§38. Декартові координати точки в просторі",
            "questionHtml": "<p>Як обчислити координати точки, що є серединою відрізка, за координатами його кінців?</p>",
            "options": [
              {
                "key": "А",
                "text": "Беруть півсуму кожної пари відповідних координат",
                "textHtml": "<p>Беруть півсуму кожної пари відповідних координат</p>"
              },
              {
                "key": "Б",
                "text": "Беруть суму кожної пари відповідних координат без ділення",
                "textHtml": "<p>Беруть суму кожної пари відповідних координат без ділення</p>"
              },
              {
                "key": "В",
                "text": "Беруть піврізницю кожної пари відповідних координат",
                "textHtml": "<p>Беруть піврізницю кожної пари відповідних координат</p>"
              },
              {
                "key": "Г",
                "text": "Беруть добуток кожної пари відповідних координат",
                "textHtml": "<p>Беруть добуток кожної пари відповідних координат</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Координата середини — середнє арифметичне координат відповідних кінців. Наприклад, $x_M=x_1+\\frac{x_2-x_1}{2}=\\frac{x_1+x_2}{2}$; аналогічно обчислюють координати $y_M$ та $z_M$. Джерело: PDF с. 210,211,212.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:38.05",
            "sourceCardId": "38.05",
            "sourceReference": "ДЖЕРЕЛО 38.05; PDF с. 212.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_38_ТЕСТИ_5.md",
            "type": "single",
            "topic": "§38. Декартові координати точки в просторі",
            "questionHtml": "<p>Які координати має точка, симетрична $A(x;y;z)$ відносно початку координат?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(x;-y;z)$",
                "textHtml": "<p>$(x;-y;z)$</p>"
              },
              {
                "key": "Б",
                "text": "$(-x;y;z)$",
                "textHtml": "<p>$(-x;y;z)$</p>"
              },
              {
                "key": "В",
                "text": "$(x;y;-z)$",
                "textHtml": "<p>$(x;y;-z)$</p>"
              },
              {
                "key": "Г",
                "text": "$(-x;-y;-z)$",
                "textHtml": "<p>$(-x;-y;-z)$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Для симетрії відносно початку координат усі три координати змінюють знак. Середина відрізка між $A(x;y;z)$ і $B(-x;-y;-z)$ має координати $(0;0;0)$. Джерело: PDF с. 212.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-37",
        "label": "§39. Вектори в просторі",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:39.01",
            "sourceCardId": "39.01",
            "sourceReference": "ДЖЕРЕЛО 39.01; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Який запис позначає вектор, напрямлений від A до B?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\left|\\vec{BA}\\right|$",
                "textHtml": "<p>$\\left|\\vec{BA}\\right|$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{AB}$",
                "textHtml": "<p>$\\vec{AB}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{BA}$",
                "textHtml": "<p>$\\vec{BA}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\left|\\vec{AB}\\right|$",
                "textHtml": "<p>$\\left|\\vec{AB}\\right|$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Першою записують букву початку, другою — кінця, а стрілка позначає напрямлений об’єкт. Тому $\\vec{AB}$ відповідає переходу від A до B. Джерело: PDF с. 215,216,217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:39.02",
            "sourceCardId": "39.02",
            "sourceReference": "ДЖЕРЕЛО 39.02; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>За якої умови напрямлений відрізок є нуль-вектором?</p>",
            "options": [
              {
                "key": "А",
                "text": "Його початок і кінець — одна точка",
                "textHtml": "<p>Його початок і кінець — одна точка</p>"
              },
              {
                "key": "Б",
                "text": "Його кінці — різні точки однієї площини",
                "textHtml": "<p>Його кінці — різні точки однієї площини</p>"
              },
              {
                "key": "В",
                "text": "Його початок — початок координат, а кінець відмінний від нього",
                "textHtml": "<p>Його початок — початок координат, а кінець відмінний від нього</p>"
              },
              {
                "key": "Г",
                "text": "Його кінці — різні точки на одній осі",
                "textHtml": "<p>Його кінці — різні точки на одній осі</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Збіг кінців означає відсутність переміщення та нульову довжину. Саме це визначає нульовий вектор незалежно від розташування спільної точки. Джерело в підручнику: PDF с. 215, 216, 217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:39.03",
            "sourceCardId": "39.03",
            "sourceReference": "ДЖЕРЕЛО 39.03; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Яка величина є модулем $\\vec{AB}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Координата лише точки B",
                "textHtml": "<p>Координата лише точки B</p>"
              },
              {
                "key": "Б",
                "text": "Довжина AB",
                "textHtml": "<p>Довжина AB</p>"
              },
              {
                "key": "В",
                "text": "Напрям від A до B",
                "textHtml": "<p>Напрям від A до B</p>"
              },
              {
                "key": "Г",
                "text": "Координата лише точки A",
                "textHtml": "<p>Координата лише точки A</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Модуль виділяє числову довжину напрямленого відрізка. Він не залежить від вибору початку відліку та для нульового вектора дорівнює нулю. Джерело: PDF с. 215,216,217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:39.04",
            "sourceCardId": "39.04",
            "sourceReference": "ДЖЕРЕЛО 39.04; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Яке правило колінеарності є повним?</p>",
            "options": [
              {
                "key": "А",
                "text": "Для ненульових — тільки одна пряма; нульовий не колінеарний жодному",
                "textHtml": "<p>Для ненульових — тільки одна пряма; нульовий не колінеарний жодному</p>"
              },
              {
                "key": "Б",
                "text": "Для ненульових — однакові довжини; нульовий тільки іншому нульовому",
                "textHtml": "<p>Для ненульових — однакові довжини; нульовий тільки іншому нульовому</p>"
              },
              {
                "key": "В",
                "text": "Для ненульових — довільні перетинні прямі; нульовий тільки самому собі",
                "textHtml": "<p>Для ненульових — довільні перетинні прямі; нульовий тільки самому собі</p>"
              },
              {
                "key": "Г",
                "text": "Для ненульових — одна чи паралельні прямі; нульовий колінеарний будь-якому",
                "textHtml": "<p>Для ненульових — одна чи паралельні прямі; нульовий колінеарний будь-якому</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Колінеарність характеризує напрям носіїв, а не довжину. Випадок нульового вектора підручник включає окремою домовленістю, що поширює правило на всі пари. Джерело в підручнику: PDF с. 215, 216, 217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:39.05",
            "sourceCardId": "39.05",
            "sourceReference": "ДЖЕРЕЛО 39.05; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Які дві умови разом визначають рівність ненульових векторів?</p>",
            "options": [
              {
                "key": "А",
                "text": "Рівні довжини та однаковий напрям",
                "textHtml": "<p>Рівні довжини та однаковий напрям</p>"
              },
              {
                "key": "Б",
                "text": "Однаковий напрям та довільні довжини",
                "textHtml": "<p>Однаковий напрям та довільні довжини</p>"
              },
              {
                "key": "В",
                "text": "Рівні довжини та протилежний напрям",
                "textHtml": "<p>Рівні довжини та протилежний напрям</p>"
              },
              {
                "key": "Г",
                "text": "Спільний початок та довільні кінці",
                "textHtml": "<p>Спільний початок та довільні кінці</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Рівний вектор має відтворювати і величину, і напрям переміщення. Розташування початку можна змінювати, але обидві названі характеристики залишаються однаковими. Джерело в підручнику: PDF с. 215, 216, 217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:39.06",
            "sourceCardId": "39.06",
            "sourceReference": "ДЖЕРЕЛО 39.06; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Яка координатна умова рівносильна рівності двох просторових векторів?</p>",
            "options": [
              {
                "key": "А",
                "text": "Збіг усіх трьох відповідних координат",
                "textHtml": "<p>Збіг усіх трьох відповідних координат</p>"
              },
              {
                "key": "Б",
                "text": "Збіг тільки суми трьох координат",
                "textHtml": "<p>Збіг тільки суми трьох координат</p>"
              },
              {
                "key": "В",
                "text": "Збіг тільки модулів векторів",
                "textHtml": "<p>Збіг тільки модулів векторів</p>"
              },
              {
                "key": "Г",
                "text": "Збіг тільки першої координати",
                "textHtml": "<p>Збіг тільки першої координати</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Відкладені від O вектори з однаковою трійкою мають один кінець, а отже, однакові напрям і довжину. Це дає обидва напрями твердження про рівність. Джерело в підручнику: PDF с. 215, 216, 217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:39.07",
            "sourceCardId": "39.07",
            "sourceReference": "ДЖЕРЕЛО 39.07; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>За яким правилом обчислюють координати вектора від A до B?</p>",
            "options": [
              {
                "key": "А",
                "text": "Від координат A віднімають відповідні координати B",
                "textHtml": "<p>Від координат A віднімають відповідні координати B</p>"
              },
              {
                "key": "Б",
                "text": "Беруть півсуму відповідних координат A і B",
                "textHtml": "<p>Беруть півсуму відповідних координат A і B</p>"
              },
              {
                "key": "В",
                "text": "Додають відповідні координати A і B",
                "textHtml": "<p>Додають відповідні координати A і B</p>"
              },
              {
                "key": "Г",
                "text": "Від координат B віднімають відповідні координати A",
                "textHtml": "<p>Від координат B віднімають відповідні координати A</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Компонента напрямленого переміщення є зміною координати від старту до фінішу. Тому в кожній позиції використовується кінець мінус початок, що зберігає потрібний напрям $\\vec{AB}$. Джерело: PDF с. 215,216,217.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:39.08",
            "sourceCardId": "39.08",
            "sourceReference": "ДЖЕРЕЛО 39.08; PDF с. 215, 216, 217.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_39_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§39. Вектори в просторі",
            "questionHtml": "<p>Який вираз визначає модуль вектора $\\vec{a}=(a_1;a_2;a_3)$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a_1^2+a_2^2+a_3^2$",
                "textHtml": "<p>$a_1^2+a_2^2+a_3^2$</p>"
              },
              {
                "key": "Б",
                "text": "$\\sqrt{a_1^2+a_2^2+a_3^2}$",
                "textHtml": "<p>$\\sqrt{a_1^2+a_2^2+a_3^2}$</p>"
              },
              {
                "key": "В",
                "text": "$a_1+a_2+a_3$",
                "textHtml": "<p>$a_1+a_2+a_3$</p>"
              },
              {
                "key": "Г",
                "text": "$\\sqrt{a_1^2+a_2^2-a_3^2}$",
                "textHtml": "<p>$\\sqrt{a_1^2+a_2^2-a_3^2}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Вектор можна відкласти від O, після чого його модуль є відстанню до кінця. Формула просторової відстані від (0; 0; 0) дає корінь із суми квадратів компонентів. Джерело: PDF с. 215,216,217.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-38",
        "label": "§40. Додавання і віднімання векторів",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:40.01.a",
            "sourceCardId": "40.01.a",
            "sourceReference": "ДЖЕРЕЛО 40.01.a; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Як побудувати суму за послідовним відкладанням двох векторів?</p>",
            "options": [
              {
                "key": "А",
                "text": "Відкласти обидва від спільного початку; з’єднати їхні кінці",
                "textHtml": "<p>Відкласти обидва від спільного початку; з’єднати їхні кінці</p>"
              },
              {
                "key": "Б",
                "text": "Відкласти другий від кінця першого; провести вектор від фінішу другого до старту першого",
                "textHtml": "<p>Відкласти другий від кінця першого; провести вектор від фінішу другого до старту першого</p>"
              },
              {
                "key": "В",
                "text": "Відкласти другий від кінця першого; провести вектор від старту першого до фінішу другого",
                "textHtml": "<p>Відкласти другий від кінця першого; провести вектор від старту першого до фінішу другого</p>"
              },
              {
                "key": "Г",
                "text": "Відкласти другий від кінця першого; залишити тільки перший",
                "textHtml": "<p>Відкласти другий від кінця першого; залишити тільки перший</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Два послідовні переміщення створюють одне результуюче переміщення від A до C. Напрям $\\vec{AC}$ відтворює весь шлях без проміжної точки B. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:40.01.b",
            "sourceCardId": "40.01.b",
            "sourceReference": "ДЖЕРЕЛО 40.01.b; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Який вектор дорівнює $\\vec{PQ} + \\vec{QR}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{QP}$",
                "textHtml": "<p>$\\vec{QP}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{RQ}$",
                "textHtml": "<p>$\\vec{RQ}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{PR}$",
                "textHtml": "<p>$\\vec{PR}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{RP}$",
                "textHtml": "<p>$\\vec{RP}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Проміжна Q сполучає два послідовні кроки. Їхня сума є переміщенням від початкової P до кінцевої R за правилом трикутника. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:40.05",
            "sourceCardId": "40.05",
            "sourceReference": "ДЖЕРЕЛО 40.05; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Яка трійка є координатами суми $\\vec{a}(a_{1}; a_{2}; a_{3})$ і $\\vec{b}(b_{1}; b_{2}; b_{3})$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$(a_{1} + b_{2}; a_{2} + b_{3}; a_{3} + b_{1})$",
                "textHtml": "<p>$(a_{1} + b_{2}; a_{2} + b_{3}; a_{3} + b_{1})$</p>"
              },
              {
                "key": "Б",
                "text": "\\((a_{1}-b_{1};a_{2}-b_{2};a_{3}-b_{3})\\)",
                "textHtml": "<p>\\((a_{1}-b_{1};a_{2}-b_{2};a_{3}-b_{3})\\)</p>"
              },
              {
                "key": "В",
                "text": "$(a_1b_1;a_2b_2;a_3b_3)$",
                "textHtml": "<p>$(a_1b_1;a_2b_2;a_3b_3)$</p>"
              },
              {
                "key": "Г",
                "text": "$(a_{1} + b_{1}; a_{2} + b_{2}; a_{3} + b_{3})$",
                "textHtml": "<p>$(a_{1} + b_{1}; a_{2} + b_{2}; a_{3} + b_{3})$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Послідовні переміщення додаються окремо вздовж кожної осі. Тому компоненти суми утворюються з відповідних, а не змішаних координат. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:40.02",
            "sourceCardId": "40.02",
            "sourceReference": "ДЖЕРЕЛО 40.02; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Неколінеарні $\\vec{AB}$ та $\\vec{AD}$ є суміжними сторонами паралелограма ABCD. Який вектор є їхньою сумою?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{AC}$",
                "textHtml": "<p>$\\vec{AC}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{DB}$",
                "textHtml": "<p>$\\vec{DB}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{CA}$",
                "textHtml": "<p>$\\vec{CA}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{BD}$",
                "textHtml": "<p>$\\vec{BD}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Протилежна сторона $\\vec{BC}$ дорівнює $\\vec{AD}$. Тому $\\vec{AB} + \\vec{AD} = \\vec{AB} + \\vec{BC} = \\vec{AC}$, і потрібна діагональ виходить зі спільного початку. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:40.03",
            "sourceCardId": "40.03",
            "sourceReference": "ДЖЕРЕЛО 40.03; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Три некомпланарні вектори зі спільного O задають ребра паралелепіпеда. Як знайти їхню суму?</p>",
            "options": [
              {
                "key": "А",
                "text": "Провести вектор від O до протилежної вершини",
                "textHtml": "<p>Провести вектор від O до протилежної вершини</p>"
              },
              {
                "key": "Б",
                "text": "Взяти діагональ тільки однієї грані з O",
                "textHtml": "<p>Взяти діагональ тільки однієї грані з O</p>"
              },
              {
                "key": "В",
                "text": "З’єднати кінці лише двох із трьох ребер",
                "textHtml": "<p>З’єднати кінці лише двох із трьох ребер</p>"
              },
              {
                "key": "Г",
                "text": "Провести вектор від протилежної вершини до O",
                "textHtml": "<p>Провести вектор від протилежної вершини до O</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Перші два доданки утворюють діагональ грані, а третій переносить її кінець у протилежну вершину просторової фігури. Результат є напрямленою просторовою діагоналлю від O. Джерело в підручнику: PDF с. 219, 220, 221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:40.04.a",
            "sourceCardId": "40.04.a",
            "sourceReference": "ДЖЕРЕЛО 40.04.a; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Яка рівність визначає $\\vec{c}$ як різницю $\\vec{a}$ - $\\vec{b}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{c} + \\vec{b} = \\vec{a}$",
                "textHtml": "<p>$\\vec{c} + \\vec{b} = \\vec{a}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{c} + \\vec{a} = \\vec{b}$",
                "textHtml": "<p>$\\vec{c} + \\vec{a} = \\vec{b}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{c} + \\vec{b} =$ -$\\vec{a}$",
                "textHtml": "<p>$\\vec{c} + \\vec{b} =$ -$\\vec{a}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{c} = \\vec{a} + \\vec{b}$",
                "textHtml": "<p>$\\vec{c} = \\vec{a} + \\vec{b}$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Різниця відновлює зменшуваний, коли до неї додають від’ємник. Тому перевірка $\\vec{c} + \\vec{b} = \\vec{a}$ є безпосереднім означенням цієї операції. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:40.04.b",
            "sourceCardId": "40.04.b",
            "sourceReference": "ДЖЕРЕЛО 40.04.b; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Який вектор дорівнює $\\vec{OM}$ - $\\vec{ON}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{MN}$",
                "textHtml": "<p>$\\vec{MN}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{NO}$",
                "textHtml": "<p>$\\vec{NO}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{NM}$",
                "textHtml": "<p>$\\vec{NM}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{MO}$",
                "textHtml": "<p>$\\vec{MO}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Щоб після переміщення $\\vec{ON}$ отримати $\\vec{OM}$, потрібно перейти від N до M. Отже, потрібна різниця має напрям від кінця другого вектора до кінця першого. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:40.06",
            "sourceCardId": "40.06",
            "sourceReference": "ДЖЕРЕЛО 40.06; PDF с. 219, 220, 221.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_40_ТЕСТИ_8.md",
            "type": "single",
            "topic": "§40. Додавання і віднімання векторів",
            "questionHtml": "<p>Як обчислюють компоненти $\\vec{a}$ - $\\vec{b}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Від компонентів $\\vec{b}$ віднімають відповідні компоненти $\\vec{a}$",
                "textHtml": "<p>Від компонентів $\\vec{b}$ віднімають відповідні компоненти $\\vec{a}$</p>"
              },
              {
                "key": "Б",
                "text": "Від компонентів $\\vec{a}$ віднімають відповідні компоненти $\\vec{b}$",
                "textHtml": "<p>Від компонентів $\\vec{a}$ віднімають відповідні компоненти $\\vec{b}$</p>"
              },
              {
                "key": "В",
                "text": "Перемножують відповідні компоненти обох",
                "textHtml": "<p>Перемножують відповідні компоненти обох</p>"
              },
              {
                "key": "Г",
                "text": "Додають відповідні компоненти обох",
                "textHtml": "<p>Додають відповідні компоненти обох</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Вектор різниці при додаванні до $\\vec{b}$ має давати $\\vec{a}$. Покомпонентне віднімання забезпечує цю рівність для кожної осі. Джерело: PDF с. 219,220,221.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-39",
        "label": "§41. Множення вектора на число",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:41.03",
            "sourceCardId": "41.03",
            "sourceReference": "ДЖЕРЕЛО 41.03; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Нехай $\\vec{a} \\ne \\vec{0}, k &lt; 0$ та $\\vec{b} = k \\vec{a}$. Які напрям і модуль $\\vec{b}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Протилежний напрям; $\\left|\\vec{b}\\right| = k \\left|\\vec{a}\\right|$",
                "textHtml": "<p>Протилежний напрям; $\\left|\\vec{b}\\right| = k \\left|\\vec{a}\\right|$</p>"
              },
              {
                "key": "Б",
                "text": "Протилежний напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$",
                "textHtml": "<p>Протилежний напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$</p>"
              },
              {
                "key": "В",
                "text": "Однаковий напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$",
                "textHtml": "<p>Однаковий напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$</p>"
              },
              {
                "key": "Г",
                "text": "Перпендикулярний напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$",
                "textHtml": "<p>Перпендикулярний напрям; $\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Від’ємний коефіцієнт змінює напрям на зворотний. Масштаб довжини визначається абсолютним значенням коефіцієнта, тому модуль залишається додатним для заданого ненульового випадку. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:41.04",
            "sourceCardId": "41.04",
            "sourceReference": "ДЖЕРЕЛО 41.04; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>$\\vec{a} \\ne \\vec{0}$ і $\\vec{b}$ колінеарний $\\vec{a}$. Який запис завжди можливий?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{b} =$ -$\\vec{a}$ тільки з $k =$ -1",
                "textHtml": "<p>$\\vec{b} =$ -$\\vec{a}$ тільки з $k =$ -1</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{b} = \\vec{a}$ тільки з $k = 1$",
                "textHtml": "<p>$\\vec{b} = \\vec{a}$ тільки з $k = 1$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{b} \\perp \\vec{a}$ для будь-якої ненульової пари",
                "textHtml": "<p>$\\vec{b} \\perp \\vec{a}$ для будь-якої ненульової пари</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{b} = k \\vec{a}$ для деякого числа k",
                "textHtml": "<p>$\\vec{b} = k \\vec{a}$ для деякого числа k</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Теорема §41 стверджує, що за колінеарності $\\vec a$ і ненульового $\\vec a$ існує число $k$ таке, що $\\vec b=k\\vec a$. Якщо $\\vec b=\\vec0$, достатньо взяти $k=0$. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:41.05",
            "sourceCardId": "41.05",
            "sourceReference": "ДЖЕРЕЛО 41.05; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Як множення $\\vec{a}(a_{1}; a_{2}; a_{3})$ на k змінює його координати?</p>",
            "options": [
              {
                "key": "А",
                "text": "Кожна координата збільшується на k",
                "textHtml": "<p>Кожна координата збільшується на k</p>"
              },
              {
                "key": "Б",
                "text": "Кожна координата множиться на k",
                "textHtml": "<p>Кожна координата множиться на k</p>"
              },
              {
                "key": "В",
                "text": "Кожна координата множиться на $k^{2}$",
                "textHtml": "<p>Кожна координата множиться на $k^{2}$</p>"
              },
              {
                "key": "Г",
                "text": "Лише перша координата множиться на k",
                "textHtml": "<p>Лише перша координата множиться на k</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Масштабування застосовується однаково до всіх компонентів переміщення. Тому трійка добутку є (k $a_{1}$; k $a_{2}$; k $a_{3}$), зі збереженням порядку координат. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:41.06.a",
            "sourceCardId": "41.06.a",
            "sourceReference": "ДЖЕРЕЛО 41.06.a; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Чому дорівнює \\(k(m\\vec{a})\\) за сполучною властивістю?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\((k+m)\\vec{a}\\)",
                "textHtml": "<p>\\((k+m)\\vec{a}\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(k\\vec{a}+m\\vec{a}\\)",
                "textHtml": "<p>\\(k\\vec{a}+m\\vec{a}\\)</p>"
              },
              {
                "key": "В",
                "text": "\\((km)\\vec{a}\\)",
                "textHtml": "<p>\\((km)\\vec{a}\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\((k-m)\\vec{a}\\)",
                "textHtml": "<p>\\((k-m)\\vec{a}\\)</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Кожна компонента спочатку множиться на m, потім на k. Добуток цих двох чисел задає той самий кінцевий масштаб. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:41.06.b",
            "sourceCardId": "41.06.b",
            "sourceReference": "ДЖЕРЕЛО 41.06.b; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Який вираз дорівнює $(k + m)\\vec{a}$ за першою розподільною властивістю?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(k\\vec{a}-m\\vec{a}\\)",
                "textHtml": "<p>\\(k\\vec{a}-m\\vec{a}\\)</p>"
              },
              {
                "key": "Б",
                "text": "\\(k\\vec{a}+m\\vec{a}\\)",
                "textHtml": "<p>\\(k\\vec{a}+m\\vec{a}\\)</p>"
              },
              {
                "key": "В",
                "text": "\\((km)\\vec{a}\\)",
                "textHtml": "<p>\\((km)\\vec{a}\\)</p>"
              },
              {
                "key": "Г",
                "text": "\\(k(m\\vec{a})\\)",
                "textHtml": "<p>\\(k(m\\vec{a})\\)</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Для кожної координати $i$ маємо $((k+m)a)_{i}=k a_{i}+m a_{i}$. Отже, координати векторів $ka+ma$ і $(k+m)a$ збігаються. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:41.06.c",
            "sourceCardId": "41.06.c",
            "sourceReference": "ДЖЕРЕЛО 41.06.c; PDF с. 223, 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Яке розкриття $k(\\vec{a} + \\vec{b})$ правильне?</p>",
            "options": [
              {
                "key": "А",
                "text": "k $\\vec{a}$ - k $\\vec{b}$",
                "textHtml": "<p>k $\\vec{a}$ - k $\\vec{b}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{a} + k \\vec{b}$",
                "textHtml": "<p>$\\vec{a} + k \\vec{b}$</p>"
              },
              {
                "key": "В",
                "text": "$k \\vec{a} + \\vec{b}$",
                "textHtml": "<p>$k \\vec{a} + \\vec{b}$</p>"
              },
              {
                "key": "Г",
                "text": "$k \\vec{a} + k \\vec{b}$",
                "textHtml": "<p>$k \\vec{a} + k \\vec{b}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Сума обчислюється покомпонентно, а множення на число застосовується до кожної компоненти. Звичайний розподільний закон для чисел дає однакове масштабування обох доданків. Джерело: PDF с. 223,224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:41.02",
            "sourceCardId": "41.02",
            "sourceReference": "ДЖЕРЕЛО 41.02; PDF с. 224.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Яка характеристика протилежних векторів правильна?</p>",
            "options": [
              {
                "key": "А",
                "text": "Ненульові мають довільні довжини та протилежні напрями; нульовий протилежний собі",
                "textHtml": "<p>Ненульові мають довільні довжини та протилежні напрями; нульовий протилежний собі</p>"
              },
              {
                "key": "Б",
                "text": "Ненульові мають довільні довжини та однакові напрями; нульовий не має протилежного",
                "textHtml": "<p>Ненульові мають довільні довжини та однакові напрями; нульовий не має протилежного</p>"
              },
              {
                "key": "В",
                "text": "Ненульові мають рівні довжини та однакові напрями; нульовий протилежний собі",
                "textHtml": "<p>Ненульові мають рівні довжини та однакові напрями; нульовий протилежний собі</p>"
              },
              {
                "key": "Г",
                "text": "Ненульові мають рівні довжини та протилежні напрями; нульовий протилежний собі",
                "textHtml": "<p>Ненульові мають рівні довжини та протилежні напрями; нульовий протилежний собі</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Протилежний вектор повністю компенсує переміщення даного. Для цього він повинен мати ту саму величину в зворотному напрямі; нульове переміщення компенсується самим собою. Джерело в підручнику: PDF с. 224.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:41.01.a",
            "sourceCardId": "41.01.a",
            "sourceReference": "ДЖЕРЕЛО 41.01.a; PDF с. 223.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Як обчислюють модуль $\\vec{b} = k \\vec{a}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\left|\\vec{b}\\right| = k^{2} \\left|\\vec{a}\\right|$",
                "textHtml": "<p>$\\left|\\vec{b}\\right| = k^{2} \\left|\\vec{a}\\right|$</p>"
              },
              {
                "key": "Б",
                "text": "$\\left|\\vec{b}\\right| = k \\left|\\vec{a}\\right|$ для всіх k",
                "textHtml": "<p>$\\left|\\vec{b}\\right| = k \\left|\\vec{a}\\right|$ для всіх k</p>"
              },
              {
                "key": "В",
                "text": "$\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$",
                "textHtml": "<p>$\\left|\\vec{b}\\right| = \\left|k\\right| \\left|\\vec{a}\\right|$</p>"
              },
              {
                "key": "Г",
                "text": "$\\left|\\vec{b}\\right| = \\left|k\\right| + \\left|\\vec{a}\\right|$",
                "textHtml": "<p>$\\left|\\vec{b}\\right| = \\left|k\\right| + \\left|\\vec{a}\\right|$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Множення вектора на k масштабує його довжину в $\\left|k\\right|$ разів, отже $\\left|k \\vec{a}\\right| = \\left|k\\right|\\cdot\\left|\\vec{a}\\right|$. Знак множника може змінити напрям, але довжину не змінює. Джерело: PDF с. 223.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:41.01.b",
            "sourceCardId": "41.01.b",
            "sourceReference": "ДЖЕРЕЛО 41.01.b; PDF с. 223.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Як напрямлений k $\\vec{a}$ відносно ненульового $\\vec{a}$, якщо $k &gt; 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "співнапрямлені",
                "textHtml": "<p>співнапрямлені</p>"
              },
              {
                "key": "Б",
                "text": "перпендикулярні",
                "textHtml": "<p>перпендикулярні</p>"
              },
              {
                "key": "В",
                "text": "протилежно напрямлені",
                "textHtml": "<p>протилежно напрямлені</p>"
              },
              {
                "key": "Г",
                "text": "утворюють кут $45^\\circ$",
                "textHtml": "<p>утворюють кут $45^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Якщо k додатне, множник не розвертає вектор, тому $\\vec{a}$ і k $\\vec{a}$ спрямовані однаково. Джерело: PDF с. 223.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:41.01.c",
            "sourceCardId": "41.01.c",
            "sourceReference": "ДЖЕРЕЛО 41.01.c; PDF с. 223.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_41_ТЕСТИ_10.md",
            "type": "single",
            "topic": "§41. Множення вектора на число",
            "questionHtml": "<p>Як напрямлений k $\\vec{a}$ відносно ненульового $\\vec{a}$, якщо $k &lt; 0$?</p>",
            "options": [
              {
                "key": "А",
                "text": "утворюють кут $45^\\circ$",
                "textHtml": "<p>утворюють кут $45^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "співнапрямлені",
                "textHtml": "<p>співнапрямлені</p>"
              },
              {
                "key": "В",
                "text": "протилежно напрямлені",
                "textHtml": "<p>протилежно напрямлені</p>"
              },
              {
                "key": "Г",
                "text": "перпендикулярні",
                "textHtml": "<p>перпендикулярні</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Від’ємний коефіцієнт розвертає ненульовий вектор на протилежний напрям. Джерело: PDF с. 223.",
            "reviewStatus": "reviewed"
          }
        ]
      },
      {
        "id": "section-40",
        "label": "§42. Скалярний добуток векторів",
        "sourceFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
        "cards": [
          {
            "number": 1,
            "externalId": "mathematics-merzlyak-standard-2018:42.04",
            "sourceCardId": "42.04",
            "sourceReference": "ДЖЕРЕЛО 42.04; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Яка величина кута означає $\\vec{a} \\perp \\vec{b}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$60^\\circ$",
                "textHtml": "<p>$60^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Перпендикулярність є кутовою властивістю: напрями утворюють прямий кут. Для такої пари косинус дорівнює нулю. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 2,
            "externalId": "mathematics-merzlyak-standard-2018:42.05",
            "sourceCardId": "42.05",
            "sourceReference": "ДЖЕРЕЛО 42.05; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>За якою формулою визначають скалярний добуток двох векторів з кутом $\\varphi$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\left|\\vec{a}\\right|\\left|\\vec{b}\\right|\\cos\\varphi$",
                "textHtml": "<p>$\\left|\\vec{a}\\right|\\left|\\vec{b}\\right|\\cos\\varphi$</p>"
              },
              {
                "key": "Б",
                "text": "$\\frac{\\left|\\vec{a}\\right| \\left|\\vec{b}\\right|}{\\cos \\varphi}$",
                "textHtml": "<p>$\\frac{\\left|\\vec{a}\\right| \\left|\\vec{b}\\right|}{\\cos \\varphi}$</p>"
              },
              {
                "key": "В",
                "text": "$\\left|\\vec{a}\\right|\\left|\\vec{b}\\right|\\sin\\varphi$",
                "textHtml": "<p>$\\left|\\vec{a}\\right|\\left|\\vec{b}\\right|\\sin\\varphi$</p>"
              },
              {
                "key": "Г",
                "text": "$(\\left|\\vec{a}\\right| + \\left|\\vec{b}\\right|) \\cos \\varphi$",
                "textHtml": "<p>$(\\left|\\vec{a}\\right| + \\left|\\vec{b}\\right|) \\cos \\varphi$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Добуток довжин задає масштаб, а косинус враховує взаємну орієнтацію напрямів. Разом вони утворюють числову, тобто скалярну, характеристику пари. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 3,
            "externalId": "mathematics-merzlyak-standard-2018:42.06.a",
            "sourceCardId": "42.06.a",
            "sourceReference": "ДЖЕРЕЛО 42.06.a; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Який вираз називають скалярним квадратом $\\vec{a}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{a} + \\vec{a}$",
                "textHtml": "<p>$\\vec{a} + \\vec{a}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{a} \\cdot \\vec{a}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{a}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{a}$ - $\\vec{a}$",
                "textHtml": "<p>$\\vec{a}$ - $\\vec{a}$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{2a}$",
                "textHtml": "<p>$\\vec{2a}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "В обчисленні скалярного добутку вектора на самого себе кут дорівнює $0^\\circ$. За формулою добутку дістаємо $\\left|\\vec{a}\\right|^{2} \\cos 0^\\circ = \\left|\\vec{a}\\right|^{2}$. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 4,
            "externalId": "mathematics-merzlyak-standard-2018:42.06.b",
            "sourceCardId": "42.06.b",
            "sourceReference": "ДЖЕРЕЛО 42.06.b; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Яке число дорівнює $\\vec{a} \\cdot \\vec{a}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "Від’ємний квадрат модуля $\\vec{a}$",
                "textHtml": "<p>Від’ємний квадрат модуля $\\vec{a}$</p>"
              },
              {
                "key": "Б",
                "text": "Сам модуль $\\vec{a}$ для будь-якого вектора",
                "textHtml": "<p>Сам модуль $\\vec{a}$ для будь-якого вектора</p>"
              },
              {
                "key": "В",
                "text": "Квадрат модуля $\\vec{a}$",
                "textHtml": "<p>Квадрат модуля $\\vec{a}$</p>"
              },
              {
                "key": "Г",
                "text": "Подвоєний модуль $\\vec{a}$",
                "textHtml": "<p>Подвоєний модуль $\\vec{a}$</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "У формулі добутку два однакові модулі множаться на $\\cos 0^\\circ = 1$. Отже, отримують невід’ємне число $\\left|\\vec{a}\\right|^{2}$. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 5,
            "externalId": "mathematics-merzlyak-standard-2018:42.07",
            "sourceCardId": "42.07",
            "sourceReference": "ДЖЕРЕЛО 42.07; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Обидва вектори ненульові. Яка умова рівносильна їхній перпендикулярності?</p>",
            "options": [
              {
                "key": "А",
                "text": "Їхній скалярний добуток дорівнює добутку модулів",
                "textHtml": "<p>Їхній скалярний добуток дорівнює добутку модулів</p>"
              },
              {
                "key": "Б",
                "text": "Їхня сума дорівнює $\\vec{0}$",
                "textHtml": "<p>Їхня сума дорівнює $\\vec{0}$</p>"
              },
              {
                "key": "В",
                "text": "Їхній скалярний добуток дорівнює 0",
                "textHtml": "<p>Їхній скалярний добуток дорівнює 0</p>"
              },
              {
                "key": "Г",
                "text": "Їхні модулі рівні",
                "textHtml": "<p>Їхні модулі рівні</p>"
              }
            ],
            "correctKey": "В",
            "answerText": "Додатні модулі не можуть занулити добуток, тому залишається умова $\\cos \\varphi = 0$. У допустимому діапазоні кутів вона визначає тільки $90^\\circ$; це встановлює обидва напрями критерію. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 6,
            "externalId": "mathematics-merzlyak-standard-2018:42.08",
            "sourceCardId": "42.08",
            "sourceReference": "ДЖЕРЕЛО 42.08; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Що дає скалярний добуток $\\vec{a}(a_{1}; a_{2}; a_{3})$ та $\\vec{b}(b_{1}; b_{2}; b_{3})$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$a_{1}b_{1} + a_{2}b_{2} + a_{3}b_{3}$",
                "textHtml": "<p>$a_{1}b_{1} + a_{2}b_{2} + a_{3}b_{3}$</p>"
              },
              {
                "key": "Б",
                "text": "$a_{1} + b_{1} + a_{2} + b_{2} + a_{3} + b_{3}$",
                "textHtml": "<p>$a_{1} + b_{1} + a_{2} + b_{2} + a_{3} + b_{3}$</p>"
              },
              {
                "key": "В",
                "text": "$a_{1}b_{2} + a_{2}b_{3} + a_{3}b_{1}$",
                "textHtml": "<p>$a_{1}b_{2} + a_{2}b_{3} + a_{3}b_{1}$</p>"
              },
              {
                "key": "Г",
                "text": "$(a_1b_1)(a_2b_2)(a_3b_3)$",
                "textHtml": "<p>$(a_1b_1)(a_2b_2)(a_3b_3)$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Координатна формула підсумовує внески трьох відповідних осей. Взаємна перпендикулярність осей дозволяє отримати добуток саме як суму відповідних попарних добутків. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 7,
            "externalId": "mathematics-merzlyak-standard-2018:42.10.a",
            "sourceCardId": "42.10.a",
            "sourceReference": "ДЖЕРЕЛО 42.10.a; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Яке перетворення скалярного добутку виконується завжди?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{a} \\cdot \\vec{b} = \\vec{a} + \\vec{b}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} = \\vec{a} + \\vec{b}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{a} \\cdot \\vec{b} =$ -$\\vec{b} \\cdot \\vec{a}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} =$ -$\\vec{b} \\cdot \\vec{a}$</p>"
              },
              {
                "key": "В",
                "text": "$\\vec{a} \\cdot \\vec{b} = \\left|\\vec{a}\\right| + \\left|\\vec{b}\\right|$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} = \\left|\\vec{a}\\right| + \\left|\\vec{b}\\right|$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Добуток модулів і кут між парою однакові при зміні порядку. Так само в координатній формулі кожний числовий добуток є переставним. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 8,
            "externalId": "mathematics-merzlyak-standard-2018:42.10.b",
            "sourceCardId": "42.10.b",
            "sourceReference": "ДЖЕРЕЛО 42.10.b; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Яке перетворення $(k \\vec{a}) \\cdot \\vec{b}$ правильне для довільного числа k?</p>",
            "options": [
              {
                "key": "А",
                "text": "$k(\\vec{a} \\cdot \\vec{b})$",
                "textHtml": "<p>$k(\\vec{a} \\cdot \\vec{b})$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{a} \\cdot \\vec{b} + k$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} + k$</p>"
              },
              {
                "key": "В",
                "text": "$\\left|k\\right|(\\vec{a} \\cdot \\vec{b})$",
                "textHtml": "<p>$\\left|k\\right|(\\vec{a} \\cdot \\vec{b})$</p>"
              },
              {
                "key": "Г",
                "text": "$k^{2}(\\vec{a} \\cdot \\vec{b})$",
                "textHtml": "<p>$k^{2}(\\vec{a} \\cdot \\vec{b})$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "У координатній формулі k множить кожну компоненту першого вектора. Спільний множник виноситься із суми й зберігає свій знак. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 9,
            "externalId": "mathematics-merzlyak-standard-2018:42.10.c",
            "sourceCardId": "42.10.c",
            "sourceReference": "ДЖЕРЕЛО 42.10.c; PDF с. 227, 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Яка рівність розкриває скалярний добуток $(\\vec{a} + \\vec{b}) \\cdot \\vec{c}$?</p>",
            "options": [
              {
                "key": "А",
                "text": "$\\vec{a} \\cdot \\vec{b} + \\vec{c} \\cdot \\vec{c}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{b} + \\vec{c} \\cdot \\vec{c}$</p>"
              },
              {
                "key": "Б",
                "text": "$\\vec{a} \\cdot \\vec{c} + \\vec{b} \\cdot \\vec{c}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{c} + \\vec{b} \\cdot \\vec{c}$</p>"
              },
              {
                "key": "В",
                "text": "$(\\vec{a} \\cdot \\vec{b})(\\vec{c} \\cdot \\vec{c})$",
                "textHtml": "<p>$(\\vec{a} \\cdot \\vec{b})(\\vec{c} \\cdot \\vec{c})$</p>"
              },
              {
                "key": "Г",
                "text": "$\\vec{a} \\cdot \\vec{c}$ - $\\vec{b} \\cdot \\vec{c}$",
                "textHtml": "<p>$\\vec{a} \\cdot \\vec{c}$ - $\\vec{b} \\cdot \\vec{c}$</p>"
              }
            ],
            "correctKey": "Б",
            "answerText": "Компоненти суми множаться на відповідні компоненти $\\vec{c}$. Розкриття числових дужок утворює два скалярні добутки, які потім додаються. Джерело: PDF с. 227,228.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 10,
            "externalId": "mathematics-merzlyak-standard-2018:42.01",
            "sourceCardId": "42.01",
            "sourceReference": "ДЖЕРЕЛО 42.01; PDF с. 227.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Який кут між двома ненульовими протилежно напрямленими векторами прийнято в підручнику?</p>",
            "options": [
              {
                "key": "А",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Ненульові вектори з протилежними напрямами утворюють розгорнутий кут величиною $180^\\circ$. Джерело: PDF с. 227.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 11,
            "externalId": "mathematics-merzlyak-standard-2018:42.02",
            "sourceCardId": "42.02",
            "sourceReference": "ДЖЕРЕЛО 42.02; PDF с. 227.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Який кут між двома ненульовими співнапрямленими векторами прийнято в підручнику?</p>",
            "options": [
              {
                "key": "А",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              }
            ],
            "correctKey": "Г",
            "answerText": "Якщо ненульові вектори спрямовані однаково, кут між ними нульовий. Джерело: PDF с. 227.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 12,
            "externalId": "mathematics-merzlyak-standard-2018:42.03",
            "sourceCardId": "42.03",
            "sourceReference": "ДЖЕРЕЛО 42.03; PDF с. 227.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p>Який кут між векторами прийнято в підручнику, якщо хоча б один з них нульовий?</p>",
            "options": [
              {
                "key": "А",
                "text": "$0^\\circ$",
                "textHtml": "<p>$0^\\circ$</p>"
              },
              {
                "key": "Б",
                "text": "$45^\\circ$",
                "textHtml": "<p>$45^\\circ$</p>"
              },
              {
                "key": "В",
                "text": "$180^\\circ$",
                "textHtml": "<p>$180^\\circ$</p>"
              },
              {
                "key": "Г",
                "text": "$90^\\circ$",
                "textHtml": "<p>$90^\\circ$</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "Підручник домовляється вважати кут за участю нульового вектора рівним $0^\\circ$, навіть якщо другий вектор ненульовий. Джерело: PDF с. 227.",
            "reviewStatus": "reviewed"
          },
          {
            "number": 13,
            "externalId": "mathematics-merzlyak-standard-2018:42.09",
            "sourceCardId": "42.09",
            "sourceReference": "ДЖЕРЕЛО 42.09; PDF с. 228.",
            "sourceTestFile": "Математика_10_Мерзляк_2018_пар_42_ТЕСТИ_13.md",
            "type": "single",
            "topic": "§42. Скалярний добуток векторів",
            "questionHtml": "<p><strong>Перевірюваний аспект:</strong> Косинус кута за координатами</p><p>Як обчислити косинус кута \\(\\varphi\\) між ненульовими векторами \\(\\vec{a}=(a_1;a_2;a_3)\\) і \\(\\vec{b}=(b_1;b_2;b_3)\\) за їхніми координатами?</p>",
            "options": [
              {
                "key": "А",
                "text": "\\(\\cos\\varphi=\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}\\).",
                "textHtml": "<p>\\(\\cos\\varphi=\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}\\).</p>"
              },
              {
                "key": "Б",
                "text": "\\(\\cos\\varphi=\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}+\\sqrt{b_1^2+b_2^2+b_3^2}}\\).",
                "textHtml": "<p>\\(\\cos\\varphi=\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}+\\sqrt{b_1^2+b_2^2+b_3^2}}\\).</p>"
              },
              {
                "key": "В",
                "text": "\\(\\cos\\varphi=-\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}\\).",
                "textHtml": "<p>\\(\\cos\\varphi=-\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}\\).</p>"
              },
              {
                "key": "Г",
                "text": "\\(\\cos\\varphi=\\frac{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}{a_1b_1+a_2b_2+a_3b_3}\\).",
                "textHtml": "<p>\\(\\cos\\varphi=\\frac{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}{a_1b_1+a_2b_2+a_3b_3}\\).</p>"
              }
            ],
            "correctKey": "А",
            "answerText": "За PDF с. 228, чисельник є скалярним добутком векторів, а знаменник — добутком їхніх довжин. Тому для ненульових векторів \\(\\cos\\varphi=\\frac{a_1b_1+a_2b_2+a_3b_3}{\\sqrt{a_1^2+a_2^2+a_3^2}\\,\\sqrt{b_1^2+b_2^2+b_3^2}}\\), де \\(\\varphi\\) — кут між векторами.",
            "reviewStatus": "reviewed"
          }
        ]
      }
    ]
  };
})();
