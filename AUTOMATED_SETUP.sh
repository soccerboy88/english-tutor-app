#!/bin/bash

# 英語学習サポート Web アプリ - 自動セットアップスクリプト
# このスクリプトは、ローカルテスト環境を準備します

echo "🚀 英語学習サポート Web アプリ - 自動セットアップ開始"
echo ""

# Step 1: npm 依存パッケージのインストール確認
echo "✓ Step 1: npm パッケージの確認"
if [ -d "node_modules" ]; then
    echo "  → npm パッケージ既にインストール済み"
else
    echo "  → npm install を実行中..."
    npm install
fi

echo ""

# Step 2: .env ファイルの確認
echo "✓ Step 2: 環境変数ファイルの確認"
if [ -f ".env" ]; then
    echo "  → .env ファイルが存在します"
    echo "  → 現在の設定:"
    grep -E "GOOGLE_API_KEY|FIREBASE_PROJECT_ID|TEACHER_TOKEN" .env | head -3
else
    echo "  → .env ファイルを作成中..."
    cp .env.example .env
fi

echo ""

# Step 3: 生徒 ID リストの確認
echo "✓ Step 3: 生徒 ID リストの確認"
if [ -f "student_ids.csv" ]; then
    STUDENT_COUNT=$(wc -l < student_ids.csv)
    echo "  → student_ids.csv: $STUDENT_COUNT 行"
    echo "  → 最初の 5 個の ID:"
    head -6 student_ids.csv | tail -5
else
    echo "  → student_ids.csv を生成中..."
    node scripts/generate-student-ids.js 79
fi

echo ""

# Step 4: Git 状態の確認
echo "✓ Step 4: Git の状態確認"
if [ -d ".git" ]; then
    COMMIT_COUNT=$(git rev-list --all --count 2>/dev/null || echo "0")
    echo "  → Git リポジトリ: 初期化済み（$COMMIT_COUNT コミット）"
    git remote -v | grep origin
else
    echo "  → Git リポジトリが初期化されていません"
fi

echo ""

# Step 5: ローカルテストサーバーの情報表示
echo "✓ Step 5: ローカルテストサーバー情報"
echo ""
echo "📚 ローカルでテストする場合："
echo ""
echo "  1. npm run dev を実行"
echo "  2. ブラウザで以下にアクセス："
echo "     - 生徒用: http://localhost:3000/student.html"
echo "     - 教員用: http://localhost:3000/teacher.html"
echo ""

# Step 6: 本番デプロイメントへのガイド
echo "✓ Step 6: 本番デプロイメント"
echo ""
echo "🔑 本番運用に必要な認証情報："
echo ""
echo "  1. Google Gemini API キー"
echo "     - https://console.cloud.google.com/"
echo "     - API キーを .env の GOOGLE_API_KEY に設定"
echo ""
echo "  2. Firebase サービスアカウントキー"
echo "     - https://console.firebase.google.com/"
echo "     - JSON から 3 つの値を .env に設定："
echo "       * FIREBASE_PROJECT_ID"
echo "       * FIREBASE_PRIVATE_KEY"
echo "       * FIREBASE_CLIENT_EMAIL"
echo ""
echo "  3. Vercel へのデプロイ"
echo "     - GitHub リポジトリ: https://github.com/soccerboy88/english-tutor-app"
echo "     - Vercel: https://vercel.com/new"
echo ""

# Step 7: セットアップサマリー
echo "✓ Step 7: セットアップサマリー"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "セットアップ完了 ✅"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 プロジェクト概要："
echo "  - プロジェクト名: english-tutor-app"
echo "  - 対象生徒数: 79 名"
echo "  - GitHub: https://github.com/soccerboy88/english-tutor-app"
echo ""
echo "🎯 次のステップ："
echo "  1. YOUR_DEPLOYMENT_GUIDE.md を読む"
echo "  2. Google API キーを取得"
echo "  3. Firebase キーを取得"
echo "  4. Vercel でデプロイ"
echo ""
echo "💰 月額費用: ¥2,000～¥3,000"
echo ""
echo "🚀 準備完了！"
