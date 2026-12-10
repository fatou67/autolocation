import fs from 'node:fs'

const fichier = 'src/pages/Catalogue.jsx'
let code = fs.readFileSync(fichier, 'utf8')

const changements = [
  ['w-9 h-9 bg-red-600 rounded flex items-center justify-center', 'w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center'],
  ['flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs px-4 py-2 rounded transition-colors font-medium', 'border border-white/20 hover:bg-white/10 text-white text-xs px-4 py-2 rounded-full transition-colors font-medium'],
  ['text-green-400 font-bold', 'text-amber-400 font-bold'],
  ['bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors', 'bg-amber-500 hover:bg-amber-400 text-[#0b1020] px-4 py-2 rounded-full text-sm font-semibold transition-colors'],
  ['px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition-colors disabled:opacity-50', 'px-5 py-2 bg-amber-500 hover:bg-amber-400 text-[#0b1020] rounded-full text-sm font-semibold transition-colors disabled:opacity-50'],
  ['bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-medium transition-colors', 'bg-amber-500 hover:bg-amber-400 text-[#0b1020] px-3 py-1.5 rounded-full text-xs font-semibold transition-colors'],
  ['accent-blue-600', 'accent-amber-500'],
  ['text-blue-400 hover:text-blue-300', 'text-amber-400 hover:text-amber-300'],
  ['hover:border-blue-600/50', 'hover:border-amber-500/50'],
  ['focus:border-blue-600', 'focus:border-amber-500'],
  ['Location de véhicules au Sénégal', 'Location de voitures'],
  ['Louez votre véhicule idéal', 'Trouvez votre voiture'],
  ['Choisissez parmi nos véhicules disponibles et réservez en quelques clics. Paiement et remise des clés à convenir avec nous.', 'Choisissez un véhicule et envoyez votre demande. On vous rappelle pour confirmer et fixer la remise des clés.'],
  ['🔍 Rechercher une voiture...', 'Marque ou modèle'],
  ['Réinitialiser', 'Effacer'],
  ['✅ Votre demande de réservation a bien été envoyée. Nous vous contacterons très bientôt par téléphone ou WhatsApp.', 'Demande bien reçue. On vous appelle très vite pour confirmer.'],
  ['Aucun véhicule trouvé avec ces critères.', 'Aucune voiture ne correspond à votre recherche.'],
  ['+ Laisser un avis', 'Donner mon avis'],
  ['Confirmer la réservation', 'Envoyer ma demande'],
]

let manquants = 0
for (const [avant, apres] of changements) {
  const n = code.split(avant).length - 1
  if (n === 0) {
    manquants++
    console.log('NON TROUVÉ :', avant.slice(0, 60))
  } else {
    code = code.split(avant).join(apres)
    console.log('ok (' + n + ')   :', avant.slice(0, 60))
  }
}

fs.writeFileSync(fichier, code)
console.log('\nTerminé. ' + (changements.length - manquants) + '/' + changements.length + ' changements appliqués.')