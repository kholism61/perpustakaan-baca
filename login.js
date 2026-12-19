import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updateProfile, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);
const form = $("authForm");
const message = $("message");
const nameField = $("nameField");
const submitButton = $("submitButton");
const toggleMode = $("toggleMode");
const signedIn = $("signedIn");
let isRegistering = false;
let justRegistered = false;
let auth;

function showMessage(text, success = false) {
  message.textContent = text;
  message.classList.toggle("success", success);
}

async function sendResetLink(email, button) {
  button.disabled = true;
  showMessage("Mengirim tautan reset kata sandi…");
  try {
    await sendPasswordResetEmail(auth, email);
    showMessage("Jika email terdaftar, tautan reset kata sandi akan dikirim. Periksa kotak masuk dan folder spam.", true);
  } catch (error) {
    showMessage(friendlyError(error));
  } finally {
    button.disabled = false;
  }
}

function friendlyError(error) {
  const messages = {
    "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk.",
    "auth/invalid-email": "Format email belum benar.",
    "auth/missing-email": "Masukkan email akun terlebih dahulu.",
    "auth/invalid-credential": "Email atau kata sandi salah.",
    "auth/weak-password": "Kata sandi minimal 6 karakter.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
    "auth/network-request-failed": "Koneksi bermasalah. Periksa internet lalu coba lagi.",
    "auth/operation-not-allowed": "Login Google belum aktif. Periksa Sign-in method di Firebase.",
    "auth/popup-closed-by-user": "Jendela login Google ditutup sebelum selesai.",
    "auth/unauthorized-domain": "Domain situs belum terdaftar di Firebase Authentication → Settings → Authorized domains."
  };
  return messages[error.code] || "Proses gagal. Periksa pengaturan Firebase dan coba lagi.";
}

try {
  if (firebaseConfig.apiKey.startsWith("REPLACE_") || firebaseConfig.appId.startsWith("REPLACE_")) {
    throw new Error("Lengkapi apiKey dan appId pada firebase-config.js dari Firebase Console.");
  }
  auth = getAuth(initializeApp(firebaseConfig));
  onAuthStateChanged(auth, (user) => {
    signedIn.hidden = !user;
    form.hidden = Boolean(user);
    document.querySelector(".signup-prompt").hidden = Boolean(user);
    document.querySelector(".divider").hidden = Boolean(user);
    $("googleLogin").hidden = Boolean(user);
    if (user) $("userEmail").textContent = user.email || "akun Google";
    if (user && !justRegistered) window.location.replace("beranda.html");
  });
} catch (error) {
  showMessage(error.message);
  form.querySelectorAll("input,button").forEach((el) => { el.disabled = true; });
  $("googleLogin").disabled = true;
}

toggleMode.addEventListener("click", () => {
  isRegistering = !isRegistering;
  nameField.hidden = !isRegistering;
  $("password").autocomplete = isRegistering ? "new-password" : "current-password";
  $("authTitle").textContent = isRegistering ? "Buat akun" : "Masuk ke akun";
  submitButton.textContent = isRegistering ? "Daftar" : "Masuk";
  $("signupLead").textContent = isRegistering ? "Sudah punya akun?" : "Belum punya akun?";
  toggleMode.textContent = isRegistering ? "Masuk sekarang" : "Daftar sekarang";
  showMessage("");
});

$("togglePassword").addEventListener("click", () => {
  const input = $("password");
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  $("togglePassword").setAttribute("aria-pressed", String(visible));
  $("togglePassword").setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!auth) return;
  submitButton.disabled = true;
  showMessage("");
  try {
    const email = $("email").value.trim();
    const password = $("password").value;
    if (isRegistering) {
      justRegistered = true;
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const displayName = $("displayName").value.trim();
      if (displayName) await updateProfile(credential.user, { displayName });
      await sendEmailVerification(credential.user);
      showMessage("Akun dibuat. Buka email untuk verifikasi sebelum upload buku.", true);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.replace("beranda.html");
    }
  } catch (error) {
    showMessage(friendlyError(error));
  } finally {
    submitButton.disabled = false;
  }
});

$("googleLogin").addEventListener("click", async () => {
  if (!auth) return;
  const button = $("googleLogin");
  button.disabled = true;
  showMessage("");
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
    window.location.replace("beranda.html");
  } catch (error) {
    showMessage(friendlyError(error));
  } finally {
    button.disabled = false;
  }
});

$("resetPassword").addEventListener("click", async () => {
  if (!auth) return;
  const emailInput = $("email");
  let email = emailInput.value.trim();
  if (!email) {
    email = window.prompt("Masukkan email akun untuk menerima tautan reset kata sandi:")?.trim() || "";
    if (!email) return;
    emailInput.value = email;
  }
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    emailInput.focus();
    return;
  }

  await sendResetLink(email, $("resetPassword"));
});

$("resetSignedIn").addEventListener("click", async () => {
  const email = auth?.currentUser?.email;
  if (!email) {
    showMessage("Akun ini tidak memiliki alamat email untuk menerima tautan reset.");
    return;
  }
  await sendResetLink(email, $("resetSignedIn"));
});

$("signOut").addEventListener("click", async () => {
  try { await signOut(auth); showMessage("Kamu sudah keluar.", true); }
  catch (error) { showMessage(friendlyError(error)); }
});
