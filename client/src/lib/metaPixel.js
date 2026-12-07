// Pixel Meta (Facebook / Instagram)
// Identifiant du pixel USMA ci-dessous. La variable VITE_META_PIXEL_ID (client/.env.example)
// permet d'en utiliser un autre sans modifier le code.
//
// Pour respecter les règles de Meta sur les données de santé, aucun détail médical
// (intervention, spécialité) ni donnée personnelle (nom, email, téléphone) n'est envoyé :
// seulement le nom de l'événement.

const DEFAULT_PIXEL_ID = '2508303909700391'

export const PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID || DEFAULT_PIXEL_ID).trim()

let started = false

export function initMetaPixel() {
  if (started || !PIXEL_ID || typeof window === 'undefined') return
  if (!/^\d{5,20}$/.test(PIXEL_ID)) {
    console.warn('[pixel] VITE_META_PIXEL_ID invalide : il doit contenir uniquement des chiffres.')
    return
  }
  started = true

  // Code officiel de Meta (fbevents.js)
  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    }
    if (!f._fbq) f._fbq = n
    n.push = n
    n.loaded = !0
    n.version = '2.0'
    n.queue = []
    t = b.createElement(e)
    t.async = !0
    t.src = v
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
  /* eslint-enable */

  window.fbq('init', PIXEL_ID)
  window.fbq('track', 'PageView')

  // Clics sur WhatsApp et sur le téléphone, partout sur le site → « Contact »
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.includes('wa.me/')) track('Contact', { method: 'whatsapp' })
      else if (href.startsWith('tel:')) track('Contact', { method: 'telephone' })
    },
    { capture: true }
  )
}

// Envoie un événement standard (Lead, Contact, ViewContent…)
export function track(event, params) {
  if (!started || typeof window.fbq !== 'function') return
  try {
    params ? window.fbq('track', event, params) : window.fbq('track', event)
  } catch {
    /* le pixel ne doit jamais bloquer le site */
  }
}
