/* FrontDesk dental demo — booking conversation, EN/FR, no backend. */
(function () {
  "use strict";

  var CLINIC = {
    en: { name: "Brightwater Dental", city: "Toronto, ON", addr: "218 Queen St W, Suite 400, Toronto" },
    fr: { name: "Clinique dentaire Brightwater", city: "Toronto, ON", addr: "218, rue Queen O., bureau 400, Toronto" }
  };

  var S = {
    en: {
      online: "Typically replies in seconds",
      demoNote: "Live demo · nothing you type leaves this page",
      greeting: function () {
        return "Hi! You've reached " + CLINIC.en.name + ". I can book you in, move an appointment, or answer questions about hours and fees. What do you need?";
      },
      q_book: "Book an appointment",
      q_pain: "I have tooth pain",
      q_hours: "Hours & location",
      q_fees: "Fees & insurance",
      q_new: "New patient",
      q_existing: "Existing patient",
      q_clean: "Cleaning & check-up",
      q_fill: "Filling or repair",
      q_white: "Whitening",
      q_unsure: "Not sure",
      q_more: "More times",
      q_confirm: "Confirm",
      q_change: "Change time",
      q_resched: "Reschedule",
      q_cancel: "Cancel it",
      q_done: "That's all, thanks",
      q_swell: "There's swelling",
      q_bleed: "Bleeding",
      q_justpain: "Just pain",
      q_hold: "Hold that slot",
      q_bookinstead: "Book me in instead",
      newOrExisting: "Happy to help. Have you been to the clinic before?",
      reason: "What's the visit for?",
      askName: "Great. What name should I put on the booking?",
      askPhone: "Thanks, {name}. What's the best mobile number for reminders?",
      badPhone: "That number looks short. Could you send it again with the area code?",
      slotsIntro: "Here are the next open times with Dr. Okafor. Tap one to hold it.",
      noSlots: "I don't have open times in the next two weeks on this demo calendar. I'll pass this to the front desk.",
      confirmAsk: function (b) {
        return "Just to confirm: " + b.service + " for " + b.name + " on " + b.dayLong + " at " + b.time + ". Shall I book it?";
      },
      booked: function (b) {
        return "You're booked. " + b.dayLong + " at " + b.time + " with Dr. Okafor. Confirmation " + b.ref + ". I've sent it to your phone — reply C to confirm, or tell me here if you need to move it.";
      },
      reminderLine: function (b) {
        return b.reminderFuture
          ? "We'll message you " + b.reminderDay + " to confirm, and again 2 hours before."
          : "We'll message you 2 hours before to confirm.";
      },
      hours: "We're open Monday to Friday 8:00–18:00 and Saturday 9:00–14:00. " + CLINIC.en.addr + ". Free parking behind the building.",
      fees: "A new-patient exam with X-rays is $180. A cleaning starts at $140. We direct-bill most Canadian plans — send a photo of your insurance card and I'll check it before you come in.",
      fallback: "I can book, move or cancel an appointment, and I can tell you our hours and fees. Anything clinical goes to the team — I'll flag it for them now.",
      cancelled: "Done, that appointment is cancelled and the time is back on the calendar. Anything else?",
      resched: "No problem. Here are the next open times — pick one and I'll move the booking.",
      moved: function (b) { return "Moved. You're now " + b.dayLong + " at " + b.time + ", confirmation " + b.ref + "."; },
      pain: "Sorry to hear that. Before I book you: is there swelling, bleeding, or did it start after an injury?",
      swell: "Swelling needs to be seen today. I have one emergency slot left at {time} with Dr. Okafor. Want it?",
      swellYes: "Held. The front desk has been pinged and will call you within 15 minutes to confirm details.",
      bleed: "I've flagged this as urgent. The front desk will call you within 15 minutes. If the bleeding doesn't stop, go to the nearest emergency room.",
      justpain: "Understood. I can get you in for a exam and X-ray — often the same day. Want the first open time?",
      clinicEmpty: "No appointment yet.",
      clinicEmptySub: "Book in the chat and this fills in live.",
      clinicTitle: "What the clinic sees",
      f_patient: "Patient",
      f_service: "Visit",
      f_when: "Time",
      f_phone: "Mobile",
      f_source: "Channel",
      f_ref: "Reference",
      sourceVal: "WhatsApp",
      logTitle: "Automatic actions",
      logBooked: "Appointment created in Google Calendar",
      logReminder: "WhatsApp reminder scheduled · 24 h before",
      logSecond: "Second reminder · 2 h before",
      logHandoff: "Front-desk task created for no-show risk",
      logEscalate: "Escalated to front desk · urgent",
      type: "Write a message…",
      send: "Send",
      restart: "Restart demo",
      langLabel: "Français"
    },
    fr: {
      online: "Répond en quelques secondes",
      demoNote: "Démo en direct · rien de ce que vous écrivez ne quitte cette page",
      greeting: function () {
        return "Bonjour! Vous êtes bien à la " + CLINIC.fr.name + ". Je peux prendre un rendez-vous, le déplacer, ou répondre à vos questions sur les horaires et les tarifs. Que puis-je faire?";
      },
      q_book: "Prendre rendez-vous",
      q_pain: "J'ai mal aux dents",
      q_hours: "Horaires et adresse",
      q_fees: "Tarifs et assurance",
      q_new: "Nouveau patient",
      q_existing: "Déjà patient",
      q_clean: "Nettoyage et examen",
      q_fill: "Plombage ou réparation",
      q_white: "Blanchiment",
      q_unsure: "Je ne sais pas",
      q_more: "D'autres heures",
      q_confirm: "Confirmer",
      q_change: "Changer l'heure",
      q_resched: "Déplacer",
      q_cancel: "Annuler",
      q_done: "C'est tout, merci",
      q_swell: "Il y a un gonflement",
      q_bleed: "Ça saigne",
      q_justpain: "Juste mal",
      q_hold: "Réserver ce créneau",
      q_bookinstead: "Prenez-moi un rendez-vous",
      newOrExisting: "Avec plaisir. Êtes-vous déjà venu à la clinique?",
      reason: "C'est pour quel type de visite?",
      askName: "Parfait. À quel nom je mets le rendez-vous?",
      askPhone: "Merci, {name}. Quel est le meilleur numéro de cellulaire pour les rappels?",
      badPhone: "Ce numéro semble court. Pouvez-vous l'envoyer avec l'indicatif régional?",
      slotsIntro: "Voici les prochaines disponibilités avec Dr Okafor. Touchez une heure pour la réserver.",
      noSlots: "Je n'ai pas de disponibilité dans les deux prochaines semaines sur ce calendrier de démo. Je transmets à la réception.",
      confirmAsk: function (b) {
        return "Pour confirmer: " + b.service + " pour " + b.name + " le " + b.dayLong + " à " + b.time + ". Je réserve?";
      },
      booked: function (b) {
        return "C'est réservé. " + b.dayLong + " à " + b.time + " avec Dr Okafor. Confirmation " + b.ref + ". Je l'ai envoyée à votre téléphone — répondez C pour confirmer, ou dites-moi ici s'il faut déplacer.";
      },
      reminderLine: function (b) {
        return b.reminderFuture
          ? "Nous vous écrirons " + b.reminderDay + " pour confirmer, puis 2 heures avant."
          : "Nous vous écrirons 2 heures avant pour confirmer.";
      },
      hours: "Nous sommes ouverts du lundi au vendredi de 8 h à 18 h et le samedi de 9 h à 14 h. " + CLINIC.fr.addr + ". Stationnement gratuit derrière l'immeuble.",
      fees: "Un examen de nouveau patient avec radiographies coûte 180 $. Un nettoyage commence à 140 $. Nous facturons directement la plupart des régimes canadiens — envoyez une photo de votre carte et je vérifie avant votre visite.",
      fallback: "Je peux prendre, déplacer ou annuler un rendez-vous, et vous donner nos horaires et tarifs. Tout ce qui est clinique va à l'équipe — je le signale maintenant.",
      cancelled: "C'est annulé et le créneau est de retour au calendrier. Autre chose?",
      resched: "Pas de problème. Voici les prochaines disponibilités — choisissez-en une et je déplace le rendez-vous.",
      moved: function (b) { return "Déplacé. Vous êtes maintenant le " + b.dayLong + " à " + b.time + ", confirmation " + b.ref + "."; },
      pain: "Désolé de l'apprendre. Avant de réserver: y a-t-il un gonflement, du saignement, ou est-ce après une blessure?",
      swell: "Un gonflement doit être vu aujourd'hui. Il me reste un créneau d'urgence à {time} avec Dr Okafor. Le voulez-vous?",
      swellYes: "Réservé. La réception a été avisée et vous appellera sous 15 minutes.",
      bleed: "J'ai signalé le cas comme urgent. La réception vous appelle sous 15 minutes. Si le saignement ne s'arrête pas, allez aux urgences les plus proches.",
      justpain: "Compris. Je peux vous donner un examen avec radiographies — souvent le jour même. Voulez-vous la première heure libre?",
      clinicEmpty: "Aucun rendez-vous pour l'instant.",
      clinicEmptySub: "Réservez dans la conversation et ce panneau se remplit.",
      clinicTitle: "Ce que la clinique voit",
      f_patient: "Patient",
      f_service: "Visite",
      f_when: "Heure",
      f_phone: "Cellulaire",
      f_source: "Canal",
      f_ref: "Référence",
      sourceVal: "WhatsApp",
      logTitle: "Actions automatiques",
      logBooked: "Rendez-vous créé dans Google Agenda",
      logReminder: "Rappel WhatsApp planifié · 24 h avant",
      logSecond: "Deuxième rappel · 2 h avant",
      logHandoff: "Tâche créée pour la réception · risque d'absence",
      logEscalate: "Transmis à la réception · urgent",
      type: "Écrivez un message…",
      send: "Envoyer",
      restart: "Recommencer",
      langLabel: "English"
    }
  };

  var state = {
    lang: "en",
    step: "start",
    name: "",
    phone: "",
    service: "",
    slots: [],
    slotPage: 0,
    booking: null,
    busy: false
  };

  var el = {
    chat: document.getElementById("chat"),
    quick: document.getElementById("quick"),
    form: document.getElementById("chat-form"),
    input: document.getElementById("chat-input"),
    clinic: document.getElementById("clinic-body"),
    clinicEmpty: document.getElementById("clinic-empty"),
    langBtn: document.getElementById("lang-toggle"),
    restart: document.getElementById("restart"),
    name: document.getElementById("chat-title"),
    sub: document.getElementById("chat-sub")
  };

  function t(k) { return S[state.lang][k]; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function scrollDown() {
    el.chat.scrollTop = el.chat.scrollHeight;
  }

  function addMsg(who, text, opts) {
    opts = opts || {};
    var row = document.createElement("div");
    row.className = "msg " + who + (opts.system ? " system" : "");
    if (who === "bot") {
      var av = document.createElement("div");
      av.className = "av";
      av.textContent = "BW";
      row.appendChild(av);
    }
    var b = document.createElement("div");
    b.className = "bubble";
    b.innerHTML = text;
    row.appendChild(b);
    el.chat.appendChild(row);
    scrollDown();
    return row;
  }

  function typing() {
    var row = document.createElement("div");
    row.className = "msg bot typing-row";
    row.innerHTML = '<div class="av">BW</div><div class="bubble typing"><span></span><span></span><span></span></div>';
    el.chat.appendChild(row);
    scrollDown();
    return row;
  }

  async function botSay(text, delay) {
    var ty = typing();
    await sleep(delay === undefined ? 520 : delay);
    ty.remove();
    return addMsg("bot", text);
  }

  function clearQuick() { el.quick.innerHTML = ""; }

  function setQuick(items) {
    clearQuick();
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "qr";
      b.textContent = it.label;
      b.setAttribute("data-q", it.id);
      b.addEventListener("click", function () { choose(it); });
      el.quick.appendChild(b);
    });
  }

  function choose(it) {
    if (state.busy) return;
    addMsg("user", esc(it.label));
    clearQuick();
    state.busy = true;
    Promise.resolve(it.run()).finally(function () { state.busy = false; });
  }

  /* ---------- slots ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + dd;
  }
  function buildSlots() {
    var now = new Date();
    var out = [];
    var weekday = ["09:00", "10:30", "11:15", "14:00", "15:30", "16:15"];
    var sat = ["09:30", "11:00", "12:30"];
    for (var d = 0; d < 16 && out.length < 24; d++) {
      var day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
      var dow = day.getDay();
      if (dow === 0) continue;
      var times = dow === 6 ? sat : weekday;
      for (var i = 0; i < times.length; i++) {
        var tm = times[i];
        var dt = new Date(day.getFullYear(), day.getMonth(), day.getDate(), parseInt(tm.slice(0, 2), 10), parseInt(tm.slice(3), 10));
        if (dt.getTime() < now.getTime() + 2 * 3600 * 1000) continue;
        var key = iso(day) + "T" + tm;
        if (hash(key) % 100 < 38) continue;
        out.push({ key: key, dt: dt, date: iso(day), time: tm });
      }
    }
    return out;
  }
  function fmtDay(dt, long) {
    var loc = state.lang === "fr" ? "fr-CA" : "en-CA";
    return dt.toLocaleDateString(loc, long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" });
  }

  function offerSlots(intro) {
    state.slots = state.slots.length ? state.slots : buildSlots();
    var start = state.slotPage * 4;
    var page = state.slots.slice(start, start + 4);
    var lines = page.map(function (s) {
      return '<button type="button" class="slot" data-slot="' + s.key + '"><b>' + fmtDay(s.dt) + "</b><span>" + s.time + "</span></button>";
    }).join("");
    var more = state.slots.length > start + 4;
    botSay(intro + '<div class="slots">' + lines + "</div>").then(function () {
      el.chat.querySelectorAll(".slot[data-slot]").forEach(function (b) {
        b.addEventListener("click", function () {
          var key = b.getAttribute("data-slot");
          var s = state.slots.filter(function (x) { return x.key === key; })[0];
          if (!s || state.busy) return;
          addMsg("user", esc(fmtDay(s.dt) + " · " + s.time));
          state.slotPage = 0;
          state.busy = true;
          askConfirm(s).finally(function () { state.busy = false; });
        });
      });
      var qs = [];
      if (more) qs.push({ id: "more", label: t("q_more"), run: function () { state.slotPage++; return offerSlots(""); } });
      qs.push({ id: "hours", label: t("q_hours"), run: showHours });
      setQuick(qs);
    });
  }

  async function askConfirm(s) {
    state.booking = {
      name: state.name || (state.lang === "fr" ? "Patient démo" : "Demo patient"),
      service: state.service || (state.lang === "fr" ? "Nettoyage et examen" : "Cleaning & check-up"),
      dt: s.dt, time: s.time
    };
    state.booking.dayLong = fmtDay(s.dt, true);
    await botSay(t("confirmAsk")(state.booking));
    setQuick([
      { id: "confirm", label: t("q_confirm"), run: confirmBooking },
      { id: "change", label: t("q_change"), run: function () { state.slotPage = 0; return offerSlots(t("slotsIntro")); } }
    ]);
  }

  function makeRef(b) {
    var h = hash(b.name + b.dt.toISOString() + b.time);
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 4; i++) { out += chars[h % chars.length]; h = Math.floor(h / chars.length); }
    return "BW-" + out;
  }

  async function confirmBooking() {
    var b = state.booking;
    b.ref = makeRef(b);
    var rem = new Date(b.dt.getTime() - 24 * 3600 * 1000);
    rem.setHours(10, 0, 0, 0);
    b.reminderDay = fmtDay(rem, false);
    b.reminderFuture = rem.getTime() > Date.now();
    await botSay(t("booked")(b), 700);
    await botSay(t("reminderLine")(b), 900);
    renderClinic(b);
    setQuick([
      { id: "resched", label: t("q_resched"), run: function () { state.slotPage = 0; return offerSlots(t("resched")); } },
      { id: "cancel", label: t("q_cancel"), run: cancelBooking },
      { id: "done", label: t("q_done"), run: function () { return botSay(state.lang === "fr" ? "Parfait. À bientôt!" : "Perfect. See you then!"); } }
    ]);
    state.step = "booked";
  }

  async function cancelBooking() {
    state.booking = null;
    el.clinicEmpty.style.display = "";
    el.clinic.innerHTML = "";
    await botSay(t("cancelled"));
    setQuick([{ id: "book", label: t("q_book"), run: startBooking }, { id: "hours", label: t("q_hours"), run: showHours }]);
  }

  function renderClinic(b) {
    el.clinicEmpty.style.display = "none";
    var rows = [
      [t("f_patient"), b.name],
      [t("f_service"), b.service],
      [t("f_when"), b.dayLong + " · " + b.time],
      [t("f_phone"), state.phone || "+1 (416) 555-0148"],
      [t("f_source"), t("sourceVal")],
      [t("f_ref"), b.ref]
    ].map(function (r) {
      return '<div class="crow"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>";
    }).join("");
    el.clinic.innerHTML =
      '<div class="cal-head"><div><div class="cal-t">' + esc(b.service) + "</div><div class=\"cal-s\">" + esc(b.dayLong + " · " + b.time) + '</div></div><div class="cal-ok">✓</div></div>' +
      rows +
      '<div class="logs"><div class="logs-t">' + esc(t("logTitle")) + "</div>" +
      '<div class="log"><i></i>' + esc(t("logBooked")) + "</div>" +
      '<div class="log"><i></i>' + esc(t("logReminder")) + "</div>" +
      '<div class="log"><i></i>' + esc(t("logSecond")) + "</div>" +
      '<div class="log"><i></i>' + esc(t("logHandoff")) + "</div></div>";
  }

  /* ---------- flows ---------- */
  async function startBooking() {
    state.step = "newpatient";
    await botSay(t("newOrExisting"));
    setQuick([
      { id: "new", label: t("q_new"), run: function () { state.step = "reason"; return botSay(t("reason")).then(askReason); } },
      { id: "existing", label: t("q_existing"), run: function () { state.step = "reason"; return botSay(t("reason")).then(askReason); } }
    ]);
  }
  function askReason() {
    setQuick([
      { id: "clean", label: t("q_clean"), run: function () { state.service = t("q_clean"); return askName(); } },
      { id: "fill", label: t("q_fill"), run: function () { state.service = t("q_fill"); return askName(); } },
      { id: "white", label: t("q_white"), run: function () { state.service = t("q_white"); return askName(); } },
      { id: "unsure", label: t("q_unsure"), run: function () { state.service = t("q_unsure"); return askName(); } }
    ]);
  }
  async function askName() {
    state.step = "name";
    await botSay(t("askName"));
    el.input.focus();
  }
  async function askPhone() {
    state.step = "phone";
    await botSay(t("askPhone").replace("{name}", state.name));
    el.input.focus();
  }
  async function showHours() {
    await botSay(t("hours"));
    setQuick([
      { id: "book", label: t("q_book"), run: startBooking },
      { id: "fees", label: t("q_fees"), run: showFees }
    ]);
  }
  async function showFees() {
    await botSay(t("fees"));
    setQuick([
      { id: "book", label: t("q_book"), run: startBooking },
      { id: "hours", label: t("q_hours"), run: showHours }
    ]);
  }
  async function painFlow() {
    state.service = state.lang === "fr" ? "Examen d'urgence" : "Emergency exam";
    await botSay(t("pain"));
    setQuick([
      { id: "swell", label: t("q_swell"), run: async function () {
        var s = buildSlots()[0];
        var time = s ? s.time : "16:40";
        await botSay(t("swell").replace("{time}", time));
        setQuick([{ id: "hold", label: t("q_hold"), run: async function () {
          await botSay(t("swellYes"));
          state.booking = { name: state.name || (state.lang === "fr" ? "Patient démo" : "Demo patient"), service: state.service, dt: s.dt, time: s.time, dayLong: fmtDay(s.dt, true), ref: "BW-URG" };
          renderClinic(state.booking);
          addLog(t("logEscalate"));
        } }]);
      } },
      { id: "bleed", label: t("q_bleed"), run: async function () { await botSay(t("bleed")); addLog(t("logEscalate")); } },
      { id: "justpain", label: t("q_justpain"), run: async function () { await botSay(t("justpain")); state.slotPage = 0; await offerSlots(t("slotsIntro")); } }
    ]);
  }
  function addLog(text) {
    var logs = el.clinic.querySelector(".logs");
    if (!logs) return;
    var d = document.createElement("div");
    d.className = "log";
    d.innerHTML = "<i></i>" + esc(text);
    logs.appendChild(d);
  }

  /* ---------- free text ---------- */
  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  async function handleText(raw) {
    var txt = raw.trim();
    if (!txt) return;
    addMsg("user", esc(txt));
    var n = norm(txt);
    if (state.step === "name") {
      state.name = txt.replace(/\b\w/g, function (c) { return c.toUpperCase(); }).slice(0, 40);
      await askPhone();
      return;
    }
    if (state.step === "phone") {
      var digits = txt.replace(/\D/g, "");
      if (digits.length < 10) { await botSay(t("badPhone")); return; }
      state.phone = txt;
      await botSay(state.lang === "fr" ? "Merci. Je regarde le calendrier." : "Thanks. Let me check the calendar.", 420);
      state.slotPage = 0;
      await offerSlots(t("slotsIntro"));
      return;
    }
    if (/book|rendez|appoint|reserv/.test(n)) { await startBooking(); return; }
    if (/pain|mal|douleur|urgent|saign|swell|gonfl/.test(n)) { await painFlow(); return; }
    if (/hour|heure|open|ouvert|address|adresse|where|ou etes/.test(n)) { await showHours(); return; }
    if (/fee|price|tarif|cout|cost|insur|assur|prix/.test(n)) { await showFees(); return; }
    if (/cancel|annul/.test(n) && state.booking) { await cancelBooking(); return; }
    if (/resched|deplac|move|change/.test(n)) { state.slotPage = 0; await offerSlots(t("resched")); return; }
    await botSay(t("fallback"));
    setQuick([
      { id: "book", label: t("q_book"), run: startBooking },
      { id: "hours", label: t("q_hours"), run: showHours },
      { id: "fees", label: t("q_fees"), run: showFees }
    ]);
  }

  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (state.busy) return;
    var v = el.input.value;
    el.input.value = "";
    state.busy = true;
    handleText(v).finally(function () { state.busy = false; });
  });

  function reset(lang) {
    state.lang = lang || state.lang;
    state.step = "start";
    state.name = ""; state.phone = ""; state.service = ""; state.booking = null; state.slotPage = 0;
    el.chat.innerHTML = "";
    clearQuick();
    el.clinic.innerHTML = "";
    el.clinicEmpty.style.display = "";
    document.documentElement.lang = state.lang;
    el.langBtn.textContent = t("langLabel");
    el.name.textContent = CLINIC[state.lang].name;
    el.sub.textContent = t("online");
    el.input.placeholder = t("type");
    document.querySelector(".demo-note").textContent = t("demoNote");
    document.querySelector(".send").textContent = t("send");
    el.restart.textContent = t("restart");
    botSay(t("greeting")(), 260).then(function () {
      setQuick([
        { id: "book", label: t("q_book"), run: startBooking },
        { id: "pain", label: t("q_pain"), run: painFlow },
        { id: "hours", label: t("q_hours"), run: showHours },
        { id: "fees", label: t("q_fees"), run: showFees }
      ]);
    });
  }

  el.langBtn.addEventListener("click", function () { reset(state.lang === "en" ? "fr" : "en"); });
  el.restart.addEventListener("click", function () { reset(state.lang); });

  reset("en");
})();
