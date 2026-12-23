import type { LocaleStrings } from './types';

export const es: LocaleStrings = {
  code: 'es',
  htmlLang: 'es',
  ogLocale: 'es_ES',
  dir: 'ltr',
  name: 'Español',

  common: {
    home: 'Inicio',
    englishVersion: 'Versión completa en inglés',
    moreTools: 'Más calculadoras',
    faqTitle: 'Preguntas frecuentes',
    medical:
      'Esto es información general, no un consejo veterinario. No puede examinar a tu perro ni conoce su historial. Ante cualquier duda, habla con tu veterinario.',
    aboutSite: 'PawLabs es una enciclopedia independiente de razas de perro. El resto del sitio está en inglés.',
    about: 'Quiénes somos',
    privacy: 'Privacidad',
    contact: 'Contacto',
    inEnglish: 'en inglés',
  },

  age: {
    slug: 'calculadora-edad-perro',
    title: 'Calculadora de edad del perro: años de perro a años humanos según el tamaño',
    description:
      'Convierte la edad de tu perro a años humanos teniendo en cuenta su tamaño. La regla de multiplicar por siete no funciona: los perros maduran muy rápido al principio y luego envejecen según lo grandes que sean.',
    h1: '¿Qué edad tiene tu perro en años humanos?',
    lede: 'La regla de «multiplicar por siete» falla dos veces: un perro envejece más rápido en sus dos primeros años y, después, el ritmo depende de su tamaño.',
    short: 'Edad del perro',
    ageLabel: 'Edad del perro (años)',
    sizeLabel: 'Tamaño de adulto',
    sizes: {
      small: 'Pequeño (hasta 9 kg)',
      medium: 'Mediano (10–23 kg)',
      large: 'Grande (24–45 kg)',
      giant: 'Gigante (más de 45 kg)',
    },
    humanYears: 'En años humanos',
    stageLabel: 'Etapa de vida',
    stages: {
      puppy: { label: 'Cachorro', note: 'Todavía está creciendo. Es la época de las vacunas, la socialización y los cambios de un mes para otro.' },
      adolescent: { label: 'Adolescente', note: 'Físicamente casi adulto, mentalmente no. Es cuando aparecen los retrocesos en el adiestramiento y las ganas de poner límites a prueba.' },
      adult: { label: 'Adulto', note: 'Sus mejores años. Peso estable, carácter asentado y revisión anual.' },
      mature: { label: 'Adulto maduro', note: 'Mediana edad. Conviene vigilar el peso, los dientes y cualquier rigidez después del ejercicio.' },
      senior: { label: 'Sénior', note: 'Mayor. Lo habitual es recomendar dos revisiones al año y avisar al veterinario si cambia cuánto bebe, pesa o duerme.' },
    },
    tableTitle: 'Años de perro y años humanos para este tamaño',
    colDog: 'Edad del perro',
    colHuman: 'Años humanos',
    intro: [
      'Un perro alcanza la madurez de un adolescente humano en su primer año y la de un adulto joven en el segundo. Por eso el primer año equivale a unos 15 años humanos y el segundo a unos 9 más.',
      'A partir de ahí, cada año cuenta distinto según el tamaño: unos 4 años humanos en un perro pequeño y hasta 7 en uno gigante. Es la razón por la que un gran danés es mayor a los 7 años y un chihuahua todavía no.',
    ],
    sections: [
      {
        "h": "Por qué sigue viva la regla de los siete años, y por qué es errónea",
        "p": [
          "La cuenta es fácil, y ahí está casi todo su atractivo. También es la razón por la que sorprende que un perro de dos años ya haya terminado de crecer, sea plenamente maduro y haya dejado atrás la adolescencia, o que un veterinario diga que un terranova de siete años es un perro sénior.",
          "Los perros concentran su envejecimiento al principio. Un cachorro alcanza la madurez sexual antes del año, algo que a una persona le lleva trece o catorce años, y llega a su tamaño adulto en uno o dos años. Después el ritmo se frena y empieza a variar según el tamaño, que es justo lo que un único multiplicador no puede reflejar."
        ]
      },
      {
        "h": "Qué cambia en cada etapa",
        "sub": [
          {
            "h": "Cachorro, menos de un año",
            "p": [
              "Vacunas, el periodo de socialización y un crecimiento que se nota de una semana a otra. A los cachorros de raza grande conviene mantenerlos delgados y alejados del ejercicio intenso y repetitivo: las articulaciones en crecimiento son vulnerables, y hay buenas pruebas de que mantener delgados a los cachorros de raza grande reduce los problemas articulares más adelante."
            ]
          },
          {
            "h": "Adolescente, de uno a dos años",
            "p": [
              "La etapa que pilla a todo el mundo por sorpresa. El perro parece adulto y se comporta como un adolescente: deja de acudir a la llamada, el adiestramiento parece haberse esfumado y su seguridad se tambalea. También es una edad en la que muchos dueños renuncian a su perro. Se pasa."
            ]
          },
          {
            "h": "Adulto",
            "p": [
              "La etapa larga y tranquila. Lo que hay que vigilar es el peso: en el estudio de 13 millones de perros de EE. UU., los perros obesos vivieron alrededor de un año y medio menos que los de peso ideal, y el peso es algo que el dueño puede controlar."
            ]
          },
          {
            "h": "Adulto maduro y sénior",
            "p": [
              "Hocico canoso, le cuesta más levantarse y tiene menos ganas de paseos largos. Lo habitual es recomendar dos revisiones al año, porque en esta etapa un año es mucho tiempo. Los cambios en lo que bebe, en el apetito, en el peso o en el sueño merecen comentarse con el veterinario en lugar de achacarlos a «cosas de la edad»."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Fuentes: guía de la Asociación Médica Veterinaria Estadounidense (AVMA), citada por el AKC",
        "href": "https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/"
      },
      {
        "label": "Ritmo de envejecimiento según el tamaño, PetMD",
        "href": "https://www.petmd.com/dog/general-health/how-old-is-my-dog-in-human-years"
      },
      {
        "label": "Esperanza de vida: estudio de 2023 con 13 millones de perros de EE. UU.",
        "href": "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2023.1082102/full"
      }
    ],
    faqs: [
      {
        "q": "¿De verdad un año de perro equivale a siete años humanos?",
        "a": "No, y la regla falla en los dos sentidos. Un perro de un año no tiene «siete»: está más cerca de los quince, porque ya ha alcanzado su tamaño adulto y la madurez sexual, algo que un niño de siete años claramente no ha hecho. A partir de ahí, la regla exagera la edad de los perros pequeños y se queda corta con las razas gigantes. Todo indica que la regla de los siete años fue una simplificación comercial aproximada, no algo salido de la ciencia veterinaria."
      },
      {
        "q": "¿Por qué cambia la respuesta según el tamaño?",
        "a": "Los perros grandes envejecen más rápido después de la pubertad. Un gran danés se considera geriátrico hacia los seis o siete años; un chihuahua de la misma edad apenas ha llegado a la mediana edad. La causa todavía se discute (el crecimiento rápido parece tener un coste en daño celular y riesgo de cáncer), pero el patrón en sí es constante, y por eso las tablas veterinarias de edad se dividen por tamaño."
      },
      {
        "q": "¿Cómo se calcula el primer año?",
        "a": "El primer año cuenta como unos 15 años humanos y el segundo suma unos 9 más, así que un perro de dos años tiene alrededor de 24. Después, cada año de perro añade entre 4 y 7 años humanos según el tamaño. Ese peso de los primeros años refleja lo rápido que maduran los perros: uno de nueve meses ya puede reproducirse."
      },
      {
        "q": "¿Y la fórmula logarítmica que circula por ahí?",
        "a": "Un estudio de 2020 comparó la metilación del ADN en labradores y en personas y obtuvo la fórmula edad humana = 16 × ln(edad del perro) + 31. Según ella, un perro de un año tendría unos 31, el doble que en la tabla, y uno de doce años, unos 70. Se basó sobre todo en una sola raza, así que no tiene en cuenta el tamaño. Para la mayoría de los dueños, la tabla ajustada por tamaño es la herramienta más práctica."
      },
      {
        "q": "¿Cuándo es sénior mi perro?",
        "a": "Depende del tamaño, no de una cifra fija. Esta calculadora usa unos seis años para las razas gigantes, siete para las grandes, ocho para las medianas y diez para las pequeñas. No hay una edad aceptada por todos: la guía de la Asociación Médica Veterinaria Estadounidense la sitúa antes, entre los cinco y los seis años en las razas más grandes y a los siete en los perros pequeños, y muchos veterinarios cuentan el último cuarto de la esperanza de vida del perro. La mayoría recomienda pasar entonces a dos revisiones al año, porque los problemas que aparecen entre visitas anuales se tratan mejor si se detectan pronto."
      }
    ],
  },

  puppy: {
    slug: 'calculadora-peso-cachorro',
    title: '¿Cuánto pesará mi cachorro de adulto? Calculadora de peso',
    description:
      'Calcula el peso adulto de tu cachorro a partir de su peso y su edad actuales. Los cachorros alcanzan una proporción previsible de su peso adulto a cada edad, según el tamaño que vayan a tener.',
    h1: '¿Cuánto pesará tu cachorro de adulto?',
    lede: 'A cada edad, un cachorro ha alcanzado una parte previsible de su peso adulto, y esa parte depende de lo grande que vaya a ser. Introduce lo que pesa hoy.',
    short: 'Peso del cachorro',
    weightLabel: 'Peso actual (kg)',
    ageLabel: 'Edad (semanas)',
    classLabel: 'Tamaño adulto esperado',
    classes: {
      toy: 'Toy: hasta 5 kg (chihuahua, pomerania, yorkshire)',
      small: 'Pequeño: 6–11 kg (beagle, bulldog francés)',
      medium: 'Mediano: 12–25 kg (border collie, cocker)',
      large: 'Grande: 25–45 kg (labrador, pastor alemán)',
      giant: 'Gigante: más de 45 kg (gran danés, mastín)',
    },
    adult: 'Peso adulto estimado',
    range: 'Intervalo probable',
    grown: 'Crecimiento completado',
    weeksLeft: 'Semanas de crecimiento que le quedan',
    confidence: {
      low: 'Con menos de 12 semanas la estimación es aproximada: una pequeña diferencia ahora se multiplica mucho.',
      moderate: 'Una estimación razonable. Será bastante más precisa hacia los seis meses.',
      good: 'Ya ha hecho casi todo el crecimiento, así que esta estimación es fiable.',
    },
    intro: [
      'Los perros toy terminan de crecer hacia el año; los gigantes necesitan alrededor de año y medio, y a veces más. Por eso la misma edad significa cosas distintas: a las 16 semanas un toy ha alcanzado algo más de la mitad de su peso adulto y un gigante, cerca del 40 %.',
      'El resultado es una estimación con un margen de error que se muestra siempre. En un cachorro mestizo, elige el tamaño de los padres si lo conoces; si no, el veterinario puede orientarte.',
    ],
    sections: [
      {
        "h": "Cómo se calcula la estimación",
        "p": [
          "A una edad determinada, los cachorros han alcanzado una proporción bastante constante de su peso adulto, y esa proporción depende de lo grandes que vayan a ser. A las doce semanas, un perro de raza toy ha alcanzado alrededor del 43 % de su peso adulto; un gran danés, alrededor del 27 %.",
          "Así que el cálculo es una división: el peso de tu cachorro hoy, dividido entre la fracción del peso adulto típica de esa edad y ese tamaño. El margen que se muestra a cada lado se amplía en los cachorros más jóvenes, porque es ahí donde de verdad está la incertidumbre.",
          "Las fracciones proceden de las curvas de crecimiento de cachorros WALTHAM, basadas en unos 50.000 perros sanos (Salt y colaboradores, 2017). La calculadora usa la curva central, promediada entre machos y hembras. Las curvas empiezan a las doce semanas, así que por debajo de esa edad se usa una prolongación de la curva hecha por la propia calculadora."
        ]
      },
      {
        "h": "Hitos aproximados según el tamaño",
        "p": [
          "Porcentaje del peso adulto a las 12 semanas y a los 6 meses, y edad a la que termina de crecer:"
        ],
        "list": [
          "Toy: 43 % a las 12 semanas y 77 % a los 6 meses; termina de crecer hacia los 13 meses.",
          "Pequeño: 36 % a las 12 semanas y 73 % a los 6 meses; termina de crecer hacia los 15 meses.",
          "Mediano: 32 % a las 12 semanas y 71 % a los 6 meses; termina de crecer hacia los 16 meses.",
          "Grande: 29 % a las 12 semanas y 71 % a los 6 meses; termina de crecer hacia los 17 meses.",
          "Gigante: 27 % a las 12 semanas y 65 % a los 6 meses; termina de crecer hacia los 18 meses."
        ]
      },
      {
        "h": "Lo que importa más que la cifra",
        "p": [
          "El estado corporal cuenta más que el peso. Un cachorro que crece bien tiene unas costillas que se notan con facilidad bajo una capa fina, y una cintura visible cuando lo miras desde arriba. Eso vale diga lo que diga la báscula.",
          "Más rápido no es mejor, sobre todo en las razas grandes. Forzar el crecimiento con comida extra aumenta el riesgo de problemas articulares del desarrollo en los perros grandes. Precisamente por eso, los piensos para cachorros de raza grande se formulan con el calcio y la energía controlados.",
          "El crecimiento no es uniforme. Los cachorros crecen a estirones, a menudo acompañados de unos días en los que duermen y comen más. Dos semanas sin cambios seguidas de un salto son normales."
        ]
      }
    ],
    sources: [
      {
        "label": "Fuentes: curvas de crecimiento WALTHAM (Salt y colaboradores, 2017, PLOS ONE)",
        "href": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064"
      }
    ],
    faqs: [
      {
        "q": "¿Qué precisión tiene una calculadora de peso de cachorro?",
        "a": "La suficiente para elegir el tamaño de la jaula, no tanta como para tomarla al pie de la letra. Usa curvas de crecimiento de un estudio con unos 50.000 perros sanos, pero tu cachorro puede crecer más deprisa o más despacio que el centro de la curva. Antes de las doce semanas es aproximada: un cachorro de ocho semanas solo tiene entre un 15 y un 30 % de su peso adulto, así que un pequeño error ahora se multiplica. A partir de los seis meses mejora de forma constante. En mestizos de origen desconocido es una suposición, aunque normalmente mejor que calcularlo a ojo."
      },
      {
        "q": "¿Cuándo dejan de crecer los cachorros?",
        "a": "Depende del tamaño, pero menos de lo que se suele pensar. La mayoría de los perros, de cualquier tamaño, tienen alrededor del 95 % de su peso adulto al cumplir un año. Los toy terminan hacia el año, los pequeños y medianos hacia los 15 o 16 meses y los grandes hacia los 17. Los gigantes tardan unos 18 meses, y algunos siguen ganando cuerpo hasta los dos años."
      },
      {
        "q": "¿Se puede saber el tamaño adulto por las patas?",
        "a": "No de forma fiable. Unas patas grandes en un cachorro joven sí sugieren que le queda crecimiento, y es una señal real en el sentido de que los cachorros de raza grande acaban creciendo a la medida de sus patas, pero es solo cualitativa. El peso según la edad, comparado con una curva de crecimiento del tamaño adecuado, informa mucho más."
      },
      {
        "q": "Mi cachorro está por encima de la estimación. ¿Es un problema?",
        "a": "No por sí solo: cada perro es distinto y la estimación es un punto medio. Importa más el estado corporal: deberías notarle las costillas con facilidad bajo una capa fina y verle la cintura desde arriba. Sobrealimentar a un cachorro de raza grande para que crezca más rápido es claramente perjudicial y aumenta el riesgo de enfermedad articular del desarrollo. Si tienes dudas, pregunta a tu veterinario."
      },
      {
        "q": "¿Y si no sé de qué raza es?",
        "a": "Elige el tamaño que esperas que tenga de adulto, basándote en los padres si los has visto. Si no tienes ni idea, un identificador de razas por foto puede sugerirte a qué razas se parece tu cachorro, y la ficha de cada raza indica su intervalo de peso adulto."
      }
    ],
  },

  food: {
    slug: 'calculadora-comida-perro',
    title: 'Calculadora de comida para perros: ¿cuánto debe comer mi perro?',
    description:
      'Calcula las calorías diarias que necesita tu perro con la fórmula que usan los veterinarios y conviértelas en gramos de su pienso. Para cachorros, adultos, perros sénior y perros que deben adelgazar.',
    h1: '¿Cuánto debe comer tu perro?',
    lede: 'La tabla del saco está pensada para un perro medio que no existe. Esta calculadora usa la fórmula veterinaria estándar y la convierte en gramos de tu pienso.',
    short: 'Comida y calorías',
    weightLabel: 'Peso del perro (kg)',
    profileLabel: 'Etapa y actividad',
    profiles: {
      'puppy-young': { label: 'Cachorro, menos de 4 meses', description: 'Crece muy rápido. Suele comer tres o cuatro veces al día.' },
      'puppy-older': { label: 'Cachorro, de 4 meses a adulto', description: 'El crecimiento se frena. La mayoría pasa a dos tomas al día en esta etapa.' },
      neutered: { label: 'Adulto castrado o esterilizado', description: 'El caso más común. La castración reduce las necesidades de energía, por eso muchos perros engordan después.' },
      intact: { label: 'Adulto sin castrar', description: 'Necesita algo más que un perro castrado del mismo peso.' },
      active: {
        label: 'Activo o de trabajo',
        description: 'Horas de trabajo o ejercicio real cada día: pastoreo, caza, canicross. No un paseo largo.',
        warning: 'Un perro de trabajo de verdad puede necesitar entre dos y cinco veces su requerimiento en reposo, y de cinco a once con un trabajo muy intenso. Si trabaja duro, esta cifra puede quedarse corta.',
      },
      inactive: { label: 'Poco activo o con tendencia a engordar', description: 'Paseos cortos, mucho sofá, o un perro que gana peso con facilidad.' },
      'weight-loss': {
        label: 'Necesita adelgazar',
        description: 'Introduce el peso objetivo, no el peso actual.',
        warning: 'La pérdida de peso debe supervisarla un veterinario. Con tan pocas calorías, el pienso normal puede quedarse corto de nutrientes, por eso se suele recomendar un alimento específico para adelgazar. El objetivo es perder entre un 1 y un 2 % del peso corporal por semana.',
      },
      senior: { label: 'Sénior, menos activo', description: 'Los perros mayores suelen necesitar menos, aunque algunos necesitan más si están perdiendo masa.' },
      pregnant: {
        label: 'Gestante, últimas tres semanas',
        description: 'Las necesidades suben con rapidez al final de la gestación.',
        warning: 'Las necesidades cambian de una semana a otra durante la gestación y la lactancia. Una perra lactante puede necesitar de tres a seis veces o más su requerimiento en reposo. Consulta con tu veterinario.',
      },
      nursing: {
        label: 'Amamantando una camada',
        description: 'La mayor demanda de energía que tiene un perro sano. Varía muchísimo con el tamaño de la camada.',
        warning: 'Es un punto medio aproximado de un intervalo muy amplio. A las perras lactantes se les suele dejar comida a libre disposición. Pregunta a tu veterinario.',
      },
    },
    kcalLabel: 'Energía del pienso (kcal por 100 g), opcional',
    kcalHint: 'Aparece en el saco, a veces como kcal/kg: divide esa cifra entre 10.',
    perDay: 'Calorías al día',
    range: 'Intervalo razonable',
    grams: 'Gramos de este pienso al día',
    meals: 'Tomas al día',
    perMeal: 'por toma',
    byWeight: {"h": "Cuánta comida dar a un perro según su peso: tabla", "p": "La tabla usa la misma fórmula que la calculadora, para un pienso con {kcal} kcal por 100 g. Si en tu saco aparece otra cifra, introdúcela arriba. Es la cantidad para todo el día, no por toma, y es un punto de partida: dos perros del mismo peso pueden necesitar un 30 % más o menos. Para un cachorro, usa su peso actual.", "weight": "Peso del perro", "neutered": "Adulto esterilizado", "intact": "Adulto sin esterilizar", "puppy": "Cachorro desde los 4 meses", "gram": "g", "kcal": "kcal", "kg": "kg"},
    intro: [
      'El cálculo parte del requerimiento energético en reposo, 70 × (peso en kg)^0,75, y lo multiplica por un factor según la etapa de vida y la actividad. Es la misma fórmula que usan los veterinarios como punto de partida.',
      'Es un punto de partida, no una receta. Dos perros del mismo peso pueden necesitar hasta un 30 % más o menos. Ajusta la ración según su condición corporal: deberías notarle las costillas con facilidad bajo una capa fina de grasa y verle la cintura desde arriba.',
    ],
    sections: [
      {
        "h": "La fórmula, y por qué no es lineal",
        "p": [
          "Las necesidades de energía dependen de la superficie corporal más que del peso, así que el cálculo veterinario estándar eleva el peso a 0,75 en lugar de multiplicarlo directamente:",
          "RER = 70 × (peso en kg)^0,75",
          "El RER es el requerimiento energético en reposo, lo que gasta un perro sin hacer nada. Multiplícalo por un factor según la etapa de vida, si está castrado o no y su actividad, y obtendrás lo que debe comer de verdad. La consecuencia práctica del exponente es que un perro de 41 kg no come cuatro veces y media lo que uno de 9 kg. Come aproximadamente el triple."
        ]
      },
      {
        "h": "Los multiplicadores",
        "p": [
          "Las cifras de cachorros y adultos siguen el Manual Merck de Veterinaria; las demás están dentro de los intervalos de las guías de 2021 de la AAHA (American Animal Hospital Association), o cerca de ellos. Esas guías dan valores algo más bajos para los adultos: de 1,4 a 1,6 si están castrados y de 1,6 a 1,8 si no lo están. Ninguna de las dos fuentes da una cifra para perros sénior, así que esa es una estimación propia de la calculadora. La calculadora muestra un margen del 15 % por arriba y por abajo, pero un perro sano puede necesitar un 30 % más o menos que otro del mismo peso, y a veces alejarse todavía más de la estimación.",
          "Factor por el que se multiplica el requerimiento en reposo en cada caso:"
        ],
        "list": [
          "Cachorro, menos de 4 meses: × 3,0",
          "Cachorro, de 4 meses a adulto: × 2,0",
          "Adulto castrado o esterilizado: × 1,6",
          "Adulto sin castrar: × 1,8",
          "Activo o de trabajo: × 2,5",
          "Poco activo o con tendencia a engordar: × 1,3",
          "Necesita adelgazar: × 1,0, calculado con el peso objetivo",
          "Sénior, menos activo: × 1,4",
          "Gestante, últimas tres semanas: × 3,0",
          "Amamantando una camada: × 4,0"
        ]
      },
      {
        "h": "Fíjate en el perro, no en la calculadora",
        "p": [
          "La cifra de arriba es un punto de partida. Lo que importa es la condición corporal, que se evalúa con las manos cada dos semanas o así.",
          "Mantener al perro delgado es lo más eficaz que está en manos del dueño. Los perros que se mantienen con una condición corporal delgada toda la vida conservan la movilidad durante más tiempo y necesitan menos tratamientos por problemas articulares que sus hermanos de camada alimentados con más cantidad.",
          "Escala de condición corporal, de 1 a 9:"
        ],
        "list": [
          "1–3, demasiado delgado: costillas, columna y huesos de la cadera visibles a distancia, sin cobertura de grasa. Aumenta la comida y consulta al veterinario.",
          "4–5, ideal: costillas fáciles de notar bajo una fina capa de grasa, cintura visible desde arriba y vientre recogido visto de lado.",
          "6–7, sobrepeso: costillas difíciles de notar, cintura apenas visible, grasa sobre la columna y la base de la cola. Reduce la ración un 10 % y vuelve a evaluar al cabo de un mes.",
          "8–9, obesidad: costillas imposibles de palpar, depósitos de grasa evidentes, sin cintura. Necesita un plan supervisado por el veterinario, no una dieta drástica."
        ]
      }
    ],
    sources: [
      {
        "label": "Fuentes: Manual Merck de Veterinaria, necesidades energéticas de mantenimiento",
        "href": "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"
      },
      {
        "label": "Guías de nutrición de la AAHA (2021)",
        "href": "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf"
      }
    ],
    faqs: [
      {
        "q": "¿Cuántas calorías necesita mi perro al día?",
        "a": "Parte del requerimiento energético en reposo: 70 × (peso corporal en kg) elevado a 0,75. Multiplícalo por un factor según la etapa de vida y la actividad: alrededor de 1,6 para un adulto castrado, 1,8 para uno sin castrar, 2,0 para un cachorro en crecimiento de más de cuatro meses y 3,0 para uno más joven. La calculadora de arriba hace este cálculo y convierte el resultado en gramos del pienso que le das."
      },
      {
        "q": "¿Por qué no coincide con la tabla del saco?",
        "a": "Las tablas del saco son intervalos amplios pensados para un perro medio y suelen quedarse largas. Además, no pueden saber si tu perro está castrado, es mayor, trabaja o se pasa el día tumbado en el sofá, y todo eso cambia mucho sus necesidades. Usa el saco como comprobación orientativa y la condición corporal de tu perro como la medida real."
      },
      {
        "q": "¿Una o dos tomas al día?",
        "a": "Dos tomas al día van bien a la mayoría de los perros adultos y reparten la carga del aparato digestivo. Los cachorros necesitan comer más a menudo: tres o cuatro veces al día antes de los cuatro meses. Hay algunas pruebas de que a las razas de tórax profundo les convienen tomas más pequeñas y frecuentes y no hacer ejercicio justo después de comer, por el riesgo de dilatación y torsión de estómago."
      },
      {
        "q": "Mi perro tiene sobrepeso. ¿A qué ritmo debe adelgazar?",
        "a": "Despacio y con el veterinario de por medio. Un objetivo habitual es perder entre un 1 y un 2 % del peso corporal por semana. Calcula a partir del peso objetivo y no del actual, y pide al veterinario que confirme ese objetivo: la obesidad suele ir acompañada de problemas de salud que cambian el plan. Las dietas drásticas son peligrosas."
      },
      {
        "q": "¿Cuentan los premios?",
        "a": "Sí, y son el motivo habitual por el que fracasa un plan de alimentación cuidadoso. La recomendación estándar es que los premios no superen el 10 % de las calorías diarias, reduciendo la comida principal para dejarles hueco. Un solo snack dental grande puede tener más de 100 kcal, una parte considerable de lo que necesita al día un perro pequeño."
      },
      {
        "q": "¿Cómo sé si el cálculo es el adecuado para mi perro?",
        "a": "Dale esa cantidad durante dos o tres semanas y luego comprueba su condición corporal, no solo la báscula. Deberías notarle las costillas con facilidad bajo una capa fina, verle la cintura desde arriba y ver que el vientre se recoge cuando lo miras de lado. Si no es así, ajusta la ración alrededor de un 10 % y vuelve a evaluar al cabo de otras dos semanas."
      }
    ],
  },

  chocolate: {
    slug: 'calculadora-chocolate-perros',
    title: 'Mi perro ha comido chocolate: calculadora de toxicidad',
    description:
      'Calcula si la cantidad de chocolate que ha comido tu perro es peligrosa según el tipo de chocolate, la cantidad y su peso. Incluye qué hacer con las uvas y las pasas, para las que no existe una dosis segura.',
    h1: 'Tu perro ha comido chocolate. ¿Es grave?',
    lede: 'El riesgo depende del tipo de chocolate, de la cantidad y del peso del perro: un lametón de chocolate blanco y una onza de chocolate de repostería no son lo mismo.',
    short: 'Chocolate y uvas',
    callFirst: 'Si acaba de ocurrir, llama primero a tu veterinario o a un servicio de urgencias veterinarias y calcula después. El tratamiento es mucho más eficaz en las dos primeras horas.',
    weightLabel: 'Peso del perro (kg)',
    typeLabel: 'Tipo de chocolate',
    types: {
      white: { label: 'Chocolate blanco', note: 'Apenas contiene teobromina. La grasa y el azúcar pueden causar igualmente malestar digestivo o, en grandes cantidades, pancreatitis.' },
      milk: { label: 'Chocolate con leche', note: 'El más habitual: tabletas, bombones y la mayoría de las cajas surtidas.' },
      dark: { label: 'Negro, hasta 50 % de cacao', note: 'Más de tres veces más potente que el chocolate con leche. Si no encuentras el porcentaje, elige 51–70 %.' },
      'dark-70': { label: 'Negro, 51–70 % de cacao', note: 'Casi cinco veces más potente que el chocolate con leche.' },
      'extra-dark': { label: 'Negro, 71–85 % de cacao', note: 'Casi seis veces más potente que el chocolate con leche.' },
      baking: { label: 'De repostería sin azúcar, o más del 85 %', note: 'Una de las formas más peligrosas. Una sola onza es una dosis seria para un perro pequeño.' },
      'cocoa-powder': { label: 'Cacao en polvo', note: 'La forma común más concentrada.' },
      'cocoa-mulch': { label: 'Mantillo de cáscara de cacao', note: 'Acolchado de jardín hecho con cáscaras de cacao. La concentración varía más de diez veces entre productos, así que se usa la más alta publicada.' },
    },
    amountLabel: 'Cantidad que ha comido (g)',
    amountHint: 'Una tableta normal pesa unos 100 g. Si no estás seguro, calcula por lo alto.',
    dose: 'Dosis',
    doseUnit: 'mg de metilxantinas por kg',
    total: 'Total ingerido',
    totalUnit: 'mg de teobromina y cafeína',
    signsStart: 'Los síntomas suelen empezar',
    signsStartValue: '6–12 h después',
    whatToDo: 'Qué hacer',
    watchFor: 'Qué vigilar',
    levels: {
      monitor: {
        headline: 'Por debajo de la dosis que suele causar intoxicación, pero llama igualmente a tu veterinario',
        expected: 'Las dosis inferiores a unos 20 mg/kg no suelen asociarse a signos de intoxicación. La grasa y el azúcar pueden causar vómitos, diarrea o, en grandes cantidades, pancreatitis.',
        action: 'Llama a tu veterinario y dile el tipo de chocolate, la cantidad y el peso de tu perro. Puede que solo te aconseje observarlo en casa, pero esa decisión le corresponde a él, no a una calculadora.',
        signs: ['Vómitos', 'Diarrea', 'Sed', 'Inquietud'],
      },
      concerning: {
        headline: 'Suficiente para esperar malestar digestivo e inquietud',
        expected: 'Las dosis a partir de unos 20 mg/kg se asocian a vómitos, diarrea, más sed y agitación.',
        action: 'Llama ahora a tu veterinario o a urgencias veterinarias. Si lo ha comido en las últimas horas, quizá quieran provocarle el vómito, y cuanto antes mejor.',
        signs: ['Vómitos', 'Diarrea', 'Sed excesiva', 'Inquietud o hiperactividad', 'Jadeo'],
      },
      serious: {
        headline: 'En el intervalo asociado a efectos sobre el corazón: trátalo como urgente',
        expected: 'A partir de unos 40 mg/kg son probables los efectos cardíacos: taquicardia, arritmias y tensión alta.',
        action: 'Llama ahora a tu veterinario y avisa de que vas para allá. No esperes a ver si aparecen síntomas.',
        signs: ['Taquicardia', 'Ritmo cardíaco irregular', 'Temblores', 'Inquietud intensa', 'Vómitos y diarrea'],
      },
      critical: {
        headline: 'En el intervalo asociado a convulsiones. Es una urgencia',
        expected: 'A partir de unos 60 mg/kg se describen convulsiones y arritmias que ponen en peligro la vida. Dosis de este nivel han sido mortales.',
        action: 'Es una urgencia. Ve de inmediato a un veterinario y llama por el camino para que se preparen.',
        signs: ['Convulsiones', 'Colapso', 'Arritmias peligrosas', 'Rigidez muscular', 'Temperatura alta'],
      },
    },
    grapes: {
      title: 'Uvas y pasas: no hay calculadora',
      headline: 'Cualquier cantidad se trata como una urgencia. Llama ahora a tu veterinario.',
      explanation: 'No se conoce una cantidad segura de uvas, pasas, sultanas o pasas de Corinto para los perros. La toxicidad no depende de la cantidad como en el chocolate: algunos perros comen muchas sin efecto y otros sufren un fallo renal agudo con unas pocas. Como no se puede saber de antemano qué tipo de perro es el tuyo, la recomendación veterinaria es tratar toda ingestión como potencialmente grave.',
      action: 'Llama de inmediato a tu veterinario, sea cual sea la cantidad. Si las ha comido hace poco, normalmente querrán provocarle el vómito y ponerle suero, algo que funciona mucho mejor antes de que empiece el daño renal.',
      signs: ['Vómitos o diarrea, normalmente en menos de 12 horas', 'Letargo, debilidad o estar más callado de lo normal', 'Pérdida de apetito', 'Beber u orinar más de lo habitual, o no orinar nada', 'Dolor abdominal'],
      timeline: 'Los vómitos suelen aparecer en 6–12 horas. Los signos de daño renal pueden tardar de 24 a 72 horas, y para entonces el tratamiento es mucho más difícil. Que el perro parezca estar bien esa misma noche no significa que esté fuera de peligro.',
    },
    intro: [
      'La toxicidad del chocolate depende de las metilxantinas (teobromina y cafeína) por kilo de peso. Los signos suelen empezar a partir de unos 20 mg/kg, los efectos cardíacos hacia los 40 mg/kg y las convulsiones hacia los 60 mg/kg.',
      'La concentración cambia muchísimo de un producto a otro: el cacao en polvo tiene cientos de veces más metilxantinas que el chocolate blanco. Las cifras son estimaciones, y quien pesa a ojo una caja a medio comer no puede ser preciso. Toma el resultado como una guía y llama al veterinario.',
    ],
    sections: [
      {
        "h": "Por qué el tipo de chocolate importa más que la cantidad",
        "p": [
          "Los perros metabolizan la teobromina mucho más despacio que las personas: su vida media en el perro es de unas 17 horas. Por eso los efectos son más intensos y duran más, y por eso un perro puede necesitar tratamiento de soporte durante más de un día.",
          "La concentración varía enormemente de un producto a otro, y esa variación pesa más que todo lo demás. Cada cifra del chocolate negro corresponde al extremo superior de su intervalo, para no contar una tableta como más suave de lo que es. Aun así, el contenido real varía entre productos y lotes, otra razón más para tomar el resultado como una guía y llamar al veterinario en lugar de hacer tu propio diagnóstico.",
          "Las dosis, la concentración de cada tipo y la forma de estimar un chocolate negro a partir de su porcentaje de cacao siguen el Manual Merck de Veterinaria, que advierte de que pueden producirse signos graves e incluso la muerte con dosis más bajas que el intervalo letal habitual.",
          "Teobromina y cafeína por gramo, según el tipo:"
        ],
        "list": [
          "Chocolate blanco: 0,04 mg/g",
          "Chocolate con leche: 2,3 mg/g",
          "Negro, hasta 50 % de cacao: 7,8 mg/g",
          "Negro, 51–70 % de cacao: 10,9 mg/g",
          "Negro, 71–85 % de cacao: 13,2 mg/g",
          "De repostería sin azúcar, o más del 85 %: 15,5 mg/g",
          "Cacao en polvo: 28,5 mg/g",
          "Mantillo de cáscara de cacao: 29,8 mg/g"
        ]
      },
      {
        "h": "Qué significan los intervalos de dosis",
        "p": [
          "Son umbrales para un perro adulto sano típico. Un cachorro, un perro mayor o uno con una enfermedad cardíaca puede reaccionar con una dosis menor, y nadie que pese a ojo una caja a medio comer puede ser preciso con la cantidad. Toma los intervalos como una orientación, no como un permiso.",
          "Lo que se asocia en general a cada dosis:"
        ],
        "list": [
          "Menos de 20 mg/kg: signos de intoxicación improbables. La grasa y el azúcar pueden causar igualmente vómitos o diarrea.",
          "20–40 mg/kg: vómitos, diarrea, sed, inquietud.",
          "40–60 mg/kg: taquicardia, ritmo cardíaco anormal, temblores.",
          "Más de 60 mg/kg: convulsiones y arritmias que ponen en peligro la vida. Dosis de este nivel han sido mortales."
        ]
      },
      {
        "h": "Otros peligros que conviene conocer",
        "list": [
          "Xilitol (azúcar de abedul): en chicles sin azúcar, algunas cremas de cacahuete y productos horneados. Provoca una bajada peligrosa del azúcar en sangre e insuficiencia hepática. Es extremadamente tóxico en cantidades mínimas: trátalo como una urgencia.",
          "Cebolla, ajo, puerro y cebollino: dañan los glóbulos rojos. Cuentan cocinados, crudos o en polvo, y los signos pueden tardar días en aparecer.",
          "Nueces de macadamia: causan debilidad, temblores y fiebre, normalmente en menos de 12 horas.",
          "Alcohol y masa de pan cruda: la masa fermenta en el estómago y produce alcohol. Ambos pueden poner en peligro la vida.",
          "Ibuprofeno, paracetamol y otros analgésicos humanos: nunca des a un perro analgésicos para personas. Causan úlceras de estómago e insuficiencia renal o hepática."
        ]
      }
    ],
    sources: [
      {
        "label": "Fuentes: Manual Merck de Veterinaria, intoxicación por chocolate",
        "href": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      }
    ],
    faqs: [
      {
        "q": "¿Cuánto chocolate es tóxico para un perro?",
        "a": "Depende mucho más del tipo que de la cantidad. La toxicidad va en función de las metilxantinas (teobromina más cafeína) por kilo de peso corporal. Los signos suelen empezar hacia los 20 mg/kg, los efectos cardíacos hacia los 40 mg/kg y las convulsiones hacia los 60 mg/kg. El cacao en polvo es casi trece veces más potente que el chocolate con leche, y un chocolate negro del 70 %, casi cinco veces, así que la misma cantidad puede suponer un malestar de estómago o una urgencia."
      },
      {
        "q": "¿Cuánto chocolate es peligroso para un perro de 9 kg?",
        "a": "En un perro de 9 kg, los signos de intoxicación pueden empezar a partir de unos 79 g de chocolate con leche, pero con solo unos 11 g de chocolate de repostería sin azúcar. Llama a tu veterinario sea cual sea la cantidad: los productos varían y algunos perros reaccionan con menos."
      },
      {
        "q": "Mi perro ha comido chocolate pero parece estar bien. ¿Tengo que llamar igualmente?",
        "a": "Sí. Los signos suelen tardar entre 6 y 12 horas en aparecer, y el tratamiento funciona mucho mejor antes de que empiecen. Provocar el vómito es más útil en las dos primeras horas, aunque el veterinario puede hacerlo todavía unas horas después, así que esperar a ver qué pasa puede costarte el tratamiento más sencillo. La primera llamada debe ser a tu propio veterinario."
      },
      {
        "q": "¿Cuánto tardan en aparecer los signos de intoxicación por chocolate?",
        "a": "Normalmente entre 6 y 12 horas, aunque pueden empezar en unas 2. Los perros eliminan la teobromina despacio (su vida media es de unas 17 horas), así que en los casos graves los signos pueden durar hasta 72 horas."
      },
      {
        "q": "¿Cuántas uvas son peligrosas para un perro?",
        "a": "No se conoce un número seguro, y en esto las uvas son realmente distintas del chocolate. Algunos perros comen muchas sin ningún efecto; otros sufren un fallo renal agudo con unas pocas. El Manual Merck de Veterinaria advierte de que más de una uva o pasa por cada 4,5 kg de peso corporal puede bastar. Como nadie puede saber de antemano qué tipo de perro es el tuyo, lo más seguro es tratar cualquier ingestión de uvas, pasas, sultanas o pasas de Corinto como una urgencia y llamar enseguida."
      },
      {
        "q": "¿Debo provocarle el vómito?",
        "a": "No, salvo que te lo indique un veterinario o un servicio de urgencias veterinarias. Provocar el vómito es un error en varias situaciones, por ejemplo si el perro ya se encuentra mal, tiene temblores o ha ingerido una sustancia cáustica, y los métodos caseros como la sal pueden ser peligrosos por sí mismos. Llama primero: te dirán si debes hacerlo y cómo."
      },
      {
        "q": "¿El chocolate blanco es seguro?",
        "a": "Casi no contiene teobromina, así que una intoxicación por metilxantinas es improbable. Eso no significa que sea seguro: la grasa y el azúcar pueden causar un malestar de estómago importante y, en grandes cantidades, pancreatitis, que es grave por sí misma. Los envoltorios y el papel de aluminio añaden su propio riesgo de obstrucción."
      }
    ],
  },

  pregnancy: {
    slug: 'calculadora-embarazo-perra',
    title: 'Calculadora de embarazo de la perra: fecha de parto y calendario',
    description:
      'Calcula la fecha probable de parto de tu perra a partir de la monta, la ovulación o el pico de LH, con la ventana de parto y un calendario semana a semana con las visitas al veterinario.',
    h1: '¿Cuándo nacerán los cachorros?',
    lede: 'La gestación de la perra dura unos 63 días, pero contados desde la ovulación y no desde la monta. Esa diferencia explica por qué tantas camadas «se adelantan».',
    short: 'Fecha de parto',
    dateLabel: 'Fecha',
    basisLabel: 'La fecha corresponde a',
    bases: {
      mating: { label: 'Primera monta', description: 'El punto de partida habitual y el menos preciso: los espermatozoides sobreviven varios días, así que la concepción puede ser días después de la monta.' },
      ovulation: { label: 'Ovulación (por progesterona)', description: 'Si tu veterinario determinó la ovulación con análisis de progesterona, esta es la fecha precisa: normalmente acierta con uno o dos días de margen.' },
      'lh-surge': { label: 'Pico de LH', description: 'La ovulación llega unos dos días después del pico de LH, así que el parto es unos 65 días después.' },
    },
    due: 'Fecha probable de parto',
    window: 'Ventana de parto',
    dayOf: 'Día de gestación',
    daysToGo: 'Días que faltan',
    timelineTitle: 'Calendario de la gestación',
    dayWord: 'Día',
    vetBadge: 'Veterinario',
    milestones: [
      { title: 'Punto de partida', detail: 'Día cero de este cálculo.' },
      { title: 'Fecundación completada', detail: 'Los embriones viajan hacia el útero. Todavía no se nota nada y ella estará completamente normal.' },
      { title: 'Implantación', detail: 'Los embriones se implantan en la pared del útero. Algunas perras pierden el apetito por estos días.' },
      { title: 'Posibles náuseas', detail: 'Unos días con menos apetito o náuseas son frecuentes y suelen pasar pronto.' },
      { title: 'La ecografía puede confirmar la gestación', detail: 'A partir del día 25, una ecografía puede confirmar la gestación y comprobar los latidos. No sirve para contar los cachorros con fiabilidad. Si no se ve nada, pregunta si conviene repetirla una semana después.' },
      { title: 'Aumenta el apetito', detail: 'Las necesidades de energía empiezan a subir. La mayoría de los veterinarios aconsejan pasar a un pienso de cachorro o de alta energía, en tomas más pequeñas y frecuentes. Evita el pienso de cachorro de raza grande: su equilibrio de calcio no es adecuado para ella.' },
      { title: 'La radiografía permite contar los cachorros', detail: 'Los esqueletos empiezan a verse hacia el día 45, pero el recuento es más fiable a partir del día 55. Pide cita con tiempo. Saber cuántos son importa durante el parto: indica cuándo ha terminado.' },
      { title: 'Prepara la paridera', detail: 'Móntala ya y deja que duerma en ella, para que le resulte familiar cuando empiece el parto.' },
      { title: 'Empieza a tomarle la temperatura', detail: 'Dos veces al día. Lo normal es entre 37,8 y 39,2 °C. Lo que buscas es una bajada por debajo de 37,2 °C, que suele producirse entre 8 y 24 horas antes del primer cachorro. Es breve y puede pasar desapercibida.' },
      { title: 'Se abre la ventana de parto', detail: 'Desde ahora no conviene dejarla sola mucho tiempo. Si el parto empieza antes de esta fecha, llama al veterinario: los cachorros podrían ser prematuros.' },
      { title: 'Fecha probable de parto', detail: 'La media. Los partos perfectamente normales ocurren antes y después.' },
      { title: 'Se cierra la ventana de parto', detail: 'Si todavía no ha parido, llama a tu veterinario aunque parezca estar bien. No esperes a esta fecha si la temperatura bajó hace 24 horas y el parto no ha empezado.' },
    ],
    redFlagsTitle: 'Llama al veterinario durante el parto si',
    redFlags: [
      'Hay contracciones fuertes durante 30 minutos sin que nazca ningún cachorro',
      'Pasan más de 2 horas entre cachorros y sabes que quedan más',
      'Han pasado más de 24 horas desde la bajada de temperatura sin que empiece el parto',
      'Lleva más de 24 horas inquieta, jadeando o preparando el nido sin empezar a empujar',
      'Aparece un flujo verde o negro antes del primer cachorro',
      'Hay sangrado de sangre fresca, o dolor y angustia evidentes',
      'Ha pasado el día 65 desde la ovulación, o el 70 desde la monta, sin signos de parto',
    ],
    intro: [
      'Contada desde la ovulación, la gestación canina es muy constante: 63 días con uno o dos de margen. Contada desde la monta varía mucho más, entre 56 y 70 días, porque la perra puede ser montada varios días antes de ovular.',
      'Por eso la calculadora muestra una ventana y no un solo día, y por eso la ventana es más estrecha si la fecha procede de un análisis de progesterona.',
    ],
    sections: [
      {
        "h": "Por qué la fecha de la monta engaña",
        "p": [
          "Como, contada desde la monta, la gestación parece variar tanto, muchos criadores concluyen que algunas camadas simplemente se adelantan.",
          "Normalmente no es así. Los espermatozoides pueden seguir siendo viables en el aparato reproductor hasta una semana, y una perra puede ser montada varios días antes de ovular. Una camada que llega «el día 58» después de la monta muchas veces nace exactamente 63 días después de una ovulación que nadie midió. Por eso merece la pena determinar la ovulación con análisis de progesterona cuando la fecha importa."
        ]
      },
      {
        "h": "Las tres fases del parto",
        "sub": [
          {
            "h": "Primera fase: normalmente de 6 a 24 horas",
            "p": [
              "Inquietud, jadeo, temblores, preparación del nido, rechazo de la comida y a veces vómitos. El cuello del útero se está dilatando y las contracciones todavía no se ven. Si esto dura más de 24 horas sin que empiece a empujar, llama a tu veterinario."
            ]
          },
          {
            "h": "Segunda fase: el nacimiento",
            "p": [
              "Empujes visibles y, normalmente, un cachorro en los 30 minutos siguientes a su inicio. Después, los cachorros llegan con una separación de entre unos minutos y dos horas. Muchos nacen con las patas traseras por delante, algo normal en los perros. Treinta minutos de empujes fuertes sin que salga un cachorro es el momento de llamar."
            ]
          },
          {
            "h": "Tercera fase: las placentas",
            "p": [
              "Hay una placenta por cada cachorro, y sale entre los nacimientos siguientes o en el plazo de un día aproximadamente. Las madres suelen comérselas, así que es habitual que la cuenta no cuadre. Llama a tu veterinario si en los días siguientes el flujo huele mal o aumenta, o si la perra no parece encontrarse bien."
            ]
          }
        ]
      },
      {
        "h": "Prepárate con antelación",
        "p": [
          "Antes de la fecha de parto, apunta el teléfono de urgencias fuera de horario de tu veterinario y la dirección de la clínica de urgencias más cercana. Los partos rara vez ocurren a una hora cómoda, y buscar un número a las tres de la madrugada con la perra en apuros no es lo que quieres estar haciendo."
        ]
      }
    ],
    sources: [
      {
        "label": "Fuentes: Manual Merck de Veterinaria, el parto en perras y gatas",
        "href": "https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens"
      },
      {
        "label": "Cornell, el proceso normal del parto",
        "href": "https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/normal-whelping-process"
      }
    ],
    faqs: [
      {
        "q": "¿Cuánto dura el embarazo de una perra?",
        "a": "Unos 63 días desde la ovulación, una cifra notablemente constante. Desde la fecha de la monta parece mucho más variable, de unos 56 a 70 días, pero es porque los espermatozoides pueden sobrevivir hasta una semana en el aparato reproductor, así que la concepción puede producirse días después de la monta. Si tu veterinario determinó la ovulación con análisis de progesterona, la cifra de 63 días acierta con uno o dos días de margen."
      },
      {
        "q": "¿Cuándo puede confirmar el veterinario la gestación?",
        "a": "Una ecografía a partir del día 25 aproximadamente confirma la gestación y comprueba los latidos, aunque no es fiable para contar los cachorros. Un análisis de sangre de relaxina funciona a partir de los días 22–27; si sale negativo, conviene repetirlo una semana después. Para saber cuántos cachorros esperar hace falta una radiografía: los esqueletos empiezan a verse hacia el día 45, y el recuento es más fiable a partir del día 55."
      },
      {
        "q": "¿Por qué importa saber cuántos cachorros hay?",
        "a": "Porque te dice cuándo ha terminado el parto. Sin ese dato, una perra que ha parido cuatro cachorros y todavía tiene un quinto dentro puede parecer que simplemente está descansando. Saber el número marca la diferencia entre llamar al veterinario en el momento justo y darte cuenta demasiado tarde."
      },
      {
        "q": "¿Qué significa la bajada de temperatura?",
        "a": "La temperatura normal de un perro es de unos 37,8–39,2 °C. Suele bajar de 37,2 °C entre 8 y 24 horas antes del primer cachorro, cuando cae la progesterona. Tómasela dos veces al día a partir de la fecha indicada en el calendario de arriba. La bajada es breve y fácil de pasar por alto, así que el parto puede empezar sin que la hayas visto. Si la temperatura baja y el parto no ha empezado en 24 horas, llama a tu veterinario."
      },
      {
        "q": "¿Cómo sé si algo va mal?",
        "a": "Contracciones fuertes durante 30 minutos sin que nazca ningún cachorro, más de dos horas entre cachorros cuando quedan más, un flujo verde o negro antes del primer cachorro, o pasar del día 65 desde la ovulación (el 70 desde la monta): cualquiera de estas situaciones justifica una llamada. Los problemas en el parto se complican deprisa, y los veterinarios prefieren con mucho que los llames pronto."
      },
      {
        "q": "¿Debe comer más?",
        "a": "No mucho durante las cinco primeras semanas: sobrealimentarla al principio no ayuda. Hacia la sexta semana la demanda sube con fuerza, y la mayoría de los veterinarios aconsejan pasar a un pienso de cachorro o de alto rendimiento, repartido en tomas más pequeñas y frecuentes, porque cada vez queda menos espacio para un estómago lleno. Evita el pienso de cachorro de raza grande, cuyo equilibrio de calcio no es adecuado para una perra gestante. Después, la lactancia supone la mayor demanda de energía de su vida."
      }
    ],
  },
};
