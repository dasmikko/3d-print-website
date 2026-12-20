// Kontaktoplysninger og mailto-skabeloner, så de kun står ét sted.

export const EMAIL = 'tilbud@holbaek3dprint.dk'
export const PHONE = '29 93 13 65'
export const PHONE_HREF = 'tel:+4529931365'
export const PHONE_HOURS = 'hverdage efter 16, weekend 10–18'
export const ADDRESS = 'Baggesens Have 30, 4300 Holbæk'

export const FACEBOOK_URL = 'https://www.facebook.com/holbaek3dprint/'
export const INSTAGRAM_URL = 'https://www.instagram.com/holbaek3dprint/'
export const TRUSTPILOT_URL = 'https://dk.trustpilot.com/review/holbaek3dprint.dk'

function mailto (subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** "Skriv en mail" – almindelig forespørgsel på et tilbud. */
export const MAILTO_TILBUD = mailto('Ønske om tilbud', [
  'Hej Mikkel',
  '',
  'Hvad skal printes (og hvad skal det bruges til):',
  '',
  'Fil eller link (STL, MakerWorld/Thingiverse eller billede):',
  '',
  'Antal:',
  '',
  'Farve(r):',
  '',
  'Hvornår har du brug for det:',
  '',
  'Afhentning eller forsendelse:',
  ''
].join('\n'))

/** Tegneopgaver har sin egen skabelon. */
export const MAILTO_TEGNEOPGAVE = mailto('Tegneopgave', [
  'Hej Mikkel',
  '',
  'Hvad skal tegnes, og hvad skal det bruges til:',
  '',
  'Mål (gerne et billede med en lineal ved siden af):',
  '',
  'Antal printede stk.:',
  ''
].join('\n'))

/**
 * YouTube-video, der kører lydløst i løkke i forsidens hero.
 * Indsæt video-id'et (fx 'dQw4w9WgXcQ' fra youtube.com/watch?v=dQw4w9WgXcQ).
 * Er det tomt, vises hero-billedet i stedet.
 */
export const HERO_YOUTUBE_ID = 'mByilpgdNYU'
