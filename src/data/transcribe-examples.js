// Example programs for the Language Transcribe page: examples[language][program].
// Each "source" was transcribed by the IDE's own transcriber (Artesian-Lab/alcatrace-ide,
// branch feat/language-transcribe) into "output", which was then run (Python, Node),
// type-checked (tsc --strict) or compiled (rustc -D warnings) and printed "printed".
// Change them only together.

export const examples = {
 "yo": {
  "py": {
   "source": "# language: yo\niṣẹ́ lápapọ̀(ọjà):\n    owó = 0\n    fún o nínú ọjà:\n        bí o[\"iye\"] > 0:\n            owó += o[\"iye\"]\n    dápadà owó\n\nàpò = [\n    {\"orúkọ\": \"Iṣu\", \"iye\": 1200},\n    {\"orúkọ\": \"Ẹ̀wà\", \"iye\": 800},\n]\ntẹ̀jáde(f\"Àpapọ̀: ₦{lápapọ̀(àpò)}\")\n",
   "output": "# language: yo\ndef lápapọ̀(ọjà):\n    owó = 0\n    for o in ọjà:\n        if o[\"iye\"] > 0:\n            owó += o[\"iye\"]\n    return owó\n\nàpò = [\n    {\"orúkọ\": \"Iṣu\", \"iye\": 1200},\n    {\"orúkọ\": \"Ẹ̀wà\", \"iye\": 800},\n]\nprint(f\"Àpapọ̀: ₦{lápapọ̀(àpò)}\")\n",
   "printed": "Àpapọ̀: ₦2000"
  },
  "js": {
   "source": "// language: yo\niṣẹ́ lápapọ̀(ọjà) {\n  jẹ́kí owó = 0;\n  fún (àìyípadà o lára ọjà) {\n    bí (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  dápadà owó;\n}\n\nàìyípadà àpò = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\ntẹ̀jáde(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n",
   "output": "// language: yo\nfunction lápapọ̀(ọjà) {\n  let owó = 0;\n  for (const o of ọjà) {\n    if (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  return owó;\n}\n\nconst àpò = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\nconsole.log(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n",
   "printed": "Àpapọ̀: ₦2000"
  },
  "ts": {
   "source": "// language: yo\nàtọ̀kùn Ọjà {\n  orúkọ: ìkọ̀wé;\n  iye: nọ́mbà;\n}\n\niṣẹ́ lápapọ̀(ọjà: Ọjà[]): nọ́mbà {\n  jẹ́kí owó = 0;\n  fún (àìyípadà o lára ọjà) {\n    bí (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  dápadà owó;\n}\n\nàìyípadà àpò: Ọjà[] = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\ntẹ̀jáde(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n",
   "output": "// language: yo\ninterface Ọjà {\n  orúkọ: string;\n  iye: number;\n}\n\nfunction lápapọ̀(ọjà: Ọjà[]): number {\n  let owó = 0;\n  for (const o of ọjà) {\n    if (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  return owó;\n}\n\nconst àpò: Ọjà[] = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\nconsole.log(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n",
   "printed": "Àpapọ̀: ₦2000"
  },
  "rs": {
   "source": "// language: yo\nìgbékalẹ̀ Ọjà {\n    orúkọ: ọ̀rọ̀,\n    iye: u32,\n}\n\niṣẹ́ lápapọ̀(ọjà: &[Ọjà]) -> u32 {\n    jẹ́kí lèyípadà owó = 0;\n    fún o nínú ọjà {\n        bí o.iye > 0 àti kìí o.orúkọ.is_empty() {\n            owó += o.iye;\n        }\n    }\n    owó\n}\n\niṣẹ́ àkọ́kọ́() {\n    jẹ́kí àpò = àtòpọ̀[\n        Ọjà { orúkọ: \"Iṣu\".into(), iye: 1200 },\n        Ọjà { orúkọ: \"Ẹ̀wà\".into(), iye: 800 },\n    ];\n    tẹ̀jáde(\"Àpapọ̀: ₦{}\", lápapọ̀(&àpò));\n}\n",
   "output": "// language: yo\nstruct Ọjà {\n    orúkọ: String,\n    iye: u32,\n}\n\nfn lápapọ̀(ọjà: &[Ọjà]) -> u32 {\n    let mut owó = 0;\n    for o in ọjà {\n        if o.iye > 0 && ! o.orúkọ.is_empty() {\n            owó += o.iye;\n        }\n    }\n    owó\n}\n\nfn main() {\n    let àpò = vec![\n        Ọjà { orúkọ: \"Iṣu\".into(), iye: 1200 },\n        Ọjà { orúkọ: \"Ẹ̀wà\".into(), iye: 800 },\n    ];\n    println!(\"Àpapọ̀: ₦{}\", lápapọ̀(&àpò));\n}\n",
   "printed": "Àpapọ̀: ₦2000"
  }
 },
 "ha": {
  "py": {
   "source": "# language: ha\naiki total(items):\n    jimla = 0\n    don item cikin items:\n        idan item[\"price\"] > 0:\n            jimla += item[\"price\"]\n    mayar jimla\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nbuga(f\"Total: ₦{total(cart)}\")\n",
   "output": "# language: ha\ndef total(items):\n    sum = 0\n    for item in items:\n        if item[\"price\"] > 0:\n            sum += item[\"price\"]\n    return sum\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nprint(f\"Total: ₦{total(cart)}\")\n",
   "printed": "Total: ₦2000"
  },
  "js": {
   "source": "// language: ha\naiki total(items) {\n  bari sum = 0;\n  don (tabbatacce item na items) {\n    idan (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  mayar sum;\n}\n\ntabbatacce cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nbuga(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ha\nfunction total(items) {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "ts": {
   "source": "// language: ha\nmahadi Item {\n  name: rubutu;\n  price: adadi;\n}\n\naiki total(items: Item[]): adadi {\n  bari sum = 0;\n  don (tabbatacce item na items) {\n    idan (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  mayar sum;\n}\n\ntabbatacce cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nbuga(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ha\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "rs": {
   "source": "// language: ha\ntsari Item {\n    name: kalma,\n    price: u32,\n}\n\naiki total(items: &[Item]) -> u32 {\n    bari maisauyi sum = 0;\n    don item cikin items {\n        idan item.price > 0 kuma ba item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\naiki babba() {\n    bari cart = layi[\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    buga(\"Total: ₦{}\", total(&cart));\n}\n",
   "output": "// language: ha\nstruct Item {\n    name: String,\n    price: u32,\n}\n\nfn total(items: &[Item]) -> u32 {\n    let mut sum = 0;\n    for item in items {\n        if item.price > 0 && ! item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nfn main() {\n    let cart = vec![\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    println!(\"Total: ₦{}\", total(&cart));\n}\n",
   "printed": "Total: ₦2000"
  }
 },
 "ig": {
  "py": {
   "source": "# language: ig\nọrụ total(items):\n    nchịkọta = 0\n    maka item nime items:\n        ọbụrụ item[\"price\"] > 0:\n            nchịkọta += item[\"price\"]\n    laghachi nchịkọta\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\ndee(f\"Total: ₦{total(cart)}\")\n",
   "output": "# language: ig\ndef total(items):\n    sum = 0\n    for item in items:\n        if item[\"price\"] > 0:\n            sum += item[\"price\"]\n    return sum\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nprint(f\"Total: ₦{total(cart)}\")\n",
   "printed": "Total: ₦2000"
  },
  "js": {
   "source": "// language: ig\nọrụ total(items) {\n  ka sum = 0;\n  maka (nkwụsi item nke items) {\n    ọbụrụ (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  laghachi sum;\n}\n\nnkwụsi cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\ndee(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ig\nfunction total(items) {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "ts": {
   "source": "// language: ig\nnjikọ Item {\n  name: edemede;\n  price: nọmba;\n}\n\nọrụ total(items: Item[]): nọmba {\n  ka sum = 0;\n  maka (nkwụsi item nke items) {\n    ọbụrụ (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  laghachi sum;\n}\n\nnkwụsi cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\ndee(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ig\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "rs": {
   "source": "// language: ig\nnhazi Item {\n    name: ederede,\n    price: u32,\n}\n\nọrụ total(items: &[Item]) -> u32 {\n    ka nwereike sum = 0;\n    maka item nime items {\n        ọbụrụ item.price > 0 nakwa abụghị item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nọrụ isi() {\n    ka cart = usoro[\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    dee(\"Total: ₦{}\", total(&cart));\n}\n",
   "output": "// language: ig\nstruct Item {\n    name: String,\n    price: u32,\n}\n\nfn total(items: &[Item]) -> u32 {\n    let mut sum = 0;\n    for item in items {\n        if item.price > 0 && ! item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nfn main() {\n    let cart = vec![\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    println!(\"Total: ₦{}\", total(&cart));\n}\n",
   "printed": "Total: ₦2000"
  }
 },
 "zh": {
  "py": {
   "source": "# language: zh\n函数 total(items):\n    求和 = 0\n    对于 item 在 items:\n        如果 item[\"price\"] > 0:\n            求和 += item[\"price\"]\n    返回 求和\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\n打印(f\"Total: ₦{total(cart)}\")\n",
   "output": "# language: zh\ndef total(items):\n    sum = 0\n    for item in items:\n        if item[\"price\"] > 0:\n            sum += item[\"price\"]\n    return sum\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nprint(f\"Total: ₦{total(cart)}\")\n",
   "printed": "Total: ₦2000"
  },
  "js": {
   "source": "// language: zh\n函数 total(items) {\n  令 sum = 0;\n  对于 (常量 item 之中 items) {\n    如果 (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  返回 sum;\n}\n\n常量 cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\n打印(`Total: ₦${total(cart)}`);\n",
   "output": "// language: zh\nfunction total(items) {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "ts": {
   "source": "// language: zh\n接口 Item {\n  name: 文本;\n  price: 数字;\n}\n\n函数 total(items: Item[]): 数字 {\n  令 sum = 0;\n  对于 (常量 item 之中 items) {\n    如果 (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  返回 sum;\n}\n\n常量 cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\n打印(`Total: ₦${total(cart)}`);\n",
   "output": "// language: zh\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "rs": {
   "source": "// language: zh\n结构 Item {\n    name: 字符串,\n    price: u32,\n}\n\n函数 total(items: &[Item]) -> u32 {\n    令 可变 sum = 0;\n    对于 item 在 items {\n        如果 item.price > 0 且 非 item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\n函数 主() {\n    令 cart = 向量[\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    打印(\"Total: ₦{}\", total(&cart));\n}\n",
   "output": "// language: zh\nstruct Item {\n    name: String,\n    price: u32,\n}\n\nfn total(items: &[Item]) -> u32 {\n    let mut sum = 0;\n    for item in items {\n        if item.price > 0 && ! item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nfn main() {\n    let cart = vec![\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    println!(\"Total: ₦{}\", total(&cart));\n}\n",
   "printed": "Total: ₦2000"
  }
 },
 "ru": {
  "py": {
   "source": "# language: ru\nфункция total(items):\n    сумма = 0\n    для item в items:\n        если item[\"price\"] > 0:\n            сумма += item[\"price\"]\n    вернуть сумма\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nпечать(f\"Total: ₦{total(cart)}\")\n",
   "output": "# language: ru\ndef total(items):\n    sum = 0\n    for item in items:\n        if item[\"price\"] > 0:\n            sum += item[\"price\"]\n    return sum\n\ncart = [\n    {\"name\": \"Yam\", \"price\": 1200},\n    {\"name\": \"Beans\", \"price\": 800},\n]\nprint(f\"Total: ₦{total(cart)}\")\n",
   "printed": "Total: ₦2000"
  },
  "js": {
   "source": "// language: ru\nфункция total(items) {\n  пусть sum = 0;\n  для (конст item среди items) {\n    если (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  вернуть sum;\n}\n\nконст cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nпечать(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ru\nfunction total(items) {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "ts": {
   "source": "// language: ru\nинтерфейс Item {\n  name: текст;\n  price: число;\n}\n\nфункция total(items: Item[]): число {\n  пусть sum = 0;\n  для (конст item среди items) {\n    если (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  вернуть sum;\n}\n\nконст cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nпечать(`Total: ₦${total(cart)}`);\n",
   "output": "// language: ru\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n",
   "printed": "Total: ₦2000"
  },
  "rs": {
   "source": "// language: ru\nструктура Item {\n    name: строка,\n    price: u32,\n}\n\nфункция total(items: &[Item]) -> u32 {\n    пусть изм sum = 0;\n    для item в items {\n        если item.price > 0 и не item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nфункция главная() {\n    пусть cart = вектор[\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    печать(\"Total: ₦{}\", total(&cart));\n}\n",
   "output": "// language: ru\nstruct Item {\n    name: String,\n    price: u32,\n}\n\nfn total(items: &[Item]) -> u32 {\n    let mut sum = 0;\n    for item in items {\n        if item.price > 0 && ! item.name.is_empty() {\n            sum += item.price;\n        }\n    }\n    sum\n}\n\nfn main() {\n    let cart = vec![\n        Item { name: \"Yam\".into(), price: 1200 },\n        Item { name: \"Beans\".into(), price: 800 },\n    ];\n    println!(\"Total: ₦{}\", total(&cart));\n}\n",
   "printed": "Total: ₦2000"
  }
 }
};
