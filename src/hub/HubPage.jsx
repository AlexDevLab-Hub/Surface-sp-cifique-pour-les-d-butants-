import { Link } from 'react-router-dom'
import { hubIcons } from './hubIcons'
import './hub.css'

// Each technique has one unique identity. Set route only when a module is ready.
const techniques = [
  { id: 'sampling', fr: 'Échantillonnage', en: 'Sampling', color: '#A3E635' },
  { id: 'xrf', fr: 'Fluorescence X', en: 'X-ray fluorescence', color: '#2DD4BF' },
  { id: 'mercury', fr: 'Porosité mercure', en: 'Mercury porosimetry', color: '#CBD5E1' },
  { id: 'xrd', fr: 'Diffraction X', en: 'X-ray diffraction', color: '#A78BFA' },
  { id: 'adsorption', fr: 'Adsorption d’azote', en: 'Nitrogen adsorption', color: '#22D3EE', route: '/adsorption' },
  { id: 'physical', fr: 'Mesures physiques', en: 'Physical measurements', color: '#FBBF24' },
  { id: 'icp', fr: 'ICP', en: 'ICP', color: '#F472B6' },
  { id: 'mpaes', fr: 'MP-AES', en: 'MP-AES', color: '#FB923C' },
  { id: 'environment', fr: 'ICP environnement', en: 'Environmental ICP', color: '#38BDF8' },
  { id: 'chemistry', fr: 'Chimie', en: 'Chemistry', color: '#F87171' },
]

function TechniqueTile({ technique, language }) {
  const available = Boolean(technique.route)
  const title = technique[language] || technique.fr
  const status = language === 'en' ? 'Coming soon' : 'Prochainement'
  const contents = (
    <>
      <header className="qpa-tile-heading">
        <h2>{title}</h2>
        <span className="qpa-tile-rule" aria-hidden="true" />
      </header>
      {/* Only static, local SVG strings authored for this project; never user input. */}
      <div className="qpa-tile-visual" aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: hubIcons[technique.id][available ? 'active' : 'inactive'] }} />
      <div className="qpa-tile-status-space">
        {!available && <span className="qpa-tile-status">{status}</span>}
      </div>
    </>
  )
  const className = 'qpa-tile qpa-' + technique.id + (available ? ' qpa-available' : ' qpa-upcoming')
  const style = { '--qpa-tile-color': technique.color }
  return available ? (
    <Link className={className} style={style} to={technique.route}>{contents}</Link>
  ) : (
    <article className={className} style={style}>{contents}</article>
  )
}

function LanguageFlag({ lang }) {
  return lang === 'fr' ? (
    <svg className="languageFlag" viewBox="0 0 3 2" aria-hidden="true" focusable="false">
      <path fill="#002395" d="M0 0h1v2H0z" />
      <path fill="#fff" d="M1 0h1v2H1z" />
      <path fill="#ed2939" d="M2 0h1v2H2z" />
    </svg>
  ) : (
    <svg className="languageFlag" viewBox="0 0 19 10" aria-hidden="true" focusable="false">
      <path fill="#fff" d="M0 0h19v10H0z" />
      <path stroke="#b31942" strokeWidth="0.76923" fill="none" d="M0 0.3846h19M0 1.9231h19M0 3.4615h19M0 5.0000h19M0 6.5385h19M0 8.0769h19M0 9.6154h19" />
      <path fill="#0a3161" d="M0 0h7.6v5.3846H0z" />
      <path fill="#fff" d="M0.63 0.07L0.69 0.22L0.85 0.23L0.72 0.33L0.77 0.49L0.63 0.40L0.49 0.49L0.54 0.33L0.41 0.23L0.57 0.22ZM1.90 0.07L1.95 0.22L2.12 0.23L1.99 0.33L2.03 0.49L1.90 0.40L1.76 0.49L1.81 0.33L1.68 0.23L1.84 0.22ZM3.16 0.07L3.22 0.22L3.38 0.23L3.25 0.33L3.30 0.49L3.16 0.40L3.03 0.49L3.07 0.33L2.95 0.23L3.11 0.22ZM4.43 0.07L4.49 0.22L4.65 0.23L4.52 0.33L4.57 0.49L4.43 0.40L4.30 0.49L4.34 0.33L4.21 0.23L4.38 0.22ZM5.70 0.07L5.75 0.22L5.92 0.23L5.79 0.33L5.83 0.49L5.70 0.40L5.56 0.49L5.61 0.33L5.48 0.23L5.64 0.22ZM6.96 0.07L7.02 0.22L7.18 0.23L7.06 0.33L7.10 0.49L6.96 0.40L6.83 0.49L6.87 0.33L6.75 0.23L6.91 0.22ZM1.27 0.67L1.33 0.82L1.49 0.83L1.36 0.93L1.41 1.08L1.27 0.99L1.13 1.08L1.18 0.93L1.05 0.83L1.21 0.82ZM2.54 0.67L2.59 0.82L2.76 0.83L2.63 0.93L2.67 1.08L2.54 0.99L2.40 1.08L2.45 0.93L2.32 0.83L2.48 0.82ZM3.80 0.67L3.86 0.82L4.02 0.83L3.89 0.93L3.94 1.08L3.80 0.99L3.67 1.08L3.71 0.93L3.59 0.83L3.75 0.82ZM5.07 0.67L5.13 0.82L5.29 0.83L5.16 0.93L5.21 1.08L5.07 0.99L4.94 1.08L4.98 0.93L4.85 0.83L5.02 0.82ZM6.34 0.67L6.39 0.82L6.56 0.83L6.43 0.93L6.47 1.08L6.34 0.99L6.20 1.08L6.25 0.93L6.12 0.83L6.28 0.82ZM0.63 1.27L0.69 1.42L0.85 1.42L0.72 1.53L0.77 1.68L0.63 1.59L0.49 1.68L0.54 1.53L0.41 1.42L0.57 1.42ZM1.90 1.27L1.95 1.42L2.12 1.42L1.99 1.53L2.03 1.68L1.90 1.59L1.76 1.68L1.81 1.53L1.68 1.42L1.84 1.42ZM3.16 1.27L3.22 1.42L3.38 1.42L3.25 1.53L3.30 1.68L3.16 1.59L3.03 1.68L3.07 1.53L2.95 1.42L3.11 1.42ZM4.43 1.27L4.49 1.42L4.65 1.42L4.52 1.53L4.57 1.68L4.43 1.59L4.30 1.68L4.34 1.53L4.21 1.42L4.38 1.42ZM5.70 1.27L5.75 1.42L5.92 1.42L5.79 1.53L5.83 1.68L5.70 1.59L5.56 1.68L5.61 1.53L5.48 1.42L5.64 1.42ZM6.96 1.27L7.02 1.42L7.18 1.42L7.06 1.53L7.10 1.68L6.96 1.59L6.83 1.68L6.87 1.53L6.75 1.42L6.91 1.42ZM1.27 1.86L1.33 2.02L1.49 2.02L1.36 2.12L1.41 2.28L1.27 2.19L1.13 2.28L1.18 2.12L1.05 2.02L1.21 2.02ZM2.54 1.86L2.59 2.02L2.76 2.02L2.63 2.12L2.67 2.28L2.54 2.19L2.40 2.28L2.45 2.12L2.32 2.02L2.48 2.02ZM3.80 1.86L3.86 2.02L4.02 2.02L3.89 2.12L3.94 2.28L3.80 2.19L3.67 2.28L3.71 2.12L3.59 2.02L3.75 2.02ZM5.07 1.86L5.13 2.02L5.29 2.02L5.16 2.12L5.21 2.28L5.07 2.19L4.94 2.28L4.98 2.12L4.85 2.02L5.02 2.02ZM6.34 1.86L6.39 2.02L6.56 2.02L6.43 2.12L6.47 2.28L6.34 2.19L6.20 2.28L6.25 2.12L6.12 2.02L6.28 2.02ZM0.63 2.46L0.69 2.62L0.85 2.62L0.72 2.72L0.77 2.88L0.63 2.79L0.49 2.88L0.54 2.72L0.41 2.62L0.57 2.62ZM1.90 2.46L1.95 2.62L2.12 2.62L1.99 2.72L2.03 2.88L1.90 2.79L1.76 2.88L1.81 2.72L1.68 2.62L1.84 2.62ZM3.16 2.46L3.22 2.62L3.38 2.62L3.25 2.72L3.30 2.88L3.16 2.79L3.03 2.88L3.07 2.72L2.95 2.62L3.11 2.62ZM4.43 2.46L4.49 2.62L4.65 2.62L4.52 2.72L4.57 2.88L4.43 2.79L4.30 2.88L4.34 2.72L4.21 2.62L4.38 2.62ZM5.70 2.46L5.75 2.62L5.92 2.62L5.79 2.72L5.83 2.88L5.70 2.79L5.56 2.88L5.61 2.72L5.48 2.62L5.64 2.62ZM6.96 2.46L7.02 2.62L7.18 2.62L7.06 2.72L7.10 2.88L6.96 2.79L6.83 2.88L6.87 2.72L6.75 2.62L6.91 2.62ZM1.27 3.06L1.33 3.21L1.49 3.22L1.36 3.32L1.41 3.48L1.27 3.38L1.13 3.48L1.18 3.32L1.05 3.22L1.21 3.21ZM2.54 3.06L2.59 3.21L2.76 3.22L2.63 3.32L2.67 3.48L2.54 3.38L2.40 3.48L2.45 3.32L2.32 3.22L2.48 3.21ZM3.80 3.06L3.86 3.21L4.02 3.22L3.89 3.32L3.94 3.48L3.80 3.38L3.67 3.48L3.71 3.32L3.59 3.22L3.75 3.21ZM5.07 3.06L5.13 3.21L5.29 3.22L5.16 3.32L5.21 3.48L5.07 3.38L4.94 3.48L4.98 3.32L4.85 3.22L5.02 3.21ZM6.34 3.06L6.39 3.21L6.56 3.22L6.43 3.32L6.47 3.48L6.34 3.38L6.20 3.48L6.25 3.32L6.12 3.22L6.28 3.21ZM0.63 3.66L0.69 3.81L0.85 3.82L0.72 3.92L0.77 4.07L0.63 3.98L0.49 4.07L0.54 3.92L0.41 3.82L0.57 3.81ZM1.90 3.66L1.95 3.81L2.12 3.82L1.99 3.92L2.03 4.07L1.90 3.98L1.76 4.07L1.81 3.92L1.68 3.82L1.84 3.81ZM3.16 3.66L3.22 3.81L3.38 3.82L3.25 3.92L3.30 4.07L3.16 3.98L3.03 4.07L3.07 3.92L2.95 3.82L3.11 3.81ZM4.43 3.66L4.49 3.81L4.65 3.82L4.52 3.92L4.57 4.07L4.43 3.98L4.30 4.07L4.34 3.92L4.21 3.82L4.38 3.81ZM5.70 3.66L5.75 3.81L5.92 3.82L5.79 3.92L5.83 4.07L5.70 3.98L5.56 4.07L5.61 3.92L5.48 3.82L5.64 3.81ZM6.96 3.66L7.02 3.81L7.18 3.82L7.06 3.92L7.10 4.07L6.96 3.98L6.83 4.07L6.87 3.92L6.75 3.82L6.91 3.81ZM1.27 4.26L1.33 4.41L1.49 4.41L1.36 4.52L1.41 4.67L1.27 4.58L1.13 4.67L1.18 4.52L1.05 4.41L1.21 4.41ZM2.54 4.26L2.59 4.41L2.76 4.41L2.63 4.52L2.67 4.67L2.54 4.58L2.40 4.67L2.45 4.52L2.32 4.41L2.48 4.41ZM3.80 4.26L3.86 4.41L4.02 4.41L3.89 4.52L3.94 4.67L3.80 4.58L3.67 4.67L3.71 4.52L3.59 4.41L3.75 4.41ZM5.07 4.26L5.13 4.41L5.29 4.41L5.16 4.52L5.21 4.67L5.07 4.58L4.94 4.67L4.98 4.52L4.85 4.41L5.02 4.41ZM6.34 4.26L6.39 4.41L6.56 4.41L6.43 4.52L6.47 4.67L6.34 4.58L6.20 4.67L6.25 4.52L6.12 4.41L6.28 4.41ZM0.63 4.85L0.69 5.01L0.85 5.01L0.72 5.11L0.77 5.27L0.63 5.18L0.49 5.27L0.54 5.11L0.41 5.01L0.57 5.01ZM1.90 4.85L1.95 5.01L2.12 5.01L1.99 5.11L2.03 5.27L1.90 5.18L1.76 5.27L1.81 5.11L1.68 5.01L1.84 5.01ZM3.16 4.85L3.22 5.01L3.38 5.01L3.25 5.11L3.30 5.27L3.16 5.18L3.03 5.27L3.07 5.11L2.95 5.01L3.11 5.01ZM4.43 4.85L4.49 5.01L4.65 5.01L4.52 5.11L4.57 5.27L4.43 5.18L4.30 5.27L4.34 5.11L4.21 5.01L4.38 5.01ZM5.70 4.85L5.75 5.01L5.92 5.01L5.79 5.11L5.83 5.27L5.70 5.18L5.56 5.27L5.61 5.11L5.48 5.01L5.64 5.01ZM6.96 4.85L7.02 5.01L7.18 5.01L7.06 5.11L7.10 5.27L6.96 5.18L6.83 5.27L6.87 5.11L6.75 5.01L6.91 5.01Z" />
    </svg>
  )
}

export default function HubPage({ language, setLanguage }) {
  return (
    <main className="qpa-hub">
      <header className="qpa-hub-header">
        <h1>QPA Learning</h1>
        <div className="qpa-hub-language" role="group" aria-label={language === 'en' ? 'Language' : 'Langue'}>
          {['fr', 'en'].map((lang) => (
            <button type="button" key={lang} aria-pressed={language === lang}
              onClick={() => setLanguage(lang)}><LanguageFlag lang={lang} />{lang.toUpperCase()}</button>
          ))}
        </div>
      </header>
      <section className="qpa-hub-grid" aria-label={language === 'en' ? 'Laboratory techniques' : 'Techniques du laboratoire'}>
        {techniques.map((technique) => (
          <TechniqueTile key={technique.id} technique={technique} language={language} />
        ))}
      </section>
    </main>
  )
}
