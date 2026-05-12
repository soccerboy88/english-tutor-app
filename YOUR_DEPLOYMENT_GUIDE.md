# 🚀 あなた専用デプロイメントガイド

GitHub リポジトリの作成が完了しました！

**リポジトリ URL**: https://github.com/soccerboy88/english-tutor-app

---

## 📋 残りの手続き（3 ステップ）

### ✅ ステップ 1: Google Gemini API キーを取得（5分）

以下のリンクにアクセス：
👉 https://console.cloud.google.com/

**手順**:
1. 「プロジェクトを選択」 → 「新しいプロジェクト」
2. プロジェクト名：`english-tutor`
3. 「API とサービス」を検索
4. 「+ API とサービスを有効にする」をクリック
5. 「Generative AI API」を検索して有効化
6. 左メニュー「認証情報」→ 「+ 認証情報を作成」→ 「API キー」
7. **API キー（AIza... で始まる長い文字列）をコピー**

📌 **取得した値を保存**:
```
GOOGLE_API_KEY = [ここに貼り付け]
```

---

### ✅ ステップ 2: Firebase サービスアカウントキーを取得（10分）

以下のリンクにアクセス：
👉 https://console.firebase.google.com/

**手順**:
1. 「プロジェクトを追加」をクリック
2. プロジェクト名：`english-tutor`
3. Google Analytics は「有効」のまま
4. 左メニュー「Realtime Database」
5. 「データベースを作成」
   - リージョン：`asia-northeast1`（日本）
   - ルール：「テストモード」
6. 左メニュー「プロジェクト設定」（歯車アイコン）
7. 「サービスアカウント」タブ
8. 「新しい秘密鍵を生成」をクリック → JSON ファイルをダウンロード

📌 **JSON ファイルから 3 つの値をコピー**:
```
FIREBASE_PROJECT_ID = [ここに "project_id" の値を貼り付け]
FIREBASE_PRIVATE_KEY = [ここに "private_key" の値を貼り付け]
FIREBASE_CLIENT_EMAIL = [ここに "client_email" の値を貼り付け]
```

---

### ✅ ステップ 3: Vercel でデプロイ（10分）

以下のリンクにアクセス：
👉 https://vercel.com/new

**手順**:

1. **GitHub リポジトリをインポート**
   - 「Import Git Repository」をクリック
   - `soccerboy88/english-tutor-app` を選択
   - 「Import」をクリック

2. **環境変数を設定**
   
   以下の 5 つの環境変数を入力：

   | キー | 値 |
   |------|-----|
   | `GOOGLE_API_KEY` | ステップ 1 で取得した API キー |
   | `FIREBASE_PROJECT_ID` | ステップ 2 の project_id |
   | `FIREBASE_PRIVATE_KEY` | ステップ 2 の private_key |
   | `FIREBASE_CLIENT_EMAIL` | ステップ 2 の client_email |
   | `TEACHER_TOKEN` | `EnglishTutor2024!@#Demo` |

   ⚠️ **重要**: `FIREBASE_PRIVATE_KEY` の改行は `\n` のままテキストで入力してください

3. **デプロイを開始**
   - 「Deploy」をクリック
   - 1-2 分待つと、自動的にデプロイが完了します

4. **Production URL をメモ**
   ```
   https://english-tutor-app-XXXXX.vercel.app
   ```

---

## ✅ デプロイ完了の確認

### 生徒用 URL でテスト

```
https://english-tutor-app-XXXXX.vercel.app/student.html
```

- [ ] ページが表示される
- [ ] 「生徒ID」の入力欄が見える
- [ ] テスト ID（STU001）でログインできる

### 教員用 URL でテスト

```
https://english-tutor-app-XXXXX.vercel.app/teacher.html
```

- [ ] ページが表示される
- [ ] パスワード入力欄が見える
- [ ] パスワード `EnglishTutor2024!@#Demo` でログインできる

---

## 📚 生徒に配布する情報

デプロイが完了したら、以下を生徒に配布してください：

### 1. 生徒 ID リスト

ファイル: `student_ids.csv`

```
STU001, STU002, STU003, ..., STU079
```

### 2. 生徒用 URL

```
https://english-tutor-app-XXXXX.vercel.app/student.html
```

### 3. 簡単な使い方ガイド

```
【使い方】

1. URL にアクセス
2. 配布された生徒 ID を入力
3. 「ログイン」をクリック
4. わからない英語の問題をテキストで入力
5. AI 先生（チューター）の説明に従って学習

【質問例】
- 「I was reading a book when... の文法について教えてください」
- 「現在完了形と現在完了進行形の違いを説明してください」
```

---

## 🎯 最終チェックリスト

- [ ] GitHub リポジトリ: https://github.com/soccerboy88/english-tutor-app
- [ ] Gemini API キーを取得 ← **今やること**
- [ ] Firebase キーを取得 ← **今やること**
- [ ] Vercel でデプロイ ← **今やること**
- [ ] 生徒用 URL でテスト
- [ ] 教員用 URL でテスト
- [ ] 生徒に配布準備

---

## 📞 このあとの流れ

1. **今すぐ**: ステップ 1～3 を実行
2. **今週中**: デプロイ完了 + テスト
3. **来週**: 生徒に配布開始
4. **本運用**: 79名の生徒が英語学習を開始

---

## 💡 トラブルシューティング

### API キーが見つからない

→ Google Cloud Console で API キーを再度確認
   https://console.cloud.google.com/apis/credentials

### Vercel でのエラー

→ Environment Variables がすべて正しく入力されているか確認
   （特に `FIREBASE_PRIVATE_KEY` の改行は `\n` のままであること）

### デプロイ後 AI が応答しない

→ Gemini API キーが有効か確認
→ Google Cloud Console で Generative AI API が有効化されているか確認

---

## 🎉 準備完了！

すべての自動化が完了しました。

**次のステップ**: 上の 3 つのステップを順番に実行してください（合計 25 分）

ご不明な点があれば、いつでもお知らせください！ 🚀
