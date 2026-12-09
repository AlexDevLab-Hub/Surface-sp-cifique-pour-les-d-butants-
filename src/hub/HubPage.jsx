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

export default function HubPage({ language, setLanguage }) {
  return (
    <main className="qpa-hub">
      <header className="qpa-hub-header">
        <h1>QPA Learning</h1>
        <div className="qpa-hub-language" role="group" aria-label={language === 'en' ? 'Language' : 'Langue'}>
          {['fr', 'en'].map((lang) => (
            <button type="button" key={lang} aria-pressed={language === lang}
              onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>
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
