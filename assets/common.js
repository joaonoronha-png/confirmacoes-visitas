// Utilitários compartilhados entre a página de confirmação e o gerador de links.
(function (global) {
  "use strict";

  // Os dados da visita vão no próprio link, codificados em base64url (JSON).
  function encode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decode(str) {
    try {
      let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  function onlyDigits(s) {
    return String(s || "").replace(/\D/g, "");
  }

  // Normaliza telefone brasileiro para o formato do WhatsApp (55 + DDD + número).
  function waNumber(s) {
    let d = onlyDigits(s);
    if (!d) return "";
    if (d.length <= 11) d = "55" + d;
    return d;
  }

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira",
    "sexta-feira", "sábado"];

  function parseDate(iso) {
    if (!iso) return null;
    const [y, m, d] = iso.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  // "hoje", "amanhã" ou o nome do dia da semana.
  function relativeDay(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((dt - today) / 86400000);
    if (diff === 0) return "hoje";
    if (diff === 1) return "amanhã";
    return DIAS[dt.getDay()];
  }

  function longDate(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    return `${DIAS[dt.getDay()]}, ${dt.getDate()} de ${MESES[dt.getMonth()]}`;
  }

  function shortDate(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    return `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}`;
  }

  function fmtTime(t) {
    if (!t) return "";
    const [h, m] = t.split(":");
    return m && m !== "00" ? `${Number(h)}h${m}` : `${Number(h)}h`;
  }

  function firstName(n) {
    return String(n || "").trim().split(/\s+/)[0] || "";
  }


  // ---- Marca da imobiliária (topo da página do cliente) ----
  function marca(v) {
    const C = global.CONFIG || {};
    const lista = C.IMOBILIARIAS || [];
    const m = lista.find((x) => x.id === v.b);
    if (m) return m;
    const aut = C.AUTONOMO || { cor: "#1a2632", sub: "Corretor de imóveis" };
    return { id: "autonomo", nome: v.bn || v.c || "Corretor", sub: aut.sub, cor: aut.cor };
  }

  function marcaHTML(m) {
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    if (m.logo) return `<img class="imob-logo" src="${esc(m.logo)}" alt="${esc(m.nome + (m.sub ? " " + m.sub : ""))}" style="height:${Number(m.alturaLogo) || 48}px">`;
    return `<span class="imob"><span class="imob-n">${esc(m.nome)}</span>${m.sub ? `<span class="imob-s">${esc(m.sub)}</span>` : ""}</span>`;
  }

  function aplicarMarca(m) {
    const r = document.documentElement.style;
    r.setProperty("--brand", m.cor || "#1a2632");
    r.setProperty("--brand-bg", m.fundo || m.cor || "#1a2632");
    r.setProperty("--brand-btn", m.botao || m.cor || "#1a2632");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", m.cor || "#1a2632");
  }

  // ---- Planilha (Google Apps Script) ----
  function enviarPlanilha(dados) {
    const url = (global.CONFIG || {}).SCRIPT_URL;
    if (!url) return Promise.resolve(false);
    return fetch(url, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(dados)
    }).then(() => true, () => false);
  }

  // Chamadas que precisam de resposta da planilha (link curto ?id=)
  function chamarPlanilha(dados, ms) {
    const url = (global.CONFIG || {}).SCRIPT_URL;
    if (!url) return Promise.resolve(null);
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms || 15000) : 0;
    const req = dados.acao === "buscar"
      ? fetch(url + "?id=" + encodeURIComponent(dados.id), { signal: ctrl && ctrl.signal })
      : fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(dados), signal: ctrl && ctrl.signal });
    return req.then((r) => r.json()).then((j) => { clearTimeout(timer); return j; }, () => { clearTimeout(timer); return null; });
  }

  function novoId() {
    const a = "abcdefghjkmnpqrstuvwxyz23456789";
    let s = "";
    const r = (global.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(8)) : Array.from({ length: 8 }, () => Math.random() * 256);
    for (let i = 0; i < 6; i++) s += a[Math.floor(r[i]) % a.length];
    return s;
  }

  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }

  // ---- Link compacto da visita ----
  // Formato: base64url("2|id|cliente|empreendimentoId|unidade|AAAAMMDD|HHMM|corretor|whats|imob|nomeAutonomo|localPersonalizado")
  const CAMPOS = ["i", "n", "e", "u", "d", "h", "c", "w", "b", "bn", "l"];
  function encodeVisita(v) {
    const val = (k) => {
      let x = String(v[k] == null ? "" : v[k]).replace(/\|/g, "/");
      if (k === "d") x = x.replace(/-/g, "");
      if (k === "h") x = x.replace(":", "");
      return x;
    };
    const str = "2|" + CAMPOS.map(val).join("|").replace(/\|+$/, "");
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  // Lê o link (formato novo ou antigo) e completa nome/endereço do empreendimento pela configuração.
  function decodeVisita(raw) {
    if (!raw) return null;
    let v = null;
    try {
      let b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const txt = new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
      if (txt.startsWith("2|")) {
        const p = txt.split("|").slice(1);
        v = {};
        CAMPOS.forEach((k, idx) => { if (p[idx]) v[k] = p[idx]; });
        if (v.d && /^\d{8}$/.test(v.d)) v.d = `${v.d.slice(0, 4)}-${v.d.slice(4, 6)}-${v.d.slice(6)}`;
        if (v.h && /^\d{4}$/.test(v.h)) v.h = `${v.h.slice(0, 2)}:${v.h.slice(2)}`;
      } else {
        v = JSON.parse(txt);
      }
    } catch (e) { return null; }
    const emp = ((global.CONFIG || {}).EMPREENDIMENTOS || []).find((x) => x.id === v.e);
    if (emp) {
      v.e = emp.nome;
      if (!v.l) { v.l = emp.endereco; if (emp.maps) v.m = emp.maps; }
    }
    return v;
  }

  global.Avanco = { encode, decode, onlyDigits, waNumber, relativeDay, longDate, shortDate, fmtTime, firstName,
    marca, marcaHTML, aplicarMarca, enviarPlanilha, novoId, mapsUrl, encodeVisita, decodeVisita, chamarPlanilha };
})(window);
