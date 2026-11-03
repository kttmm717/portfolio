# Tomomi Portfolio

Webエンジニア Tomomi のポートフォリオサイトです。自己紹介・スキル・作品・経歴をまとめています。

**公開URL**: https://kttmm717-portfolio.vercel.app

## 使用技術

- Next.js（App Router、静的生成）
- React / TypeScript
- CSS Modules
- Vercel（ホスティング）

## 構成

```
src/
├── app/
│   ├── layout.tsx       フォント・メタデータ
│   ├── page.tsx         各セクションを並べるトップページ
│   └── globals.css      色・共通スタイル（ダークモード対応）
├── components/          セクションごとのコンポーネント
├── data/profile.ts      サイトに載せる内容（自己紹介・スキル・作品・経歴）
└── assets/works/        作品のスクリーンショット
```

掲載内容はすべて `src/data/profile.ts` にまとめているので、作品や経歴を追加するときはこのファイルを編集します。

## ローカルでの起動

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 本番用ビルド
```
