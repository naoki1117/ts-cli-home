import { describe, it, expect } from "vitest";
import {
  type Entry,
  typeValidation,
  categoryValidation,
  amountValidation,
  totalByCategory,
} from "./ledger.js";

// ================= typeValidation =================
describe("typeValidation", () => {
  it("income / expense をそのまま受け付ける", () => {
    expect(typeValidation("income")).toBe("income");
    expect(typeValidation("expense")).toBe("expense");
  });

  it("番号 1 / 2 を種別に変換する", () => {
    expect(typeValidation("1")).toBe("income");
    expect(typeValidation("2")).toBe("expense");
  });

  it("前後の空白は取り除かれる", () => {
    expect(typeValidation("  expense  ")).toBe("expense");
  });

  it("関係ない文字・空欄・範囲外の番号はエラーになる", () => {
    expect(() => typeValidation("abc")).toThrow();
    expect(() => typeValidation("")).toThrow();
    expect(() => typeValidation("3")).toThrow();
  });

  it("大文字は受け付けない（今の仕様）", () => {
    expect(() => typeValidation("INCOME")).toThrow();
  });
});

// ================= categoryValidation =================
describe("categoryValidation", () => {
  it("カテゴリ名をそのまま受け付ける", () => {
    expect(categoryValidation("food")).toBe("food");
    expect(categoryValidation("transport")).toBe("transport");
  });

  it("番号 1〜4 をカテゴリに変換する", () => {
    expect(categoryValidation("1")).toBe("salary");
    expect(categoryValidation("2")).toBe("food");
    expect(categoryValidation("3")).toBe("household");
    expect(categoryValidation("4")).toBe("transport");
  });

  it("存在しないカテゴリ・範囲外の番号はエラーになる", () => {
    expect(() => categoryValidation("hobby")).toThrow();
    expect(() => categoryValidation("5")).toThrow();
    expect(() => categoryValidation("")).toThrow();
  });

  it("エラーメッセージに選択肢が書かれている", () => {
    expect(() => categoryValidation("hobby")).toThrow(/salary/);
  });
});

// ================= amountValidation =================
describe("amountValidation", () => {
  it("正の整数を数値にして返す", () => {
    expect(amountValidation("1200")).toBe(1200);
    expect(amountValidation(" 500 ")).toBe(500);
  });

  it("0・マイナス・小数はエラーになる", () => {
    expect(() => amountValidation("0")).toThrow();
    expect(() => amountValidation("-5")).toThrow();
    expect(() => amountValidation("1.5")).toThrow();
  });

  it("数字でない文字・空欄・空白だけはエラーになる", () => {
    expect(() => amountValidation("abc")).toThrow();
    expect(() => amountValidation("")).toThrow();
    expect(() => amountValidation("   ")).toThrow();
  });

  it("16進数・指数表記はエラーになる", () => {
    expect(() => amountValidation("0x10")).toThrow();
    expect(() => amountValidation("1e3")).toThrow();
  });
});

// ================= totalByCategory =================
describe("totalByCategory", () => {
  const entries: Entry[] = [
    { id: "1", type: "income", category: "salary", amount: 250000 },
    { id: "2", type: "expense", category: "food", amount: 12000 },
    { id: "3", type: "expense", category: "food", amount: 3000 },
    { id: "4", type: "expense", category: "transport", amount: 12000 },
  ];

  it("収入はプラスで合計される", () => {
    expect(totalByCategory(entries, "salary")).toBe(250000);
  });

  it("同じカテゴリの支出はマイナスで合算される", () => {
    expect(totalByCategory(entries, "food")).toBe(-15000);
  });

  it("記録がないカテゴリは 0 になる", () => {
    expect(totalByCategory(entries, "household")).toBe(0);
  });

  it("空の配列でも 0 になる", () => {
    expect(totalByCategory([], "food")).toBe(0);
  });
});
