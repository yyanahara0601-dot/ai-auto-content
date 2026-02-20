# Content AI Auto-Flow (Prototype)

月10万円を自動で稼ぎ出すための、コンテンツ収集・生成システムのプロトタイプです。

## 機能
- **最新トレンド収集**: 特定のAIツールディレクトリから、今話題のツールを自動でスクレイピング。
- **AIコンテンツ生成**: スクレイピングしたデータを元に、SEO最適化したブログ記事とSNS (X) 投稿内容を自動生成。
- **ダッシュボード**: 収集したツールの一覧表示と、ワンクリックでのコンテンツ生成プレビュー。

## 技術スタック
- **Backend**: Node.js, Express, Puppeteer (Scraper)
- **Frontend**: React (Vite), Framer Motion, Lucide Icons
- **Design**: Premium Dark Mode with Glassmorphism

## 実行方法

### 1. バックエンドの起動
```bash
cd content-automation-system
npm install
node server.js
```
(http://localhost:3001 でサーバーが起動します)

### 2. フロントエンドの起動
別のターミナルで：
```bash
cd content-automation-system/frontend
npm install
npm run dev
```
(表示されたURL、通常は http://localhost:5173 をブラウザで開いてください)

## 今後の拡張（自動化の完成に向けて）
1. **API連携**: WordPress REST APIやX (Twitter) APIを連携し、ボタン一つで「即座に公開」できるようにします。
2. **自動定期実行**: GitHub ActionsやサーバーサイドのCronジョブを使って、毎日決まった時間に自動で「トレンド収集→生成→投稿」を回すように設定します。
3. **収益最適化**: 生成プロンプトをA/Bテストし、よりコンバージョン率（成約率）の高い文章構成へ自動進化させます。
