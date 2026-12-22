// Medición (Google Tag Manager con GA4 y Google Ads, y píxel de Meta).
// Solo se carga si la persona acepta las cookies (Consent Mode v2). Los IDs no son secretos;
// las claves y contraseñas nunca van aquí.

export const GTM_ID = "GTM-XXXXXXX";
export const META_PIXEL_ID = "000000000000000";
export const GTM_ACTIVO = !GTM_ID.includes("XXXX");
export const META_ACTIVO = !/^0+$/.test(META_PIXEL_ID);
const CLAVE = "dm-cookies";

function gtag() {
  window.dataLayer.push(arguments);
}

export function iniciarConsentimiento() {
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
  const valor = leerConsentimiento();
  if (valor === "si") cargarMedicion();
  return valor;
}

export function leerConsentimiento() {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

export function guardarConsentimiento(valor) {
  try {
    localStorage.setItem(CLAVE, valor);
  } catch {
    // Sin almacenamiento: se vuelve a preguntar en la siguiente visita
  }
  if (valor === "si") cargarMedicion();
  else retirarMedicion();
  window.dispatchEvent(new CustomEvent("dm-cookies", { detail: valor }));
}

/** Si se rechaza después de aceptar: se deniega el permiso a Google y Meta y se borran sus cookies. */
function retirarMedicion() {
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
  if (window.fbq) window.fbq("consent", "revoke");
  const dominios = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^(_ga|_gid|_gat|_fbp|_fbc)/.test(n)).forEach((n) => {
    dominios.forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`; });
  });
}

function cargarMedicion() {
  gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
  if (GTM_ACTIVO) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(s);
  }
  if (META_ACTIVO && !window.fbq) {
    const n = (window.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }
}

/** Clics a WhatsApp y a llamar: evento contacto (Google) y Contact (Meta). */
let escuchando = false;
export function escucharConversiones() {
  if (escuchando) return;
  escuchando = true;
  document.addEventListener("click", (e) => {
    const enlace = e.target.closest("a[href^='https://wa.me'], a[href^='tel:']");
    if (!enlace) return;
    const canal = enlace.href.startsWith("tel:") ? "llamada" : "whatsapp";
    window.dataLayer.push({ event: "contacto", canal, cta: enlace.dataset.cta || "general", pagina: location.pathname });
    if (window.fbq) window.fbq("track", "Contact", { content_name: canal });
  });
}
