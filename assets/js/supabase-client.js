/* =========================================================
   GempaEdu — Klien Supabase (PostgreSQL + Auth)
   ---------------------------------------------------------
   Lapisan backend: semua data materi, dialog, progres,
   dan pesan kontak disimpan di PostgreSQL (Supabase).
   Jika supabase-config.js belum diisi, modul ini idle dan
   situs berjalan dalam mode demo localStorage.
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.GEMPA_SUPABASE || {};
  var ACTIVE = !!(CFG.enabled && CFG.url && CFG.anonKey);
  var SDK_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
  var DEVICE_KEY = "gempa_device_v1";

  var client = null;
  var hydrated = false;

  function cacheKeys() {
    return (window.GempaStore && window.GempaStore.keys) || {
      materials: "gempa_materials_v1",
      dialogues: "gempa_dialogues_v1",
      progress: "gempa_progress_v1",
      auth: "gempa_auth_v1"
    };
  }

  function readCache(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed == null ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function writeCache(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function announce(section) {
    document.dispatchEvent(new CustomEvent("gempa:sync", { detail: { source: "supabase", section: section } }));
  }

  function deviceId() {
    var id = null;
    try { id = localStorage.getItem(DEVICE_KEY); } catch (err) { /* noop */ }
    if (!id) {
      id = (window.crypto && window.crypto.randomUUID)
        ? window.crypto.randomUUID()
        : "dev-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
      try { localStorage.setItem(DEVICE_KEY, id); } catch (err) { /* noop */ }
    }
    return id;
  }

  /* ---------- pemetaan baris PostgreSQL -> objek aplikasi ---------- */

  function rowToMaterial(row) {
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      level: row.level,
      duration: row.duration,
      icon: row.icon,
      featured: !!row.featured,
      summary: row.summary || "",
      content: row.content || "",
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  function materialToRow(item) {
    return {
      id: Number(item.id),
      slug: item.slug,
      title: item.title,
      category: item.category || "pengertian",
      level: item.level || "Dasar",
      duration: Number(item.duration) || 10,
      icon: item.icon || "activity",
      featured: !!item.featured,
      summary: item.summary || "",
      content: item.content || "",
      created_at: item.createdAt || new Date().toISOString(),
      updated_at: item.updatedAt || new Date().toISOString()
    };
  }

  function rowToDialogue(row) {
    return {
      id: row.id,
      characterId: row.character_id,
      action: row.action,
      text: row.text,
      choices: Array.isArray(row.choices) ? row.choices : []
    };
  }

  function dialogueToRow(step) {
    return {
      id: Number(step.id),
      character_id: step.characterId || "guru",
      action: step.action || "EXPLAIN",
      text: step.text || "",
      choices: Array.isArray(step.choices) ? step.choices : []
    };
  }

  /* ------------------- sinkronisasi data ------------------- */

  function syncMaterials(list) {
    if (!ACTIVE || !client || !Array.isArray(list)) return Promise.resolve(false);
    var rows = list.map(materialToRow);
    var ids = rows.map(function (r) { return r.id; });

    return client.from("materials").upsert(rows, { onConflict: "id" }).then(function (res) {
      if (res.error) { console.warn("[supabase] syncMaterials:", res.error.message); return false; }
      return client.from("materials").select("id").then(function (all) {
        if (all.error) return false;
        var stale = (all.data || []).filter(function (r) { return ids.indexOf(r.id) < 0; }).map(function (r) { return r.id; });
        if (!stale.length) return true;
        return client.from("materials").delete().in("id", stale).then(function (del) {
          if (del.error) console.warn("[supabase] delete stale materials:", del.error.message);
          return !del.error;
        });
      });
    });
  }

  function syncDialogues(list) {
    if (!ACTIVE || !client || !Array.isArray(list)) return Promise.resolve(false);
    var rows = list.map(dialogueToRow);
    var ids = rows.map(function (r) { return r.id; });

    return client.from("dialogues").upsert(rows, { onConflict: "id" }).then(function (res) {
      if (res.error) { console.warn("[supabase] syncDialogues:", res.error.message); return false; }
      return client.from("dialogues").select("id").then(function (all) {
        if (all.error) return false;
        var stale = (all.data || []).filter(function (r) { return ids.indexOf(r.id) < 0; }).map(function (r) { return r.id; });
        if (!stale.length) return true;
        return client.from("dialogues").delete().in("id", stale).then(function (del) {
          if (del.error) console.warn("[supabase] delete stale dialogues:", del.error.message);
          return !del.error;
        });
      });
    });
  }

  function syncProgress(slugs) {
    if (!ACTIVE || !client || !Array.isArray(slugs)) return Promise.resolve(false);
    var device = deviceId();
    return client.from("lesson_progress").delete().eq("device_id", device).then(function (del) {
      if (del.error) { console.warn("[supabase] syncProgress:", del.error.message); return false; }
      if (!slugs.length) return true;
      var rows = slugs.map(function (slug) { return { device_id: device, slug: slug }; });
      return client.from("lesson_progress").insert(rows).then(function (ins) {
        if (ins.error) console.warn("[supabase] insert progress:", ins.error.message);
        return !ins.error;
      });
    });
  }

  function sendContact(data) {
    if (!ACTIVE || !client) return Promise.resolve({ ok: false, offline: true });
    return client.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject || "",
      message: data.message
    }).then(function (res) {
      return { ok: !res.error, error: res.error ? res.error.message : null };
    });
  }

  function seedAll() {
    if (!ACTIVE || !client || !window.GEMPA_DATA) return Promise.resolve(false);
    var data = window.GEMPA_DATA;
    var materialRows = (data.materials || []).map(materialToRow);
    var dialogueRows = (data.dialogues || []).map(dialogueToRow);
    var characterRows = (data.characters || []).map(function (c) {
      return { id: c.id, name: c.name, role: c.role, color: c.color, shirt: c.shirt, skin: c.skin, position: c.position, facing: c.facing };
    });

    return Promise.all([
      client.from("materials").upsert(materialRows, { onConflict: "id" }),
      client.from("dialogues").upsert(dialogueRows, { onConflict: "id" }),
      client.from("characters").upsert(characterRows, { onConflict: "id" })
    ]).then(function (results) {
      var failed = results.some(function (r) { return r.error; });
      if (failed) console.warn("[supabase] seedAll: sebagian data gagal", results.map(function (r) { return r.error && r.error.message; }));
      return !failed;
    });
  }

  /* ----------------------- autentikasi ----------------------- */

  function mirrorSession(session) {
    var keys = cacheKeys();
    if (!session || !session.user) {
      try { localStorage.removeItem(keys.auth); } catch (err) { /* noop */ }
      return;
    }
    var email = session.user.email || "";
    var meta = session.user.user_metadata || {};
    writeCache(keys.auth, {
      username: meta.username || email.split("@")[0],
      name: meta.full_name || meta.name || email.split("@")[0],
      email: email,
      role: (meta && meta.role) || "admin",
      provider: "supabase",
      loggedInAt: new Date().toISOString(),
      expiresAt: (session.expires_at ? session.expires_at * 1000 : Date.now() + 8 * 60 * 60 * 1000)
    });
  }

  function loginAsync(username, password) {
    if (!ACTIVE || !client) return null;
    var email = String(username || "").trim();
    if (email.indexOf("@") < 0) {
      return Promise.resolve({ ok: false, message: "Mode Supabase aktif. Masuk menggunakan email admin yang terdaftar di Supabase Auth." });
    }
    return client.auth.signInWithPassword({ email: email, password: password }).then(function (res) {
      if (res.error) return { ok: false, message: "Email atau password salah (" + res.error.message + ")." };
      mirrorSession(res.data && res.data.session);
      announce("auth");
      maybeSeed();
      return { ok: true, session: readCache(cacheKeys().auth, null) };
    }).catch(function (err) {
      return { ok: false, message: "Gagal masuk: " + (err && err.message ? err.message : "kesalahan tidak diketahui") };
    });
  }

  function logoutAsync() {
    if (!ACTIVE || !client) return Promise.resolve();
    return client.auth.signOut().then(function () {
      var keys = cacheKeys();
      try { localStorage.removeItem(keys.auth); } catch (err) { /* noop */ }
      announce("auth");
    });
  }

  /* ----------------------- hidrasi awal ----------------------- */

  function hydrate() {
    if (!client) return Promise.resolve();
    var keys = cacheKeys();

    return Promise.all([
      client.from("materials").select("*").order("id", { ascending: false }),
      client.from("dialogues").select("*").order("id", { ascending: true }),
      client.from("lesson_progress").select("*").eq("device_id", deviceId())
    ]).then(function (results) {
      var materials = results[0], dialogues = results[1], progress = results[2];

      if (!materials.error && Array.isArray(materials.data) && materials.data.length) {
        writeCache(keys.materials, materials.data.map(rowToMaterial));
        announce("materials");
      }
      if (!dialogues.error && Array.isArray(dialogues.data) && dialogues.data.length) {
        writeCache(keys.dialogues, dialogues.data.map(rowToDialogue));
        announce("dialogues");
      }
      if (!progress.error) {
        writeCache(keys.progress, (progress.data || []).map(function (row) { return row.slug; }));
        announce("progress");
      }

      hydrated = true;
      if (materials.error) console.warn("[supabase] materials:", materials.error.message);
      if (dialogues.error) console.warn("[supabase] dialogues:", dialogues.error.message);
    }).catch(function (err) {
      console.warn("[supabase] hydrate gagal:", err && err.message);
    });
  }

  function maybeSeed() {
    if (!client) return;
    client.from("materials").select("id", { count: "exact", head: true }).then(function (res) {
      if (!res.error && (res.count || 0) === 0) {
        seedAll().then(function (ok) {
          if (ok && window.showToast) window.showToast("Data demo berhasil disalin ke Supabase.", "success");
          hydrate();
        });
      }
    });
  }

  function watchAuth() {
    if (!client) return;
    client.auth.onAuthStateChange(function (event, session) {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") mirrorSession(session);
      if (event === "SIGNED_OUT") {
        try { localStorage.removeItem(cacheKeys().auth); } catch (err) { /* noop */ }
        announce("auth");
      }
    });
  }

  function loadSdk() {
    return new Promise(function (resolve, reject) {
      if (window.supabase && typeof window.supabase.createClient === "function") return resolve();
      var tag = document.createElement("script");
      tag.src = SDK_URL;
      tag.onload = resolve;
      tag.onerror = function () { reject(new Error("SDK Supabase gagal dimuat")); };
      document.head.appendChild(tag);
    });
  }

  function boot() {
    if (!ACTIVE) {
      window.GempaSupabase = { active: false, ready: Promise.resolve(false) };
      return;
    }

    window.GempaSupabase = {
      active: true,
      ready: Promise.resolve(false),
      seedAll: seedAll,
      sendContact: sendContact,
      client: function () { return client; }
    };

    window.GempaSupabaseSync = {
      materials: syncMaterials,
      dialogues: syncDialogues,
      progress: syncProgress
    };

    window.GempaStore.loginAsync = loginAsync;
    window.GempaStore.logoutAsync = logoutAsync;

    window.GempaSupabase.ready = loadSdk().then(function () {
      client = window.supabase.createClient(CFG.url, CFG.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
      watchAuth();
      return hydrate().then(function () {
        maybeSeed();
        return true;
      });
    }).catch(function (err) {
      console.warn("[supabase] inisialisasi gagal:", err && err.message);
      return false;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
