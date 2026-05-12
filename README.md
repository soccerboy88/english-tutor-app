# 英語学習サポート - Chromebook 対応 Web アプリ

高校入試に向けて学習する中学3年生をサポートする、AI チューター Web アプリケーションです。

## 機能

- **生徒用インターフェース**
  - ログイン機能（ID ベース、氏名なし）
  - AI チューター（Gemini API）との対話
  - 質問履歴の自動保存
  - 3段階の学習ステップ（確認 → ヒント → 推論促進）

- **教員用管理画面**
  - 全生徒の進捗管理
  - 質問数・最終活動時刻の確認
  - 生徒検索機能
  - 自動更新（30秒ごと）

## 技術スタック

- **フロントエンド**: HTML5, CSS3, Vanilla JavaScript
- **バックエンド**: Node.js + Express
- **AI**: Google Gemini API
- **データベース**: Firebase Realtime Database
- **ホスティング**: Vercel（無料）

## 必要な設定

### 1. Google Cloud / Gemini API の準備

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. Generative AI API を有効化
4. API キーを生成（「認証情報」 → 「APIキー」）

### 2. Firebase の準備

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. Realtime Database を有効化（テストモード）
4. サービスアカウントキーを生成
   - プロジェクト設定 → サービスアカウント → 新しい秘密鍵を生成
   - JSON ファイルから以下をコピー:
     - `project_id`
     - `private_key`
     - `client_email`

### 3. ローカル環境での設定

```bash
# .env ファイルを作成
cp .env.example .env
```

`.env` ファイルに以下を記入：

```
GOOGLE_API_KEY=your_google_api_key_here
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="your_firebase_private_key"
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
TEACHER_TOKEN=your_secure_password_here
```

## ローカル実行

```bash
# 依存パッケージをインストール
npm install

# ローカル開発サーバー起動
npm run dev

# ブラウザで開く
# 生徒用: http://localhost:3000/student.html
# 教員用: http://localhost:3000/teacher.html
```

## Vercel へのデプロイ

### 1. Vercel CLI のインストール

```bash
npm install -g vercel
```

### 2. Vercel にログイン＆デプロイ

```bash
vercel
```

### 3. 環境変数の設定

Vercel ダッシュボード → Project Settings → Environment Variables で以下を追加：

- `GOOGLE_API_KEY`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_PRIVATE_KEY`
- `FIREBASE_CLIENT_EMAIL`
- `TEACHER_TOKEN`

### 4. デプロイ完了

```
✓ Deployed to https://your-app.vercel.app
```

## 使用方法

### 生徒向け

1. `student.html` にアクセス
2. 生徒ID を入力してログイン
3. 英語の問題を入力して質問
4. AI チューターの 3段階ステップに従って学習

### 教員向け

1. `teacher.html` にアクセス
2. パスワード（TEACHER_TOKEN）を入力
3. 全生徒の進捗を確認
4. 生徒ID で検索可能

## 費用概算（月額）

- **Gemini API**: $15-30/月（使用量による）
- **Firebase**: 無料ティア内（読み書き回数制限有り）
- **Vercel**: 無料ティア

**予想月額**: 2,000 ～ 3,000 円程度

## セキュリティに関する注意

- 本番環境では教員パスワードを強力な値に設定してください
- Firebase Database のセキュリティルールを設定してください
- API キーを公開しないでください

## トラブルシューティング

### Gemini API エラー

```
Error: API rate limit exceeded
```

→ Google Cloud Console で使用料を確認し、API キーの制限を調整してください

### Firebase エラー

```
Error: Permission denied
```

→ Firebase Database のセキュリティルールを確認してください

### Vercel でのデプロイエラー

→ 環境変数がすべて設定されているか確認してください

## ファイル構成

```
english-tutor-app/
├── api/
│   └── index.js          # Express サーバー＆ API エンドポイント
├── public/
│   ├── student.html      # 生徒用UI
│   ├── teacher.html      # 教員用管理画面
│   └── styles.css        # 共通スタイル
├── src/
│   ├── gemini.js         # Gemini API 連携
│   ├── firebase.js       # Firebase 連携
│   └── utils.js          # ユーティリティ
├── .env.example          # 環境変数テンプレート
├── vercel.json           # Vercel デプロイ設定
└── package.json          # npm パッケージ設定
```

## ライセンス

MIT License

## サポート

問題が発生した場合は、コンソールのエラーメッセージを確認してください。
