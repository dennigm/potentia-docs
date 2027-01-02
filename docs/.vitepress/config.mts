import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Potentia',
  description: 'Player documentation for the Potentia Minecraft mod.',
  lang: 'en',
  base: process.env.DOCS_BASE || '/',
  outDir: process.env.DOCS_OUT_DIR,
  cleanUrls: true,
  head: [['meta', { name: 'theme-color', content: '#111c22' }]],
  themeConfig: {
    logo: '/potentia.svg',
    siteTitle: 'POTENTIA',
    search: { provider: 'local' },
    nav: [
      { text: 'Getting Started', link: '/getting-started/', activeMatch: '/getting-started/' },
      { text: 'Gameplay', activeMatch: '^/(gameplay|powers|world)/', items: [
        { text: 'Gameplay Overview', link: '/gameplay/' },
        { text: 'Special Powers', link: '/powers/' },
        { text: 'World and Mobs', link: '/world/' }
      ] },
      { text: 'Research and Equipment', activeMatch: '^/(research|serums|equipment|cybernetics|ai|exosuits|weapons)/', items: [
        { text: 'Research and Development', link: '/research/' },
        { text: 'Serums', link: '/serums/' },
        { text: 'Equipment', link: '/equipment/' },
        { text: 'Cybernetics', link: '/cybernetics/' },
        { text: 'AI Assistants', link: '/ai/' },
        { text: 'Modular Exosuits', link: '/exosuits/' },
        { text: 'Weapons', link: '/weapons/' }
      ] },
      { text: 'Commands', link: '/commands/', activeMatch: '^/(commands|configuration)/' },
      { text: 'Lore', link: '/lore/' },
      { text: 'Community', link: '/community/' }
    ],
    sidebar: [
      { text: 'Documentation', items: [{ text: 'Home', link: '/' }] },
      { text: 'Getting Started', collapsed: false, items: [
        { text: 'What is Potentia?', link: '/getting-started/' },
        { text: 'Becoming a Superhuman', link: '/getting-started/becoming-a-superhuman' }
      ] },
      { text: 'Gameplay', collapsed: false, items: [
        { text: 'Overview', link: '/gameplay/' },
        { text: 'Attributes', link: '/gameplay/attributes' },
        { text: 'Base Abilities', link: '/gameplay/base-abilities' },
        { text: 'Stamina', link: '/gameplay/stamina' },
        { text: 'Genetic Points', link: '/gameplay/genetic-points' },
        { text: 'Weaknesses', link: '/gameplay/weaknesses' },
        { text: 'Genetic Defects', link: '/gameplay/genetic-defects' },
        { text: 'Attribute Limiters', link: '/gameplay/attribute-limiters' },
        { text: 'Status Effects', link: '/gameplay/status-effects' },
        { text: 'Destruction', link: '/gameplay/destruction' }
      ] },
      { text: 'Special Powers', collapsed: true, items: [
        { text: 'Overview', link: '/powers/' },
        { text: 'Transfer', link: '/powers/transfer' },
        { text: 'Shapeshift', link: '/powers/shapeshifting' },
        { text: 'Enhanced Senses', link: '/powers/enhanced-senses' },
        { text: 'Alveolar Expansion', link: '/powers/alveolar-expansion' },
        { text: 'Biological Aptitude', link: '/powers/biological-aptitude' },
        { text: 'Tetrabrachial Physiology', link: '/powers/tetrabrachial-physiology' },
        { text: 'Archery Aptitude', link: '/powers/archery-aptitude' },
        { text: 'Marksmanship', link: '/powers/marksmanship' },
        { text: 'Ballistic Precision', link: '/powers/ballistic-precision' },
        { text: 'Dimensional Storage', link: '/powers/dimensional-storage' },
        { text: 'Clairvoyance', link: '/powers/clairvoyance' },
        { text: 'Danger Sense', link: '/powers/danger-sense' },
        { text: 'Translucency', link: '/powers/translucency' },
        { text: 'Anura Physiology', link: '/powers/anura-physiology' },
        { text: 'Genetic Imprint', link: '/powers/genetic-imprint' },
        { text: 'Teleportation', link: '/powers/teleportation' },
        { text: 'Claw Protrusion', link: '/powers/claw-protrusion' },
        { text: 'Shock Absorption', link: '/powers/shock-absorption' },
        { text: 'Size Manipulation', link: '/powers/size-manipulation' },
        { text: 'Crystalized Carbon Skin', link: '/powers/crystalized-carbon-skin' },
        { text: 'Duplication', link: '/powers/duplication' },
        { text: 'Sonic Scream', link: '/powers/sonic-scream' },
        { text: 'Matter Absorption', link: '/powers/matter-absorption' },
        { text: 'Aquatic Physiology', link: '/powers/aquatic-physiology' },
        { text: 'Intangibility', link: '/powers/intangibility' },
        { text: 'Tachyokinesis', link: '/powers/tachyokinesis' },
        { text: 'Umbrakinesis', link: '/powers/umbrakinesis' },
        { text: 'Potential', link: '/powers/potential' },
        { text: 'Copy', link: '/powers/copy' },
        { text: 'Power Disruption', link: '/powers/power-disruption' },
        { text: 'Solar Absorption', link: '/powers/solar-absorption' },
        { text: 'Telepathy', link: '/powers/telepathy' },
        { text: 'Ocular Suppression', link: '/powers/ocular-suppression' },
        { text: 'Spatial Warping', link: '/powers/spatial-warping' },
        { text: 'Pyrokinesis', link: '/powers/pyrokinesis' },
        { text: 'Cryokinesis', link: '/powers/cryokinesis' },
        { text: 'Ocular Laser Emission', link: '/powers/laser-vision' },
        { text: 'Cellular Reinvigoration', link: '/powers/cellular-reinvigoration' },
        { text: 'Electrokinesis', link: '/powers/electrokinesis' },
        { text: 'Explosion', link: '/powers/explosion' },
        { text: 'Thermokinesis', link: '/powers/thermokinesis' },
        { text: 'Magnetokinesis', link: '/powers/magnetokinesis' },
        { text: 'Avian Physiology', link: '/powers/avian-physiology' },
        { text: 'Luck', link: '/powers/luck' },
        { text: 'Symbiotes: Host Guide', link: '/powers/symbiotes' },
        { text: 'Creation', link: '/powers/creation' },
        { text: 'Mechanical Intuitiveness', link: '/exosuits/engineering' },
        { text: 'Telekinesis', link: '/powers/telekinesis' },
        { text: 'Speedforce', link: '/powers/speedforce', collapsed: true, items: [
          { text: 'Negative Speedforce', link: '/powers/speedforce-negative' },
          { text: 'Enhanced Speedforce', link: '/powers/speedforce-enhanced' },
          { text: 'Hybrid Speedforce', link: '/powers/speedforce-hybrid' },
          { text: 'Divine Speedforce', link: '/powers/speedforce-divine' },
          { text: 'Pure Speedforce', link: '/powers/speedforce-pure' },
          { text: 'Nullspeed', link: '/powers/speedforce-null' },
          { text: 'Galaxy Speedforce', link: '/powers/speedforce-galaxy' }
        ] },
        { text: 'Biokinesis', link: '/powers/biokinesis' },
        { text: 'Cellular Regeneration', link: '/powers/cellular-regeneration' },
        { text: 'Viltrumite', link: '/powers/viltrumite' },
        { text: 'Adaptation', link: '/powers/adaptation' },
        { text: 'Space-Time Manipulation', link: '/powers/space-time-manipulation' },
        { text: 'Power Absorption', link: '/powers/power-absorption' },
        { text: 'Power Manipulation', link: '/powers/power-manipulation' },
        { text: 'Stockpile', link: '/powers/stockpile' }
      ] },
      { text: 'Research and Development', collapsed: false, items: [
        { text: 'Overview', link: '/research/' },
        { text: 'Research Computer', link: '/research/research-computer' },
        { text: 'Serum Research and Processing', link: '/research/serum-research' },
        { text: 'Genetics Research', link: '/research/genetics-research' },
        { text: 'Research Equipment', link: '/research/equipment' },
        { text: 'Viruses', link: '/research/viruses', collapsed: true, items: [
          { text: 'Blood Analyzer', link: '/research/blood-analyzer' },
          { text: 'Pathogen Synthesizer', link: '/research/pathogen-synthesizer' },
          { text: 'Antidotes', link: '/research/antidotes' }
        ] },
        { text: 'Detection and Suppression Blocks', link: '/research/detection-and-suppression', collapsed: true, items: [
          { text: 'Potentia Detector', link: '/research/potentia-detector' },
          { text: 'Depowerment Emitters', link: '/research/depowerment-emitters' },
          { text: 'Genetic Destabilizer Block', link: '/research/genetic-destabilizer-block' },
          { text: 'Electromagnetic Field Generators', link: '/research/electromagnetic-field-generators' }
        ] },
        { text: 'Nucleotides', link: '/research/nucleotides' },
        { text: 'DNA Segments', link: '/research/dna-segments' },
        { text: 'Genetic Destabilizers', link: '/research/genetic-destabilizers' }
      ] },
      { text: 'Serums', collapsed: false, items: [
        { text: 'Overview', link: '/serums/' },
        { text: 'Potentia Serum', link: '/serums/potentia' },
        { text: 'Debilis', link: '/serums/debilis' },
        { text: 'Imminuere', link: '/serums/imminuere' },
        { text: 'Temporalis', link: '/serums/temporalis' },
        { text: 'Titan', link: '/serums/titan' },
        { text: 'Recuperatio', link: '/serums/recuperatio' },
        { text: 'Incrementum', link: '/serums/incrementum' }
      ] },
      { text: 'Equipment', collapsed: false, items: [
        { text: 'Overview', link: '/equipment/' },
        { text: 'Aerial Combat Goggles', link: '/equipment/aerial-combat-goggles' },
        { text: 'Falcon EXO-7', link: '/equipment/falcon-exo7' },
        { text: 'Ammunition Carriers', link: '/equipment/ammunition-carriers' }
      ] },
      { text: 'Cybernetics', collapsed: false, items: [
        { text: 'Overview', link: '/cybernetics/' },
        { text: 'Implants and Body Slots', link: '/cybernetics/implants', collapsed: true, items: [
          { text: 'Arms', link: '/cybernetics/arms', collapsed: true, items: [
            { text: 'Integrated Equipment Bay', link: '/cybernetics/arms/integrated-equipment-bay' },
            { text: 'Mantis Lower Arm', link: '/cybernetics/arms/mantis-lower-arm' }
          ] },
          { text: 'Legs', link: '/cybernetics/legs' },
          { text: 'Ocular', link: '/cybernetics/ocular' },
          { text: 'Cortex', link: '/cybernetics/cortex' },
          { text: 'Integumentary', link: '/cybernetics/integumentary' },
          { text: 'Circulatory', link: '/cybernetics/circulatory' },
          { text: 'Skeleton', link: '/cybernetics/skeleton' },
          { text: 'Operating Systems', link: '/cybernetics/operating-systems', collapsed: true, items: [
            { text: 'Octobrachial Control System', link: '/cybernetics/operating-systems/octobrachial-control-system' },
            { text: 'Falcon EXO-7 Neural Implant', link: '/cybernetics/operating-systems/falcon-exo7-neural-implant' }
          ] },
          { text: 'Motor Chips', link: '/cybernetics/chips' },
          { text: 'Micro Repeaters', link: '/exosuits/micro-repeaters' },
          { text: 'AI Chip', link: '/cybernetics/ai' }
        ] },
        { text: 'Hacking', link: '/cybernetics/hacking' },
        { text: 'Stability & cyberpsychosis', link: '/cybernetics/stability' },
        { text: 'Limbs & limb loss', link: '/cybernetics/limbs' },
        { text: 'Cybernetic Station', link: '/cybernetics/station' }
      ] },
      { text: 'AI assistants', collapsed: false, items: [
        { text: 'Overview', link: '/ai/' },
        { text: 'Specializations', link: '/ai/specializations' },
        { text: 'Identities & chips', link: '/ai/identity' },
        { text: 'AI implant', link: '/ai/implant' },
        { text: 'AI Terminal', link: '/ai/terminal' }
      ] },
      { text: 'Modular Exosuits', collapsed: false, items: [
        { text: 'Overview', link: '/exosuits/' },
        { text: 'Construction & models', link: '/exosuits/construction', collapsed: true, items: [
          { text: 'Mark I', link: '/exosuits/mark-i' },
          { text: 'Mark II', link: '/exosuits/mark-ii' },
          { text: 'Mark III', link: '/exosuits/mark-iii' },
          { text: 'Mark IV', link: '/exosuits/mark-iv' },
          { text: 'Mark V', link: '/exosuits/mark-v' },
          { text: 'Mark VI', link: '/exosuits/mark-vi' },
          { text: 'Mark VII', link: '/exosuits/mark-vii' },
          { text: 'Mark VIII', link: '/exosuits/mark-viii' },
          { text: 'Mark IX', link: '/exosuits/mark-ix' },
          { text: 'Mark X', link: '/exosuits/mark-x' },
          { text: 'Mark XXII', link: '/exosuits/mark-xxii' },
          { text: 'Mark XLII', link: '/exosuits/mark-xlii' },
          { text: 'Heavy Assault Mark I', link: '/exosuits/heavy-assault-mark-i' },
          { text: 'Heavy Assault Mark II', link: '/exosuits/heavy-assault-mark-ii' },
        ] },
        { text: 'Modules & equipment', link: '/exosuits/modules', collapsed: true, items: [
          { text: 'Reactors & energy', link: '/exosuits/energy' },
          { text: 'Flight modules', link: '/exosuits/flight' },
          { text: 'EMP defense & AI chips', link: '/exosuits/defense' },
          { text: 'Standard weapon controls', link: '/exosuits/standard-loadout' },
          { text: 'Mounted weapons', link: '/exosuits/mounted-weapons' },
        ] },
        { text: 'Use & maintenance', link: '/exosuits/maintenance' },
        { text: 'Mechanical Intuitiveness', link: '/exosuits/engineering' }
      ] },
      { text: 'Weapons', collapsed: true, items: [
        { text: 'Overview', link: '/weapons/' },
        { text: 'Guns', link: '/weapons/guns', collapsed: false, items: [
          { text: 'Pistols', link: '/weapons/guns#pistols', collapsed: true, items: [
            { text: 'Glock 18', link: '/weapons/glock-18' },
            { text: 'TEC-9', link: '/weapons/tec-9' }
          ] },
          { text: 'Rifles', link: '/weapons/guns#rifles', collapsed: true, items: [
            { text: 'M4 Carbine', link: '/weapons/m4-carbine' },
            { text: 'FN F2000', link: '/weapons/fn-f2000' },
            { text: 'SSG 08', link: '/weapons/ssg-08' }
          ] },
          { text: 'Shotguns', link: '/weapons/guns#shotguns', collapsed: true, items: [
            { text: 'M26-MASS', link: '/weapons/m26-mass' }
          ] },
          { text: 'Miniguns', link: '/weapons/guns#miniguns', collapsed: true, items: [
            { text: 'M134 Minigun', link: '/weapons/m134-minigun' }
          ] },
          { text: 'Grenade Launchers', link: '/weapons/guns#grenade-launchers', collapsed: true, items: [
            { text: 'Milkor MGL', link: '/weapons/milkor-mgl' }
          ] }
        ] },
        { text: 'Drones', link: '/weapons/drones', collapsed: false, items: [
          { text: 'RD-01 Redwing', link: '/weapons/redwing' }
        ] },
        { text: 'Shields', link: '/weapons/shields', collapsed: false, items: [
          { text: 'Vibranium Shield', link: '/weapons/vibranium-shield' }
        ] },
        { text: 'Ammunition', link: '/weapons/ammunition' },
        { text: 'Special Arrows', link: '/weapons/special-arrows' },
      ] },
      { text: 'World and Mobs', collapsed: false, items: [
        { text: 'Overview', link: '/world/' },
        { text: 'Humans', link: '/world/humans' },
        { text: 'Breeding', link: '/world/breeding' },
        { text: 'Mobs with Powers', link: '/world/mobs-with-powers' },
        { text: 'Symbiotes in the Wild', link: '/world/symbiotes' },
        { text: 'Palladium Ore', link: '/world/palladium-ore' },
        { text: 'Events', collapsed: false, items: [
          { text: 'Meteorite Event', link: '/world/meteorite' }
        ] }
      ] },
      { text: 'Commands and Configuration', collapsed: true, items: [
        { text: 'Overview', link: '/commands/' },
        { text: 'Change Special Power', link: '/commands/change-special-power' },
        { text: 'Genetic Points Commands', link: '/commands/genetic-points' },
        { text: 'Stamina Commands', link: '/commands/stamina' },
        { text: 'Skillpoints Commands', link: '/commands/skill-points' },
        { text: 'Gamerules', link: '/configuration/gamerules' },
        { text: 'Addon Support', link: '/configuration/addon-support' }
      ] },
      { text: 'Lore and Community', items: [
        { text: 'Lore', link: '/lore/' },
        { text: 'Community', link: '/community/' }
      ] }
    ],
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous page', next: 'Next page' },
    footer: { message: 'Potentia documentation', copyright: 'Content by the Potentia project.' }
  }
})
