const admin = require('firebase-admin');

// Firebase初期化
function initializeFirebase() {
  if (admin.apps.length > 0) {
    return admin.database();
  }

  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  };

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`,
  });

  return admin.database();
}

const db = initializeFirebase();

// 生徒セッションを保存
async function saveStudentSession(studentId, message, response) {
  try {
    const timestamp = Date.now();
    const sessionRef = db.ref(`sessions/${studentId}/${timestamp}`);
    await sessionRef.set({
      message,
      response,
      timestamp,
    });
    return { success: true };
  } catch (error) {
    console.error('Firebase save error:', error);
    return { success: false, error: error.message };
  }
}

// 生徒の履歴を取得
async function getStudentHistory(studentId, limit = 50) {
  try {
    const snapshot = await db.ref(`sessions/${studentId}`).limitToLast(limit).once('value');
    const data = snapshot.val() || {};
    return {
      success: true,
      sessions: Object.values(data).sort((a, b) => a.timestamp - b.timestamp),
    };
  } catch (error) {
    console.error('Firebase fetch error:', error);
    return { success: false, error: error.message };
  }
}

// 教員向け：全生徒の進捗を取得
async function getTeacherDashboard() {
  try {
    const snapshot = await db.ref('sessions').once('value');
    const allData = snapshot.val() || {};

    const dashboardData = Object.entries(allData).map(([studentId, sessions]) => {
      const sessionList = Object.values(sessions).sort((a, b) => a.timestamp - b.timestamp);
      const lastActivity = sessionList[sessionList.length - 1]?.timestamp || 0;

      return {
        studentId,
        sessionCount: sessionList.length,
        lastActivity,
        lastActivityDate: new Date(lastActivity).toLocaleString('ja-JP'),
      };
    });

    return {
      success: true,
      students: dashboardData.sort((a, b) => b.lastActivity - a.lastActivity),
    };
  } catch (error) {
    console.error('Firebase dashboard error:', error);
    return { success: false, error: error.message };
  }
}

module.exports = {
  saveStudentSession,
  getStudentHistory,
  getTeacherDashboard,
};
