import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const hosts = [...document.querySelectorAll(".nav-right, .ub-nav-right, .rtb-right")];
const accountMenus = [];

for (const host of hosts) {
  if (host.querySelector(".vorynex-account")) continue;
  host.querySelectorAll(".nav-avatar, .ub-avatar, .rtb-avatar").forEach((avatar) => avatar.remove());

  const wrapper = document.createElement("div");
  wrapper.className = "vorynex-account";
  wrapper.innerHTML = `
    <button class="vorynex-account-trigger" type="button" aria-label="Menu akun" aria-expanded="false">
      <span class="vorynex-avatar-initials" aria-hidden="true">V</span>
      <img class="vorynex-avatar-image" alt="" hidden>
    </button>
    <div class="vorynex-account-menu" hidden>
      <p class="vorynex-account-email">Belum masuk</p>
      <button class="vorynex-change-photo" type="button" hidden>Ganti foto profil</button>
      <input class="vorynex-photo-input" type="file" accept="image/jpeg,image/png,image/webp" hidden>
      <button class="vorynex-sign-out" type="button" hidden>Keluar</button>
      <a class="vorynex-sign-in" href="login.html">Masuk / Daftar</a>
      <p class="vorynex-avatar-note" hidden>Foto tersimpan di perangkat ini.</p>
    </div>`;
  host.append(wrapper);
  accountMenus.push(wrapper);

  const trigger = wrapper.querySelector(".vorynex-account-trigger");
  const menu = wrapper.querySelector(".vorynex-account-menu");
  trigger.addEventListener("click", () => {
    const open = menu.hidden;
    accountMenus.forEach((item) => {
      item.querySelector(".vorynex-account-menu").hidden = true;
      item.querySelector(".vorynex-account-trigger").setAttribute("aria-expanded", "false");
    });
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
  });

  wrapper.querySelector(".vorynex-change-photo").addEventListener("click", () => wrapper.querySelector(".vorynex-photo-input").click());
  wrapper.querySelector(".vorynex-photo-input").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      alert("Pilih foto berukuran maksimal 8 MB.");
      event.target.value = "";
      return;
    }
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const side = Math.min(bitmap.width, bitmap.height);
      const left = (bitmap.width - side) / 2;
      const top = (bitmap.height - side) / 2;
      canvas.getContext("2d").drawImage(bitmap, left, top, side, side, 0, 0, 256, 256);
      bitmap.close();
      const photo = canvas.toDataURL("image/jpeg", .82);
      const uid = wrapper.dataset.uid;
      if (!uid) throw new Error("Masuk dulu untuk mengganti foto profil.");
      localStorage.setItem(`vorynex-avatar:${uid}`, photo);
      applyAvatar(wrapper, photo, "V");
    } catch {
      alert("Foto gagal disimpan. Coba gambar lain atau kosongkan penyimpanan browser.");
    } finally {
      event.target.value = "";
    }
  });

  wrapper.querySelector(".vorynex-sign-out").addEventListener("click", async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      window.location.assign("login.html");
    } catch {
      alert("Gagal keluar. Coba lagi.");
    }
  });
}

function applyAvatar(wrapper, photoUrl, initials) {
  const image = wrapper.querySelector(".vorynex-avatar-image");
  const fallback = wrapper.querySelector(".vorynex-avatar-initials");
  if (photoUrl) {
    image.src = photoUrl;
    image.hidden = false;
    fallback.hidden = true;
  } else {
    image.removeAttribute("src");
    image.hidden = true;
    fallback.hidden = false;
    fallback.textContent = initials;
  }
}

function initialsFor(user) {
  const name = user.displayName?.trim();
  if (name) return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (user.email?.[0] || "V").toUpperCase();
}

try {
  if (firebaseConfig.apiKey.startsWith("REPLACE_") || firebaseConfig.appId.startsWith("REPLACE_")) throw new Error("Firebase web config missing");
  const app = getApps()[0] || initializeApp(firebaseConfig);
  const auth = getAuth(app);
  onAuthStateChanged(auth, (user) => {
    accountMenus.forEach((wrapper) => {
      const changePhoto = wrapper.querySelector(".vorynex-change-photo");
      const signOutButton = wrapper.querySelector(".vorynex-sign-out");
      const signInLink = wrapper.querySelector(".vorynex-sign-in");
      const note = wrapper.querySelector(".vorynex-avatar-note");
      const email = wrapper.querySelector(".vorynex-account-email");
      if (!user) {
        wrapper.dataset.uid = "";
        email.textContent = "Belum masuk";
        changePhoto.hidden = true;
        signOutButton.hidden = true;
        signInLink.hidden = false;
        note.hidden = true;
        applyAvatar(wrapper, "", "V");
        return;
      }
      wrapper.dataset.uid = user.uid;
      email.textContent = user.email || user.displayName || "Akun Vorynex";
      changePhoto.hidden = false;
      signOutButton.hidden = false;
      signInLink.hidden = true;
      note.hidden = false;
      const localPhoto = localStorage.getItem(`vorynex-avatar:${user.uid}`);
      applyAvatar(wrapper, localPhoto || user.photoURL || "", initialsFor(user));
    });
  });
} catch (error) {
  console.error("Akun Vorynex belum aktif:", error);
}

document.addEventListener("click", (event) => {
  accountMenus.forEach((wrapper) => {
    if (!wrapper.contains(event.target)) {
      wrapper.querySelector(".vorynex-account-menu").hidden = true;
      wrapper.querySelector(".vorynex-account-trigger").setAttribute("aria-expanded", "false");
    }
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") accountMenus.forEach((wrapper) => {
    wrapper.querySelector(".vorynex-account-menu").hidden = true;
    wrapper.querySelector(".vorynex-account-trigger").setAttribute("aria-expanded", "false");
  });
});
