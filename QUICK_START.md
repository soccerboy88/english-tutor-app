# 🚀 クイックスタート

アプリがローカルで完全に準備できました。以下の手順で **Vercel へデプロイ** してください。

---

## ✅ 完了した手続き

- ✓ プロジェクト構造の作成
- ✓ API サーバー（Express）の実装
- ✓ 生徒向け UI（HTML/CSS）の実装
- ✓ 教員用管理画面の実装
- ✓ Gemini API 連携の実装
- ✓ Firebase データベース連携の実装
- ✓ .env ファイルの作成（**ダミー認証情報**）
- ✓ Git リポジトリの初期化
- ✓ 79 名の生徒 ID 生成（STU001～STU079）

---

## 🔧 ローカルテスト（オプション）

```bash
npm install  # 依存パッケージをインストール
npm run dev  # ローカル開発サーバーを起動
```

ブラウザで開く：
- 生徒用：http://localhost:3000/student.html
- 教員用：http://localhost:3000/teacher.html

**注意**: ダミー認証情報のため、AI 応答は動作しません（本物の認証情報に置き換えが必要）

---

## 📋 本番デプロイメント手順（重要）

### ステップ 1: GitHub にリポジトリを作成

1. [GitHub](https://github.com/new) で新しいリポジトリを作成
   - リポジトリ名：`english-tutor-app`
   - Public に設定
   - 説明：`AI-powered English learning support app for 79 junior high students`

2. リポジトリ URL をコピー（例：`https://github.com/YOUR_USERNAME/english-tutor-app.git`）

### ステップ 2: GitHub に現在のコードをプッシュ

```bash
git remote add origin https://github.com/YOUR_USERNAME/english-tutor-app.git
git branch -M main
git push -u origin main
```

### ステップ 3: Google Cloud で Gemini API キーを取得

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 新しいプロジェクトを作成（プロジェクト名：`english-tutor`）
3. Generative AI API を有効化
4. 左メニュー「認証情報」→ 「+ 認証情報を作成」→ 「API キー」
5. **API キーをメモ帳にコピー**

```
取得した API キー: AIza... (この文字列)
```

### ステップ 4: Firebase でサービスアカウントキーを取得

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. 新しいプロジェクトを作成（プロジェクト名：`english-tutor`）
3. Realtime Database を作成
   - ロケーション：`asia-northeast1`（日本）
   - ルール：テストモード

4. 左メニュー「プロジェクト設定」（歯車アイコン）
5. 「サービスアカウント」タブ
6. 「新しい秘密鍵を生成」をクリック → JSON ファイルをダウンロード

**JSON から以下の 3 つをメモ帳にコピー：**

```
project_id: "xxxxxxxx-xxxx-xxxx-xxxx"
private_key: "-----BEGIN RSA PRIVATE KEY-----\n....\n-----END RSA PRIVATE KEY-----\n"
client_email: "firebase-adminsdk-xxxxx@xxxxxxxx.iam.gserviceaccount.com"
```

### ステップ 5: Vercel にログイン＆プロジェクトをインポート

1. [Vercel](https://vercel.com) にアクセス（GitHub でログイン）
2. ダッシュボード → 「Add New...」 → 「Project」
3. GitHub リポジトリ `english-tutor-app` を選択
4. 「Import」をクリック

### ステップ 6: Vercel で環境変数を設定

Vercel のプロジェクト設定で「Environment Variables」を開き、以下を追加：

| キー | 値 |
|------|-----|
| `GOOGLE_API_KEY` | **ステップ 3 でコピーした API キー** |
| `FIREBASE_PROJECT_ID` | **ステップ 4 の project_id** |
| `FIREBASE_PRIVATE_KEY` | **ステップ 4 の private_key** |
| `FIREBASE_CLIENT_EMAIL` | **ステップ 4 の client_email** |
| `TEACHER_TOKEN` | `EnglishTutor2024!@#Demo` またはあなたが決めたパスワード |

⚠️ **重要**: `FIREBASE_PRIVATE_KEY` の改行は `\n` のままテキストで入力（改行に変換しない）

### ステップ 7: デプロイ完了を確認

Vercel が自動的にデプロイします（1-2 分）。

完了したら、以下の URL が表示されます：
```
✓ Production: https://english-tutor-app-XXXXX.vercel.app
```

---

## 🎯 デプロイ完了後

### 生徒用 URL
```
https://english-tutor-app-XXXXX.vercel.app/student.html
```

### 教員用 URL
```
https://english-tutor-app-XXXXX.vercel.app/teacher.html
```

---

## 📝 生徒への配布物

1. **生徒 ID リスト** → `student_ids.csv`
   - STU001 ～ STU079 を印刷またはデジタル配布

2. **生徒用 URL**
   - Chromebook でアクセス可能なリンク

3. **簡単な使い方ガイド**
   - ID を入力してログイン
   - 英語の問題をテキストで入力
   - AI 先生の説明に従って学習

---

## 🔐 セキュリティ設定（本番用）

### Firebase Realtime Database のルール

本格運用前に、Firebase Console で以下のルールを設定してください：

```json
{
  "rules": {
    "sessions": {
      "$studentId": {
        ".read": "$studentId == auth.uid || root.child('admin').child(auth.uid).exists()",
        ".write": "$studentId == auth.uid",
        "$timestamp": {
          ".validate": "newData.hasChildren(['message', 'response', 'timestamp'])"
        }
      }
    }
  }
}
```

### 教員パスワード

Vercel の `TEACHER_TOKEN` を強力なパスワードに変更：
- 例：`SecurePass2024!@#xyz123`

---

## 💰 月額費用の確認

デプロイ後、1 週間程度の使用データから月額費用を概算できます。

Vercel ダッシュボード → プロジェクト → Settings で確認：
- API 呼び出し回数
- データベース読み書き数

**予想**: ¥2,000～¥3,000/月

---

## ❓ トラブルシューティング

### 問題: アプリが表示されない

→ Vercel ダッシュボードでデプロイステータスを確認

### 問題: AI 先生が応答しない

→ Google API キーが正しいか、Generative AI API が有効か確認

### 問題: 教員ログインできない

→ `TEACHER_TOKEN` が正しく設定されているか確認

---

## ✨ 準備完了！

これで全ての準備が整いました。上記の手順に従ってデプロイしてください。

**質問があれば、いつでもお知らせください！** 🚀
