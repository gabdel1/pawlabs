import type { LocaleStrings } from './types';

export const it: LocaleStrings = {
  code: 'it',
  htmlLang: 'it',
  ogLocale: 'it_IT',
  dir: 'ltr',
  name: 'Italiano',

  common: {
    home: 'Home',
    englishVersion: 'Versione completa in inglese',
    moreTools: 'Altri calcolatori',
    faqTitle: 'Domande frequenti',
    medical:
      'Queste sono informazioni generali, non un consiglio veterinario. Il calcolatore non può visitare il tuo cane né conosce la sua storia clinica. Per qualsiasi dubbio, parla con il tuo veterinario.',
    aboutSite: 'PawLabs è un’enciclopedia indipendente delle razze canine. Il resto del sito è in inglese.',
    about: 'Chi siamo',
    privacy: 'Privacy',
    contact: 'Contatti',
    inEnglish: 'in inglese',
  },

  age: {
    slug: 'calcolatore-eta-cane',
    title: 'Calcolatore dell’età del cane: anni di cane in anni umani in base alla taglia',
    description:
      'Converti l’età del tuo cane in anni umani tenendo conto della taglia. La regola del «per sette» non funziona: i cani maturano molto in fretta all’inizio e poi invecchiano in base a quanto sono grandi.',
    h1: 'Quanti anni ha il tuo cane in anni umani?',
    lede: 'La regola del «moltiplica per sette» sbaglia due volte: un cane invecchia più in fretta nei primi due anni e, dopo, il ritmo dipende dalla sua taglia.',
    short: 'Età del cane',
    ageLabel: 'Età del cane (anni)',
    sizeLabel: 'Taglia da adulto',
    sizes: {
      small: 'Piccola (fino a 9 kg)',
      medium: 'Media (10–23 kg)',
      large: 'Grande (24–45 kg)',
      giant: 'Gigante (oltre 45 kg)',
    },
    humanYears: 'In anni umani',
    stageLabel: 'Fase della vita',
    stages: {
      puppy: { label: 'Cucciolo', note: 'Sta ancora crescendo. È il periodo dei vaccini, della socializzazione e dei cambiamenti da un mese all’altro.' },
      adolescent: { label: 'Adolescente', note: 'Fisicamente quasi adulto, mentalmente no. È il momento dei passi indietro nell’addestramento e della voglia di mettere alla prova i limiti.' },
      adult: { label: 'Adulto', note: 'Gli anni migliori. Peso stabile, carattere definito e un controllo all’anno.' },
      mature: { label: 'Adulto maturo', note: 'Mezza età. Conviene tenere d’occhio il peso, i denti e qualsiasi rigidità dopo l’esercizio.' },
      senior: { label: 'Anziano', note: 'In età avanzata. Di solito si consigliano due controlli all’anno e di avvisare il veterinario se cambia quanto beve, pesa o dorme.' },
    },
    tableTitle: 'Anni di cane e anni umani per questa taglia',
    colDog: 'Età del cane',
    colHuman: 'Anni umani',
    intro: [
      'Un cane raggiunge la maturità di un adolescente umano nel suo primo anno e quella di un giovane adulto nel secondo. Per questo il primo anno equivale a circa 15 anni umani e il secondo a circa altri 9.',
      'Da lì in poi ogni anno conta in modo diverso a seconda della taglia: circa 4 anni umani in un cane piccolo e fino a 7 in uno gigante. È il motivo per cui un alano a 7 anni è già anziano e un chihuahua no.',
    ],
    sections: [
      {
        "h": "Perché la regola del «per sette» resiste, e perché è sbagliata",
        "p": [
          "Il conto è facile, ed è quasi tutto qui il suo fascino. È anche il motivo per cui ci si stupisce quando un cane di due anni ha già finito di crescere, è del tutto maturo e si è lasciato alle spalle l’adolescenza, o quando un veterinario definisce anziano un terranova di sette anni.",
          "I cani concentrano l’invecchiamento all’inizio. Un cucciolo raggiunge la maturità sessuale in meno di un anno, cosa per cui a una persona servono tredici o quattordici anni, e arriva alle dimensioni adulte nel giro di uno o due anni. Poi il ritmo rallenta e cambia a seconda della taglia, ed è proprio questo che un unico moltiplicatore non può cogliere."
        ]
      },
      {
        "h": "Cosa cambia in ogni fase",
        "sub": [
          {
            "h": "Cucciolo, fino a un anno",
            "p": [
              "Vaccinazioni, il periodo della socializzazione e una crescita che si vede di settimana in settimana. I cuccioli di taglia grande vanno tenuti magri e lontani dall’esercizio intenso e ripetitivo: le articolazioni in crescita sono vulnerabili, e ci sono buone prove che tenere magri i cuccioli di taglia grande riduca i problemi articolari più avanti."
            ]
          },
          {
            "h": "Adolescente, da uno a due anni",
            "p": [
              "La fase che coglie tutti di sorpresa. Il cane sembra adulto e si comporta da adolescente: il richiamo peggiora, l’addestramento sembra svanito nel nulla e la sicurezza vacilla. È anche un’età in cui molti cani vengono ceduti. Passa."
            ]
          },
          {
            "h": "Adulto",
            "p": [
              "Il periodo lungo e tranquillo. La cosa da tenere d’occhio è il peso: nello studio del 2023 su 13 milioni di cani statunitensi, i cani obesi sono vissuti circa un anno e mezzo in meno di quelli con un peso ideale, e il peso è qualcosa che il proprietario può controllare."
            ]
          },
          {
            "h": "Adulto maturo e anziano",
            "p": [
              "Muso grigio, più fatica ad alzarsi, meno voglia di passeggiate lunghe. A questo punto il consiglio abituale diventa fare due controlli all’anno, perché in questa fase un anno è tanto tempo. Se cambia quanto beve, l’appetito, il peso o il sonno, conviene parlarne con il veterinario invece di archiviarlo come «cose dell’età»."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Fonti: linee guida dell’associazione dei veterinari statunitensi (AVMA), citate dall’AKC",
        "href": "https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/"
      },
      {
        "label": "Ritmo di invecchiamento per taglia, PetMD",
        "href": "https://www.petmd.com/dog/general-health/how-old-is-my-dog-in-human-years"
      },
      {
        "label": "Aspettativa di vita: studio del 2023 su 13 milioni di cani statunitensi",
        "href": "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2023.1082102/full"
      }
    ],
    faqs: [
      {
        "q": "Un anno di cane equivale davvero a sette anni umani?",
        "a": "No, e la regola sbaglia in entrambe le direzioni. Un cane di un anno non ne ha «sette»: è più vicino ai quindici, perché ha già raggiunto le dimensioni adulte e la maturità sessuale, cosa che un bambino di sette anni chiaramente non ha fatto. Dopo, la regola esagera l’età dei cani piccoli e la sottostima nelle razze giganti. Pare che la regola del sette sia nata come una semplificazione commerciale approssimativa, non dalla scienza veterinaria."
      },
      {
        "q": "Perché la taglia cambia la risposta?",
        "a": "I cani grandi invecchiano più in fretta dopo la pubertà. Un alano è considerato geriatrico verso i sei o sette anni; un chihuahua della stessa età è appena entrato nella mezza età. Il motivo è ancora discusso (la crescita rapida sembra avere un costo in danni cellulari e rischio di tumori), ma lo schema in sé è costante, ed è per questo che le tabelle veterinarie dell’età sono divise per taglia."
      },
      {
        "q": "Come si calcola il primo anno?",
        "a": "Il primo anno vale circa 15 anni umani e il secondo circa altri 9, quindi un cane di due anni ne ha più o meno 24. Dopo, ogni anno di cane aggiunge tra 4 e 7 anni umani a seconda della taglia. Il peso maggiore dei primi anni riflette la velocità con cui i cani maturano: un cane di nove mesi può già riprodursi."
      },
      {
        "q": "E la formula logaritmica che si trova in giro?",
        "a": "Uno studio del 2020 ha confrontato la metilazione del DNA nei labrador retriever e nelle persone e ne ha ricavato la formula età umana = 16 × ln(età del cane) + 31. Secondo questa formula un cane di un anno ne avrebbe circa 31, il doppio del valore in tabella, e uno di dodici circa 70. Lo studio si basava soprattutto su una sola razza, quindi la formula non tiene conto della taglia. Per la maggior parte dei proprietari la tabella per taglia è lo strumento più pratico."
      },
      {
        "q": "Quando il mio cane diventa anziano?",
        "a": "Dipende dalla taglia, non da un numero fisso. Questo calcolatore usa circa sei anni per le razze giganti, sette per le grandi, otto per le medie e dieci per le piccole. Non esiste un’età condivisa da tutti: la guida dell’associazione dei veterinari statunitensi (AVMA) la anticipa, a cinque o sei anni per le razze più grandi e a sette per i cani piccoli, mentre molti veterinari contano l’ultimo quarto della vita prevista del cane. Da quel momento la maggior parte dei veterinari consiglia di passare a due controlli all’anno, perché i problemi che si sviluppano tra una visita annuale e l’altra si curano più facilmente se vengono scoperti presto."
      }
    ],
  },

  puppy: {
    slug: 'calcolatore-peso-cucciolo',
    title: 'Quanto peserà il mio cucciolo da adulto? Calcolatore del peso',
    description:
      'Stima il peso da adulto del tuo cucciolo a partire dal peso e dall’età di oggi. A ogni età un cucciolo ha raggiunto una quota prevedibile del suo peso adulto, che dipende dalla taglia che avrà.',
    h1: 'Quanto peserà il tuo cucciolo da adulto?',
    lede: 'A ogni età un cucciolo ha raggiunto una parte prevedibile del suo peso adulto, e quella parte dipende da quanto diventerà grande. Inserisci quanto pesa oggi.',
    short: 'Peso del cucciolo',
    weightLabel: 'Peso attuale (kg)',
    ageLabel: 'Età (settimane)',
    classLabel: 'Taglia adulta prevista',
    classes: {
      toy: 'Toy: fino a 5 kg (chihuahua, volpino di Pomerania, yorkshire)',
      small: 'Piccola: 6–11 kg (beagle, bulldog francese)',
      medium: 'Media: 12–25 kg (border collie, cocker)',
      large: 'Grande: 25–45 kg (labrador, pastore tedesco)',
      giant: 'Gigante: oltre 45 kg (alano, mastino)',
    },
    adult: 'Peso adulto stimato',
    range: 'Intervallo probabile',
    grown: 'Crescita completata',
    weeksLeft: 'Settimane di crescita che restano',
    confidence: {
      low: 'Sotto le 12 settimane la stima è approssimativa: una piccola differenza oggi si moltiplica molto.',
      moderate: 'Una stima ragionevole. Sarà molto più precisa verso i sei mesi.',
      good: 'Ha già fatto quasi tutta la crescita, quindi questa stima è affidabile.',
    },
    intro: [
      'I cani toy finiscono di crescere verso l’anno; quelli giganti ci mettono circa un anno e mezzo, a volte di più. Per questo la stessa età significa cose diverse: a 16 settimane un toy ha raggiunto poco più della metà del peso adulto, un gigante circa il 40 %.',
      'Il risultato è una stima con un margine di errore, che viene sempre mostrato. Per un cucciolo meticcio scegli la taglia dei genitori se la conosci; altrimenti il veterinario può aiutarti a orientarti.',
    ],
    sections: [
      {
        "h": "Come funziona la stima",
        "p": [
          "A una data età i cuccioli hanno raggiunto una quota abbastanza costante del loro peso adulto, e quella quota dipende da quanto diventeranno grandi. A dodici settimane un cane di taglia toy ha raggiunto circa il 43 % del peso adulto, un alano circa il 27 %.",
          "Il calcolo quindi è una divisione: il peso di oggi del tuo cucciolo diviso per la frazione del peso adulto tipica di quell’età e di quella taglia. L’intervallo mostrato intorno al risultato si allarga per i cuccioli più giovani, perché è lì che l’incertezza c’è davvero.",
          "Le frazioni vengono dalle curve di crescita dei cuccioli WALTHAM, basate su circa 50.000 cani sani (Salt e colleghi, 2017). Il calcolatore usa la curva centrale, con la media tra maschi e femmine. Le curve partono dalle dodici settimane, quindi per i cuccioli più giovani il calcolatore usa un proprio prolungamento della curva."
        ]
      },
      {
        "h": "Tappe indicative per taglia",
        "p": [
          "Percentuale del peso adulto a 12 settimane e a 6 mesi, ed età in cui il cane finisce di crescere:"
        ],
        "list": [
          "Toy: 43 % a 12 settimane e 77 % a 6 mesi; finisce di crescere verso i 13 mesi.",
          "Piccola: 36 % a 12 settimane e 73 % a 6 mesi; finisce di crescere verso i 15 mesi.",
          "Media: 32 % a 12 settimane e 71 % a 6 mesi; finisce di crescere verso i 16 mesi.",
          "Grande: 29 % a 12 settimane e 71 % a 6 mesi; finisce di crescere verso i 17 mesi.",
          "Gigante: 27 % a 12 settimane e 65 % a 6 mesi; finisce di crescere verso i 18 mesi."
        ]
      },
      {
        "h": "Cosa conta più del numero",
        "sub": [
          {
            "h": "La condizione corporea conta più del peso",
            "p": [
              "Un cucciolo che cresce bene ha costole che si sentono facilmente sotto un sottile strato di copertura e un punto vita visibile quando lo guardi dall’alto. Questo vale qualunque cosa dica la bilancia."
            ]
          },
          {
            "h": "Più in fretta non vuol dire meglio, soprattutto nelle taglie grandi",
            "p": [
              "Forzare la crescita con cibo in più aumenta il rischio di problemi articolari dello sviluppo nei cani grandi. Gli alimenti per cuccioli di taglia grande hanno calcio ed energia controllati proprio per questo motivo."
            ]
          },
          {
            "h": "La crescita non è regolare",
            "p": [
              "I cuccioli crescono a scatti, spesso accompagnati da qualche giorno in cui dormono e mangiano di più. Due settimane senza cambiamenti seguite da un salto sono normali."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Fonti: curve di crescita WALTHAM (Salt e colleghi, 2017, PLOS ONE)",
        "href": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064"
      }
    ],
    faqs: [
      {
        "q": "Quanto è preciso un calcolatore del peso del cucciolo?",
        "a": "Abbastanza da aiutarti a scegliere la misura del trasportino, non abbastanza da prenderlo come oro colato. Usa curve di crescita ricavate da uno studio su circa 50.000 cani sani, ma il tuo cucciolo può crescere più in fretta o più lentamente del centro della curva. Sotto le dodici settimane è approssimativo: un cucciolo di otto settimane ha solo il 15–30 % circa del peso adulto, quindi un piccolo errore oggi si moltiplica. Dai sei mesi in poi diventa via via più preciso. Per i meticci di genitori sconosciuti è un’ipotesi, anche se di solito migliore di una stima a occhio."
      },
      {
        "q": "A che età un cucciolo smette di crescere?",
        "a": "Dipende dalla taglia, ma meno di quanto si pensi. La maggior parte dei cani, di qualsiasi taglia, ha circa il 95 % del peso adulto al primo compleanno. I toy finiscono verso l’anno, le taglie piccole e medie verso i 15 o 16 mesi e le grandi verso i 17. Le razze giganti ci mettono circa 18 mesi, e alcuni cani continuano a irrobustirsi fino ai due anni."
      },
      {
        "q": "Dalle zampe si capisce quanto diventerà grande?",
        "a": "Non in modo affidabile. Zampe grandi in un cucciolo giovane fanno pensare che debba crescere ancora, ed è un segnale reale, nel senso che i cuccioli di taglia grande crescono fino a mettersi in pari con le loro zampe, ma è solo un’indicazione qualitativa. Il peso in rapporto all’età, confrontato con una curva di crescita della taglia giusta, dice molto di più."
      },
      {
        "q": "Il mio cucciolo è sopra la stima. È un problema?",
        "a": "Di per sé no: ogni cane è diverso e la stima è un valore centrale. Conta di più la condizione corporea: dovresti sentire facilmente le costole del cucciolo sotto un sottile strato e vedere il punto vita dall’alto. Sovralimentare un cucciolo di taglia grande perché cresca più in fretta è decisamente dannoso e aumenta il rischio di malattie articolari dello sviluppo. Se hai dubbi, chiedi al tuo veterinario."
      },
      {
        "q": "E se non conosco la razza?",
        "a": "Scegli la taglia che ti aspetti per il cane da adulto, basandoti sui genitori se li hai visti. Se non ne hai idea, un identificatore di razza da foto può suggerirti a quali razze somiglia il tuo cucciolo, e la scheda di ogni razza indica il suo intervallo di peso adulto."
      }
    ],
  },

  food: {
    slug: 'calcolatore-cibo-cane',
    title: 'Calcolatore del cibo per cani: quanto deve mangiare il mio cane?',
    description:
      'Calcola le calorie giornaliere di cui ha bisogno il tuo cane con la formula usata dai veterinari e trasformale in grammi delle sue crocchette. Per cuccioli, adulti, cani anziani e cani che devono dimagrire.',
    h1: 'Quanto deve mangiare il tuo cane?',
    lede: 'La tabella sul sacco è pensata per un cane medio che non esiste. Questo calcolatore usa la formula veterinaria standard e la trasforma in grammi delle tue crocchette.',
    short: 'Cibo e calorie',
    weightLabel: 'Peso del cane (kg)',
    profileLabel: 'Fase e attività',
    profiles: {
      'puppy-young': { label: 'Cucciolo, meno di 4 mesi', description: 'Cresce molto in fretta. Di solito mangia tre o quattro volte al giorno.' },
      'puppy-older': { label: 'Cucciolo, da 4 mesi all’età adulta', description: 'La crescita rallenta. In questa fase la maggior parte passa a due pasti al giorno.' },
      neutered: { label: 'Adulto castrato o sterilizzato', description: 'Il caso più comune. La castrazione riduce il fabbisogno di energia, ed è per questo che molti cani ingrassano dopo.' },
      intact: { label: 'Adulto non castrato', description: 'Ha bisogno di un po’ più di un cane castrato dello stesso peso.' },
      active: {
        label: 'Attivo o da lavoro',
        description: 'Ore di lavoro o di esercizio vero ogni giorno: conduzione del gregge, caccia, canicross. Non una passeggiata lunga.',
        warning: 'Un vero cane da lavoro può avere bisogno da due a cinque volte il suo fabbisogno a riposo, e da cinque a undici con un lavoro molto intenso. Se lavora duro, questa cifra può essere troppo bassa.',
      },
      inactive: { label: 'Poco attivo o incline a ingrassare', description: 'Passeggiate brevi, tanto divano, o un cane che prende peso facilmente.' },
      'weight-loss': {
        label: 'Deve dimagrire',
        description: 'Inserisci il peso obiettivo, non quello attuale.',
        warning: 'Il dimagrimento va seguito da un veterinario. Con così poche calorie il cibo normale può non fornire abbastanza nutrienti, perciò di solito si consiglia un alimento specifico per dimagrire. L’obiettivo è perdere tra l’1 e il 2 % del peso corporeo a settimana.',
      },
      senior: { label: 'Anziano, meno attivo', description: 'I cani anziani di solito hanno bisogno di meno, anche se alcuni ne hanno bisogno di più se stanno perdendo massa.' },
      pregnant: {
        label: 'In gravidanza, ultime tre settimane',
        description: 'Il fabbisogno sale rapidamente verso la fine della gravidanza.',
        warning: 'Il fabbisogno cambia di settimana in settimana durante la gravidanza e l’allattamento. Una cagna che allatta può aver bisogno da tre a sei volte il suo fabbisogno a riposo, o anche di più. Chiedi al tuo veterinario.',
      },
      nursing: {
        label: 'Allatta una cucciolata',
        description: 'La richiesta di energia più alta di un cane sano. Varia moltissimo con il numero di cuccioli.',
        warning: 'È un valore intermedio approssimativo di un intervallo molto ampio. Alle cagne che allattano di solito si lascia il cibo a disposizione. Chiedi al tuo veterinario.',
      },
    },
    kcalLabel: 'Energia delle crocchette (kcal per 100 g), facoltativo',
    kcalHint: 'È indicata sul sacco, a volte come kcal/kg: dividi quel numero per 10.',
    perDay: 'Calorie al giorno',
    range: 'Intervallo ragionevole',
    grams: 'Grammi di queste crocchette al giorno',
    meals: 'Pasti al giorno',
    perMeal: 'a pasto',
    byWeight: {"h": "Quanto cibo dare al cane in base al peso: tabella", "p": "La tabella usa la stessa formula del calcolatore, per crocchette da {kcal} kcal per 100 g. Se sul tuo sacco trovi un altro valore, inseriscilo sopra. È la quantità per tutto il giorno, non per pasto, ed è un punto di partenza: due cani dello stesso peso possono aver bisogno del 30% in più o in meno. Per un cucciolo usa il peso attuale.", "weight": "Peso del cane", "neutered": "Adulto sterilizzato", "intact": "Adulto non sterilizzato", "puppy": "Cucciolo dai 4 mesi", "gram": "g", "kcal": "kcal", "kg": "kg"},
    intro: [
      'Il calcolo parte dal fabbisogno energetico a riposo, 70 × (peso in kg)^0,75, e lo moltiplica per un fattore che dipende dalla fase della vita e dall’attività. È la stessa formula che i veterinari usano come punto di partenza.',
      'È un punto di partenza, non una ricetta. Due cani dello stesso peso possono aver bisogno fino al 30 % in più o in meno. Regola la razione in base alla condizione corporea: dovresti sentire le costole facilmente sotto un sottile strato di grasso e vedere il punto vita guardandolo dall’alto.',
    ],
    sections: [
      {
        "h": "La formula, e perché non è lineare",
        "p": [
          "Il fabbisogno di energia cresce con la superficie corporea più che con il peso, per questo il calcolo veterinario standard eleva il peso alla potenza 0,75 invece di moltiplicarlo direttamente.",
          "Il risultato è il fabbisogno a riposo, cioè quello che un cane consuma senza fare nulla. Il fattore che lo moltiplica tiene conto anche della castrazione, oltre che della fase della vita e dell’attività. La conseguenza pratica dell’esponente è che un cane di 41 kg non mangia quattro volte e mezzo quanto uno di 9 kg, ma circa il triplo."
        ]
      },
      {
        "h": "I moltiplicatori",
        "p": [
          "I valori per cuccioli e adulti seguono il Merck Veterinary Manual; gli altri rientrano negli intervalli delle linee guida 2021 dell’AAHA (American Animal Hospital Association) o ci vanno vicino. Queste linee guida indicano per gli adulti valori un po’ più bassi: 1,4–1,6 se castrati e 1,6–1,8 se non castrati. Nessuna delle due fonti dà un valore per i cani anziani, quindi quello è una stima del calcolatore. Il calcolatore mostra un margine del 15 % in più o in meno, ma un cane sano può aver bisogno del 30 % in più o in meno di un altro dello stesso peso, e a volte discostarsi dalla stima anche di più.",
          "Il fattore per cui si moltiplica il fabbisogno a riposo in ogni caso:"
        ],
        "list": [
          "Cucciolo, meno di 4 mesi: × 3,0",
          "Cucciolo, da 4 mesi all’età adulta: × 2,0",
          "Adulto castrato o sterilizzato: × 1,6",
          "Adulto non castrato: × 1,8",
          "Attivo o da lavoro: × 2,5",
          "Poco attivo o incline a ingrassare: × 1,3",
          "Deve dimagrire: × 1,0, calcolato sul peso obiettivo",
          "Anziano, meno attivo: × 1,4",
          "In gravidanza, ultime tre settimane: × 3,0",
          "Allatta una cucciolata: × 4,0"
        ]
      },
      {
        "h": "Guarda il cane, non il calcolatore",
        "p": [
          "Il numero del calcolatore è un punto di partenza. Tenere il cane magro è la cosa più efficace che un proprietario possa controllare: i cani mantenuti in una condizione corporea magra per tutta la vita restano agili più a lungo e hanno bisogno di meno interventi per problemi articolari rispetto ai fratelli di cucciolata nutriti di più.",
          "Quello che conta è la condizione corporea, da valutare con le mani ogni due settimane circa, su una scala da 1 a 9:"
        ],
        "list": [
          "1–3, troppo magro: costole, colonna e ossa del bacino visibili a distanza, nessuna copertura di grasso. Aumenta il cibo e fallo vedere dal veterinario.",
          "4–5, ideale: costole facili da sentire sotto un sottile strato di grasso, punto vita visibile dall’alto, addome retratto visto di lato.",
          "6–7, sovrappeso: costole difficili da sentire, punto vita appena visibile, grasso sulla colonna e alla base della coda. Riduci la razione del 10 % e rivaluta dopo un mese.",
          "8–9, obeso: costole non palpabili, depositi di grasso evidenti, nessun punto vita. Serve un piano seguito dal veterinario, non una dieta drastica."
        ]
      }
    ],
    sources: [
      {
        "label": "Fonti: Merck Veterinary Manual, fabbisogno energetico giornaliero di mantenimento",
        "href": "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"
      },
      {
        "label": "Linee guida AAHA 2021 su nutrizione e gestione del peso",
        "href": "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf"
      }
    ],
    faqs: [
      {
        "q": "Di quante calorie ha bisogno il mio cane al giorno?",
        "a": "Si parte dal fabbisogno energetico a riposo: 70 × (peso corporeo in kg) elevato alla potenza 0,75. Lo si moltiplica poi per un fattore che dipende dalla fase della vita e dall’attività: circa 1,6 per un adulto castrato, 1,8 per uno non castrato, 2,0 per un cucciolo in crescita sopra i quattro mesi e 3,0 per uno più giovane. Il calcolatore qui sopra fa questo conto e trasforma il risultato in grammi delle crocchette che usi."
      },
      {
        "q": "Perché il risultato è diverso dalla tabella sul sacco?",
        "a": "Le tabelle sui sacchi sono intervalli ampi pensati per un cane medio, e tendono ad abbondare. In più non possono sapere se il tuo cane è castrato, anziano, lavora o passa la giornata sul divano, e tutte queste cose cambiano parecchio il fabbisogno. Usa il sacco come verifica di massima e la condizione corporea del tuo cane come misura vera."
      },
      {
        "q": "Meglio un pasto o due al giorno?",
        "a": "Due pasti al giorno vanno bene per la maggior parte dei cani adulti e distribuiscono il lavoro dell’apparato digerente. I cuccioli hanno bisogno di pasti più frequenti: tre o quattro al giorno sotto i quattro mesi. Ci sono alcune prove che le razze con torace profondo traggano beneficio da pasti più piccoli e frequenti e dall’evitare l’esercizio subito dopo mangiato, per il rischio di dilatazione e torsione gastrica."
      },
      {
        "q": "Il mio cane è in sovrappeso. Quanto in fretta deve dimagrire?",
        "a": "Lentamente, e con il veterinario coinvolto. Un obiettivo comune è perdere l’1–2 % del peso corporeo a settimana. Fai il calcolo sul peso obiettivo e non su quello attuale, e fai confermare l’obiettivo dal veterinario: l’obesità si accompagna spesso a problemi di salute che cambiano il piano. Le diete drastiche sono pericolose."
      },
      {
        "q": "I premietti contano?",
        "a": "Sì, e sono il motivo più comune per cui un piano alimentare fatto con cura non funziona. L’indicazione standard è che i premietti non superino il 10 % delle calorie giornaliere, riducendo il cibo principale per fare loro spazio. Un solo snack dentale grande può superare le 100 kcal, una parte importante del fabbisogno giornaliero di un cane piccolo."
      },
      {
        "q": "Come faccio a sapere se il calcolo è giusto per il mio cane?",
        "a": "Dagli quella quantità per due o tre settimane e poi controlla la condizione corporea, non solo la bilancia. Dovresti sentire facilmente le costole sotto un sottile strato, vedere il punto vita dall’alto e, guardandolo di lato, l’addome retratto. Se non è così, correggi la razione di circa il 10 % e rivaluta dopo altre due settimane."
      }
    ],
  },

  chocolate: {
    slug: 'calcolatore-cioccolato-cane',
    title: 'Il mio cane ha mangiato cioccolato: calcolatore di tossicità',
    description:
      'Calcola se la quantità di cioccolato mangiata dal tuo cane è pericolosa in base al tipo di cioccolato, alla quantità e al suo peso. Con cosa fare in caso di uva e uvetta, per le quali non esiste una dose sicura.',
    h1: 'Il tuo cane ha mangiato cioccolato. È grave?',
    lede: 'Il rischio dipende dal tipo di cioccolato, dalla quantità e dal peso del cane: una leccata di cioccolato bianco e un quadratino di cioccolato da pasticceria non sono la stessa cosa.',
    short: 'Cioccolato e uva',
    callFirst: 'Se è appena successo, chiama prima il tuo veterinario o un pronto soccorso veterinario e fai il calcolo dopo. Il trattamento è molto più efficace nelle prime due ore.',
    weightLabel: 'Peso del cane (kg)',
    typeLabel: 'Tipo di cioccolato',
    types: {
      white: { label: 'Cioccolato bianco', note: 'Contiene pochissima teobromina. Il grasso e lo zucchero possono comunque causare disturbi digestivi o, in grandi quantità, pancreatite.' },
      milk: { label: 'Cioccolato al latte', note: 'Il più comune: tavolette, cioccolatini e la maggior parte delle scatole assortite.' },
      dark: { label: 'Fondente, fino al 50% di cacao', note: 'Oltre tre volte più potente del cioccolato al latte. Se non trovi la percentuale, scegli 51–70%.' },
      'dark-70': { label: 'Fondente, 51–70% di cacao', note: 'Quasi cinque volte più potente del cioccolato al latte.' },
      'extra-dark': { label: 'Fondente, 71–85% di cacao', note: 'Quasi sei volte più potente del cioccolato al latte.' },
      baking: { label: 'Da pasticceria senza zucchero, o oltre l’85%', note: 'Una delle forme più pericolose. Basta un solo quadratino per una dose seria in un cane piccolo.' },
      'cocoa-powder': { label: 'Cacao in polvere', note: 'La forma comune più concentrata.' },
      'cocoa-mulch': { label: 'Pacciamatura di gusci di cacao', note: 'Pacciamatura da giardino fatta con i gusci delle fave di cacao. La concentrazione varia di oltre dieci volte da un prodotto all’altro, quindi il calcolo usa la più alta pubblicata.' },
    },
    amountLabel: 'Quantità mangiata (g)',
    amountHint: 'Una tavoletta normale pesa circa 100 g. Se non sei sicuro, stima per eccesso.',
    dose: 'Dose',
    doseUnit: 'mg di metilxantine per kg',
    total: 'Totale ingerito',
    totalUnit: 'mg di teobromina e caffeina',
    signsStart: 'I sintomi di solito iniziano',
    signsStartValue: '6–12 ore dopo',
    whatToDo: 'Cosa fare',
    watchFor: 'Cosa tenere d’occhio',
    levels: {
      monitor: {
        headline: 'Sotto la dose che di solito causa intossicazione, ma chiama comunque il tuo veterinario',
        expected: 'Le dosi sotto i 20 mg/kg circa di solito non si associano a segni di intossicazione. Il grasso e lo zucchero possono causare vomito, diarrea o, in grandi quantità, pancreatite.',
        action: 'Chiama il tuo veterinario e digli il tipo di cioccolato, la quantità e il peso del tuo cane. Forse ti consiglierà solo di tenerlo d’occhio a casa, ma questa decisione spetta a lui, non a un calcolatore.',
        signs: ['Vomito', 'Diarrea', 'Sete', 'Irrequietezza'],
      },
      concerning: {
        headline: 'Abbastanza da aspettarsi disturbi digestivi e agitazione',
        expected: 'Le dosi da circa 20 mg/kg in su si associano a vomito, diarrea, più sete e agitazione.',
        action: 'Chiama adesso il tuo veterinario o un pronto soccorso veterinario. Se l’ha mangiato nelle ultime ore, potrebbero volerlo far vomitare, e prima è meglio è.',
        signs: ['Vomito', 'Diarrea', 'Sete eccessiva', 'Irrequietezza o iperattività', 'Ansimare'],
      },
      serious: {
        headline: 'Nell’intervallo associato a effetti sul cuore: trattalo come urgente',
        expected: 'Da circa 40 mg/kg sono probabili effetti sul cuore: battito accelerato, aritmie e pressione alta.',
        action: 'Chiama adesso il tuo veterinario e avvisa che stai arrivando. Non aspettare di vedere se compaiono sintomi.',
        signs: ['Battito accelerato', 'Battito irregolare', 'Tremori', 'Forte irrequietezza', 'Vomito e diarrea'],
      },
      critical: {
        headline: 'Nell’intervallo associato alle convulsioni. È un’emergenza',
        expected: 'Da circa 60 mg/kg sono descritte convulsioni e aritmie pericolose per la vita. Dosi di questo livello sono state mortali.',
        action: 'È un’emergenza. Vai subito da un veterinario e chiama durante il tragitto perché si preparino.',
        signs: ['Convulsioni', 'Collasso', 'Aritmie pericolose', 'Rigidità muscolare', 'Temperatura alta'],
      },
    },
    grapes: {
      title: 'Uva e uvetta: nessun calcolatore',
      headline: 'Qualsiasi quantità va trattata come un’emergenza. Chiama adesso il tuo veterinario.',
      explanation: 'Non si conosce una quantità sicura di uva, uvetta, uva sultanina o uva passa di Corinto per i cani. La tossicità non dipende dalla quantità come per il cioccolato: alcuni cani ne mangiano molta senza effetti e altri vanno incontro a un’insufficienza renale acuta con pochi acini. Dato che non si può sapere in anticipo come reagirà il tuo cane, l’indicazione veterinaria è trattare ogni ingestione come potenzialmente grave.',
      action: 'Chiama subito il tuo veterinario, qualunque sia la quantità. Se l’ha mangiata da poco, di solito vorranno farlo vomitare e mettergli una flebo, cosa che funziona molto meglio prima che inizi il danno ai reni.',
      signs: ['Vomito o diarrea, di solito entro 12 ore', 'Letargia, debolezza o essere più tranquillo del solito', 'Perdita di appetito', 'Bere o urinare più del solito, oppure non urinare affatto', 'Dolore addominale'],
      timeline: 'Il vomito di solito compare entro 6–12 ore. I segni di danno renale possono tardare da 24 a 72 ore, e a quel punto il trattamento è molto più difficile. Che il cane sembri stare bene quella sera stessa non significa che sia fuori pericolo.',
    },
    intro: [
      'La tossicità del cioccolato dipende dalle metilxantine (teobromina e caffeina) per chilo di peso. I segni di solito iniziano da circa 20 mg/kg, gli effetti sul cuore verso i 40 mg/kg e le convulsioni verso i 60 mg/kg.',
      'La concentrazione cambia moltissimo da un prodotto all’altro: il cacao in polvere contiene centinaia di volte più metilxantine del cioccolato bianco. I valori sono stime, e chi pesa a occhio una scatola mezza mangiata non può essere preciso. Prendi il risultato come una guida e chiama il veterinario.',
    ],
    sections: [
      {
        "h": "Perché il tipo di cioccolato conta più della quantità",
        "p": [
          "I cani metabolizzano la teobromina molto più lentamente delle persone: nel cane la sua emivita è di circa 17 ore. Per questo gli effetti sono più forti e durano di più, e un cane può aver bisogno di cure di supporto per più di un giorno.",
          "La concentrazione varia enormemente da un prodotto all’altro, e questa variazione pesa più di tutto il resto. Ogni valore del fondente corrisponde al limite alto del suo intervallo, così nessuna tavoletta viene considerata meno forte di quanto sia. Il contenuto reale varia comunque tra prodotti e lotti, un motivo in più per prendere il risultato come una guida e chiamare il veterinario invece di fare la diagnosi da solo.",
          "Le dosi, la concentrazione dei vari tipi e il modo di stimare un fondente dalla percentuale di cacao seguono il Merck Veterinary Manual, che avverte che segni gravi e persino la morte possono verificarsi a dosi più basse dell’intervallo letale abituale.",
          "Teobromina e caffeina per grammo, secondo il tipo:"
        ],
        "list": [
          "Cioccolato bianco: 0,04 mg/g",
          "Cioccolato al latte: 2,3 mg/g",
          "Fondente, fino al 50% di cacao: 7,8 mg/g",
          "Fondente, 51–70% di cacao: 10,9 mg/g",
          "Fondente, 71–85% di cacao: 13,2 mg/g",
          "Da pasticceria senza zucchero, o oltre l’85%: 15,5 mg/g",
          "Cacao in polvere: 28,5 mg/g",
          "Pacciamatura di gusci di cacao: 29,8 mg/g"
        ]
      },
      {
        "h": "Cosa significano gli intervalli di dose",
        "p": [
          "Sono soglie per un tipico cane adulto e sano. Un cucciolo, un cane anziano o uno con una malattia cardiaca può reagire a una dose più bassa, e nessuno che pesi a occhio una scatola mezza mangiata può essere preciso sulla quantità. Considera gli intervalli come un’indicazione, non come un permesso.",
          "A cosa si associa in genere ciascuna dose:"
        ],
        "list": [
          "Sotto i 20 mg/kg: segni di intossicazione improbabili. Grasso e zucchero possono comunque causare vomito o diarrea.",
          "20–40 mg/kg: vomito, diarrea, sete, irrequietezza.",
          "40–60 mg/kg: battito accelerato, ritmo cardiaco anomalo, tremori.",
          "Oltre 60 mg/kg: convulsioni e aritmie pericolose per la vita. Dosi di questo livello sono state mortali."
        ]
      },
      {
        "h": "Altri pericoli da conoscere",
        "list": [
          "Xilitolo (zucchero di betulla): si trova nelle gomme da masticare senza zucchero, in alcuni burri di arachidi e in prodotti da forno. Provoca un pericoloso calo della glicemia e insufficienza epatica. È estremamente tossico anche in quantità minime: trattalo come un’emergenza.",
          "Cipolla, aglio, porro ed erba cipollina: danneggiano i globuli rossi. Contano cotti, crudi o in polvere, e i segni possono comparire anche dopo giorni.",
          "Noci di macadamia: causano debolezza, tremori e febbre, di solito entro 12 ore.",
          "Alcol e impasto di pane crudo: l’impasto fermenta nello stomaco e produce alcol. Entrambi possono essere pericolosi per la vita.",
          "Ibuprofene, paracetamolo e altri antidolorifici per uso umano: non dare mai a un cane antidolorifici per persone. Causano ulcere gastriche e insufficienza renale o epatica."
        ]
      }
    ],
    sources: [
      {
        "label": "Fonti: Merck Veterinary Manual, intossicazione da cioccolato negli animali",
        "href": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      }
    ],
    faqs: [
      {
        "q": "Quanto cioccolato è tossico per un cane?",
        "a": "Dipende molto più dal tipo che dalla quantità. La tossicità va di pari passo con le metilxantine, cioè teobromina più caffeina, per chilo di peso corporeo. I segni di solito iniziano intorno ai 20 mg/kg, gli effetti sul cuore intorno ai 40 mg/kg e le convulsioni intorno ai 60 mg/kg. Il cacao in polvere è quasi tredici volte più potente del cioccolato al latte, e un fondente al 70 % quasi cinque volte, quindi la stessa quantità può voler dire un mal di pancia o un’emergenza."
      },
      {
        "q": "Quanto cioccolato è pericoloso per un cane di 9 kg?",
        "a": "In un cane di 9 kg i segni di intossicazione possono comparire già con poco meno di 80 g di cioccolato al latte, ma bastano poco meno di 12 g di cioccolato da pasticceria senza zucchero. Chiama il tuo veterinario qualunque sia la quantità: i prodotti variano e alcuni cani reagiscono a meno."
      },
      {
        "q": "Il mio cane ha mangiato cioccolato ma sembra stare bene. Devo chiamare lo stesso?",
        "a": "Sì. I segni spesso impiegano dalle 6 alle 12 ore a comparire, e il trattamento funziona molto meglio prima che inizino. Far vomitare il cane è più utile nelle prime due ore circa, anche se il veterinario può farlo ancora qualche ora dopo, quindi aspettare per vedere cosa succede può farti perdere il trattamento più semplice. La prima telefonata va fatta al tuo veterinario."
      },
      {
        "q": "Dopo quanto tempo compaiono i segni dell’intossicazione da cioccolato?",
        "a": "Di solito dopo 6–12 ore, anche se possono iniziare già dopo circa 2. I cani eliminano lentamente la teobromina (la sua emivita è di circa 17 ore), quindi nei casi gravi i segni possono durare fino a 72 ore."
      },
      {
        "q": "Quanti acini d’uva sono pericolosi per un cane?",
        "a": "Non si conosce un numero sicuro, e in questo l’uva è davvero diversa dal cioccolato. Alcuni cani ne mangiano una grande quantità senza alcun effetto; altri sviluppano un danno renale acuto con pochi acini. Il Merck Veterinary Manual avverte che può bastare più di un acino d’uva o di uvetta ogni 4,5 kg di peso corporeo. Dato che nessuno può sapere in anticipo che tipo di cane sia il tuo, la scelta più sicura è trattare ogni ingestione di uva, uvetta, uva sultanina o uva passa di Corinto come un’emergenza e chiamare subito."
      },
      {
        "q": "Devo farlo vomitare?",
        "a": "No, a meno che non te lo dica un veterinario o un pronto soccorso veterinario. Indurre il vomito è la scelta sbagliata in diverse situazioni, per esempio se il cane sta già male, ha tremori o ha ingerito una sostanza caustica, e i metodi casalinghi come il sale possono essere pericolosi di per sé. Chiama prima: ti diranno se farlo e come."
      },
      {
        "q": "Il cioccolato bianco è sicuro?",
        "a": "Non contiene quasi teobromina, quindi un’intossicazione da metilxantine è improbabile. Questo non vuol dire che sia sicuro: il grasso e lo zucchero possono causare disturbi digestivi importanti e, in quantità maggiori, pancreatite, che è grave di per sé. Anche gli involucri e la carta stagnola portano con sé un rischio di ostruzione."
      }
    ],
  },

  pregnancy: {
    slug: 'calcolatore-gravidanza-cagna',
    title: 'Calcolatore della gravidanza della cagna: data del parto e calendario',
    description:
      'Calcola la data probabile del parto della tua cagna a partire dalla monta, dall’ovulazione o dal picco di LH, con la finestra del parto e un calendario settimana per settimana con le visite dal veterinario.',
    h1: 'Quando nasceranno i cuccioli?',
    lede: 'La gravidanza della cagna dura circa 63 giorni, ma contati dall’ovulazione, non dalla monta. Questa differenza spiega perché tante cucciolate «arrivano in anticipo».',
    short: 'Data del parto',
    dateLabel: 'Data',
    basisLabel: 'La data corrisponde a',
    bases: {
      mating: { label: 'Prima monta', description: 'Il punto di partenza più comune e il meno preciso: gli spermatozoi sopravvivono diversi giorni, quindi il concepimento può avvenire giorni dopo la monta.' },
      ovulation: { label: 'Ovulazione (dal progesterone)', description: 'Se il veterinario ha individuato l’ovulazione con le analisi del progesterone, questa è la data precisa: di solito ci si azzecca con uno o due giorni di margine.' },
      'lh-surge': { label: 'Picco di LH', description: 'L’ovulazione arriva circa due giorni dopo il picco di LH, quindi il parto avviene circa 65 giorni dopo.' },
    },
    due: 'Data probabile del parto',
    window: 'Finestra del parto',
    dayOf: 'Giorno di gravidanza',
    daysToGo: 'Giorni che mancano',
    timelineTitle: 'Calendario della gravidanza',
    dayWord: 'Giorno',
    vetBadge: 'Veterinario',
    milestones: [
      { title: 'Punto di partenza', detail: 'Il giorno zero di questo calcolo.' },
      { title: 'Fecondazione completata', detail: 'Gli embrioni viaggiano verso l’utero. Non si nota ancora nulla e lei sarà del tutto normale.' },
      { title: 'Impianto', detail: 'Gli embrioni si impiantano nella parete dell’utero. Alcune cagne perdono l’appetito in questi giorni.' },
      { title: 'Possibile nausea', detail: 'Qualche giorno con meno appetito o con nausea è frequente e di solito passa presto.' },
      { title: 'L’ecografia può confermare la gravidanza', detail: 'Dal giorno 25 un’ecografia può confermare la gravidanza e controllare il battito. Non serve a contare i cuccioli in modo affidabile. Se non si vede nulla, chiedi se conviene ripeterla una settimana dopo.' },
      { title: 'L’appetito aumenta', detail: 'Il fabbisogno di energia comincia a salire. La maggior parte dei veterinari consiglia di passare a un alimento per cuccioli o ad alta energia, in pasti più piccoli e frequenti. Evita il cibo per cuccioli di taglia grande: il suo equilibrio di calcio non è adatto a lei.' },
      { title: 'La radiografia permette di contare i cuccioli', detail: 'Gli scheletri iniziano a vedersi verso il giorno 45, ma il conteggio è più affidabile dal giorno 55. Prenota per tempo. Sapere quanti sono conta durante il parto: ti dice quando è finito.' },
      { title: 'Prepara la cassa parto', detail: 'Montala adesso e lasciala dormire lì, così le sarà familiare quando inizierà il parto.' },
      { title: 'Inizia a misurarle la temperatura', detail: 'Due volte al giorno. Il normale è tra 37,8 e 39,2 °C. Quello che cerchi è un calo sotto i 37,2 °C, che di solito avviene tra 8 e 24 ore prima del primo cucciolo. È breve e può sfuggire.' },
      { title: 'Si apre la finestra del parto', detail: 'Da ora non conviene lasciarla sola a lungo. Se il parto inizia prima di questa data, chiama il veterinario: i cuccioli potrebbero essere prematuri.' },
      { title: 'Data probabile del parto', detail: 'La media. Parti del tutto normali avvengono prima e dopo.' },
      { title: 'Si chiude la finestra del parto', detail: 'Se non ha ancora partorito, chiama il veterinario anche se sembra stare bene. Non aspettare questa data se la temperatura è scesa da 24 ore e il parto non è iniziato.' },
    ],
    redFlagsTitle: 'Chiama il veterinario durante il parto se',
    redFlags: [
      'Ci sono contrazioni forti per 30 minuti senza che nasca nessun cucciolo',
      'Passano più di 2 ore tra un cucciolo e l’altro e sai che ne mancano altri',
      'Sono passate più di 24 ore dal calo di temperatura senza che il parto sia iniziato',
      'È irrequieta, ansima o prepara il nido da più di 24 ore senza iniziare a spingere',
      'Compare uno scolo verde o nero prima del primo cucciolo',
      'C’è perdita di sangue fresco, oppure dolore e sofferenza evidenti',
      'È passato il giorno 65 dall’ovulazione, o il 70 dalla monta, senza segni di parto',
    ],
    intro: [
      'Contata dall’ovulazione, la gravidanza della cagna è molto costante: 63 giorni, con uno o due di margine. Contata dalla monta varia molto di più, tra 56 e 70 giorni, perché la cagna può essere montata diversi giorni prima di ovulare.',
      'Per questo il calcolatore mostra una finestra e non un solo giorno, e per questo la finestra è più stretta se la data viene da un’analisi del progesterone.',
    ],
    sections: [
      {
        "h": "Perché la data della monta inganna",
        "p": [
          "Contata dalla monta, la gravidanza sembra variare moltissimo, e gli allevatori ne concludono che alcune cucciolate arrivano semplicemente in anticipo.",
          "Di solito non è così. Gli spermatozoi possono restare vitali nelle vie genitali fino a una settimana, e una cagna può essere montata diversi giorni prima di ovulare. Una cucciolata che arriva «al giorno 58» dalla monta molto spesso nasce esattamente 63 giorni dopo un’ovulazione che nessuno ha misurato. Per questo, quando la data conta, vale la pena individuare l’ovulazione con le analisi del progesterone."
        ]
      },
      {
        "h": "Le tre fasi del parto",
        "sub": [
          {
            "h": "Prima fase: di solito 6–24 ore",
            "p": [
              "Irrequietezza, ansimare, tremori, preparazione del nido, rifiuto del cibo e a volte vomito. La cervice si sta dilatando e le contrazioni non sono ancora visibili. Se questa fase dura più di 24 ore senza che lei inizi a spingere, chiama il veterinario."
            ]
          },
          {
            "h": "Seconda fase: la nascita dei cuccioli",
            "p": [
              "Spinte visibili e, di solito, un cucciolo entro 30 minuti dal loro inizio. Poi i cuccioli arrivano a distanza di pochi minuti fino a due ore l’uno dall’altro. Molti nascono con il posteriore in avanti, cosa normale nei cani. Trenta minuti di spinte forti senza che nasca un cucciolo sono il momento di chiamare."
            ]
          },
          {
            "h": "Terza fase: le placente",
            "p": [
              "C’è una placenta per ogni cucciolo, ed esce tra una nascita e la successiva o entro circa un giorno. Le madri spesso le mangiano, quindi è normale che il conto non torni. Chiama il veterinario se nei giorni successivi le perdite hanno un cattivo odore o aumentano, o se lei sembra stare male."
            ]
          }
        ]
      },
      {
        "h": "Preparati in anticipo",
        "p": [
          "Prima della data del parto, annota il numero per le urgenze fuori orario del tuo veterinario e l’indirizzo della clinica veterinaria di pronto soccorso più vicina. I parti avvengono raramente a un’ora comoda, e cercare un numero alle tre di notte con una cagna in difficoltà non è quello che vuoi trovarti a fare."
        ]
      }
    ],
    sources: [
      {
        "label": "Fonti: Merck Veterinary Manual, il parto nella cagna e nella gatta",
        "href": "https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens"
      },
      {
        "label": "Cornell, il normale svolgimento del parto",
        "href": "https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/normal-whelping-process"
      }
    ],
    faqs: [
      {
        "q": "Quanto dura la gravidanza di una cagna?",
        "a": "Circa 63 giorni dall’ovulazione, un valore notevolmente costante. Dalla data della monta sembra molto più variabile, da circa 56 a 70 giorni, ma solo perché gli spermatozoi possono sopravvivere fino a una settimana nelle vie genitali, quindi il concepimento può avvenire giorni dopo la monta. Se il veterinario ha individuato l’ovulazione con le analisi del progesterone, i 63 giorni sono precisi con uno o due giorni di margine."
      },
      {
        "q": "Quando può confermare la gravidanza il veterinario?",
        "a": "L’ecografia, dal giorno 25 circa, conferma la gravidanza e controlla il battito cardiaco, ma non è affidabile per contare i cuccioli. Un esame del sangue per la relaxina funziona dal giorno 22–27 circa; un risultato negativo va ripetuto una settimana dopo. Per sapere quanti cuccioli aspettarti serve una radiografia: gli scheletri iniziano a vedersi intorno al giorno 45 e il conteggio è più affidabile dal giorno 55."
      },
      {
        "q": "Perché è importante sapere quanti cuccioli ci sono?",
        "a": "Perché ti dice quando il parto è finito. Senza quel numero, una cagna che ha partorito quattro cuccioli e ne ha ancora un quinto dentro può sembrare semplicemente a riposo. Conoscere il numero fa la differenza tra chiamare il veterinario al momento giusto e accorgersene troppo tardi."
      },
      {
        "q": "Cosa significa il calo di temperatura?",
        "a": "La temperatura normale di un cane è di circa 37,8–39,2 °C. Di solito scende sotto i 37,2 °C tra 8 e 24 ore prima del primo cucciolo, quando il progesterone cala. Misurala due volte al giorno a partire dalla data indicata nel calendario. Il calo è breve e facile da perdere, quindi il travaglio può iniziare senza che tu l’abbia notato. Se la temperatura è scesa e il parto non è iniziato entro 24 ore, chiama il veterinario."
      },
      {
        "q": "Come capisco se qualcosa non va?",
        "a": "Contrazioni forti per 30 minuti senza che nasca un cucciolo, più di due ore tra un cucciolo e l’altro quando ne devono nascere altri, perdite verdi o nere prima del primo cucciolo, oppure il superamento del giorno 65 dall’ovulazione (70 dalla monta): ognuna di queste situazioni giustifica una telefonata. I problemi del parto peggiorano in fretta, e i veterinari preferiscono di gran lunga essere chiamati presto."
      },
      {
        "q": "Deve mangiare di più?",
        "a": "Non molto nelle prime cinque settimane: sovralimentarla all’inizio non aiuta. Dalla sesta settimana circa il fabbisogno sale rapidamente, e la maggior parte dei veterinari consiglia di passare a un alimento per cuccioli o ad alta energia, in pasti più piccoli e frequenti, perché lo spazio per uno stomaco pieno si riduce sempre di più. Evita il cibo per cuccioli di taglia grande, il cui equilibrio di calcio non è adatto a una cagna in gravidanza. L’allattamento, poi, è il periodo della sua vita in cui il fabbisogno di energia è più alto."
      }
    ],
  },
};
