import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'
import HubPage from './hub/HubPage.jsx'

const translations = {
  "en": {
    "Intro": "Intro",
    "Surface": "Surface",
    "Pores": "Pores",
    "Dégazage": "Degassing",
    "Le dégazage : nettoyer la surface avant l’analyse": "Degassing: cleaning the surface before analysis",
    "Avant toute analyse d’adsorption, l’échantillon doit être dégazé afin d’éliminer les molécules déjà présentes sur sa surface et dans sa porosité. Cette étape combine une mise sous vide et une chauffe contrôlée afin de libérer la surface avant l’introduction de l’azote.": "Before any adsorption analysis, the sample must be degassed to remove molecules already present on its surface and within its porosity. This step combines vacuum and controlled heating to free the surface before nitrogen is introduced.",
    "1. Surface encombrée": "1. Occupied surface",
    "Avant le dégazage, la surface et les pores peuvent contenir de l’eau, des solvants ou d’autres molécules adsorbées.": "Before degassing, the surface and pores may contain water, solvents or other adsorbed molecules.",
    "Ces molécules occupent une partie de la surface, ce qui empêchera ensuite l’azote de s’y déposer.": "These molecules occupy part of the surface, preventing nitrogen from subsequently adsorbing there.",
    "2. Mise sous vide": "2. Vacuum",
    "Le vide permet d’évacuer progressivement une partie des molécules piégées dans la porosité.": "Vacuum progressively removes some of the molecules trapped within the porosity.",
    "Les molécules les moins fortement retenues quittent d’abord la surface.": "The least strongly retained molecules leave the surface first.",
    "3. Chauffe + dégazage": "3. Heating + degassing",
    "La chauffe accélère la désorption des molécules encore retenues.": "Heating accelerates the desorption of molecules that are still retained.",
    "Combinée au vide, elle permet de nettoyer complètement la surface avant l’analyse.": "Combined with vacuum, it completely cleans the surface before analysis.",
    "Vue simplifiée du dégazage": "Simplified view of degassing",
    "Introduction N2": "N2 Introduction",
    "Introduction de l’azote": "Nitrogen introduction",
    "Après le dégazage, l’azote est introduit dans la cellule. Le refroidissement de l’échantillon favorise ensuite son adsorption à la surface du matériau.": "After degassing, nitrogen is introduced into the cell. Cooling the sample then promotes its adsorption onto the material surface.",
    "1. Cellule prête": "1. Cell ready",
    "Le matériau à analyser est placé dans la cellule. Le Dewar est encore en position basse.": "The material to be analysed is placed in the cell. The Dewar is still in its lower position.",
    "2. Introduction de l’azote": "2. Nitrogen introduction",
    "L’azote entre dans la cellule sous forme gazeuse. Une petite partie s’adsorbe à la surface et dans la porosité du matériau, tandis que le reste demeure libre dans la cellule.": "Nitrogen enters the cell as a gas. A small proportion adsorbs onto the surface and within the material’s porosity, while the rest remains free in the cell.",
    "3. Refroidissement": "3. Cooling",
    "Le Dewar monte, la cellule se refroidit. Les molécules d’azote se condensent progressivement et viennent s’adsorber à la surface et dans la porosité du matériau.": "The Dewar rises and the cell cools. Nitrogen molecules gradually condense and adsorb onto the surface and within the material’s porosity.",
    "Adsorption": "Adsorption",
    "Conclusion": "Conclusion",
    "Comprendre l'adsorption d'azote": "Understanding nitrogen adsorption",
    "Une bille peut sembler petite, mais révéler une surface interne immense grâce à sa porosité.": "A bead may seem small, yet reveal an immense internal surface thanks to its porosity.",
    "Explorer le parcours :": "Explore the pathway:",
    "Déterminations": "Determinations",
    "Appareils": "Instruments",
    "1. L’idée de base": "1. The basic idea",
    "Ce n’est pas le volume qui compte, c’est la surface accessible.": "What matters is not the volume, but the accessible surface area.",
    "Imaginez une bille compacte : l’azote peut seulement toucher l’extérieur.": "Imagine a compact bead: nitrogen can only touch the outside.",
    "Maintenant, imaginez une bille remplie de tunnels minuscules : l’azote peut entrer et toucher beaucoup plus de parois. La surface disponible augmente fortement.": "Now imagine a bead filled with tiny tunnels: nitrogen can enter and touch many more walls. The available surface area increases sharply.",
    "Compact": "Compact",
    "Peu de surface accessible.": "Little accessible surface area.",
    "Poreux": "Porous",
    "Des cavités ajoutent de la surface interne.": "Cavities add internal surface area.",
    "Microporeux": "Microporous",
    "Beaucoup de petits pores créent une surface énorme.": "Many small pores create a huge surface area.",
    "2. Les types de pores": "2. Types of pores",
    "Micropores, mésopores et macropores.": "Micropores, mesopores and macropores.",
    "Les micropores sont très étroits, les mésopores sont intermédiaires, et les macropores sont de grandes cavités.": "Micropores are very narrow, mesopores are intermediate, and macropores are large cavities.",
    "Micropore": "Micropore",
    "Mésopore": "Mesopore",
    "Macropore": "Macropore",
    "Pore très étroit.": "Very narrow pore.",
    "Pore de taille intermédiaire.": "Intermediate-size pore.",
    "Grande cavité.": "Large cavity.",
    "3. P/P₀": "3. P/P₀",
    "Fais varier P/P₀ et observe le remplissage.": "Adjust P/P₀ and observe the filling.",
    "P représente la pression de l'azote gazeux autour du matériau analysé.": "P represents the pressure of nitrogen gas around the analyzed material.",
    "P₀ est la pression de saturation de l’azote. C'est a dire la pression à laquelle il se liquéfie.": "P₀ is the saturation pressure of nitrogen, meaning the pressure at which it liquefies.",
    "P/P₀ indique à quel point on se rapproche de cette saturation.": "P/P₀ indicates how close we are to this saturation.",
    "Pression nulle": "Zero pressure",
    "Aucune molécule d’azote n’est adsorbée. La surface du matériau est libre.": "No nitrogen molecule is adsorbed. The material surface is free.",
    "Micropores": "Micropores",
    "À très faible P/P₀, les micropores commencent déjà à se remplir.": "At very low P/P₀, micropores already begin to fill.",
    "Adsorption progressive": "Progressive adsorption",
    "Les micropores sont largement remplis. Les mésopores commencent à se remplir à leur tour.": "Micropores are largely filled. Mesopores begin to fill in turn.",
    "Condensation capillaire": "Capillary condensation",
    "Les mésopores peuvent se remplir plus fortement par condensation capillaire.": "Mesopores can fill more strongly through capillary condensation.",
    "Proche de la saturation": "Close to saturation",
    "À l’approche de la saturation, l’azote atteint progressivement les plus grandes cavités du matériau.": "As saturation is approached, nitrogen progressively reaches the largest cavities of the material.",
    "4. Séquence d’adsorption": "4. Adsorption sequence",
    "Micropores, monocouche, multicouche, puis condensation.": "Micropores, monolayer, multilayer, then condensation.",
    "L’azote ne remplit pas tout d’un coup. Il commence par les zones les plus attractives, puis forme des couches sur la surface, avant de condenser dans certains pores.": "Nitrogen does not fill everything at once. It starts with the most attractive zones, then forms layers on the surface before condensing in some pores.",
    "1. Remplissage des micropores": "1. Micropore filling",
    "Les micropores se remplissent en premier : c’est un remplissage de volume très étroit. (environ P/P0 = 0,1)": "Micropores fill first: this is the filling of a very narrow volume. (around P/P0 = 0.1)",
    "2. Monocouche": "2. Monolayer",
    "Une première couche d’azote se forme sur les parois internes accessibles. C’est a ce moment là que nous relevont la BET. (environ P/P0 = 0,3)": "A first layer of nitrogen forms on the accessible internal walls. This is when BET is measured. (around P/P0 = 0.3)",
    "3. Multicouche": "3. Multilayer",
    "À mesure que l’adsorption progresse, les molécules d’azote s’empilent et forment plusieurs couches sur la surface du matériau.": "As adsorption progresses, nitrogen molecules stack and form several layers on the material surface.",
    "4. Condensation capillaire": "4. Capillary condensation",
    "À l’approche de la pression de saturation, l’azote commence à se condenser dans les pores. La porosité accessible se remplit progressivement jusqu’à permettre l’estimation du volume poreux total. (environ P/P₀ = 0,995)": "As saturation pressure is approached, nitrogen begins to condense in the pores. The accessible porosity progressively fills until the total pore volume can be estimated. (around P/P₀ = 0.995)",
    "Étape": "Step",
    "Vue simplifiée dans un micropore": "Simplified view inside a micropore",
    "Vue simplifiée dans un mésopore": "Simplified view inside a mesopore",
    "Vue simplifiée dans un macropore": "Simplified view inside a macropore",
    "Micropore → monocouche → multicouche → condensation de l'azote": "Micropore → monolayer → multilayer → nitrogen condensation",
    "5. Conclusion": "5. Conclusion",
    "L’adsorption d’azote révèle la surface cachée des matériaux.": "Nitrogen adsorption reveals the hidden surface of materials.",
    "Toute la mesure BET consiste à estimer combien de surface est accessible aux molécules d’azote.": "The whole BET measurement consists of estimating how much surface area is accessible to nitrogen molecules.",
    "Plus les molécules peuvent accéder à des parois internes, plus la surface spécifique calculée est élevée.": "The more molecules can access internal walls, the higher the calculated specific surface area.",
    "Explorer les différentes déterminations à l'azote": "Explore the different nitrogen determinations",
    "Surface accessible limitée": "Limited accessible surface area",
    "Surface interne accessible": "Accessible internal surface area",
    "Plus les molécules accèdent à des surfaces internes, plus la surface BET calculée augmente.": "The more molecules access internal surfaces, the more the calculated BET surface area increases.",
    "Reprendre l’animation": "Resume animation",
    "Mettre l’animation en pause": "Pause animation",
    "← Retour": "← Back",
    "Des équipements adaptés à chaque niveau de caractérisation.": "Equipment suited to each level of characterization.",
    "Chaque analyse d’adsorption d’azote nécessite un équipement adapté à la précision recherchée. Notre laboratoire dispose de plusieurs instruments complémentaires permettant de réaliser des mesures de surface spécifique, de volume poreux total et de microporosité.": "Each nitrogen adsorption analysis requires equipment suited to the required precision. Our laboratory has several complementary instruments for measuring specific surface area, total pore volume and microporosity.",
    "Nos appareils de mesure": "Our measuring instruments",
    "Contrôle qualité": "Quality control",
    "Les performances de nos instruments sont régulièrement contrôlées à l’aide de références certifiées Micromeritics afin de garantir la justesse et la reproductibilité des résultats.": "The performance of our instruments is regularly checked using certified Micromeritics references to ensure the accuracy and reproducibility of the results.",
    "Nos équipements": "Our equipment",
    "Survolez un appareil pour afficher ses caractéristiques": "Hover over an instrument to display its characteristics",
    "L’ASAP 2420 est principalement dédié aux analyses de routine et à la détermination des BET. Cet instrument est privilégié pour les échantillons susceptibles de contenir des composés pouvant polluer le circuit d’analyse, notamment certains produits chlorés ou issus d’unités de raffinage.": "The ASAP 2420 is mainly dedicated to routine analyses and BET determination. This instrument is preferred for samples likely to contain compounds that could contaminate the analysis circuit, especially some chlorinated products or products from refining units.",
    "Plus récent, l’ASAP 2425 offre de meilleures performances à faible P/P₀. Il est utilisé pour la détermination des BET, VPT ainsi que pour les isothermes nécessitant une visibilité sur la fin de la microporosité. Cet instrument est réservé aux produits ne présentant aucun risque de pollution.": "More recent, the ASAP 2425 offers better performance at low P/P₀. It is used for BET and TPV determination as well as for isotherms requiring visibility at the end of the microporosity range. This instrument is reserved for products presenting no risk of contamination.",
    "Cet appareil de haute précision, capable d’atteindre des vides très profonds, est principalement utilisé pour l’analyse micropore afin d’avoir une visibilité totale de la zone microporeuse.": "This high-precision instrument, capable of reaching very deep vacuums, is mainly used for micropore analysis to provide full visibility of the microporous region.",
    "Smart VacPrep": "Smart VacPrep",
    "Dégazage sous vide de 6 échantillons simultanément, capable d’atteindre 450 °C et des niveaux de vide très profonds grâce à sa pompe turbomoléculaire.": "Vacuum degassing of 6 samples simultaneously, capable of reaching 450 °C and very deep vacuum levels thanks to its turbomolecular pump.",
    "Pompe à vide hydraulique": "Hydraulic vacuum pump",
    "Production du vide primaire utilisé lors des opérations de dégazage et d'analyse sur l'ASAP 2420.": "Production of the primary vacuum used during degassing and analysis operations on the ASAP 2420.",
    "Pompe à vide à membrane": "Diaphragm vacuum pump",
    "Production d’un vide primaire, propre et sans huile pour les opérations de dégazage et d'analyse sur l'ASAP 2425, Smart VacPrep et 3Flex.": "Production of a clean, oil-free primary vacuum for degassing and analysis operations on the ASAP 2425, Smart VacPrep and 3Flex.",
    "Pompe à vide turbomoléculaire": "Turbomolecular vacuum pump",
    "Obtention d’un vide secondaire très poussé indispensable aux analyses de haute précision. Ce type de pompe est utilisé sur l'ASAP 2425, Smart VacPrep et 3Flex.": "Obtaining a very high secondary vacuum, essential for high-precision analyses. This type of pump is used on the ASAP 2425, Smart VacPrep and 3Flex.",
    "Balance de précision 0,0001 g": "Precision balance 0.0001 g",
    "Pesée précise des échantillons afin de garantir la fiabilité des résultats.": "Precise weighing of samples to ensure the reliability of the results.",
    "Unité antistatique": "Antistatic unit",
    "Réduction des charges électrostatiques susceptibles d’influencer les opérations de pesée.": "Reduction of electrostatic charges likely to influence weighing operations.",
    "Que peut-on déterminer avec une analyse d'adsorption à l'azote ?": "What can be determined with a nitrogen adsorption analysis?",
    "L’adsorption d’azote ne sert pas uniquement à mesurer la surface spécifique BET. Différentes zones de l’isotherme permettent également d’obtenir des informations complémentaires sur la porosité du matériau analysé.": "Nitrogen adsorption is not only used to measure BET specific surface area. Different regions of the isotherm also provide additional information about the porosity of the analyzed material.",
    "Surface BET": "BET surface area",
    "Dans cette zone de l’isotherme, les molécules d’azote recouvrent progressivement la surface du matériau sous forme de monocouche. L’analyse de cinq points de mesure permet alors de calculer la surface spécifique BET.": "In this region of the isotherm, nitrogen molecules progressively cover the material surface as a monolayer. The analysis of five measurement points then allows the BET specific surface area to be calculated.",
    "Zone BET : environ P/P₀ = 0,05 à 0,30": "BET region: around P/P₀ = 0.05 to 0.30",
    "Volume poreux total": "Total pore volume",
    "Lorsque P/P0 s'approche de 1, l’azote remplit progressivement l’ensemble de la porosité. La quantité totale de gaz adsorbée permet alors d’estimer le volume poreux total du matériau.": "When P/P0 approaches 1, nitrogen progressively fills the entire porosity. The total quantity of adsorbed gas then allows the total pore volume of the material to be estimated.",
    "Lecture proche de P/P₀ = 1": "Reading close to P/P₀ = 1",
    "Isotherme": "Isotherm",
    "Au-delà de la surface spécifique BET et du volume poreux total, l’analyse de l’isotherme complet apporte des informations précieuses, notamment sur la répartition de la porosité, la taille et la forme des pores.": "Beyond BET specific surface area and total pore volume, analysis of the full isotherm provides valuable information, especially on pore distribution, size and shape.",
    "Adsorption et désorption": "Adsorption and desorption",
    "La microporosité s’observe à très faible P/P₀. Une forte adsorption dès les basses pressions indique la présence de pores très étroits. Sa mesure requiert une excellente précision de mesure et peut considérablement allonger la durée de l’analyse.": "Microporosity is observed at very low P/P₀. Strong adsorption at low pressures indicates the presence of very narrow pores. Its measurement requires excellent measurement precision and can considerably extend the analysis time.",
    "Zone micropore : P/P0 < 0,1": "Micropore region: P/P0 < 0.1",
    "Reprendre animation": "Resume animation",
    "Mettre en pause": "Pause",
    "Découvrez nos appareils de mesure et équipements": "Discover our measuring instruments and equipment",
    "Quantité adsorbée": "Adsorbed quantity",
    "Gaz dominant": "Dominant gas",
    "À très faible P/P₀, l’azote est surtout gazeux. Le mésopore n’est pas encore recouvert.": "At very low P/P₀, nitrogen is mostly gaseous. The mesopore is not yet covered.",
    "Une première couche apparaît sur les parois internes du mésopore.": "A first layer appears on the internal walls of the mesopore.",
    "Plusieurs couches se forment avant la condensation capillaire.": "Several layers form before capillary condensation.",
    "Le centre du mésopore se remplit : une phase condensée apparaît.": "The center of the mesopore fills: a condensed phase appears.",
    "Cas limite macropore": "Macropore limit case",
    "Très proche de P/P₀ = 1, les plus petits macropores peuvent commencer à se remplir.": "Very close to P/P₀ = 1, the smallest macropores may begin to fill.",
    "Mésopore : monocouche → multicouche → condensation": "Mesopore: monolayer → multilayer → condensation",
    "Petit macropore\ncas limite près de 1": "Small macropore\nlimit case near 1",
    "Dans un micropore, deux parois proches attirent la molécule en même temps.": "In a micropore, two nearby walls attract the molecule at the same time."
  }
}

const LanguageContext = createContext(null)

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('siteLanguage') || 'fr')

  useEffect(() => {
    localStorage.setItem('siteLanguage', language)
    document.documentElement.lang = language
  }, [language])

  const tr = (text) => translations[language]?.[text] || text

  return (
    <LanguageContext.Provider value={{ language, setLanguage, tr }}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguage() {
  return useContext(LanguageContext)
}


function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = pathname === '/' ? 'QPA Learning' : "Comprendre l'adsorption d'azote"
  }, [pathname])

  return null
}

function HomePage() {
  const { language, setLanguage, tr } = useLanguage()

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="page">
      <GlobalNitrogen />
      <header className="adsorptionTopbar">
        <HubBackLink />
        <Nav />

    <div className="languageSwitcher">
  <button
    className={language === 'fr' ? 'active' : ''}
    aria-pressed={language === 'fr'}
    onClick={() => setLanguage('fr')}
  >
    <svg className="languageFlag" viewBox="0 0 3 2" aria-hidden="true" focusable="false">
      <path fill="#002395" d="M0 0h1v2H0z" />
      <path fill="#fff" d="M1 0h1v2H1z" />
      <path fill="#ed2939" d="M2 0h1v2H2z" />
    </svg>
    FR
  </button>

  <button
    className={language === 'en' ? 'active' : ''}
    aria-pressed={language === 'en'}
    onClick={() => setLanguage('en')}
  >
    <svg className="languageFlag" viewBox="0 0 19 10" aria-hidden="true" focusable="false">
      <path fill="#fff" d="M0 0h19v10H0z" />
      <path stroke="#b31942" strokeWidth="0.76923" fill="none" d="M0 0.3846h19M0 1.9231h19M0 3.4615h19M0 5.0000h19M0 6.5385h19M0 8.0769h19M0 9.6154h19" />
      <path fill="#0a3161" d="M0 0h7.6v5.3846H0z" />
      <path fill="#fff" d="M0.63 0.07L0.69 0.22L0.85 0.23L0.72 0.33L0.77 0.49L0.63 0.40L0.49 0.49L0.54 0.33L0.41 0.23L0.57 0.22ZM1.90 0.07L1.95 0.22L2.12 0.23L1.99 0.33L2.03 0.49L1.90 0.40L1.76 0.49L1.81 0.33L1.68 0.23L1.84 0.22ZM3.16 0.07L3.22 0.22L3.38 0.23L3.25 0.33L3.30 0.49L3.16 0.40L3.03 0.49L3.07 0.33L2.95 0.23L3.11 0.22ZM4.43 0.07L4.49 0.22L4.65 0.23L4.52 0.33L4.57 0.49L4.43 0.40L4.30 0.49L4.34 0.33L4.21 0.23L4.38 0.22ZM5.70 0.07L5.75 0.22L5.92 0.23L5.79 0.33L5.83 0.49L5.70 0.40L5.56 0.49L5.61 0.33L5.48 0.23L5.64 0.22ZM6.96 0.07L7.02 0.22L7.18 0.23L7.06 0.33L7.10 0.49L6.96 0.40L6.83 0.49L6.87 0.33L6.75 0.23L6.91 0.22ZM1.27 0.67L1.33 0.82L1.49 0.83L1.36 0.93L1.41 1.08L1.27 0.99L1.13 1.08L1.18 0.93L1.05 0.83L1.21 0.82ZM2.54 0.67L2.59 0.82L2.76 0.83L2.63 0.93L2.67 1.08L2.54 0.99L2.40 1.08L2.45 0.93L2.32 0.83L2.48 0.82ZM3.80 0.67L3.86 0.82L4.02 0.83L3.89 0.93L3.94 1.08L3.80 0.99L3.67 1.08L3.71 0.93L3.59 0.83L3.75 0.82ZM5.07 0.67L5.13 0.82L5.29 0.83L5.16 0.93L5.21 1.08L5.07 0.99L4.94 1.08L4.98 0.93L4.85 0.83L5.02 0.82ZM6.34 0.67L6.39 0.82L6.56 0.83L6.43 0.93L6.47 1.08L6.34 0.99L6.20 1.08L6.25 0.93L6.12 0.83L6.28 0.82ZM0.63 1.27L0.69 1.42L0.85 1.42L0.72 1.53L0.77 1.68L0.63 1.59L0.49 1.68L0.54 1.53L0.41 1.42L0.57 1.42ZM1.90 1.27L1.95 1.42L2.12 1.42L1.99 1.53L2.03 1.68L1.90 1.59L1.76 1.68L1.81 1.53L1.68 1.42L1.84 1.42ZM3.16 1.27L3.22 1.42L3.38 1.42L3.25 1.53L3.30 1.68L3.16 1.59L3.03 1.68L3.07 1.53L2.95 1.42L3.11 1.42ZM4.43 1.27L4.49 1.42L4.65 1.42L4.52 1.53L4.57 1.68L4.43 1.59L4.30 1.68L4.34 1.53L4.21 1.42L4.38 1.42ZM5.70 1.27L5.75 1.42L5.92 1.42L5.79 1.53L5.83 1.68L5.70 1.59L5.56 1.68L5.61 1.53L5.48 1.42L5.64 1.42ZM6.96 1.27L7.02 1.42L7.18 1.42L7.06 1.53L7.10 1.68L6.96 1.59L6.83 1.68L6.87 1.53L6.75 1.42L6.91 1.42ZM1.27 1.86L1.33 2.02L1.49 2.02L1.36 2.12L1.41 2.28L1.27 2.19L1.13 2.28L1.18 2.12L1.05 2.02L1.21 2.02ZM2.54 1.86L2.59 2.02L2.76 2.02L2.63 2.12L2.67 2.28L2.54 2.19L2.40 2.28L2.45 2.12L2.32 2.02L2.48 2.02ZM3.80 1.86L3.86 2.02L4.02 2.02L3.89 2.12L3.94 2.28L3.80 2.19L3.67 2.28L3.71 2.12L3.59 2.02L3.75 2.02ZM5.07 1.86L5.13 2.02L5.29 2.02L5.16 2.12L5.21 2.28L5.07 2.19L4.94 2.28L4.98 2.12L4.85 2.02L5.02 2.02ZM6.34 1.86L6.39 2.02L6.56 2.02L6.43 2.12L6.47 2.28L6.34 2.19L6.20 2.28L6.25 2.12L6.12 2.02L6.28 2.02ZM0.63 2.46L0.69 2.62L0.85 2.62L0.72 2.72L0.77 2.88L0.63 2.79L0.49 2.88L0.54 2.72L0.41 2.62L0.57 2.62ZM1.90 2.46L1.95 2.62L2.12 2.62L1.99 2.72L2.03 2.88L1.90 2.79L1.76 2.88L1.81 2.72L1.68 2.62L1.84 2.62ZM3.16 2.46L3.22 2.62L3.38 2.62L3.25 2.72L3.30 2.88L3.16 2.79L3.03 2.88L3.07 2.72L2.95 2.62L3.11 2.62ZM4.43 2.46L4.49 2.62L4.65 2.62L4.52 2.72L4.57 2.88L4.43 2.79L4.30 2.88L4.34 2.72L4.21 2.62L4.38 2.62ZM5.70 2.46L5.75 2.62L5.92 2.62L5.79 2.72L5.83 2.88L5.70 2.79L5.56 2.88L5.61 2.72L5.48 2.62L5.64 2.62ZM6.96 2.46L7.02 2.62L7.18 2.62L7.06 2.72L7.10 2.88L6.96 2.79L6.83 2.88L6.87 2.72L6.75 2.62L6.91 2.62ZM1.27 3.06L1.33 3.21L1.49 3.22L1.36 3.32L1.41 3.48L1.27 3.38L1.13 3.48L1.18 3.32L1.05 3.22L1.21 3.21ZM2.54 3.06L2.59 3.21L2.76 3.22L2.63 3.32L2.67 3.48L2.54 3.38L2.40 3.48L2.45 3.32L2.32 3.22L2.48 3.21ZM3.80 3.06L3.86 3.21L4.02 3.22L3.89 3.32L3.94 3.48L3.80 3.38L3.67 3.48L3.71 3.32L3.59 3.22L3.75 3.21ZM5.07 3.06L5.13 3.21L5.29 3.22L5.16 3.32L5.21 3.48L5.07 3.38L4.94 3.48L4.98 3.32L4.85 3.22L5.02 3.21ZM6.34 3.06L6.39 3.21L6.56 3.22L6.43 3.32L6.47 3.48L6.34 3.38L6.20 3.48L6.25 3.32L6.12 3.22L6.28 3.21ZM0.63 3.66L0.69 3.81L0.85 3.82L0.72 3.92L0.77 4.07L0.63 3.98L0.49 4.07L0.54 3.92L0.41 3.82L0.57 3.81ZM1.90 3.66L1.95 3.81L2.12 3.82L1.99 3.92L2.03 4.07L1.90 3.98L1.76 4.07L1.81 3.92L1.68 3.82L1.84 3.81ZM3.16 3.66L3.22 3.81L3.38 3.82L3.25 3.92L3.30 4.07L3.16 3.98L3.03 4.07L3.07 3.92L2.95 3.82L3.11 3.81ZM4.43 3.66L4.49 3.81L4.65 3.82L4.52 3.92L4.57 4.07L4.43 3.98L4.30 4.07L4.34 3.92L4.21 3.82L4.38 3.81ZM5.70 3.66L5.75 3.81L5.92 3.82L5.79 3.92L5.83 4.07L5.70 3.98L5.56 4.07L5.61 3.92L5.48 3.82L5.64 3.81ZM6.96 3.66L7.02 3.81L7.18 3.82L7.06 3.92L7.10 4.07L6.96 3.98L6.83 4.07L6.87 3.92L6.75 3.82L6.91 3.81ZM1.27 4.26L1.33 4.41L1.49 4.41L1.36 4.52L1.41 4.67L1.27 4.58L1.13 4.67L1.18 4.52L1.05 4.41L1.21 4.41ZM2.54 4.26L2.59 4.41L2.76 4.41L2.63 4.52L2.67 4.67L2.54 4.58L2.40 4.67L2.45 4.52L2.32 4.41L2.48 4.41ZM3.80 4.26L3.86 4.41L4.02 4.41L3.89 4.52L3.94 4.67L3.80 4.58L3.67 4.67L3.71 4.52L3.59 4.41L3.75 4.41ZM5.07 4.26L5.13 4.41L5.29 4.41L5.16 4.52L5.21 4.67L5.07 4.58L4.94 4.67L4.98 4.52L4.85 4.41L5.02 4.41ZM6.34 4.26L6.39 4.41L6.56 4.41L6.43 4.52L6.47 4.67L6.34 4.58L6.20 4.67L6.25 4.52L6.12 4.41L6.28 4.41ZM0.63 4.85L0.69 5.01L0.85 5.01L0.72 5.11L0.77 5.27L0.63 5.18L0.49 5.27L0.54 5.11L0.41 5.01L0.57 5.01ZM1.90 4.85L1.95 5.01L2.12 5.01L1.99 5.11L2.03 5.27L1.90 5.18L1.76 5.27L1.81 5.11L1.68 5.01L1.84 5.01ZM3.16 4.85L3.22 5.01L3.38 5.01L3.25 5.11L3.30 5.27L3.16 5.18L3.03 5.27L3.07 5.11L2.95 5.01L3.11 5.01ZM4.43 4.85L4.49 5.01L4.65 5.01L4.52 5.11L4.57 5.27L4.43 5.18L4.30 5.27L4.34 5.11L4.21 5.01L4.38 5.01ZM5.70 4.85L5.75 5.01L5.92 5.01L5.79 5.11L5.83 5.27L5.70 5.18L5.56 5.27L5.61 5.11L5.48 5.01L5.64 5.01ZM6.96 4.85L7.02 5.01L7.18 5.01L7.06 5.11L7.10 5.27L6.96 5.18L6.83 5.27L6.87 5.11L6.75 5.01L6.91 5.01Z" />
    </svg>
    EN
  </button>
</div>
      </header>

      <section id="intro" className="section hero heroFull">
  <NitrogenField />

  <div className="heroText heroTextWide">
    <h1>{tr("Comprendre l'adsorption d'azote")}</h1>
    <p className="lead">
      {tr("Une bille peut sembler petite, mais révéler une surface interne immense grâce à sa porosité.")}
      </p>
      </div>
      </section>

      <section className="journeyNav">
  <span className="journeyLabel">
    {tr('Explorer le parcours :')}
  </span>

  <div className="journeyLinks">
    <Link to="/adsorption" className="journeyLink active">
      {tr('Adsorption')}
    </Link>

    <Link to="/determinations" className="journeyLink">
      {tr('Déterminations')}
    </Link>

    <Link to="/equipements" className="journeyLink">
      {tr('Appareils')}
    </Link>
  </div>
</section>

      <section id="surface" className="section">
        <TextCard
  badge={tr('1. L’idée de base')}
  title={tr('Ce n’est pas le volume qui compte, c’est la surface accessible.')}
>
  <p>
    {tr('Imaginez une bille compacte : l’azote peut seulement toucher l’extérieur.')}
  </p>
  <p>
    {tr('Maintenant, imaginez une bille remplie de tunnels minuscules : l’azote peut entrer et toucher beaucoup plus de parois. La surface disponible augmente fortement.')}
  </p>
</TextCard>

        <div className="surfaceCards">
          <InfoCard title={tr('Compact')} text={tr('Peu de surface accessible.')} type="compact" />
          <InfoCard title={tr('Poreux')} text={tr('Des cavités ajoutent de la surface interne.')} type="porous" />
          <InfoCard title={tr('Microporeux')} text={tr('Beaucoup de petits pores créent une surface énorme.')} type="micro" />
        </div>
      </section>

      <section id="pores" className="section twoCols">
        <TextCard
          badge={tr('2. Les types de pores')}
          title={tr('Micropores, mésopores et macropores.')}
        >
          <p>
            {tr('Les micropores sont très étroits, les mésopores sont intermédiaires, et les macropores sont de grandes cavités.')}
          </p>
          <p>
          </p>
        </TextCard>

        <PoreTypes />
      </section>

      <section id="degassing" className="section">
        <TextCard title={tr('Le dégazage : nettoyer la surface avant l’analyse')}>
          <p>
            {tr('Avant toute analyse d’adsorption, l’échantillon doit être dégazé afin d’éliminer les molécules déjà présentes sur sa surface et dans sa porosité. Cette étape combine une mise sous vide et une chauffe contrôlée afin de libérer la surface avant l’introduction de l’azote.')}
          </p>
        </TextCard>

        <DegassingSequence />
      </section>

      <section id="nitrogen-cell" className="section">
        <TextCard title={tr('Introduction de l’azote')}>
          <p>
            {tr('Après le dégazage, l’azote est introduit dans la cellule. Le refroidissement de l’échantillon favorise ensuite son adsorption à la surface du matériau.')}
          </p>
        </TextCard>

        <NitrogenCellSequence />
      </section>

      <section id="pp0" className="section">
        <TextCard
          badge={tr('3. P/P₀')}
          title={tr('Fais varier P/P₀ et observe le remplissage.')}
        >
          <p>
            {tr("P représente la pression de l'azote gazeux autour du matériau analysé.")}
          </p>
          <p>
            {tr("P₀ est la pression de saturation de l’azote. C'est a dire la pression à laquelle il se liquéfie.")}
          </p>
          <p>
            {tr('P/P₀ indique à quel point on se rapproche de cette saturation.')}
          </p>

        </TextCard>

        <PP0Simulator />
      </section>

      <section id="sequence" className="section">
        <TextCard
          badge={tr('4. Séquence d’adsorption')}
          title={tr('Micropores, monocouche, multicouche, puis condensation.')}
        >
          <p>
            {tr('L’azote ne remplit pas tout d’un coup. Il commence par les zones les plus attractives, puis forme des couches sur la surface, avant de condenser dans certains pores.')}
          </p>
        </TextCard>

        <AdsorptionSequence />
      </section>

      <section id="conclusion" className="section twoCols">
  <TextCard
  badge={tr('5. Conclusion')}
  title={tr('L’adsorption d’azote révèle la surface cachée des matériaux.')}
>
  <p>
    {tr('Toute la mesure BET consiste à estimer combien de surface est accessible aux molécules d’azote.')}
  </p>

  <p>
    {tr('Plus les molécules peuvent accéder à des parois internes, plus la surface spécifique calculée est élevée.')}
  </p>

  <div className="standaloneNextButton">
    <Link className="nextPageButton" to="/determinations">
      {tr("Explorer les différentes déterminations à l'azote")}
    </Link>
  </div>
</TextCard>

  <BETConclusion />
</section>
    </main>
  )
}

function HubRoute() {
  const { language, setLanguage } = useLanguage()
  return <HubPage language={language} setLanguage={setLanguage} />
}

function HubBackLink() {
  const { language } = useLanguage()
  return <Link className="qpa-back-home" to="/">{language === 'en' ? '← Back to hub' : '← Retour au HUB'}</Link>
}

function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HubRoute />} />
        <Route path="/adsorption" element={<HomePage />} />
        <Route path="/determinations" element={<DeterminationsPage />} />
        <Route path="/equipements" element={<EquipementsPage />} />
      </Routes>
    </LanguageProvider>
  )
}

function GlobalNitrogen() {
  const molecules = useMemo(() => {
    return Array.from({ length: 95 }, (_, i) => ({
      id: i,
      left: -45 + Math.random() * 190,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 7,
      size: 5 + Math.random() * 7,
    }))
  }, [])

  return (
    <div className="globalNitrogen">
      {molecules.map((m) => (
        <span
          key={m.id}
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function Nav() {
  const { tr, language, setLanguage } = useLanguage()

  return (
    <nav className="nav">
      <a href="#intro">{tr('Intro')}</a>
      <a href="#surface">{tr('Surface')}</a>
      <a href="#pores">{tr('Pores')}</a>
      <a href="#degassing">{tr('Dégazage')}</a>
      <a href="#nitrogen-cell">{tr('Introduction N2')}</a>
      <a href="#pp0">P/P₀</a>
      <a href="#sequence">{tr('Adsorption')}</a>
      <a href="#conclusion">{tr('Conclusion')}</a>
    </nav>
  )
}
function NitrogenField() {
  const molecules = useMemo(() => {
    return Array.from({ length: 90 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 5 + Math.random() * 6,
      size: 5 + Math.random() * 7,
    }))
  }, [])

  return (
    <div className="nitrogenField">
      {molecules.map((m) => (
        <span
          key={m.id}
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function TextCard({ badge, title, children }) {
  return (
    <motion.div
      className="textCard"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: 0.65 }}
    >
      <h2>{title}</h2>
      <div>{children}</div>
    </motion.div>
  )
}

function PremiumPoreVisual() {
  const molecules = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: 8 + Math.random() * 84,
      top: 8 + Math.random() * 84,
      delay: Math.random() * 4,
    }))
  }, [])

  return (
    <motion.div
      className="premiumVisual"
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9 }}
    >
      <div className="rockSlice">
        <div className="tunnel tunnel1" />
        <div className="tunnel tunnel2" />
        <div className="tunnel tunnel3" />
        <div className="microCrack crack1" />
        <div className="microCrack crack2" />
        <div className="microCrack crack3" />
      </div>

      {molecules.map((m) => (
        <span
          key={m.id}
          className="floatingDot"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}

      <div className="caption">
        Coupe simplifiée d’un matériau poreux : l’azote explore les cavités internes.
      </div>
    </motion.div>
  )
}

function InfoCard({ title, text, type }) {
  return (
    <motion.div className="infoCard" whileHover={{ y: -8 }}>
      <div className={`sphere ${type}`} />
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  )
}

function PoreTypes() {
  const { tr } = useLanguage()

  return (
    <div className="poreTypes">
      <PoreType name={tr('Micropore')} size="< 2 nm" type="micro" text={tr('Pore très étroit.')} />
      <PoreType name={tr('Mésopore')} size="2 à 50 nm" type="meso" text={tr('Pore de taille intermédiaire.')} />
      <PoreType name={tr('Macropore')} size="> 50 nm" type="macro" text={tr('Grande cavité.')} />
    </div>
  )
}

function PoreType({ name, size, type, text }) {
  return (
    <motion.div
      className="poreType"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.55 }}
    >
      <div className={`poreIcon ${type}`}>
        <span />
      </div>
      <div>
        <h3>{name}</h3>
        <b>{size}</b>
        <p>{text}</p>
      </div>
    </motion.div>
  )
}

function PP0Simulator() {
  const { tr } = useLanguage()
  const [value, setValue] = useState(0)
  const p = value / 100

  const microFill = clamp(p / 0.10, 0, 1) * 100
  const mesoFill = clamp((p - 0.11) / 0.70, 0, 1) * 100
  const macroFill = clamp((p - 0.75) / 0.30, 0, 1) * 60

  let state = tr('Pression nulle')
  let explanation = tr('Aucune molécule d’azote n’est adsorbée. La surface du matériau est libre.')

  if (p >= 0.01 && p < 0.11) {
    state = tr('Micropores')
    explanation = tr('À très faible P/P₀, les micropores commencent déjà à se remplir.')
  }

  if (p >= 0.11 && p < 0.55) {
    state = tr('Adsorption progressive')
    explanation = tr('Les micropores sont largement remplis. Les mésopores commencent à se remplir à leur tour.')
  }

  if (p >= 0.55 && p < 0.85) {
    state = tr('Condensation capillaire')
    explanation = tr('Les mésopores peuvent se remplir plus fortement par condensation capillaire.')
  }

  if (p >= 0.85) {
    state = tr('Proche de la saturation')
    explanation = tr('À l’approche de la saturation, l’azote atteint progressivement les plus grandes cavités du matériau.')
  }

  return (
<div className="simGrid">
  <div className="controlPanel">
    <div className="bigValue">
  P/P₀ = {p.toFixed(2)}
</div>

    <input
      type="range"
      min="0"
      max="100"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
    />

    <div className="state">{state}</div>
    <p>{explanation}</p>
  </div>

  <div className="poreMachine">
    <PoreShape className="microPore a" fill={microFill} />
    <PoreShape className="microPore b" fill={microFill} />
    <PoreShape className="microPore c" fill={microFill} />
    <PoreShape className="mesoPore a" fill={mesoFill} />
    <PoreShape className="mesoPore b" fill={mesoFill} />
    <PoreShape className="macroPore a" fill={macroFill} />
  </div>
</div>
  )
}

function PoreShape({ className, fill }) {
  return (
    <div className={`poreShape ${className}`}>
      <motion.div
        className={`poreFill ${fill > 95 ? 'full' : ''}`}
        animate={{ height: `${fill}%` }}
        transition={{ duration: 0.35 }}
      />
    </div>
  )
}

function AdsorptionSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const sequenceRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStep(0)
          setReplayKey((key) => key + 1)
        }
      },
      { threshold: 0.45 }
    )

    if (sequenceRef.current) {
      observer.observe(sequenceRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Remplissage des micropores'),
      text: tr('Les micropores se remplissent en premier : c’est un remplissage de volume très étroit. (environ P/P0 = 0,1)'),
    },
    {
      title: tr('2. Monocouche'),
      text: tr('Une première couche d’azote se forme sur les parois internes accessibles. C’est a ce moment là que nous relevont la BET. (environ P/P0 = 0,3)'),
    },
    {
      title: tr('3. Multicouche'),
      text: tr('À mesure que l’adsorption progresse, les molécules d’azote s’empilent et forment plusieurs couches sur la surface du matériau.'),
    },
    {
      title: tr('4. Condensation capillaire'),
      text: tr('À l’approche de la pression de saturation, l’azote commence à se condenser dans les pores. La porosité accessible se remplit progressivement jusqu’à permettre l’estimation du volume poreux total. (environ P/P₀ = 0,995)'),
    },
  ]

  return (
    <div className="simGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <div className="bigValue sequenceBigValue">{steps[step].title}</div>

        <input
          type="range"
          min="0"
          max="3"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />

        <div className="state">{tr('Étape')} {step + 1}/4</div>
        <p>{steps[step].text}</p>
      </div>

      <div key={`${step}-${replayKey}`} className={`cleanSequence step${step}`}>
        <div className="seqTitle">
  {step === 0
    ? tr('Vue simplifiée dans un micropore')
    : step === 3
    ? tr('Vue simplifiée dans un macropore')
    : tr('Vue simplifiée dans un mésopore')}
</div>

        <div className="seqPore">
          <div className="seqWall left" />
          <div className="seqWall right" />

          <div className="seqMicroFill">
  {(step === 0 || step === 3) && (
    <div className="microStack">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
  '--dropDelay': `${Math.random() * 0.9}s`,
  '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
  '--swayA': `${(Math.random() - 0.5) * 30}px`,
}}
        />
      ))}
    </div>
  )}
</div>

{step >= 1 && (
  <>
    <div className="seqMono left">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
  '--dropDelay': `${Math.random() * 0.9}s`,
  '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
  '--swayA': `${(Math.random() - 0.5) * 30}px`,
}}
        />
      ))}
    </div>

    <div className="seqMono right">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
  '--dropDelay': `${Math.random() * 0.9}s`,
  '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
  '--swayA': `${(Math.random() - 0.5) * 30}px`,
}}
        />
      ))}
    </div>
  </>
)}

{step >= 2 && (
  <>
    <div className="seqMulti left">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
  '--dropDelay': `${Math.random() * 0.9}s`,
  '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
  '--swayA': `${(Math.random() - 0.5) * 30}px`,
}}
        />
      ))}
    </div>

    <div className="seqMulti right">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={{
  '--dropDelay': `${Math.random() * 0.9}s`,
  '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
  '--swayA': `${(Math.random() - 0.5) * 30}px`,
}}
        />
      ))}
    </div>
  </>
)}

          <div className="seqCondensed" />
        </div>

        <div className="seqCaption">
          {tr("Micropore → monocouche → multicouche → condensation de l'azote")}
        </div>
      </div>
    </div>
  )
}

// Fourteen occupied sites per wall out of twenty possible sites: 70% coverage.
const degassingOccupiedSites = [0, 1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 18, 19]
const degassingParticles = ['left', 'right'].flatMap((side, sideIndex) =>
  degassingOccupiedSites.map((site, index) => ({
    id: `${side}-${site}`,
    side,
    position: site / 19,
    kind: (index + sideIndex) % 3,
    // Six of twenty-eight particles (21%) leave during vacuum alone.
    weaklyHeld: index === 2 || index === 7 || index === 12,
    delay: ((index * 5 + sideIndex * 3) % 14) * 0.14,
    duration: 2.6 + (index % 3) * 0.2,
    drift: (side === 'left' ? 1 : -1) * (22 + (index * 7) % 20),
  }))
)

function DegassingSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const [inView, setInView] = useState(false)
  const sequenceRef = useRef(null)

  useEffect(() => {
    let wasVisible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.15
        if (visible && !wasVisible) {
          setStep(0)
          setReplayKey((key) => key + 1)
        }
        wasVisible = visible
        setInView(visible)
      },
      // The stacked mobile panel should enter before its slider is used.
      { threshold: 0.15 }
    )

    if (sequenceRef.current) observer.observe(sequenceRef.current)
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Surface encombrée'),
      paragraphs: [
        tr('Avant le dégazage, la surface et les pores peuvent contenir de l’eau, des solvants ou d’autres molécules adsorbées.'),
        tr('Ces molécules occupent une partie de la surface, ce qui empêchera ensuite l’azote de s’y déposer.'),
      ],
    },
    {
      title: tr('2. Mise sous vide'),
      paragraphs: [
        tr('Le vide permet d’évacuer progressivement une partie des molécules piégées dans la porosité.'),
        tr('Les molécules les moins fortement retenues quittent d’abord la surface.'),
      ],
    },
    {
      title: tr('3. Chauffe + dégazage'),
      paragraphs: [
        tr('La chauffe accélère la désorption des molécules encore retenues.'),
        tr('Combinée au vide, elle permet de nettoyer complètement la surface avant l’analyse.'),
      ],
    },
  ]
  const currentStep = steps[step]

  return (
    <div className="simGrid degassingGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <label className="bigValue sequenceBigValue" htmlFor="degassing-step">
          {currentStep.title}
        </label>
        <input
          id="degassing-step"
          type="range"
          min="0"
          max="2"
          step="1"
          value={step}
          aria-label={tr('Dégazage')}
          aria-valuetext={`${tr('Étape')} ${step + 1}/3 : ${currentStep.title}`}
          onChange={(event) => setStep(Number(event.target.value))}
        />
        <div aria-live="polite">
          <div className="state">{tr('Étape')} {step + 1}/3</div>
          {currentStep.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>

      <div
        className={`cleanSequence degassingVisual ${step === 2 ? 'heating' : ''} ${inView ? '' : 'degassingOffscreen'}`}
        role="img"
        aria-label={`${tr('Vue simplifiée du dégazage')} : ${currentStep.title}`}
      >
        <div className="seqTitle">{tr('Vue simplifiée du dégazage')}</div>
        <div className="seqPore" aria-hidden="true">
          <div className="seqWall left" />
          <div className="seqWall right" />

          <div key={`${step}-${replayKey}`} className="degassingParticles">
            {['left', 'right'].map((side) => (
              <div key={side} className={`seqMono degassingMono ${side}`}>
                {degassingParticles.filter((particle) => particle.side === side).map((particle) => {
                  const evacuated = step === 2 && particle.weaklyHeld
                  const departing = !evacuated && (step === 2 || (step === 1 && particle.weaklyHeld))
                  return (
                    <span
                      key={particle.id}
                      className={`degassingParticle contaminant${particle.kind} ${evacuated ? 'evacuated' : departing ? 'departing' : ''}`}
                      style={{
                        '--site-position': particle.position,
                        '--escape-delay': `${particle.delay}s`,
                        '--escape-duration': `${particle.duration}s`,
                        '--escape-drift': `${particle.drift}px`,
                      }}
                    />
                  )
                })}
              </div>
            ))}

          </div>

          {step > 0 && (
            <div className="degassingVacuum">
              <svg viewBox="0 0 48 320" preserveAspectRatio="none" fill="none">
                <path
                  className="degassingFlowLine"
                  d="M24 302 C16 280 16 258 24 236 S32 192 24 170 S16 126 24 104 S32 60 24 20"
                />
                <path
                  className="degassingFlowHighlight"
                  pathLength="100"
                  d="M24 302 C16 280 16 258 24 236 S32 192 24 170 S16 126 24 104 S32 60 24 20"
                />
                <path className="degassingArrowHead" d="M24 14 L20 23 L24 20 L28 23 Z" />
              </svg>
            </div>
          )}
        </div>

        {step === 2 && (
          <svg className="degassingHeat" viewBox="0 0 64 40" fill="none" aria-hidden="true">
            <path d="M16 27 C26 20 6 16 16 8 M32 27 C42 20 22 16 32 8 M48 27 C58 20 38 16 48 8 M12 34 H52" />
          </svg>
        )}
      </div>
    </div>
  )
}

const nitrogenCellOutline = 'M167 44 H193 V196 C193 215 207 223 220 235 C244 258 246 284 232 304 C220 324 200 332 180 332 C157 332 136 321 126 303 C112 280 117 254 139 235 C153 222 167 215 167 196 Z'
const nitrogenGasSites = [
  [175, 68], [185, 89], [174, 112], [184, 134], [176, 155], [184, 178],
  [175, 199], [182, 218], [158, 239], [183, 242], [203, 244], [142, 257],
  [164, 262], [185, 261], [213, 263], [134, 278], [153, 280], [177, 278],
  [202, 282], [226, 282],
]
// Five of the 20 molecules adsorb initially; the other 15 remain gaseous.
const nitrogenSurfaceSites = nitrogenGasSites.map(([, gasY], index) => {
  const adsorbed = index >= 8 && index < 13
  const freeIndex = index < 8 ? index : index - 5
  // Reserve every fourth site for initial adsorption; cooling fills the gaps.
  const ringIndex = adsorbed ? (index - 8) * 4 : freeIndex + 1 + Math.floor(freeIndex / 3)
  const angle = ringIndex * Math.PI * 2 / nitrogenGasSites.length
  const radius = 18 + 3.2 // Particle edges touch the solid sample: one shared crown.
  // Arrivals fill the bulb first, then the tube, while gas still enters at the top.
  const entryRank = nitrogenGasSites.filter((site, otherIndex) =>
    site[1] > gasY || (site[1] === gasY && otherIndex < index)
  ).length
  const entryDuration = (gasY - 44) / 110
  const entryArrival = 2.2 + entryRank * 0.16
  const x = 180 + Math.cos(angle) * radius
  const y = 299 + Math.sin(angle) * radius
  return {
    adsorbed, entryDuration, entryArrival,
    entryDelay: entryArrival - entryDuration,
    coolingY: adsorbed ? y : gasY,
    x, y,
  }
})
// The lower bulb cools before the upper tube, including the already adsorbed gas.
const nitrogenCoolingOrder = [...nitrogenSurfaceSites].sort((a, b) => b.coolingY - a.coolingY)

function NitrogenCellSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const [inView, setInView] = useState(false)
  const sequenceRef = useRef(null)

  useEffect(() => {
    let wasVisible = false
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.15
      if (visible && !wasVisible) {
        setStep(0)
        setReplayKey((key) => key + 1)
      }
      wasVisible = visible
      setInView(visible)
    }, { threshold: 0.15 })
    if (sequenceRef.current) observer.observe(sequenceRef.current)
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Cellule prête'),
      text: tr('Le matériau à analyser est placé dans la cellule. Le Dewar est encore en position basse.'),
    },
    {
      title: tr('2. Introduction de l’azote'),
      text: tr('L’azote entre dans la cellule sous forme gazeuse. Une petite partie s’adsorbe à la surface et dans la porosité du matériau, tandis que le reste demeure libre dans la cellule.'),
    },
    {
      title: tr('3. Refroidissement'),
      text: tr('Le Dewar monte, la cellule se refroidit. Les molécules d’azote se condensent progressivement et viennent s’adsorber à la surface et dans la porosité du matériau.'),
    },
  ]

  return (
    <div className="simGrid nitrogenCellGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <label className="bigValue sequenceBigValue nitrogenCellTitle" htmlFor="nitrogen-cell-step">
          {/* Shared grid cells reserve the longest copy without a fixed panel height. */}
          {steps.map((item, index) => (
            <span key={index} className={index === step ? 'active' : ''} aria-hidden={index !== step}>
              {item.title}
            </span>
          ))}
        </label>
        <input
          id="nitrogen-cell-step"
          type="range"
          min="0"
          max="2"
          step="1"
          value={step}
          aria-label={tr('Introduction de l’azote')}
          aria-valuetext={`${tr('Étape')} ${step + 1}/3 : ${steps[step].title}`}
          onChange={(event) => setStep(Number(event.target.value))}
        />
        <div aria-live="polite">
          <div className="state">{tr('Étape')} {step + 1}/3</div>
          <div className="nitrogenCellCopy">
            {steps.map((item, index) => (
              <p key={index} className={index === step ? 'active' : ''} aria-hidden={index !== step}>
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`cleanSequence nitrogenCellVisual nitrogenCellStep${step} ${inView ? '' : 'nitrogenCellOffscreen'}`}
        role="img"
        aria-label={`${steps[step].title}. ${steps[step].text}`}
      >
        <div className="nitrogenCellDiagram" aria-hidden="true">
          <svg viewBox="0 0 360 560" fill="none">
            <defs>
              <linearGradient id="nitrogen-cell-glass" x1="116" y1="0" x2="244" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a5dcec" stopOpacity="0.16" />
                <stop offset="0.5" stopColor="#dbeafe" stopOpacity="0.025" />
                <stop offset="1" stopColor="#a5dcec" stopOpacity="0.14" />
              </linearGradient>
              <linearGradient id="nitrogen-cell-bath" x1="180" y1="366" x2="180" y2="530" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7dd3fc" stopOpacity="0.18" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0.05" />
              </linearGradient>
              <radialGradient id="nitrogen-cell-sample" cx="0.35" cy="0.3" r="0.75">
                <stop stopColor="#cbd5e1" />
                <stop offset="1" stopColor="#64748b" />
              </radialGradient>
              <clipPath id="nitrogen-cell-interior"><path d={nitrogenCellOutline} /></clipPath>
            </defs>

            <g className="nitrogenCellDewar">
              <path className="nitrogenDewarWall" d="M76 350 V512 Q76 540 104 540 H256 Q284 540 284 512 V350" />
              <path fill="url(#nitrogen-cell-bath)" d="M86 366 H274 V512 Q274 530 255 530 H105 Q86 530 86 512 Z" />
              <path className="nitrogenLiquidLevel" d="M86 366 Q132 362 180 366 T274 366" />
              <path className="nitrogenDewarRim" d="M76 350 H284" />
            </g>

            <g className="nitrogenCellBody" transform="translate(0 -16)">
              <path className="nitrogenCellGlass" d={nitrogenCellOutline} fill="url(#nitrogen-cell-glass)" />
              <path className="nitrogenCellRim" d="M163 44 H197" />
              <g clipPath="url(#nitrogen-cell-interior)">
                {step > 0 && (
                  <g key={`${step}-${replayKey}`} className="nitrogenCellParticles">
                    {nitrogenGasSites.map(([gasX, gasY], index) => {
                      const site = nitrogenSurfaceSites[index]
                      const coolDelay = 0.6 + nitrogenCoolingOrder.indexOf(site) * 0.18
                      const x = step === 2 && site.adsorbed ? site.x : gasX
                      const y = step === 2 && site.adsorbed ? site.y : gasY
                      return (
                        <g
                          key={index}
                          className="nitrogenCellEntry"
                          style={{
                            '--entry-x': `${180 - gasX}px`,
                            '--entry-y': `${44 - gasY}px`,
                            '--entry-mid-x': `${gasY > 196 ? 180 - gasX : (180 - gasX) * 0.35}px`,
                            '--entry-mid-y': `${gasY > 196 ? 196 - gasY : (44 - gasY) * 0.35}px`,
                            '--entry-duration': `${site.entryDuration}s`,
                            '--entry-delay': `${site.entryDelay}s`,
                            '--fall-x': `${site.x - x}px`,
                            '--fall-y': `${site.y - y}px`,
                            '--fall-mid-y': `${(site.y - y) / 2}px`,
                            '--adsorb-delay': `${site.entryArrival + 0.2}s`,
                            '--cool-delay': `${coolDelay}s`,
                            '--condense-delay': `${coolDelay + 0.8}s`,
                            '--drift-delay': `${-(index % 7) * 0.6}s`,
                            '--drift-duration': `${3.8 + (index % 4) * 0.4}s`,
                            '--drift-y': `${Math.hypot(gasX - 180, gasY - 299) < 25 ? 0 : 5}px`,
                          }}
                        >
                          <g className={`nitrogenCellParticle ${site.adsorbed ? 'adsorbed' : 'freeGas'} ${gasY < 196 ? 'fromTube' : ''}`}>
                            <g className="nitrogenGasMotion">
                              <circle cx={x} cy={y} r="3.2" />
                            </g>
                          </g>
                        </g>
                      )
                    })}
                  </g>
                )}
                <circle className="nitrogenSolidSample" cx="180" cy="299" r="18" fill="url(#nitrogen-cell-sample)" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}

function CapillaryCondensation() {
  const { tr } = useLanguage()
  const [value, setValue] = useState(4)
  const p = value / 100

  const monoOpacity = clamp((p - 0.22) / 0.16, 0, 1)
  const multiOpacity = clamp((p - 0.42) / 0.18, 0, 1)
  const liquid = p < 0.68 ? 0 : clamp((p - 0.68) / 0.24, 0, 1) * 82
  const macroLimit = p < 0.96 ? 0 : clamp((p - 0.96) / 0.04, 0, 1) * 55

  let state = tr('Gaz dominant')
  let text = tr('À très faible P/P₀, l’azote est surtout gazeux. Le mésopore n’est pas encore recouvert.')

  if (p >= 0.22 && p < 0.42) {
    state = tr('Monocouche')
    text = tr('Une première couche apparaît sur les parois internes du mésopore.')
  }

  if (p >= 0.42 && p < 0.68) {
    state = tr('Multicouche')
    text = tr('Plusieurs couches se forment avant la condensation capillaire.')
  }

  if (p >= 0.68 && p < 0.96) {
    state = tr('Condensation capillaire')
    text = tr('Le centre du mésopore se remplit : une phase condensée apparaît.')
  }

  if (p >= 0.96) {
    state = tr('Cas limite macropore')
    text = tr('Très proche de P/P₀ = 1, les plus petits macropores peuvent commencer à se remplir.')
  }

  return (
    <div className="simGrid">
      <div className="controlPanel">
        <div className="bigValue">P/P₀ = {p.toFixed(2)}</div>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <div className="state">{state}</div>
        <p>{text}</p>
      </div>

      <div className="cleanCapillary">
        <div className="capTitle">{tr('Mésopore : monocouche → multicouche → condensation')}</div>

        <div className="capPore">
          <div className="capWall left" />
          <div className="capWall right" />

          <div className="capMono left" style={{ opacity: monoOpacity }}>
            {Array.from({ length: 12 }).map((_, i) => <span key={i} />)}
          </div>
          <div className="capMono right" style={{ opacity: monoOpacity }}>
            {Array.from({ length: 12 }).map((_, i) => <span key={i} />)}
          </div>

          <div className="capMulti left" style={{ opacity: multiOpacity }}>
            {Array.from({ length: 10 }).map((_, i) => <span key={i} />)}
          </div>
          <div className="capMulti right" style={{ opacity: multiOpacity }}>
            {Array.from({ length: 10 }).map((_, i) => <span key={i} />)}
          </div>

          <motion.div
            className="capLiquid"
            animate={{ height: `${liquid}%` }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            className="capMeniscus"
            animate={{ bottom: `${liquid}%`, opacity: liquid > 4 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <div className="smallMacro">
          <span>{tr('Petit macropore\ncas limite près de 1').split('\n')[0]}<br />{tr('Petit macropore\ncas limite près de 1').split('\n')[1]}</span>
          <div className="smallMacroTube">
            <motion.div
              className="smallMacroFill"
              animate={{ height: `${macroLimit}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function BETConclusion() {
  const { tr } = useLanguage()
  const [paused, setPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const conclusionRef = useRef(null)

  useEffect(() => {
  let wasVisible = false

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !wasVisible) {
        wasVisible = true
        setPaused(false)
        setReplayKey((key) => key + 1)
      }

      if (!entry.isIntersecting) {
        wasVisible = false
      }
    },
    { threshold: 0.25 }
  )

  if (conclusionRef.current) {
    observer.observe(conclusionRef.current)
  }

  return () => observer.disconnect()
}, [])
  const smoothMolecules = [
    0.06, 0.14, 0.22, 0.30, 0.38, 0.46, 0.54, 0.62, 0.70, 0.78, 0.86, 0.94,
  ]

  const porousMolecules = [
    0.04, 0.10, 0.16, 0.22, 0.28, 0.34, 0.40, 0.46, 0.52, 0.58,
    0.64, 0.70, 0.76, 0.82, 0.88, 0.94,
  ]

  return (
    <div
  ref={conclusionRef}
  className={`betSummaryCard ${paused ? 'paused' : ''}`}
>
      <div key={replayKey} className="surfaceSceneBox">
        <button
  className="conclusionPauseButton"
  type="button"
  onClick={() => setPaused(!paused)}
  aria-label={paused ? tr('Reprendre l’animation') : tr('Mettre l’animation en pause')}
>
  {paused ? '▶' : '⏸'}
</button>
        <div className="surfaceSceneSvg">
          <svg viewBox="0 0 420 330" className="betSurfaceSvg">
            <path
              id="smoothSurfacePath"
              className="surfacePath smoothSurface"
              d="M55 185 C115 95, 305 95, 365 185"
            />

            <path
              id="porousSurfacePath"
              className="surfacePath porousSurface"
              d="M55 185 C92 130, 132 112, 168 118
                 C182 122, 188 138, 184 154
                 C178 182, 164 205, 174 220
                 C188 240, 218 238, 230 216
                 C244 190, 224 162, 236 140
                 C248 118, 282 122, 306 138
                 C330 154, 350 174, 365 185"
            />

            <g className="smoothMolecules">
  {smoothMolecules.map((p, i) => (
    <circle key={i} r="6.5" transform="translate(0 -10)">
      <animateMotion
        dur="0.01s"
        begin={`${p}s`}
        fill="freeze"
        keyPoints={`${p};${p}`}
        keyTimes="0;1"
        calcMode="linear"
      >
        <mpath href="#smoothSurfacePath" />
      </animateMotion>
    </circle>
  ))}
</g>

<g className="porousMolecules">
  <circle cx="56" cy="172" r="6.5" />
  <circle cx="74" cy="148" r="6.5" />
  <circle cx="98" cy="131" r="6.5" />
  <circle cx="121" cy="116" r="6.5" />
  <circle cx="147" cy="108" r="6.5" />

  <circle cx="170" cy="110" r="6.5" />
  <circle cx="188" cy="127" r="6.5" />
  <circle cx="190" cy="154" r="6.5" />
  <circle cx="182" cy="181" r="6.5" />
  <circle cx="178" cy="208" r="6.5" />

  <circle cx="196" cy="225" r="6.5" />
  <circle cx="222" cy="217" r="6.5" />

  <circle cx="227" cy="195" r="6.5" />
  <circle cx="225" cy="169" r="6.5" />
  <circle cx="228" cy="142" r="6.5" />

  <circle cx="250" cy="120" r="6.5" />
  <circle cx="277" cy="119" r="6.5" />
  <circle cx="307" cy="130" r="6.5" />
  <circle cx="328" cy="145" r="6.5" />
  <circle cx="350" cy="164" r="6.5" />
</g>

            <text x="210" y="315" textAnchor="middle" className="betUpText">
              BET ↑
            </text>
          </svg>

          <div className="sceneLabel limited">{tr('Surface accessible limitée')}</div>
          <div className="sceneLabel internal">{tr('Surface interne accessible')}</div>
        </div>

        <p>
          {tr('Plus les molécules accèdent à des surfaces internes, plus la surface BET calculée augmente.')}
        </p>
      </div>
    </div>
  )
}

function EnergyVisual() {
  const { tr } = useLanguage()

  return (
    <div className="energyBox">
      <div className="wall left" />
      <div className="wall right" />
      <motion.div
        className="centralMolecule"
        animate={{ y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
      <motion.div
        className="force leftForce"
        animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <motion.div
        className="force rightForce"
        animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <p>
        {tr('Dans un micropore, deux parois proches attirent la molécule en même temps.')}
      </p>
    </div>
  )
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function EquipementsPage() {
  const { tr } = useLanguage()

  return (
    <main className="page">
      <GlobalNitrogen />

      <div className="lessonBackControls">
        <HubBackLink />
        <Link className="backButton" to="/determinations">
          {tr('← Retour')}
        </Link>
      </div>

      <section className="section">
        <TextCard
          title={tr('Des équipements adaptés à chaque niveau de caractérisation.')}
        >
          <p>
            {tr('Chaque analyse d’adsorption d’azote nécessite un équipement adapté à la précision recherchée. Notre laboratoire dispose de plusieurs instruments complémentaires permettant de réaliser des mesures de surface spécifique, de volume poreux total et de microporosité.')}
          </p>
        </TextCard>

        <div className="pageBadge">
          {tr('Nos appareils de mesure')}
        </div>

        <div className="equipmentCompareCard">
  <div className="pressureScale">
    <span>P/P₀ = 0</span>
    <div />
    <span>P/P₀ = 1</span>
  </div>

  <div className="deviceScale">
    <DeviceRange
      name="ASAP 2420"
      className="asap2420"
      text={tr("L’ASAP 2420 est principalement dédié aux analyses de routine et à la détermination des BET. Cet instrument est privilégié pour les échantillons susceptibles de contenir des composés pouvant polluer le circuit d’analyse, notamment certains produits chlorés ou issus d’unités de raffinage.")}
    />

    <DeviceRange
      name="ASAP 2425"
      className="asap2425"
      text={tr("Plus récent, l’ASAP 2425 offre de meilleures performances à faible P/P₀. Il est utilisé pour la détermination des BET, VPT ainsi que pour les isothermes nécessitant une visibilité sur la fin de la microporosité. Cet instrument est réservé aux produits ne présentant aucun risque de pollution.")}
    />

    <DeviceRange
      name="3Flex"
      className="threeFlex"
      text={tr("Cet appareil de haute précision, capable d’atteindre des vides très profonds, est principalement utilisé pour l’analyse micropore afin d’avoir une visibilité totale de la zone microporeuse.")}
    />
  </div>

  <p className="deviceHint">
    {tr('Survolez un appareil pour afficher ses caractéristiques')}
  </p>
</div>

        <div className="pageBadge">
          {tr('Contrôle qualité')}
        </div>

        <div className="qualityCard determinationCard">
          <p>
            {tr('Les performances de nos instruments sont régulièrement contrôlées à l’aide de références certifiées Micromeritics afin de garantir la justesse et la reproductibilité des résultats.')}
          </p>
        
        </div>

        <div className="pageBadge">
          {tr('Nos équipements')}
        </div>

        <div className="equipmentGrid">
          <EquipmentItem
            title={tr("Smart VacPrep")}
            text={tr("Dégazage sous vide de 6 échantillons simultanément, capable d’atteindre 450 °C et des niveaux de vide très profonds grâce à sa pompe turbomoléculaire.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide hydraulique")}
            text={tr("Production du vide primaire utilisé lors des opérations de dégazage et d'analyse sur l'ASAP 2420.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide à membrane")}
            text={tr("Production d’un vide primaire, propre et sans huile pour les opérations de dégazage et d'analyse sur l'ASAP 2425, Smart VacPrep et 3Flex.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide turbomoléculaire")}
            text={tr("Obtention d’un vide secondaire très poussé indispensable aux analyses de haute précision. Ce type de pompe est utilisé sur l'ASAP 2425, Smart VacPrep et 3Flex.")}
          />

          <EquipmentItem
            title={tr("Balance de précision 0,0001 g")}
            text={tr("Pesée précise des échantillons afin de garantir la fiabilité des résultats.")}
          />

          <EquipmentItem
            title={tr("Unité antistatique")}
            text={tr("Réduction des charges électrostatiques susceptibles d’influencer les opérations de pesée.")}
          />
        </div>
      </section>
    </main>
  )
}

function DeviceRange({ name, className, text }) {
  return (
    <div className={`deviceFlip device-${className}`}>
      <div className="deviceFlipInner">
        <div className="deviceFlipFace deviceFlipFront">
          <div className={`deviceBar ${className}`}>
            <span>{name}</span>
          </div>
        </div>

        <div className="deviceFlipFace deviceFlipBack">
          <strong>{name}</strong>
          <p>{text}</p>
        </div>
      </div>
    </div>
  )
}

function EquipmentItem({ title, text }) {
  return (
    <div className="equipmentFlip">
      <div className="equipmentFlipInner">
        <div className="equipmentFlipFace equipmentFlipFront">
          <h3>{title}</h3>
        </div>

        <div className="equipmentFlipFace equipmentFlipBack">
          <p>{text}</p>
        </div>
      </div>
    </div>
  )
}

export default App

function DeterminationsPage() {
  const { tr } = useLanguage()

  return (
    <main className="page">
      <GlobalNitrogen />

      <div className="lessonBackControls">
        <HubBackLink />
        <Link className="backButton" to="/adsorption">
          {tr('← Retour')}
        </Link>
      </div>

      <section className="section">
        <TextCard
          title={tr("Que peut-on déterminer avec une analyse d'adsorption à l'azote ?")}
        >
          <p>
              {tr("L’adsorption d’azote ne sert pas uniquement à mesurer la surface spécifique BET. Différentes zones de l’isotherme permettent également d’obtenir des informations complémentaires sur la porosité du matériau analysé.")}
          </p>
        </TextCard>

        <div className="determinationGrid">
          <DeterminationCard
            title={tr("Surface BET")}
            text={tr("Dans cette zone de l’isotherme, les molécules d’azote recouvrent progressivement la surface du matériau sous forme de monocouche. L’analyse de cinq points de mesure permet alors de calculer la surface spécifique BET.")}
            highlight={tr("Zone BET : environ P/P₀ = 0,05 à 0,30")}
            type="bet"
          />

          <DeterminationCard
            title={tr("Volume poreux total")}
            text={tr("Lorsque P/P0 s'approche de 1, l’azote remplit progressivement l’ensemble de la porosité. La quantité totale de gaz adsorbée permet alors d’estimer le volume poreux total du matériau.")}
            highlight={tr("Lecture proche de P/P₀ = 1")}
            type="volume"
          />

          <DeterminationCard
            title={tr("Isotherme")}
            text={tr("Au-delà de la surface spécifique BET et du volume poreux total, l’analyse de l’isotherme complet apporte des informations précieuses, notamment sur la répartition de la porosité, la taille et la forme des pores.")}
            highlight={tr("Adsorption et désorption")}
            type="isotherm"
          />
          <DeterminationCard
            title={tr("Micropore")}
            text={tr("La microporosité s’observe à très faible P/P₀. Une forte adsorption dès les basses pressions indique la présence de pores très étroits. Sa mesure requiert une excellente précision de mesure et peut considérablement allonger la durée de l’analyse.")}
            highlight={tr("Zone micropore : P/P0 < 0,1")}
            type="micro"
          />
        </div>
      </section>
    </main>
  )
}

function DeterminationCard({ title, text, highlight, type }) {
  const { tr } = useLanguage()
  const [paused, setPaused] = useState(false)

  return (
    <div className="determinationCard">
      <button
        className="graphPauseButton"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? tr('Reprendre animation') : tr('Mettre en pause')}
      >
        {paused ? '▶' : '⏸'}
      </button>

      <div className={paused ? 'graphPaused' : ''}>
        <AnimatedGraph type={type} paused={paused} />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>
      <span>{highlight}</span>
      {type === 'micro' && (
      <div className="equipmentButtonWrapper">
      <Link className="nextPageButton" to="/equipements">
      {tr("Découvrez nos appareils de mesure et équipements")}
    </Link>
  </div>
)}
    </div>
  )
}

function AnimatedGraph({ type, paused = false }) {
const { tr } = useLanguage()
const adsorptionPath =
type === 'micro'
    ? 'M40 182 C40 120, 42 110, 55 108 C75 108, 95 108, 118 108 C170 108, 210 108, 226 72 C242 38, 266 36, 290 34'
    : 'M40 182 C70 126, 104 112, 142 112 C180 112, 214 98, 236 70 C258 42, 274 34, 290 34'

const desorptionPath =
  type === 'micro'
    ? 'M290 34 C248 34, 228 36, 212 44 C190 58, 184 92, 160 108'
    : 'M290 34 C245 34, 225 36, 210 44 C188 58, 182 92, 160 110'

  return (
    <svg className={`animatedGraph ${type}`} viewBox="0 0 320 220">
      <line x1="38" y1="185" x2="292" y2="185" />
      <line x1="38" y1="185" x2="38" y2="28" />

<path
  className="graphLine graphAdsorption curveBlue"
  d={adsorptionPath}
/>

<path
  className="graphLine graphDesorption curveBlue"
  d={desorptionPath}
/>
{type === 'isotherm' && (
  <>
    <path
      className="graphIsoReplay graphIsoAdsorption"
      d={adsorptionPath}
      style={{ animationPlayState: paused ? 'paused' : 'running' }}
    />

    <path
      className="graphIsoReplay graphIsoDesorption"
      d={desorptionPath}
      style={{ animationPlayState: paused ? 'paused' : 'running' }}
    />
  </>
)}
      {type === 'bet' && (
  <path
    className="graphBetZone"
    d="M62 148.89331 C86.33773 120.15127, 113.0044 112, 142 112"
  />
)}

      {type === 'micro' && (
  <path
    className="graphMicroZone"
    d="M40 182 C40 122, 42 112, 50 108"
  />
)}

      {type === 'volume' && (
        <circle className="graphPoint" cx="288" cy="31" r="8" />
      )}
<text
  x="160"
  y="203"
  className="graphAxisLabel"
>
  P/P₀
</text>

<text
  x="-30"
  y="108"
  className="graphAxisLabel graphAxisLabelY"
>
  {tr('Quantité adsorbée')}
</text>
    </svg>
  )
}
