This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## ディレクトリ構成

リポジトリ内の主なディレクトリ・ファイルの配置と役割です

```text
.
├── .github/
│   └── workflows/
│       └── nextjs.yml              # GitHub Pages へのビルド・デプロイ用 GitHub Actions
├── app/                            # Next.js App Router（ページ・レイアウト・ルート）
│   ├── blog/
│   │   ├── [slug]/
│   │   │   └── page.tsx            # ブログ記事詳細ページ (/blog/[slug])
│   │   ├── og/
│   │   │   └── [file]/
│   │   │       └── route.tsx       # 記事ごとの OGP/サムネイル PNG 静的生成 (/blog/og/[slug].png)
│   │   ├── layout.tsx              # ブログ共通レイアウト
│   │   └── page.tsx                # ブログ一覧ページ (/blog)
│   ├── join/
│   │   └── page.tsx                # Discord 招待リンクへのリダイレクト (/join)
│   ├── members/
│   │   └── page.tsx                # 運営メンバー一覧ページ (/members)
│   ├── privacy/
│   │   └── page.tsx                # プライバシーポリシー (/privacy)
│   ├── tos/
│   │   └── page.tsx                # サーバールール (/tos)
│   ├── globals.css
│   ├── layout.tsx                  # ルートレイアウト（フォント・メタデータ・Header/Footer）
│   ├── not-found.tsx               # 404 ページ
│   └── page.tsx                    # トップページ (/)
├── assets/
│   └── og-logo.png                 # ブログ OGP 画像生成で埋め込むロゴ画像
├── blog/                           # ブログ記事のMDX置き場
├── components/                     # React コンポーネント
│   ├── icon/                       # ブランドアイコン SVG コンポーネント
│   │   ├── discord.tsx
│   │   ├── github.tsx
│   │   └── x.tsx
│   ├── ui/
│   │   ├── alert-dialog.tsx
│   │   ├── button.tsx
│   │   ├── grainient.css
│   │   ├── grainient.tsx
│   │   ├── highlighter.tsx
│   │   └── join-button.tsx
│   ├── about-section.tsx           # トップページ About セクション
│   ├── activity-section.tsx        # トップページ 活動紹介セクション
│   ├── blog-author.tsx             # ブログ著者表示コンポーネント
│   ├── blog-list.tsx               # ブログ記事一覧（検索・タグ絞り込み）
│   ├── cta-section.tsx             # フッター上部のCTAセクション
│   ├── hero-section.tsx            # トップページ ヒーローセクション
│   ├── legal-page.tsx              # 規約系ページ共通レイアウト（privacy / tos）
│   ├── member-grid.tsx             # 運営メンバー一覧グリッド・カード
│   ├── site-footer.tsx             # 共通フッター
│   └── site-header.tsx             # 共通ヘッダー
├── lib/                            # データ定義・読み込みロジック・ユーティリティ
│   ├── blog.ts                     # blog/ の MDX 読み込み・frontmatter 検証・日付/画像 URL 処理
│   ├── members.ts                  # 運営メンバーのデータ定義
│   └── utils.ts                    # cn
├── public/                         # そのまま配信される静的ファイル
│   ├── assets/
│   │   └── logo.webp               # サイト用ロゴ画像
│   └── favicon.ico                 # ファビコン
├── AGENTS.md                       # AI エージェント向けルール
├── components.json                 # shadcn/ui 設定（パスエイリアス・レジストリ）
├── eslint.config.mjs               # ESLint 設定
├── mdx-components.tsx              # MDX要素のカスタム定義（ブログ用）
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── tsconfig.json
└── yarn.lock
```

### ブログ追加
`blog/` に `.mdx` ファイルを追加（frontmatter 必須: `title` / `date` / `author`、任意: `slug` / `description` / `thumbnail` / `tags` / `draft`）。
### 運営メンバーを追加・編集する
`lib/members.ts` の `members` 配列を変更する