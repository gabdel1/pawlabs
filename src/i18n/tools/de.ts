import type { LocaleStrings } from './types';

export const de: LocaleStrings = {
  code: 'de',
  htmlLang: 'de',
  ogLocale: 'de_DE',
  dir: 'ltr',
  name: 'Deutsch',

  common: {
    home: 'Startseite',
    englishVersion: 'Ausführliche Version auf Englisch',
    moreTools: 'Weitere Rechner',
    faqTitle: 'Häufige Fragen',
    medical:
      'Das sind allgemeine Informationen, keine tierärztliche Beratung. Der Rechner kann Ihren Hund nicht untersuchen und kennt seine Vorgeschichte nicht. Wenden Sie sich bei Sorgen an Ihre Tierarztpraxis.',
    aboutSite: 'PawLabs ist ein unabhängiges Hunderassen-Lexikon. Der Rest der Website ist auf Englisch.',
    about: 'Über uns',
    privacy: 'Datenschutz',
    contact: 'Kontakt',
    inEnglish: 'auf Englisch',
  },

  age: {
    slug: 'hundealter-rechner',
    title: 'Hundealter-Rechner: Hundejahre in Menschenjahre nach Größe',
    description:
      'Rechnen Sie das Alter Ihres Hundes in Menschenjahre um – abhängig von seiner Größe. Die Regel „mal sieben“ stimmt nicht: Hunde reifen anfangs sehr schnell und altern danach je nach Größe unterschiedlich.',
    h1: 'Wie alt ist Ihr Hund in Menschenjahren?',
    lede: 'Die Regel „mal sieben“ ist doppelt falsch: Ein Hund altert in den ersten zwei Jahren am schnellsten, und danach hängt das Tempo von seiner Größe ab.',
    short: 'Hundealter',
    ageLabel: 'Alter des Hundes (Jahre)',
    sizeLabel: 'Größe ausgewachsen',
    sizes: {
      small: 'Klein (bis 9 kg)',
      medium: 'Mittel (10–23 kg)',
      large: 'Groß (24–45 kg)',
      giant: 'Sehr groß (über 45 kg)',
    },
    humanYears: 'In Menschenjahren',
    stageLabel: 'Lebensphase',
    stages: {
      puppy: { label: 'Welpe', note: 'Wächst noch. Die Zeit der Impfungen, der Sozialisierung und der Veränderungen von Monat zu Monat.' },
      adolescent: { label: 'Junghund', note: 'Körperlich fast erwachsen, im Kopf noch nicht. Jetzt zeigen sich Rückschritte im Training und das Austesten von Grenzen.' },
      adult: { label: 'Erwachsen', note: 'Die besten Jahre. Stabiles Gewicht, gefestigtes Wesen, jährliche Vorsorge.' },
      mature: { label: 'Reifer Erwachsener', note: 'Mittleres Alter. Gewicht, Zähne und Steifheit nach Bewegung im Blick behalten.' },
      senior: { label: 'Senior', note: 'Senior. Üblich sind zwei Kontrollen pro Jahr; Veränderungen beim Trinken, Gewicht oder Schlaf sollten Sie der Tierarztpraxis melden.' },
    },
    tableTitle: 'Hundejahre und Menschenjahre für diese Größe',
    colDog: 'Alter des Hundes',
    colHuman: 'Menschenjahre',
    intro: [
      'Ein Hund erreicht im ersten Lebensjahr die Reife eines menschlichen Teenagers und im zweiten die eines jungen Erwachsenen. Deshalb entspricht das erste Jahr etwa 15 Menschenjahren und das zweite weiteren 9.',
      'Danach zählt jedes Jahr je nach Größe unterschiedlich: etwa 4 Menschenjahre bei einem kleinen Hund und bis zu 7 bei einem sehr großen. Darum ist eine Deutsche Dogge mit 7 Jahren alt, ein Chihuahua noch nicht.',
    ],
    sections: [
      {
        "h": "Warum sich die Siebener-Regel hält und warum sie falsch ist",
        "p": [
          "Die Rechnung ist einfach, und darin liegt der größte Teil ihres Reizes. Genau deshalb sind viele überrascht, wenn ein zweijähriger Hund schon ausgewachsen, voll ausgereift und aus der Pubertät heraus ist, oder wenn ein Tierarzt einen siebenjährigen Neufundländer als Senior bezeichnet.",
          "Hunde altern vor allem am Anfang. Ein Welpe wird in weniger als einem Jahr geschlechtsreif, wofür ein Mensch dreizehn oder vierzehn Jahre braucht, und erreicht innerhalb von ein bis zwei Jahren seine volle Körpergröße. Danach wird das Tempo langsamer und unterscheidet sich je nach Größe, und genau das kann ein einzelner Faktor nie abbilden."
        ]
      },
      {
        "h": "Was sich in jeder Lebensphase ändert",
        "sub": [
          {
            "h": "Welpe, unter einem Jahr",
            "p": [
              "Impfungen, die Sozialisierungsphase und ein Wachstum, das man von Woche zu Woche sieht. Welpen großer Rassen sollten schlank gehalten werden und keine wiederholte harte Belastung bekommen: Wachsende Gelenke sind empfindlich, und es gibt gute Belege dafür, dass schlank gehaltene Welpen großer Rassen später seltener Gelenkerkrankungen bekommen."
            ]
          },
          {
            "h": "Junghund, ein bis zwei Jahre",
            "p": [
              "Die Phase, die viele überrascht. Der Hund sieht erwachsen aus und benimmt sich wie ein Teenager: Der Rückruf klappt schlechter, das Gelernte scheint wie weggeblasen, und das Selbstvertrauen wackelt. In diesem Alter werden auch besonders oft Hunde abgegeben. Es geht vorbei."
            ]
          },
          {
            "h": "Erwachsen",
            "p": [
              "Die lange, unkomplizierte Strecke. Im Auge behalten sollten Sie vor allem das Gewicht: In einer Studie mit 13 Millionen Hunden in den USA lebten stark übergewichtige Hunde etwa anderthalb Jahre kürzer als Hunde mit Idealgewicht, und das Gewicht haben Halter selbst in der Hand."
            ]
          },
          {
            "h": "Reifer Erwachsener und Senior",
            "p": [
              "Graue Schnauze, langsameres Aufstehen, weniger Lust auf lange Spaziergänge. Jetzt lautet der übliche Rat, zweimal im Jahr zur Kontrolle zu gehen, weil ein Jahr in dieser Phase eine lange Zeit ist. Veränderungen beim Trinken, beim Appetit, beim Gewicht oder beim Schlaf sollten Sie in der Tierarztpraxis ansprechen, statt sie als „er wird eben alt“ abzutun."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Quellen: Leitlinie der American Veterinary Medical Association, zitiert vom AKC",
        "href": "https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/"
      },
      {
        "label": "Alterungstempo nach Größe, PetMD",
        "href": "https://www.petmd.com/dog/general-health/how-old-is-my-dog-in-human-years"
      },
      {
        "label": "Lebenserwartung: Studie von 2023 mit 13 Millionen Hunden in den USA",
        "href": "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2023.1082102/full"
      }
    ],
    faqs: [
      {
        "q": "Entspricht ein Hundejahr wirklich sieben Menschenjahren?",
        "a": "Nein, und die Regel liegt in beide Richtungen daneben. Ein einjähriger Hund ist nicht sieben, sondern eher fünfzehn, denn er hat seine volle Größe und die Geschlechtsreife erreicht, was ein siebenjähriges Kind ganz offensichtlich nicht hat. Danach überschätzt die Regel das Alter kleiner Hunde und unterschätzt das sehr großer Rassen. Die Siebener-Regel war offenbar eher eine grobe Vereinfachung fürs Marketing als ein Ergebnis der Tiermedizin."
      },
      {
        "q": "Warum hängt die Antwort von der Größe ab?",
        "a": "Große Hunde altern nach der Pubertät schneller. Eine Deutsche Dogge gilt mit etwa sechs oder sieben Jahren schon als Hundegreis, ein gleichaltriger Chihuahua ist gerade erst im mittleren Alter. Der Grund ist noch umstritten. Schnelles Wachstum scheint einen Preis zu haben, in Form von Zellschäden und einem höheren Krebsrisiko. Das Muster selbst ist aber beständig, und deshalb sind tierärztliche Alterstabellen nach Größe unterteilt."
      },
      {
        "q": "Wie wird das erste Jahr berechnet?",
        "a": "Das erste Jahr zählt etwa 15 Menschenjahre, das zweite rund 9 weitere, ein zweijähriger Hund ist also ungefähr 24. Danach kommen pro Hundejahr je nach Größe 4 bis 7 Menschenjahre hinzu. Dass die ersten Jahre so stark zählen, spiegelt wider, wie schnell Hunde reifen: Ein neun Monate alter Hund kann sich bereits fortpflanzen."
      },
      {
        "q": "Was ist mit der logarithmischen Formel, die man manchmal sieht?",
        "a": "Eine Studie von 2020 verglich die DNA-Methylierung bei Labrador Retrievern und Menschen und kam auf die Formel Menschenalter = 16 × ln(Hundealter) + 31. Danach wäre ein einjähriger Hund etwa 31, doppelt so alt wie in der Tabelle, und ein zwölfjähriger etwa 70. Die Formel beruht überwiegend auf einer einzigen Rasse und berücksichtigt die Größe deshalb nicht. Für die meisten Halter ist die größenabhängige Tabelle das praktischere Werkzeug."
      },
      {
        "q": "Ab wann ist mein Hund ein Senior?",
        "a": "Das hängt von der Größe ab, nicht von einer festen Zahl. Dieser Rechner setzt etwa sechs Jahre für sehr große Rassen an, sieben für große, acht für mittelgroße und zehn für kleine. Ein allgemein anerkanntes Alter gibt es nicht: Der Leitfaden der American Veterinary Medical Association setzt früher an, mit fünf bis sechs Jahren für größere Rassen und sieben für kleine Hunde, während viele Tierärzte das letzte Viertel der zu erwartenden Lebensspanne zählen. Die meisten Tierärzte empfehlen ab dann zwei Kontrollen pro Jahr, weil sich Probleme, die zwischen jährlichen Besuchen entstehen, leichter behandeln lassen, wenn sie früh erkannt werden."
      }
    ],
  },

  puppy: {
    slug: 'welpen-gewicht-rechner',
    title: 'Wie schwer wird mein Welpe? Gewichtsrechner für Welpen',
    description:
      'Schätzen Sie das Endgewicht Ihres Welpen aus seinem aktuellen Gewicht und Alter. Welpen erreichen in jedem Alter einen vorhersehbaren Anteil ihres Endgewichts – je nachdem, wie groß sie werden.',
    h1: 'Wie schwer wird Ihr Welpe?',
    lede: 'In jedem Alter hat ein Welpe einen vorhersehbaren Anteil seines Endgewichts erreicht – und dieser Anteil hängt davon ab, wie groß er einmal wird. Geben Sie ein, was er heute wiegt.',
    short: 'Welpengewicht',
    weightLabel: 'Aktuelles Gewicht (kg)',
    ageLabel: 'Alter (Wochen)',
    classLabel: 'Erwartete Endgröße',
    classes: {
      toy: 'Zwerg: bis 5 kg (Chihuahua, Zwergspitz, Yorkshire Terrier)',
      small: 'Klein: 6–11 kg (Beagle, Französische Bulldogge)',
      medium: 'Mittel: 12–25 kg (Border Collie, Cocker Spaniel)',
      large: 'Groß: 25–45 kg (Labrador, Deutscher Schäferhund)',
      giant: 'Sehr groß: über 45 kg (Deutsche Dogge, Mastiff)',
    },
    adult: 'Geschätztes Endgewicht',
    range: 'Wahrscheinlicher Bereich',
    grown: 'Bereits ausgewachsen zu',
    weeksLeft: 'Verbleibende Wachstumswochen',
    confidence: {
      low: 'Unter 12 Wochen ist die Schätzung grob: Kleine Unterschiede jetzt wirken sich später stark aus.',
      moderate: 'Eine brauchbare Schätzung. Mit etwa sechs Monaten wird sie deutlich genauer.',
      good: 'Das meiste Wachstum ist geschafft, diese Schätzung ist daher verlässlich.',
    },
    intro: [
      'Zwerghunde sind mit etwa einem Jahr ausgewachsen, sehr große Hunde brauchen rund anderthalb Jahre, manche länger. Dasselbe Alter bedeutet deshalb Unterschiedliches: Mit 16 Wochen hat ein Zwerghund gut die Hälfte seines Endgewichts erreicht, ein sehr großer Hund knapp 40 %.',
      'Das Ergebnis ist eine Schätzung mit einer Spanne, die immer mit angezeigt wird. Wählen Sie bei einem Mischling die Größe der Eltern, wenn Sie sie kennen; sonst kann die Tierarztpraxis einschätzen, wohin es geht.',
    ],
    sections: [
      {
        "h": "Wie die Schätzung zustande kommt",
        "p": [
          "In einem bestimmten Alter haben Welpen einen ziemlich gleichbleibenden Anteil ihres Endgewichts erreicht, und dieser Anteil hängt davon ab, wie groß sie schließlich werden. Mit zwölf Wochen hat ein Zwerghund etwa 43 % seines Endgewichts erreicht, eine Deutsche Dogge etwa 27 %.",
          "Die Rechnung ist deshalb eine Division: das heutige Gewicht Ihres Welpen geteilt durch den Anteil am Endgewicht, der für dieses Alter und diese Größenklasse typisch ist. Die angezeigte Spanne nach oben und unten wird bei jüngeren Welpen breiter, weil dort die Unsicherheit tatsächlich liegt.",
          "Die Anteile stammen aus den WALTHAM-Wachstumskurven für Welpen, die auf rund 50.000 gesunden Hunden beruhen (Salt und Kollegen, 2017). Der Rechner verwendet die mittlere Kurve, gemittelt über Rüden und Hündinnen. Die Kurven beginnen mit zwölf Wochen; für jüngere Welpen verlängert der Rechner die Kurve selbst."
        ]
      },
      {
        "h": "Grobe Meilensteine nach Größenklasse",
        "p": [
          "Anteil am Endgewicht mit 12 Wochen und mit 6 Monaten sowie das Alter, in dem das Wachstum abgeschlossen ist:"
        ],
        "list": [
          "Zwerg: 43 % mit 12 Wochen, 77 % mit 6 Monaten; ausgewachsen mit etwa 13 Monaten.",
          "Klein: 36 % mit 12 Wochen, 73 % mit 6 Monaten; ausgewachsen mit etwa 15 Monaten.",
          "Mittel: 32 % mit 12 Wochen, 71 % mit 6 Monaten; ausgewachsen mit etwa 16 Monaten.",
          "Groß: 29 % mit 12 Wochen, 71 % mit 6 Monaten; ausgewachsen mit etwa 17 Monaten.",
          "Sehr groß: 27 % mit 12 Wochen, 65 % mit 6 Monaten; ausgewachsen mit etwa 18 Monaten."
        ]
      },
      {
        "h": "Was wichtiger ist als die Zahl",
        "p": [
          "Die Körperkondition zählt mehr als das Gewicht. Ein Welpe, der gut wächst, hat Rippen, die sich unter einer dünnen Schicht leicht ertasten lassen, und eine sichtbare Taille, wenn man von oben auf ihn schaut. Das gilt unabhängig davon, was die Waage sagt.",
          "Schneller ist nicht besser, vor allem bei großen Rassen. Wer das Wachstum mit zusätzlichem Futter antreibt, erhöht bei großen Hunden das Risiko für entwicklungsbedingte Gelenkprobleme. Genau deshalb ist Welpenfutter für große Rassen mit kontrolliertem Kalzium- und Energiegehalt zusammengesetzt.",
          "Wachstum verläuft nicht gleichmäßig. Welpen wachsen in Schüben, oft begleitet von ein paar Tagen, an denen sie mehr schlafen und fressen. Zwei Wochen Stillstand und danach ein Sprung sind normal."
        ]
      }
    ],
    sources: [
      {
        "label": "Quellen: WALTHAM-Wachstumskurven (Salt und Kollegen, 2017, PLOS ONE)",
        "href": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064"
      }
    ],
    faqs: [
      {
        "q": "Wie genau ist ein Rechner für das Welpengewicht?",
        "a": "Genau genug, um eine Hundebox zu kaufen, aber nicht so genau, dass man mit ihm streiten sollte. Er nutzt Wachstumskurven aus einer Studie mit rund 50.000 gesunden Hunden, doch Ihr Welpe kann schneller oder langsamer wachsen als die Mitte der Kurve. Unter zwölf Wochen ist die Schätzung grob: Ein acht Wochen alter Welpe hat erst etwa 15 bis 30 % seines Endgewichts, ein kleiner Fehler jetzt vervielfacht sich also. Ab sechs Monaten wird sie stetig besser. Bei Mischlingen unbekannter Abstammung ist sie eine Vermutung, wenn auch meist eine bessere als nach Augenmaß."
      },
      {
        "q": "Wann hören Welpen auf zu wachsen?",
        "a": "Das hängt von der Größe ab, aber weniger, als viele denken. Die meisten Hunde jeder Größe haben an ihrem ersten Geburtstag etwa 95 % ihres Endgewichts. Zwerghunde sind mit etwa einem Jahr fertig, kleine und mittelgroße Rassen mit 15 oder 16 Monaten, große mit etwa 17. Sehr große Rassen brauchen rund 18 Monate, und manche legen noch bis zum Alter von zwei Jahren an Masse zu."
      },
      {
        "q": "Kann man die Endgröße an den Pfoten ablesen?",
        "a": "Nicht zuverlässig. Große Pfoten bei einem jungen Welpen deuten zwar auf weiteres Wachstum hin, und insofern sind sie ein echtes Signal, als Welpen großer Rassen in ihre Pfoten hineinwachsen. Es bleibt aber ein rein qualitativer Hinweis. Das Gewicht in einem bestimmten Alter, verglichen mit einer Wachstumskurve der passenden Größenklasse, sagt weit mehr aus."
      },
      {
        "q": "Mein Welpe liegt über der Schätzung. Ist das ein Problem?",
        "a": "Für sich genommen nicht: Hunde sind verschieden, und die Schätzung ist ein Mittelwert. Wichtiger ist die Körperkondition: Sie sollten die Rippen Ihres Welpen unter einer dünnen Schicht leicht ertasten und von oben eine Taille sehen können. Einen Welpen einer großen Rasse zu überfüttern, damit er schneller wächst, ist ausgesprochen schädlich und erhöht das Risiko für entwicklungsbedingte Gelenkerkrankungen. Fragen Sie Ihre Tierarztpraxis, wenn Sie unsicher sind."
      },
      {
        "q": "Was, wenn ich die Rasse nicht kenne?",
        "a": "Wählen Sie die Größenklasse, die Sie für den erwachsenen Hund erwarten, anhand der Eltern, falls Sie sie gesehen haben. Wenn Sie gar keine Vorstellung haben, kann eine Rassenerkennung per Foto vorschlagen, welchen Rassen Ihr Welpe ähnelt, und jedes Rasseporträt nennt den Gewichtsbereich der erwachsenen Hunde."
      }
    ],
  },

  food: {
    slug: 'hundefutter-rechner',
    title: 'Futterrechner für Hunde: Wie viel sollte mein Hund fressen?',
    description:
      'Berechnen Sie den täglichen Kalorienbedarf Ihres Hundes mit der Formel, die Tierärzte verwenden, und rechnen Sie ihn in Gramm seines Futters um. Für Welpen, erwachsene Hunde, Senioren und Hunde, die abnehmen sollen.',
    h1: 'Wie viel sollte Ihr Hund fressen?',
    lede: 'Die Fütterungsempfehlung auf dem Sack gilt für einen Durchschnittshund, den es nicht gibt. Dieser Rechner nutzt die tierärztliche Standardformel und rechnet in Gramm Ihres Futters um.',
    short: 'Futter und Kalorien',
    weightLabel: 'Gewicht des Hundes (kg)',
    profileLabel: 'Lebensphase und Aktivität',
    profiles: {
      'puppy-young': { label: 'Welpe, unter 4 Monaten', description: 'Wächst schnell. Wird meist drei- bis viermal täglich gefüttert.' },
      'puppy-older': { label: 'Welpe, 4 Monate bis ausgewachsen', description: 'Das Wachstum verlangsamt sich. Die meisten stellen in dieser Phase auf zwei Mahlzeiten um.' },
      neutered: { label: 'Erwachsen, kastriert', description: 'Der häufigste Fall. Die Kastration senkt den Energiebedarf, deshalb nehmen viele Hunde danach zu.' },
      intact: { label: 'Erwachsen, nicht kastriert', description: 'Etwas höherer Bedarf als bei einem kastrierten Hund gleichen Gewichts.' },
      active: {
        label: 'Aktiv oder Arbeitshund',
        description: 'Täglich Stunden echter Arbeit oder Bewegung: Hüten, Jagd, Canicross – kein langer Spaziergang.',
        warning: 'Echte Arbeitshunde können das Zwei- bis Fünffache ihres Ruhebedarfs brauchen, bei sehr schwerer Arbeit das Fünf- bis Elffache. Arbeitet Ihr Hund hart, kann dieser Wert zu niedrig sein.',
      },
      inactive: { label: 'Wenig aktiv oder neigt zu Übergewicht', description: 'Kurze Spaziergänge, viel Sofa oder ein Hund, der leicht zunimmt.' },
      'weight-loss': {
        label: 'Soll abnehmen',
        description: 'Geben Sie das Zielgewicht ein, nicht das aktuelle Gewicht.',
        warning: 'Abnehmen sollte tierärztlich begleitet werden. Bei so wenigen Kalorien kann normales Futter zu wenig Nährstoffe liefern; meist wird deshalb ein spezielles Diätfutter empfohlen. Ziel sind 1–2 % des Körpergewichts pro Woche.',
      },
      senior: { label: 'Senior, weniger aktiv', description: 'Ältere Hunde brauchen meist weniger, manche aber mehr, wenn sie an Substanz verlieren.' },
      pregnant: {
        label: 'Trächtig, letzte drei Wochen',
        description: 'Der Bedarf steigt gegen Ende der Trächtigkeit steil an.',
        warning: 'Der Bedarf ändert sich in Trächtigkeit und Säugezeit von Woche zu Woche. Säugende Hündinnen können das Drei- bis Sechsfache ihres Ruhebedarfs oder mehr brauchen. Stimmen Sie die Fütterung mit Ihrer Tierarztpraxis ab.',
      },
      nursing: {
        label: 'Säugt einen Wurf',
        description: 'Der höchste Energiebedarf, den ein gesunder Hund haben kann. Schwankt stark mit der Wurfgröße.',
        warning: 'Das ist ein grober Mittelwert aus einer sehr weiten Spanne. Säugende Hündinnen bekommen Futter meist zur freien Verfügung. Fragen Sie Ihre Tierarztpraxis.',
      },
    },
    kcalLabel: 'Energiegehalt des Futters (kcal pro 100 g), optional',
    kcalHint: 'Steht auf dem Sack, manchmal als kcal/kg: diesen Wert durch 10 teilen.',
    perDay: 'Kalorien pro Tag',
    range: 'Sinnvoller Bereich',
    grams: 'Gramm dieses Futters pro Tag',
    meals: 'Mahlzeiten pro Tag',
    perMeal: 'pro Mahlzeit',
    byWeight: {"h": "Futtermenge nach Gewicht: Tabelle", "p": "Die Tabelle ist mit derselben Formel berechnet wie der Rechner, für Trockenfutter mit {kcal} kcal pro 100 g. Steht auf Ihrem Sack ein anderer Wert, geben Sie ihn oben ein. Die Menge gilt für den ganzen Tag, nicht pro Mahlzeit, und ist ein Ausgangspunkt: Zwei gleich schwere Hunde können 30 % mehr oder weniger brauchen. Bei Welpen zählt das aktuelle Gewicht.", "weight": "Gewicht des Hundes", "neutered": "Erwachsen, kastriert", "intact": "Erwachsen, nicht kastriert", "puppy": "Welpe ab 4 Monaten", "gram": "g", "kcal": "kcal", "kg": "kg"},
    intro: [
      'Die Rechnung geht vom Ruheenergiebedarf aus, 70 × (Gewicht in kg)^0,75, und multipliziert ihn mit einem Faktor für Lebensphase und Aktivität. Dieselbe Formel dient Tierärzten als Ausgangspunkt.',
      'Es ist ein Ausgangspunkt, kein Rezept. Zwei gleich schwere Hunde können bis zu 30 % mehr oder weniger brauchen. Passen Sie die Menge an die Körperkondition an: Die Rippen sollten sich unter einer dünnen Fettschicht leicht ertasten lassen, und von oben sollte eine Taille sichtbar sein.',
    ],
    sections: [
      {
        "h": "Die Formel und warum sie nicht linear ist",
        "p": [
          "Der Energiebedarf richtet sich eher nach der Körperoberfläche als nach dem Gewicht. Die tierärztliche Standardrechnung nimmt das Gewicht deshalb hoch 0,75, statt es direkt zu multiplizieren:",
          "RER = 70 × (Gewicht in kg)^0,75",
          "RER ist der Ruheenergiebedarf, also das, was ein Hund verbraucht, wenn er nichts tut. Multipliziert mit einem Faktor für Lebensphase, Kastrationsstatus und Aktivität ergibt sich, was Sie tatsächlich füttern sollten. Praktisch bedeutet der Exponent: Ein Hund mit 41 kg frisst nicht das Viereinhalbfache eines Hundes mit 9 kg, sondern ungefähr das Dreifache."
        ]
      },
      {
        "h": "Die Faktoren",
        "p": [
          "Die Werte für Welpen und erwachsene Hunde folgen dem Merck Veterinary Manual; die übrigen liegen innerhalb oder nahe der Spannen in den Leitlinien der AAHA (American Animal Hospital Association) von 2021. Diese setzen erwachsene Hunde etwas niedriger an: 1,4–1,6 bei kastrierten, 1,6–1,8 bei nicht kastrierten. Keine der beiden Quellen nennt einen Wert für Senioren, dieser ist daher eine Schätzung des Rechners. Der Rechner zeigt 15 % nach oben und unten an, doch ein gesunder Hund kann 30 % mehr oder weniger brauchen als ein anderer mit gleichem Gewicht und manchmal noch weiter von der Schätzung abweichen.",
          "Faktor, mit dem der Ruhebedarf jeweils multipliziert wird:"
        ],
        "list": [
          "Welpe, unter 4 Monaten: × 3,0",
          "Welpe, 4 Monate bis ausgewachsen: × 2,0",
          "Erwachsen, kastriert: × 1,6",
          "Erwachsen, nicht kastriert: × 1,8",
          "Aktiv oder Arbeitshund: × 2,5",
          "Wenig aktiv oder neigt zu Übergewicht: × 1,3",
          "Soll abnehmen: × 1,0, gerechnet mit dem Zielgewicht",
          "Senior, weniger aktiv: × 1,4",
          "Trächtig, letzte drei Wochen: × 3,0",
          "Säugt einen Wurf: × 4,0"
        ]
      },
      {
        "h": "Den Hund prüfen, nicht den Rechner",
        "p": [
          "Die Zahl oben ist ein Ausgangspunkt. Entscheidend ist die Körperkondition, die Sie etwa alle zwei Wochen mit den Händen beurteilen.",
          "Einen Hund schlank zu halten ist das Wirksamste, was Halter selbst in der Hand haben. Hunde, die ihr Leben lang schlank gehalten werden, bleiben länger beweglich und brauchen wegen Gelenkproblemen weniger Behandlung als Wurfgeschwister, die mehr Futter bekommen.",
          "Körperkonditions-Skala von 1 bis 9:"
        ],
        "list": [
          "1–3, zu dünn: Rippen, Wirbelsäule und Hüftknochen schon von Weitem sichtbar, keine Fettauflage. Mehr füttern und die Tierarztpraxis aufsuchen.",
          "4–5, ideal: Rippen unter einer dünnen Fettschicht leicht zu ertasten, Taille von oben sichtbar, Bauch von der Seite gesehen hochgezogen.",
          "6–7, übergewichtig: Rippen schwer zu ertasten, Taille kaum sichtbar, Fett über der Wirbelsäule und am Schwanzansatz. Die Ration um 10 % verringern und nach einem Monat neu beurteilen.",
          "8–9, adipös: Rippen nicht tastbar, deutliche Fettpolster, keine Taille. Braucht einen tierärztlich begleiteten Plan, keine Crash-Diät."
        ]
      }
    ],
    sources: [
      {
        "label": "Quellen: Merck Veterinary Manual, täglicher Erhaltungsenergiebedarf von Hund und Katze",
        "href": "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"
      },
      {
        "label": "Ernährungsleitlinien der AAHA (2021)",
        "href": "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf"
      }
    ],
    faqs: [
      {
        "q": "Wie viele Kalorien braucht mein Hund am Tag?",
        "a": "Ausgangspunkt ist der Ruheenergiebedarf: 70 × (Körpergewicht in kg) hoch 0,75. Diesen Wert multiplizieren Sie mit einem Faktor für Lebensphase und Aktivität: etwa 1,6 für einen kastrierten erwachsenen Hund, 1,8 für einen unkastrierten, 2,0 für einen wachsenden Welpen über vier Monaten und 3,0 für einen jüngeren. Der Rechner oben erledigt das und rechnet das Ergebnis in Gramm des Futters um, das Sie tatsächlich füttern."
      },
      {
        "q": "Warum weicht das von der Fütterungsempfehlung auf dem Sack ab?",
        "a": "Die Angaben auf dem Sack sind breite Spannen für einen Durchschnittshund und fallen eher großzügig aus. Außerdem können sie nicht wissen, ob Ihr Hund kastriert, alt oder ein Arbeitshund ist oder den ganzen Tag auf dem Sofa liegt, und all das verändert den Bedarf erheblich. Nutzen Sie den Sack zur groben Kontrolle und die Körperkondition Ihres Hundes als eigentlichen Maßstab."
      },
      {
        "q": "Sollte ich einmal oder zweimal am Tag füttern?",
        "a": "Zwei Mahlzeiten am Tag passen für die meisten erwachsenen Hunde und verteilen die Belastung für die Verdauung. Welpen brauchen häufigere Mahlzeiten, unter vier Monaten drei bis vier am Tag. Es gibt Hinweise darauf, dass Rassen mit tiefem Brustkorb wegen des Risikos einer Magendrehung von kleineren, häufigeren Mahlzeiten und von Ruhe direkt nach dem Fressen profitieren."
      },
      {
        "q": "Mein Hund ist übergewichtig. Wie schnell sollte er abnehmen?",
        "a": "Langsam und mit tierärztlicher Begleitung. Ein übliches Ziel sind 1–2 % des Körpergewichts pro Woche. Rechnen Sie mit dem Zielgewicht statt mit dem aktuellen Gewicht, und lassen Sie das Ziel von der Tierarztpraxis bestätigen: Starkes Übergewicht geht oft mit Erkrankungen einher, die den Plan verändern. Crash-Diäten sind gefährlich."
      },
      {
        "q": "Zählen Leckerlis mit?",
        "a": "Ja, und sie sind der übliche Grund, warum ein sorgfältiger Fütterungsplan scheitert. Die gängige Empfehlung lautet, dass Leckerlis höchstens 10 % der Tageskalorien ausmachen und die Hauptmahlzeit entsprechend verringert wird. Ein einziger großer Kausnack für die Zahnpflege kann über 100 kcal haben, ein spürbarer Teil des Tagesbedarfs eines kleinen Hundes."
      },
      {
        "q": "Woran erkenne ich, ob die Berechnung für meinen Hund stimmt?",
        "a": "Füttern Sie die Menge zwei bis drei Wochen lang und prüfen Sie dann die Körperkondition, nicht nur die Waage. Sie sollten die Rippen unter einer dünnen Schicht leicht ertasten, von oben eine Taille sehen und von der Seite einen hochgezogenen Bauch erkennen können. Wenn nicht, passen Sie die Menge um etwa 10 % an und beurteilen Sie nach weiteren zwei Wochen erneut."
      }
    ],
  },

  chocolate: {
    slug: 'schokolade-hund-rechner',
    title: 'Hund hat Schokolade gefressen: Giftigkeitsrechner',
    description:
      'Berechnen Sie, ob die Menge Schokolade, die Ihr Hund gefressen hat, gefährlich ist – nach Schokoladensorte, Menge und Körpergewicht. Dazu: was bei Weintrauben und Rosinen zu tun ist, für die es keine sichere Menge gibt.',
    h1: 'Ihr Hund hat Schokolade gefressen. Wie ernst ist es?',
    lede: 'Das Risiko hängt von der Sorte, der Menge und dem Gewicht des Hundes ab: Einmal an weißer Schokolade lecken und ein Stück Backschokolade sind nicht dasselbe.',
    short: 'Schokolade und Trauben',
    callFirst: 'Wenn es gerade passiert ist: Rufen Sie zuerst Ihre Tierarztpraxis oder den tierärztlichen Notdienst an und rechnen Sie danach. Die Behandlung wirkt in den ersten zwei Stunden am besten.',
    weightLabel: 'Gewicht des Hundes (kg)',
    typeLabel: 'Schokoladensorte',
    types: {
      white: { label: 'Weiße Schokolade', note: 'Enthält kaum Theobromin. Fett und Zucker können trotzdem Magen-Darm-Beschwerden oder in großen Mengen eine Bauchspeicheldrüsenentzündung auslösen.' },
      milk: { label: 'Vollmilchschokolade', note: 'Der häufigste Fall: Tafeln, Pralinen und die meisten gemischten Schachteln.' },
      dark: { label: 'Zartbitter, bis 50 % Kakao', note: 'Mehr als dreimal so stark wie Vollmilchschokolade. Wenn Sie keine Prozentangabe finden, wählen Sie 51–70 %.' },
      'dark-70': { label: 'Zartbitter, 51–70 % Kakao', note: 'Fast fünfmal so stark wie Vollmilchschokolade.' },
      'extra-dark': { label: 'Edelbitter, 71–85 % Kakao', note: 'Fast sechsmal so stark wie Vollmilchschokolade.' },
      baking: { label: 'Ungesüßt (Backen) oder über 85 %', note: 'Eine der gefährlichsten Formen. Schon ein Stück ist für einen kleinen Hund eine ernste Dosis.' },
      'cocoa-powder': { label: 'Kakaopulver', note: 'Die am höchsten konzentrierte gängige Form.' },
      'cocoa-mulch': { label: 'Kakaoschalen-Mulch', note: 'Gartenmulch aus Kakaoschalen. Der Gehalt schwankt je nach Produkt um mehr als das Zehnfache; gerechnet wird mit dem höchsten veröffentlichten Wert.' },
    },
    amountLabel: 'Gefressene Menge (g)',
    amountHint: 'Eine normale Tafel wiegt 100 g. Im Zweifel lieber zu hoch schätzen.',
    dose: 'Dosis',
    doseUnit: 'mg Methylxanthine pro kg',
    total: 'Insgesamt aufgenommen',
    totalUnit: 'mg Theobromin und Koffein',
    signsStart: 'Symptome beginnen meist',
    signsStartValue: 'nach 6–12 Std.',
    whatToDo: 'Was zu tun ist',
    watchFor: 'Worauf Sie achten sollten',
    levels: {
      monitor: {
        headline: 'Unter der Dosis, die üblicherweise zu einer Vergiftung führt – rufen Sie trotzdem die Tierarztpraxis an',
        expected: 'Dosen unter etwa 20 mg/kg gehen in der Regel nicht mit Vergiftungszeichen einher. Fett und Zucker können dennoch Erbrechen, Durchfall oder in größeren Mengen eine Bauchspeicheldrüsenentzündung verursachen.',
        action: 'Rufen Sie Ihre Tierarztpraxis an und nennen Sie Sorte, Menge und das Gewicht Ihres Hundes. Vielleicht rät sie nur zum Beobachten zu Hause – aber diese Entscheidung trifft die Praxis, nicht ein Rechner.',
        signs: ['Erbrechen', 'Durchfall', 'Durst', 'Unruhe'],
      },
      concerning: {
        headline: 'Genug, um Magen-Darm-Beschwerden und Unruhe zu erwarten',
        expected: 'Dosen ab etwa 20 mg/kg gehen mit Erbrechen, Durchfall, vermehrtem Durst und Unruhe einher.',
        action: 'Rufen Sie jetzt Ihre Tierarztpraxis oder den Notdienst an. Wurde die Schokolade in den letzten Stunden gefressen, wird man eventuell Erbrechen auslösen wollen – je früher, desto besser.',
        signs: ['Erbrechen', 'Durchfall', 'Starker Durst', 'Unruhe oder Überdrehtheit', 'Hecheln'],
      },
      serious: {
        headline: 'Im Bereich, der mit Wirkungen auf das Herz verbunden ist – als dringend behandeln',
        expected: 'Ab etwa 40 mg/kg sind Wirkungen auf das Herz wahrscheinlich: Herzrasen, Rhythmusstörungen und erhöhter Blutdruck.',
        action: 'Rufen Sie jetzt die Tierarztpraxis an und kündigen Sie an, dass Sie kommen. Warten Sie nicht ab, ob Symptome auftreten.',
        signs: ['Herzrasen', 'Herzrhythmusstörungen', 'Zittern', 'Starke Unruhe', 'Erbrechen und Durchfall'],
      },
      critical: {
        headline: 'Im Bereich, der mit Krampfanfällen verbunden ist. Das ist ein Notfall',
        expected: 'Ab etwa 60 mg/kg werden Krampfanfälle und lebensbedrohliche Herzrhythmusstörungen beschrieben. Dosen in dieser Höhe verliefen bereits tödlich.',
        action: 'Das ist ein Notfall. Fahren Sie sofort zu einer Tierarztpraxis oder Tierklinik und rufen Sie unterwegs an, damit man sich vorbereiten kann.',
        signs: ['Krampfanfälle', 'Kollaps', 'Gefährliche Herzrhythmusstörungen', 'Muskelstarre', 'Erhöhte Körpertemperatur'],
      },
    },
    grapes: {
      title: 'Weintrauben und Rosinen: kein Rechner',
      headline: 'Jede Menge gilt als Notfall. Rufen Sie jetzt Ihre Tierarztpraxis an.',
      explanation: 'Für Weintrauben, Rosinen, Sultaninen und Korinthen ist bei Hunden keine sichere Menge bekannt. Anders als bei Schokolade hängt die Giftigkeit nicht verlässlich von der Menge ab: Manche Hunde fressen viele ohne Folgen, andere erleiden schon nach wenigen ein akutes Nierenversagen. Weil sich vorher nicht sagen lässt, zu welcher Gruppe Ihr Hund gehört, lautet der tierärztliche Rat, jede Aufnahme als möglicherweise ernst zu behandeln.',
      action: 'Rufen Sie sofort Ihre Tierarztpraxis an, unabhängig von der Menge. Liegt die Aufnahme noch nicht lange zurück, wird man meist Erbrechen auslösen und eine Infusion legen – das wirkt deutlich besser, bevor ein Nierenschaden beginnt.',
      signs: ['Erbrechen oder Durchfall, meist innerhalb von 12 Stunden', 'Teilnahmslosigkeit, Schwäche oder ungewohnte Ruhe', 'Appetitlosigkeit', 'Mehr Trinken oder Urinieren als sonst – oder gar kein Urin', 'Bauchschmerzen'],
      timeline: 'Erbrechen tritt oft nach 6–12 Stunden auf. Anzeichen eines Nierenschadens können 24–72 Stunden auf sich warten lassen, und dann ist die Behandlung deutlich schwieriger. Ein Hund, der am selben Abend gesund wirkt, ist noch nicht außer Gefahr.',
    },
    intro: [
      'Die Giftigkeit von Schokolade richtet sich nach den Methylxanthinen (Theobromin und Koffein) pro Kilogramm Körpergewicht. Symptome beginnen meist ab etwa 20 mg/kg, Wirkungen auf das Herz ab etwa 40 mg/kg und Krampfanfälle ab etwa 60 mg/kg.',
      'Der Gehalt schwankt enorm zwischen den Produkten: Kakaopulver enthält mehrere hundert Mal so viele Methylxanthine wie weiße Schokolade. Die Werte sind Schätzungen, und wer eine halb leere Schachtel nach Augenmaß bewertet, kann nicht genau sein. Nehmen Sie das Ergebnis als Orientierung und rufen Sie die Tierarztpraxis an.',
    ],
    sections: [
      {
        "h": "Warum die Sorte mehr zählt als die Menge",
        "p": [
          "Hunde bauen Theobromin viel langsamer ab als Menschen: Seine Halbwertszeit beträgt beim Hund etwa 17 Stunden. Deshalb sind die Wirkungen stärker und halten länger an, und deshalb kann ein Hund mehr als einen Tag lang unterstützende Behandlung brauchen.",
          "Der Gehalt schwankt zwischen den Produkten enorm, und diese Schwankung überlagert alles andere. Jeder Wert für Zartbitterschokolade gilt für das obere Ende seiner Spanne, damit eine Tafel nicht schwächer eingestuft wird, als sie ist. Der tatsächliche Gehalt schwankt trotzdem zwischen Produkten und Chargen. Ein Grund mehr, das Ergebnis als Orientierung zu nehmen und die Tierarztpraxis anzurufen, statt selbst eine Diagnose zu stellen.",
          "Die Dosen, der Gehalt der einzelnen Sorten und die Schätzung einer Zartbitterschokolade anhand ihres Kakaoanteils folgen dem Merck Veterinary Manual. Es warnt, dass schwere Symptome und Todesfälle auch bei niedrigeren Dosen als dem üblichen tödlichen Bereich vorkommen können.",
          "Theobromin und Koffein pro Gramm, nach Sorte:"
        ],
        "list": [
          "Weiße Schokolade: 0,04 mg/g",
          "Vollmilchschokolade: 2,3 mg/g",
          "Zartbitter, bis 50 % Kakao: 7,8 mg/g",
          "Zartbitter, 51–70 % Kakao: 10,9 mg/g",
          "Edelbitter, 71–85 % Kakao: 13,2 mg/g",
          "Ungesüßt (Backen) oder über 85 %: 15,5 mg/g",
          "Kakaopulver: 28,5 mg/g",
          "Kakaoschalen-Mulch: 29,8 mg/g"
        ]
      },
      {
        "h": "Was die Dosisbereiche bedeuten",
        "p": [
          "Das sind Schwellen für einen typischen gesunden erwachsenen Hund. Ein Welpe, ein älterer Hund oder ein Hund mit einer Herzerkrankung kann schon bei einer niedrigeren Dosis reagieren. Verstehen Sie die Bereiche als Orientierung, nicht als Freibrief.",
          "Was mit den einzelnen Dosen im Allgemeinen verbunden ist:"
        ],
        "list": [
          "Unter 20 mg/kg: Vergiftungszeichen unwahrscheinlich. Fett und Zucker können trotzdem Erbrechen oder Durchfall verursachen.",
          "20–40 mg/kg: Erbrechen, Durchfall, Durst, Unruhe.",
          "40–60 mg/kg: Herzrasen, Herzrhythmusstörungen, Zittern.",
          "Über 60 mg/kg: Krampfanfälle und lebensbedrohliche Herzrhythmusstörungen. Dosen in dieser Höhe verliefen bereits tödlich."
        ]
      },
      {
        "h": "Weitere Gefahren, die Sie kennen sollten",
        "list": [
          "Xylit (Birkenzucker): in zuckerfreiem Kaugummi, manchen Erdnussbuttersorten und Backwaren. Führt zu einem gefährlichen Abfall des Blutzuckers und zu Leberversagen. Schon in winzigen Mengen extrem giftig: Behandeln Sie es als Notfall.",
          "Zwiebeln, Knoblauch, Lauch und Schnittlauch: schädigen die roten Blutkörperchen. Gekocht, roh oder als Pulver, alles zählt, und Symptome können erst nach Tagen auftreten.",
          "Macadamianüsse: verursachen Schwäche, Zittern und Fieber, meist innerhalb von 12 Stunden.",
          "Alkohol und roher Brotteig: Der Teig gärt im Magen und bildet dabei Alkohol. Beides kann lebensbedrohlich sein.",
          "Ibuprofen, Paracetamol und andere Schmerzmittel für Menschen: Geben Sie einem Hund niemals Schmerzmittel für Menschen. Sie verursachen Magengeschwüre sowie Nieren- oder Leberversagen."
        ]
      }
    ],
    sources: [
      {
        "label": "Quellen: Merck Veterinary Manual, Schokoladenvergiftung bei Tieren",
        "href": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      }
    ],
    faqs: [
      {
        "q": "Wie viel Schokolade ist für einen Hund giftig?",
        "a": "Das hängt viel stärker von der Sorte ab als von der Menge. Maßgeblich sind die Methylxanthine, also Theobromin und Koffein, pro Kilogramm Körpergewicht. Symptome beginnen meist ab etwa 20 mg/kg, Wirkungen auf das Herz ab etwa 40 mg/kg und Krampfanfälle ab etwa 60 mg/kg. Kakaopulver ist fast dreizehnmal so stark wie Vollmilchschokolade, eine Zartbitterschokolade mit 70 % fast fünfmal so stark. Dieselbe Menge kann also eine Magenverstimmung oder einen Notfall bedeuten."
      },
      {
        "q": "Wie viel Schokolade ist für einen 9 kg schweren Hund gefährlich?",
        "a": "Bei einem Hund mit 9 kg können Vergiftungszeichen nach etwa 79 g Vollmilchschokolade beginnen, bei ungesüßter Backschokolade aber schon nach etwa 11 g. Rufen Sie unabhängig von der Menge Ihre Tierarztpraxis an: Produkte sind verschieden, und manche Hunde reagieren schon auf weniger."
      },
      {
        "q": "Mein Hund hat Schokolade gefressen, wirkt aber normal. Muss ich trotzdem anrufen?",
        "a": "Ja. Symptome zeigen sich oft erst nach 6 bis 12 Stunden, und die Behandlung wirkt viel besser, bevor sie beginnen. Erbrechen auszulösen bringt in den ersten ein, zwei Stunden am meisten, auch wenn Tierärzte es manchmal noch einige Stunden später tun. Wer abwartet, was passiert, verschenkt also womöglich die einfachste Behandlung. Der erste Anruf sollte Ihrer eigenen Tierarztpraxis gelten."
      },
      {
        "q": "Wie schnell zeigt sich eine Schokoladenvergiftung?",
        "a": "Meist nach 6 bis 12 Stunden, manchmal aber schon nach etwa 2. Hunde bauen Theobromin langsam ab, die Halbwertszeit liegt bei rund 17 Stunden. In schweren Fällen können die Symptome deshalb bis zu 72 Stunden anhalten."
      },
      {
        "q": "Wie viele Weintrauben sind für einen Hund gefährlich?",
        "a": "Eine sichere Anzahl ist nicht bekannt, und darin unterscheiden sich Trauben wirklich von Schokolade. Manche Hunde fressen große Mengen ohne Folgen, andere erleiden schon nach wenigen ein akutes Nierenversagen. Das Merck Veterinary Manual warnt, dass mehr als eine Weintraube oder Rosine pro 4,5 kg Körpergewicht ausreichen kann. Weil niemand vorher sagen kann, zu welcher Gruppe Ihr Hund gehört, ist es am sichersten, jede Aufnahme von Weintrauben, Rosinen, Sultaninen oder Korinthen als Notfall zu behandeln und sofort anzurufen."
      },
      {
        "q": "Soll ich meinen Hund erbrechen lassen?",
        "a": "Nur wenn Ihre Tierarztpraxis oder ein tierärztlicher Notdienst Sie dazu anweist. In mehreren Situationen ist es falsch, Erbrechen auszulösen, etwa wenn der Hund schon krank wirkt oder zittert oder wenn eine ätzende Substanz im Spiel ist, und Hausmittel wie Salz können selbst gefährlich sein. Rufen Sie zuerst an: Dort sagt man Ihnen, ob und wie Sie es tun sollten."
      },
      {
        "q": "Ist weiße Schokolade ungefährlich?",
        "a": "Sie enthält kaum Theobromin, eine Methylxanthin-Vergiftung ist daher unwahrscheinlich. Ungefährlich ist sie deshalb noch nicht: Fett und Zucker können deutliche Magen-Darm-Beschwerden verursachen und in größeren Mengen eine Bauchspeicheldrüsenentzündung, die für sich genommen ernst ist. Verpackung und Alufolie bringen zusätzlich die Gefahr eines Darmverschlusses mit sich."
      }
    ],
  },

  pregnancy: {
    slug: 'traechtigkeitsrechner-hund',
    title: 'Trächtigkeitsrechner für Hunde: Wurftermin und Kalender',
    description:
      'Berechnen Sie den voraussichtlichen Wurftermin Ihrer Hündin ab Deckakt, Eisprung oder LH-Anstieg – mit Geburtsfenster und einem Kalender der Trächtigkeit samt Tierarztterminen.',
    h1: 'Wann kommen die Welpen?',
    lede: 'Die Trächtigkeit der Hündin dauert etwa 63 Tage – gerechnet ab dem Eisprung, nicht ab dem Deckakt. Dieser Unterschied erklärt, warum so viele Würfe „zu früh“ kommen.',
    short: 'Wurftermin',
    dateLabel: 'Datum',
    basisLabel: 'Das Datum ist',
    bases: {
      mating: { label: 'Erster Deckakt', description: 'Der übliche Ausgangspunkt und der ungenaueste: Spermien überleben mehrere Tage, die Befruchtung kann also Tage nach dem Deckakt stattfinden.' },
      ovulation: { label: 'Eisprung (Progesteron-bestimmt)', description: 'Wenn Ihre Tierarztpraxis den Eisprung per Progesterontest bestimmt hat, ist dies die genaue Angabe – meist auf ein bis zwei Tage.' },
      'lh-surge': { label: 'LH-Anstieg', description: 'Der Eisprung folgt etwa zwei Tage nach dem LH-Anstieg, die Geburt also rund 65 Tage danach.' },
    },
    due: 'Voraussichtlicher Wurftermin',
    window: 'Geburtsfenster',
    dayOf: 'Trächtigkeitstag',
    daysToGo: 'Verbleibende Tage',
    timelineTitle: 'Kalender der Trächtigkeit',
    dayWord: 'Tag',
    vetBadge: 'Tierarzt',
    milestones: [
      { title: 'Ausgangspunkt', detail: 'Tag null dieser Berechnung.' },
      { title: 'Befruchtung abgeschlossen', detail: 'Die Embryonen wandern in die Gebärmutter. Noch ist nichts zu sehen, und die Hündin wirkt völlig normal.' },
      { title: 'Einnistung', detail: 'Die Embryonen nisten sich in der Gebärmutterwand ein. Manche Hündinnen fressen um diese Zeit schlechter.' },
      { title: 'Übelkeit möglich', detail: 'Ein paar Tage mit weniger Appetit oder Übelkeit sind häufig und gehen meist schnell vorbei.' },
      { title: 'Ultraschall kann die Trächtigkeit bestätigen', detail: 'Ab etwa Tag 25 kann ein Ultraschall die Trächtigkeit bestätigen und Herzschläge zeigen. Die Welpen lassen sich damit nicht zuverlässig zählen. Ist nichts zu sehen, fragen Sie nach einer Wiederholung eine Woche später.' },
      { title: 'Der Appetit steigt', detail: 'Der Energiebedarf beginnt zu steigen. Die meisten Tierärzte raten jetzt zu Welpen- oder Hochenergiefutter in kleineren, häufigeren Mahlzeiten. Kein Welpenfutter für große Rassen: Dessen Kalziumverhältnis passt nicht für sie.' },
      { title: 'Röntgen kann die Welpen zählen', detail: 'Die Skelette werden ab etwa Tag 45 sichtbar, am zuverlässigsten ist die Zählung aber ab Tag 55. Vereinbaren Sie rechtzeitig einen Termin. Die Zahl zu kennen ist bei der Geburt wichtig – sie zeigt, wann die Hündin fertig ist.' },
      { title: 'Wurfkiste vorbereiten', detail: 'Stellen Sie sie jetzt auf und lassen Sie die Hündin darin schlafen, damit sie ihr vertraut ist, wenn die Geburt beginnt.' },
      { title: 'Mit dem Temperaturmessen beginnen', detail: 'Zweimal täglich. Normal sind etwa 37,8–39,2 °C. Sie achten auf einen Abfall unter 37,2 °C, der meist 8–24 Stunden vor dem ersten Welpen eintritt. Er ist kurz und leicht zu übersehen.' },
      { title: 'Das Geburtsfenster öffnet sich', detail: 'Ab jetzt sollte die Hündin nicht mehr lange allein bleiben. Beginnt die Geburt vor diesem Datum, rufen Sie die Tierarztpraxis an: Die Welpen könnten zu früh kommen.' },
      { title: 'Voraussichtlicher Wurftermin', detail: 'Der Durchschnitt. Völlig normale Geburten finden davor und danach statt.' },
      { title: 'Das Geburtsfenster schließt sich', detail: 'Hat sie bis jetzt nicht geworfen, rufen Sie Ihre Tierarztpraxis an, auch wenn es ihr gut zu gehen scheint. Warten Sie nicht bis zu diesem Datum, wenn die Temperatur vor 24 Stunden gefallen ist und die Geburt nicht begonnen hat.' },
    ],
    redFlagsTitle: 'Rufen Sie während der Geburt die Tierarztpraxis an, wenn',
    redFlags: [
      'starke Wehen 30 Minuten andauern, ohne dass ein Welpe kommt',
      'mehr als 2 Stunden zwischen zwei Welpen vergehen und weitere erwartet werden',
      'mehr als 24 Stunden nach dem Temperaturabfall keine Wehen einsetzen',
      'sie länger als 24 Stunden unruhig ist, hechelt oder ein Nest baut, ohne zu pressen',
      'vor dem ersten Welpen grüner oder schwarzer Ausfluss auftritt',
      'frische Blutungen oder deutliche Schmerzen und Not auftreten',
      'Tag 65 nach dem Eisprung oder Tag 70 nach dem Deckakt ohne Anzeichen der Geburt überschritten ist',
    ],
    intro: [
      'Ab dem Eisprung gerechnet ist die Trächtigkeit der Hündin sehr konstant: 63 Tage, plus oder minus ein bis zwei. Ab dem Deckakt gerechnet schwankt sie viel stärker, zwischen 56 und 70 Tagen, weil die Hündin schon Tage vor dem Eisprung gedeckt werden kann.',
      'Deshalb zeigt der Rechner ein Fenster und keinen einzelnen Tag – und deshalb ist das Fenster enger, wenn das Datum aus einem Progesterontest stammt.',
    ],
    sections: [
      {
        "h": "Warum das Deckdatum in die Irre führt",
        "p": [
          "Weil die Trächtigkeit ab dem Deckakt gerechnet so stark zu schwanken scheint, schließen viele Züchter, dass manche Würfe einfach zu früh kommen.",
          "Meist stimmt das nicht. Spermien können bis zu einer Woche im Fortpflanzungstrakt befruchtungsfähig bleiben, und eine Hündin kann mehrere Tage vor ihrem Eisprung gedeckt werden. Ein Wurf, der „an Tag 58“ nach dem Deckakt kommt, liegt sehr oft genau 63 Tage nach einem Eisprung, den niemand gemessen hat. Deshalb lohnt sich die Bestimmung per Progesterontest, wenn es auf das Datum ankommt."
        ]
      },
      {
        "h": "Die drei Phasen der Geburt",
        "sub": [
          {
            "h": "Erste Phase: meist 6–24 Stunden",
            "p": [
              "Unruhe, Hecheln, Zittern, Nestbau, Futterverweigerung, manchmal Erbrechen. Der Muttermund öffnet sich, Wehen sind noch nicht zu sehen. Dauert das länger als 24 Stunden, ohne dass die Hündin presst, rufen Sie Ihre Tierarztpraxis an."
            ]
          },
          {
            "h": "Zweite Phase: die Geburt der Welpen",
            "p": [
              "Sichtbares Pressen, und meist kommt innerhalb von 30 Minuten nach seinem Beginn ein Welpe. Die weiteren Welpen folgen im Abstand von wenigen Minuten bis zu zwei Stunden. Viele kommen mit dem Hinterteil zuerst, was bei Hunden normal ist. Nach dreißig Minuten starkem Pressen ohne Welpe sollten Sie anrufen."
            ]
          },
          {
            "h": "Dritte Phase: die Nachgeburten",
            "p": [
              "Zu jedem Welpen gehört eine Plazenta. Sie kommt zwischen den folgenden Geburten oder innerhalb von etwa einem Tag. Mütter fressen sie oft, deshalb geht die Zählung häufig nicht auf. Rufen Sie die Tierarztpraxis an, wenn der Ausfluss in den folgenden Tagen übel riecht oder stärker wird oder wenn die Hündin krank wirkt."
            ]
          }
        ]
      },
      {
        "h": "Vorbereitet sein",
        "p": [
          "Notieren Sie sich vor dem Wurftermin die Notfallnummer Ihrer Tierarztpraxis für die Zeit außerhalb der Sprechstunden und die Adresse der nächsten Tierklinik mit Notdienst. Würfe kommen selten zu einer günstigen Uhrzeit, und um drei Uhr nachts, wenn die Hündin in Not ist, möchten Sie nicht erst nach einer Nummer suchen."
        ]
      }
    ],
    sources: [
      {
        "label": "Quellen: Merck Veterinary Manual, Geburt bei Hündin und Katze",
        "href": "https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens"
      },
      {
        "label": "Cornell, normaler Geburtsverlauf beim Hund",
        "href": "https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/normal-whelping-process"
      }
    ],
    faqs: [
      {
        "q": "Wie lange ist eine Hündin trächtig?",
        "a": "Etwa 63 Tage ab dem Eisprung, und dieser Wert ist bemerkenswert konstant. Ab dem Deckdatum wirkt er viel variabler, etwa 56 bis 70 Tage. Das liegt daran, dass Spermien bis zu einer Woche im Fortpflanzungstrakt überleben können, die Befruchtung also Tage nach dem Deckakt stattfinden kann. Hat Ihre Tierarztpraxis den Eisprung per Progesterontest bestimmt, stimmen die 63 Tage auf ein bis zwei Tage genau."
      },
      {
        "q": "Ab wann kann die Tierarztpraxis die Trächtigkeit bestätigen?",
        "a": "Ein Ultraschall ab etwa Tag 25 bestätigt die Trächtigkeit und zeigt die Herzschläge, zum Zählen der Welpen ist er aber unzuverlässig. Ein Bluttest auf Relaxin funktioniert ab etwa Tag 22–27; ein negatives Ergebnis sollte eine Woche später wiederholt werden. Um zu wissen, wie viele Welpen zu erwarten sind, braucht es ein Röntgenbild: Die Skelette werden ab etwa Tag 45 sichtbar, am zuverlässigsten ist die Zählung ab Tag 55."
      },
      {
        "q": "Warum ist die Zahl der Welpen wichtig?",
        "a": "Weil sie zeigt, wann die Geburt vorbei ist. Ohne sie kann eine Hündin, die vier Welpen geboren hat und einen fünften noch im Bauch trägt, so aussehen, als ruhe sie sich nur aus. Die Zahl zu kennen entscheidet darüber, ob Sie die Tierarztpraxis im richtigen Moment anrufen oder es zu spät merken."
      },
      {
        "q": "Was bedeutet der Temperaturabfall?",
        "a": "Die normale Körpertemperatur eines Hundes liegt bei etwa 37,8–39,2 °C. Meist fällt sie 8 bis 24 Stunden vor dem ersten Welpen unter 37,2 °C, weil der Progesteronspiegel sinkt. Messen Sie ab dem Datum im Kalender oben zweimal täglich. Der Abfall ist kurz und leicht zu übersehen, die Geburt kann also beginnen, ohne dass Sie ihn bemerkt haben. Ist die Temperatur gefallen und hat die Geburt nach 24 Stunden nicht begonnen, rufen Sie Ihre Tierarztpraxis an."
      },
      {
        "q": "Woran erkenne ich, dass etwas schiefläuft?",
        "a": "Starke Wehen über 30 Minuten ohne Welpe, mehr als zwei Stunden zwischen zwei Welpen, wenn noch weitere erwartet werden, grüner oder schwarzer Ausfluss vor dem ersten Welpen oder das Überschreiten von Tag 65 nach dem Eisprung (Tag 70 nach dem Deckakt): Jedes davon ist ein Grund anzurufen. Probleme bei der Geburt verschlimmern sich schnell, und Tierärzte hören viel lieber früh von Ihnen."
      },
      {
        "q": "Sollte sie mehr fressen?",
        "a": "In den ersten fünf Wochen kaum; frühes Überfüttern hilft nicht. Etwa ab der sechsten Woche steigt der Bedarf steil an, und die meisten Tierärzte raten dann zu Welpen- oder Hochenergiefutter in kleineren, häufigeren Mahlzeiten, weil für einen vollen Magen immer weniger Platz bleibt. Meiden Sie Welpenfutter für große Rassen, dessen Kalziumverhältnis für eine trächtige Hündin nicht passt. Die anschließende Säugezeit bringt dann den höchsten Energiebedarf ihres Lebens."
      }
    ],
  },
};
