// ⚠️ PENTING: Ganti nilai-nilai di bawah ini dengan kredensial Firebase Anda sendiri!
const firebaseConfig = {
  apiKey: "ISI_DENGAN_API_KEY_ANDA",
  authDomain: "ISI_DENGAN_AUTH_DOMAIN_ANDA",
  projectId: "ISI_DENGAN_PROJECT_ID_ANDA",
  storageBucket: "ISI_DENGAN_STORAGE_BUCKET_ANDA",
  messagingSenderId: "ISI_DENGAN_MESSAGING_SENDER_ID_ANDA",
  appId: "ISI_DENGAN_APP_ID_ANDA"
};

// Initialize Firebase
if (firebase.apps && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();
