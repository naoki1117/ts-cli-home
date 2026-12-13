import { createInterface } from "node:readline/promises";
import { randomUUID } from "node:crypto";
import {
  type Entry,
  categoryLabels,
  typeValidation,
  categoryValidation,
  amountValidation,
  totalByCategory,
} from "./ledger.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (question: string): Promise<string> => rl.question(question);

// type Entry = {
//   id: string;
//   type: "income" | "expense";
//   category: "salary" | "food" | "household" | "transport";
//   amount: number;
//   memo?: string | undefined;
// };

// const categoryLabels: Record<Entry["category"], string> = {
//   salary: "給料",
//   food: "食費",
//   household: "日用品",
//   transport: "交通費",
// };

// =================validations=================

// const typeValidation = (input: string): Entry["type"] => {
//   let value = input.trim();
//   if (value === "1") {
//     value = "income";
//   } else if (value === "2") {
//     value = "expense";
//   }
//   if (value === "income" || value === "expense") {
//     return value;
//   }
//   throw new Error("1 income か 2 expense を入力してください");
// };

// const categoryValidation = (input: string): Entry["category"] => {
//   let value = input.trim();
//   switch (value) {
//     case "1":
//       value = "salary";
//       break;
//     case "2":
//       value = "food";
//       break;
//     case "3":
//       value = "household";
//       break;
//     case "4":
//       value = "transport";
//       break;
//   }
//   if (
//     value === "salary" ||
//     value === "food" ||
//     value === "household" ||
//     value === "transport"
//   ) {
//     return value;
//   }
//   throw new Error(
//     "1 salary か 2 food か 3 household か 4 transport を入力してください",
//   );
// };

// const amountValidation = (input: string): number => {
//   const value = Number(input.trim());
//   if (value <= 0 || !value || value % 1 !== 0) {
//     throw new Error(
//       "有効な正の数値で入力してください※小数点、マイナス符号、空白NG",
//     );
//   }
//   return value;
// };

// // ===================================================

// const totalByCategory = (
//   entries: Entry[],
//   category: Entry["category"],
// ): number => {
//   const total = entries
//     .filter((entry) => entry.category === category)
//     .reduce(
//       (sum, r) => (r.type === "income" ? sum + r.amount : sum - r.amount),
//       0,
//     );

//   return total;
// };

const main = async () => {
  let running = true;

  //データ無し==============
  // const entries: Entry[] = [];
  //==============

  //サンプルデータあり==============
  const entries: Entry[] = [
    {
      id: randomUUID(),
      type: "income",
      category: "salary",
      amount: 250000,
      memo: "12月分の給料",
    },
    {
      id: randomUUID(),
      type: "expense",
      category: "food",
      amount: 12000,
      memo: "スーパーでまとめ買い",
    },
    {
      id: randomUUID(),
      type: "expense",
      category: "household",
      amount: 8000,
    },
    {
      id: randomUUID(),
      type: "expense",
      category: "transport",
      amount: 12000,
      memo: "定期券",
    },
  ];
  //==============
  // データ新規追加
  const addRecord = async () => {
    try {
      const typeSelect = typeValidation(
        await ask(
          "種別を選んでください種別名もしくは番号（1 income /2 expense）: ",
        ),
      );
      const categorySelect = categoryValidation(
        await ask(
          "カテゴリ(1 salary /2 food /3 household /4 transport) 該当のカテゴリ名もしくは番号: ",
        ),
      );
      const amountSelect = amountValidation(await ask("金額: "));
      // addRecord：空なら undefined で保存
      const memoInput = (await ask("メモ（任意・空欄でEnter）: ")).trim();
      const memo = memoInput === "" ? undefined : memoInput;

      entries.push({
        id: randomUUID(),
        type: typeSelect,
        category: categorySelect,
        amount: amountSelect,
        memo: memo,
      });

      console.log("登録が完了しました。");
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("予期せぬエラー!!");
      }
    }
  };
  // 全データ閲覧
  const showRecord = () => {
    console.log("**全データ**");
    entries.forEach((entry, index) => {
      console.log(
        `#${index + 1} [${categoryLabels[entry.category]}] ${entry.type === "expense" ? -entry.amount : entry.amount}円 (${entry.memo ?? "メモ無し"})`,
      );
    });
  };

  // 集計表示
  const showTotal = () => {
    const totalIncome = entries
      .filter((entry) => entry.type === "income")
      .reduce((sum, r) => sum + r.amount, 0);
    const totalExpense = entries
      .filter((entry) => entry.type === "expense")
      .reduce((sum, r) => sum + r.amount, 0);
    console.log(`
    --- 集計 ---
    収入合計: ${totalIncome} 円
    支出合計: ${totalExpense} 円
    残高:     ${totalIncome - totalExpense} 円
`);
  };

  // カテゴリ別集計
  const showTotalByCategory = () => {
    const salaryTotal = totalByCategory(entries, "salary");

    const foodTotal = totalByCategory(entries, "food");

    const houseHoldTotal = totalByCategory(entries, "household");

    const transportTotal = totalByCategory(entries, "transport");

    console.log(`
    --- カテゴリ別集計 ---
    給料: ${salaryTotal} 円
    食費: ${foodTotal} 円
    日用品: ${houseHoldTotal} 円
    交通費: ${transportTotal} 円`);
  };

  while (running) {
    console.log(`
  === 簡易家計簿 ===
  1: 記録を追加
  2: 一覧表示
  3: 集計（収入・支出・残高）
  4: カテゴリ別集計
  5: 終了
  `);

    const menuSelect = await ask("番号を入力してください: ");

    switch (Number(menuSelect)) {
      case 1:
        await addRecord();
        break;
      case 2:
        showRecord();
        break;
      case 3:
        showTotal();
        break;
      case 4:
        showTotalByCategory();
        break;
      case 5:
        running = false;
        console.log("アプリケーションを終了します。");
        rl.close();
        break;
      default:
        console.log("1〜5で選んでください");
    }
  }
};

main();
