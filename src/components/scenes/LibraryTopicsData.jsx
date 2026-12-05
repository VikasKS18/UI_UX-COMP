export const KNOWLEDGE_CATEGORIES = [
  {
    id: 'lit',
    code: 'ARCHIVE // I',
    title: 'LITERATURE',
    subtitle: 'Epics, Poetry & Bound Memory',
    pos: { x: 16, y: 39 },
    tabletPos: { x: 16, y: 38 },
    description:
      'Handwritten manuscripts, enduring verse, myths, and the written voices through which centuries spoke to one another.',
    topics: [
      {
        name: 'Ancient Literature',
        era: 'c. 3000 BCE – 500 CE',
        origin: 'Mesopotamia • India • Greece',
        visual: 'lit-ancient',
        note: 'Clay cuneiform tablets, Sanskrit Vedic hymns, Sangam verses, and Homeric epics preserved humanity’s earliest recorded wonder and moral inquiry.',
        preservation: 'Surviving inscriptions restored the forgotten voices of the first storytelling civilizations inside The Last Human Library.',
      },
      {
        name: 'World Classics',
        era: 'Antiquity – Modern Era',
        origin: 'Global Canonical Archive',
        visual: 'lit-classics',
        note: 'Enduring works from every continent—from Kalidasa and Dante to Tolstoy and Tagore—that examined human conscience, exile, courage, and compassion.',
        preservation: 'Bound together on linen paper so future readers still recognize what broke and healed the human heart.',
      },
      {
        name: 'Poetry',
        era: 'Timeless Oral & Written Verse',
        origin: 'Meter • Ghazal • Haiku • Sonnet',
        visual: 'lit-poetry',
        note: 'Compressed emotion, metaphor, and musical cadence carrying collective memory across generations long before mass printing existed.',
        preservation: 'Each restored stanza revives rhythm, longing, and imagery once murmured beside oil lamps.',
      },
      {
        name: 'Novels and Storytelling',
        era: '11th Century – 21st Century',
        origin: 'Narrative Chronicles',
        visual: 'lit-novels',
        note: 'Long-form narratives—from Murasaki Shikibu’s chronicles to modern novels—that taught readers how to inhabit lives and worlds beyond their own.',
        preservation: 'Chapter volumes preserve empathy itself: seeing history through the eyes of ordinary people.',
      },
      {
        name: 'Folklore and Myths',
        era: 'Ancestral Oral Heritage',
        origin: 'Panchatantra • Legends • Fables',
        visual: 'lit-folklore',
        note: 'Shared legends, starry allegories, and talking-animal fables explaining nature’s mysteries, wisdom, and community values.',
        preservation: 'Safeguarded so symbolic imagination outlives even vanished cities.',
      },
      {
        name: 'Famous Writers',
        era: 'Master Chroniclers',
        origin: 'Poets • Playwrights • Essayists',
        visual: 'lit-writers',
        note: 'Authors who forged new vocabularies for freedom, grief, satire, and beauty—leaving luminous signatures behind in dark ages.',
        preservation: 'Their marginal notes and drafts sit restored in gold-stamped folios on the library shelves.',
      },
    ],
  },
  {
    id: 'sci',
    code: 'ARCHIVE // II',
    title: 'SCIENCE',
    subtitle: 'Laws, Cosmos & Discovery',
    pos: { x: 84, y: 39 },
    tabletPos: { x: 84, y: 38 },
    description:
      'Reasoned inquiry, mathematical proofs, anatomical atlases, and laws of matter rescued from fallen laboratories.',
    topics: [
      {
        name: 'Mathematics',
        era: 'Pure Logic & Pattern',
        origin: 'Euclid • Aryabhata • Ramanujan • Euler',
        visual: 'sci-math',
        note: 'Zero, decimal place-value, geometry, and Euler’s identity turned abstract symmetry into the universal language underlying nature.',
        preservation: 'Restores the exact derivations lost in the abandoned laboratory of Step 6.',
      },
      {
        name: 'Physics',
        era: 'Mechanics to Relativity',
        origin: 'Motion • Light • Electromagnetism',
        visual: 'sci-physics',
        note: 'Laws of gravity, thermodynamics, Maxwell’s equations, and spacetime curvature unified falling apples with distant stars.',
        preservation: 'Allows future minds to re-derive energy, optics, and cosmic motion from first principles.',
      },
      {
        name: 'Chemistry',
        era: 'Elements & Transformation',
        origin: 'Alchemy • Periodic Table • Molecular Bonds',
        visual: 'sci-chem',
        note: 'Understanding atomic valence and chemical reactions transformed raw minerals into glass, medicine, clean water, and luminous alloys.',
        preservation: 'Preserves molecular blueprints alongside ancient crucible illustrations.',
      },
      {
        name: 'Biology',
        era: 'Architecture of Living Systems',
        origin: 'Cells • Ecosystems • Heredity',
        visual: 'sci-bio',
        note: 'Cellular microscopy, photosynthesis, and genetic sequences revealed the shared thread linking forests, oceans, and humankind.',
        preservation: 'Botanical drawings and DNA helices guide the restoration of vanished ecosystems.',
      },
      {
        name: 'Astronomy',
        era: 'Observatories & Star Maps',
        origin: 'Planetary Orbits • Deep Galaxies',
        visual: 'sci-astro',
        note: 'Brass refractors, ecliptic charts, and spectral light measurements mapped humanity’s home inside an expanding universe.',
        preservation: 'Star coordinates wait cleanly beside ancient astrolabes on the reading table.',
      },
      {
        name: 'Scientific Discoveries',
        era: 'Curiosity & Experiment',
        origin: 'Observation • Hypothesis • Proof',
        visual: 'sci-disc',
        note: 'From optical prisms splitting white light to electricity and computation, breakthroughs emerged whenever humanity dared ask why.',
        preservation: 'Protects not only equations, but the scientific method that created them.',
      },
      {
        name: 'Medicine and Human Biology',
        era: 'Anatomy & Healing',
        origin: 'Sushruta • Ayurveda • Modern Clinical Care',
        visual: 'sci-med',
        note: 'Anatomical mastery, surgical instruments, herbal pharmacology, and vaccines defended fragile human life across millennia.',
        preservation: 'Restores illustrated medical manuscripts to heal generations yet to come.',
      },
    ],
  },
  {
    id: 'hist',
    code: 'ARCHIVE // III',
    title: 'HISTORY',
    subtitle: 'Chronicles, Maps & Struggles',
    pos: { x: 15, y: 61 },
    tabletPos: { x: 16, y: 60 },
    description:
      'Weathered cartography, archival records, independence struggles, and the lessons carved into rising and falling ages.',
    topics: [
      {
        name: 'Ancient Civilizations',
        era: 'c. 3300 BCE – 500 CE',
        origin: 'Indus Valley • Egypt • Greece • Rome',
        visual: 'hist-ancient',
        note: 'Grid-planned Indus cities, Nile engineering, Athenian assemblies, and Roman roads laid the bedrock of civic law and architecture.',
        preservation: 'Rescued seals, column plans, and bronze artifacts recover memories erased in Step 4.',
      },
      {
        name: 'Indian History',
        era: 'Indus to Republic',
        origin: 'Maurya • Gupta • Vijayanagara • Modern Era',
        visual: 'hist-india',
        note: 'Five thousand years of philosophical synthesis, maritime trade, monumental temples, scientific treaties, and pluralistic culture.',
        preservation: 'Restores royal edicts, university chronicles from Nalanda, and living heritage.',
      },
      {
        name: 'World History',
        era: 'Global Turning Ages',
        origin: 'Silk Roads • Renaissance • Modern World',
        visual: 'hist-world',
        note: 'Merchants, scholars, and navigators linked continents through shared inventions—paper, compasses, astronomy, and printing.',
        preservation: 'Antique world maps trace how distant peoples shaped a single interconnected story.',
      },
      {
        name: 'Freedom Movements',
        era: 'Struggles for Dignity',
        origin: 'Indian Independence • Civil Rights',
        visual: 'hist-freedom',
        note: 'Ordinary citizens and fearless leaders stood against tyranny with truth, non-violent resolve, and sacrifice to win self-rule.',
        preservation: 'Letters and archival newspapers keep the true cost of liberty alive.',
      },
      {
        name: 'Historical Discoveries',
        era: 'Excavations & Decipherments',
        origin: 'Rosetta Stone • Lothal • Harappa',
        visual: 'hist-disc',
        note: 'Archaeologists uncovered buried harbors, lost libraries, and multilingual stones that unlocked forgotten scripts after thousands of years.',
        preservation: 'Catalogues how humanity kept searching for its own origins.',
      },
      {
        name: 'Important Historical Events',
        era: 'Civilizational Turning Points',
        origin: 'Revolutions • Treaties • Discoveries',
        visual: 'hist-events',
        note: 'The invention of writing, printing presses, constitutional charters, and voyages beyond Earth’s horizon reshaped human destiny.',
        preservation: 'Chronological timelines safeguard honest remembrance so mistakes need not repeat.',
      },
    ],
  },
  {
    id: 'art',
    code: 'ARCHIVE // IV',
    title: 'ART',
    subtitle: 'Form, Pigment & Architecture',
    pos: { x: 85, y: 61 },
    tabletPos: { x: 84, y: 60 },
    description:
      'Illuminated folios, carved stone proportions, pigments, and visual witness rendered by human hands.',
    topics: [
      {
        name: 'Traditional Art',
        era: 'Sacred & Folk Craft',
        origin: 'Ajanta Frescoes • Miniature • Cave Pigments',
        visual: 'art-trad',
        note: 'Earth ochres, lapis blues, gold leaf, and patient brushwork recorded devotion, daily life, and seasonal wonder on temple walls and silk.',
        preservation: 'Color recipes and geometric motifs rest intact inside velvet-lined folios.',
      },
      {
        name: 'Drawing and Painting',
        era: 'Line, Light & Chiaroscuro',
        origin: 'Charcoal • Oil • Watercolor',
        visual: 'art-paint',
        note: 'Through perspective, shadow, and luminous pigment, painters turned flat panels into windows of emotion and light.',
        preservation: 'Annotated sketchbooks reveal how artists observed faces, clouds, and fleeting sunbeams.',
      },
      {
        name: 'Sculpture',
        era: 'Marble, Bronze & Stone',
        origin: 'Chola Bronzes • Classical Busts • Reliefs',
        visual: 'art-sculpt',
        note: 'Carvers coaxed breath, dance, and stillness out of solid stone and lost-wax bronze cast with mathematical precision.',
        preservation: 'Measured anatomical drawings accompany brass miniatures inside this alcove.',
      },
      {
        name: 'Architecture',
        era: 'Geometry Inhabited',
        origin: 'Domes • Stepwells • Neoclassical Columns',
        visual: 'art-arch',
        note: 'Fluted colonnades, vaulted domes, carved balconies, and flood-resilient foundations allowed this very sanctuary to outlast the deluge.',
        preservation: 'Master elevations of the surviving library itself stand engraved in brass.',
      },
      {
        name: 'Photography',
        era: 'Captured Silver Light',
        origin: 'Glass Plates • Archival Prints',
        visual: 'art-photo',
        note: 'A fraction of a second suspended in silver halide—honest testimony of real human faces, ruined streets, and quiet resilience.',
        preservation: 'Restores the blurred portraits once threatened by deletion in Step 4.',
      },
      {
        name: 'Famous Art Movements',
        era: 'Evolving Vision',
        origin: 'Renaissance • Impressionism • Modernism',
        visual: 'art-move',
        note: 'Generation after generation challenged conventions of symmetry, light, color, and abstraction to show truth anew.',
        preservation: 'Visual plates trace humanity’s ever-changing eye.',
      },
    ],
  },
  {
    id: 'mus',
    code: 'ARCHIVE // V',
    title: 'MUSIC',
    subtitle: 'Rhythm, Ragās & Resonance',
    pos: { x: 24, y: 80 },
    tabletPos: { x: 24, y: 78 },
    description:
      'Resonant scores, stringed instruments, and harmonic traditions where grief and celebration became sound.',
    topics: [
      {
        name: 'Classical Music',
        era: 'Rāga & Symphonic Counterpoint',
        origin: 'Carnatic • Hindustani • Western Classical',
        visual: 'mus-class',
        note: 'Disciplined modal improvisations and orchestral architectures capable of expressing joy, serenity, longing, and triumph without words.',
        preservation: 'Notated ragas and scores awaken the library’s hopeful resonance whenever opened.',
      },
      {
        name: 'Traditional Music',
        era: 'Living Heritage',
        origin: 'Ceremonial • Lullabies • Harvest Songs',
        visual: 'mus-trad',
        note: 'Melodies carried by voice and hand drum across generations, uniting communities in labor, sorrow, and gratitude.',
        preservation: 'Melodic intervals stand transcribed cleanly beside regional lyrics.',
      },
      {
        name: 'Musical Instruments',
        era: 'Wood, Brass & Strings',
        origin: 'Veena • Sitar • Violin • Flute • Tabla',
        visual: 'mus-inst',
        note: 'Master luthiers shaped seasoned wood, bamboo flutes, and taut strings so human breath and fingertips could make air sing.',
        preservation: 'Acoustic blueprints safeguard every fret, bridge, and soundboard proportion.',
      },
      {
        name: 'World Music',
        era: 'Cross-Cultural Harmonies',
        origin: 'Pentatonic • Microtonal • Polyphonic',
        visual: 'mus-world',
        note: 'Different scales and rhythmic cycles across every continent reveal that music was humanity’s universal mother tongue.',
        preservation: 'Rhythmic diagrams map shared human pulses from East to West.',
      },
      {
        name: 'Composers',
        era: 'Architects of Sound',
        origin: 'Tyagaraja • Bach • Beethoven • Tagore',
        visual: 'mus-comp',
        note: 'Creators who spun grief and silence into luminous symphonies and timeless devotional compositions.',
        preservation: 'Candle-stained manuscript staves wait patiently for hands to play them again.',
      },
      {
        name: 'History of Music',
        era: 'Bone Flutes to Orchestras',
        origin: '40,000 Years of Resonance',
        visual: 'mus-hist',
        note: 'From prehistoric flutes and temple chimes to staff notation and polyphony—music walked beside humanity through every era.',
        preservation: 'Shows how song began before cities and endured inside this vault.',
      },
    ],
  },
  {
    id: 'trad',
    code: 'ARCHIVE // VI',
    title: 'CULTURAL TRADITIONS',
    subtitle: 'Living Languages & Heritage',
    pos: { x: 76, y: 80 },
    tabletPos: { x: 76, y: 78 },
    description:
      'Living scripts, seasonal gatherings, culinary recipes, and ancestral customs woven into everyday belonging.',
    topics: [
      {
        name: 'Languages',
        era: 'Living World Scripts',
        origin: 'ಕನ್ನಡ • संस्कृतम् • தமிழ் • العربية • 日本語 • Français',
        visual: 'trad-lang',
        note: 'Every vanished dictionary word from Step 5—Hello, ನಮಸ್ಕಾರ, नमस्ते, नमः, வணக்கம், こんにちは, مرحباً, Bonjour—survives whole within these oak shelves.',
        preservation: 'Grammar folios and phonetic lexicons restore the voices that once fell silent.',
      },
      {
        name: 'Festivals',
        era: 'Light & Seasonal Renewal',
        origin: 'Diwali Lamps • Harvest • Lantern Nights',
        visual: 'trad-fest',
        note: 'Clay oil lamps, shared lanterns, music, and gratitude turned long nights into luminous celebrations of hope.',
        preservation: 'Calendars of celestial seasons guide how light gathers families together.',
      },
      {
        name: 'Traditional Clothing',
        era: 'Handloom & Living Weave',
        origin: 'Silk • Brocade • Indigo • Embroidery',
        visual: 'trad-cloth',
        note: 'Woven geometric borders, natural plant dyes, and intricate stitches told where a person belonged before a single word was spoken.',
        preservation: 'Mounted textile swatches retain gold thread and timeless loom patterns.',
      },
      {
        name: 'Food Heritage',
        era: 'Nourishment & Memory',
        origin: 'Spices • Grains • Clay Hearth Recipes',
        visual: 'trad-food',
        note: 'Traditional grains, fermented batters, balanced spices, and regional hospitality turned daily meals into quiet memory kept by families.',
        preservation: 'Botanical spice glossaries preserve flavor and ancestral nutrition.',
      },
      {
        name: 'Folk Dances',
        era: 'Story in Motion',
        origin: 'Yakshagana • Bharatanatyam • Folk Rings',
        visual: 'trad-dance',
        note: 'Hand mudras, foot bells, masks, and circular dances enacted epics, harvests, and courage through living body memory.',
        preservation: 'Illustrated posture sequences pass every expressive gesture forward.',
      },
      {
        name: 'Customs and Traditions',
        era: 'Bonds Across Generations',
        origin: 'Hospitality • Storytelling • Craft',
        visual: 'trad-custom',
        note: 'Respect for elders, reverence for books, artisan apprenticeships, and welcoming strangers with warmth defined civilized humanity.',
        preservation: 'Reminds the last survivors not only how to build—but how to belong.',
      },
    ],
  },
];

export function TopicIllustrationSVG({ visual }) {
  switch (visual) {
    case 'lit-ancient':
    case 'lit-classics':
    case 'lit-novels':
    case 'lit-writers':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 12, 8, 0.85)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M140 30 C105 18 55 20 34 32 V106 C60 94 106 94 140 108 C174 94 220 94 246 106 V32 C225 20 175 18 140 30 Z" fill="rgba(53,27,19,0.85)" stroke="#f5cb78" strokeWidth="1.35" />
          <line x1="140" y1="30" x2="140" y2="108" stroke="#d9a65a" strokeWidth="1.3" />
          <path d="M52 48 H122 M52 60 H116 M52 72 H120 M52 84 H104 M158 48 H228 M158 60 H224 M158 72 H214 M158 84 H220" stroke="#ede0c4" strokeOpacity="0.68" strokeWidth="1.1" />
          <circle cx="222" cy="96" r="10" fill="#9e1c2b" stroke="#f5cb78" strokeWidth="1" />
        </svg>
      );
    case 'lit-poetry':
    case 'lit-folklore':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 12, 8, 0.85)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M40 88 Q85 45 140 76 T236 62" stroke="#f5cb78" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M196 22 C172 34 152 60 142 96 L154 96 C172 72 192 48 212 28 Z" fill="rgba(237,224,196,0.85)" stroke="#f5cb78" strokeWidth="1" />
          <ellipse cx="144" cy="104" rx="14" ry="8" fill="#351b13" stroke="#d9a65a" strokeWidth="1.2" />
          <circle cx="78" cy="46" r="14" stroke="#c92a3d" strokeWidth="1.2" />
          <circle cx="78" cy="46" r="4" fill="#f5cb78" />
        </svg>
      );
    case 'sci-math':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(20, 12, 9, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M46 112 C46 52 94 18 148 18 C176 18 194 34 194 56 C194 74 178 88 158 88 C144 88 134 78 134 65 C134 55 142 48 152 48" stroke="#f5cb78" strokeWidth="1.6" />
          <polygon points="48,112 122,112 122,38" stroke="#ede0c4" strokeOpacity="0.65" strokeWidth="1.1" />
          <text x="206" y="64" fill="#f5cb78" fontFamily="'JetBrains Mono', monospace" fontSize="13">e^(iπ)+1=0</text>
          <text x="208" y="88" fill="#c92a3d" fontFamily="'JetBrains Mono', monospace" fontSize="12">φ = 1.618</text>
        </svg>
      );
    case 'sci-physics':
    case 'sci-disc':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(20, 12, 9, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <ellipse cx="110" cy="70" rx="54" ry="18" transform="rotate(-22 110 70)" stroke="#f5cb78" strokeWidth="1.3" />
          <ellipse cx="110" cy="70" rx="54" ry="18" transform="rotate(24 110 70)" stroke="#c92a3d" strokeWidth="1.3" />
          <circle cx="110" cy="70" r="7" fill="#fff1cc" />
          <polygon points="196,42 174,98 228,98" stroke="#ede0c4" strokeWidth="1.3" fill="rgba(53,27,19,0.5)" />
          <line x1="158" y1="68" x2="188" y2="68" stroke="#fff1cc" strokeWidth="1.6" />
          <line x1="214" y1="66" x2="254" y2="52" stroke="#f5cb78" strokeWidth="1.3" />
          <line x1="216" y1="74" x2="254" y2="86" stroke="#c92a3d" strokeWidth="1.3" />
        </svg>
      );
    case 'sci-chem':
    case 'sci-bio':
    case 'sci-med':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(20, 12, 9, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M54 34 C82 34 82 106 110 106 C138 106 138 34 166 34 C194 34 194 106 222 106" stroke="#f5cb78" strokeWidth="1.6" />
          <path d="M54 106 C82 106 82 34 110 34 C138 34 138 106 166 106 C194 106 194 34 222 34" stroke="#c92a3d" strokeWidth="1.4" />
          {[70, 110, 150, 190].map((lx) => (
            <line key={lx} x1={lx} y1="42" x2={lx} y2="98" stroke="rgba(237,224,196,0.4)" strokeWidth="1" />
          ))}
          <polyline points="30,70 64,70 72,50 82,92 94,58 102,70 250,70" stroke="#fff1cc" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );
    case 'sci-astro':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(18, 11, 9, 0.92)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="152" cy="70" r="24" fill="rgba(158,28,43,0.45)" stroke="#f5cb78" strokeWidth="1.3" />
          <ellipse cx="152" cy="70" rx="56" ry="14" transform="rotate(-16 152 70)" stroke="#ede0c4" strokeWidth="1.3" />
          <path d="M64 118 L78 86 L92 118 M54 88 L108 56 L116 68 L62 100 Z" fill="#351b13" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="226" cy="36" r="2.2" fill="#fff1cc" />
          <circle cx="242" cy="54" r="1.8" fill="#f5cb78" />
          <circle cx="48" cy="38" r="2" fill="#fff1cc" />
        </svg>
      );
    case 'hist-ancient':
    case 'hist-india':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <polygon points="34,112 72,46 110,112" fill="rgba(77,34,23,0.75)" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="164" cy="70" r="28" stroke="#f5cb78" strokeWidth="1.4" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line key={deg} x1="164" y1="42" x2="164" y2="98" transform={`rotate(${deg} 164 70)`} stroke="#ede0c4" strokeOpacity="0.6" strokeWidth="0.9" />
          ))}
          <path d="M214 108 V62 C214 48 248 48 248 62 V108" stroke="#f5cb78" strokeWidth="1.4" />
          <circle cx="231" cy="36" r="6" fill="#c92a3d" />
        </svg>
      );
    case 'hist-freedom':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="140" cy="70" r="38" fill="rgba(158,28,43,0.16)" stroke="#f5cb78" strokeWidth="1.3" />
          <path d="M126 106 L132 58 L148 58 L154 106 Z" fill="#351b13" stroke="#d9a65a" strokeWidth="1.1" />
          <path d="M128 54 C128 38 140 24 140 24 C140 24 152 38 152 54 Z" fill="#f5cb78" />
          <circle cx="140" cy="40" r="5" fill="#fff4de" />
          <path d="M56 84 C74 68 92 70 104 82 M176 82 C188 70 206 68 224 84" stroke="#ede0c4" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'hist-world':
    case 'hist-disc':
    case 'hist-events':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="140" cy="70" r="42" stroke="#d9a65a" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon points="140,22 149,61 188,70 149,79 140,118 131,79 92,70 131,61" fill="rgba(158,28,43,0.45)" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="140" cy="70" r="6" fill="#fff1cc" />
        </svg>
      );
    case 'art-trad':
    case 'art-paint':
    case 'art-move':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M62 96 C46 76 52 40 86 32 C122 24 148 44 138 72 C131 90 112 82 100 92 C90 100 72 108 62 96 Z" fill="rgba(53,27,19,0.85)" stroke="#f5cb78" strokeWidth="1.3" />
          <circle cx="80" cy="52" r="5" fill="#c92a3d" />
          <circle cx="102" cy="46" r="5" fill="#f5cb78" />
          <circle cx="120" cy="60" r="5" fill="#ede0c4" />
          <circle cx="78" cy="74" r="5.5" fill="#28634c" />
          <rect x="164" y="28" width="76" height="86" fill="#2a1610" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="202" cy="58" r="14" fill="rgba(245,203,120,0.35)" stroke="#f5cb78" strokeWidth="1" />
          <path d="M172 106 L192 78 L210 96 L224 82 L234 106 Z" fill="rgba(158,28,43,0.5)" />
        </svg>
      );
    case 'art-sculpt':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <rect x="108" y="96" width="64" height="22" fill="#351b13" stroke="#d9a65a" strokeWidth="1.2" />
          <ellipse cx="140" cy="50" rx="18" ry="22" fill="rgba(237,224,196,0.2)" stroke="#f5cb78" strokeWidth="1.3" />
          <path d="M114 96 C116 74 126 68 140 68 C154 68 164 74 166 96 Z" fill="rgba(217,166,90,0.26)" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="140" cy="50" r="32" stroke="#c92a3d" strokeOpacity="0.45" strokeDasharray="3 3" />
        </svg>
      );
    case 'art-photo':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <rect x="74" y="34" width="132" height="78" rx="4" fill="#2c1710" stroke="#f5cb78" strokeWidth="1.3" />
          <rect x="122" y="24" width="36" height="10" rx="2" fill="#351b13" stroke="#d9a65a" strokeWidth="1.1" />
          <circle cx="140" cy="73" r="26" fill="#130b08" stroke="#f5cb78" strokeWidth="1.4" />
          <circle cx="140" cy="73" r="14" stroke="#ede0c4" strokeOpacity="0.7" strokeWidth="1.1" />
          <circle cx="146" cy="67" r="4" fill="#fff4de" opacity="0.7" />
        </svg>
      );
    case 'art-arch':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <polygon points="78,42 140,20 202,42" fill="#351b13" stroke="#f5cb78" strokeWidth="1.3" />
          {[90, 114, 166, 190].map((cx) => (
            <rect key={cx} x={cx - 4} y="46" width="8" height="66" fill="#2c1710" stroke="#d9a65a" strokeWidth="1" />
          ))}
          <path d="M128 112 V68 C128 54 152 54 152 68 V112 Z" fill="#9e1c2b" stroke="#f5cb78" strokeWidth="1.2" />
          <line x1="66" y1="114" x2="214" y2="114" stroke="#f5cb78" strokeWidth="1.6" />
        </svg>
      );
    case 'mus-inst':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="102" cy="88" r="24" fill="rgba(158,28,43,0.45)" stroke="#f5cb78" strokeWidth="1.4" />
          <line x1="118" y1="72" x2="176" y2="24" stroke="#d9a65a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="102" cy="88" r="8" stroke="#ede0c4" strokeWidth="1" />
          <ellipse cx="204" cy="84" rx="18" ry="10" fill="#351b13" stroke="#f5cb78" strokeWidth="1.2" />
          <path d="M186 84 L190 108 H218 L222 84" stroke="#d9a65a" strokeWidth="1.2" />
        </svg>
      );
    case 'mus-class':
    case 'mus-trad':
    case 'mus-world':
    case 'mus-comp':
    case 'mus-hist':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          {[42, 56, 70, 84, 98].map((sy) => (
            <line key={sy} x1="28" y1={sy} x2="252" y2={sy} stroke="rgba(237,224,196,0.34)" strokeWidth="1" />
          ))}
          <path d="M74 90 V34 L126 26 V82" stroke="#f5cb78" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="67" cy="92" r="7" fill="#c92a3d" stroke="#f5cb78" strokeWidth="1" />
          <circle cx="119" cy="84" r="7" fill="#c92a3d" stroke="#f5cb78" strokeWidth="1" />
          <path d="M160 70 Q180 34 200 70 T240 70" stroke="#f5cb78" strokeWidth="2" />
        </svg>
      );
    case 'trad-fest':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <path d="M90 92 Q140 120 190 92 Q168 78 140 80 Q112 78 90 92 Z" fill="#4d2217" stroke="#f5cb78" strokeWidth="1.3" />
          <path d="M140 34 C150 48 154 64 140 78 C126 64 130 48 140 34 Z" fill="#f5cb78" />
          <circle cx="140" cy="60" r="30" stroke="#f5cb78" strokeOpacity="0.32" strokeDasharray="3 4" />
        </svg>
      );
    case 'trad-cloth':
    case 'trad-food':
    case 'trad-dance':
    case 'trad-custom':
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="140" cy="70" r="42" stroke="#f5cb78" strokeWidth="1.2" strokeDasharray="4 3" />
          <polygon points="140,28 182,70 140,112 98,70" fill="rgba(158,28,43,0.42)" stroke="#ede0c4" strokeWidth="1.2" />
          <polygon points="140,44 166,70 140,96 114,70" stroke="#f5cb78" strokeWidth="1.1" />
          <circle cx="140" cy="70" r="6" fill="#fff4de" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 140" fill="none" className="topic-plate-svg" aria-hidden="true">
          <rect x="14" y="10" width="252" height="120" rx="2" fill="rgba(22, 13, 10, 0.9)" stroke="rgba(217,166,90,0.45)" strokeWidth="1.1" />
          <circle cx="140" cy="70" r="40" stroke="#f5cb78" strokeWidth="1.2" strokeDasharray="4 3" />
          <polygon points="140,30 180,70 140,110 100,70" fill="rgba(158,28,43,0.38)" stroke="#ede0c4" strokeWidth="1.2" />
          <text x="140" y="75" textAnchor="middle" fill="#fff1cc" fontFamily="'Cormorant Garamond', 'Noto Sans Kannada', 'Noto Sans Devanagari', serif" fontSize="14">
            ನಮಸ್ಕಾರ • नमस्ते • வணக்கம்
          </text>
        </svg>
      );
  }
}
