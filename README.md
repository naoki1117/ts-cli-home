# ts-cli-home

TypeScript で作った、ターミナルで動く簡易家計簿アプリです。

## できること

- 収入・支出の記録を追加（種別・カテゴリは番号でも入力できます）
- 記録の一覧表示
- 収入・支出・残高の集計
- カテゴリ別の集計

## 使っている技術

- TypeScript
- Node.js（readline/promises）
- Vitest（テスト）

## 実行のしかた

```bash
pnpm install
pnpm build
node dist/index.js
```

## テストのしかた

```bash
pnpm vitest run
```
