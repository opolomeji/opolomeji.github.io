// The words code can be written with in Language Transcribe, generated from the IDE's
// table (crates/frontend/src/transpile/words.rs in Artesian-Lab/alcatrace-ide).
// Each word: its English in Python, JavaScript, TypeScript and Rust ('' when that
// language doesn't have it), then the word in Yoruba, Hausa, Igbo, Chinese, Russian.
// Regenerate this file when that table changes; don't edit it by hand.

export const languages = [
  { code: 'yo', name: 'Yorùbá', english: 'Yoruba', also: ['yoruba', 'Yorùbá'] },
  { code: 'ha', name: 'Hausa', english: 'Hausa', also: ['hausa'] },
  { code: 'ig', name: 'Igbo', english: 'Igbo', also: ['igbo', 'Asụsụ'] },
  { code: 'zh', name: '中文', english: 'Chinese', also: ['chinese', '中文'] },
  { code: 'ru', name: 'Русский', english: 'Russian', also: ['russian', 'Русский'] },
];

export const programs = [
  { code: 'py', name: 'Python', comment: '#', extensions: ['.py', '.pyw'], run: 'python3 main.py' },
  { code: 'js', name: 'JavaScript', comment: '//', extensions: ['.js', '.mjs', '.cjs', '.jsx'], run: 'node main.js' },
  { code: 'ts', name: 'TypeScript', comment: '//', extensions: ['.ts', '.mts', '.cts', '.tsx'], run: 'npx tsx main.ts' },
  { code: 'rs', name: 'Rust', comment: '//', extensions: ['.rs'], run: 'cargo run' },
];

export const wordGroups = [
 {
  "title": "Choices and loops",
  "words": [
   {
    "py": "if",
    "js": "if",
    "ts": "if",
    "rs": "if",
    "local": [
     "bí",
     "idan",
     "ọbụrụ",
     "如果",
     "если"
    ]
   },
   {
    "py": "else",
    "js": "else",
    "ts": "else",
    "rs": "else",
    "local": [
     "bíkòṣe",
     "inba",
     "maọbụghị",
     "否则",
     "иначе"
    ]
   },
   {
    "py": "elif",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "tàbíbí",
     "koidan",
     "maọbụrụ",
     "否则如果",
     "иначеесли"
    ]
   },
   {
    "py": "while",
    "js": "while",
    "ts": "while",
    "rs": "while",
    "local": [
     "nígbàtí",
     "yayinda",
     "mgbe",
     "当",
     "пока"
    ]
   },
   {
    "py": "for",
    "js": "for",
    "ts": "for",
    "rs": "for",
    "local": [
     "fún",
     "don",
     "maka",
     "对于",
     "для"
    ]
   },
   {
    "py": "in",
    "js": "in",
    "ts": "in",
    "rs": "in",
    "local": [
     "nínú",
     "cikin",
     "nime",
     "在",
     "в"
    ]
   },
   {
    "py": "",
    "js": "of",
    "ts": "of",
    "rs": "",
    "local": [
     "lára",
     "na",
     "nke",
     "之中",
     "среди"
    ]
   },
   {
    "py": "break",
    "js": "break",
    "ts": "break",
    "rs": "break",
    "local": [
     "dúró",
     "tsaya",
     "kwụsị",
     "跳出",
     "прервать"
    ]
   },
   {
    "py": "continue",
    "js": "continue",
    "ts": "continue",
    "rs": "continue",
    "local": [
     "tẹ̀síwájú",
     "cigaba",
     "gaaniihu",
     "继续",
     "продолжить"
    ]
   },
   {
    "py": "return",
    "js": "return",
    "ts": "return",
    "rs": "return",
    "local": [
     "dápadà",
     "mayar",
     "laghachi",
     "返回",
     "вернуть"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "loop",
    "local": [
     "yípo",
     "maimaita",
     "tụgharịa",
     "循环",
     "цикл"
    ]
   },
   {
    "py": "match",
    "js": "switch",
    "ts": "switch",
    "rs": "match",
    "local": [
     "bámu",
     "daidaita",
     "dabara",
     "匹配",
     "выбор"
    ]
   },
   {
    "py": "case",
    "js": "case",
    "ts": "case",
    "rs": "",
    "local": [
     "ọ̀ràn",
     "yanayi",
     "ọnọdụ",
     "情况",
     "случай"
    ]
   },
   {
    "py": "",
    "js": "default",
    "ts": "default",
    "rs": "",
    "local": [
     "àìyàn",
     "tsoho",
     "ndabara",
     "默认",
     "поумолчанию"
    ]
   },
   {
    "py": "",
    "js": "do",
    "ts": "do",
    "rs": "",
    "local": [
     "ṣe",
     "yi",
     "mee",
     "执行",
     "делать"
    ]
   },
   {
    "py": "pass",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "kọjá",
     "wuce",
     "gafere",
     "跳过",
     "пропуск"
    ]
   }
  ]
 },
 {
  "title": "Values and logic",
  "words": [
   {
    "py": "True",
    "js": "true",
    "ts": "true",
    "rs": "true",
    "local": [
     "òótọ́",
     "gaskiya",
     "eziokwu",
     "真",
     "истина"
    ]
   },
   {
    "py": "False",
    "js": "false",
    "ts": "false",
    "rs": "false",
    "local": [
     "irọ́",
     "karya",
     "ụgha",
     "假",
     "ложь"
    ]
   },
   {
    "py": "None",
    "js": "null",
    "ts": "null",
    "rs": "None",
    "local": [
     "òfo",
     "babu",
     "ọnweghị",
     "空",
     "ничто"
    ]
   },
   {
    "py": "",
    "js": "undefined",
    "ts": "undefined",
    "rs": "",
    "local": [
     "àìtọ́ka",
     "baasan",
     "amaghị",
     "未定义",
     "неопределено"
    ]
   },
   {
    "py": "and",
    "js": "&&",
    "ts": "&&",
    "rs": "&&",
    "local": [
     "àti",
     "kuma",
     "nakwa",
     "且",
     "и"
    ]
   },
   {
    "py": "or",
    "js": "||",
    "ts": "||",
    "rs": "||",
    "local": [
     "tàbí",
     "ko",
     "maọbụ",
     "或",
     "или"
    ]
   },
   {
    "py": "not",
    "js": "!",
    "ts": "!",
    "rs": "!",
    "local": [
     "kìí",
     "ba",
     "abụghị",
     "非",
     "не"
    ]
   },
   {
    "py": "is",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "ni",
     "shine",
     "bụ",
     "是",
     "есть"
    ]
   }
  ]
 },
 {
  "title": "Names and definitions",
  "words": [
   {
    "py": "def",
    "js": "function",
    "ts": "function",
    "rs": "fn",
    "local": [
     "iṣẹ́",
     "aiki",
     "ọrụ",
     "函数",
     "функция"
    ]
   },
   {
    "py": "lambda",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "àìlórúkọ",
     "marasuna",
     "enweghịaha",
     "匿名",
     "лямбда"
    ]
   },
   {
    "py": "class",
    "js": "class",
    "ts": "class",
    "rs": "",
    "local": [
     "ẹgbẹ́",
     "aji",
     "klas",
     "类",
     "класс"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "struct",
    "local": [
     "ìgbékalẹ̀",
     "tsari",
     "nhazi",
     "结构",
     "структура"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "enum",
    "rs": "enum",
    "local": [
     "àṣàyàn",
     "zaɓi",
     "nhọrọ",
     "枚举",
     "перечисление"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "type",
    "rs": "type",
    "local": [
     "irú",
     "iri",
     "ụdị",
     "类型",
     "тип"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "interface",
    "rs": "",
    "local": [
     "àtọ̀kùn",
     "mahadi",
     "njikọ",
     "接口",
     "интерфейс"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "implements",
    "rs": "",
    "local": [
     "múṣẹ",
     "cika",
     "mezuo",
     "实现接口",
     "реализует"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "impl",
    "local": [
     "ìmúṣẹ",
     "aiwatar",
     "mejuputa",
     "实现",
     "реализ"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "trait",
    "local": [
     "ìwà",
     "hali",
     "agwa",
     "特征",
     "типаж"
    ]
   },
   {
    "py": "",
    "js": "let",
    "ts": "let",
    "rs": "let",
    "local": [
     "jẹ́kí",
     "bari",
     "ka",
     "令",
     "пусть"
    ]
   },
   {
    "py": "",
    "js": "const",
    "ts": "const",
    "rs": "const",
    "local": [
     "àìyípadà",
     "tabbatacce",
     "nkwụsi",
     "常量",
     "конст"
    ]
   },
   {
    "py": "",
    "js": "var",
    "ts": "var",
    "rs": "",
    "local": [
     "oníyípadà",
     "sauyi",
     "mgbanwe",
     "变量",
     "перем"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "mut",
    "local": [
     "lèyípadà",
     "maisauyi",
     "nwereike",
     "可变",
     "изм"
    ]
   },
   {
    "py": "self",
    "js": "this",
    "ts": "this",
    "rs": "self",
    "local": [
     "ara",
     "kai",
     "onwe",
     "自己",
     "сам"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Self",
    "local": [
     "Ara",
     "Kai",
     "Onwe",
     "本类型",
     "Сам"
    ]
   },
   {
    "py": "super",
    "js": "super",
    "ts": "super",
    "rs": "super",
    "local": [
     "òbí",
     "uba",
     "nnanne",
     "父类",
     "родитель"
    ]
   },
   {
    "py": "",
    "js": "new",
    "ts": "new",
    "rs": "",
    "local": [
     "tuntun",
     "sabo",
     "ọhụrụ",
     "新建",
     "новый"
    ]
   },
   {
    "py": "",
    "js": "extends",
    "ts": "extends",
    "rs": "",
    "local": [
     "jogún",
     "gada",
     "ketara",
     "继承",
     "расширяет"
    ]
   },
   {
    "py": "",
    "js": "static",
    "ts": "static",
    "rs": "static",
    "local": [
     "àìmira",
     "tsayayye",
     "guzosiri",
     "静态",
     "статич"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "private",
    "rs": "",
    "local": [
     "àdáni",
     "sirri",
     "nzuzo",
     "私有",
     "приватный"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "public",
    "rs": "",
    "local": [
     "gbogbogbò",
     "jamaa",
     "ọhaneze",
     "公共",
     "общий"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "readonly",
    "rs": "",
    "local": [
     "kíkà",
     "karatu",
     "ọgụgụ",
     "只读",
     "толькочтение"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "pub",
    "local": [
     "gbangba",
     "jama",
     "ọha",
     "公开",
     "публичный"
    ]
   },
   {
    "py": "global",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "àgbáyé",
     "duniya",
     "ụwa",
     "全局",
     "глобальный"
    ]
   },
   {
    "py": "nonlocal",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "àìnítòsí",
     "bananan",
     "abụghịebe",
     "非局部",
     "нелокальный"
    ]
   },
   {
    "py": "del",
    "js": "delete",
    "ts": "delete",
    "rs": "",
    "local": [
     "parẹ́",
     "share",
     "hichapụ",
     "删除",
     "удалить"
    ]
   },
   {
    "py": "",
    "js": "typeof",
    "ts": "typeof",
    "rs": "",
    "local": [
     "irúrẹ̀",
     "irinsa",
     "ụdịya",
     "类型为",
     "типзначения"
    ]
   },
   {
    "py": "",
    "js": "instanceof",
    "ts": "instanceof",
    "rs": "",
    "local": [
     "jẹ́irú",
     "dagairi",
     "sitenụdị",
     "实例于",
     "экземпляр"
    ]
   }
  ]
 },
 {
  "title": "Modules",
  "words": [
   {
    "py": "import",
    "js": "import",
    "ts": "import",
    "rs": "use",
    "local": [
     "kówọlé",
     "shigo",
     "bubata",
     "导入",
     "импорт"
    ]
   },
   {
    "py": "from",
    "js": "from",
    "ts": "from",
    "rs": "",
    "local": [
     "láti",
     "daga",
     "site",
     "从",
     "из"
    ]
   },
   {
    "py": "as",
    "js": "as",
    "ts": "as",
    "rs": "as",
    "local": [
     "gẹ́gẹ́bí",
     "amatsayin",
     "dịka",
     "作为",
     "как"
    ]
   },
   {
    "py": "",
    "js": "export",
    "ts": "export",
    "rs": "",
    "local": [
     "kójáde",
     "fitar",
     "bupụ",
     "导出",
     "экспорт"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "mod",
    "local": [
     "ìpín",
     "kashi",
     "akụkụ",
     "模块",
     "модуль"
    ]
   },
   {
    "py": "",
    "js": "require",
    "ts": "require",
    "rs": "",
    "local": [
     "béèrè",
     "nema",
     "chọọ",
     "引入",
     "подключить"
    ]
   }
  ]
 },
 {
  "title": "Errors",
  "words": [
   {
    "py": "try",
    "js": "try",
    "ts": "try",
    "rs": "",
    "local": [
     "gbìyànjú",
     "gwada",
     "nwaa",
     "尝试",
     "попробовать"
    ]
   },
   {
    "py": "except",
    "js": "catch",
    "ts": "catch",
    "rs": "",
    "local": [
     "mú",
     "kama",
     "jide",
     "捕获",
     "поймать"
    ]
   },
   {
    "py": "finally",
    "js": "finally",
    "ts": "finally",
    "rs": "",
    "local": [
     "níparí",
     "akarshe",
     "nikpeazụ",
     "最后",
     "наконец"
    ]
   },
   {
    "py": "raise",
    "js": "throw",
    "ts": "throw",
    "rs": "",
    "local": [
     "jù",
     "jefa",
     "tụpụ",
     "抛出",
     "бросить"
    ]
   },
   {
    "py": "assert",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "jẹ́rìí",
     "tabbatar",
     "kwado",
     "断言",
     "утверждать"
    ]
   },
   {
    "py": "with",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "pẹ̀lú",
     "tare",
     "ya",
     "使用",
     "с"
    ]
   }
  ]
 },
 {
  "title": "Waiting",
  "words": [
   {
    "py": "async",
    "js": "async",
    "ts": "async",
    "rs": "async",
    "local": [
     "àìdúró",
     "asinki",
     "nkeọsọ",
     "异步",
     "асинх"
    ]
   },
   {
    "py": "await",
    "js": "await",
    "ts": "await",
    "rs": "await",
    "local": [
     "dúródè",
     "jira",
     "chere",
     "等待",
     "ждать"
    ]
   },
   {
    "py": "yield",
    "js": "yield",
    "ts": "yield",
    "rs": "",
    "local": [
     "pèsè",
     "bayar",
     "nye",
     "产出",
     "выдать"
    ]
   }
  ]
 },
 {
  "title": "Built-ins",
  "words": [
   {
    "py": "print",
    "js": "console.log",
    "ts": "console.log",
    "rs": "println!",
    "local": [
     "tẹ̀jáde",
     "buga",
     "dee",
     "打印",
     "печать"
    ]
   },
   {
    "py": "input",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "gbàwọlé",
     "shigar",
     "nata",
     "输入",
     "ввод"
    ]
   },
   {
    "py": "len",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "gígùn",
     "tsawo",
     "ogologo",
     "长度",
     "длина"
    ]
   },
   {
    "py": "range",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "ààlà",
     "iyaka",
     "oke",
     "范围",
     "диапазон"
    ]
   },
   {
    "py": "int",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "odidi",
     "lamba",
     "ọnụọgụ",
     "整数",
     "целое"
    ]
   },
   {
    "py": "float",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "ìdá",
     "ɗigo",
     "ntụpọ",
     "浮点",
     "дробное"
    ]
   },
   {
    "py": "str",
    "js": "String",
    "ts": "String",
    "rs": "String",
    "local": [
     "ọ̀rọ̀",
     "kalma",
     "ederede",
     "字符串",
     "строка"
    ]
   },
   {
    "py": "bool",
    "js": "Boolean",
    "ts": "Boolean",
    "rs": "bool",
    "local": [
     "ìdájọ́",
     "hukunci",
     "mkpebi",
     "布尔",
     "логическое"
    ]
   },
   {
    "py": "list",
    "js": "Array",
    "ts": "Array",
    "rs": "Vec",
    "local": [
     "àtòjọ",
     "jeri",
     "ndepụta",
     "列表",
     "список"
    ]
   },
   {
    "py": "dict",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "atúmọ̀",
     "kamus",
     "okwuasụsụ",
     "字典",
     "словарь"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "number",
    "rs": "",
    "local": [
     "nọ́mbà",
     "adadi",
     "nọmba",
     "数字",
     "число"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "string",
    "rs": "",
    "local": [
     "ìkọ̀wé",
     "rubutu",
     "edemede",
     "文本",
     "текст"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "boolean",
    "rs": "",
    "local": [
     "bùlíànì",
     "gaskiyarsa",
     "bulian",
     "布尔值",
     "булево"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "any",
    "rs": "",
    "local": [
     "èyíkéyìí",
     "kowane",
     "ọbụla",
     "任意",
     "любой"
    ]
   },
   {
    "py": "open",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "ṣí",
     "buɗe",
     "mepee",
     "打开",
     "открыть"
    ]
   },
   {
    "py": "abs",
    "js": "Math.abs",
    "ts": "Math.abs",
    "rs": "",
    "local": [
     "àìlámì",
     "cikakke",
     "zuruoke",
     "绝对值",
     "модуль"
    ]
   },
   {
    "py": "min",
    "js": "Math.min",
    "ts": "Math.min",
    "rs": "",
    "local": [
     "kéréjù",
     "mafiƙanƙanta",
     "kachasịnta",
     "最小",
     "мин"
    ]
   },
   {
    "py": "max",
    "js": "Math.max",
    "ts": "Math.max",
    "rs": "",
    "local": [
     "pọ̀jù",
     "mafigirma",
     "kachasịukwu",
     "最大",
     "макс"
    ]
   },
   {
    "py": "sum",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "àpapọ̀",
     "jimla",
     "nchịkọta",
     "求和",
     "сумма"
    ]
   },
   {
    "py": "sorted",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "tòlẹ́sẹẹsẹ",
     "jera",
     "hazie",
     "排序",
     "отсортировать"
    ]
   },
   {
    "py": "enumerate",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "kàyé",
     "ƙidaya",
     "gụọ",
     "枚举索引",
     "пронумеровать"
    ]
   },
   {
    "py": "zip",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "so",
     "haɗa",
     "jikọta",
     "打包",
     "сцепить"
    ]
   },
   {
    "py": "isinstance",
    "js": "",
    "ts": "",
    "rs": "",
    "local": [
     "jẹ́irúkan",
     "irinsane",
     "bụụdị",
     "是实例",
     "являетсяэкземпляром"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "main",
    "local": [
     "àkọ́kọ́",
     "babba",
     "isi",
     "主",
     "главная"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Some",
    "local": [
     "Wà",
     "Akwai",
     "Dị",
     "有值",
     "Есть"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Ok",
    "local": [
     "Àṣeyọrí",
     "Nasara",
     "Ọma",
     "成功",
     "Успех"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Err",
    "local": [
     "Àṣìṣe",
     "Kuskure",
     "Njehie",
     "错误",
     "Ошибка"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Option",
    "local": [
     "Bóyá",
     "Watakila",
     "Eleghị",
     "可选",
     "Опция"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "Result",
    "local": [
     "Àbájáde",
     "Sakamako",
     "Nsonaazụ",
     "结果",
     "Результат"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "format!",
    "local": [
     "ṣètò",
     "tsara",
     "hazi",
     "格式化",
     "формат"
    ]
   },
   {
    "py": "",
    "js": "",
    "ts": "",
    "rs": "vec!",
    "local": [
     "àtòpọ̀",
     "layi",
     "usoro",
     "向量",
     "вектор"
    ]
   }
  ]
 }
];
