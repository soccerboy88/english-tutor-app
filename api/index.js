const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getStudentResponse } = require('../src/gemini');
const { saveStudentSession, getStudentHistory, getTeacherDashboard } = require('../src/firebase');

const app = express();

app.use(cors());
app.use(express.json());

// ヘルスチェック
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 生徒からの質問を処理
app.post('/api/ask', async (req, res) => {
  try {
    const { studentId, message, sessionHistory } = req.body;

    if (!studentId || !message) {
      return res.status(400).json({ error: '生徒IDとメッセージが必要です' });
    }

    // Gemini APIで応答を生成
    const geminiResult = await getStudentResponse(message, sessionHistory || []);

    if (!geminiResult.success) {
      return res.status(500).json({ error: 'APIエラー: ' + geminiResult.error });
    }

    // Firebase に履歴を保存
    await saveStudentSession(studentId, message, geminiResult.response);

    res.json({
      success: true,
      response: geminiResult.response,
      tokens: geminiResult.tokens,
    });
  } catch (error) {
    console.error('Error in /api/ask:', error);
    res.status(500).json({ error: error.message });
  }
});

// 生徒の履歴を取得
app.get('/api/student/:studentId/history', async (req, res) => {
  try {
    const { studentId } = req.params;
    const result = await getStudentHistory(studentId);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result);
  } catch (error) {
    console.error('Error in /api/student/history:', error);
    res.status(500).json({ error: error.message });
  }
});

// 教員用ダッシュボード（簡易認証）
app.get('/api/teacher/dashboard/:token', async (req, res) => {
  try {
    const { token } = req.params;

    // 簡易的なトークン検証（本番環境では改善が必要）
    if (token !== process.env.TEACHER_TOKEN) {
      return res.status(401).json({ error: '認証エラー' });
    }

    const result = await getTeacherDashboard();

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result);
  } catch (error) {
    console.error('Error in /api/teacher/dashboard:', error);
    res.status(500).json({ error: error.message });
  }
});

// 静的ファイルの提供
app.use(express.static('public'));

module.exports = app;
