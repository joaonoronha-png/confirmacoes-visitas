/* =========================================================
   HORÁRIO DE FUNCIONAMENTO — calcula se a loja está aberta
   agora. Usa sempre o fuso de São Paulo, independentemente
   do fuso do aparelho de quem visita o site.
   ========================================================= */
(() => {
  const TZ = "America/Sao_Paulo";
  const WEEKDAY = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const SHORT = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function parts(date) {
    const bits = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
    }).formatToParts(date);
    const get = (type) => (bits.find((b) => b.type === type) || {}).value;
    return {
      day: SHORT[get("weekday")] ?? 0,
      time: (Number(get("hour")) % 24) + Number(get("minute")) / 60,
    };
  }

  function fmtHour(dec) {
    const h = Math.floor(dec);
    const m = Math.round((dec - h) * 60);
    return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
  }

  function openStatus(date = new Date()) {
    const hours = (window.ARGENTO || {}).businessHours || {};
    const { day, time } = parts(date);
    const today = hours[day];

    if (today && time >= today[0] && time < today[1]) {
      return { open: true, label: "Aberto agora", detail: `Fecha às ${fmtHour(today[1])}` };
    }

    for (let ahead = 0; ahead < 7; ahead++) {
      const next = (day + ahead) % 7;
      const slot = hours[next];
      if (!slot) continue;
      if (ahead === 0) {
        if (time < slot[0]) return { open: false, label: "Fechado agora", detail: `Abre hoje às ${fmtHour(slot[0])}` };
        continue;
      }
      const when = ahead === 1 ? "amanhã" : WEEKDAY[next];
      return { open: false, label: "Fechado agora", detail: `Abre ${when} às ${fmtHour(slot[0])}` };
    }

    return { open: false, label: "Fechado agora", detail: "Mande sua mensagem pelo WhatsApp" };
  }

  window.argentoOpenStatus = openStatus;
})();
