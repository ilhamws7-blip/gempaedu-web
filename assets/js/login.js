/* =========================================================
   GempaEdu — Login admin (demo frontend)
   ========================================================= */
(function () {
  "use strict";

  function setIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function nextTarget() {
    var params = new URLSearchParams(window.location.search);
    var next = params.get("next");
    if (next && /^[a-z0-9_-]+\.html$/i.test(next)) return next;
    return "dashboard.html";
  }

  function showError(message) {
    var box = document.getElementById("login-error");
    var text = document.getElementById("login-error-text");
    if (!box || !text) return;
    text.textContent = message;
    box.classList.remove("hidden");
    box.classList.add("flex");
  }

  function hideError() {
    var box = document.getElementById("login-error");
    if (!box) return;
    box.classList.add("hidden");
    box.classList.remove("flex");
  }

  function setLoading(loading) {
    var btn = document.getElementById("login-submit");
    var text = document.getElementById("login-submit-text");
    if (!btn || !text) return;
    btn.disabled = loading;
    text.innerHTML = loading
      ? '<i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i>Memeriksa akun…'
      : '<i data-lucide="log-in" class="h-4 w-4"></i>Masuk ke dashboard';
    setIcons();
  }

  function init() {
    var year = document.getElementById("login-year");
    if (year) year.textContent = String(new Date().getFullYear());

    if (window.GempaStore.isLoggedIn()) {
      var banner = document.getElementById("session-banner");
      if (banner) {
        banner.classList.remove("hidden");
        banner.classList.add("flex");
      }
    }

    var form = document.getElementById("login-form");
    var username = document.getElementById("login-username");
    var password = document.getElementById("login-password");

    document.getElementById("fill-demo").addEventListener("click", function () {
      username.value = "admin";
      password.value = "admin123";
      hideError();
      username.focus();
      window.showToast("Akun demo diisi. Tekan Masuk untuk melanjutkan.", "info");
    });

    document.getElementById("toggle-password").addEventListener("click", function (event) {
      var btn = event.currentTarget;
      var show = password.type === "password";
      password.type = show ? "text" : "password";
      btn.innerHTML = '<i data-lucide="' + (show ? "eye-off" : "eye") + '" class="h-4 w-4"></i>';
      btn.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
      setIcons();
    });

    document.getElementById("forgot-link").addEventListener("click", function () {
      window.showToast("Reset password belum tersedia pada prototipe. Gunakan akun demo yang tertera.", "info");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      hideError();

      var user = username.value.trim();
      var pass = password.value;
      if (!user || !pass) {
        showError("Username dan password wajib diisi.");
        return;
      }

      setLoading(true);
      window.setTimeout(function () {
        // Saat backend Supabase aktif, loginAsync memakai Supabase Auth.
        // Jika tidak, login() memakai akun demo lokal.
        var attempt = typeof window.GempaStore.loginAsync === "function"
          ? window.GempaStore.loginAsync(user, pass)
          : window.GempaStore.login(user, pass);

        Promise.resolve(attempt).then(function (result) {
          if (!result || !result.ok) {
            setLoading(false);
            showError(result && result.message ? result.message : "Gagal masuk.");
            password.focus();
            password.select();
            return;
          }
          setLoading(false);
          window.showToast("Berhasil masuk. Mengalihkan ke dashboard…", "success");
          window.setTimeout(function () {
            window.location.href = nextTarget();
          }, 520);
        });
      }, 650);
    });

    setIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
