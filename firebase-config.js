/* =====================================================================
   firebase-config.js  –  YOUR Firebase project settings. Edit this file.

   HOW TO GET THESE VALUES
   1. Go to https://console.firebase.google.com and click "Add project".
   2. Inside the project click the web icon  </>  ("Add app"), give it a name.
   3. Firebase shows a "firebaseConfig" block. Copy each value into the
      matching line below (keep the quotes and the commas).
   4. Then, in the Firebase console, open  Build > Authentication > Get started
      and turn ON the sign-in methods you want: "Email/Password" and "Google".
   5. Still in Authentication, open  Settings > Authorized domains  and ADD
      your website address, for example:  your-name.github.io
      (If you test with VS Code Live Server, also add 127.0.0.1)

   IS IT SAFE TO PUT THIS ON GITHUB?  Yes. These values only identify your project;
   they are NOT passwords. What protects you is the "Authorized domains" list above.
   ===================================================================== */

export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID",
};
