# デプロイメントガイド

このアプリを Vercel でホストして、Chromebook から使用可能にするための手順です。

## 事前準備（5分程度）

### ステップ 1: Google Gemini API キーの取得

1. [Google Cloud Console](https://console.cloud.google.com/) を開く
2. 左上の「プロジェクトを選択」 → 「新しいプロジェクト」を作成
3. プロジェクト名：`english-tutor-app` など
4. ダッシュボードで「API とサービス」を検索
5. 「+ API とサービスを有効にする」をクリック
6. 「Generative AI API」を検索して有効化
7. 左メニュー「認証情報」 → 「+ 認証情報を作成」 → 「API キー」
8. **API キーをコピー**（あとで使用）

### ステップ 2: Firebase プロジェクトの作成

1. [Firebase Console](https://console.firebase.google.com/) を開く
2. 「プロジェクトを追加」をクリック
3. プロジェクト名：`english-tutor` など
4. 「続行」 → Google Analytics は「有効」のまま
5. 新しいプロジェクトを開く
6. 左メニュー「Realtime Database」
7. 「データベースを作成」
   - リージョン：`asia-northeast1`（日本）
   - セキュリティルール：「テストモード」
8. 左メニュー「プロジェクト設定」（歯車アイコン）
9. 「サービスアカウント」タブ → 「新しい秘密鍵を生成」
10. JSON ファイルがダウンロードされます

JSON ファイルから以下をコピー（あとで使用）：
- `"project_id": "..."`
- `"private_key": "..."`（**\n は改行として保持**）
- `"client_email": "..."`

### ステップ 3: Vercel アカウントの作成

1. [Vercel](https://vercel.com) にアクセス
2. GitHub / Google でサインアップ
3. メールを確認

---

## デプロイ手順（10分程度）

### ステップ 4: GitHub にリポジトリをプッシュ

```bash
cd /path/to/english-tutor-app

# Git を初期化
git init
git add .
git commit -m "Initial commit"

# GitHub にリポジトリを作成
# https://github.com/new で新しいリポジトリを作成してコピー
git remote add origin https://github.com/your-username/english-tutor-app.git
git branch -M main
git push -u origin main
```

### ステップ 5: Vercel でプロジェクトをインポート

1. [Vercel Dashboard](https://vercel.com/dashboard) を開く
2. 「Add New...」 → 「Project」をクリック
3. GitHub リポジトリを選択（`english-tutor-app`）
4. 「Import」をクリック

### ステップ 6: 環境変数を設定

Vercel の Project Settings で、以下の環境変数を追加：

| キー | 値 |
|------|-----|
| `GOOGLE_API_KEY` | ステップ 1 でコピーした API キー |
| `FIREBASE_PROJECT_ID` | JSON ファイルの `project_id` |
| `FIREBASE_PRIVATE_KEY` | JSON ファイルの `private_key`（**改行は \n として記入**） |
| `FIREBASE_CLIENT_EMAIL` | JSON ファイルの `client_email` |
| `TEACHER_TOKEN` | 教員用パスワード（例：`teacher123!@#`） |

**⚠️ FIREBASE_PRIVATE_KEY の改行について：**

JSON の `private_key` は以下のような形式です：
```
"-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBA....\n-----END RSA PRIVATE KEY-----\n"
```

Vercel に入力する際は、`\n` をそのままテキストとして入力してください（改行コードに変換しないこと）。

### ステップ 7: デプロイ完了

Vercel が自動的にデプロイします（1-2分）。

完了後、URL が表示されます：
```
✓ Production: https://english-tutor-app.vercel.app
```

---

## 使用開始（すぐに使用可能）

### 生徒向けアクセス

```
https://your-vercel-app-url/student.html
```

### 教員向けアクセス

```
https://your-vercel-app-url/teacher.html
```

**教員ログインパスワード**: ステップ 6 で設定した `TEACHER_TOKEN`

---

## Firebase セキュリティルール（本番環境向け）

テストモード（現在）は 30 日後に自動的に読み取り専用になります。本番環境では以下のルールを設定してください：

Firebase Console → Realtime Database → ルール

```json
{
  "rules": {
    "sessions": {
      "$studentId": {
        ".read": "root.child('sessions').child($studentId).exists() || auth.uid == 'admin'",
        ".write": "$studentId == auth.uid",
        "$timestamp": {
          ".validate": "newData.hasChildren(['message', 'response', 'timestamp'])"
        }
      }
    }
  }
}
```

---

## トラブルシューティング

### エラー 1: `FIREBASE_PRIVATE_KEY` が無効

**原因**: 改行の形式が正しくない

**解決**:
1. JSON ファイルの `private_key` をコピー
2. Vercel でダブルクォートで囲む
3. `\n` はそのままテキストで入力

### エラー 2: Gemini API が応答しない

**原因**: API キーが無効または料金上限に達している

**解決**:
1. Google Cloud Console で API キーを確認
2. 料金設定で上限を確認

### エラ 3: Firebase に接続できない

**原因**: Firebase の認証情報が正しくない

**解決**:
1. Firebase Console でサービスアカウントキーを再生成
2. 環境変数を再入力

---

## 月額費用の最小化

- **Gemini API**: Prompt Caching を自動適用（約 50% 削減）
- **Firebase**: 無料ティア内で運用
- **Vercel**: 無料プラン（帯域幅 100GB/月）

**予想月額**: ¥2,000 ～ ¥3,000

---

## 次のステップ

1. 生徒 79 名に生徒 ID を配布（例：`STU001` 〜 `STU079`）
2. 教員向けパスワードを安全に保管
3. テスト期間中に動作確認
4. 本格運用開始

質問がある場合は、Vercel や Google Cloud のサポートにお問い合わせください。
