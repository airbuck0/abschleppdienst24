export interface LocationData {
  name: string;
  slug: string;
  canton: string;
  cantonFull: string;
  zip: string;
  population: string;
  landmarks: string[];
  districts: string[];
  arrivalTime: string;
  localPhone: string;
  introText: string;
  whyUsText: string;
  areaText: string;
  emergencyText: string;
  costText: string;
  localTips: string[];
  safetySection: string;
  neighborhoodGuide: string;
  faq: { question: string; answer: string }[];
}

export const locationContent: Record<string, LocationData> = {
  zuerich: {
    name: 'Zürich',
    slug: 'zuerich',
    canton: 'ZH',
    cantonFull: 'Zürich',
    zip: '8001',
    population: '~420\'000',
    landmarks: ['Bahnhofstrasse', 'Zürichsee', 'ETH Zürich', 'Grossmünster', 'Hardbrücke', 'Zürich HB'],
    districts: ['Kreis 1 (Altstadt)', 'Kreis 2 (Enge/Wollishofen)', 'Kreis 3 (Wiedikon)', 'Kreis 4 (Langstrasse)', 'Kreis 5 (Industriequartier)', 'Kreis 6 (Unterstrass)', 'Kreis 7 (Fluntern/Hottingen)', 'Kreis 8 (Seefeld)', 'Kreis 9 (Altstetten/Albisrieden)', 'Kreis 10 (Höngg/Wipkingen)', 'Kreis 11 (Oerlikon/Seebach/Affoltern)', 'Kreis 12 (Schwamendingen)'],
    arrivalTime: '15–25 Minuten',
    localPhone: '044 000 24 24',
    introText: 'Abschleppdienst24 ist Ihr zuverlässiger Abschleppdienst in Zürich – der grössten Stadt der Schweiz. Ob Panne auf der A1 Richtung Bern, Stau auf der A3 am Uetlibergtunnel oder Motorschaden auf der Hardbrücke: Unser Pannendienst Zürich ist rund um die Uhr für Sie im Einsatz. Mit mehreren Abschleppfahrzeugen, die strategisch in den Kreisen 1 bis 12 stationiert sind, erreichen wir Sie in durchschnittlich 15 bis 25 Minuten. Das dichte Zürcher Strassennetz, der Verkehr rund um den Hauptbahnhof und die Achsen entlang Limmat- und Seequai stellen besondere Herausforderungen dar – unsere Fahrer kennen jede Abkürzung. Von der Bahnhofstrasse bis Oerlikon, vom Seefeld bis Altstetten: Wir schleppen Ihr Fahrzeug sicher ab oder leisten Pannenhilfe direkt vor Ort. Starthilfe Zürich, Reifenwechsel und Fahrzeugbergung gehören zu unserem täglichen Geschäft.',
    whyUsText: 'Warum Abschleppdienst24 in Zürich wählen? Wir kennen die Stadt wie unsere Westentasche. Unsere Fahrer wissen, wie man trotz Verkehr auf der Rosengartenstrasse oder Stau am Bucheggplatz schnell zu Ihnen gelangt. Mit transparenten Festpreisen, keiner Mitgliedschaftspflicht und einer durchschnittlichen Anfahrtszeit von unter 25 Minuten bieten wir eine echte Alternative zum TCS. Zudem arbeiten wir mit den wichtigsten Zürcher Werkstätten zusammen und können Ihr Fahrzeug direkt zur passenden Garage bringen – ob in Schlieren, Dietikon oder direkt in der City.',
    areaText: 'Unser Abschleppdienst Zürich deckt das gesamte Stadtgebiet und die Agglomeration ab. Wir sind in allen zwölf Kreisen aktiv – von der Altstadt (Kreis 1) über das belebte Langstrasse-Quartier (Kreis 4) bis nach Schwamendingen (Kreis 12). Auch die umliegenden Gemeinden Schlieren, Dietikon, Dübendorf, Wallisellen, Opfikon und Kloten gehören zu unserem Einsatzgebiet. Entlang der A1, A3 und A4 sind wir schnell zur Stelle.',
    emergencyText: 'Panne in Zürich? Bewahren Sie Ruhe. Schalten Sie sofort den Warnblinker ein und stellen Sie das Pannendreieck auf – besonders wichtig auf der vielbefahrenen A1 oder im Gubristtunnel. Begeben Sie sich auf der Autobahn hinter die Leitplanke. In der Stadt: Versuchen Sie, eine Parkbucht oder Seitenstrasse zu erreichen. Rufen Sie dann Abschleppdienst24 an unter 0800 24 00 24. Unser Pannendienst Zürich ist innert Minuten unterwegs zu Ihnen – ob Tag oder Nacht.',
    costText: 'Unser Abschleppdienst in Zürich arbeitet mit fairen Festpreisen. Eine Starthilfe in Zürich beginnt ab CHF 99, ein Abschleppvorgang im Stadtgebiet ab CHF 149. Der genaue Preis hängt von Entfernung, Tageszeit und Fahrzeugtyp ab. Nachtzuschläge sind moderat und werden transparent kommuniziert. Keine versteckten Kosten – garantiert.',
    localTips: [
      'Auf der A1 beim Gubristtunnel: Nutzen Sie die Nothaltebuchten und warten Sie hinter der Leitplanke auf den Pannendienst.',
      'In der Zürcher Innenstadt: Fahren Sie wenn möglich in eine Seitenstrasse oder ein Parkhaus, um den Verkehr nicht zu blockieren.',
      'Bei Pannen am Zürichsee-Ufer (Seestrasse/Utoquai): Warnblinker an und ans rechte Fahrbahnende fahren.',
      'Im Winter: Auf der Höhe Üetliberg und in Witikon kann es glatt werden – Winterreifen sind Pflicht.',
      'Bewahren Sie die Nummer 0800 24 00 24 im Handy – schneller Zugang zu Pannenhilfe Zürich.'
    ],
    safetySection: 'Zürich hat ein hohes Verkehrsaufkommen, besonders zu Stosszeiten auf der Hardbrücke, am Bellevue und rund um den HB. Bei Pannen auf mehrspurigen Strassen ist besondere Vorsicht geboten. Tragen Sie eine Warnweste und sichern Sie die Pannenstelle mit dem Dreieck ab. In Tunnels (Milchbuck, Gubrist) aktivieren Sie die Warnblinkanlage und verlassen Sie das Fahrzeug über die Notausgänge.',
    neighborhoodGuide: 'Von Oerlikon im Norden bis Wollishofen im Süden, von Altstetten im Westen bis zum Seefeld im Osten: Unser Pannendienst kennt jedes Quartier. Besonders häufig sind wir im Kreis 5 (Industriequartier), rund um den Escher-Wyss-Platz, in Wiedikon und im Seefeld-Quartier im Einsatz. Auch Höngg und Wipkingen gehören zu unseren Kerngebieten.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Zürich vor Ort?',
        answer: 'In Zürich sind wir dank mehrerer stationierter Fahrzeuge durchschnittlich in 15 bis 25 Minuten bei Ihnen – je nach Verkehrslage und Standort innerhalb der Stadt.'
      },
      {
        question: 'Kann ich mein Auto in Zürich auch nachts abschleppen lassen?',
        answer: 'Ja, unser Abschleppdienst Zürich ist 24 Stunden am Tag, 7 Tage die Woche verfügbar. Auch nachts und an Feiertagen sind unsere Fahrer im Einsatz.'
      },
      {
        question: 'Was kostet Pannenhilfe in Zürich?',
        answer: 'Eine Starthilfe beginnt ab CHF 99, Abschleppen im Stadtgebiet ab CHF 149. Wir arbeiten mit transparenten Festpreisen ohne versteckte Zuschläge.'
      },
      {
        question: 'Deckt der Abschleppdienst auch Zürich-Nord (Oerlikon, Seebach) ab?',
        answer: 'Selbstverständlich. Wir decken alle Zürcher Kreise ab, inklusive Oerlikon, Seebach, Affoltern und die angrenzenden Gemeinden Opfikon und Wallisellen.'
      }
    ]
  },

  bern: {
    name: 'Bern',
    slug: 'bern',
    canton: 'BE',
    cantonFull: 'Bern',
    zip: '3000',
    population: '~134\'000',
    landmarks: ['Bundeshaus', 'Bärengraben', 'Zytglogge', 'Berner Münster', 'Gurten', 'Wankdorf-Stadion'],
    districts: ['Altstadt', 'Kirchenfeld', 'Länggasse', 'Mattenhof', 'Breitenrain', 'Bümpliz', 'Bethlehem', 'Wankdorf', 'Holligen', 'Elfenau'],
    arrivalTime: '15–30 Minuten',
    localPhone: '031 000 24 24',
    introText: 'Willkommen bei Abschleppdienst24 in Bern – Ihrem 24h Abschleppdienst in der Bundesstadt. Die Hauptstadt der Schweiz stellt mit ihrer historischen Altstadt (UNESCO-Welterbe), den engen Gassen und den Brücken über die Aare besondere Anforderungen an einen Pannendienst. Ob Ihr Auto auf der A1 Richtung Zürich liegen bleibt, Sie auf der A6 nach Thun eine Reifenpanne haben oder mitten in der Berner Innenstadt Starthilfe benötigen – wir sind innert 15 bis 30 Minuten bei Ihnen. Unser Abschleppdienst Bern kennt die Tücken des Berner Verkehrs: Die Schosshalde, den Ostring, die Monbijoubrücke und die Autobahnanschlüsse rund um Wankdorf. Mit Fahrzeugen in Bern-West und Bern-Ost stationiert, garantieren wir kurze Anfahrtswege in der gesamten Region.',
    whyUsText: 'Abschleppdienst24 Bern bietet Ihnen lokale Kompetenz kombiniert mit schweizweitem Netzwerk. Unsere Fahrer kennen die Berner Eigenheiten – vom Einbahnstrassensystem in der Altstadt bis zum Feierabendverkehr auf dem Ostring. Wir arbeiten mit fairen Festpreisen, sind rund um die Uhr erreichbar und benötigen keine Mitgliedschaft. Dazu kooperieren wir mit den besten Werkstätten im Raum Bern, von Ostermundigen bis Köniz, für eine nahtlose Weiterbehandlung Ihres Fahrzeugs.',
    areaText: 'Unser Einsatzgebiet umfasst die gesamte Stadt Bern und Umgebung. Von der Altstadt über das Kirchenfeld und die Länggasse bis nach Bümpliz und Bethlehem. Auch die Agglomerationsgemeinden Ostermundigen, Bolligen, Ittigen, Worb, Köniz, Muri bei Bern und Belp gehören dazu. Entlang der A1 (Bern–Zürich), A6 (Bern–Thun) und A12 (Bern–Freiburg) sind wir schnell zur Stelle.',
    emergencyText: 'Autopanne in Bern? Schalten Sie den Warnblinker ein. Falls Sie sich auf einer der Aarebrücken befinden (Kornhausbrücke, Kirchenfeldbrücke), fahren Sie wenn möglich noch über die Brücke, bevor Sie anhalten. Auf der Autobahn A1 oder A6: Pannenstreifen nutzen, Warndreieck aufstellen, hinter die Leitplanke. Dann rufen Sie 0800 24 00 24 an. Unser Pannendienst Bern ist auch nachts und am Wochenende einsatzbereit.',
    costText: 'Abschleppen in Bern kostet ab CHF 149 im Stadtgebiet. Starthilfe und Pannenhilfe Bern beginnen ab CHF 99. Für Fahrten in die Agglomeration (Köniz, Ostermundigen, Muri) gelten gestaffelte Festpreise je nach Distanz. Alle Preise werden vor Auftragserteilung transparent mitgeteilt – keine Überraschungen.',
    localTips: [
      'Im Berner Altstadt-Bereich: Die engen Gassen erschweren Abschleppmanöver. Versuchen Sie, eine breitere Stelle zu erreichen.',
      'Auf der A1 beim Grauholz: Hohes Verkehrsaufkommen – nutzen Sie die Pannenbucht und warten Sie sicher.',
      'Am Gurten oder in der Elfenau: Steile Strassen können bei Pannen gefährlich sein – sichern Sie Ihr Fahrzeug mit der Handbremse.',
      'Bewahren Sie unsere Nummer 0800 24 00 24 in Ihren Kontakten – Pannenhilfe Bern ist nur einen Anruf entfernt.',
      'Im Winter auf der A6 Richtung Thun: Glatteis und Schnee sind häufig – fahren Sie vorausschauend und mit Winterausrüstung.'
    ],
    safetySection: 'Bern hat mit der Aare eine natürliche Barriere, die das Strassennetz prägt. Auf Brücken und in Unterführungen ist bei Pannen besondere Vorsicht geboten. Die steilen Zufahrten zur Altstadt (z.B. Aargauerstalden) erfordern konsequentes Sichern mit der Handbremse. Auf den Autobahnen rund um Bern herrscht oft dichter Verkehr – halten Sie Abstand und sichern Sie die Pannenstelle grossräumig.',
    neighborhoodGuide: 'Unser Pannendienst Bern bedient alle Quartiere: die historische Altstadt, das gehobene Kirchenfeld, die Uni-Gegend Länggasse, das lebhafte Breitenrain-Quartier sowie Bümpliz, Bethlehem und den Wankdorf-Bereich. Auch ausserhalb der Stadtgrenze sind wir in Köniz, Ittigen, Ostermundigen und Zollikofen präsent.',
    faq: [
      {
        question: 'Wie lange dauert es, bis der Abschleppdienst in Bern kommt?',
        answer: 'Unser Abschleppdienst Bern ist durchschnittlich in 15 bis 30 Minuten vor Ort. Bei Einsätzen in der Altstadt kann es aufgrund der Verkehrsführung etwas länger dauern.'
      },
      {
        question: 'Können Sie in der Berner Altstadt abschleppen?',
        answer: 'Ja, wir verfügen über kompakte Abschleppfahrzeuge, die auch in den engen Gassen der Berner Altstadt eingesetzt werden können.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A1 bei Bern an?',
        answer: 'Selbstverständlich. Die A1 gehört zu unserem Kerneinsatzgebiet. Wir sind auf dem gesamten Abschnitt zwischen Grauholz und Wankdorf schnell zur Stelle.'
      },
      {
        question: 'Gibt es einen Nachtzuschlag für den Abschleppdienst in Bern?',
        answer: 'Für Einsätze zwischen 22:00 und 06:00 Uhr fällt ein moderater Nachtzuschlag an, der vorab transparent kommuniziert wird.'
      }
    ]
  },

  basel: {
    name: 'Basel',
    slug: 'basel',
    canton: 'BS',
    cantonFull: 'Basel-Stadt',
    zip: '4000',
    population: '~178\'000',
    landmarks: ['Münster', 'Mittlere Brücke', 'Messe Basel', 'Roche Tower', 'Fondation Beyeler', 'Rheinknie'],
    districts: ['Grossbasel', 'Kleinbasel', 'St. Johann', 'Gundeldingen', 'Bruderholz', 'Bachletten', 'Riehen', 'Birsfelden', 'Iselin', 'Matthäus'],
    arrivalTime: '15–25 Minuten',
    localPhone: '061 000 24 24',
    introText: 'Abschleppdienst24 Basel – Ihr Partner für Pannenhilfe und Abschleppdienst im Dreiländereck. Basel liegt an der Grenze zu Deutschland und Frankreich, und das Strassennetz rund um den Rhein stellt besondere Anforderungen. Ob Panne auf der A2 Richtung Gotthard, Motorschaden auf der A3 nach Zürich oder Reifenpanne in Kleinbasel: Unser 24h Abschleppdienst Basel ist innert 15 bis 25 Minuten bei Ihnen. Wir kennen die Verkehrsknotenpunkte rund um die Osttangente, den Heuwaage-Tunnel, das Rheinknie und die Grenzübergänge. Mit Fahrzeugen in Grossbasel und dem Baselbiet stationiert, decken wir die gesamte Region ab. Auto abschleppen Basel, Starthilfe Basel oder Fahrzeugbergung – wir sind Ihre erste Anlaufstelle.',
    whyUsText: 'Warum Abschleppdienst24 in Basel? Weil wir die einzigartige Verkehrssituation im Dreiländereck kennen. Stau auf der Osttangente, Verkehrschaos während der Basler Fasnacht oder Messeverkehr bei der Baselworld – unsere Fahrer finden immer den schnellsten Weg zu Ihnen. Wir bieten faire Festpreise, sind ohne Mitgliedschaft nutzbar und kooperieren mit renommierten Basler Werkstätten. Ob Tag oder Nacht: Pannendienst Basel ist nur einen Anruf entfernt.',
    areaText: 'Unser Einsatzgebiet in Basel umfasst Grossbasel, Kleinbasel und alle Quartiere: St. Johann, Gundeldingen, Bruderholz, Bachletten, Iselin, St. Alban, Matthäus und Klybeck. Ebenso bedienen wir Riehen, Bettingen und die angrenzenden Gemeinden im Baselbiet wie Allschwil, Binningen, Birsfelden, Muttenz und Pratteln. Auf der A2 und A3 sind wir schnell einsatzbereit.',
    emergencyText: 'Panne in Basel? Zuerst: Warnblinker an. Im Heuwaage-Tunnel oder auf der Osttangente: Pannenbuchten nutzen und Fahrzeug verlassen. Auf den Rheinbrücken (Mittlere Brücke, Johanniterbrücke): Wenn möglich noch über die Brücke fahren. In der Innenstadt: Seitenstrasse oder Parkplatz ansteuern. Dann rufen Sie uns an: 0800 24 00 24. Unser Abschleppdienst Basel kommt schnell und professionell.',
    costText: 'Abschleppdienst Basel: faire Preise ab CHF 149 im Stadtgebiet. Starthilfe Basel ab CHF 99. Für Fahrten ins Baselbiet (Muttenz, Pratteln, Liestal) gelten entfernungsbasierte Festpreise. Grenzüberschreitende Transporte nach Deutschland oder Frankreich auf Anfrage. Alle Kosten vorab transparent.',
    localTips: [
      'Im Heuwaage-Tunnel: Nutzen Sie die Nothaltebuchten und verständigen Sie den Pannendienst über die Notrufsäule oder Ihr Handy.',
      'Während der Basler Fasnacht (Morgestraich): Rechnen Sie mit Strassensperrungen – unser Fahrer kennt alternative Routen.',
      'An den Grenzübergängen (Weil am Rhein, Saint-Louis): Bei Pannen direkt vor der Grenze helfen wir auf Schweizer Seite.',
      'Auf der Osttangente (A2): Hohes Verkehrsaufkommen zu Stosszeiten – halten Sie Sicherheitsabstand.',
      'Speichern Sie 0800 24 00 24 ein – Ihr 24h Abschleppdienst Basel für alle Fälle.'
    ],
    safetySection: 'Basel hat mit dem Rhein, zahlreichen Brücken und dem Grenzverkehr eine besondere Verkehrssituation. Pannen auf Brücken sind besonders heikel – versuchen Sie, die Brücke noch zu überqueren. In den Rheintunnel-Abschnitten sind Notbuchten und Fluchtwege markiert. Die Osttangente ist stark befahren; halten Sie immer ausreichend Abstand. Bei Hochwasser können ufernahe Strassen gesperrt sein.',
    neighborhoodGuide: 'Grossbasel mit der Altstadt, dem Spalentor und dem Bruderholz – oder Kleinbasel mit dem Matthäus-Quartier und Klybeck: Unser Pannendienst ist überall in Basel schnell vor Ort. Besonders häufig sind wir im Gundeldingen-Quartier, entlang der Nauenstrasse und im Geschäftsviertel rund um die Messe im Einsatz.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Basel?',
        answer: 'Wir sind in Basel durchschnittlich in 15 bis 25 Minuten vor Ort. Dank Fahrzeugen in Grossbasel und im Baselbiet decken wir die gesamte Region schnell ab.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A2 bei Basel an?',
        answer: 'Ja, die A2 (Osttangente und Richtung Gotthard) gehört zu unserem Haupteinsatzgebiet in Basel. Wir sind auf diesem Abschnitt besonders schnell vor Ort.'
      },
      {
        question: 'Können Sie mein Auto von Basel nach Deutschland transportieren?',
        answer: 'Grenzüberschreitende Transporte sind auf Anfrage möglich. Kontaktieren Sie uns, und wir erstellen Ihnen ein individuelles Angebot.'
      },
      {
        question: 'Was kostet Abschleppen in Basel bei Nacht?',
        answer: 'Nachteinsätze (22:00–06:00) haben einen moderaten Zuschlag. Der Gesamtpreis wird Ihnen vor dem Einsatz transparent mitgeteilt.'
      }
    ]
  },

  luzern: {
    name: 'Luzern',
    slug: 'luzern',
    canton: 'LU',
    cantonFull: 'Luzern',
    zip: '6000',
    population: '~82\'000',
    landmarks: ['Kapellbrücke', 'Vierwaldstättersee', 'Pilatus', 'Löwendenkmal', 'KKL Luzern', 'Museggmauer'],
    districts: ['Altstadt', 'Neustadt', 'Hirschmatt-Kleinstadt', 'Würzenbach', 'Maihof', 'Littau', 'Reussbühl', 'Tribschen', 'Wesemlin', 'Bramberg'],
    arrivalTime: '15–30 Minuten',
    localPhone: '041 000 24 24',
    introText: 'Abschleppdienst24 Luzern – Ihr 24h Pannendienst in der Leuchtenstadt am Vierwaldstättersee. Luzern ist nicht nur ein Tourismus-Hotspot, sondern auch ein wichtiger Verkehrsknotenpunkt der Zentralschweiz. Die A2 (Gotthardroute), die A4 und die A14 kreuzen sich hier, was regelmässig zu hohem Verkehrsaufkommen führt – besonders am berüchtigten Stau vor dem Gotthard. Unser Abschleppdienst Luzern ist auf diese Herausforderungen vorbereitet. Ob Motorschaden auf der A2 bei Hergiswil, Reifenpanne in der Luzerner Altstadt oder Starthilfe auf dem Parkplatz am Löwendenkmal: Wir sind in 15 bis 30 Minuten bei Ihnen. Pannenhilfe Luzern rund um die Uhr – professionell, schnell und fair.',
    whyUsText: 'Abschleppdienst24 ist Ihr lokaler Partner in Luzern. Unsere Fahrer kennen die besonderen Herausforderungen der Stadt: enge Altstadtgassen, Touristenverkehr, die steilen Strassen Richtung Pilatus und die stauanfällige A2. Wir bieten transparente Festpreise und sind ohne Mitgliedschaft sofort einsatzbereit. Unser Netzwerk umfasst erstklassige Werkstätten in Luzern, Kriens, Emmenbrücke und Horw für die schnelle Reparatur Ihres Fahrzeugs.',
    areaText: 'Wir decken die gesamte Stadt Luzern und Umgebung ab: Altstadt, Neustadt, Tribschen, Littau, Reussbühl, Würzenbach, Maihof und Wesemlin. Auch die Nachbargemeinden Kriens, Horw, Emmenbrücke, Ebikon, Adligenswil, Meggen und Hergiswil gehören zu unserem Einsatzgebiet. Auf der A2, A4 und A14 sind wir ebenfalls schnell vor Ort.',
    emergencyText: 'Autopanne in Luzern? Schalten Sie den Warnblinker ein. Auf der A2 Richtung Gotthard: Pannenstreifen nutzen und hinter die Leitplanke. In der Altstadt: Versuchen Sie, den Verkehrsfluss nicht zu blockieren, und fahren Sie an den Strassenrand. Auf dem Seebrücke-Abschnitt: Fahren Sie wenn möglich bis nach der Brücke. Rufen Sie dann 0800 24 00 24 an – unser Pannendienst Luzern eilt zu Ihnen.',
    costText: 'Auto abschleppen in Luzern: ab CHF 149 im Stadtgebiet. Starthilfe Luzern ab CHF 99. Für Einsätze in der Agglomeration (Kriens, Horw, Emmenbrücke) gelten gestaffelte Festpreise. Bergungseinsätze auf steilen Strassen werden individuell kalkuliert. Alle Preise vorab transparent kommuniziert.',
    localTips: [
      'Auf der A2 vor dem Gotthard: Stau ist häufig – bleiben Sie im Fahrzeug und rufen Sie uns bei Problemen sofort an.',
      'In der Luzerner Altstadt: Enge Gassen und Kopfsteinpflaster – fahren Sie bei Panne an den nächsten freien Platz.',
      'Am See (Nationalquai/Schweizerhofquai): Parkplätze sind rar, aber ideal als Warteort bei Pannen.',
      'Richtung Pilatus (Krienseregg): Steile Strassen erfordern konsequente Sicherung mit Handbremse.',
      'Speichern Sie 0800 24 00 24 – Ihr 24h Pannendienst Luzern ist immer erreichbar.'
    ],
    safetySection: 'Die Verkehrssituation in Luzern ist durch den Gotthardverkehr, Touristenströme und die Topografie geprägt. Auf der A2 herrscht besonders an Feiertagen Staugefahr. Die steilen Zufahrten zu den umliegenden Bergen (Pilatus, Rigi) erfordern ein zuverlässiges Fahrzeug. Sichern Sie bei Pannen Ihr Auto immer mit der Handbremse und dem eingelegten Gang. Auf Brücken über die Reuss ist besondere Vorsicht geboten.',
    neighborhoodGuide: 'Von der historischen Altstadt mit der Kapellbrücke über das moderne Tribschen-Quartier bis zum ruhigen Wesemlin: Unser Abschleppdienst Luzern bedient jedes Quartier. Häufige Einsatzorte sind der Bereich rund um den Bahnhof, die Seepromenade, das Wohnquartier Littau und die Gewerbezone Reussbühl.',
    faq: [
      {
        question: 'Bieten Sie Pannenhilfe auf der Gotthardroute (A2) bei Luzern an?',
        answer: 'Ja, die A2 ist eines unserer Haupteinsatzgebiete. Gerade im Gotthardstau sind wir regelmässig im Einsatz und kennen die Strecke bestens.'
      },
      {
        question: 'Wie schnell kommt der Abschleppdienst in Luzern?',
        answer: 'In der Stadt Luzern sind wir in 15 bis 30 Minuten vor Ort. Auf der Autobahn kann es je nach Verkehrslage etwas variieren.'
      },
      {
        question: 'Können Sie auch Fahrzeuge in der engen Luzerner Altstadt bergen?',
        answer: 'Ja, wir verfügen über kompakte Bergungs- und Abschleppfahrzeuge, die auch in den engen Gassen der Luzerner Altstadt manövrieren können.'
      },
      {
        question: 'Arbeitet der Pannendienst Luzern auch mit lokalen Garagen zusammen?',
        answer: 'Ja, wir kooperieren mit zahlreichen Werkstätten in Luzern, Kriens, Horw und Emmenbrücke und können Ihr Fahrzeug direkt dorthin bringen.'
      }
    ]
  },

  winterthur: {
    name: 'Winterthur',
    slug: 'winterthur',
    canton: 'ZH',
    cantonFull: 'Zürich',
    zip: '8400',
    population: '~115\'000',
    landmarks: ['Altstadt Winterthur', 'Technorama', 'Kunstmuseum', 'Eulachpark', 'Schloss Hegi', 'Sulzer-Areal'],
    districts: ['Altstadt', 'Mattenbach', 'Oberwinterthur', 'Seen', 'Töss', 'Veltheim', 'Wülflingen', 'Stadtmitte'],
    arrivalTime: '15–25 Minuten',
    localPhone: '052 000 24 24',
    introText: 'Abschleppdienst24 Winterthur – Ihr zuverlässiger Pannendienst in der sechstgrössten Stadt der Schweiz. Winterthur liegt strategisch an der A1 zwischen Zürich und St. Gallen sowie an der A4 Richtung Schaffhausen. Das macht die Stadt zu einem wichtigen Verkehrsknotenpunkt mit entsprechend hohem Aufkommen. Ob Panne auf der A1 bei Oberwinterthur, Motorschaden in der Winterthurer Altstadt, leere Batterie im Einkaufszentrum Rosenberg oder Reifenpanne auf der Tösstalstrasse: Unser Abschleppdienst Winterthur ist rund um die Uhr für Sie da. Mit einer durchschnittlichen Anfahrtszeit von 15 bis 25 Minuten sind wir schnell vor Ort – in allen Winterthurer Quartieren von Töss bis Seen und von Veltheim bis Oberwinterthur.',
    whyUsText: 'Warum Abschleppdienst24 in Winterthur? Unsere Fahrer kennen die Stadt und ihre Verkehrsströme bestens. Ob Feierabendstau auf der Schaffhauserstrasse, Verkehr rund um den Bahnhof oder die Wohnquartiere in Seen und Töss – wir finden den schnellsten Weg. Faire Festpreise, keine Mitgliedschaftspflicht und Kooperation mit den besten Winterthurer Garagen machen uns zur ersten Wahl für Pannenhilfe Winterthur.',
    areaText: 'Unser Abschleppdienst deckt ganz Winterthur ab: Altstadt, Mattenbach, Oberwinterthur, Seen, Töss, Veltheim und Wülflingen. Auch die umliegenden Gemeinden Seuzach, Elsau, Turbenthal, Pfungen und Neftenbach gehören zu unserem Einsatzgebiet. Entlang der A1 und A4 sowie auf den Kantonsstrassen im Tösstal sind wir ebenfalls zuverlässig im Einsatz.',
    emergencyText: 'Panne in Winterthur? Bewahren Sie Ruhe und schalten Sie den Warnblinker ein. Auf der A1: Pannenstreifen nutzen und hinter die Leitplanke. In der Altstadt: Fahren Sie an den Strassenrand und sichern Sie die Stelle. Im Tösstal: Steile Strassenabschnitte erfordern konsequentes Sichern mit der Handbremse. Rufen Sie 0800 24 00 24 an – Ihr Pannendienst Winterthur kommt innert Minuten.',
    costText: 'Auto abschleppen in Winterthur: ab CHF 149 im Stadtgebiet. Starthilfe Winterthur ab CHF 99. Für Einsätze in den Aussenquartieren und der Agglomeration gelten faire, entfernungsbasierte Festpreise. Keine versteckten Kosten, keine Mitgliedschaft nötig.',
    localTips: [
      'Auf der A1 bei Winterthur-Ohringen: Hohes Verkehrsaufkommen – halten Sie Abstand und nutzen Sie die Pannenbucht.',
      'In der Altstadt: Viele Einbahnstrassen – bei Panne an den nächsten freien Platz fahren.',
      'Im Tösstal (Richtung Turbenthal): Enge Strassen und steile Abschnitte – Handbremse und Gang einlegen.',
      'Beim Technorama oder Einkaufszentrum Rosenberg: Parkhäuser bieten sichere Wartepositionen bei Pannen.',
      'Nummer 0800 24 00 24 speichern – 24h Pannenhilfe Winterthur.'
    ],
    safetySection: 'Winterthur hat als Verkehrsknotenpunkt an A1 und A4 ein hohes Aufkommen. Besonders an den Autobahnauf- und -abfahrten Winterthur-Ohringen und Winterthur-Töss ist Vorsicht geboten. Im Tösstal können enge Kurven und steile Abschnitte bei Pannen zur Gefahr werden. Sichern Sie Ihr Fahrzeug immer umfassend und tragen Sie eine Warnweste.',
    neighborhoodGuide: 'Von der belebten Altstadt rund um den Marktplatz über das aufstrebende Sulzer-Areal bis zu den Wohnquartieren Seen und Mattenbach: Unser Pannendienst Winterthur bedient jeden Stadtteil. Besonders häufig im Einsatz sind wir in Oberwinterthur, entlang der Zürcherstrasse und im Industriegebiet Grüze.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Winterthur?',
        answer: 'Durchschnittlich sind wir in 15 bis 25 Minuten bei Ihnen in Winterthur. In den Aussenquartieren kann es je nach Verkehrslage leicht variieren.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A1 bei Winterthur an?',
        answer: 'Ja, die A1 zwischen Zürich und St. Gallen gehört zu unserem Kerneinsatzgebiet. Wir sind auf diesem Abschnitt besonders schnell und erfahren.'
      },
      {
        question: 'Kann ich mein Auto in Winterthur zur Wunschwerkstatt bringen lassen?',
        answer: 'Selbstverständlich. Sie bestimmen das Ziel – ob Ihre Stammwerkstatt in Winterthur oder eine andere Adresse in der Region.'
      },
      {
        question: 'Was kostet Starthilfe in Winterthur?',
        answer: 'Starthilfe in Winterthur beginnt ab CHF 99. Der Preis wird Ihnen vor dem Einsatz transparent mitgeteilt.'
      }
    ]
  },

  'st-gallen': {
    name: 'St. Gallen',
    slug: 'st-gallen',
    canton: 'SG',
    cantonFull: 'St. Gallen',
    zip: '9000',
    population: '~80\'000',
    landmarks: ['Stiftsbezirk (UNESCO)', 'Stiftsbibliothek', 'Drei Weieren', 'Olma-Messegelände', 'Textilmuseum', 'Naturmuseum'],
    districts: ['Altstadt', 'Lachen', 'St. Georgen', 'Riethüsli', 'Rotmonten', 'Bruggen', 'Winkeln', 'Neudorf', 'Tablat', 'Heiligkreuz'],
    arrivalTime: '15–30 Minuten',
    localPhone: '071 000 24 24',
    introText: 'Abschleppdienst24 St. Gallen – Ihr 24h Abschleppdienst in der Ostschweizer Metropole. St. Gallen liegt auf rund 700 Metern über Meer und ist damit eine der höchstgelegenen Städte der Schweiz. Die A1 verbindet die Stadt mit Zürich und dem Bodensee, die Stadtautobahn führt durch die Kreuzbleiche. Im Winter sorgen Schnee und Eis auf den hügeligen Strassen regelmässig für Pannen und Unfälle. Unser Pannendienst St. Gallen kennt die lokalen Gegebenheiten: steile Quartierstrassen in St. Georgen und Rotmonten, dichter Verkehr an der Olma-Messe und die anspruchsvollen Strassenabschnitte Richtung Appenzell. Von der Starthilfe über den Reifenwechsel bis zur Fahrzeugbergung – Abschleppdienst24 ist in durchschnittlich 15 bis 30 Minuten bei Ihnen in St. Gallen.',
    whyUsText: 'Warum Abschleppdienst24 in St. Gallen? Wir verstehen die besonderen Herausforderungen der hügeligen Ostschweizer Stadt. Unsere Fahrer navigieren sicher durch die steilen Strassen im Winter, kennen die Abkürzungen abseits der Stadtautobahn und wissen, wo in St. Gallen die nächste Werkstatt ist. Faire Festpreise, keine Mitgliedschaft erforderlich und 24/7-Verfügbarkeit – das macht uns zur besten Wahl für Pannenhilfe St. Gallen.',
    areaText: 'Unser Abschleppdienst St. Gallen deckt die gesamte Stadt ab: Altstadt, Lachen, St. Georgen, Riethüsli, Rotmonten, Bruggen, Winkeln, Neudorf und Tablat. Auch die umliegenden Gemeinden Gossau, Herisau, Wittenbach, Rorschach, Goldach und Arbon gehören zu unserem Einsatzgebiet. Auf der A1 Richtung Zürich und Bodensee sind wir zuverlässig unterwegs.',
    emergencyText: 'Autopanne in St. Gallen? Warnblinker an und Fahrzeug sichern. Auf den steilen Strassen in St. Georgen oder Rotmonten: Handbremse anziehen und Gang einlegen. Auf der Stadtautobahn: Pannenstreifen nutzen. Bei Winterpannen: Motor laufen lassen für die Heizung, falls sicher möglich. Dann rufen Sie 0800 24 00 24 an – der Pannendienst St. Gallen kommt schnell.',
    costText: 'Abschleppdienst St. Gallen: Abschleppen im Stadtgebiet ab CHF 149. Starthilfe St. Gallen ab CHF 99. Bergungen auf steilen Strassen oder bei winterlichen Verhältnissen können einen Aufschlag haben, der vorab transparent kommuniziert wird. Faire Festpreise ohne versteckte Kosten.',
    localTips: [
      'Im Winter in St. Gallen: Winterreifen sind ein Muss. Auf den Hügeln kann es selbst in der Stadt sehr glatt werden.',
      'Auf der Stadtautobahn (Kreuzbleiche): Enge Fahrspuren – Pannenstreifen sofort nutzen.',
      'Während der Olma-Messe: Rechnen Sie mit Mehrverkehr und Strassensperrungen im Messegebiet.',
      'Richtung Appenzell (Stein/Teufen): Bergstrassen mit engen Kurven – bei Panne in einer Ausweichstelle anhalten.',
      'Speichern Sie 0800 24 00 24 – Pannenhilfe St. Gallen rund um die Uhr.'
    ],
    safetySection: 'St. Gallen ist durch seine Höhenlage und Topografie besonders im Winter anspruchsvoll. Glatteis und Schnee sind von November bis März häufig. Die steilen Zufahrtsstrassen zu den Wohnquartieren können zur Rutschpartie werden. Sichern Sie Ihr Fahrzeug bei Pannen immer mit Handbremse und eingelegtem Gang. Auf der Stadtautobahn ist bei Stau besondere Vorsicht geboten.',
    neighborhoodGuide: 'Von der historischen Altstadt mit dem UNESCO-Stiftsbezirk über das studentische Rosenberg-Quartier bis zum Gewerbegebiet Winkeln: Unser Pannendienst St. Gallen kennt jedes Quartier. Häufige Einsatzorte sind das Lachen-Quartier, die Gegend rund um den Bahnhof und die Wohngebiete in Bruggen und Tablat.',
    faq: [
      {
        question: 'Bieten Sie Pannenhilfe auch bei Schnee und Eis in St. Gallen an?',
        answer: 'Ja, gerade im Winter sind wir besonders häufig im Einsatz. Unsere Fahrzeuge sind winterfest ausgerüstet und unsere Fahrer erfahren im Umgang mit winterlichen Verhältnissen.'
      },
      {
        question: 'Wie schnell ist der Abschleppdienst in St. Gallen?',
        answer: 'Wir sind in St. Gallen durchschnittlich in 15 bis 30 Minuten bei Ihnen. Im Winter kann es bei starkem Schneefall etwas länger dauern.'
      },
      {
        question: 'Deckt der Pannendienst auch das Appenzellerland ab?',
        answer: 'Unser Kerngebiet ist die Stadt St. Gallen und die nahe Agglomeration. Einsätze in Teufen, Herisau und Appenzell sind auf Anfrage möglich.'
      },
      {
        question: 'Was kostet ein Abschleppvorgang in St. Gallen?',
        answer: 'Abschleppen im Stadtgebiet ab CHF 149. Bei winterbedingten Bergungen kann ein Zuschlag anfallen, der vorab kommuniziert wird.'
      }
    ]
  },

  aargau: {
    name: 'Aargau',
    slug: 'aargau',
    canton: 'AG',
    cantonFull: 'Aargau',
    zip: '5000',
    population: '~700\'000 (Kanton)',
    landmarks: ['Schloss Lenzburg', 'Schloss Habsburg', 'Thermalbad Zurzach', 'Kloster Muri', 'Aarauer Altstadt', 'Wasserschloss (Zusammenfluss Aare/Reuss/Limmat)'],
    districts: ['Aarau', 'Baden', 'Brugg', 'Lenzburg', 'Wohlen', 'Oftringen', 'Zofingen', 'Rheinfelden', 'Wettingen', 'Windisch'],
    arrivalTime: '15–35 Minuten',
    localPhone: '062 000 24 24',
    introText: 'Abschleppdienst24 Aargau – Ihr kantonaler Pannendienst für den gesamten Kanton Aargau. Der Aargau ist ein zentraler Verkehrskanton der Schweiz: Die A1 (Zürich–Bern), A2 (Basel–Gotthard), A3 (Zürich–Basel) und die A5 durchqueren den Kanton und machen ihn zu einem Verkehrsdrehkreuz. Dementsprechend hoch ist die Pannen- und Unfallhäufigkeit. Ob Ihr Auto auf der A1 bei Lenzburg liegen bleibt, Sie auf der A3 bei Frick eine Reifenpanne haben oder in Wohlen Starthilfe benötigen – unser Abschleppdienst Aargau ist rund um die Uhr im ganzen Kanton im Einsatz. Mit Fahrzeugen in Aarau, Baden und Oftringen stationiert, garantieren wir kurze Anfahrtswege. Pannenhilfe Aargau – schnell, fair und professionell.',
    whyUsText: 'Warum Abschleppdienst24 im Aargau? Weil wir die Verkehrsströme des Kantons kennen wie kein anderer. Der Aargau ist ein Durchfahrtskanton – das bedeutet viel Transitverkehr und entsprechend viele Pannen. Unsere Fahrer sind strategisch im Kanton verteilt und erreichen jeden Punkt schnell. Faire Festpreise, keine Mitgliedschaft und ein dichtes Netzwerk an Partnerwerkstätten in Aarau, Baden, Brugg, Lenzburg und Zofingen.',
    areaText: 'Unser Einsatzgebiet umfasst den gesamten Kanton Aargau: von Aarau und Lenzburg im Zentrum über Baden und Wettingen im Osten bis Zofingen und Oftringen im Westen. Auch Brugg, Windisch, Wohlen, Rheinfelden, Muri und Zurzach gehören dazu. Auf allen Aargauer Autobahnabschnitten (A1, A2, A3, A5) sind wir schnell einsatzbereit.',
    emergencyText: 'Panne im Kanton Aargau? Sichern Sie Ihr Fahrzeug: Warnblinker, Pannendreieck, Warnweste. Auf der Autobahn: Pannenstreifen nutzen, Fahrzeug verlassen und hinter die Leitplanke. Auf Kantonsstrassen: An den rechten Fahrbahnrand fahren und Stelle absichern. Dann rufen Sie 0800 24 00 24 – unser Pannendienst Aargau ist in 15 bis 35 Minuten bei Ihnen.',
    costText: 'Abschleppdienst Aargau: faire Festpreise ab CHF 149. Starthilfe ab CHF 99. Die genauen Kosten hängen von der Einsatzstelle im Kanton und der Transportdistanz ab. Bei längeren Transporten innerhalb des Kantons staffeln sich die Preise fair. Alle Kosten werden vorab transparent mitgeteilt.',
    localTips: [
      'Auf der A1 bei Baregg: Der Barreggtunnel ist ein häufiger Staupunkt – Vorsicht bei zähflüssigem Verkehr.',
      'Im Raum Baden/Wettingen: Verkehrsreiche Kreuzungen – bei Panne sofort die Kreuzung räumen.',
      'Auf der A3 (Bözbergtunnel): Nutzen Sie die Nothaltebuchten im Tunnel.',
      'Im Wynental und Seetal: Ländliche Strassen mit wenig Platz – Pannendreieck frühzeitig aufstellen.',
      'Nummer 0800 24 00 24 speichern – Pannenhilfe Aargau für den ganzen Kanton.'
    ],
    safetySection: 'Der Kanton Aargau ist stark von Durchgangsverkehr geprägt. Besonders die Autobahnabschnitte A1 (Baregg) und A3 (Bözberg) sind unfallträchtig. In den ländlichen Gebieten (Freiamt, Wynental, Seetal) können enge Strassen und unübersichtliche Kurven bei Pannen zur Gefahr werden. Sichern Sie die Pannenstelle immer grosszügig ab und tragen Sie eine Warnweste.',
    neighborhoodGuide: 'Von der Kantonshauptstadt Aarau über die Bäderstadt Baden und das historische Brugg bis zum Industriestandort Lenzburg: Unser Abschleppdienst Aargau kennt jede Ecke. Besonders aktiv sind wir entlang der Hauptachsen A1 und A3 sowie in den Ballungsräumen rund um Aarau, Baden-Wettingen und Zofingen-Oftringen.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst im Kanton Aargau?',
        answer: 'Je nach Standort im Kanton sind wir in 15 bis 35 Minuten bei Ihnen. In den Zentren Aarau und Baden meist deutlich schneller.'
      },
      {
        question: 'Deckt der Pannendienst den gesamten Kanton Aargau ab?',
        answer: 'Ja, unser Abschleppdienst ist im gesamten Kanton Aargau aktiv – von Rheinfelden im Norden bis Muri im Süden, von Zurzach im Westen bis Wettingen im Osten.'
      },
      {
        question: 'Was kostet Abschleppen auf der A1 im Aargau?',
        answer: 'Abschleppen ab CHF 149, abhängig von der Transportdistanz. Auf der Autobahn gelten dieselben fairen Festpreise wie im übrigen Einsatzgebiet.'
      },
      {
        question: 'Arbeiten Sie mit Werkstätten im Aargau zusammen?',
        answer: 'Ja, wir kooperieren mit zahlreichen Garagen in Aarau, Baden, Brugg, Lenzburg, Zofingen und weiteren Aargauer Gemeinden.'
      }
    ]
  },

  solothurn: {
    name: 'Solothurn',
    slug: 'solothurn',
    canton: 'SO',
    cantonFull: 'Solothurn',
    zip: '4500',
    population: '~17\'000',
    landmarks: ['St. Ursen-Kathedrale', 'Baseltor', 'Verenaschlucht', 'Weissenstein', 'Krummturm', 'Aare-Promenade'],
    districts: ['Altstadt', 'Weststadt', 'Vorstadt', 'Zuchwil', 'Bellach', 'Langendorf', 'Biberist', 'Derendingen'],
    arrivalTime: '15–30 Minuten',
    localPhone: '032 000 24 24',
    introText: 'Abschleppdienst24 Solothurn – Ihr zuverlässiger Pannendienst in der schönsten Barockstadt der Schweiz. Solothurn liegt strategisch zwischen Bern und Basel an der A5 und der A1. Trotz ihrer überschaubaren Grösse ist die Stadt ein wichtiger Verkehrsknotenpunkt in der Nordwestschweiz. Ob Panne auf der A5 bei Zuchwil, Motorschaden auf der Hauptstrasse Richtung Weissenstein oder Starthilfe in der Solothurner Altstadt: Unser Abschleppdienst Solothurn ist rund um die Uhr für Sie im Einsatz. Die engen Altstadtgassen, die Aare-Brücken und die steilen Zufahrten zum Weissenstein stellen besondere Herausforderungen dar – wir meistern sie professionell. Pannenhilfe Solothurn: schnell, kompetent und zu fairen Preisen.',
    whyUsText: 'Warum Abschleppdienst24 in Solothurn? Wir kennen die charmante Barockstadt und ihre Eigenheiten. Die enge Altstadt, die Brücken über die Aare und die Zufahrtsstrassen Richtung Jura – unsere Fahrer finden immer den besten Weg. Transparente Festpreise, keine Mitgliedschaft nötig und Zusammenarbeit mit bewährten Solothurner Garagen machen uns zum idealen Partner für Pannenhilfe in Solothurn.',
    areaText: 'Unser Einsatzgebiet umfasst die Stadt Solothurn und die gesamte Agglomeration: Zuchwil, Bellach, Langendorf, Biberist, Derendingen und Luterbach. Auch Grenchen, Bettlach und der Raum Wasseramt gehören dazu. Auf der A5, A1 und den Kantonsstrassen Richtung Weissenstein und Balsthal sind wir schnell vor Ort.',
    emergencyText: 'Panne in Solothurn? Warnblinker einschalten. In der Altstadt: An den Strassenrand oder auf einen Parkplatz fahren, um die engen Gassen nicht zu blockieren. Auf der A5: Pannenstreifen nutzen, hinter die Leitplanke. Auf der Strecke zum Weissenstein: Handbremse konsequent anziehen. Rufen Sie dann 0800 24 00 24 – der Pannendienst Solothurn ist bald bei Ihnen.',
    costText: 'Abschleppdienst Solothurn: faire Preise ab CHF 149 im Stadtgebiet und der nahen Agglomeration. Starthilfe Solothurn ab CHF 99. Für Bergungen auf steilen Strassen (z.B. Weissenstein) können individuelle Preise gelten. Alles wird vorab transparent kommuniziert.',
    localTips: [
      'In der Solothurner Altstadt: Enge Gassen und Einbahnstrassen – bei Panne einen Parkplatz oder die Aare-Promenade ansteuern.',
      'Auf der A5 bei Zuchwil: Hohes Verkehrsaufkommen zur Stosszeit – Abstand halten.',
      'Richtung Weissenstein: Bergstrasse mit Serpentinen – bei Panne in einer Ausweichstelle anhalten.',
      'Bei Pannen auf den Aare-Brücken: Wenn möglich die Brücke noch überqueren.',
      'Speichern Sie 0800 24 00 24 – Ihr 24h Abschleppdienst Solothurn.'
    ],
    safetySection: 'Solothurn hat mit der Aare, den historischen Brücken und den Jurazufahrten eine besondere Verkehrslage. Die Altstadt ist für grössere Fahrzeuge eng, und die Bergstrassen Richtung Weissenstein können bei Nässe und im Winter glatt sein. Auf der A5 herrscht zu Stosszeiten dichter Verkehr. Sichern Sie Ihr Fahrzeug immer vollständig und tragen Sie bei Pannen eine Warnweste.',
    neighborhoodGuide: 'Von der barocken Altstadt über die Weststadt bis zu den Vororten Zuchwil und Biberist: Unser Pannendienst Solothurn bedient die gesamte Region. Häufige Einsatzorte sind das Stadtzentrum, die Achse Zuchwil–Derendingen und die Hauptstrasse Richtung Grenchen.',
    faq: [
      {
        question: 'Wie schnell kommt der Abschleppdienst in Solothurn?',
        answer: 'In Solothurn und der nahen Agglomeration sind wir in 15 bis 30 Minuten bei Ihnen.'
      },
      {
        question: 'Können Sie in der engen Solothurner Altstadt abschleppen?',
        answer: 'Ja, wir haben kompakte Fahrzeuge, die auch in den engen Gassen der historischen Altstadt manövrieren können.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A5 bei Solothurn an?',
        answer: 'Ja, die A5 gehört zu unserem Haupteinsatzgebiet. Wir sind auf dem gesamten Abschnitt bei Solothurn schnell einsatzbereit.'
      },
      {
        question: 'Was kostet Starthilfe in Solothurn?',
        answer: 'Starthilfe in Solothurn beginnt ab CHF 99. Der genaue Preis wird Ihnen vorab transparent mitgeteilt.'
      }
    ]
  },

  thun: {
    name: 'Thun',
    slug: 'thun',
    canton: 'BE',
    cantonFull: 'Bern',
    zip: '3600',
    population: '~44\'000',
    landmarks: ['Schloss Thun', 'Thunersee', 'Altstadt', 'Panorama-Rundweg', 'Stockhorn', 'Scherzligen-Kirche'],
    districts: ['Altstadt', 'Bälliz', 'Lerchenfeld', 'Allmendingen', 'Dürrenast', 'Gwatt', 'Goldiwil', 'Hünibach', 'Steffisburg'],
    arrivalTime: '15–30 Minuten',
    localPhone: '033 000 24 24',
    introText: 'Abschleppdienst24 Thun – Ihr 24h Pannendienst am Tor zum Berner Oberland. Thun liegt am Ausfluss der Aare aus dem Thunersee und ist ein wichtiger Verkehrsknotenpunkt zwischen dem Mittelland und den Alpen. Die A6 (Bern–Spiez–Interlaken) führt direkt an der Stadt vorbei, und der Verkehr Richtung Oberland sorgt besonders an Wochenenden und Ferienzeiten für ein hohes Aufkommen. Ob Panne auf der A6 bei Thun-Süd, Motorschaden auf der Hauptstrasse Richtung Stockhorn, Reifenpanne in der Thuner Altstadt oder Starthilfe am Thunersee-Ufer: Unser Abschleppdienst Thun ist schnell und zuverlässig zur Stelle. Mit einer Anfahrtszeit von 15 bis 30 Minuten bieten wir professionelle Pannenhilfe in Thun und der gesamten Region.',
    whyUsText: 'Warum Abschleppdienst24 in Thun? Wir kennen die Besonderheiten der Region: die Autobahnauffahrten der A6, den Ferienverkehr Richtung Interlaken, die steilen Strassen in Goldiwil und die engen Gassen der Thuner Altstadt. Unsere Fahrer sind lokal erfahren und mit den Werkstätten in Thun, Steffisburg und Spiez bestens vernetzt. Faire Festpreise und 24/7-Verfügbarkeit ohne Mitgliedschaft.',
    areaText: 'Unser Abschleppdienst deckt die gesamte Stadt Thun und Umgebung ab: Altstadt, Bälliz, Lerchenfeld, Gwatt, Goldiwil und Dürrenast. Auch die Nachbargemeinden Steffisburg, Heimberg, Uetendorf, Hilterfingen, Oberhofen und Spiez gehören zu unserem Einsatzgebiet. Auf der A6 und den Kantonsstrassen am Thunersee sind wir zuverlässig im Einsatz.',
    emergencyText: 'Autopanne in Thun? Schalten Sie den Warnblinker ein. Auf der A6: Pannenstreifen nutzen und hinter die Leitplanke treten. In der Altstadt: An den Strassenrand fahren. Am Seeufer: Parkplatz ansteuern. Auf den Bergstrassen Richtung Goldiwil oder Stockhorn: Handbremse fest anziehen. Rufen Sie 0800 24 00 24 – Pannendienst Thun kommt sofort.',
    costText: 'Auto abschleppen in Thun: ab CHF 149 im Stadtgebiet. Starthilfe Thun ab CHF 99. Für Einsätze in der Region (Steffisburg, Spiez, Seeufer) gelten entfernungsbasierte Festpreise. Bergungen auf steilen Strassen werden individuell kalkuliert. Transparente Preisgestaltung garantiert.',
    localTips: [
      'Auf der A6 Richtung Interlaken: Ferienverkehr an Wochenenden und Feiertagen – Staugefahr, Abstand halten.',
      'In der Thuner Altstadt (Bälliz): Fussgängerzone beachten – bei Panne auf den nächsten Parkplatz ausweichen.',
      'Am Thunersee-Ufer: Bei Pannne einen der Parkplätze entlang der Seestrasse nutzen.',
      'Richtung Goldiwil/Stockhorn: Steile Bergstrassen – Fahrzeug immer konsequent sichern.',
      'Speichern Sie 0800 24 00 24 – Pannenhilfe Thun rund um die Uhr.'
    ],
    safetySection: 'Die Region Thun verbindet Mittelland und Alpen, was besondere Verkehrssituationen schafft. Die A6 ist zu Ferienzeiten stark belastet. Die Bergstrassen rund um den Thunersee können steil und kurvenreich sein. Im Winter sind Schneeketten auf den Zufahrten zum Stockhorn manchmal Pflicht. Sichern Sie Ihr Fahrzeug bei Pannen immer vollständig und beachten Sie die Topografie.',
    neighborhoodGuide: 'Von der lebhaften Thuner Altstadt mit dem Schloss über das Wohnquartier Lerchenfeld bis zum Seeufer bei Gwatt und Hünibach: Unser Pannendienst Thun ist überall schnell zur Stelle. Häufige Einsatzorte sind die A6-Auf- und -Abfahrten, das Stadtzentrum und die Seestrasse.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Thun?',
        answer: 'In Thun und der nahen Umgebung sind wir in 15 bis 30 Minuten bei Ihnen. Auf der A6 oft noch schneller.'
      },
      {
        question: 'Bieten Sie Pannenhilfe am Thunersee an?',
        answer: 'Ja, die Seestrasse und die Gemeinden am Thunersee (Oberhofen, Hilterfingen, Spiez) gehören zu unserem Einsatzgebiet.'
      },
      {
        question: 'Können Sie Fahrzeuge auf Bergstrassen bei Thun bergen?',
        answer: 'Ja, wir verfügen über entsprechend ausgerüstete Fahrzeuge für Bergungen auf steilen und kurvigen Strassen in der Region Thun.'
      },
      {
        question: 'Was kostet der Abschleppdienst auf der A6 bei Thun?',
        answer: 'Abschleppen ab CHF 149. Der genaue Preis hängt von der Transportdistanz ab und wird vorab transparent mitgeteilt.'
      }
    ]
  },

  schaffhausen: {
    name: 'Schaffhausen',
    slug: 'schaffhausen',
    canton: 'SH',
    cantonFull: 'Schaffhausen',
    zip: '8200',
    population: '~37\'000',
    landmarks: ['Rheinfall', 'Munot', 'Altstadt Schaffhausen', 'Kloster Allerheiligen', 'IWC-Museum', 'Fronwagplatz'],
    districts: ['Altstadt', 'Breite', 'Niklausen', 'Buchthalen', 'Herblingen', 'Hochstrasse', 'Geissberg', 'Emmersberg'],
    arrivalTime: '15–30 Minuten',
    localPhone: '052 000 24 25',
    introText: 'Abschleppdienst24 Schaffhausen – Ihr 24h Pannendienst im nördlichsten Kanton der Schweiz. Schaffhausen liegt direkt an der Grenze zu Deutschland und ist über die A4 mit Winterthur und Zürich verbunden. Die Stadt ist bekannt für den Rheinfall, Europas grössten Wasserfall, und zieht entsprechend viel Touristenverkehr an. Ob Panne auf der A4 bei Herblingen, Motorschaden auf der Hochrhein-Strasse Richtung Stein am Rhein oder leere Batterie beim Rheinfall-Parkplatz: Unser Abschleppdienst Schaffhausen ist in 15 bis 30 Minuten bei Ihnen. Wir kennen die Verkehrswege im Klettgau, am Rhein entlang und in der historischen Altstadt. Pannenhilfe Schaffhausen – schnell, kompetent und fair.',
    whyUsText: 'Warum Abschleppdienst24 in Schaffhausen? Wir kennen die besonderen Gegebenheiten der Grenzregion. Ob Stau am Grenzübergang Thayngen, Touristenverkehr beim Rheinfall oder die engen Gassen der historischen Altstadt – unsere Fahrer wissen, wie sie schnell zu Ihnen gelangen. Transparente Festpreise, keine Mitgliedschaft nötig und starke lokale Werkstatt-Partnerschaften machen uns zur ersten Wahl für Pannendienst Schaffhausen.',
    areaText: 'Unser Einsatzgebiet umfasst die Stadt Schaffhausen und den gesamten Kanton: Neuhausen am Rheinfall, Beringen, Thayngen, Hallau, Stein am Rhein, Herblingen und Buchthalen. Auch die Verkehrsachsen A4 Richtung Winterthur und die Kantonsstrassen im Klettgau gehören zu unserem Gebiet. Grenznahe Einsätze sind unser Alltag.',
    emergencyText: 'Panne in Schaffhausen? Sichern Sie Ihr Fahrzeug: Warnblinker, Pannendreieck, Warnweste. Auf der A4: Pannenstreifen nutzen und hinter die Leitplanke. Am Rheinfall: Den Parkplatz nutzen als sicheren Warteort. In der Altstadt: Fahrzeug an den Strassenrand, Stelle absichern. Rufen Sie 0800 24 00 24 – Pannendienst Schaffhausen kommt sofort.',
    costText: 'Abschleppdienst Schaffhausen: Abschleppen ab CHF 149 im Stadtgebiet. Starthilfe ab CHF 99. Für Einsätze im Klettgau, bei Stein am Rhein oder Thayngen gelten faire, entfernungsbasierte Preise. Alle Kosten werden vorab transparent kommuniziert – keine Überraschungen.',
    localTips: [
      'Beim Rheinfall (Neuhausen): Touristenverkehr und volle Parkplätze – bei Panne auf dem Parkplatz warten.',
      'Am Grenzübergang Thayngen: Stau ist häufig – bei Problemen an den Strassenrand fahren.',
      'In der Altstadt: Kopfsteinpflaster und enge Gassen – bei Panne breitere Stelle ansteuern.',
      'Auf der A4 Richtung Winterthur: Hohes Aufkommen zu Stosszeiten – Sicherheitsabstand halten.',
      'Nummer 0800 24 00 24 speichern – 24h Pannenhilfe Schaffhausen.'
    ],
    safetySection: 'Schaffhausen liegt an der Grenze zu Deutschland, was zu speziellem Verkehrsaufkommen führt. Am Grenzübergang Thayngen bilden sich regelmässig Staus. Die Strassen im Klettgau und Richtung Stein am Rhein sind teilweise eng und kurvenreich. Die Altstadt hat Kopfsteinpflaster und Steigungen. Im Winter kann es durch die exponierte Lage nördlich des Rheins besonders kalt und glatt werden.',
    neighborhoodGuide: 'Von der Munot-Festung über die Breite und Buchthalen bis Herblingen: Unser Pannendienst Schaffhausen deckt die gesamte Stadt ab. Besonders häufig sind wir im Bereich Neuhausen (Rheinfall), entlang der A4 und in der Altstadt im Einsatz. Auch die Gemeinden Beringen, Thayngen und Hallau bedienen wir zuverlässig.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Schaffhausen?',
        answer: 'In Schaffhausen und Umgebung sind wir in 15 bis 30 Minuten bei Ihnen. Bei Einsätzen am Rheinfall oder in der Altstadt oft sogar schneller.'
      },
      {
        question: 'Bieten Sie Pannenhilfe beim Rheinfall an?',
        answer: 'Ja, der Bereich Neuhausen am Rheinfall gehört zu unserem Kerneinsatzgebiet. Wir sind mit den Parkplätzen und Zufahrten bestens vertraut.'
      },
      {
        question: 'Können Sie mein Auto von Schaffhausen nach Winterthur oder Zürich abschleppen?',
        answer: 'Selbstverständlich. Wir transportieren Ihr Fahrzeug über die A4 zur Wunschadresse in Winterthur, Zürich oder anderswo.'
      },
      {
        question: 'Gibt es Pannenhilfe auch in Stein am Rhein?',
        answer: 'Ja, Stein am Rhein und die Gemeinden entlang des Hochrheins gehören zu unserem Einsatzgebiet im Kanton Schaffhausen.'
      }
    ]
  },

  aarau: {
    name: 'Aarau',
    slug: 'aarau',
    canton: 'AG',
    cantonFull: 'Aargau',
    zip: '5000',
    population: '~22\'000',
    landmarks: ['Altstadt Aarau', 'Naturama', 'Kunsthaus Aarau', 'Aare-Uferweg', 'Stadtkirche', 'Regierungsgebäude'],
    districts: ['Altstadt', 'Scheibenschachen', 'Rohr', 'Telli', 'Zelgli', 'Goldern', 'Gönhard', 'Aarau Süd'],
    arrivalTime: '15–25 Minuten',
    localPhone: '062 000 24 25',
    introText: 'Abschleppdienst24 Aarau – Ihr lokaler Pannendienst in der Hauptstadt des Kantons Aargau. Aarau liegt zentral an der A1 zwischen Zürich und Bern und ist ein bedeutender Verkehrsknotenpunkt im Schweizer Mittelland. Die Autobahnausfahrten Aarau-Ost und Aarau-West sowie die Kantonsstrassen Richtung Olten, Lenzburg und das Wynental sorgen für ein stetiges Verkehrsaufkommen. Ob Ihr Fahrzeug auf der A1 liegen bleibt, Sie in der historischen Aarauer Altstadt Starthilfe benötigen oder auf dem Weg ins Wynental eine Reifenpanne haben – unser Abschleppdienst Aarau ist innert 15 bis 25 Minuten bei Ihnen. Pannenhilfe Aarau: professionell, rund um die Uhr und zu transparenten Preisen. Auto abschleppen Aarau war noch nie so einfach.',
    whyUsText: 'Warum Abschleppdienst24 in Aarau? Weil wir als Kantonshauptstadt-Experten die Verkehrssituation bestens kennen. Ob Stau bei der Autobahnausfahrt Aarau-Ost, Feierabendverkehr auf der Bahnhofstrasse oder Pannen auf den Zufahrtsstrassen zum Wynental – unsere Fahrer finden den schnellsten Weg. Faire Festpreise, keine Mitgliedschaft und enge Zusammenarbeit mit Aarauer Werkstätten garantieren einen reibungslosen Service.',
    areaText: 'Unser Einsatzgebiet umfasst die Stadt Aarau mit allen Quartieren: Altstadt, Scheibenschachen, Rohr, Telli, Zelgli und Gönhard. Dazu die Nachbargemeinden Buchs, Suhr, Oberentfelden, Unterentfelden, Küttigen und Erlinsbach. Auf der A1 und den Kantonsstrassen Richtung Olten, Lenzburg und ins Wynental sind wir schnell einsatzbereit.',
    emergencyText: 'Autopanne in Aarau? Warnblinker einschalten, Fahrzeug sichern. Auf der A1: Pannenstreifen nutzen, hinter die Leitplanke. In der Altstadt: Seitenstrasse oder Parkplatz ansteuern. Bei Pannen auf den Aare-Brücken: Möglichst die Brücke noch überqueren. Rufen Sie dann 0800 24 00 24 – unser Pannendienst Aarau ist in Kürze bei Ihnen.',
    costText: 'Auto abschleppen in Aarau: ab CHF 149 im Stadtgebiet. Starthilfe Aarau ab CHF 99. Für Einsätze in den Nachbargemeinden (Suhr, Buchs, Oberentfelden) gelten faire Staffelpreise. Nacht- und Wochenendzuschläge sind moderat und werden vorab transparent kommuniziert.',
    localTips: [
      'Auf der A1 bei Aarau (Ausfahrt Ost/West): Häufiger Staupunkt – Abstand halten und bei Problemen sofort Pannenstreifen nutzen.',
      'In der Aarauer Altstadt: Historische Gassen sind eng – bei Panne breiteren Platz suchen.',
      'Im Telli-Quartier: Grosses Wohngebiet mit vielen Parkplätzen – ideale Warteorte bei Pannen.',
      'Richtung Wynental: Ländliche Strassen, teilweise eng – Pannendreieck frühzeitig aufstellen.',
      'Nummer 0800 24 00 24 abspeichern – Pannenhilfe Aarau, 24 Stunden erreichbar.'
    ],
    safetySection: 'Aarau liegt an der vielbefahrenen A1 und ist ein Knotenpunkt mehrerer Kantonsstrassen. Zu Stosszeiten kann es auf der Bahnhofstrasse und den Autobahnzufahrten zu Stau kommen. Die Aare-Brücken sind bei Pannen kritisch – versuchen Sie, die Brücke zu überqueren, bevor Sie anhalten. Im Winter können die Zufahrtsstrassen zum Jura und ins Wynental glatt werden.',
    neighborhoodGuide: 'Vom historischen Stadtkern über das moderne Telli-Quartier bis zum Industriegebiet Scheibenschachen: Unser Abschleppdienst Aarau kennt jedes Quartier. Besonders häufig sind wir auf den A1-Zufahrten, im Stadtzentrum und in den Wohngebieten Rohr und Gönhard im Einsatz.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Aarau?',
        answer: 'In Aarau sind wir durchschnittlich in 15 bis 25 Minuten bei Ihnen. Dank unserer zentralen Lage im Kanton Aargau sind die Wege kurz.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A1 bei Aarau an?',
        answer: 'Ja, die A1 bei Aarau ist eines unserer Haupteinsatzgebiete. Wir sind auf dem Abschnitt zwischen Lenzburg und Olten bestens vertraut.'
      },
      {
        question: 'Kann ich mein Auto in Aarau zu einer bestimmten Werkstatt bringen lassen?',
        answer: 'Selbstverständlich. Sie wählen das Ziel – ob Ihre Stammgarage in Aarau, eine Vertretung in Buchs oder anderswo.'
      },
      {
        question: 'Was kostet Pannenhilfe in Aarau am Wochenende?',
        answer: 'Die Grundpreise gelten auch am Wochenende. Ein moderater Zuschlag für Nacht- und Feiertagseinsätze wird vorab kommuniziert.'
      }
    ]
  },

  chur: {
    name: 'Chur',
    slug: 'chur',
    canton: 'GR',
    cantonFull: 'Graubünden',
    zip: '7000',
    population: '~38\'000',
    landmarks: ['Altstadt Chur', 'Kathedrale', 'Brambrüesch', 'Bündner Kunstmuseum', 'Postautohaltestelle (grösste der Schweiz)', 'Obertor'],
    districts: ['Altstadt', 'Lachen', 'Masans', 'Rheinquartier', 'Lacuna', 'Sand', 'Wiesental', 'Haldenstein'],
    arrivalTime: '15–35 Minuten',
    localPhone: '081 000 24 24',
    introText: 'Abschleppdienst24 Chur – Ihr 24h Pannendienst in der ältesten Stadt der Schweiz und dem Tor zu Graubünden. Chur liegt am Zusammenfluss von Plessur und Rhein und ist der Ausgangspunkt für die Alpenübergänge Richtung San Bernardino (A13), Julier und Flüela. Die A13 als Hauptverkehrsachse durch Graubünden führt direkt an Chur vorbei. Ob Panne auf der A13 bei Domat/Ems, Motorschaden auf dem Weg Richtung Lenzerheide, Starthilfe in der Churer Altstadt oder Reifenpanne auf der Julierroute: Unser Abschleppdienst Chur ist rund um die Uhr einsatzbereit. Die alpine Lage bringt besondere Herausforderungen: steile Strassen, Winterverhältnisse und Passstrassen. Pannenhilfe Chur – bergfest, schnell und zuverlässig.',
    whyUsText: 'Warum Abschleppdienst24 in Chur? Weil wir die alpinen Herausforderungen Graubündens kennen. Steile Passstrassen, winterliche Verhältnisse und die spezielle Topografie rund um Chur erfordern Erfahrung und spezielles Equipment. Unsere Fahrer sind winterfest ausgerüstet und kennen die Strecken Richtung Arosa, Lenzerheide und Flims. Transparente Preise, 24/7-Verfügbarkeit und lokale Werkstatt-Partnerschaften – das macht uns zur besten Wahl.',
    areaText: 'Unser Einsatzgebiet umfasst die Stadt Chur und die umliegende Region: Domat/Ems, Felsberg, Haldenstein, Malans, Landquart, Maienfeld und Tamins. Auch die Zufahrtsstrassen Richtung Arosa, Lenzerheide und Flims gehören dazu. Auf der A13 Richtung San Bernardino und Zürich sind wir ebenfalls schnell einsatzbereit.',
    emergencyText: 'Panne in Chur oder auf dem Weg in die Bündner Berge? Warnblinker an, Fahrzeug sichern. Auf Bergstrassen: Handbremse fest anziehen und Gang einlegen. Auf der A13: Pannenstreifen nutzen und Fahrzeug verlassen. Bei Winterpannen: Wenn sicher möglich, Motor laufen lassen für die Heizung. Rufen Sie 0800 24 00 24 – der Pannendienst Chur ist auf dem Weg.',
    costText: 'Abschleppdienst Chur: Abschleppen im Stadtgebiet ab CHF 149. Starthilfe Chur ab CHF 99. Bergungen auf Passstrassen und in alpinem Gelände erfordern Spezialfahrzeuge und werden individuell kalkuliert. Alle Preise werden vorab besprochen – volle Transparenz.',
    localTips: [
      'Auf der A13 bei Chur: Häufiger Transitverkehr – Staugefahr, besonders an Ferienwochenenden.',
      'Richtung Arosa: Die Strasse ist steil und kurvenreich – bei Panne in einer Ausweichstelle anhalten.',
      'Im Winter: Schneeketten gehören in Graubünden zur Grundausrüstung. Ohne können Sie nicht auf Passstrassen fahren.',
      'In der Churer Altstadt: Historische Gassen sind eng – bei Panne möglichst die Altstadt verlassen.',
      'Speichern Sie 0800 24 00 24 – Ihr Pannendienst Chur für alle Lagen.'
    ],
    safetySection: 'Chur und Graubünden stellen besondere Anforderungen an Autofahrer. Steile Passstrassen, Lawinen-Gefahrenzonen und winterliche Verhältnisse von Oktober bis April erfordern Vorsicht. Schneeketten, Winterreifen und ein volles Wischwasser sind Pflicht. Bei Pannen auf Bergstrassen: Fahrzeug konsequent sichern, nie hangabwärts stehen lassen. Achten Sie auf Steinschlag-Warnschilder.',
    neighborhoodGuide: 'Von der mittelalterlichen Altstadt über das Rheinquartier bis zum Wohngebiet Masans: Unser Pannendienst Chur bedient die gesamte Stadt. Häufige Einsatzorte sind die A13-Zufahrt, der Bereich rund um den Bahnhof und die Kantonsstrassen Richtung Lenzerheide und Arosa. Auch in Haldenstein und Domat/Ems sind wir regelmässig im Einsatz.',
    faq: [
      {
        question: 'Bieten Sie Pannenhilfe auf den Bündner Passstrassen an?',
        answer: 'Ja, wir sind auf Passstrassen rund um Chur im Einsatz – Julier, Lenzerheide und die Zufahrt nach Arosa. Für weiter entfernte Pässe kontaktieren Sie uns für eine individuelle Lösung.'
      },
      {
        question: 'Wie schnell ist der Abschleppdienst in Chur?',
        answer: 'Im Stadtgebiet Chur sind wir in 15 bis 35 Minuten bei Ihnen. Auf den Zufahrtsstrassen kann es je nach Wetterlage variieren.'
      },
      {
        question: 'Haben Sie Erfahrung mit Winterpannen in Graubünden?',
        answer: 'Absolut. Winterpannen gehören in Graubünden zum Alltag. Unsere Fahrzeuge sind winterfest ausgerüstet und unsere Fahrer bestens geschult.'
      },
      {
        question: 'Was kostet eine Bergung auf einer Passstrasse bei Chur?',
        answer: 'Bergungen auf Passstrassen werden individuell kalkuliert, da Spezialfahrzeuge nötig sein können. Wir informieren Sie vorab über alle Kosten.'
      }
    ]
  },

  zug: {
    name: 'Zug',
    slug: 'zug',
    canton: 'ZG',
    cantonFull: 'Zug',
    zip: '6300',
    population: '~31\'000',
    landmarks: ['Zuger Altstadt', 'Zugersee', 'Zytturm', 'Kunsthaus Zug', 'Casino Zug', 'Zugerberg'],
    districts: ['Altstadt', 'Herti', 'Lorzen', 'Neustadt', 'Oberwil', 'Zugerberg', 'Letzi', 'Guthirt'],
    arrivalTime: '15–25 Minuten',
    localPhone: '041 000 24 25',
    introText: 'Abschleppdienst24 Zug – Ihr 24h Pannendienst in der prosperierenden Stadt am Zugersee. Zug liegt zentral zwischen Zürich und Luzern an der A4 und der A14 – zwei Hauptachsen des Schweizer Verkehrsnetzes. Trotz der überschaubaren Grösse herrscht in Zug reger Verkehr: Internationale Firmen, Pendlerströme und der Transitverkehr Richtung Gotthard sorgen für ein hohes Aufkommen. Ob Panne auf der A4 bei Baar, Motorschaden auf dem Weg zum Zugerberg, Starthilfe beim Bahnhof Zug oder Reifenpanne am Seeufer: Unser Abschleppdienst Zug ist in 15 bis 25 Minuten vor Ort. Pannenhilfe Zug – diskret, professionell und zu jeder Tageszeit verfügbar. Auto abschleppen Zug mit Abschleppdienst24.',
    whyUsText: 'Warum Abschleppdienst24 in Zug? Wir kennen die kompakte Stadt und ihre Verkehrssituation bestens. Ob Stau auf der A4 bei Blegi, Pendlerverkehr rund um den Bahnhof oder die steile Zufahrt zum Zugerberg – unsere Fahrer finden den schnellsten Weg. Diskret, professionell und mit transparenten Festpreisen bieten wir Pannenhilfe, die zum anspruchsvollen Zuger Standard passt. Keine Mitgliedschaft nötig.',
    areaText: 'Unser Abschleppdienst Zug deckt die gesamte Stadt und den Kanton ab: Altstadt, Herti, Oberwil, Zugerberg sowie die Gemeinden Baar, Cham, Hünenberg, Risch-Rotkreuz, Steinhausen und Unterägeri. Auf der A4 und A14 sowie den Kantonsstrassen Richtung Ägerital und Zugerberg sind wir zuverlässig im Einsatz.',
    emergencyText: 'Panne in Zug? Warnblinker einschalten und Fahrzeug sichern. Auf der A4/A14: Pannenstreifen nutzen und hinter die Leitplanke. Am Seeufer: Parkplatz ansteuern. Auf dem Zugerberg: Steile Strasse, Handbremse fest anziehen. In der Altstadt: An den Strassenrand fahren. Dann 0800 24 00 24 anrufen – Pannendienst Zug ist schnell bei Ihnen.',
    costText: 'Abschleppdienst Zug: Abschleppen im Stadtgebiet ab CHF 149. Starthilfe Zug ab CHF 99. Im gesamten Kanton Zug gelten faire, transparente Festpreise. Bergungen auf dem Zugerberg oder im Ägerital können einen Aufschlag erfordern. Keine versteckten Kosten.',
    localTips: [
      'Auf der A4 bei Blegi: Bekannter Staupunkt – Sicherheitsabstand halten und bei Problemen Pannenstreifen nutzen.',
      'Am Zugersee-Ufer: Schöne Parkplätze als Warteort bei Pannen nutzen.',
      'Zugerberg-Zufahrt: Steile Strasse – Fahrzeug bei Panne konsequent sichern.',
      'Im Industriegebiet Baar/Zug: Viele Firmen und Verkehr – bei Panne Seitenstrasse ansteuern.',
      'Nummer 0800 24 00 24 speichern – 24h Pannenhilfe Zug.'
    ],
    safetySection: 'Der Kanton Zug liegt zwischen den Verkehrsachsen Zürich–Luzern (A4) und Richtung Gotthard (A14). Zu Stosszeiten herrscht dichter Verkehr, besonders am Knoten Blegi. Die Zufahrt zum Zugerberg ist steil, und im Ägerital können die Strassen bei winterlichen Verhältnissen glatt werden. Am Zugersee sollten Sie bei Pannen nicht auf der schmalen Seestrasse stehen bleiben.',
    neighborhoodGuide: 'Von der idyllischen Zuger Altstadt über das Geschäftsviertel am Bahnhof bis zu den Wohnquartieren Herti und Oberwil: Unser Pannendienst Zug bedient jede Ecke. Besonders häufig sind wir in Baar, rund um den Knoten Blegi und an den Autobahnauf- und -abfahrten im Einsatz.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Zug?',
        answer: 'In der Stadt Zug und der nahen Umgebung sind wir in 15 bis 25 Minuten bei Ihnen. Im gesamten Kanton in maximal 35 Minuten.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A4 bei Zug an?',
        answer: 'Ja, die A4 zwischen Zürich und Luzern gehört zu unserem Haupteinsatzgebiet. Wir sind auf diesem Abschnitt besonders schnell vor Ort.'
      },
      {
        question: 'Deckt der Abschleppdienst auch Baar und Cham ab?',
        answer: 'Ja, Baar, Cham, Hünenberg, Steinhausen und alle weiteren Zuger Gemeinden gehören zu unserem Einsatzgebiet.'
      },
      {
        question: 'Was kostet Abschleppen im Kanton Zug?',
        answer: 'Abschleppen ab CHF 149 im Kerngebiet. Für weitere Strecken innerhalb des Kantons gelten faire Staffelpreise.'
      }
    ]
  },

  biel: {
    name: 'Biel/Bienne',
    slug: 'biel',
    canton: 'BE',
    cantonFull: 'Bern',
    zip: '2500',
    population: '~55\'000',
    landmarks: ['Altstadt Biel', 'Bielersee', 'Omega-Museum', 'Petersinsel', 'Ring', 'Kongresshaus'],
    districts: ['Altstadt', 'Mett', 'Bözingen', 'Madretsch', 'Vingelz', 'Nidau', 'Evilard/Magglingen', 'Pieterlen'],
    arrivalTime: '15–30 Minuten',
    localPhone: '032 000 24 25',
    introText: 'Abschleppdienst24 Biel/Bienne – Ihr 24h Pannendienst in der grössten zweisprachigen Stadt der Schweiz. Biel liegt am Fuss des Juras, am Bielersee, und ist über die A5 und die A6 bestens ans Schweizer Autobahnnetz angebunden. Die Stadt ist ein wichtiger Industriestandort (Uhrenindustrie: Omega, Swatch) und zieht entsprechend Pendlerverkehr an. Ob Panne auf der A5 bei Nidau, Motorschaden auf dem Weg nach Magglingen, Starthilfe im Quartier Madretsch oder Reifenpanne am Bielersee: Unser Abschleppdienst Biel ist in 15 bis 30 Minuten bei Ihnen. Wir bedienen die Stadt auf Deutsch und Französisch – genau wie Biel/Bienne selbst. Pannenhilfe Biel – zweisprachig, schnell und fair. Starthilfe Biel rund um die Uhr.',
    whyUsText: 'Warum Abschleppdienst24 in Biel/Bienne? Wir kennen die zweisprachige Stadt und ihre Verkehrssituation. Von den Industriezonen in Bözingen über die engen Gassen der Altstadt bis zur Seestrasse am Bielersee – unsere Fahrer navigieren sicher. Service auf Deutsch und Französisch, transparente Festpreise und keine Mitgliedschaft machen uns zur idealen Wahl. Unser Netzwerk umfasst Werkstätten in Biel, Nidau, Lyss und Grenchen.',
    areaText: 'Unser Einsatzgebiet umfasst die gesamte Stadt Biel/Bienne: Altstadt, Mett, Bözingen, Madretsch, Vingelz und die umliegenden Gemeinden Nidau, Ipsach, Port, Pieterlen, Lengnau und Evilard/Magglingen. Auf der A5, A6 und den Kantonsstrassen Richtung Seeland und Jura sind wir zuverlässig im Einsatz.',
    emergencyText: 'Panne in Biel/Bienne? Warnblinker an, Fahrzeug absichern. Auf der A5: Pannenstreifen nutzen und hinter die Leitplanke. Am Seeufer: Parkplatz ansteuern. Richtung Magglingen: Steile Bergstrasse, Handbremse fest anziehen. In der Altstadt: Seitenstrasse nutzen. Rufen Sie 0800 24 00 24 – unser Pannendienst Biel kommt schnell, auf Deutsch oder Französisch.',
    costText: 'Abschleppdienst Biel: Abschleppen im Stadtgebiet ab CHF 149. Starthilfe Biel ab CHF 99. Für Einsätze in der Agglomeration (Nidau, Lyss, Grenchen) gelten entfernungsbasierte Festpreise. Bergstrassen-Einsätze (Magglingen, Evilard) werden individuell kalkuliert. Keine versteckten Kosten.',
    localTips: [
      'Auf der A5 bei Biel: Autobahnzufahrten können zu Stosszeiten stark befahren sein – Abstand halten.',
      'In der Bieler Altstadt: Enge Gassen und Einbahnstrassen – bei Panne Ring oder Zentralplatz ansteuern.',
      'Richtung Magglingen: Steile Bergstrasse mit Serpentinen – Fahrzeug immer sicher abstellen.',
      'Am Bielersee-Ufer: Schmale Strasse – bei Panne einen Parkplatz oder eine Ausweichstelle nutzen.',
      'Nummer 0800 24 00 24 speichern – Pannenhilfe Biel/Bienne, 24h erreichbar.'
    ],
    safetySection: 'Biel liegt am Übergang vom Mittelland zum Jura, was unterschiedliche Strassenverhältnisse bedeutet. Die Zufahrt nach Magglingen ist steil und kurvenreich. Am Bielersee können schmale Uferstrassen bei Pannen problematisch werden. Die A5-Zufahrten sind zu Stosszeiten stark belastet. Im Winter sind die Jura-Zufahrten häufig glatt – Winterausrüstung ist ein Muss.',
    neighborhoodGuide: 'Von der historischen Altstadt am Ring über das Wohnquartier Madretsch bis zum Seeufer bei Vingelz: Unser Pannendienst Biel/Bienne kennt jede Ecke der zweisprachigen Stadt. Besonders häufig im Einsatz sind wir in Mett, an den A5-Zufahrten und im Industriegebiet Bözingen.',
    faq: [
      {
        question: 'Bieten Sie Pannenhilfe in Biel auch auf Französisch an?',
        answer: 'Ja, unser Service in Biel/Bienne ist zweisprachig. Sie können uns auf Deutsch oder Französisch kontaktieren – wir verstehen Sie in beiden Sprachen.'
      },
      {
        question: 'Wie schnell ist der Abschleppdienst in Biel?',
        answer: 'In Biel und der nahen Agglomeration sind wir in 15 bis 30 Minuten bei Ihnen.'
      },
      {
        question: 'Deckt der Pannendienst auch das Seeland ab?',
        answer: 'Ja, neben der Stadt Biel bedienen wir auch Nidau, Lyss, Aarberg und weitere Gemeinden im Seeland.'
      },
      {
        question: 'Was kostet Starthilfe in Biel/Bienne?',
        answer: 'Starthilfe in Biel beginnt ab CHF 99. Der genaue Preis wird Ihnen telefonisch vor dem Einsatz mitgeteilt.'
      }
    ]
  },

  baden: {
    name: 'Baden',
    slug: 'baden',
    canton: 'AG',
    cantonFull: 'Aargau',
    zip: '5400',
    population: '~20\'000',
    landmarks: ['Altstadt Baden', 'Thermalbäder', 'Stein (Ruine)', 'Langmatt Museum', 'ABB-Areal', 'Teufelskeller'],
    districts: ['Altstadt', 'Kappelerhof', 'Dättwil', 'Rütihof', 'Meierhof', 'Ennetbaden', 'Wettingen', 'Neuenhof'],
    arrivalTime: '15–25 Minuten',
    localPhone: '056 000 24 24',
    introText: 'Abschleppdienst24 Baden – Ihr zuverlässiger 24h Pannendienst in der Bäderstadt an der Limmat. Baden liegt strategisch an der A1 zwischen Zürich und Bern und ist durch den Barreggtunnel ein bekannter Verkehrsknotenpunkt. Der tägliche Pendlerverkehr – viele arbeiten bei ABB und anderen Grossfirmen – sowie der Transitverkehr auf der A1 sorgen für ein hohes Aufkommen. Ob Panne auf der A1 beim Baregg, Motorschaden in der historischen Altstadt, Starthilfe beim Bahnhof Baden oder Reifenpanne auf dem Weg nach Wettingen: Unser Abschleppdienst Baden ist in 15 bis 25 Minuten bei Ihnen. Pannenhilfe Baden – lokal verwurzelt, professionell und rund um die Uhr. 24h Abschleppdienst Baden für jede Situation.',
    whyUsText: 'Warum Abschleppdienst24 in Baden? Wir kennen den berüchtigten Baregg-Stau und die Umfahrungsmöglichkeiten. Unsere Fahrer wissen, wie sie trotz Verkehr auf der A1 schnell zu Ihnen gelangen – über Dättwil, Wettingen oder Ennetbaden. Transparente Festpreise, keine Mitgliedschaft und starke Partnerschaften mit Badener Werkstätten garantieren erstklassigen Service. Pannendienst Baden – die schnelle Alternative zum TCS.',
    areaText: 'Unser Einsatzgebiet umfasst Baden und die gesamte Umgebung: Altstadt, Kappelerhof, Dättwil, Rütihof sowie die Nachbargemeinden Wettingen, Ennetbaden, Neuenhof, Obersiggenthal, Spreitenbach und Würenlos. Auf der A1 (Baregg-Abschnitt) und den Kantonsstrassen im Limmattal und Richtung Brugg sind wir schnell vor Ort.',
    emergencyText: 'Panne in Baden? Warnblinker ein, Fahrzeug sichern. Im Barreggtunnel: Nothaltebuchten nutzen, Warnblinkanlage aktivieren, Tunnelnotausgänge beachten. In der Altstadt: Steile Strassen – Handbremse anziehen. Auf der Hochbrücke: Möglichst über die Brücke fahren. Dann 0800 24 00 24 anrufen – Pannendienst Baden ist unterwegs.',
    costText: 'Abschleppdienst Baden: Abschleppen ab CHF 149 im Stadtgebiet. Starthilfe Baden ab CHF 99. Für Transporte nach Zürich, Aarau oder ins Limmattal gelten faire, distanzbasierte Festpreise. Alle Kosten transparent und ohne versteckte Zuschläge.',
    localTips: [
      'Barreggtunnel (A1): Häufiger Staupunkt und Unfallstelle – Abstand halten, bei Panne Nothaltebuchten nutzen.',
      'In der Badener Altstadt: Steile Gassen und Kopfsteinpflaster – bei Panne breiteren Platz ansteuern.',
      'Auf der Hochbrücke (Limmatüberquerung): Bei Panne möglichst über die Brücke fahren.',
      'Im Industriegebiet Dättwil: Viel Gewerbeverkehr – bei Panne auf Firmenparkplatz ausweichen.',
      'Nummer 0800 24 00 24 speichern – Pannenhilfe Baden, 24 Stunden am Tag.'
    ],
    safetySection: 'Baden ist geprägt vom Baregg-Verkehr auf der A1 – einem der staureichsten Abschnitte der Schweiz. Im Barreggtunnel sind Pannen besonders heikel; nutzen Sie die Nothaltebuchten und Fluchtwege. Die Badener Altstadt hat steile Zufahrten und enge Gassen. Die Hochbrücke über die Limmat bietet wenig Platz zum Anhalten. Im Winter kann es in den höheren Lagen (Dättwil, Rütihof) glatt werden.',
    neighborhoodGuide: 'Von der historischen Altstadt mit den Thermalbädern über das moderne ABB-Quartier bis zu den Wohngebieten Kappelerhof und Dättwil: Unser Pannendienst Baden ist überall schnell vor Ort. Besonders aktiv sind wir auf der A1 beim Baregg, im Limmattal (Wettingen, Neuenhof) und in der Innenstadt.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Baden?',
        answer: 'In Baden und Umgebung sind wir in 15 bis 25 Minuten bei Ihnen. Trotz dem berüchtigten Baregg-Stau kennen unsere Fahrer die Alternativrouten.'
      },
      {
        question: 'Bieten Sie Pannenhilfe im Barreggtunnel an?',
        answer: 'Ja, der Barreggtunnel und die A1 bei Baden gehören zu unseren häufigsten Einsatzorten. Wir sind bestens darauf vorbereitet.'
      },
      {
        question: 'Kann ich mein Auto von Baden nach Zürich abschleppen lassen?',
        answer: 'Selbstverständlich. Wir transportieren Ihr Fahrzeug über die A1 nach Zürich oder zu jeder anderen Wunschadresse.'
      },
      {
        question: 'Was kostet Pannenhilfe in Baden nachts?',
        answer: 'Nachteinsätze haben einen moderaten Zuschlag. Der Gesamtpreis wird Ihnen vor dem Einsatz transparent mitgeteilt. Starthilfe ab CHF 99.'
      }
    ]
  },

  thurgau: {
    name: 'Thurgau',
    slug: 'thurgau',
    canton: 'TG',
    cantonFull: 'Thurgau',
    zip: '8500',
    population: '~280\'000 (Kanton)',
    landmarks: ['Bodensee', 'Schloss Arenenberg', 'Kartause Ittingen', 'Altstadt Frauenfeld', 'Seeburgpark Kreuzlingen', 'Thurbrücke Bischofszell'],
    districts: ['Frauenfeld', 'Kreuzlingen', 'Weinfelden', 'Amriswil', 'Arbon', 'Romanshorn', 'Bischofszell', 'Sirnach', 'Münchwilen'],
    arrivalTime: '15–35 Minuten',
    localPhone: '071 000 24 25',
    introText: 'Abschleppdienst24 Thurgau – Ihr kantonaler 24h Pannendienst am Bodensee und im Thurtal. Der Kanton Thurgau erstreckt sich vom Bodensee bis ins Hinterland und ist über die A1 (Winterthur–St. Gallen), die A7 (Kreuzlingen–Konstanz) und zahlreiche Kantonsstrassen erschlossen. Ob Panne auf der A1 bei Frauenfeld, Motorschaden auf der Strasse Richtung Kreuzlingen, Starthilfe in Weinfelden oder Reifenpanne am Bodensee-Ufer bei Romanshorn: Unser Abschleppdienst Thurgau ist im gesamten Kanton in 15 bis 35 Minuten bei Ihnen. Pannenhilfe Thurgau – von Frauenfeld bis Kreuzlingen, von Amriswil bis Bischofszell. Auto abschleppen Thurgau mit dem schnellsten Pannendienst der Region.',
    whyUsText: 'Warum Abschleppdienst24 im Thurgau? Wir kennen den landschaftlich vielfältigen Kanton von der Bodenseeküste bis ins Hinterland. Unsere Fahrer sind strategisch in Frauenfeld, Kreuzlingen und Weinfelden stationiert, um den gesamten Kanton abzudecken. Ob ländliche Strassen im Thurtal oder Grenzverkehr bei Kreuzlingen – wir sind schnell da. Faire Festpreise, 24/7-Service und keine Mitgliedschaft erforderlich.',
    areaText: 'Unser Einsatzgebiet umfasst den gesamten Kanton Thurgau: die Hauptstadt Frauenfeld, Kreuzlingen am Bodensee, Weinfelden, Amriswil, Arbon, Romanshorn, Bischofszell, Sirnach und Münchwilen. Auch die kleineren Gemeinden Aadorf, Erlen, Sulgen und Steckborn gehören dazu. Auf der A1 und A7 sowie den Kantonsstrassen entlang der Thur sind wir flächendeckend im Einsatz.',
    emergencyText: 'Panne im Thurgau? Warnblinker an, Fahrzeug sichern. Auf der A1: Pannenstreifen nutzen, hinter die Leitplanke. Auf Landstrassen: An den rechten Fahrbahnrand, Pannendreieck aufstellen. Am Bodensee: Uferparkplatz ansteuern. Am Grenzübergang Kreuzlingen: Bei Panne an den Strassenrand. Dann 0800 24 00 24 anrufen – Pannendienst Thurgau kommt schnell.',
    costText: 'Abschleppdienst Thurgau: faire Festpreise ab CHF 149. Starthilfe ab CHF 99. Die Preise staffeln sich je nach Einsatzort im Kanton und Transportdistanz. Für Einsätze in ländlichen Gebieten können leicht höhere Anfahrtskosten anfallen. Alles wird vorab transparent besprochen.',
    localTips: [
      'Auf der A1 bei Frauenfeld/Müllheim: Häufiger Stau – Sicherheitsabstand halten.',
      'Am Bodensee (Romanshorn, Arbon): Im Sommer Touristenverkehr – bei Panne Uferparkplatz nutzen.',
      'Am Grenzübergang Kreuzlingen-Konstanz: Stau ist häufig – bei Problemen Seitenstrasse ansteuern.',
      'Auf Landstrassen im Thurtal: Enge Strassen mit landwirtschaftlichem Verkehr – Pannendreieck frühzeitig aufstellen.',
      'Nummer 0800 24 00 24 speichern – Pannenhilfe Thurgau, kantonsweiter 24h-Service.'
    ],
    safetySection: 'Der Kanton Thurgau hat neben der A1 viele ländliche Kantonsstrassen, auf denen Übersicht und Vorsicht wichtig sind. Landwirtschaftliche Fahrzeuge können plötzlich auftauchen. Am Bodensee sind die Uferstrassen teilweise eng. Der Grenzverkehr bei Kreuzlingen führt zu Staus. Im Winter können die Strassen im Hinterland (Richtung Hörnli) glatt werden – Winterreifen sind Pflicht.',
    neighborhoodGuide: 'Von der Kantonshauptstadt Frauenfeld über die Bodensee-Städte Kreuzlingen, Romanshorn und Arbon bis ins Thurtal mit Weinfelden und Bischofszell: Unser Abschleppdienst Thurgau kennt den ganzen Kanton. Häufige Einsatzorte sind die A1-Abschnitte, der Raum Kreuzlingen und die Achse Frauenfeld–Weinfelden.',
    faq: [
      {
        question: 'Deckt der Abschleppdienst den gesamten Kanton Thurgau ab?',
        answer: 'Ja, wir sind im ganzen Kanton Thurgau aktiv – von Kreuzlingen am Bodensee bis Sirnach im Hinterland, von Frauenfeld bis Romanshorn.'
      },
      {
        question: 'Wie schnell ist der Pannendienst im Thurgau?',
        answer: 'Je nach Standort sind wir in 15 bis 35 Minuten bei Ihnen. In den Zentren Frauenfeld und Kreuzlingen meist unter 20 Minuten.'
      },
      {
        question: 'Bieten Sie Pannenhilfe am Bodensee an?',
        answer: 'Ja, die Bodensee-Gemeinden Kreuzlingen, Romanshorn, Arbon und Steckborn gehören zu unserem Kerneinsatzgebiet.'
      },
      {
        question: 'Was kostet Abschleppen im Kanton Thurgau?',
        answer: 'Abschleppen ab CHF 149 in den Zentren. Für ländliche Gebiete können leicht höhere Anfahrtskosten gelten. Alles wird vorab transparent kommuniziert.'
      }
    ]
  },

  olten: {
    name: 'Olten',
    slug: 'olten',
    canton: 'SO',
    cantonFull: 'Solothurn',
    zip: '4600',
    population: '~18\'000',
    landmarks: ['Altstadt Olten', 'Alte Brücke', 'Kunstmuseum Olten', 'Stadtturm', 'Aare', 'Hauenstein-Basistunnel'],
    districts: ['Altstadt', 'Bifang', 'Kleinholz', 'Rötzmatt', 'Hagberg', 'Trimbach', 'Wangen bei Olten', 'Dulliken'],
    arrivalTime: '15–25 Minuten',
    localPhone: '062 000 24 26',
    introText: 'Abschleppdienst24 Olten – Ihr 24h Pannendienst im Verkehrszentrum der Schweiz. Olten wird oft als «Mitte der Schweiz» bezeichnet – und das nicht ohne Grund. Die Stadt liegt am Schnittpunkt der A1 (Zürich–Bern) und der A2 (Basel–Gotthard), was sie zum meistfrequentierten Autobahnkreuz des Landes macht. Das bedeutet viel Transitverkehr und entsprechend viele Pannen und Unfälle in der Region. Ob Ihr Auto auf der A1 bei Olten liegen bleibt, Sie auf der A2 Richtung Basel eine Reifenpanne haben, Starthilfe in der Oltner Altstadt benötigen oder Motorschaden auf dem Hauenstein: Unser Abschleppdienst Olten ist in 15 bis 25 Minuten bei Ihnen. Pannenhilfe Olten – zentral, schnell und professionell. Pannendienst Olten für die Mitte der Schweiz.',
    whyUsText: 'Warum Abschleppdienst24 in Olten? Weil wir am verkehrsreichsten Autobahnkreuz der Schweiz zu Hause sind. Die Kreuzung von A1 und A2 bringt tausende Fahrzeuge täglich durch Olten – und unsere Fahrer kennen jeden Meter. Ob Stau am Belchentunnel, Verzögerungen beim Hauenstein oder Feierabendverkehr in der Stadt: Wir sind schnell und zuverlässig. Faire Festpreise, keine Mitgliedschaft und starke lokale Partnerwerkstätten.',
    areaText: 'Unser Einsatzgebiet umfasst Olten und die gesamte Region: Altstadt, Bifang, Kleinholz sowie die Nachbargemeinden Trimbach, Wangen bei Olten, Dulliken, Starrkirch-Wil, Hägendorf und Egerkingen. Auf der A1 und A2 sowie den Kantonsstrassen Richtung Hauenstein, Aarburg und Balsthal sind wir zuverlässig im Einsatz.',
    emergencyText: 'Panne in Olten? Sichern Sie Ihr Fahrzeug: Warnblinker, Pannendreieck, Warnweste. Auf der A1/A2: Pannenstreifen nutzen und hinter die Leitplanke. Im Belchentunnel: Nothaltebuchten nutzen, Tunnelnotausgänge beachten. In der Altstadt: Fahrzeug an den Strassenrand. Rufen Sie 0800 24 00 24 – unser Pannendienst Olten ist in Kürze bei Ihnen.',
    costText: 'Abschleppdienst Olten: Abschleppen ab CHF 149 im Stadtgebiet und auf den nahen Autobahnabschnitten. Starthilfe Olten ab CHF 99. Für Einsätze am Hauenstein oder Richtung Balsthal gelten faire Preise je nach Distanz. Transparent und ohne versteckte Kosten.',
    localTips: [
      'Am Autobahnkreuz A1/A2 bei Olten: Einer der verkehrsreichsten Knotenpunkte der Schweiz – Abstand halten.',
      'Im Belchentunnel (A2): Nothaltebuchten nutzen und Tunnelnotausgänge beachten.',
      'Hauenstein-Strecke: Steile Bergstrasse mit engem Tunnel – bei Panne Ausweichstellen nutzen.',
      'In der Oltner Altstadt: Alte Brücke hat wenig Platz – bei Panne über die Brücke fahren wenn möglich.',
      'Nummer 0800 24 00 24 speichern – 24h Abschleppdienst Olten, direkt am Autobahnkreuz.'
    ],
    safetySection: 'Olten liegt am Kreuz von A1 und A2, zwei der meistbefahrenen Autobahnen der Schweiz. Der Belchentunnel auf der A2 ist unfallträchtig und bei Pannen besonders gefährlich – Nothaltebuchten und Notausgänge sind markiert. Die alte Hauenstein-Strecke ist steil und eng. In der Altstadt sind die Aare-Brücken bei Pannen problematisch. Sichern Sie Pannenstellen immer grossräumig ab.',
    neighborhoodGuide: 'Von der charmanten Altstadt mit der Alten Brücke über die Wohnquartiere Bifang und Kleinholz bis zu den Gemeinden Trimbach und Dulliken: Unser Pannendienst Olten ist überall schnell vor Ort. Besonders häufig sind wir auf den Autobahnabschnitten A1 und A2, im Stadtzentrum und an der Hauenstein-Strecke im Einsatz.',
    faq: [
      {
        question: 'Wie schnell ist der Abschleppdienst in Olten?',
        answer: 'In Olten und der nahen Umgebung sind wir in 15 bis 25 Minuten bei Ihnen. Auf der A1 und A2 oft sogar schneller.'
      },
      {
        question: 'Bieten Sie Pannenhilfe auf der A1 und A2 bei Olten an?',
        answer: 'Ja, das Autobahnkreuz Olten (A1/A2) ist unser Haupteinsatzgebiet. Wir kennen diesen Abschnitt bestens und sind entsprechend schnell.'
      },
      {
        question: 'Was kostet Abschleppen am Autobahnkreuz Olten?',
        answer: 'Abschleppen ab CHF 149. Der genaue Preis hängt von der Transportdistanz ab und wird vorab mitgeteilt.'
      },
      {
        question: 'Können Sie Fahrzeuge auch über den Hauenstein bergen?',
        answer: 'Ja, wir sind auf der Hauenstein-Strecke regelmässig im Einsatz und verfügen über die nötige Erfahrung und Ausrüstung.'
      }
    ]
  },
};
