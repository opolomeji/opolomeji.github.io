// Example programs for the TypeScript page. Each "source" was translated by the IDE's
// own translator (Artesian-Lab/alcatrace-ide, commit ba03e1b) into "output", which
// type-checks with `tsc --strict` and runs with Node. Change them only together.

export const examples = {
  "yo": {
    "source": "// language: yo\nàtọ̀kùn Ọjà {\n  orúkọ: ìkọ̀wé;\n  iye: nọ́mbà;\n}\n\niṣẹ́ lápapọ̀(ọjà: Ọjà[]): nọ́mbà {\n  jẹ́kí owó = 0;\n  fún (àìyípadà o lára ọjà) {\n    bí (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  dápadà owó;\n}\n\nàìyípadà àpò: Ọjà[] = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\ntẹ̀jáde(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n",
    "output": "// language: yo\ninterface Ọjà {\n  orúkọ: string;\n  iye: number;\n}\n\nfunction lápapọ̀(ọjà: Ọjà[]): number {\n  let owó = 0;\n  for (const o of ọjà) {\n    if (o.iye > 0) {\n      owó += o.iye;\n    }\n  }\n  return owó;\n}\n\nconst àpò: Ọjà[] = [\n  { orúkọ: \"Iṣu\", iye: 1200 },\n  { orúkọ: \"Ẹ̀wà\", iye: 800 },\n];\nconsole.log(`Àpapọ̀: ₦${lápapọ̀(àpò)}`);\n"
  },
  "ha": {
    "source": "// language: ha\nmahadi Item {\n  name: rubutu;\n  price: adadi;\n}\n\naiki total(items: Item[]): adadi {\n  bari sum = 0;\n  don (tabbatacce item na items) {\n    idan (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  mayar sum;\n}\n\ntabbatacce cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nbuga(`Total: ₦${total(cart)}`);\n",
    "output": "// language: ha\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n"
  },
  "ig": {
    "source": "// language: ig\nnjikọ Item {\n  name: edemede;\n  price: nọmba;\n}\n\nọrụ total(items: Item[]): nọmba {\n  ka sum = 0;\n  maka (nkwụsi item nke items) {\n    ọbụrụ (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  laghachi sum;\n}\n\nnkwụsi cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\ndee(`Total: ₦${total(cart)}`);\n",
    "output": "// language: ig\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n"
  },
  "zh": {
    "source": "// language: zh\n接口 Item {\n  name: 文本;\n  price: 数字;\n}\n\n函数 total(items: Item[]): 数字 {\n  令 sum = 0;\n  对于 (常量 item 之中 items) {\n    如果 (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  返回 sum;\n}\n\n常量 cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\n打印(`Total: ₦${total(cart)}`);\n",
    "output": "// language: zh\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n"
  },
  "ru": {
    "source": "// language: ru\nинтерфейс Item {\n  name: текст;\n  price: число;\n}\n\nфункция total(items: Item[]): число {\n  пусть sum = 0;\n  для (конст item среди items) {\n    если (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  вернуть sum;\n}\n\nконст cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nпечать(`Total: ₦${total(cart)}`);\n",
    "output": "// language: ru\ninterface Item {\n  name: string;\n  price: number;\n}\n\nfunction total(items: Item[]): number {\n  let sum = 0;\n  for (const item of items) {\n    if (item.price > 0) {\n      sum += item.price;\n    }\n  }\n  return sum;\n}\n\nconst cart: Item[] = [\n  { name: \"Yam\", price: 1200 },\n  { name: \"Beans\", price: 800 },\n];\nconsole.log(`Total: ₦${total(cart)}`);\n"
  }
};
