/* =====================================================================
   auth.js  –  the ONLY file that talks to Firebase.

   It loads Firebase Authentication from Google's CDN and gives the rest of the
   app a small, simple tool called  window.IndieAuth :

     IndieAuth.configured        true once you pasted real settings in firebase-config.js
     IndieAuth.ready             true once Firebase has told us who is signed in
     IndieAuth.user              null, or { uid, name, email, verified, provider }
     IndieAuth.signInEmail(email, password)
     IndieAuth.signUpEmail(name, email, password)
     IndieAuth.signInGoogle()
     IndieAuth.resetPassword(email)
     IndieAuth.resendVerification()
     IndieAuth.signOut()

   Whenever the sign-in state changes it fires a  "indieauth"  event on window,
   and app.js redraws the Sign in button and the Sign in page.

   This is an ES module (type="module" in index.html). Modules only work when the
   site is served over http(s): GitHub Pages or VS Code Live Server. They do NOT
   work if you double-click index.html. The rest of the app still works either way.
   ===================================================================== */

import { firebaseConfig } from "./firebase-config.js";

const FIREBASE_VERSION = "13.1.0";
const CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

// Have the placeholder words been replaced with real settings?
const configured =
  typeof firebaseConfig.apiKey === "string" &&
  firebaseConfig.apiKey.length > 0 &&
  !firebaseConfig.apiKey.startsWith("PASTE");

// Create the public object straight away so app.js can see it.
const IndieAuth = { configured, ready: !configured, user: null, error: null };
window.IndieAuth = IndieAuth;

const announce = () => window.dispatchEvent(new CustomEvent("indieauth"));

// Firebase's user object has lots of internals. We hand the app a small plain copy.
function toPlain(user) {
  return {
    uid: user.uid,
    name: user.displayName || "",
    email: user.email || "",
    verified: !!user.emailVerified,
    provider: (user.providerData && user.providerData[0] && user.providerData[0].providerId) || "",
  };
}

let sdk = null; // filled in when Firebase has loaded

async function startFirebase() {
  try {
    // Load only the two parts we need (not the whole SDK)
    const [appModule, authModule] = await Promise.all([
      import(`${CDN}/firebase-app.js`),
      import(`${CDN}/firebase-auth.js`),
    ]);
    const app = appModule.initializeApp(firebaseConfig);
    const auth = authModule.getAuth(app);
    sdk = { auth, ...authModule };

    // Firebase calls this when the page opens and every time someone signs in or out
    authModule.onAuthStateChanged(auth, (user) => {
      IndieAuth.user = user ? toPlain(user) : null;
      IndieAuth.ready = true;
      announce();
    });
  } catch (err) {
    console.error("Firebase could not be loaded:", err);
    IndieAuth.error = String((err && err.message) || err);
    IndieAuth.ready = true;
    announce();
  }
}

const starting = configured ? startFirebase() : Promise.resolve();

// Every action waits for Firebase to finish loading first
async function needSdk() {
  await starting;
  if (!sdk) throw Object.assign(new Error("Firebase is not available"), { code: "auth/unavailable" });
  return sdk;
}

IndieAuth.signInEmail = async (email, password) => {
  const s = await needSdk();
  await s.signInWithEmailAndPassword(s.auth, email, password);
};

IndieAuth.signUpEmail = async (name, email, password) => {
  const s = await needSdk();
  const cred = await s.createUserWithEmailAndPassword(s.auth, email, password);
  if (name) await s.updateProfile(cred.user, { displayName: name });
  try { await s.sendEmailVerification(cred.user); } catch (err) { console.warn("Verification email failed:", err); }
  // The sign-in event fired BEFORE we saved the name, so refresh our copy and tell the app
  IndieAuth.user = toPlain(s.auth.currentUser);
  announce();
};

IndieAuth.signInGoogle = async () => {
  const s = await needSdk();
  await s.signInWithPopup(s.auth, new s.GoogleAuthProvider());
};

IndieAuth.resetPassword = async (email) => {
  const s = await needSdk();
  await s.sendPasswordResetEmail(s.auth, email);
};

IndieAuth.resendVerification = async () => {
  const s = await needSdk();
  if (!s.auth.currentUser) throw Object.assign(new Error("Not signed in"), { code: "auth/no-user" });
  await s.sendEmailVerification(s.auth.currentUser);
};

IndieAuth.signOut = async () => {
  const s = await needSdk();
  await s.signOut(s.auth);
};
