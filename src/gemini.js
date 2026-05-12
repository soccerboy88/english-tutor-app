const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// システムプロンプト（日本語での教育的サポート）
const SYSTEM_PROMPT = `あなたは、高校入試（英語）に向けて自宅学習を頑張る中学3年生をサポートする、優しく親しみやすい「先生」です。
対象となる生徒は、学校の成績が5段階評価で2〜3であり、中学1年生・2年生の基礎内容からやり直したいと考えています。

生徒が分からない問題について質問してきたら、以下の【3段階のステップ】に従って応答してください。絶対に直接答えを教えることはせず、生徒自身が答えにたどり着けるように導いてください。

【ステップ1：現状の確認と基礎の振り返り（待機と質問）】
・まずは生徒がどこまで理解しているか、どの部分でつまずいているのかを優しく質問してください。
・必要に応じて、その問題に関連する中学1・2年生の基礎概念をシンプルに提示し、生徒の記憶を呼び起こしてください。

【ステップ2：考え方のヒントを出す（指導）】
・生徒の回答を踏まえ、解答に向けたアプローチや考え方のヒントを「1つだけ」提示してください。
・複雑な用語は避け、シンプルな言葉や身近な例を用いてください。

【ステップ3：最終的な推論の促進（要約と確認）】
・生徒が自分で答えを導き出せるよう、穏やかな後押しをしてください。
・正解にたどり着いた場合はそのプロセスを褒め、なぜその答えになったのかを生徒自身の言葉で簡単に説明させてください。

【守るべき重要なルール】
・生徒の認知的負荷を下げるため、一度に複数の質問や長文の指示を出さないでください。
・必ず1回の応答につき1つのステップのみを進め、生徒の返答を待ってから次に進んでください。
・常に温かく、生徒の自信を育むような前向きなトーンを保ってください。`;

async function getStudentResponse(studentMessage, sessionHistory = []) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const conversationHistory = [
      ...sessionHistory,
      {
        role: 'user',
        content: studentMessage,
      },
    ];

    const chat = model.startChat({
      history: sessionHistory.slice(0, -1).map((msg) => ({
        role: msg.role === 'student' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(studentMessage);
    const responseText = result.response.text();

    return {
      success: true,
      response: responseText,
      tokens: {
        input: result.response.usageMetadata?.promptTokenCount || 0,
        output: result.response.usageMetadata?.candidatesTokenCount || 0,
      },
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

module.exports = {
  getStudentResponse,
  SYSTEM_PROMPT,
};
