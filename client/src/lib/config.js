import { SPECIALTY_CATALOG } from './specialties.js'

// Coordonnées centralisées — modifiez ici pour mettre à jour tout le site
export const CONTACT = {
  phoneDisplay: '+216 25 423 800',
  phoneHref: 'tel:+21625423800',
  whatsappNumber: '21625423800',
  email: 'usmaennasr@gmail.com',
  address: ['Avenue Hédi Nouira', 'Ennasr 2, Ariana 2037', 'Tunisie']
}

export const whatsappLink = (text = "Bonjour USMA, je souhaite obtenir des informations sur vos services.") =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`

// Types d'intervention proposés dans les formulaires (devis, avis) : issus du catalogue des spécialités
export const SPECIALTIES = [...SPECIALTY_CATALOG.map((s) => s.name), 'Bilan / check-up médical', 'Autre']
