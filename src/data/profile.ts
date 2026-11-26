import householdBudgetImage from "@/assets/works/household-budget.png";
import typingGameImage from "@/assets/works/typing-game.png";
import type { StaticImageData } from "next/image";

export const profile = {
  name: "Tomomi",
  role: "Web Engineer",
  lead: "Laravel / Nuxt.js / Next.js でのWebアプリケーション開発経験がある、フルスタック志向のWebエンジニアです。",
  githubUrl: "https://github.com/kttmm717",
  about: [
    "スーパーマーケットの部門運営を経て、Webエンジニアに転身しました。教育関連サービスのWebアプリケーション開発で、申請機能・入退室機能・ダッシュボードなどの開発と改修を担当し、既存アプリケーションを Next.js / React に移行するリプレイスプロジェクトにも参画しました。",
    "前職では売上・予算管理や販売計画の立案、従業員のシフト管理と作業指示を担当していました。目標から逆算して計画を立て、周りと連携しながら進める姿勢は、開発の現場でも大切にしています。",
    "現在は、フロントエンドからバックエンドまで一貫して開発できる環境で、新しい挑戦の場を探しています。",
  ],
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Nuxt.js", "HTML5", "CSS3", "SCSS"],
  },
  {
    title: "Backend / Database",
    items: ["PHP", "Laravel", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Docker", "Git", "GitHub", "Bitbucket", "Claude Code"],
  },
];

export const developmentAreas = [
  "フロントエンド開発",
  "バックエンド開発",
  "API連携",
  "既存システムの改修",
  "リプレイス",
  "テスト・動作確認・不具合修正",
];

export type Experience = {
  role: string;
  title: string;
  description: string;
  tasks: string[];
  tags?: string[];
};

export const experiences: Experience[] = [
  {
    role: "Webエンジニア",
    title: "自社開発サービスの既存アプリケーションのリプレイス",
    description: "既存アプリケーションを Next.js / React へ移行するプロジェクトに参画。",
    tasks: ["画面の移行", "コンポーネントの作成", "API連携", "バックエンドの開発・改修", "テスト・動作確認"],
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    role: "Webエンジニア",
    title: "教育関連サービスのWebアプリケーション開発",
    description: "Laravel（PHP）、Nuxt.js、TypeScript を用いたWebアプリケーションの開発・改修を担当。",
    tasks: [
      "各種申請機能の開発・改修",
      "入退室機能の開発・改修",
      "日次CSVエクスポート機能の開発・改修",
      "ダッシュボードの開発・改修",
      "API連携",
      "テスト・動作確認・不具合修正",
    ],
    tags: ["Laravel", "PHP", "Nuxt.js", "TypeScript"],
  },
  {
    role: "前職",
    title: "スーパーマーケットの部門運営",
    description:
      "加工食品・住居関連部門にて、部門運営と従業員の管理を担当。売上目標の達成に向けた販売計画を立案し、従業員と連携しながら部門を運営しました。",
    tasks: [
      "部門の売上管理・予算管理",
      "販売計画書の作成",
      "特売商品の発注",
      "従業員のシフト管理、作業割当表の作成",
      "販売計画に基づく作業指示と進行管理",
    ],
  },
];

export type Work = {
  title: string;
  description: string;
  points: string[];
  image: StaticImageData;
  tags: string[];
  demoUrl: string;
  codeUrl: string;
  note?: string; // デモアカウントなど、見る人への補足
};

export const works: Work[] = [
  {
    title: "家計簿アプリ",
    description: "収入・支出を記録して、月ごとの推移やカテゴリ別の支出をグラフで確認できる家計簿アプリです。",
    points: [
      "Next.js（App Router）と Laravel API を分けた構成で、ログイン機能とユーザーごとのデータ分離を実装",
      "認証トークンを httpOnly Cookie に保存し、API 呼び出しを Server Actions に集約して XSS に配慮",
      "集計 API とグラフをライブラリを使わずに自作し、色覚の多様性に配慮した配色を検証",
      "PHPUnit による Feature テストと、Vercel / Render / Neon へのデプロイ",
    ],
    image: householdBudgetImage,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Laravel", "PHP", "PostgreSQL"],
    demoUrl: "https://household-budget-one-mocha.vercel.app",
    codeUrl: "https://github.com/kttmm717/household-budget",
    note: "デモアカウント：demo@example.com / password（サーバーが休止中の場合、初回の表示に30秒ほどかかります）",
  },
  {
    title: "日本語タイピングゲーム",
    description: "60秒で何文字打てるかに挑戦する、ローマ字入力のタイピングゲームです。",
    points: [
      "shi / si のような綴りの揺れや「っ」「ん」の入力方法の違いに対応した判定ロジックを自作",
      "ロジックを React から切り離し、Vitest でテスト",
      "useReducer による状態管理と、時間がずれないタイマー",
    ],
    image: typingGameImage,
    tags: ["React", "TypeScript", "Vite", "Vitest"],
    demoUrl: "https://japanese-typing-game-pi.vercel.app",
    codeUrl: "https://github.com/kttmm717/japanese-typing-game",
  },
];
