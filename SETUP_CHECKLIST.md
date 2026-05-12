# セットアップチェックリスト

このチェックリストに従って、アプリをデプロイし、運用を開始してください。

## 📋 事前準備フェーズ（15分）

- [ ] Google Cloud アカウントを作成 / ログイン
- [ ] Firebase アカウントを作成 / ログイン
- [ ] Vercel アカウントを作成 / ログイン（GitHub 連携）
- [ ] テキストエディタまたは Vercel ダッシュボードを開く

## 🔑 認証情報の取得フェーズ（20分）

### Google Gemini API

- [ ] Google Cloud Console を開く
- [ ] 新しいプロジェクトを作成
- [ ] Generative AI API を有効化
- [ ] API キーを生成
- [ ] **API キーをコピー** → メモ帳に貼り付け

### Firebase

- [ ] Firebase Console を開く
- [ ] 新しいプロジェクトを作成
- [ ] Realtime Database を作成（テストモード、asia-northeast1）
- [ ] サービスアカウントキー（JSON）をダウンロード
- [ ] JSON から以下をコピー：
  - [ ] `project_id`
  - [ ] `private_key`
  - [ ] `client_email`

### 教員パスワードの決定

- [ ] 安全なパスワードを決定（例：`SecurePass2024!@#`）
- [ ] メモに記録

## 🚀 GitHub へのプッシュフェーズ（5分）

```bash
# リポジトリを初期化（未実行の場合）
git init
git add .
git commit -m "Initial commit: English Tutor App"

# GitHub にプッシュ
git remote add origin https://github.com/YOUR_USERNAME/english-tutor-app.git
git push -u origin main
```

- [ ] GitHub にリポジトリを作成
- [ ] コードをプッシュ

## 🌐 Vercel デプロイフェーズ（10分）

### Vercel ダッシュボードで

1. [ ] Dashboard にアクセス → 「Add New...」 → 「Project」
2. [ ] GitHub リポジトリを選択（`english-tutor-app`）
3. [ ] 「Import」をクリック

### 環境変数の設定

Vercel Project Settings → Environment Variables で以下を追加：

| キー | 値 | 確認 |
|------|-----|------|
| `GOOGLE_API_KEY` | [Google API キー] | [ ] |
| `FIREBASE_PROJECT_ID` | [Firebase project_id] | [ ] |
| `FIREBASE_PRIVATE_KEY` | [Firebase private_key] | [ ] |
| `FIREBASE_CLIENT_EMAIL` | [Firebase client_email] | [ ] |
| `TEACHER_TOKEN` | [決定したパスワード] | [ ] |

⚠️ **重要**: `FIREBASE_PRIVATE_KEY` の改行は `\n` のままテキストで入力

- [ ] すべての環境変数を入力
- [ ] デプロイ完了を確認（1-2分）
- [ ] Production URL をコピー（例：`https://english-tutor-app-abc123.vercel.app`）

## 📝 生徒 ID の配布フェーズ（5分）

```bash
# student_ids.csv が既に作成されています
# C:\Users\nnoji\Desktop\english-tutor-app\student_ids.csv
```

- [ ] `student_ids.csv` を確認
- [ ] 79 個の ID（STU001 〜 STU079）が生成されている
- [ ] 印刷またはデジタルで生徒に配布

## ✅ テストフェーズ（10分）

### 生徒向けテスト

- [ ] 生徒用 URL を開く：`https://YOUR_VERCEL_URL/student.html`
- [ ] 適当な生徒 ID（例：STU001）でログイン
- [ ] テスト問題を入力（例：「I was reading a book when...の文法について」）
- [ ] AI 先生の応答を確認
- [ ] 応答が表示される ✓

### 教員向けテスト

- [ ] 教員用 URL を開く：`https://YOUR_VERCEL_URL/teacher.html`
- [ ] 教員パスワード（TEACHER_TOKEN）を入力
- [ ] ダッシュボードが表示される ✓
- [ ] テストした生徒 ID が表示される ✓

## 📊 本格運用フェーズ

### 1週間前

- [ ] 全生徒に生徒 ID を配布
- [ ] 生徒用 URL をアナウンス
- [ ] 簡単な使い方を説明

### 運用開始

- [ ] 生徒が実際に問題を質問し始める
- [ ] 教員用ダッシュボードで進捗を監視
- [ ] 質問数の推移を確認

### 月1回の確認

- [ ] [ ] Vercel の使用量を確認（API 呼び出し数）
- [ ] [ ] Firebase の使用量を確認（読み書き回数）
- [ ] [ ] 月額費用の実績を確認（想定：¥2,000～¥3,000）

## 🔧 トラブルシューティング時のチェック

### アプリが表示されない

- [ ] `https://YOUR_VERCEL_URL/student.html` にアクセス可能か確認
- [ ] Vercel ダッシュボードでデプロイステータスを確認
- [ ] Environment Variables がすべて設定されているか確認

### AI 先生が応答しない

- [ ] Google API キーが有効か確認
- [ ] Google Cloud Console で API の有効化を確認
- [ ] API キーに使用制限がないか確認

### 教員ログインできない

- [ ] パスワード（TEACHER_TOKEN）を正しく入力しているか確認
- [ ] Vercel Environment Variables で設定値を確認

### Firebase エラー

- [ ] Firebase Realtime Database がテストモードで作動しているか確認
- [ ] Firebase の認証情報（project_id, private_key, client_email）が正しいか確認

## 📞 サポート連絡先

問題が発生した場合：

1. **Vercel**: https://vercel.com/support
2. **Google Cloud**: https://cloud.google.com/support
3. **Firebase**: https://firebase.google.com/support

---

## ✨ セットアップ完了

すべてのチェックが完了したら、**本格運用を開始できます！** 🎉

79名の生徒が、このアプリを通じて英語学習をサポートされます。頑張ってください！
