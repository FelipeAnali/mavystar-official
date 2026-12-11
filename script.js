/* =====================================================================
   MavyStar Official — script.js
   ---------------------------------------------------------------------
   1. CONFIG ............ todo lo que se edita (enlace, perfil, horario)
   2. Enlace de afiliado  arma la URL final y la pone en todos los CTA
   3. Age gate .......... confirmación +18 por sesión
   4. Perfil ............ rellena nombre, bio, tags, idiomas
   5. Horario ........... convierte UTC → ET / UTC / hora del visitante
   6. Fotos ............. muestra aviso si falta un archivo en /assets/
   7. Extras ............ CTA fija en móvil, modales legales, año
   ===================================================================== */

/* =====================================================================
   1. CONFIG — EDITA SOLO ESTA SECCIÓN
   ===================================================================== */

/**
 * Enlace de afiliado a SU sala en Stripchat.
 * Cuando Stripcash apruebe la cuenta, reemplaza esto por el deep link
 * que genera Stripcash para la sala de ella (con tu código de afiliado).
 */
const AFFILIATE_URL = "https://stripchat.com/";

/**
 * Nombre del parámetro donde se envía la campaña de origen (sub-ID).
 * Revisa en Stripcash cómo se llama el parámetro de sub-ID en tus links
 * (puede ser distinto a "subId") y cámbialo aquí. "" = no enviar sub-ID.
 */
const SUBID_PARAM = "subId";

/** Perfil de la modelo. Todo esto se muestra en la página. */
const MODEL = {
  name: "MavyStar",                   // nombre artístico tal cual en Stripchat
  tagline: "Your favorite Latina next door — come say hi in my room!",
  bio: "Hey, I’m MavyStar! I’m a playful Latina who loves good music, late-night chats, and genuine connections. My room is all about fun energy, dancing, and teasing smiles—whether you speak English or Spanish, come hang out and make my stream even better.",
  tags: ["Latina", "HD", "Interactive Chat"],
  languages: ["English", "Spanish"],
};

/**
 * Horario habitual, escrito en UTC (así no hay líos con cambios de horario).
 *   day:   0 = domingo, 1 = lunes … 6 = sábado (día en UTC)
 *   start: hora de inicio en UTC, formato "HH:MM" (24 h)
 *   hours: duración de la transmisión en horas
 * Ejemplo: 9:00 pm hora Colombia = 02:00 UTC del día siguiente.
 */
const SCHEDULE = [
  { day: 1, start: "23:00", hours: 4 },
  { day: 3, start: "23:00", hours: 4 },
  { day: 5, start: "01:00", hours: 5 },
  { day: 6, start: "20:00", hours: 4 },
];

/* =====================================================================
   2. ENLACE DE AFILIADO
   Toma AFFILIATE_URL, le pasa los parámetros UTM con que llegó el
   visitante (por ejemplo desde JuicyAds) y arma un sub-ID legible
   para saber qué campaña convierte mejor.
   ===================================================================== */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

function buildAffiliateUrl() {
  let url;
  try {
    url = new URL(AFFILIATE_URL);
  } catch (e) {
    return AFFILIATE_URL; // si la URL está mal escrita, se usa tal cual
  }

  const incoming = new URLSearchParams(window.location.search);

  // Copia los UTM que vengan en la URL de la página al enlace de destino
  UTM_KEYS.forEach((key) => {
    const value = incoming.get(key);
    if (value) url.searchParams.set(key, value);
  });

  // Sub-ID = fuente_campaña_contenido (ej. "juicyads_mobile-latam_banner1")
  if (SUBID_PARAM) {
    const parts = [incoming.get("utm_source"), incoming.get("utm_campaign"), incoming.get("utm_content")]
      .filter(Boolean)
      .map((p) => p.replace(/[^\w-]/g, "").slice(0, 40)); // solo letras, números, _ y -
    if (parts.length) url.searchParams.set(SUBID_PARAM, parts.join("_"));
  }

  return url.toString();
}

function applyAffiliateLinks() {
  const finalUrl = buildAffiliateUrl();
  document.querySelectorAll("[data-affiliate-link]").forEach((link) => {
    link.href = finalUrl;
    link.target = "_blank";
    link.rel = "nofollow sponsored noopener";
  });
}

/* =====================================================================
   3. AGE GATE (+18)
   La confirmación se guarda en sessionStorage: se pide una vez por
   pestaña/sesión. try/catch porque algunos navegadores en modo privado
   bloquean el almacenamiento.
   ===================================================================== */

const AGE_KEY = "mavystar_age_ok";

function storageGet(key) {
  try { return window.sessionStorage.getItem(key); } catch (e) { return null; }
}
function storageSet(key, value) {
  try { window.sessionStorage.setItem(key, value); } catch (e) { /* sin almacenamiento: se volverá a preguntar */ }
}

function initAgeGate() {
  const gate = document.getElementById("age-gate");
  const enterBtn = document.getElementById("age-enter");
  const exitBtn = document.getElementById("age-exit");

  const unlock = () => {
    gate.hidden = true;
    document.body.classList.remove("is-locked");
  };

  if (storageGet(AGE_KEY) === "1") {
    unlock();
    return;
  }

  enterBtn.focus();
  enterBtn.addEventListener("click", () => {
    storageSet(AGE_KEY, "1");
    unlock();
  });
  exitBtn.addEventListener("click", () => {
    window.location.href = "https://www.google.com/";
  });
}

/* =====================================================================
   4. PERFIL
   Rellena los elementos con data-bind="campo". Se usa textContent
   (nunca innerHTML) para que ningún texto se interprete como código.
   ===================================================================== */

function renderProfile() {
  const values = {
    name: MODEL.name,
    tagline: MODEL.tagline,
    bio: MODEL.bio,
    languages: MODEL.languages.join(" · "),
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key in values) el.textContent = values[key];
  });

  // Tags como "#Latina"
  const tagList = document.getElementById("model-tags");
  MODEL.tags.forEach((tag) => {
    const li = document.createElement("li");
    li.textContent = "#" + tag.replace(/\s+/g, "");
    tagList.appendChild(li);
  });

  // Título de la pestaña y textos alternativos de las fotos
  document.title = MODEL.name + " — Official Model Page";
  document.querySelectorAll("[data-model-photo]").forEach((img, i) => {
    img.alt = i === 0 ? MODEL.name + ", promotional photo" : MODEL.name + ", gallery photo " + i;
  });
}

/* =====================================================================
   5. HORARIO
   Para cada franja calcula la próxima vez que ocurre (en UTC) y la
   formatea en tres zonas: Nueva York (ET), UTC y la del visitante.
   Intl se encarga del horario de verano automáticamente.
   ===================================================================== */

/** Devuelve un Date con la próxima ocurrencia de ese día/hora en UTC. */
function nextOccurrenceUTC(day, hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const now = new Date();
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), h, m));
  const diff = (day - now.getUTCDay() + 7) % 7;
  date.setUTCDate(date.getUTCDate() + diff);
  return date;
}

/** "Mon 6:00 PM – 10:00 PM" en la zona horaria indicada. */
function formatRange(start, end, timeZone) {
  const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short" });
  const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  return dayFmt.format(start) + " " + timeFmt.format(start) + " – " + timeFmt.format(end);
}

function renderSchedule() {
  const body = document.getElementById("schedule-body");
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Zona horaria del visitante (si el navegador no la da, se usa UTC)
  let localTZ = "UTC";
  try { localTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { /* UTC */ }

  // Ordena por día y hora para mostrarlo de lunes a domingo
  const sorted = [...SCHEDULE].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7) || a.start.localeCompare(b.start));

  sorted.forEach((slot) => {
    const start = nextOccurrenceUTC(slot.day, slot.start);
    const end = new Date(start.getTime() + slot.hours * 3600 * 1000);

    const row = document.createElement("div");
    row.className = "schedule__row";
    row.setAttribute("role", "row");

    const cells = [
      { cls: "schedule__day", text: dayNames[slot.day] + " (UTC)" },
      { cls: "schedule__cell", label: "ET", text: formatRange(start, end, "America/New_York") },
      { cls: "schedule__cell", label: "UTC", text: formatRange(start, end, "UTC") },
      { cls: "schedule__cell schedule__cell--local", label: "Your time", text: formatRange(start, end, localTZ) },
    ];

    cells.forEach((c) => {
      const span = document.createElement("span");
      span.className = c.cls;
      span.setAttribute("role", "cell");
      if (c.label) span.setAttribute("data-label", c.label);
      span.textContent = c.text;
      row.appendChild(span);
    });

    body.appendChild(row);
  });
}

/* =====================================================================
   6. FOTOS
   Si un archivo de /assets/ no existe, se marca el marco con
   .is-missing y el CSS muestra qué archivo hay que subir.
   ===================================================================== */

function initPhotos() {
  document.querySelectorAll("[data-model-photo]").forEach((img) => {
    const markMissing = () => img.closest(".photo-frame").classList.add("is-missing");
    // La imagen pudo fallar antes de que corriera este script
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });
}

/* =====================================================================
   7. EXTRAS
   ===================================================================== */

/** Muestra la barra CTA inferior (solo móvil, ver CSS) al bajar 500px. */
function initStickyCta() {
  const bar = document.getElementById("sticky-cta");
  const onScroll = () => {
    const show = window.scrollY > 500;
    bar.classList.toggle("is-visible", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
    bar.querySelector("a").tabIndex = show ? 0 : -1;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** Abre los <dialog> de Privacy / Terms desde los botones del footer. */
function initDialogs() {
  document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.getAttribute("data-open-dialog"));
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });
}

/**
 * WIDGET DE ESTADO (pendiente)
 * Cuando Stripcash te dé el widget oficial de estado/online de la sala:
 *   1. Pega su código dentro de <div id="status-widget"> en index.html
 *      (o cárgalo aquí con JS si así lo indica Stripcash).
 *   2. Quita el atributo "hidden" de ese div.
 * No pongas nunca un "LIVE" escrito a mano: solo el estado que entregue el widget.
 */

/* =====================================================================
   ARRANQUE
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyAffiliateLinks();
  initAgeGate();
  renderProfile();
  renderSchedule();
  initPhotos();
  initStickyCta();
  initDialogs();
  document.getElementById("year").textContent = new Date().getFullYear();
});
