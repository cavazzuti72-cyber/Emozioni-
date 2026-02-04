const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.addEmotion = functions.https.onCall(async (data, context) => {
  const { emotion, nuance, note, date, time } = data;
  const userId = context.auth?.uid || 'anonymous';

  const result = await admin.firestore().collection('users').doc(userId).collection('logs').add({
    emotion, nuance, note, date, time, timestamp: admin.firestore.FieldValue.serverTimestamp()
  });

  return { id: result.id };
});

exports.getStats = functions.https.onCall(async (data, context) => {
  const userId = context.auth?.uid || 'anonymous';
  const snapshot = await admin.firestore().collection('users').doc(userId).collection('logs').orderBy('timestamp', 'desc').limit(50).get();
  const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return { logs };
});
