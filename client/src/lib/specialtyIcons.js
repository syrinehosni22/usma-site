import {
  Baby, Smile, SmilePlus, Bone, HeartPulse, Droplet, Activity, Venus, Brain, Eye, Ear,
  ShieldPlus, FlaskConical, Heart, Stethoscope, Dna, Wind, Accessibility, Bandage,
  Syringe, Wand2, Scissors, Leaf, TestTube, ScanLine, Microscope, Sparkles
} from 'lucide-react'

// Correspondance nom d'icône (catalogue) -> composant
const ICONS = {
  Baby, Smile, SmilePlus, Bone, HeartPulse, Droplet, Activity, Venus, Brain, Eye, Ear,
  ShieldPlus, FlaskConical, Heart, Stethoscope, Dna, Wind, Accessibility, Bandage,
  Syringe, Wand2, Scissors, Leaf, TestTube, ScanLine, Microscope
}

export const specialtyIcon = (name) => ICONS[name] || Sparkles

export const CATEGORY_ICONS = {
  Chirurgie: Activity,
  Médecine: Stethoscope,
  Esthétique: Sparkles,
  'Biologie & imagerie': Microscope
}
