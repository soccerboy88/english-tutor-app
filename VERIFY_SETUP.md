# ✅ セットアップ検証

このファイルを使用して、セットアップが正しく完了しているか確認してください。

---

## 📂 ファイル構成の確認

```bash
# プロジェクトディレクトリで実行
ls -la
```

以下のファイルが存在することを確認：

- [ ] `.env` — 環境変数ファイル
- [ ] `.gitignore` — Git 無視ファイル
- [ ] `package.json` — npm パッケージ設定
- [ ] `vercel.json` — Vercel デプロイ設定
- [ ] `api/index.js` — Express サーバー
- [ ] `public/student.html` — 生徒用 UI
- [ ] `public/teacher.html` — 教員用管理画面
- [ ] `src/gemini.js` — Gemini API 連携
- [ ] `src/firebase.js` — Firebase 連携
- [ ] `student_ids.csv` — 生徒 ID リスト

---

## 🔧 npm パッケージの確認

```bash
npm list --depth=0
```

以下のパッケージがインストールされていることを確認：

- [ ] `express` — Web フレームワーク
- [ ] `@google/generative-ai` — Gemini API
- [ ] `firebase-admin` — Firebase 管理 SDK
- [ ] `cors` — CORS ミドルウェア
- [ ] `dotenv` — 環境変数管理

---

## 🌐 API エンドポイントの確認

`api/index.js` に以下のエンドポイントが存在することを確認：

- [ ] `POST /api/ask` — 生徒の質問に応答
- [ ] `GET /api/student/:studentId/history` — 生徒の履歴取得
- [ ] `GET /api/teacher/dashboard/:token` — 教員ダッシュボード
- [ ] `GET /api/health` — ヘルスチェック
- [ ] `GET /*` — 静的ファイル提供

---

## 📄 HTML ファイルの確認

### student.html

```bash
grep -c "生徒ID" public/student.html
```

以下の要素が含まれていることを確認：

- [ ] ログイン画面
- [ ] チャット履歴表示
- [ ] メッセージ入力フォーム
- [ ] 送信ボタン
- [ ] セッション履歴リスト

### teacher.html

以下の要素が含まれていることを確認：

- [ ] ログイン画面（パスワード入力）
- [ ] ダッシュボード（統計表示）
- [ ] 生徒テーブル
- [ ] 検索機能
- [ ] 自動更新機能

---

## 🔐 環境変数の確認

```bash
cat .env | grep -v "^#"
```

以下の環境変数が設定されていることを確認：

- [ ] `GOOGLE_API_KEY`
- [ ] `FIREBASE_PROJECT_ID`
- [ ] `FIREBASE_PRIVATE_KEY`
- [ ] `FIREBASE_CLIENT_EMAIL`
- [ ] `TEACHER_TOKEN`

---

## 📊 生徒 ID リストの確認

```bash
wc -l student_ids.csv
head -10 student_ids.csv
tail -5 student_ids.csv
```

以下を確認：

- [ ] `student_ids.csv` に 80 行（ヘッダー + 79 個の ID）存在
- [ ] 最初の ID: `STU001`
- [ ] 最後の ID: `STU079`
- [ ] すべて `STUxxx` 形式

---

## 🔄 Git 設定の確認

```bash
git status
git log --oneline | head -3
```

以下を確認：

- [ ] Git リポジトリが初期化されている
- [ ] 初期コミット（`Initial commit: English Tutor App...`）が存在
- [ ] すべてのファイルがコミットされている

---

## 🚀 Vercel デプロイ前のチェック

### GitHub にプッシュする前に確認

```bash
git remote -v
```

以下を確認：

- [ ] リモート URL が正しい（`https://github.com/YOUR_USERNAME/english-tutor-app.git`）

### デプロイ後に確認

```bash
# Vercel のデプロイ URL
# https://english-tutor-app-XXXXX.vercel.app
```

以下の URL が動作すること：

- [ ] `https://english-tutor-app-XXXXX.vercel.app/api/health` → `{"status":"ok",...}`
- [ ] `https://english-tutor-app-XXXXX.vercel.app/student.html` → 生徒ログイン画面
- [ ] `https://english-tutor-app-XXXXX.vercel.app/teacher.html` → 教員ログイン画面

---

## 💻 ローカルテスト（オプション）

```bash
npm install
npm run dev
```

以下を確認：

- [ ] サーバーが起動する（Port 3000）
- [ ] `http://localhost:3000/student.html` にアクセス可能
- [ ] `http://localhost:3000/teacher.html` にアクセス可能

---

## 📱 Chromebook での動作確認

Chromebook または同様のブラウザで以下を確認：

- [ ] 生徒用 URL がアクセス可能
- [ ] 教員用 URL がアクセス可能
- [ ] ログイン画面が正しく表示される
- [ ] UI が適切にレスポンシブ表示される

---

## ✅ 最終チェック

すべてのチェックボックスをチェックしたら、デプロイ準備完了です！

**次のステップ: `QUICK_START.md` に従ってデプロイしてください。** 🚀
