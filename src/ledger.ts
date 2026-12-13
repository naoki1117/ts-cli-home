// 型・バリデーション・集計など「入力を受け取って結果を返すだけ」の関数をまとめたファイル
// main.ts から import して使う（テストもこのファイルを対象にする）

export type Entry = {
  id: string;
  type: "income" | "expense";
  category: "salary" | "food" | "household" | "transport";
  amount: number;
  memo?: string | undefined;
};

export const categoryLabels: Record<Entry["category"], string> = {
  salary: "給料",
  food: "食費",
  household: "日用品",
  transport: "交通費",
};

// =================validations=================

export const typeValidation = (input: string): Entry["type"] => {
  let value = input.trim();
  if (value === "1") {
    value = "income";
  } else if (value === "2") {
    value = "expense";
  }
  if (value === "income" || value === "expense") {
    return value;
  }
  throw new Error("1 income か 2 expense を入力してください");
};

export const categoryValidation = (input: string): Entry["category"] => {
  let value = input.trim();
  switch (value) {
    case "1":
      value = "salary";
      break;
    case "2":
      value = "food";
      break;
    case "3":
      value = "household";
      break;
    case "4":
      value = "transport";
      break;
  }
  if (
    value === "salary" ||
    value === "food" ||
    value === "household" ||
    value === "transport"
  ) {
    return value;
  }
  throw new Error(
    "1 salary か 2 food か 3 household か 4 transport を入力してください",
  );
};

export const amountValidation = (input: string): number => {
  const trimmed = input.trim();

  if (!/^\d+$/.test(trimmed)) {
    throw new Error(
      "有効な正の数値で入力してください※小数点、マイナス符号、空白NG",
    );
  }

  const value = Number(trimmed);
  if (value <= 0) {
    throw new Error("1以上の金額を入力してください");
  }

  return value;
};

// =================集計=================

export const totalByCategory = (
  entries: Entry[],
  category: Entry["category"],
): number => {
  const total = entries
    .filter((entry) => entry.category === category)
    .reduce(
      (sum, r) => (r.type === "income" ? sum + r.amount : sum - r.amount),
      0,
    );

  return total;
};
