import type { LocaleStrings } from './types';

/** Brazilian Portuguese: the larger audience, and understood in Portugal. */
export const pt: LocaleStrings = {
  code: 'pt',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  dir: 'ltr',
  name: 'Português',

  common: {
    home: 'Início',
    englishVersion: 'Versão completa em inglês',
    moreTools: 'Mais calculadoras',
    faqTitle: 'Perguntas frequentes',
    medical:
      'Estas são informações gerais, não uma orientação veterinária. A calculadora não pode examinar o seu cachorro nem conhece o histórico dele. Em caso de dúvida, fale com o seu veterinário.',
    aboutSite: 'A PawLabs é uma enciclopédia independente de raças de cães. O restante do site está em inglês.',
    about: 'Sobre nós',
    privacy: 'Privacidade',
    contact: 'Contato',
    inEnglish: 'em inglês',
  },

  age: {
    slug: 'calculadora-idade-cachorro',
    title: 'Calculadora de idade de cachorro: anos de cão em anos humanos por porte',
    description:
      'Converta a idade do seu cachorro em anos humanos levando em conta o porte. A regra de multiplicar por sete não funciona: os cães amadurecem muito rápido no início e depois envelhecem conforme o tamanho.',
    h1: 'Quantos anos o seu cachorro tem em anos humanos?',
    lede: 'A regra de “multiplicar por sete” erra duas vezes: o cachorro envelhece mais rápido nos dois primeiros anos e, depois, o ritmo depende do porte.',
    short: 'Idade do cachorro',
    ageLabel: 'Idade do cachorro (anos)',
    sizeLabel: 'Porte quando adulto',
    sizes: {
      small: 'Pequeno (até 9 kg)',
      medium: 'Médio (10–23 kg)',
      large: 'Grande (24–45 kg)',
      giant: 'Gigante (mais de 45 kg)',
    },
    humanYears: 'Em anos humanos',
    stageLabel: 'Fase da vida',
    stages: {
      puppy: { label: 'Filhote', note: 'Ainda em crescimento. É a fase das vacinas, da socialização e das mudanças de um mês para o outro.' },
      adolescent: { label: 'Adolescente', note: 'Fisicamente quase adulto, mentalmente ainda não. É quando aparecem os retrocessos no adestramento e os testes de limites.' },
      adult: { label: 'Adulto', note: 'Os melhores anos. Peso estável, temperamento assentado e check-up anual.' },
      mature: { label: 'Adulto maduro', note: 'Meia-idade. Vale ficar de olho no peso, nos dentes e em qualquer rigidez depois do exercício.' },
      senior: { label: 'Idoso', note: 'Idoso. O habitual é recomendar dois check-ups por ano e avisar o veterinário se mudar o quanto ele bebe, pesa ou dorme.' },
    },
    tableTitle: 'Anos de cachorro e anos humanos para este porte',
    colDog: 'Idade do cachorro',
    colHuman: 'Anos humanos',
    intro: [
      'O cachorro atinge a maturidade de um adolescente humano no primeiro ano de vida e a de um jovem adulto no segundo. Por isso o primeiro ano equivale a cerca de 15 anos humanos, e o segundo a mais 9.',
      'Depois disso, cada ano conta de forma diferente conforme o porte: cerca de 4 anos humanos para um cão pequeno e até 7 para um gigante. É por isso que um dogue alemão já é idoso aos 7 anos e um chihuahua ainda não.',
    ],
    sections: [
      {
        "h": "Por que a regra dos sete anos persiste, e por que está errada",
        "p": [
          "A conta é fácil, e isso explica boa parte do apelo. É também a razão de tanta gente se surpreender quando um cachorro de dois anos já está totalmente crescido, maduro e com a adolescência para trás, ou quando o veterinário diz que um terra-nova de sete anos já é idoso.",
          "Os cães concentram o envelhecimento no começo da vida. Um filhote atinge a maturidade sexual em menos de um ano, algo que um ser humano leva treze ou catorze anos para alcançar, e chega ao tamanho adulto em um ou dois anos. Depois disso o ritmo desacelera e passa a variar conforme o porte, e é justamente isso que um multiplicador único nunca consegue captar."
        ]
      },
      {
        "h": "O que muda em cada fase",
        "sub": [
          {
            "h": "Filhote, até um ano",
            "p": [
              "Vacinas, a janela de socialização e um crescimento que se vê de uma semana para outra. Filhotes de raças grandes devem ser mantidos magros e longe de exercícios intensos e repetitivos: as articulações em crescimento são vulneráveis, e há boas evidências de que manter magros os filhotes de raças grandes reduz as doenças articulares mais tarde."
            ]
          },
          {
            "h": "Adolescente, de um a dois anos",
            "p": [
              "A fase que pega as pessoas de surpresa. O cachorro parece adulto e se comporta como um adolescente: volta a ignorar o chamado, o adestramento parece evaporar e a confiança oscila. É também uma idade em que muitos cães são entregues para adoção. Isso passa."
            ]
          },
          {
            "h": "Adulto",
            "p": [
              "O trecho longo e tranquilo. O que merece atenção é o peso: em um estudo com 13 milhões de cães nos EUA, os cães obesos viveram cerca de um ano e meio a menos que os cães com peso ideal, e o peso é algo que o tutor pode controlar."
            ]
          },
          {
            "h": "Adulto maduro e idoso",
            "p": [
              "Focinho grisalho, mais demora para se levantar, menos vontade de passeios longos. Nesta fase o habitual é recomendar check-ups duas vezes por ano, porque um ano é muito tempo nessa idade. Mudanças no quanto ele bebe, no apetite, no peso ou no sono merecem ser comentadas com o veterinário, em vez de serem atribuídas à “velhice”."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Fontes: diretriz da Associação Americana de Medicina Veterinária, citada pelo AKC",
        "href": "https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/"
      },
      {
        "label": "ritmo de envelhecimento por porte, PetMD",
        "href": "https://www.petmd.com/dog/general-health/how-old-is-my-dog-in-human-years"
      },
      {
        "label": "expectativa de vida: estudo de 2023 com 13 milhões de cães nos EUA",
        "href": "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2023.1082102/full"
      }
    ],
    faqs: [
      {
        "q": "Um ano de cachorro equivale mesmo a sete anos humanos?",
        "a": "Não, e a regra erra nos dois sentidos. Um cachorro de um ano não tem sete anos, e sim algo mais perto de quinze, porque já atingiu o tamanho adulto e a maturidade sexual, o que uma criança de sete anos claramente não atingiu. Depois disso, a regra exagera a idade dos cães pequenos e subestima a das raças gigantes. Ao que tudo indica, a regra dos sete anos foi uma simplificação grosseira de marketing, e não algo vindo da ciência veterinária."
      },
      {
        "q": "Por que o porte muda a resposta?",
        "a": "Cães grandes envelhecem mais rápido depois da puberdade. Um dogue alemão é considerado geriátrico por volta dos seis ou sete anos, enquanto um chihuahua da mesma idade mal chegou à meia-idade. O motivo ainda está em debate, e o crescimento mais rápido parece ter um custo em dano celular e em risco de câncer. Mas o padrão em si é consistente, e é por isso que as tabelas veterinárias de idade são divididas por porte."
      },
      {
        "q": "Como é calculado o primeiro ano?",
        "a": "O primeiro ano conta como cerca de 15 anos humanos e o segundo como mais uns 9, então um cachorro de dois anos tem por volta de 24. Depois disso, cada ano de cachorro soma entre 4 e 7 anos humanos, conforme o porte. Esse peso maior dos primeiros anos reflete a rapidez com que os cães amadurecem: um cachorro de nove meses já pode se reproduzir."
      },
      {
        "q": "E aquela fórmula logarítmica?",
        "a": "Um estudo de 2020 comparou a metilação do DNA de labradores e de seres humanos e chegou à fórmula idade humana = 16 × ln(idade do cão) + 31. Por ela, um cachorro de um ano teria cerca de 31 anos, o dobro do valor da tabela, e um de doze anos, cerca de 70. O estudo se baseou principalmente em uma única raça, por isso não leva o porte em conta. A tabela ajustada por porte é a ferramenta mais prática para a maioria dos tutores."
      },
      {
        "q": "Quando o meu cachorro passa a ser idoso?",
        "a": "Depende do porte, e não de um número fixo. Esta calculadora usa cerca de seis anos para as raças gigantes, sete para as grandes, oito para as médias e dez para as pequenas. Não existe uma idade única aceita por todos: o guia da Associação Americana de Medicina Veterinária (AVMA) fala em idades mais baixas, de cinco a seis anos para as raças maiores e sete para os cães pequenos, enquanto muitos veterinários consideram o último quarto da expectativa de vida do cachorro. A maioria dos veterinários recomenda passar a fazer check-ups duas vezes por ano a partir desse ponto, porque os problemas que surgem entre as consultas anuais são mais fáceis de tratar quando descobertos cedo."
      }
    ],
  },

  puppy: {
    slug: 'calculadora-peso-filhote',
    title: 'Quanto meu filhote vai pesar quando adulto? Calculadora de peso',
    description:
      'Estime o peso adulto do seu filhote a partir do peso e da idade atuais. Em cada idade, o filhote já atingiu uma parte previsível do peso adulto, conforme o porte que ele vai ter.',
    h1: 'Quanto o seu filhote vai pesar quando adulto?',
    lede: 'Em cada idade, o filhote já atingiu uma parte previsível do peso adulto, e essa parte depende do porte que ele vai ter. Informe quanto ele pesa hoje.',
    short: 'Peso do filhote',
    weightLabel: 'Peso atual (kg)',
    ageLabel: 'Idade (semanas)',
    classLabel: 'Porte adulto esperado',
    classes: {
      toy: 'Toy: até 5 kg (chihuahua, spitz alemão, yorkshire)',
      small: 'Pequeno: 6–11 kg (beagle, buldogue francês)',
      medium: 'Médio: 12–25 kg (border collie, cocker)',
      large: 'Grande: 25–45 kg (labrador, pastor alemão)',
      giant: 'Gigante: mais de 45 kg (dogue alemão, mastiff)',
    },
    adult: 'Peso adulto estimado',
    range: 'Faixa provável',
    grown: 'Crescimento já concluído',
    weeksLeft: 'Semanas de crescimento restantes',
    confidence: {
      low: 'Com menos de 12 semanas a estimativa é aproximada: uma pequena diferença agora pesa muito lá na frente.',
      moderate: 'Uma estimativa razoável. Ela fica bem mais precisa por volta dos seis meses.',
      good: 'A maior parte do crescimento já aconteceu, então esta estimativa é confiável.',
    },
    intro: [
      'Cães toy terminam de crescer por volta de um ano; os gigantes levam cerca de um ano e meio, às vezes mais. Por isso a mesma idade significa coisas diferentes: com 16 semanas, um cão toy já atingiu pouco mais da metade do peso adulto, e um gigante, cerca de 40 %.',
      'O resultado é uma estimativa, sempre acompanhada da margem de erro. Para um filhote sem raça definida, escolha o porte dos pais, se souber; caso contrário, o veterinário pode orientar.',
    ],
    sections: [
      {
        "h": "Como a estimativa funciona",
        "p": [
          "Em cada idade, os filhotes atingem uma proporção bastante constante do peso adulto, e essa proporção depende do tamanho que eles vão ter. Com doze semanas, um cão toy já atingiu cerca de 43 % do peso adulto. Um dogue alemão, cerca de 27 %.",
          "Por isso o cálculo é uma divisão: o peso do filhote hoje dividido pela fração do peso adulto típica dessa idade e desse porte. A faixa mostrada em volta do resultado fica mais larga para filhotes mais novos, porque é aí que a incerteza realmente está.",
          "As frações vêm das curvas de crescimento de filhotes do WALTHAM, baseadas em cerca de 50 mil cães saudáveis (Salt e colaboradores, 2017). A calculadora usa a curva do meio, com a média entre machos e fêmeas. As curvas começam nas doze semanas, então, para idades menores, a calculadora prolonga a curva por conta própria."
        ]
      },
      {
        "h": "O que importa mais que o número",
        "sub": [
          {
            "h": "A condição corporal vale mais que o peso",
            "p": [
              "Um filhote que está crescendo bem tem costelas fáceis de sentir sob uma camada fina e uma cintura visível quando você olha de cima. Isso vale seja qual for o número na balança."
            ]
          },
          {
            "h": "Mais rápido não é melhor, principalmente nas raças grandes",
            "p": [
              "Forçar o crescimento com comida extra aumenta o risco de problemas articulares de desenvolvimento em cães grandes. As rações para filhotes de raças grandes são formuladas com cálcio e energia controlados exatamente por esse motivo."
            ]
          },
          {
            "h": "O crescimento não é uniforme",
            "p": [
              "Os filhotes crescem aos saltos, muitas vezes junto com alguns dias em que dormem e comem mais. Duas semanas sem mudança seguidas de um salto são normais."
            ]
          }
        ]
      }
    ],
    sources: [
      {
        "label": "Fontes: curvas de crescimento WALTHAM, Salt e colaboradores, PLOS ONE, 2017",
        "href": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064"
      }
    ],
    faqs: [
      {
        "q": "Qual é a precisão de uma calculadora de peso de filhote?",
        "a": "Serve para escolher o tamanho da caixa de transporte, não para ser levada ao pé da letra. Ela usa curvas de crescimento de um estudo com cerca de 50 mil cães saudáveis, mas o seu filhote pode crescer mais rápido ou mais devagar que o meio da curva. Antes das doze semanas a estimativa é grosseira: um filhote de oito semanas tem só cerca de 15 a 30 % do peso adulto, então um pequeno erro agora se multiplica. A partir dos seis meses ela fica cada vez melhor. Para cães sem raça definida e de pais desconhecidos é um palpite, embora em geral melhor do que avaliar no olho."
      },
      {
        "q": "Com que idade o filhote para de crescer?",
        "a": "Depende do porte, mas menos do que se imagina. A maioria dos cães, de todos os portes, já tem cerca de 95 % do peso adulto ao completar um ano. Os toy terminam de crescer por volta de um ano, os pequenos e médios aos 15 ou 16 meses e os grandes por volta dos 17. As raças gigantes levam cerca de 18 meses, e algumas continuam encorpando até os dois anos."
      },
      {
        "q": "Dá para saber o tamanho adulto pelo tamanho das patas?",
        "a": "Não com segurança. Patas grandes num filhote novo sugerem que ainda há bastante crescimento pela frente, e é um sinal real no sentido de que os filhotes de raças grandes crescem até as patas ficarem proporcionais ao corpo. Mas é uma pista apenas qualitativa. O peso em relação à idade, comparado com uma curva de crescimento do porte certo, diz muito mais."
      },
      {
        "q": "Meu filhote está acima da estimativa. Isso é um problema?",
        "a": "Por si só, não: cada cão é diferente, e a estimativa é um ponto médio. Mais importante é a condição corporal: você deve sentir as costelas do filhote com facilidade sob uma camada fina e ver a cintura quando olha de cima. Superalimentar um filhote de raça grande para que ele cresça mais rápido é prejudicial e aumenta o risco de doenças articulares do desenvolvimento. Na dúvida, pergunte ao seu veterinário."
      },
      {
        "q": "E se a raça for desconhecida?",
        "a": "Escolha o porte que você espera que o cão tenha quando adulto, com base nos pais, se os tiver visto. Se não fizer ideia, um identificador de raças por foto pode sugerir com quais raças o seu filhote se parece, e o perfil de cada raça informa a faixa de peso adulto."
      }
    ],
  },

  food: {
    slug: 'calculadora-racao-cachorro',
    title: 'Calculadora de ração para cachorro: quanto meu cão deve comer?',
    description:
      'Calcule as calorias diárias de que o seu cachorro precisa com a fórmula usada pelos veterinários e converta em gramas da ração dele. Para filhotes, adultos, idosos e cães que precisam emagrecer.',
    h1: 'Quanto o seu cachorro deve comer?',
    lede: 'A tabela do pacote foi feita para um cachorro médio que não existe. Esta calculadora usa a fórmula veterinária padrão e converte em gramas da sua ração.',
    short: 'Ração e calorias',
    weightLabel: 'Peso do cachorro (kg)',
    profileLabel: 'Fase da vida e atividade',
    profiles: {
      'puppy-young': { label: 'Filhote com menos de 4 meses', description: 'Cresce rápido. Costuma comer três ou quatro vezes por dia.' },
      'puppy-older': { label: 'Filhote, de 4 meses até adulto', description: 'O crescimento desacelera. A maioria passa a duas refeições por dia nesta fase.' },
      neutered: { label: 'Adulto castrado', description: 'O caso mais comum. A castração reduz a necessidade de energia, e por isso muitos cães engordam depois dela.' },
      intact: { label: 'Adulto não castrado', description: 'Precisa de um pouco mais do que um cão castrado do mesmo peso.' },
      active: {
        label: 'Ativo ou de trabalho',
        description: 'Horas de trabalho ou exercício de verdade todos os dias: pastoreio, caça, canicross. Não um passeio longo.',
        warning: 'Um cão de trabalho de verdade pode precisar de duas a cinco vezes a necessidade em repouso, e de cinco a onze em trabalho muito intenso. Se ele trabalha pesado, este valor pode ficar baixo.',
      },
      inactive: { label: 'Pouco ativo ou com tendência a engordar', description: 'Passeios curtos, muito sofá, ou um cão que ganha peso com facilidade.' },
      'weight-loss': {
        label: 'Precisa emagrecer',
        description: 'Informe o peso desejado, não o peso atual.',
        warning: 'A perda de peso deve ser acompanhada por um veterinário. Com tão poucas calorias, a ração comum pode não fornecer nutrientes suficientes, por isso costuma-se recomendar uma ração própria para emagrecimento. A meta é perder de 1 a 2 % do peso corporal por semana.',
      },
      senior: { label: 'Idoso, menos ativo', description: 'Cães mais velhos geralmente precisam de menos, embora alguns precisem de mais se estiverem perdendo condição.' },
      pregnant: {
        label: 'Gestante, últimas três semanas',
        description: 'A necessidade sobe rapidamente no fim da gestação.',
        warning: 'A necessidade muda de uma semana para outra na gestação e na amamentação. Uma cadela amamentando pode precisar de três a seis vezes a necessidade em repouso, ou mais. Converse com o seu veterinário.',
      },
      nursing: {
        label: 'Amamentando uma ninhada',
        description: 'A maior demanda de energia que um cão saudável pode ter. Varia muito com o tamanho da ninhada.',
        warning: 'É um ponto médio aproximado de uma faixa muito ampla. Cadelas amamentando costumam ter comida à vontade. Pergunte ao seu veterinário.',
      },
    },
    kcalLabel: 'Energia da ração (kcal por 100 g), opcional',
    kcalHint: 'Vem no pacote, às vezes em kcal/kg: divida esse número por 10.',
    perDay: 'Calorias por dia',
    range: 'Faixa razoável',
    grams: 'Gramas desta ração por dia',
    meals: 'Refeições por dia',
    perMeal: 'por refeição',
    byWeight: {"h": "Quantidade de ração por peso do cachorro: tabela", "p": "A tabela usa a mesma fórmula da calculadora, para uma ração com {kcal} kcal por 100 g. Se o seu pacote mostrar outro valor, digite-o acima. É a quantidade para o dia inteiro, não por refeição, e é um ponto de partida: dois cães do mesmo peso podem precisar de 30% a mais ou a menos. Para um filhote, use o peso atual.", "weight": "Peso do cachorro", "neutered": "Adulto castrado", "intact": "Adulto não castrado", "puppy": "Filhote a partir de 4 meses", "gram": "g", "kcal": "kcal", "kg": "kg"},
    intro: [
      'O cálculo parte da necessidade energética em repouso, 70 × (peso em kg)^0,75, multiplicada por um fator conforme a fase da vida e a atividade. É a mesma fórmula que os veterinários usam como ponto de partida.',
      'É um ponto de partida, não uma receita. Dois cães do mesmo peso podem precisar de até 30 % a mais ou a menos. Ajuste a porção pela condição corporal: as costelas devem ser sentidas com facilidade sob uma camada fina de gordura, e a cintura deve aparecer vista de cima.',
    ],
    sections: [
      {
        "h": "A fórmula, e por que ela não é linear",
        "p": [
          "A necessidade de energia acompanha a área da superfície do corpo, e não o peso. Por isso o cálculo veterinário padrão eleva o peso à potência 0,75 em vez de multiplicá-lo diretamente.",
          "O resultado é a necessidade em repouso, o que o cachorro gasta sem fazer nada. Na prática, por causa do expoente, um cão de 41 kg não come quatro vezes e meia o que come um de 9 kg. Come cerca de três vezes mais."
        ]
      },
      {
        "h": "Os multiplicadores",
        "p": [
          "Os valores para filhotes e adultos seguem o Manual Veterinário Merck. Os demais ficam dentro ou perto das faixas das diretrizes de 2021 da Associação Americana de Hospitais Veterinários (AAHA), que colocam os adultos um pouco abaixo: 1,4–1,6 para castrados e 1,6–1,8 para não castrados. Nenhuma das duas fontes traz um valor para idosos, então esse é uma estimativa da própria calculadora.",
          "A calculadora mostra uma faixa de 15 % para mais e para menos, mas um cão saudável pode precisar de 30 % a mais ou a menos que outro do mesmo peso, e às vezes se afastar ainda mais da estimativa."
        ]
      },
      {
        "h": "Avalie o cachorro, não a calculadora",
        "p": [
          "O número da calculadora é um ponto de partida. Manter o cachorro magro é a coisa mais eficaz que está nas mãos do tutor: cães mantidos com uma condição corporal magra a vida toda conservam a mobilidade por mais tempo e precisam de menos intervenções por problemas articulares do que irmãos de ninhada que comeram mais.",
          "A medida que importa é a condição corporal, avaliada com as mãos a cada duas semanas, mais ou menos, numa escala de 1 a 9:"
        ],
        "list": [
          "1–3, magro demais: costelas, coluna e ossos do quadril visíveis à distância, sem cobertura de gordura. Aumente a comida e procure um veterinário.",
          "4–5, ideal: costelas fáceis de sentir sob uma camada fina de gordura, cintura visível de cima, barriga recolhida vista de lado.",
          "6–7, acima do peso: costelas difíceis de sentir, cintura pouco visível, gordura sobre a coluna e na base da cauda. Reduza a porção em 10 % e reavalie em um mês.",
          "8–9, obeso: costelas impossíveis de sentir, depósitos de gordura evidentes, nenhuma cintura. Precisa de um plano acompanhado pelo veterinário, não de uma dieta radical."
        ]
      }
    ],
    sources: [
      {
        "label": "Fontes: Manual Veterinário Merck, necessidade energética diária de manutenção",
        "href": "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"
      },
      {
        "label": "diretrizes de nutrição e controle de peso da AAHA, 2021",
        "href": "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf"
      }
    ],
    faqs: [
      {
        "q": "De quantas calorias o meu cachorro precisa por dia?",
        "a": "Comece pela necessidade energética em repouso: 70 × (peso corporal em kg) elevado à potência 0,75. Multiplique o resultado por um fator conforme a fase da vida e a atividade: cerca de 1,6 para um adulto castrado, 1,8 para um não castrado, 2,0 para um filhote em crescimento com mais de quatro meses e 3,0 para um mais novo. A calculadora acima faz essa conta e converte o resultado em gramas da ração que você usa."
      },
      {
        "q": "Por que o resultado é diferente da tabela do pacote?",
        "a": "As tabelas dos pacotes são faixas amplas feitas para um cachorro médio, e costumam ser generosas. Elas também não têm como saber se o seu cachorro é castrado, idoso, trabalha ou passa o dia deitado no sofá, e tudo isso muda bastante a necessidade. Use o pacote como conferência e a condição corporal do cachorro como a medida de verdade."
      },
      {
        "q": "Devo dar comida uma ou duas vezes por dia?",
        "a": "Duas vezes por dia funciona para a maioria dos cães adultos e distribui o trabalho do sistema digestivo. Filhotes precisam de refeições mais frequentes: três ou quatro por dia antes dos quatro meses. Há alguns indícios de que as raças de tórax profundo se beneficiam de refeições menores e mais frequentes e de não se exercitar logo depois de comer, por causa do risco de dilatação e torção gástrica."
      },
      {
        "q": "Meu cachorro está acima do peso. Com que rapidez ele deve emagrecer?",
        "a": "Devagar, e com acompanhamento veterinário. Uma meta comum é perder de 1 a 2 % do peso corporal por semana. Faça o cálculo com o peso desejado, não com o atual, e peça ao veterinário que confirme essa meta: a obesidade costuma vir acompanhada de problemas de saúde que mudam o plano. Dietas radicais são perigosas."
      },
      {
        "q": "Os petiscos contam?",
        "a": "Sim, e eles são o motivo mais comum de um plano alimentar cuidadoso não dar certo. A orientação padrão é que os petiscos não passem de 10 % das calorias diárias, com a ração principal reduzida para abrir espaço. Um único osso dental grande pode ter mais de 100 kcal, uma parte considerável do dia de um cão pequeno."
      },
      {
        "q": "Como saber se o cálculo está certo para o meu cachorro?",
        "a": "Siga a porção por duas a três semanas e depois avalie a condição corporal, em vez de olhar só a balança. Você deve sentir as costelas com facilidade sob uma camada fina, ver a cintura de cima e ver a barriga recolhida de lado. Se não for assim, ajuste a porção em cerca de 10 % e reavalie depois de mais duas semanas."
      }
    ],
  },

  chocolate: {
    slug: 'calculadora-chocolate-cachorro',
    title: 'Meu cachorro comeu chocolate: calculadora de toxicidade',
    description:
      'Calcule se a quantidade de chocolate que o seu cachorro comeu é perigosa, de acordo com o tipo de chocolate, a quantidade e o peso dele. Inclui o que fazer com uvas e uvas-passas, para as quais não existe dose segura.',
    h1: 'Seu cachorro comeu chocolate. É grave?',
    lede: 'O risco depende do tipo de chocolate, da quantidade e do peso do cachorro: uma lambida de chocolate branco e um pedaço de chocolate culinário não são a mesma coisa.',
    short: 'Chocolate e uvas',
    callFirst: 'Se acabou de acontecer, ligue primeiro para o seu veterinário ou para um pronto-socorro veterinário e calcule depois. O tratamento é muito mais eficaz nas duas primeiras horas.',
    weightLabel: 'Peso do cachorro (kg)',
    typeLabel: 'Tipo de chocolate',
    types: {
      white: { label: 'Chocolate branco', note: 'Quase não tem teobromina. A gordura e o açúcar ainda podem causar desconforto digestivo ou, em grande quantidade, pancreatite.' },
      milk: { label: 'Chocolate ao leite', note: 'O mais comum: barras, bombons e a maioria das caixas sortidas.' },
      dark: { label: 'Meio amargo, até 50% de cacau', note: 'Mais de três vezes mais forte que o chocolate ao leite. Se não encontrar a porcentagem, escolha 51–70%.' },
      'dark-70': { label: 'Amargo, 51–70% de cacau', note: 'Quase cinco vezes mais forte que o chocolate ao leite.' },
      'extra-dark': { label: 'Amargo, 71–85% de cacau', note: 'Quase seis vezes mais forte que o chocolate ao leite.' },
      baking: { label: 'Culinário sem açúcar, ou mais de 85%', note: 'Uma das formas mais perigosas. Um único pedaço é uma dose séria para um cão pequeno.' },
      'cocoa-powder': { label: 'Cacau em pó', note: 'A forma comum mais concentrada.' },
      'cocoa-mulch': { label: 'Cobertura de casca de cacau', note: 'Cobertura de jardim feita de cascas de cacau. A concentração varia mais de dez vezes entre produtos, por isso o cálculo usa a mais alta já publicada.' },
    },
    amountLabel: 'Quantidade ingerida (g)',
    amountHint: 'Uma barra comum pesa cerca de 90 a 100 g. Na dúvida, estime para cima.',
    dose: 'Dose',
    doseUnit: 'mg de metilxantinas por kg',
    total: 'Total ingerido',
    totalUnit: 'mg de teobromina e cafeína',
    signsStart: 'Os sinais costumam começar',
    signsStartValue: '6–12 h depois',
    whatToDo: 'O que fazer',
    watchFor: 'O que observar',
    levels: {
      monitor: {
        headline: 'Abaixo da dose normalmente associada a intoxicação, mas ligue para o veterinário mesmo assim',
        expected: 'Doses abaixo de cerca de 20 mg/kg normalmente não estão associadas a sinais de intoxicação. A gordura e o açúcar ainda podem causar vômito, diarreia ou, em maior quantidade, pancreatite.',
        action: 'Ligue para o seu veterinário e informe o tipo de chocolate, a quantidade e o peso do cachorro. Pode ser que ele apenas oriente a observar em casa, mas essa decisão é dele, não de uma calculadora.',
        signs: ['Vômito', 'Diarreia', 'Sede', 'Inquietação'],
      },
      concerning: {
        headline: 'O suficiente para esperar desconforto digestivo e inquietação',
        expected: 'Doses a partir de cerca de 20 mg/kg estão associadas a vômito, diarreia, mais sede e agitação.',
        action: 'Ligue agora para o seu veterinário ou para um pronto-socorro veterinário. Se foi ingerido nas últimas horas, talvez queiram induzir o vômito, e quanto antes, melhor.',
        signs: ['Vômito', 'Diarreia', 'Sede excessiva', 'Inquietação ou hiperatividade', 'Respiração ofegante'],
      },
      serious: {
        headline: 'Na faixa associada a efeitos no coração: trate como urgente',
        expected: 'A partir de cerca de 40 mg/kg, efeitos cardíacos se tornam prováveis: coração acelerado, arritmias e pressão alta.',
        action: 'Ligue agora para o seu veterinário e avise que está a caminho. Não espere para ver se os sinais aparecem.',
        signs: ['Coração acelerado', 'Ritmo cardíaco irregular', 'Tremores', 'Inquietação intensa', 'Vômito e diarreia'],
      },
      critical: {
        headline: 'Na faixa associada a convulsões. É uma emergência',
        expected: 'A partir de cerca de 60 mg/kg, há relatos de convulsões e arritmias que colocam a vida em risco. Doses desse nível já foram fatais.',
        action: 'É uma emergência. Vá imediatamente a um veterinário e ligue no caminho para que se preparem.',
        signs: ['Convulsões', 'Colapso', 'Arritmias perigosas', 'Rigidez muscular', 'Temperatura alta'],
      },
    },
    grapes: {
      title: 'Uvas e uvas-passas: sem calculadora',
      headline: 'Qualquer quantidade é tratada como emergência. Ligue agora para o seu veterinário.',
      explanation: 'Não se conhece uma quantidade segura de uvas, uvas-passas, sultanas ou passas de Corinto para cães. A toxicidade não acompanha a quantidade como no chocolate: alguns cães comem muitas sem efeito, e outros desenvolvem lesão renal aguda com poucas. Como não dá para saber de antemão qual é o caso do seu cachorro, a orientação veterinária é tratar toda ingestão como potencialmente grave.',
      action: 'Ligue imediatamente para o seu veterinário, seja qual for a quantidade. Se a ingestão foi recente, normalmente vão querer induzir o vômito e começar a fluidoterapia, o que funciona muito melhor antes de a lesão renal começar.',
      signs: ['Vômito ou diarreia, geralmente em até 12 horas', 'Letargia, fraqueza ou quietude fora do normal', 'Perda de apetite', 'Beber ou urinar mais do que o normal, ou não urinar nada', 'Dor abdominal'],
      timeline: 'O vômito costuma aparecer em 6 a 12 horas. Os sinais de lesão renal podem levar de 24 a 72 horas, e aí o tratamento é muito mais difícil. Um cachorro que parece bem na mesma noite não está fora de perigo.',
    },
    intro: [
      'A toxicidade do chocolate depende das metilxantinas (teobromina e cafeína) por quilo de peso. Os sinais costumam começar por volta de 20 mg/kg, os efeitos cardíacos por volta de 40 mg/kg e as convulsões por volta de 60 mg/kg.',
      'A concentração varia enormemente de um produto para outro: o cacau em pó tem centenas de vezes mais metilxantinas do que o chocolate branco. Os números são estimativas, e ninguém consegue ser preciso ao avaliar no olho uma caixa pela metade. Use o resultado como referência e ligue para o veterinário.',
    ],
    sections: [
      {
        "h": "Por que o tipo de chocolate importa mais que a quantidade",
        "p": [
          "Os cães metabolizam a teobromina muito mais devagar que as pessoas: no cão, a meia-vida dela é de cerca de 17 horas. Por isso os efeitos são mais fortes e duram mais, e o cachorro pode precisar de tratamento de suporte por mais de um dia.",
          "A concentração muda tanto de um produto para outro que essa diferença pesa mais que todo o resto. Cada valor de chocolate amargo abaixo corresponde ao topo da sua faixa, para que nenhuma barra seja considerada mais fraca do que é. O teor real ainda varia entre produtos e lotes, mais um motivo para usar o resultado como referência e ligar para o veterinário em vez de tirar conclusões por conta própria.",
          "Teobromina mais cafeína, por grama:"
        ],
        "list": [
          "Chocolate branco: 0,04 mg/g",
          "Chocolate ao leite: 2,3 mg/g",
          "Meio amargo, até 50% de cacau: 7,8 mg/g",
          "Amargo, 51–70% de cacau: 10,9 mg/g",
          "Amargo, 71–85% de cacau: 13,2 mg/g",
          "Culinário sem açúcar, ou mais de 85%: 15,5 mg/g",
          "Cacau em pó: 28,5 mg/g",
          "Cobertura de casca de cacau: 29,8 mg/g"
        ]
      },
      {
        "h": "O que significam as faixas de dose",
        "p": [
          "Estes limites valem para um cão adulto típico e saudável. Um filhote, um cão idoso ou um cão com doença cardíaca pode reagir a uma dose menor, e o Manual Veterinário Merck alerta que sinais graves e até a morte podem ocorrer com doses abaixo da faixa letal habitual. Use as faixas abaixo como orientação, não como permissão."
        ],
        "list": [
          "Menos de 20 mg/kg: sinais de intoxicação improváveis. A gordura e o açúcar ainda podem causar vômito ou diarreia.",
          "20–40 mg/kg: vômito, diarreia, sede e inquietação.",
          "40–60 mg/kg: coração acelerado, ritmo cardíaco anormal e tremores.",
          "Mais de 60 mg/kg: convulsões e arritmias com risco de vida. Doses nesse nível já foram fatais."
        ]
      }
    ],
    sources: [
      {
        "label": "Fontes: Manual Veterinário Merck, intoxicação por chocolate em animais",
        "href": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      }
    ],
    faqs: [
      {
        "q": "Quanto chocolate é tóxico para um cachorro?",
        "a": "Depende muito mais do tipo que da quantidade. A toxicidade acompanha as metilxantinas, ou seja, a teobromina mais a cafeína, por quilo de peso corporal. Os sinais costumam começar por volta de 20 mg/kg, os efeitos cardíacos por volta de 40 mg/kg e as convulsões por volta de 60 mg/kg. O cacau em pó é quase treze vezes mais forte que o chocolate ao leite, e uma barra amarga de 70 %, quase cinco vezes. Assim, a mesma quantidade pode significar um mal-estar estomacal ou uma emergência."
      },
      {
        "q": "Quanto chocolate é perigoso para um cachorro de 9 kg?",
        "a": "Para um cachorro de 9 kg, os sinais de intoxicação podem começar com pouco menos de 80 g de chocolate ao leite, mas com apenas pouco menos de 12 g de chocolate culinário sem açúcar. Ligue para o veterinário seja qual for a quantidade: os produtos variam, e alguns cães reagem a menos."
      },
      {
        "q": "Meu cachorro comeu chocolate, mas parece bem. Preciso ligar mesmo assim?",
        "a": "Sim. Os sinais costumam levar de 6 a 12 horas para aparecer, e o tratamento funciona muito melhor antes de eles começarem. Induzir o vômito é mais útil nas duas primeiras horas, embora o veterinário ainda possa fazê-lo algumas horas depois. Esperar para ver o que acontece pode custar o tratamento mais simples. A primeira ligação é para o seu veterinário."
      },
      {
        "q": "Quanto tempo a intoxicação por chocolate leva para aparecer?",
        "a": "Em geral de 6 a 12 horas, embora os sinais possam começar em cerca de 2. Os cães eliminam a teobromina devagar, com meia-vida de cerca de 17 horas, e por isso, nos casos graves, os sinais podem durar até 72 horas."
      },
      {
        "q": "Quantas uvas são perigosas para um cachorro?",
        "a": "Não se conhece uma quantidade segura, e nisso as uvas são de fato diferentes do chocolate. Alguns cães comem uma grande quantidade sem nenhum efeito; outros desenvolvem lesão renal aguda com poucas. O Manual Veterinário Merck alerta que mais de uma uva ou uva-passa a cada 4,5 kg de peso corporal pode ser suficiente. Como ninguém consegue saber de antemão qual é o caso do seu cachorro, o mais seguro é tratar toda ingestão de uvas, uvas-passas, sultanas ou passas de Corinto como emergência e ligar imediatamente."
      },
      {
        "q": "Devo fazer meu cachorro vomitar?",
        "a": "Não sem a orientação de um veterinário ou de um pronto-socorro veterinário. Induzir o vômito é a conduta errada em várias situações, como quando o cachorro já está mal, tem tremores ou engoliu uma substância cáustica, e métodos caseiros como o sal podem ser perigosos por si só. Ligue primeiro: o veterinário vai dizer se é preciso fazer isso e como."
      },
      {
        "q": "Chocolate branco é seguro?",
        "a": "Quase não tem teobromina, então a intoxicação por metilxantinas é improvável. Isso não é o mesmo que ser seguro: a gordura e o açúcar podem causar um mal-estar estomacal importante e, em maior quantidade, pancreatite, que é grave por si só. A embalagem e o papel-alumínio ainda trazem o risco de obstrução."
      }
    ],
  },

  pregnancy: {
    slug: 'calculadora-gestacao-cadela',
    title: 'Calculadora de gestação de cadela: data do parto e calendário',
    description:
      'Calcule a data provável do parto da sua cadela a partir do cruzamento, da ovulação ou do pico de LH, com a janela de parto e um calendário da gestação com as consultas veterinárias.',
    h1: 'Quando os filhotes vão nascer?',
    lede: 'A gestação da cadela dura cerca de 63 dias, mas contados a partir da ovulação, não do cruzamento. Essa diferença explica por que tantas ninhadas chegam “adiantadas”.',
    short: 'Data do parto',
    dateLabel: 'Data',
    basisLabel: 'A data corresponde a',
    bases: {
      mating: { label: 'Primeiro cruzamento', description: 'O ponto de partida habitual e o menos preciso: os espermatozoides sobrevivem vários dias, então a concepção pode acontecer dias depois do cruzamento.' },
      ovulation: { label: 'Ovulação (por dosagem de progesterona)', description: 'Se o seu veterinário determinou a ovulação por dosagem de progesterona, esta é a data precisa, normalmente com um ou dois dias de margem.' },
      'lh-surge': { label: 'Pico de LH', description: 'A ovulação acontece cerca de dois dias depois do pico de LH, então o parto ocorre uns 65 dias depois dele.' },
    },
    due: 'Data provável do parto',
    window: 'Janela de parto',
    dayOf: 'Dia de gestação',
    daysToGo: 'Dias restantes',
    timelineTitle: 'Calendário da gestação',
    dayWord: 'Dia',
    vetBadge: 'Veterinário',
    milestones: [
      { title: 'Ponto de partida', detail: 'Dia zero deste cálculo.' },
      { title: 'Fecundação concluída', detail: 'Os embriões estão a caminho do útero. Ainda não dá para notar nada, e ela vai parecer completamente normal.' },
      { title: 'Implantação', detail: 'Os embriões se implantam na parede do útero. Algumas cadelas perdem o apetite por estes dias.' },
      { title: 'Possível enjoo', detail: 'Alguns dias de menos apetite ou enjoo são comuns e costumam passar rápido.' },
      { title: 'O ultrassom pode confirmar a gestação', detail: 'A partir de cerca do dia 25, um ultrassom pode confirmar a gestação e verificar os batimentos. Ele não serve para contar os filhotes com segurança. Se nada aparecer, pergunte se convém repetir uma semana depois.' },
      { title: 'O apetite aumenta', detail: 'A necessidade de energia começa a subir. A maioria dos veterinários recomenda passar para uma ração de filhotes ou de alta energia, em refeições menores e mais frequentes. Evite ração de filhotes de raça grande: o equilíbrio de cálcio não é adequado para ela.' },
      { title: 'A radiografia permite contar os filhotes', detail: 'Os esqueletos começam a aparecer por volta do dia 45, mas a contagem é mais confiável a partir do dia 55. Marque com antecedência. Saber o número importa no parto: indica quando ela terminou.' },
      { title: 'Prepare a caixa de parto', detail: 'Monte agora e deixe que ela durma nela, para que seja familiar quando o trabalho de parto começar.' },
      { title: 'Comece a medir a temperatura dela', detail: 'Duas vezes por dia. O normal fica entre 37,8 e 39,2 °C. O que você procura é uma queda abaixo de 37,2 °C, que costuma acontecer de 8 a 24 horas antes do primeiro filhote. Ela é breve e pode passar despercebida.' },
      { title: 'A janela de parto se abre', detail: 'Daqui em diante, não convém deixá-la sozinha por muito tempo. Se o parto começar antes desta data, ligue para o veterinário: os filhotes podem ser prematuros.' },
      { title: 'Data provável do parto', detail: 'A média. Partos perfeitamente normais acontecem antes e depois.' },
      { title: 'A janela de parto se fecha', detail: 'Se ela ainda não deu cria, ligue para o veterinário, mesmo que pareça bem. Não espere por esta data se a temperatura caiu há 24 horas e o parto não começou.' },
    ],
    redFlagsTitle: 'Durante o parto, ligue para o veterinário se',
    redFlags: [
      'houver contrações fortes por 30 minutos sem nascer nenhum filhote',
      'passarem mais de 2 horas entre um filhote e outro, sabendo que ainda há mais',
      'passarem mais de 24 horas da queda de temperatura sem início do trabalho de parto',
      'ela passar mais de 24 horas inquieta, ofegante ou preparando o ninho sem começar a fazer força',
      'aparecer secreção verde ou preta antes do primeiro filhote',
      'houver sangramento vivo, ou dor e sofrimento evidentes',
      'passar do dia 65 a partir da ovulação, ou do dia 70 a partir do cruzamento, sem sinais de parto',
    ],
    intro: [
      'Contada a partir da ovulação, a gestação da cadela é muito regular: 63 dias, com um ou dois de margem. Contada a partir do cruzamento, varia bem mais, de 56 a 70 dias, porque a cadela pode ser coberta vários dias antes de ovular.',
      'Por isso a calculadora mostra uma janela, e não um único dia, e por isso a janela é mais estreita quando a data vem de uma dosagem de progesterona.',
    ],
    sections: [
      {
        "h": "Por que a data do cruzamento engana",
        "p": [
          "Contado a partir do cruzamento, o prazo parece variar muito, e os criadores concluem que algumas ninhadas simplesmente nascem antes da hora.",
          "Em geral, não nascem. Os espermatozoides podem continuar viáveis no trato reprodutivo por até uma semana, e a cadela pode ser coberta vários dias antes de ovular. Uma ninhada que chega no “dia 58” depois do cruzamento muitas vezes nasceu exatamente 63 dias depois de uma ovulação que ninguém mediu. Por isso vale a pena fazer a dosagem de progesterona quando a data é importante."
        ]
      },
      {
        "h": "As três fases do parto",
        "sub": [
          {
            "h": "Primeira fase: em geral de 6 a 24 horas",
            "p": [
              "Inquietação, respiração ofegante, tremores, preparação do ninho, recusa da comida e, às vezes, vômito. O colo do útero está se dilatando, e as contrações ainda não são visíveis. Se isso durar mais de 24 horas sem que ela comece a fazer força, ligue para o veterinário."
            ]
          },
          {
            "h": "Segunda fase: o nascimento",
            "p": [
              "Esforço de expulsão visível e, normalmente, um filhote em até 30 minutos depois que ele começa. Depois os filhotes nascem com intervalos de alguns minutos a duas horas. Muitos nascem com as patas traseiras primeiro, o que é normal em cães. Trinta minutos de força intensa sem nascer nenhum filhote é o momento de ligar."
            ]
          },
          {
            "h": "Terceira fase: as placentas",
            "p": [
              "Há uma placenta para cada filhote, e elas saem entre os nascimentos seguintes ou em até cerca de um dia. É comum a mãe comê-las, por isso é normal a contagem não fechar. Ligue para o veterinário se, nos dias seguintes, a secreção tiver mau cheiro ou aumentar, ou se ela parecer doente."
            ]
          }
        ]
      },
      {
        "h": "Prepare-se com antecedência",
        "p": [
          "Antes da data prevista, anote o telefone de plantão do seu veterinário para fora do horário de atendimento e o endereço do pronto-socorro veterinário mais próximo. O parto raramente acontece numa hora conveniente, e às três da manhã, com a cadela em apuros, não é hora de procurar um número."
        ]
      }
    ],
    sources: [
      {
        "label": "Fontes: Manual Veterinário Merck, parto em cadelas",
        "href": "https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens"
      },
      {
        "label": "Cornell, o parto normal",
        "href": "https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/normal-whelping-process"
      }
    ],
    faqs: [
      {
        "q": "Quanto tempo dura a gestação de uma cadela?",
        "a": "Cerca de 63 dias a partir da ovulação, um número notavelmente constante. A partir da data do cruzamento parece bem mais variável, de cerca de 56 a 70 dias, mas isso acontece porque os espermatozoides podem sobreviver até uma semana no trato reprodutivo, e a fecundação pode ocorrer dias depois do cruzamento. Se o seu veterinário determinou a ovulação com dosagens de progesterona, os 63 dias têm precisão de um ou dois dias."
      },
      {
        "q": "Quando o veterinário pode confirmar a gestação?",
        "a": "O ultrassom, a partir de cerca do dia 25, confirma a gestação e verifica os batimentos cardíacos, mas não é confiável para contar os filhotes. Um exame de sangue que dosa a relaxina funciona a partir dos dias 22 a 27, aproximadamente; um resultado negativo deve ser repetido uma semana depois. Para saber quantos filhotes esperar, é preciso uma radiografia: os esqueletos começam a aparecer por volta do dia 45, e a contagem é mais confiável a partir do dia 55."
      },
      {
        "q": "Por que importa saber o número de filhotes?",
        "a": "Porque é esse número que indica quando o parto terminou. Sem ele, uma cadela que já teve quatro filhotes e ainda tem um quinto lá dentro pode parecer apenas descansando. Saber quantos são é a diferença entre ligar para o veterinário na hora certa e descobrir tarde demais."
      },
      {
        "q": "O que significa a queda de temperatura?",
        "a": "A temperatura normal de um cão fica entre 37,8 e 39,2 °C, aproximadamente. Normalmente ela cai abaixo de 37,2 °C de 8 a 24 horas antes do primeiro filhote, quando a progesterona baixa. Meça duas vezes por dia a partir da data indicada no calendário da gestação. A queda é breve e fácil de perder, então o trabalho de parto pode começar sem que você a tenha visto. Se a temperatura cair e o parto não começar em 24 horas, ligue para o veterinário."
      },
      {
        "q": "Como saber se algo está dando errado?",
        "a": "Contrações fortes por 30 minutos sem nascer nenhum filhote, mais de duas horas entre um filhote e outro quando ainda há mais por vir, secreção verde ou preta antes do primeiro filhote, ou passar do dia 65 a partir da ovulação (dia 70 a partir do cruzamento): qualquer uma dessas situações justifica uma ligação. Problemas no parto se agravam depressa, e os veterinários preferem muito mais ser chamados cedo."
      },
      {
        "q": "Ela precisa comer mais?",
        "a": "Não muito nas primeiras cinco semanas: alimentar demais no início não ajuda. Por volta da sexta semana a necessidade sobe bastante, e a maioria dos veterinários recomenda passar para uma ração de filhotes ou de alta energia, em refeições menores e mais frequentes, porque sobra cada vez menos espaço para o estômago cheio. Evite ração de filhotes de raça grande, cujo equilíbrio de cálcio não é adequado para uma cadela gestante. Depois, a amamentação é a fase de maior demanda de energia de toda a vida dela."
      }
    ],
  },
};
