import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "alveare-di-parole-trucchi",
  "game": "wordhive",
  "title": "Trucchi per Alveare di parole: trova più parole e diventa Regina",
  "seoTitle": "Alveare di parole: trucchi per più parole | GameLake",
  "description": "Trucchi per i giochi ad alveare di lettere: parti dal pangramma, usa desinenze, plurali e doppie, mescola spesso e diventa Regina dell'alveare.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Per trovare più parole in un alveare, **cerca prima il pangramma** (è quello che vale di più), poi **cambia le desinenze** delle parole che hai (-A/-E, -ANZA/-ANZE), **usa le doppie** (MEZZA, ZECCA) e **tocca Mescola** quando ti blocchi. Procedi **lettera per lettera**: prova tutte le parole che iniziano con ciascuna delle sette lettere.",
  "sections": [
    {
      "heading": "Come funziona il gioco",
      "blocks": [
        {
          "type": "p",
          "text": "Hai sette lettere in un favo. Ogni parola deve avere **almeno 4 lettere** e contenere la **lettera centrale**; le lettere si possono ripetere. Le parole di 4 lettere valgono 1 punto, quelle più lunghe 1 punto per lettera, e un **pangramma** (tutte e sette le lettere) aggiunge altri 7 punti."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "ZACELMN"
          },
          "alt": "Un favo di sette lettere: la Z al centro dorato e A, C, E, L, M e N intorno.",
          "caption": "Ogni parola deve contenere la lettera dorata al centro, la Z."
        }
      ]
    },
    {
      "heading": "1. Trova prima il pangramma",
      "blocks": [
        {
          "type": "p",
          "text": "Il pangramma è la parola che vale di più, e trovarlo ti mostra quali combinazioni di lettere funzionano. Qui è **CLEMENZA**. Leggi [cos'è un pangramma](/it/guide/pangramma/) per altri modi di scovarlo."
        }
      ]
    },
    {
      "heading": "2. Crea famiglie di parole",
      "blocks": [
        {
          "type": "p",
          "text": "Quando hai una parola, prova i suoi parenti. Da **CALZA**: CALZE. Da **MANCANZA**: MANCANZE. Da **MEZZA**: MEZZE, MEZZANA. Contano solo le parole vere, quindi prova e vedi."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "ZACELMN",
            "word": "MELANZANA"
          },
          "alt": "Il favo con MELANZANA sotto; M, E, L, A, N, Z accese e la C spenta.",
          "caption": "MELANZANA: 9 punti da sei delle sette lettere."
        }
      ]
    },
    {
      "heading": "3. Desinenze e doppie",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Desinenze con le lettere che hai: **-A, -E, -ANZA, -ENZA, -ANE** (se quelle lettere sono nell'alveare).",
            "Le **doppie** sono ammesse: MEZZA, ZECCA, ZANNA, AMMAZZA.",
            "Anche le parole corte contano: quelle di quattro lettere si sommano."
          ]
        },
        {
          "type": "tip",
          "text": "Niente appunti: pronuncia ad alta voce le coppie di lettere (ZZ, NZ, LZ, CL) e aggiungi vocali intorno."
        }
      ]
    },
    {
      "heading": "4. Procedi lettera per lettera",
      "blocks": [
        {
          "type": "p",
          "text": "Prendi a turno ogni lettera esterna e chiediti «cosa inizia con questa e contiene la Z?»: **M**: MEZZA, MAZZA, MELANZANE. **C**: CALZA, CALZE. **A**: ALZA, AZALEA, AMMAZZA. **L**: LENZA. **E**: ECZEMA, ECCELLENZA. Un metodo batte l'attesa dell'ispirazione."
        }
      ]
    },
    {
      "heading": "5. Mescola e chiedi un aiuto",
      "blocks": [
        {
          "type": "p",
          "text": "**Mescola** sposta le lettere esterne, e i nuovi vicini suggeriscono nuove parole. Se sei ancora bloccato, **Insegnami** in [Alveare di parole](/it/giochi/alveare-di-parole/) ti dice come inizia e quante lettere ha una parola che non hai ancora trovato."
        },
        {
          "type": "p",
          "text": "I ranghi vanno da **Appena arrivata**, Operaia, Cercanettare, Costruttrice, Mielaia, **Ape operosa** (il round conta come finito), Eroina dell'alveare fino a **Regina dell'alveare** (tutte le parole)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Alveare di parole è come Spelling Bee?",
      "Si gioca come lo Spelling Bee del New York Times (sette lettere, una lettera centrale obbligatoria, pangrammi), con liste di parole italiane e ranghi propri di GameLake. È gratis, con un alveare nuovo ogni giorno."
    ],
    [
      "Si possono ripetere le lettere?",
      "Sì. Puoi usare ogni lettera tutte le volte che vuoi, purché ogni parola contenga la lettera centrale."
    ],
    [
      "Perché la mia parola non viene accettata?",
      "Forse ha meno di 4 lettere, non contiene la lettera centrale o non è nella lista: nomi propri, parolacce e parole molto rare non ci sono."
    ],
    [
      "Quante parole ha ogni alveare?",
      "Di solito da 20 a 50, con almeno un pangramma."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
