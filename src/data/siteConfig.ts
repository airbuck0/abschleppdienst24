export const siteConfig = {
  name: 'Abschleppdienst24',
  domain: 'abschleppdienst24.ch',
  url: 'https://abschleppdienst24.ch',
  phone: '0800 24 00 24',
  phoneLink: 'tel:+41800240024',
  phoneInternational: '+41 800 24 00 24',
  email: 'info@abschleppdienst24.ch',
  address: {
    street: 'Industriestrasse 12',
    zip: '8005',
    city: 'Zürich',
    canton: 'ZH',
    country: 'Schweiz',
  },
  openingHours: '24/7 – Rund um die Uhr',
  priceRange: 'CHF 149 – 890',
  foundingYear: 2018,
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Abschleppdienst', href: '/abschleppdienst' },
  { label: 'Pannenhilfe', href: '/pannenhilfe' },
  { label: 'Standorte', href: '/standorte' },
  { label: 'Blog', href: '/blog' },
  { label: 'Über uns', href: '/ueber-uns' },
];

export const services = [
  {
    name: 'Abschleppdienst',
    slug: 'abschleppdienst',
    description: 'Schneller & zuverlässiger Abschleppdienst für alle Fahrzeugtypen. 24h verfügbar in der ganzen Schweiz.',
    price: 'ab CHF 149',
    icon: '🚗',
  },
  {
    name: 'Pannenhilfe',
    slug: 'pannenhilfe',
    description: 'Sofortige Pannenhilfe vor Ort. Unsere Mechaniker helfen bei Motorschaden, Elektronikproblemen und mehr.',
    price: 'ab CHF 99',
    icon: '🔧',
  },
  {
    name: 'Starthilfe',
    slug: 'starthilfe',
    description: 'Batterie leer? Wir überbrücken Ihr Fahrzeug schnell und professionell – direkt vor Ort.',
    price: 'ab CHF 99',
    icon: '🔋',
  },
  {
    name: 'Reifenwechsel',
    slug: 'reifenwechsel',
    description: 'Reifenpanne unterwegs? Wir wechseln Ihren Reifen schnell am Strassenrand oder bringen Sie zur nächsten Garage.',
    price: 'ab CHF 129',
    icon: '🛞',
  },
  {
    name: 'Fahrzeugbergung',
    slug: 'fahrzeugbergung',
    description: 'Professionelle Bergung nach Unfällen, von Böschungen oder aus Gräben – sicher und schonend.',
    price: 'ab CHF 290',
    icon: '🏗️',
  },
  {
    name: 'Fahrzeugtransport',
    slug: 'fahrzeugtransport',
    description: 'Sicherer Transport Ihres Fahrzeugs zur Garage, Werkstatt oder Wunschadresse in der ganzen Schweiz.',
    price: 'ab CHF 199',
    icon: '🚛',
  },
];

export const trustBadges = [
  { icon: '⏱️', label: '24/7 Erreichbar', sublabel: 'Rund um die Uhr' },
  { icon: '⚡', label: 'Schnell vor Ort', sublabel: 'Ø 25 Min. Anfahrt' },
  { icon: '💰', label: 'Faire Festpreise', sublabel: 'Keine versteckten Kosten' },
  { icon: '✅', label: 'Schweizweit', sublabel: '17+ Standorte' },
];

export const locations = [
  { name: 'Zürich', slug: 'zuerich', canton: 'ZH', volume: 1000 },
  { name: 'Bern', slug: 'bern', canton: 'BE', volume: 90 },
  { name: 'Basel', slug: 'basel', canton: 'BS', volume: 70 },
  { name: 'Luzern', slug: 'luzern', canton: 'LU', volume: 70 },
  { name: 'Winterthur', slug: 'winterthur', canton: 'ZH', volume: 90 },
  { name: 'St. Gallen', slug: 'st-gallen', canton: 'SG', volume: 90 },
  { name: 'Aargau', slug: 'aargau', canton: 'AG', volume: 70 },
  { name: 'Solothurn', slug: 'solothurn', canton: 'SO', volume: 30 },
  { name: 'Thun', slug: 'thun', canton: 'BE', volume: 40 },
  { name: 'Schaffhausen', slug: 'schaffhausen', canton: 'SH', volume: 40 },
  { name: 'Aarau', slug: 'aarau', canton: 'AG', volume: 30 },
  { name: 'Chur', slug: 'chur', canton: 'GR', volume: 20 },
  { name: 'Zug', slug: 'zug', canton: 'ZG', volume: 20 },
  { name: 'Biel/Bienne', slug: 'biel', canton: 'BE', volume: 20 },
  { name: 'Baden', slug: 'baden', canton: 'AG', volume: 20 },
  { name: 'Thurgau', slug: 'thurgau', canton: 'TG', volume: 20 },
  { name: 'Olten', slug: 'olten', canton: 'SO', volume: 10 },
];

export const testimonials = [
  {
    name: 'Marco S.',
    location: 'Zürich',
    rating: 5,
    text: 'Mein Auto ist mitten in der Nacht auf der A1 liegen geblieben. In nur 20 Minuten war der Abschleppdienst da. Super freundlich und professionell!',
  },
  {
    name: 'Sandra K.',
    location: 'Bern',
    rating: 5,
    text: 'Batterie leer am Sonntagmorgen – ein Anruf und 25 Minuten später lief mein Auto wieder. Faire Preise und top Service!',
  },
  {
    name: 'Thomas W.',
    location: 'Basel',
    rating: 5,
    text: 'Nach einem Unfall auf der A2 hat Abschleppdienst24 mein Fahrzeug professionell geborgen und zur Werkstatt transportiert. Alles reibungslos.',
  },
  {
    name: 'Lisa M.',
    location: 'Luzern',
    rating: 5,
    text: 'Reifenpanne auf dem Weg zur Arbeit. Der Pannendienst kam schnell und hat den Reifen direkt gewechselt. Sehr empfehlenswert!',
  },
  {
    name: 'Andreas R.',
    location: 'Winterthur',
    rating: 4,
    text: 'Schneller und unkomplizierter Service. Mein Auto wurde innerhalb von 30 Minuten abgeschleppt. Preis war fair und transparent.',
  },
  {
    name: 'Nicole B.',
    location: 'St. Gallen',
    rating: 5,
    text: 'Motorschaden mitten im Nirgendwo – Abschleppdienst24 hat mein Auto schnell und sicher in die nächste Werkstatt gebracht. Danke!',
  },
];

export const faqItems = [
  {
    question: 'Wie schnell ist der Abschleppdienst vor Ort?',
    answer: 'In der Regel sind unsere Fahrer innerhalb von 20–40 Minuten bei Ihnen. In städtischen Gebieten wie Zürich, Bern oder Basel oft sogar schneller. Wir verfügen über ein schweizweites Netzwerk an Abschleppfahrzeugen.',
  },
  {
    question: 'Was kostet der Abschleppdienst in der Schweiz?',
    answer: 'Die Kosten beginnen ab CHF 149 für einen einfachen Abschleppvorgang. Der genaue Preis hängt von der Entfernung, Tageszeit und dem Fahrzeugtyp ab. Wir arbeiten mit transparenten Festpreisen – keine versteckten Kosten.',
  },
  {
    question: 'Ist der Pannendienst rund um die Uhr verfügbar?',
    answer: 'Ja, unser Abschleppdienst und Pannenhilfe sind 24 Stunden am Tag, 7 Tage die Woche verfügbar – auch an Feiertagen und Wochenenden. Rufen Sie uns jederzeit an.',
  },
  {
    question: 'Welche Fahrzeuge können abgeschleppt werden?',
    answer: 'Wir schleppen alle gängigen Fahrzeugtypen ab: PKW, SUV, Transporter, Motorräder und Kleinbusse. Für LKW und Spezialfahrzeuge verfügen wir über entsprechende Schwerlast-Abschleppfahrzeuge.',
  },
  {
    question: 'Brauche ich eine TCS-Mitgliedschaft für den Pannendienst?',
    answer: 'Nein, bei Abschleppdienst24 benötigen Sie keine Mitgliedschaft. Wir sind eine unabhängige Alternative zum TCS und helfen jedem Autofahrer – sofort und ohne Mitgliedschaftsgebühren.',
  },
  {
    question: 'Was soll ich tun, wenn mein Auto eine Panne hat?',
    answer: 'Stellen Sie Ihr Fahrzeug sicher ab (Warnblinker, Pannendreieck), begeben Sie sich hinter die Leitplanke und rufen Sie uns an unter 0800 24 00 24. Wir schicken sofort einen Pannendienst zu Ihnen.',
  },
  {
    question: 'Übernimmt die Versicherung die Abschleppkosten?',
    answer: 'Viele Autoversicherungen in der Schweiz (z.B. AXA, Helvetia, Allianz, Mobiliar) decken Abschleppkosten über eine Pannenhilfe-Zusatzversicherung. Prüfen Sie Ihre Police oder fragen Sie bei Ihrer Versicherung nach.',
  },
  {
    question: 'Kann ich mein Auto auch zu einer bestimmten Werkstatt abschleppen lassen?',
    answer: 'Selbstverständlich. Sie bestimmen das Ziel – ob eigene Werkstatt, Vertragshändler oder die nächstgelegene Garage. Wir transportieren Ihr Fahrzeug sicher an Ihren Wunschort.',
  },
];

export const processSteps = [
  {
    number: 1,
    title: 'Anrufen',
    description: 'Rufen Sie uns an unter 0800 24 00 24 – 24/7 erreichbar, kostenlose Hotline.',
    icon: '📞',
  },
  {
    number: 2,
    title: 'Standort mitteilen',
    description: 'Teilen Sie uns Ihren Standort und das Problem mit – wir koordinieren sofort.',
    icon: '📍',
  },
  {
    number: 3,
    title: 'Hilfe vor Ort',
    description: 'Unser Pannendienst ist in Ø 25 Minuten bei Ihnen – schnell und zuverlässig.',
    icon: '🚗',
  },
  {
    number: 4,
    title: 'Problem gelöst',
    description: 'Reparatur vor Ort oder sicherer Transport zur Werkstatt – Sie fahren weiter.',
    icon: '✅',
  },
];
