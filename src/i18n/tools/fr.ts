import type { LocaleStrings } from './types';

export const fr: LocaleStrings = {
  code: 'fr',
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  dir: 'ltr',
  name: 'Français',

  common: {
    home: 'Accueil',
    englishVersion: 'Version complète en anglais',
    moreTools: 'Autres calculateurs',
    faqTitle: 'Questions fréquentes',
    medical:
      "Ces informations sont générales et ne remplacent pas un avis vétérinaire. Le calculateur ne peut pas examiner votre chien et ne connaît pas ses antécédents. En cas de doute, parlez-en à votre vétérinaire.",
    aboutSite: "PawLabs est une encyclopédie indépendante des races de chiens. Le reste du site est en anglais.",
    about: 'À propos',
    privacy: 'Confidentialité',
    contact: 'Contact',
    inEnglish: 'en anglais',
  },

  age: {
    slug: 'calculateur-age-chien',
    title: "Calculateur d'âge du chien : années de chien en années humaines selon la taille",
    description:
      "Convertissez l'âge de votre chien en années humaines en tenant compte de sa taille. La règle « multiplier par sept » est fausse : un chien mûrit très vite au début, puis vieillit plus ou moins vite selon son gabarit.",
    h1: 'Quel âge a votre chien en années humaines ?',
    lede: "La règle « multiplier par sept » est doublement fausse : un chien vieillit plus vite pendant ses deux premières années, puis à un rythme qui dépend de sa taille.",
    short: 'Âge du chien',
    ageLabel: 'Âge du chien (années)',
    sizeLabel: 'Taille adulte',
    sizes: {
      small: "Petit (jusqu'à 9 kg)",
      medium: 'Moyen (10–23 kg)',
      large: 'Grand (24–45 kg)',
      giant: 'Géant (plus de 45 kg)',
    },
    humanYears: 'En années humaines',
    stageLabel: 'Étape de vie',
    stages: {
      puppy: { label: 'Chiot', note: "Encore en pleine croissance. C'est la période des vaccins, de la socialisation et des changements d'un mois sur l'autre." },
      adolescent: { label: 'Adolescent', note: "Presque adulte physiquement, pas encore mentalement. C'est le moment des régressions dans l'éducation et des limites testées." },
      adult: { label: 'Adulte', note: 'Ses meilleures années. Poids stable, caractère posé, visite annuelle.' },
      mature: { label: 'Adulte mûr', note: "L'âge mûr. Surveillez le poids, les dents et toute raideur après l'effort." },
      senior: { label: 'Senior', note: "Senior. On conseille en général deux visites par an, et de signaler tout changement dans la soif, le poids ou le sommeil." },
    },
    tableTitle: 'Années de chien et années humaines pour cette taille',
    colDog: 'Âge du chien',
    colHuman: 'Années humaines',
    intro: [
      "Un chien atteint la maturité d'un adolescent humain au cours de sa première année, et celle d'un jeune adulte au cours de la deuxième. La première année équivaut donc à environ 15 années humaines, et la deuxième à 9 de plus.",
      "Ensuite, chaque année compte différemment selon la taille : environ 4 années humaines pour un petit chien et jusqu'à 7 pour un chien géant. C'est pourquoi un dogue allemand est âgé à 7 ans, et pas encore un chihuahua.",
    ],
    sections: [
      {
        "h": "Pourquoi la règle du « fois sept » persiste, et pourquoi elle est fausse",
        "p": [
          "Le calcul est facile, et c'est là l'essentiel de son attrait. C'est aussi pour cette raison que l'on s'étonne qu'un chien de deux ans ait déjà fini de grandir, qu'il soit pleinement mature et sorti de l'adolescence, ou qu'un vétérinaire qualifie de senior un terre-neuve de sept ans.",
          "Le vieillissement du chien se concentre au début de sa vie. Un chiot atteint la maturité sexuelle en moins d'un an, ce qui prend treize ou quatorze ans à un être humain, et sa taille adulte en un à deux ans. Ensuite, le rythme ralentit puis diffère selon la taille, et c'est précisément ce qu'aucun multiplicateur unique ne peut traduire."
        ]
      },
      {
        "h": "Ce qui change à chaque étape",
        "sub": [
          {
            "h": "Chiot, avant un an",
            "p": [
              "Les vaccins, la période de socialisation et une croissance visible d'une semaine à l'autre. Les chiots de grande race doivent rester minces et éviter les exercices intenses et répétitifs : leurs articulations en croissance sont fragiles, et de solides données montrent que garder minces les chiots de grande race réduit les maladies articulaires plus tard."
            ]
          },
          {
            "h": "Adolescent, de un à deux ans",
            "p": [
              "L'étape qui surprend. Le chien a l'air adulte mais se comporte comme un adolescent : il revient moins bien au rappel, son éducation semble s'être envolée et son assurance vacille. C'est aussi un âge où beaucoup de chiens sont abandonnés. Cela passe."
            ]
          },
          {
            "h": "Adulte",
            "p": [
              "La longue période sans histoire. Le point à surveiller est le poids : dans une étude portant sur 13 millions de chiens aux États-Unis, les chiens obèses ont vécu environ un an et demi de moins que ceux qui avaient un poids idéal, et le poids est une chose que le propriétaire peut maîtriser."
            ]
          },
          {
            "h": "Adulte mûr et senior",
            "p": [
              "Le museau grisonne, le chien se lève plus lentement et montre moins d'entrain pour les longues promenades. Deux visites par an deviennent alors la recommandation habituelle, car à cet âge, une année, c'est long. Les changements dans la soif, l'appétit, le poids ou le sommeil méritent d'être signalés au vétérinaire plutôt que d'être mis sur le compte de « la vieillesse »."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Sources : recommandation de l'American Veterinary Medical Association (AVMA), citée par l'AKC",
        "href": "https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/"
      },
      {
        "label": "rythme du vieillissement selon la taille, PetMD",
        "href": "https://www.petmd.com/dog/general-health/how-old-is-my-dog-in-human-years"
      },
      {
        "label": "espérance de vie : étude de 2023 sur 13 millions de chiens aux États-Unis",
        "href": "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2023.1082102/full"
      }
    ],
    faqs: [
      {
        "q": "Une année de chien équivaut-elle vraiment à sept années humaines ?",
        "a": "Non, et la règle se trompe dans les deux sens. Un chien d'un an n'a pas « sept ans » : il est plus proche de quinze, puisqu'il a atteint sa taille adulte et sa maturité sexuelle, ce qui n'est manifestement pas le cas d'un enfant de sept ans. Ensuite, la règle surestime l'âge des petits chiens et sous-estime celui des races géantes. La règle des sept ans semble avoir été une simplification commerciale grossière, et non une donnée issue de la science vétérinaire."
      },
      {
        "q": "Pourquoi la taille change-t-elle la réponse ?",
        "a": "Les grands chiens vieillissent plus vite après la puberté. Un dogue allemand est considéré comme gériatrique vers six ou sept ans, alors qu'un chihuahua du même âge entre à peine dans l'âge mûr. La raison est encore débattue (une croissance plus rapide semble se payer en lésions cellulaires et en risque de cancer), mais le phénomène lui-même est constant, et c'est pourquoi les tableaux d'âge vétérinaires sont établis par taille."
      },
      {
        "q": "Comment la première année est-elle calculée ?",
        "a": "La première année compte pour environ 15 années humaines et la deuxième pour 9 de plus environ : un chien de deux ans a donc à peu près 24 ans. Ensuite, chaque année de chien ajoute entre 4 et 7 années humaines selon la taille. Ce poids donné aux premières années reflète la rapidité avec laquelle les chiens mûrissent : un chien de neuf mois peut déjà se reproduire."
      },
      {
        "q": "Et la formule logarithmique dont on entend parler ?",
        "a": "Une étude de 2020 a comparé la méthylation de l'ADN chez des labradors et chez l'être humain, et en a tiré la formule âge humain = 16 × ln(âge du chien) + 31. Selon elle, un chien d'un an aurait environ 31 ans, le double du chiffre du tableau, et un chien de douze ans environ 70. Elle reposait surtout sur une seule race et ne tient donc pas compte de la taille. Pour la plupart des propriétaires, le tableau ajusté selon la taille reste l'outil le plus pratique."
      },
      {
        "q": "À partir de quand mon chien est-il senior ?",
        "a": "Cela dépend de sa taille plutôt que d'un âge fixe. Ce calculateur retient environ six ans pour les races géantes, sept pour les grandes, huit pour les moyennes et dix pour les petites. Il n'existe pas d'âge qui fasse consensus : le guide de l'American Veterinary Medical Association (AVMA) le place plus tôt, à cinq ou six ans pour les grandes races et à sept ans pour les petits chiens, tandis que de nombreux vétérinaires retiennent le dernier quart de l'espérance de vie attendue du chien. La plupart des vétérinaires conseillent alors de passer à deux visites par an, car les problèmes qui apparaissent entre deux visites annuelles se soignent mieux lorsqu'ils sont détectés tôt."
      }
    ],
  },

  puppy: {
    slug: 'calculateur-poids-chiot',
    title: 'Quel poids fera mon chiot adulte ? Calculateur de poids',
    description:
      "Estimez le poids adulte de votre chiot à partir de son poids et de son âge actuels. À chaque âge, un chiot a atteint une part prévisible de son poids adulte, selon la taille qu'il aura.",
    h1: 'Quel poids fera votre chiot à l’âge adulte ?',
    lede: "À chaque âge, un chiot a atteint une part prévisible de son poids adulte, et cette part dépend de la taille qu'il aura. Indiquez ce qu'il pèse aujourd'hui.",
    short: 'Poids du chiot',
    weightLabel: 'Poids actuel (kg)',
    ageLabel: 'Âge (semaines)',
    classLabel: 'Taille adulte attendue',
    classes: {
      toy: "Toy : jusqu'à 5 kg (chihuahua, spitz nain, yorkshire)",
      small: 'Petit : 6–11 kg (beagle, bouledogue français)',
      medium: 'Moyen : 12–25 kg (border collie, cocker)',
      large: 'Grand : 25–45 kg (labrador, berger allemand)',
      giant: 'Géant : plus de 45 kg (dogue allemand, mastiff)',
    },
    adult: 'Poids adulte estimé',
    range: 'Fourchette probable',
    grown: 'Croissance déjà faite',
    weeksLeft: 'Semaines de croissance restantes',
    confidence: {
      low: "Avant 12 semaines, l'estimation est approximative : un petit écart aujourd'hui pèse lourd plus tard.",
      moderate: 'Une estimation raisonnable. Elle sera nettement plus précise vers six mois.',
      good: "L'essentiel de la croissance est fait : cette estimation est fiable.",
    },
    intro: [
      "Les chiens toy ont fini leur croissance vers un an ; les géants mettent environ un an et demi, parfois plus. Le même âge ne veut donc pas dire la même chose : à 16 semaines, un chien toy a atteint un peu plus de la moitié de son poids adulte, un chien géant près de 40 %.",
      "Le résultat est une estimation, toujours accompagnée de sa marge d'erreur. Pour un chiot croisé, choisissez la taille des parents si vous la connaissez ; sinon, votre vétérinaire peut vous orienter.",
    ],
    sections: [
      {
        "h": "Comment l'estimation est calculée",
        "p": [
          "À un âge donné, un chiot a atteint une proportion assez constante de son poids adulte, et cette proportion dépend de la taille qu'il aura. À douze semaines, un chien de race toy a atteint environ 43 % de son poids adulte, un dogue allemand environ 27 %.",
          "Le calcul est donc une division : le poids actuel de votre chiot, divisé par la part du poids adulte typique de son âge et de sa catégorie de taille. La fourchette affichée de part et d'autre s'élargit pour les chiots plus jeunes, car c'est là que se trouve réellement l'incertitude.",
          "Ces proportions proviennent des courbes de croissance des chiots WALTHAM, établies à partir d'environ 50 000 chiens en bonne santé (Salt et collaborateurs, 2017). Le calculateur utilise la courbe médiane, en faisant la moyenne entre mâles et femelles. Les courbes commencent à douze semaines : avant cet âge, le calculateur utilise son propre prolongement de la courbe."
        ]
      },
      {
        "h": "Repères approximatifs selon la taille",
        "p": [
          "Part du poids adulte atteinte à 12 semaines et à 6 mois, et âge de fin de croissance :"
        ],
        "list": [
          "Toy : 43 % à 12 semaines, 77 % à 6 mois ; croissance terminée vers 13 mois.",
          "Petit : 36 % à 12 semaines, 73 % à 6 mois ; croissance terminée vers 15 mois.",
          "Moyen : 32 % à 12 semaines, 71 % à 6 mois ; croissance terminée vers 16 mois.",
          "Grand : 29 % à 12 semaines, 71 % à 6 mois ; croissance terminée vers 17 mois.",
          "Géant : 27 % à 12 semaines, 65 % à 6 mois ; croissance terminée vers 18 mois."
        ]
      },
      {
        "h": "Ce qui compte plus que le chiffre",
        "p": [
          "L'état corporel compte plus que le poids. Un chiot qui grandit bien a des côtes que l'on sent facilement sous une fine couche, et une taille bien visible quand on le regarde de dessus. C'est vrai quoi qu'indique la balance.",
          "Plus vite n'est pas mieux, surtout chez les grandes races. Forcer la croissance avec de la nourriture en plus augmente le risque de troubles articulaires de croissance chez les grands chiens. C'est précisément pour cette raison que les aliments pour chiots de grande race ont une teneur contrôlée en calcium et en énergie.",
          "La croissance n'est pas régulière. Les chiots grandissent par poussées, souvent accompagnées de quelques jours où ils dorment et mangent davantage. Quinze jours sans changement suivis d'un bond, c'est normal."
        ]
      }
    ],
    sources: [
      {
        "label": "Sources : courbes de croissance WALTHAM (Salt et collaborateurs, 2017, PLOS ONE)",
        "href": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064"
      }
    ],
    faqs: [
      {
        "q": "Un calculateur de poids de chiot est-il précis ?",
        "a": "Assez pour choisir la taille d'une caisse de transport, pas assez pour en faire une certitude. Il s'appuie sur des courbes de croissance issues d'une étude portant sur environ 50 000 chiens en bonne santé, mais votre chiot peut grandir plus vite ou plus lentement que le milieu de la courbe. Avant douze semaines, l'estimation est approximative : un chiot de huit semaines ne pèse qu'environ 15 à 30 % de son poids adulte, si bien qu'une petite erreur aujourd'hui se trouve multipliée. Elle s'améliore régulièrement à partir de six mois. Pour un chien croisé dont on ne connaît pas les parents, c'est une supposition, mais en général meilleure qu'une estimation à l'œil."
      },
      {
        "q": "À quel âge un chiot arrête-t-il de grandir ?",
        "a": "Cela dépend de la taille, mais moins qu'on ne le pense. La plupart des chiens, quelle que soit leur taille, ont atteint environ 95 % de leur poids adulte à leur premier anniversaire. Les races toy finissent vers un an, les petites et moyennes races vers 15 ou 16 mois, et les grandes races vers 17 mois. Les races géantes mettent environ 18 mois, et certains chiens continuent de s'étoffer jusqu'à deux ans."
      },
      {
        "q": "Peut-on deviner la taille adulte à la taille des pattes ?",
        "a": "Pas de façon fiable. De grosses pattes chez un jeune chiot laissent bien penser qu'il lui reste de la croissance, et c'est un vrai signal au sens où les chiots de grande race finissent par grandir à la mesure de leurs pattes, mais il reste qualitatif. Le poids rapporté à l'âge, comparé à une courbe de croissance de la bonne catégorie de taille, est bien plus parlant."
      },
      {
        "q": "Mon chiot est au-dessus de l'estimation. Est-ce un problème ?",
        "a": "Pas en soi : chaque chien est différent, et l'estimation est une valeur médiane. L'état corporel compte davantage : vous devez sentir facilement les côtes de votre chiot sous une fine couche, et voir sa taille quand vous le regardez de dessus. Suralimenter un chiot de grande race pour qu'il grandisse plus vite est franchement nuisible et augmente le risque de maladies articulaires de croissance. En cas de doute, demandez à votre vétérinaire."
      },
      {
        "q": "Et si je ne connais pas la race ?",
        "a": "Choisissez la catégorie de taille qui correspond à ce que vous attendez du chien adulte, en vous fondant sur les parents si vous les avez vus. Si vous n'en avez aucune idée, un outil d'identification de race par photo peut suggérer à quelles races votre chiot ressemble, et la fiche de chaque race indique sa fourchette de poids adulte."
      }
    ],
  },

  food: {
    slug: 'calculateur-ration-chien',
    title: 'Calculateur de ration pour chien : quelle quantité de nourriture ?',
    description:
      "Calculez les besoins caloriques quotidiens de votre chien avec la formule utilisée par les vétérinaires, puis convertissez-les en grammes de ses croquettes. Pour chiots, adultes, seniors et chiens qui doivent maigrir.",
    h1: 'Quelle quantité votre chien doit-il manger ?',
    lede: "Le tableau au dos du sac est prévu pour un chien moyen qui n'existe pas. Ce calculateur utilise la formule vétérinaire de référence et la convertit en grammes de vos croquettes.",
    short: 'Ration et calories',
    weightLabel: 'Poids du chien (kg)',
    profileLabel: 'Étape de vie et activité',
    profiles: {
      'puppy-young': { label: 'Chiot de moins de 4 mois', description: 'En pleine croissance. Nourri en général trois ou quatre fois par jour.' },
      'puppy-older': { label: "Chiot, de 4 mois à l'âge adulte", description: 'La croissance ralentit. La plupart passent à deux repas par jour à cette période.' },
      neutered: { label: 'Adulte stérilisé ou castré', description: "Le cas le plus courant. La stérilisation réduit les besoins énergétiques, d'où une prise de poids fréquente ensuite." },
      intact: { label: 'Adulte non stérilisé', description: "Besoins un peu plus élevés qu'un chien stérilisé de même poids." },
      active: {
        label: 'Actif ou chien de travail',
        description: "Des heures de vrai travail ou d'exercice chaque jour : troupeau, chasse, canicross. Pas une longue promenade.",
        warning: "Un vrai chien de travail peut avoir besoin de deux à cinq fois ses besoins au repos, et de cinq à onze fois pour un travail très intense. S'il travaille dur, ce chiffre peut être trop bas.",
      },
      inactive: { label: 'Peu actif ou sujet à la prise de poids', description: 'Courtes promenades, beaucoup de canapé, ou un chien qui grossit facilement.' },
      'weight-loss': {
        label: 'Doit perdre du poids',
        description: 'Indiquez le poids visé, pas le poids actuel.',
        warning: "Une perte de poids doit être suivie par un vétérinaire. Avec si peu de calories, un aliment ordinaire peut manquer de nutriments : un aliment spécial perte de poids est en général recommandé. Visez 1 à 2 % du poids corporel par semaine.",
      },
      senior: { label: 'Senior, moins actif', description: "Les chiens âgés ont en général besoin de moins, mais certains de plus s'ils perdent de l'état." },
      pregnant: {
        label: 'Gestante, trois dernières semaines',
        description: 'Les besoins augmentent fortement en fin de gestation.',
        warning: "Les besoins changent d'une semaine à l'autre pendant la gestation et la lactation. Une chienne allaitante peut avoir besoin de trois à six fois ses besoins au repos, voire plus. Voyez cela avec votre vétérinaire.",
      },
      nursing: {
        label: 'Allaite une portée',
        description: "Le besoin énergétique le plus élevé qu'un chien en bonne santé puisse avoir. Il varie énormément selon la taille de la portée.",
        warning: "C'est le milieu approximatif d'une fourchette très large. Les chiennes allaitantes sont en général nourries à volonté. Demandez à votre vétérinaire.",
      },
    },
    kcalLabel: "Énergie de l'aliment (kcal pour 100 g), facultatif",
    kcalHint: 'Indiquée sur le sac, parfois en kcal/kg : divisez alors ce chiffre par 10.',
    perDay: 'Calories par jour',
    range: 'Fourchette raisonnable',
    grams: 'Grammes de cet aliment par jour',
    meals: 'Repas par jour',
    perMeal: 'par repas',
    byWeight: {"h": "Quelle quantité de croquettes selon le poids : tableau", "p": "Le tableau utilise la même formule que le calculateur, pour des croquettes à {kcal} kcal pour 100 g. Si votre sac indique une autre valeur, saisissez-la plus haut. C'est la quantité pour toute la journée, pas par repas, et c'est un point de départ : deux chiens de même poids peuvent avoir besoin de 30 % de plus ou de moins. Pour un chiot, prenez son poids actuel.", "weight": "Poids du chien", "neutered": "Adulte stérilisé", "intact": "Adulte non stérilisé", "puppy": "Chiot dès 4 mois", "gram": "g", "kcal": "kcal", "kg": "kg"},
    intro: [
      "Le calcul part du besoin énergétique au repos, 70 × (poids en kg)^0,75, multiplié par un coefficient selon l'étape de vie et l'activité. C'est la formule que les vétérinaires utilisent comme point de départ.",
      "C'est un point de départ, pas une ordonnance. Deux chiens de même poids peuvent avoir besoin de 30 % de plus ou de moins. Ajustez la ration selon l'état corporel : les côtes doivent se sentir facilement sous une fine couche de graisse, et la taille doit être visible vue de dessus.",
    ],
    sections: [
      {
        "h": "La formule, et pourquoi elle n'est pas linéaire",
        "p": [
          "Les besoins énergétiques suivent la surface corporelle plutôt que le poids : le calcul vétérinaire standard élève donc le poids à la puissance 0,75 au lieu de le multiplier directement.",
          "On obtient ainsi le besoin énergétique au repos, c'est-à-dire ce qu'un chien dépense sans rien faire. Multiplié par un coefficient qui tient compte de l'étape de vie, de la stérilisation et de l'activité, il donne la quantité à servir réellement. Conséquence pratique de l'exposant : un chien de 41 kg ne mange pas quatre fois et demie ce que mange un chien de 9 kg, mais environ trois fois plus."
        ]
      },
      {
        "h": "Les coefficients",
        "p": [
          "Les chiffres pour les chiots et les adultes suivent le Manuel vétérinaire Merck ; les autres se situent dans les fourchettes des recommandations 2021 de l'AAHA (American Animal Hospital Association), ou à proximité. Ces recommandations placent les adultes un peu plus bas : 1,4–1,6 s'ils sont stérilisés, 1,6–1,8 sinon. Aucune des deux sources ne donne de chiffre pour les seniors : celui-ci est donc une estimation propre au calculateur.",
          "Le calculateur affiche une marge de 15 % de part et d'autre, alors qu'un chien en bonne santé peut avoir besoin de 30 % de plus ou de moins qu'un autre du même poids, et parfois s'écarter encore davantage de l'estimation.",
          "Coefficient appliqué au besoin au repos dans chaque situation :"
        ],
        "list": [
          "Chiot de moins de 4 mois : × 3,0",
          "Chiot, de 4 mois à l'âge adulte : × 2,0",
          "Adulte stérilisé ou castré : × 1,6",
          "Adulte non stérilisé : × 1,8",
          "Actif ou chien de travail : × 2,5",
          "Peu actif ou sujet à la prise de poids : × 1,3",
          "Doit perdre du poids : × 1,0, calculé sur le poids visé",
          "Senior, moins actif : × 1,4",
          "Gestante, trois dernières semaines : × 3,0",
          "Allaite une portée : × 4,0"
        ]
      },
      {
        "h": "Regardez le chien, pas le calculateur",
        "p": [
          "Le chiffre obtenu est un point de départ. Garder son chien mince est ce que le propriétaire peut faire de plus efficace : les chiens maintenus minces toute leur vie restent mobiles plus longtemps et ont moins besoin de soins pour des problèmes articulaires que leurs frères et sœurs de portée nourris plus copieusement.",
          "Ce qui compte, c'est l'état corporel, à évaluer avec les mains toutes les deux semaines environ, sur une échelle de 1 à 9 :"
        ],
        "list": [
          "1–3, trop maigre : côtes, colonne vertébrale et os du bassin visibles de loin, aucune couverture de graisse. Augmentez la ration et consultez un vétérinaire.",
          "4–5, idéal : côtes faciles à sentir sous une fine couche de graisse, taille visible vue de dessus, ventre remonté vu de profil.",
          "6–7, surpoids : côtes difficiles à sentir, taille à peine visible, graisse sur la colonne et à la base de la queue. Réduisez la ration de 10 % et réévaluez au bout d'un mois.",
          "8–9, obésité : côtes impossibles à palper, dépôts de graisse évidents, pas de taille. Il faut un programme suivi par un vétérinaire, pas un régime draconien."
        ]
      }
    ],
    sources: [
      {
        "label": "Sources : Manuel vétérinaire Merck, besoins énergétiques quotidiens d'entretien",
        "href": "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"
      },
      {
        "label": "recommandations 2021 de l'AAHA sur la nutrition et la gestion du poids",
        "href": "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf"
      }
    ],
    faqs: [
      {
        "q": "De combien de calories mon chien a-t-il besoin par jour ?",
        "a": "Partez du besoin énergétique au repos : 70 × (poids en kg) élevé à la puissance 0,75. Multipliez-le par un coefficient selon l'étape de vie et l'activité : environ 1,6 pour un adulte stérilisé, 1,8 pour un adulte non stérilisé, 2,0 pour un chiot en croissance de plus de quatre mois et 3,0 pour un chiot plus jeune. Le calculateur ci-dessus fait ce calcul et convertit le résultat en grammes de l'aliment que vous donnez réellement."
      },
      {
        "q": "Pourquoi le résultat diffère-t-il du tableau sur le sac ?",
        "a": "Les tableaux des sacs donnent de larges fourchettes conçues pour un chien moyen, et ils ont tendance à être généreux. Ils ne peuvent pas non plus savoir si votre chien est stérilisé, âgé, s'il travaille ou s'il passe ses journées sur le canapé, autant de facteurs qui modifient nettement ses besoins. Servez-vous du sac comme d'un simple ordre de grandeur, et de l'état corporel de votre chien comme de la vraie mesure."
      },
      {
        "q": "Faut-il nourrir son chien une ou deux fois par jour ?",
        "a": "Deux repas par jour conviennent à la plupart des chiens adultes et répartissent le travail du système digestif. Les chiots ont besoin de repas plus fréquents : trois ou quatre par jour avant quatre mois. Certaines données suggèrent que les races à poitrine profonde gagnent à recevoir des repas plus petits et plus fréquents, et à ne pas faire d'exercice juste après avoir mangé, en raison du risque de dilatation-torsion de l'estomac."
      },
      {
        "q": "Mon chien est en surpoids. À quel rythme doit-il maigrir ?",
        "a": "Lentement, et avec un vétérinaire. Un objectif courant est de perdre 1 à 2 % du poids corporel par semaine. Faites le calcul à partir du poids visé et non du poids actuel, et faites valider cet objectif par un vétérinaire : l'obésité s'accompagne souvent de problèmes de santé qui modifient le programme. Les régimes draconiens sont dangereux."
      },
      {
        "q": "Les friandises comptent-elles ?",
        "a": "Oui, et ce sont elles qui font le plus souvent échouer un plan alimentaire bien pensé. La recommandation habituelle est que les friandises ne dépassent pas 10 % des calories quotidiennes, en réduisant la ration principale pour leur faire de la place. Un seul gros bâtonnet à mâcher pour l'hygiène dentaire peut dépasser 100 kcal, une part non négligeable de la journée d'un petit chien."
      },
      {
        "q": "Comment savoir si le calcul convient à mon chien ?",
        "a": "Donnez cette ration pendant deux à trois semaines, puis vérifiez l'état corporel plutôt que la seule balance. Vous devez sentir facilement les côtes sous une fine couche, voir la taille vue de dessus et voir le ventre remonter vu de profil. Sinon, ajustez la ration d'environ 10 % et réévaluez au bout de deux nouvelles semaines."
      }
    ],
  },

  chocolate: {
    slug: 'calculateur-chocolat-chien',
    title: 'Mon chien a mangé du chocolat : calculateur de toxicité',
    description:
      "Calculez si la quantité de chocolat mangée par votre chien est dangereuse, selon le type de chocolat, la quantité et son poids. Avec la conduite à tenir pour le raisin et les raisins secs, pour lesquels il n'existe pas de dose sûre.",
    h1: 'Votre chien a mangé du chocolat. Est-ce grave ?',
    lede: "Le risque dépend du type de chocolat, de la quantité et du poids du chien : un coup de langue sur du chocolat blanc et un carré de chocolat à pâtisser, ce n'est pas la même chose.",
    short: 'Chocolat et raisin',
    callFirst: "Si cela vient d'arriver, appelez d'abord votre vétérinaire ou un service d'urgences vétérinaires, et calculez ensuite. Le traitement est bien plus efficace dans les deux premières heures.",
    weightLabel: 'Poids du chien (kg)',
    typeLabel: 'Type de chocolat',
    types: {
      white: { label: 'Chocolat blanc', note: 'Presque pas de théobromine. Le gras et le sucre peuvent tout de même provoquer des troubles digestifs ou, en grande quantité, une pancréatite.' },
      milk: { label: 'Chocolat au lait', note: 'Le cas le plus fréquent : tablettes, bonbons et la plupart des boîtes assorties.' },
      dark: { label: 'Noir, jusqu’à 50 % de cacao', note: 'Plus de trois fois plus fort que le chocolat au lait. Si vous ne trouvez pas le pourcentage, choisissez 51–70 %.' },
      'dark-70': { label: 'Noir, 51–70 % de cacao', note: 'Près de cinq fois plus fort que le chocolat au lait.' },
      'extra-dark': { label: 'Noir, 71–85 % de cacao', note: 'Près de six fois plus fort que le chocolat au lait.' },
      baking: { label: 'À pâtisser non sucré, ou plus de 85 %', note: "L'une des formes les plus dangereuses. Un seul carré est une dose sérieuse pour un petit chien." },
      'cocoa-powder': { label: 'Cacao en poudre', note: 'La forme courante la plus concentrée.' },
      'cocoa-mulch': { label: 'Paillis de coques de cacao', note: 'Paillage de jardin fait de coques de cacao. La teneur varie de plus de dix fois selon les produits ; le calcul retient la plus élevée publiée.' },
    },
    amountLabel: 'Quantité mangée (g)',
    amountHint: "Une tablette classique pèse 100 g. En cas de doute, estimez large.",
    dose: 'Dose',
    doseUnit: 'mg de méthylxanthines par kg',
    total: 'Total ingéré',
    totalUnit: 'mg de théobromine et de caféine',
    signsStart: 'Les signes apparaissent en général',
    signsStartValue: '6 à 12 h après',
    whatToDo: 'Que faire',
    watchFor: 'Signes à surveiller',
    levels: {
      monitor: {
        headline: "En dessous de la dose habituellement liée à une intoxication, mais appelez quand même votre vétérinaire",
        expected: "Les doses inférieures à environ 20 mg/kg ne s'accompagnent généralement pas de signes d'intoxication. Le gras et le sucre peuvent néanmoins provoquer des vomissements, une diarrhée ou, en grande quantité, une pancréatite.",
        action: "Appelez votre vétérinaire et indiquez le type de chocolat, la quantité et le poids de votre chien. Il vous conseillera peut-être simplement de le surveiller à la maison, mais c'est à lui d'en décider, pas à un calculateur.",
        signs: ['Vomissements', 'Diarrhée', 'Soif', 'Agitation'],
      },
      concerning: {
        headline: "Assez pour s'attendre à des troubles digestifs et de l'agitation",
        expected: "À partir d'environ 20 mg/kg, on observe des vomissements, de la diarrhée, une soif accrue et de l'agitation.",
        action: "Appelez maintenant votre vétérinaire ou les urgences vétérinaires. Si le chocolat a été mangé au cours des dernières heures, il voudra peut-être faire vomir votre chien, et le plus tôt sera le mieux.",
        signs: ['Vomissements', 'Diarrhée', 'Soif excessive', 'Agitation ou hyperactivité', 'Halètement'],
      },
      serious: {
        headline: "Dans la zone associée à des effets cardiaques : à traiter comme une urgence",
        expected: "À partir d'environ 40 mg/kg, des effets cardiaques deviennent probables : cœur qui s'emballe, troubles du rythme et hypertension.",
        action: "Appelez votre vétérinaire maintenant et prévenez que vous arrivez. N'attendez pas de voir si des signes apparaissent.",
        signs: ['Cœur qui s’emballe', 'Rythme cardiaque irrégulier', 'Tremblements', 'Forte agitation', 'Vomissements et diarrhée'],
      },
      critical: {
        headline: "Dans la zone associée à des convulsions. C'est une urgence",
        expected: "À partir d'environ 60 mg/kg, des convulsions et des troubles du rythme mettant la vie en danger sont décrits. Des doses de ce niveau ont été mortelles.",
        action: "C'est une urgence. Rendez-vous immédiatement chez un vétérinaire et appelez en chemin pour qu'il se prépare.",
        signs: ['Convulsions', 'Effondrement', 'Troubles du rythme dangereux', 'Rigidité musculaire', 'Température élevée'],
      },
    },
    grapes: {
      title: 'Raisin et raisins secs : pas de calculateur',
      headline: "Toute quantité est traitée comme une urgence. Appelez votre vétérinaire maintenant.",
      explanation: "On ne connaît aucune quantité sûre de raisin, de raisins secs, de sultanines ou de raisins de Corinthe pour le chien. La toxicité ne suit pas la quantité comme pour le chocolat : certains chiens en mangent beaucoup sans effet, d'autres développent une insuffisance rénale aiguë après quelques grains. Comme rien ne permet de savoir à l'avance dans quel cas se trouve votre chien, la recommandation vétérinaire est de considérer toute ingestion comme potentiellement grave.",
      action: "Appelez immédiatement votre vétérinaire, quelle que soit la quantité. Si l'ingestion est récente, il voudra en général faire vomir le chien et le mettre sous perfusion, ce qui est bien plus efficace avant le début des lésions rénales.",
      signs: ['Vomissements ou diarrhée, en général dans les 12 heures', 'Abattement, faiblesse ou calme inhabituel', "Perte d'appétit", "Boit ou urine plus que d'habitude, ou n'urine plus du tout", 'Douleurs abdominales'],
      timeline: "Les vomissements surviennent souvent en 6 à 12 heures. Les signes d'atteinte rénale peuvent mettre 24 à 72 heures à apparaître, et le traitement est alors beaucoup plus difficile. Un chien qui semble aller bien le soir même n'est pas tiré d'affaire.",
    },
    intro: [
      "La toxicité du chocolat dépend des méthylxanthines (théobromine et caféine) par kilo de poids. Les signes commencent en général vers 20 mg/kg, les effets cardiaques vers 40 mg/kg et les convulsions vers 60 mg/kg.",
      "La teneur varie énormément d'un produit à l'autre : le cacao en poudre contient plusieurs centaines de fois plus de méthylxanthines que le chocolat blanc. Les chiffres sont des estimations, et personne ne peut évaluer précisément une boîte à moitié mangée. Prenez le résultat comme un repère et appelez votre vétérinaire.",
    ],
    sections: [
      {
        "h": "Pourquoi le type de chocolat compte plus que la quantité",
        "p": [
          "Le chien métabolise la théobromine beaucoup plus lentement que l'être humain : sa demi-vie chez le chien est d'environ 17 heures. C'est pourquoi les effets sont à la fois plus forts et plus durables, et pourquoi un chien peut avoir besoin de soins de soutien pendant plus d'une journée.",
          "Les écarts de teneur d'un produit à l'autre l'emportent sur tout le reste. Pour le chocolat noir, chaque chiffre correspond au haut de sa fourchette, afin de ne pas compter une tablette comme plus faible qu'elle ne l'est. La teneur réelle varie malgré tout selon les produits et les lots : raison de plus pour prendre le résultat comme un repère et appeler un vétérinaire plutôt que de poser soi-même un diagnostic.",
          "Les doses, la teneur de chaque type et la façon d'estimer un chocolat noir à partir de son pourcentage de cacao suivent le Manuel vétérinaire Merck, qui avertit que des signes graves, voire la mort, peuvent survenir à des doses inférieures à la fourchette létale habituelle.",
          "Théobromine et caféine par gramme, selon le type :"
        ],
        "list": [
          "Chocolat blanc : 0,04 mg/g",
          "Chocolat au lait : 2,3 mg/g",
          "Noir, jusqu'à 50 % de cacao : 7,8 mg/g",
          "Noir, 51–70 % de cacao : 10,9 mg/g",
          "Noir, 71–85 % de cacao : 13,2 mg/g",
          "À pâtisser non sucré, ou plus de 85 % : 15,5 mg/g",
          "Cacao en poudre : 28,5 mg/g",
          "Paillis de coques de cacao : 29,8 mg/g"
        ]
      },
      {
        "h": "Ce que signifient les seuils de dose",
        "p": [
          "Ces seuils valent pour un chien adulte typique en bonne santé. Un chiot, un chien âgé ou un chien atteint d'une maladie cardiaque peut réagir à une dose plus faible, et personne ne peut évaluer précisément la quantité en pesant une boîte à moitié mangée. Prenez ces seuils comme un repère, pas comme une autorisation.",
          "Ce qui est généralement associé à chaque dose :"
        ],
        "list": [
          "Moins de 20 mg/kg : signes d'intoxication peu probables. Le gras et le sucre peuvent tout de même provoquer des vomissements ou une diarrhée.",
          "20–40 mg/kg : vomissements, diarrhée, soif, agitation.",
          "40–60 mg/kg : cœur qui s'emballe, troubles du rythme, tremblements.",
          "Plus de 60 mg/kg : convulsions et troubles du rythme mettant la vie en danger. Des doses de ce niveau ont été mortelles."
        ]
      },
      {
        "h": "Autres dangers à connaître",
        "list": [
          "Xylitol (sucre de bouleau) : présent dans les chewing-gums sans sucre, certains beurres de cacahuète et des pâtisseries. Il provoque une chute dangereuse du taux de sucre dans le sang et une insuffisance hépatique. Extrêmement toxique même en quantité infime : à traiter comme une urgence.",
          "Oignon, ail, poireau et ciboulette : ils endommagent les globules rouges. Cuits, crus ou en poudre, tous comptent, et les signes peuvent mettre plusieurs jours à apparaître.",
          "Noix de macadamia : elles provoquent faiblesse, tremblements et fièvre, en général dans les 12 heures.",
          "Alcool et pâte à pain crue : la pâte fermente dans l'estomac et produit de l'alcool. Les deux peuvent mettre la vie en danger.",
          "Ibuprofène, paracétamol et autres antidouleurs pour humains : ne donnez jamais d'antidouleur humain à un chien. Ils provoquent des ulcères de l'estomac et une insuffisance rénale ou hépatique."
        ]
      }
    ],
    sources: [
      {
        "label": "Sources : Manuel vétérinaire Merck, intoxication au chocolat chez l'animal",
        "href": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      }
    ],
    faqs: [
      {
        "q": "Quelle quantité de chocolat est toxique pour un chien ?",
        "a": "Cela dépend bien plus du type de chocolat que de la quantité. La toxicité suit la dose de méthylxanthines (théobromine et caféine) par kilo de poids corporel. Les signes apparaissent en général vers 20 mg/kg, les effets cardiaques vers 40 mg/kg et les convulsions vers 60 mg/kg. Le cacao en poudre est près de treize fois plus fort que le chocolat au lait, et un chocolat noir à 70 % près de cinq fois : un même morceau peut donc signifier un simple dérangement digestif ou une urgence."
      },
      {
        "q": "Quelle quantité de chocolat est dangereuse pour un chien de 9 kg ?",
        "a": "Chez un chien de 9 kg, des signes d'intoxication peuvent apparaître à partir d'environ 79 g de chocolat au lait, mais d'environ 11 g seulement de chocolat à pâtisser non sucré. Appelez votre vétérinaire quelle que soit la quantité : les produits varient, et certains chiens réagissent à moins."
      },
      {
        "q": "Mon chien a mangé du chocolat mais semble aller bien. Dois-je quand même appeler ?",
        "a": "Oui. Les signes mettent souvent 6 à 12 heures à apparaître, et le traitement est bien plus efficace avant qu'ils ne commencent. Faire vomir le chien est surtout utile dans les deux premières heures, même si le vétérinaire peut encore le faire quelques heures plus tard : attendre de voir ce qui se passe peut vous faire perdre le traitement le plus simple. Le premier appel doit être pour votre propre vétérinaire."
      },
      {
        "q": "Combien de temps l'intoxication au chocolat met-elle à se manifester ?",
        "a": "En général 6 à 12 heures, mais les signes peuvent commencer dès 2 heures environ. Le chien élimine lentement la théobromine (sa demi-vie est d'environ 17 heures), si bien que dans les cas graves, les signes peuvent durer jusqu'à 72 heures."
      },
      {
        "q": "Combien de grains de raisin sont dangereux pour un chien ?",
        "a": "On ne connaît aucun nombre sans danger, et c'est là une vraie différence avec le chocolat. Certains chiens en mangent une grande quantité sans effet ; d'autres développent une insuffisance rénale aiguë après quelques grains. Le Manuel vétérinaire Merck avertit que plus d'un grain de raisin, frais ou sec, par tranche de 4,5 kg de poids corporel peut suffire. Comme personne ne peut savoir à l'avance dans quel cas se trouve votre chien, le plus sûr est de traiter toute ingestion de raisin, de raisins secs, de sultanines ou de raisins de Corinthe comme une urgence et d'appeler sans attendre."
      },
      {
        "q": "Dois-je faire vomir mon chien ?",
        "a": "Pas sans l'indication d'un vétérinaire ou d'un service d'urgences vétérinaires. Faire vomir est une erreur dans plusieurs situations, par exemple si le chien est déjà mal, s'il a des tremblements ou s'il a avalé un produit caustique, et les méthodes maison comme le sel peuvent elles-mêmes être dangereuses. Appelez d'abord : on vous dira s'il faut le faire, et comment."
      },
      {
        "q": "Le chocolat blanc est-il sans danger ?",
        "a": "Il ne contient presque pas de théobromine, une intoxication aux méthylxanthines est donc peu probable. Cela ne veut pas dire qu'il est sans danger : le gras et le sucre peuvent provoquer des troubles digestifs importants et, en grande quantité, une pancréatite, qui est grave en soi. Les emballages et le papier d'aluminium présentent en plus un risque d'obstruction."
      }
    ],
  },

  pregnancy: {
    slug: 'calculateur-gestation-chienne',
    title: 'Calculateur de gestation de la chienne : date de mise bas et calendrier',
    description:
      "Calculez la date probable de mise bas de votre chienne à partir de la saillie, de l'ovulation ou du pic de LH, avec la fenêtre de mise bas et un calendrier de la gestation incluant les rendez-vous vétérinaires.",
    h1: 'Quand les chiots vont-ils naître ?',
    lede: "La gestation de la chienne dure environ 63 jours, mais comptés à partir de l'ovulation et non de la saillie. Cet écart explique pourquoi tant de portées arrivent « en avance ».",
    short: 'Date de mise bas',
    dateLabel: 'Date',
    basisLabel: 'Cette date correspond à',
    bases: {
      mating: { label: 'Première saillie', description: "Le point de départ habituel, et le moins précis : les spermatozoïdes survivent plusieurs jours, la fécondation peut donc avoir lieu des jours après la saillie." },
      ovulation: { label: 'Ovulation (dosage de progestérone)', description: "Si votre vétérinaire a daté l'ovulation par dosage de la progestérone, c'est la date précise, en général à un ou deux jours près." },
      'lh-surge': { label: 'Pic de LH', description: "L'ovulation suit le pic de LH d'environ deux jours ; la mise bas a donc lieu environ 65 jours après." },
    },
    due: 'Date probable de mise bas',
    window: 'Fenêtre de mise bas',
    dayOf: 'Jour de gestation',
    daysToGo: 'Jours restants',
    timelineTitle: 'Calendrier de la gestation',
    dayWord: 'Jour',
    vetBadge: 'Vétérinaire',
    milestones: [
      { title: 'Point de départ', detail: 'Jour zéro de ce calcul.' },
      { title: 'Fécondation terminée', detail: "Les embryons migrent vers l'utérus. Rien n'est encore visible et la chienne paraît tout à fait normale." },
      { title: 'Implantation', detail: "Les embryons s'implantent dans la paroi de l'utérus. Certaines chiennes mangent moins à ce moment-là." },
      { title: 'Nausées possibles', detail: "Quelques jours de baisse d'appétit ou de nausées sont fréquents et passent en général vite." },
      { title: "L'échographie peut confirmer la gestation", detail: "À partir du 25e jour environ, une échographie peut confirmer la gestation et vérifier les battements cardiaques. Elle ne permet pas de compter les chiots de façon fiable. Si l'on ne voit rien, demandez s'il faut la refaire une semaine plus tard." },
      { title: "L'appétit augmente", detail: "Les besoins énergétiques commencent à monter. La plupart des vétérinaires conseillent de passer à un aliment pour chiots ou à haute énergie, en repas plus petits et plus fréquents. Évitez l'aliment pour chiots de grande race : son équilibre en calcium ne lui convient pas." },
      { title: 'La radiographie permet de compter les chiots', detail: "Les squelettes commencent à se voir vers le 45e jour, mais le comptage est plus fiable à partir du 55e. Prenez rendez-vous à l'avance. Connaître leur nombre est important à la mise bas : cela indique quand elle est terminée." },
      { title: 'Préparez la caisse de mise bas', detail: "Installez-la dès maintenant et laissez la chienne y dormir, pour qu'elle lui soit familière quand le travail commencera." },
      { title: 'Commencez à prendre sa température', detail: 'Deux fois par jour. La normale se situe entre 37,8 et 39,2 °C. Vous guettez une chute sous 37,2 °C, qui survient en général 8 à 24 heures avant le premier chiot. Elle est brève et peut passer inaperçue.' },
      { title: 'La fenêtre de mise bas s’ouvre', detail: 'À partir de maintenant, ne la laissez plus seule longtemps. Si le travail commence avant cette date, appelez votre vétérinaire : les chiots pourraient être prématurés.' },
      { title: 'Date probable de mise bas', detail: "La moyenne. Des naissances parfaitement normales ont lieu avant comme après." },
      { title: 'La fenêtre de mise bas se referme', detail: "Si elle n'a pas encore mis bas, appelez votre vétérinaire, même si elle semble aller bien. N'attendez pas cette date si sa température a chuté il y a 24 heures et que le travail n'a pas commencé." },
    ],
    redFlagsTitle: 'Pendant la mise bas, appelez le vétérinaire si',
    redFlags: [
      'de fortes contractions durent 30 minutes sans qu’aucun chiot ne naisse',
      "plus de 2 heures s'écoulent entre deux chiots alors que d'autres sont attendus",
      "plus de 24 heures se sont écoulées depuis la chute de température sans début de travail",
      'elle est agitée, halète ou prépare son nid depuis plus de 24 heures sans commencer à pousser',
      'un écoulement vert ou noir apparaît avant le premier chiot',
      'des saignements de sang frais, ou une douleur et une détresse évidentes, apparaissent',
      "le 65e jour après l'ovulation, ou le 70e après la saillie, est dépassé sans signe de travail",
    ],
    intro: [
      "Comptée à partir de l'ovulation, la gestation de la chienne est très régulière : 63 jours, à un ou deux jours près. Comptée à partir de la saillie, elle varie beaucoup plus, de 56 à 70 jours, car la chienne peut être saillie plusieurs jours avant d'ovuler.",
      "C'est pourquoi le calculateur affiche une fenêtre et non un seul jour, et pourquoi cette fenêtre est plus étroite quand la date vient d'un dosage de progestérone.",
    ],
    sections: [
      {
        "h": "Pourquoi la date de saillie est trompeuse",
        "p": [
          "Comptée depuis l'ovulation, la durée de gestation est l'un des chiffres les plus constants de la reproduction vétérinaire. Comptée depuis la saillie, elle semble varier énormément, et les éleveurs en concluent que certaines portées arrivent tout simplement en avance.",
          "En général, ce n'est pas le cas. Les spermatozoïdes peuvent rester viables jusqu'à une semaine dans l'appareil génital, et une chienne peut être saillie plusieurs jours avant d'ovuler. Une portée qui arrive « au 58e jour » après la saillie naît très souvent exactement 63 jours après une ovulation que personne n'a mesurée. C'est pourquoi un dosage de la progestérone vaut la peine quand la date compte."
        ]
      },
      {
        "h": "Les trois stades de la mise bas",
        "sub": [
          {
            "h": "Premier stade : en général 6 à 24 heures",
            "p": [
              "Agitation, halètement, tremblements, préparation du nid, refus de manger, parfois vomissements. Le col de l'utérus se dilate et les contractions ne sont pas encore visibles. Si cela dure plus de 24 heures sans qu'elle commence à pousser, appelez votre vétérinaire."
            ]
          },
          {
            "h": "Deuxième stade : l'expulsion",
            "p": [
              "Des efforts d'expulsion visibles, et en général un chiot dans les 30 minutes qui suivent leur début. Les chiots naissent ensuite à intervalles de quelques minutes à deux heures. Beaucoup sortent les pattes arrière en premier, ce qui est normal chez le chien. Trente minutes de fortes poussées sans chiot, c'est le moment d'appeler."
            ]
          },
          {
            "h": "Troisième stade : les placentas",
            "p": [
              "Il y a un placenta par chiot ; il est expulsé entre les naissances suivantes ou dans la journée environ. Les mères les mangent souvent, si bien qu'il est fréquent d'en compter moins que de chiots. Appelez votre vétérinaire si, dans les jours qui suivent, les pertes sentent mauvais ou augmentent, ou si la chienne semble mal en point."
            ]
          }
        ]
      },
      {
        "h": "Préparez-vous à l'avance",
        "p": [
          "Avant la date prévue, notez le numéro de garde de votre vétérinaire et l'adresse de la clinique d'urgences la plus proche. Les mises bas tombent rarement à une heure pratique, et chercher un numéro à trois heures du matin, pendant que la chienne est en difficulté, est la dernière chose que vous voudrez faire."
        ]
      }
    ],
    sources: [
      {
        "label": "Sources : Manuel vétérinaire Merck, la mise bas chez la chienne et la chatte",
        "href": "https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens"
      },
      {
        "label": "Cornell, déroulement normal de la mise bas",
        "href": "https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/normal-whelping-process"
      }
    ],
    faqs: [
      {
        "q": "Combien de temps dure la gestation d'une chienne ?",
        "a": "Environ 63 jours à partir de l'ovulation, un chiffre remarquablement constant. À partir de la date de saillie, la durée paraît bien plus variable, de 56 à 70 jours environ, mais c'est parce que les spermatozoïdes peuvent survivre jusqu'à une semaine dans l'appareil génital : la fécondation peut donc avoir lieu plusieurs jours après la saillie. Si votre vétérinaire a daté l'ovulation par dosage de la progestérone, le chiffre de 63 jours est exact à un ou deux jours près."
      },
      {
        "q": "Quand le vétérinaire peut-il confirmer la gestation ?",
        "a": "Une échographie à partir du 25e jour environ confirme la gestation et vérifie les battements cardiaques, mais elle n'est pas fiable pour compter les chiots. Un dosage sanguin de la relaxine fonctionne à partir du 22e au 27e jour environ ; un résultat négatif doit être contrôlé une semaine plus tard. Pour savoir combien de chiots attendre, il faut une radiographie : les squelettes commencent à se voir vers le 45e jour, et le comptage est le plus fiable à partir du 55e."
      },
      {
        "q": "Pourquoi est-il important de connaître le nombre de chiots ?",
        "a": "Parce que c'est ce qui vous indique que la mise bas est terminée. Sans ce chiffre, une chienne qui a donné naissance à quatre chiots et en porte encore un cinquième peut sembler simplement se reposer. Connaître le nombre fait toute la différence entre appeler le vétérinaire au bon moment et s'en rendre compte trop tard."
      },
      {
        "q": "Que signifie la chute de température ?",
        "a": "La température normale d'un chien se situe entre 37,8 et 39,2 °C environ. Elle descend en général sous 37,2 °C 8 à 24 heures avant le premier chiot, lorsque le taux de progestérone chute. Prenez-la deux fois par jour à partir de la date indiquée dans le calendrier ci-dessus. La chute est brève et facile à manquer : le travail peut donc commencer sans que vous l'ayez vue. Si la température a chuté et que le travail n'a pas commencé dans les 24 heures, appelez votre vétérinaire."
      },
      {
        "q": "Comment savoir si quelque chose ne va pas ?",
        "a": "De fortes contractions pendant 30 minutes sans chiot, plus de deux heures entre deux chiots alors que d'autres sont attendus, un écoulement vert ou noir avant le premier chiot, ou le dépassement du 65e jour après l'ovulation (70e après la saillie) : chacun de ces signes justifie un appel. Les complications de mise bas s'aggravent vite, et les vétérinaires préfèrent de loin être prévenus tôt."
      },
      {
        "q": "Doit-elle manger davantage ?",
        "a": "Pas beaucoup pendant les cinq premières semaines : la suralimenter tôt n'aide pas. Vers la sixième semaine, les besoins augmentent fortement, et la plupart des vétérinaires conseillent de passer à un aliment pour chiots ou à haute énergie, en repas plus petits et plus fréquents, car il reste de moins en moins de place pour un estomac plein. Évitez l'aliment pour chiots de grande race, dont l'équilibre en calcium ne convient pas à une chienne gestante. L'allaitement représente ensuite la plus forte demande énergétique de sa vie."
      }
    ],
  },
};
