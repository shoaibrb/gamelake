import { localePath, type Locale } from "./i18n";

// the embed bar's words live in embedBarStrings.ts (every game page loads them; this file is the For Developers page)
export { embedBarStrings, type EmbedBarStrings } from "./embedBarStrings";

export { embedBlockedStrings, type EmbedBlockedStrings } from "./embedBlockedStrings";

/** The Embed dialog on game pages and the developers page. */
export type EmbedDialogStrings = {
  size: string;
  custom: string;
  width: string;
  height: string;
  theme: string;
  themes: { auto: string; dark: string; light: string };
  accent: string;
  accentDefault: string;
  transparent: string;
  language: string;
  copy: string;
  copied: string;
};

export const embedDialogStrings: Record<Locale, EmbedDialogStrings> = {
  en: {
    size: "Size",
    custom: "Custom",
    width: "Width",
    height: "Height",
    theme: "Theme",
    themes: { auto: "Auto", dark: "Dark", light: "Light" },
    accent: "Accent colour",
    accentDefault: "GameLake lime",
    transparent: "Transparent background",
    language: "Language",
    copy: "Copy code",
    copied: "Copied!",
  },
  es: {
    size: "Tamaño",
    custom: "Personalizado",
    width: "Ancho",
    height: "Alto",
    theme: "Tema",
    themes: { auto: "Automático", dark: "Oscuro", light: "Claro" },
    accent: "Color de acento",
    accentDefault: "Lima de GameLake",
    transparent: "Fondo transparente",
    language: "Idioma",
    copy: "Copiar código",
    copied: "¡Copiado!",
  },
  pt: {
    size: "Tamanho",
    custom: "Personalizado",
    width: "Largura",
    height: "Altura",
    theme: "Tema",
    themes: { auto: "Automático", dark: "Escuro", light: "Claro" },
    accent: "Cor de destaque",
    accentDefault: "Lima do GameLake",
    transparent: "Fundo transparente",
    language: "Idioma",
    copy: "Copiar código",
    copied: "Copiado!",
  },
  tr: {
    size: "Boyut",
    custom: "Özel",
    width: "Genişlik",
    height: "Yükseklik",
    theme: "Tema",
    themes: { auto: "Otomatik", dark: "Koyu", light: "Açık" },
    accent: "Vurgu rengi",
    accentDefault: "GameLake yeşili",
    transparent: "Şeffaf arka plan",
    language: "Dil",
    copy: "Kodu kopyala",
    copied: "Kopyalandı!",
  },
  fr: {
    size: "Taille",
    custom: "Personnalisée",
    width: "Largeur",
    height: "Hauteur",
    theme: "Thème",
    themes: { auto: "Auto", dark: "Sombre", light: "Clair" },
    accent: "Couleur d'accent",
    accentDefault: "Vert GameLake",
    transparent: "Fond transparent",
    language: "Langue",
    copy: "Copier le code",
    copied: "Copié !",
  },
  de: {
    size: "Größe",
    custom: "Eigene",
    width: "Breite",
    height: "Höhe",
    theme: "Design",
    themes: { auto: "Automatisch", dark: "Dunkel", light: "Hell" },
    accent: "Akzentfarbe",
    accentDefault: "GameLake-Limette",
    transparent: "Transparenter Hintergrund",
    language: "Sprache",
    copy: "Code kopieren",
    copied: "Kopiert!",
  },
  it: {
    size: "Dimensioni",
    custom: "Personalizzato",
    width: "Larghezza",
    height: "Altezza",
    theme: "Tema",
    themes: { auto: "Auto", dark: "Scuro", light: "Chiaro" },
    accent: "Colore d’accento",
    accentDefault: "Verde lime GameLake",
    transparent: "Sfondo trasparente",
    language: "Lingua",
    copy: "Copia codice",
    copied: "Copiato!",
  },
  pl: {
    size: "Rozmiar",
    custom: "Własny",
    width: "Szerokość",
    height: "Wysokość",
    theme: "Motyw",
    themes: { auto: "Auto", dark: "Ciemny", light: "Jasny" },
    accent: "Kolor akcentu",
    accentDefault: "Limonka GameLake",
    transparent: "Przezroczyste tło",
    language: "Język",
    copy: "Kopiuj kod",
    copied: "Skopiowano!",
  },
  nl: {
    size: "Grootte",
    custom: "Aangepast",
    width: "Breedte",
    height: "Hoogte",
    theme: "Thema",
    themes: { auto: "Auto", dark: "Donker", light: "Licht" },
    accent: "Accentkleur",
    accentDefault: "GameLake-limoen",
    transparent: "Transparante achtergrond",
    language: "Taal",
    copy: "Kopieer code",
    copied: "Gekopieerd!",
  },
  sv: {
    size: "Storlek",
    custom: "Anpassad",
    width: "Bredd",
    height: "Höjd",
    theme: "Tema",
    themes: { auto: "Auto", dark: "Mörkt", light: "Ljust" },
    accent: "Accentfärg",
    accentDefault: "GameLake-lime",
    transparent: "Genomskinlig bakgrund",
    language: "Språk",
    copy: "Kopiera koden",
    copied: "Kopierat!",
  },
  ja: {
    size: "サイズ",
    custom: "カスタム",
    width: "幅",
    height: "高さ",
    theme: "テーマ",
    themes: { auto: "自動", dark: "ダーク", light: "ライト" },
    accent: "アクセントカラー",
    accentDefault: "GameLakeライム",
    transparent: "背景を透明にする",
    language: "言語",
    copy: "コードをコピー",
    copied: "コピーしました！",
  },
  ko: {
    size: "크기",
    custom: "직접 설정",
    width: "너비",
    height: "높이",
    theme: "테마",
    themes: { auto: "자동", dark: "어둡게", light: "밝게" },
    accent: "강조 색상",
    accentDefault: "GameLake 라임",
    transparent: "투명 배경",
    language: "언어",
    copy: "코드 복사",
    copied: "복사했어요!",
  },
};

/** The "For developers" page. */
export type DevelopersStrings = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  embed: {
    rules: string[];
  };
  contribute: {
    licence: string[];
  };
  form: {
    intro: string;
    name: string;
    email: string;
    title: string;
    description: string;
    descriptionHint: string;
    playUrl: string;
    playUrlHint: string;
    sourceUrl: string;
    sourceHint: string;
    category: string;
    languages: string;
    rights: string;
    consent: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    another: string;
    errors: {
      check: (field: string) => string;
      https: string;
      repo: string;
      slowDown: string;
      offline: string;
    };
  };
};

export const developersSegment: Record<Locale, string> = {
  en: "developers",
  es: "desarrolladores",
  pt: "desenvolvedores",
  tr: "gelistiriciler",
  fr: "developpeurs",
  de: "entwickler",
  it: "sviluppatori",
  pl: "dla-programistow",
  nl: "ontwikkelaars",
  sv: "utvecklare",
  ja: "developers",
  ko: "developers",
};

/** /developers/, /es/desarrolladores/ … */
export const developersPath = (l: Locale) => localePath(l, `${developersSegment[l]}/`);

const en: DevelopersStrings = {
  metaTitle: "For developers: embed free games or submit yours | GameLake",
  metaDescription: "Embed any GameLake game on your site for free with one line of code, or submit your HTML5 game to be published on GameLake with credit and a link.",
  h1: "For developers",
  embed: {
    rules: [
      "Keep the frame and the GameLake bar as they are: don't crop, cover, overlay or hide them.",
      "Don't present the game as your own or remove the credit link under it.",
      "Don't put the games on sites with illegal, adult, hateful or gambling content.",
      "We may stop an embed that breaks these rules, and we may change or retire games over time.",
    ],
  },
  contribute: {
    licence: [
      "You keep the copyright. You can keep selling or publishing your game anywhere else.",
      "You give GameLake a free, non-exclusive, worldwide licence to host the game, adapt it to fit the site (controls, layout, Hops, saving), translate it, and show it with GameLake branding, including in embeds on other sites.",
      "You confirm that you made the game or have the rights to everything in it, and that it doesn't break anyone else's rights.",
    ],
  },
  form: {
    intro: "Send a link to a playable build. We'll only use your email to reply about this game.",
    name: "Your name or studio",
    email: "Email",
    title: "Game title",
    description: "Short description",
    descriptionHint: "What is it, how do you play, what makes it fun? Up to 600 characters.",
    playUrl: "Link to a playable build",
    playUrlHint: "An https link, e.g. itch.io, GitHub Pages or your own site.",
    sourceUrl: "Link to the source code",
    sourceHint: "Required: a public repository on GitHub, GitLab, Codeberg or Bitbucket with the game's full source.",
    category: "Category",
    languages: "Languages the game supports",
    rights: "I made this game or have the rights to everything in it, and I agree to the licence above.",
    consent: "GameLake may email me about this submission.",
    submit: "Send game",
    sending: "Sending…",
    successTitle: "Thanks, we've got it!",
    successBody: "We'll play it soon. If it's a fit, we'll write to you within about two weeks.",
    another: "Submit another game",
    errors: {
      check: (f) => `Please check this field: ${f}.`,
      https: "Links must start with https://",
      repo: "Please link a public repository with the game's code, e.g. https://github.com/you/your-game. Profiles, .zip downloads and private repositories don't count.",
      slowDown: "That's a lot of submissions. Please try again in an hour.",
      offline: "We couldn't send it. Check your connection and try again, or write to hello@gamelake.com.",
    },
  },
};

const es: DevelopersStrings = {
  metaTitle: "Desarrolladores: inserta juegos o envía el tuyo | GameLake",
  metaDescription: "Inserta cualquier juego de GameLake en tu web gratis con una línea de código, o envía tu juego HTML5 para publicarlo en GameLake con crédito y enlace.",
  h1: "Para desarrolladores",
  embed: {
    rules: [
      "Deja el marco y la barra de GameLake tal cual: no los recortes, tapes, superpongas ni ocultes.",
      "No presentes el juego como tuyo ni quites el enlace de crédito que va debajo.",
      "No pongas los juegos en webs con contenido ilegal, para adultos, de odio o de apuestas.",
      "Podemos detener una inserción que incumpla estas normas, y los juegos pueden cambiar o retirarse con el tiempo.",
    ],
  },
  contribute: {
    licence: [
      "Conservas los derechos de autor. Puedes seguir vendiendo o publicando tu juego en cualquier otro sitio.",
      "Concedes a GameLake una licencia gratuita, no exclusiva y mundial para alojar el juego, adaptarlo a la web (controles, diseño, Hops, guardado), traducirlo y mostrarlo con la marca GameLake, también insertado en otras webs.",
      "Confirmas que has creado el juego o tienes los derechos de todo lo que contiene, y que no vulnera derechos de nadie.",
    ],
  },
  form: {
    intro: "Manda un enlace a una versión jugable. Solo usaremos tu email para responderte sobre este juego.",
    name: "Tu nombre o estudio",
    email: "Email",
    title: "Título del juego",
    description: "Descripción breve",
    descriptionHint: "¿Qué es, cómo se juega y qué lo hace divertido? Hasta 600 caracteres.",
    playUrl: "Enlace a una versión jugable",
    playUrlHint: "Un enlace https, por ejemplo itch.io, GitHub Pages o tu propia web.",
    sourceUrl: "Enlace al código fuente",
    sourceHint: "Obligatorio: un repositorio público en GitHub, GitLab, Codeberg o Bitbucket con todo el código del juego.",
    category: "Categoría",
    languages: "Idiomas del juego",
    rights: "He creado este juego o tengo los derechos de todo lo que contiene, y acepto la licencia de arriba.",
    consent: "GameLake puede escribirme sobre este envío.",
    submit: "Enviar juego",
    sending: "Enviando…",
    successTitle: "¡Gracias, lo tenemos!",
    successBody: "Lo probaremos pronto. Si encaja, te escribiremos en unas dos semanas.",
    another: "Enviar otro juego",
    errors: {
      check: (f) => `Revisa este campo: ${f}.`,
      https: "Los enlaces deben empezar por https://",
      repo: "Enlaza un repositorio público con el código del juego, por ejemplo https://github.com/tu-usuario/tu-juego. Los perfiles, las descargas .zip y los repositorios privados no sirven.",
      slowDown: "Son muchos envíos. Inténtalo de nuevo dentro de una hora.",
      offline: "No hemos podido enviarlo. Revisa tu conexión e inténtalo de nuevo, o escribe a hello@gamelake.com.",
    },
  },
};

const pt: DevelopersStrings = {
  metaTitle: "Desenvolvedores: incorpore jogos ou envie o seu | GameLake",
  metaDescription: "Incorpore qualquer jogo do GameLake no seu site de graça com uma linha de código, ou envie seu jogo HTML5 para ser publicado no GameLake com crédito e link.",
  h1: "Para desenvolvedores",
  embed: {
    rules: [
      "Mantenha o quadro e a barra do GameLake como estão: não corte, cubra, sobreponha nem esconda.",
      "Não apresente o jogo como seu nem remova o link de crédito embaixo dele.",
      "Não coloque os jogos em sites com conteúdo ilegal, adulto, de ódio ou de apostas.",
      "Podemos interromper uma incorporação que quebre estas regras, e os jogos podem mudar ou sair do ar com o tempo.",
    ],
  },
  contribute: {
    licence: [
      "Os direitos autorais continuam seus. Você pode continuar vendendo ou publicando o jogo em qualquer outro lugar.",
      "Você dá ao GameLake uma licença gratuita, não exclusiva e mundial para hospedar o jogo, adaptá-lo ao site (controles, layout, Hops, salvamento), traduzi-lo e exibi-lo com a marca GameLake, inclusive incorporado em outros sites.",
      "Você confirma que criou o jogo ou tem os direitos de tudo o que há nele, e que ele não viola direitos de ninguém.",
    ],
  },
  form: {
    intro: "Mande um link para uma versão jogável. Só usaremos seu email para responder sobre este jogo.",
    name: "Seu nome ou estúdio",
    email: "Email",
    title: "Nome do jogo",
    description: "Descrição curta",
    descriptionHint: "O que é, como se joga e o que o torna divertido? Até 600 caracteres.",
    playUrl: "Link para uma versão jogável",
    playUrlHint: "Um link https, por exemplo itch.io, GitHub Pages ou o seu próprio site.",
    sourceUrl: "Link para o código-fonte",
    sourceHint: "Obrigatório: um repositório público no GitHub, GitLab, Codeberg ou Bitbucket com todo o código do jogo.",
    category: "Categoria",
    languages: "Idiomas do jogo",
    rights: "Eu criei este jogo ou tenho os direitos de tudo o que há nele, e aceito a licença acima.",
    consent: "O GameLake pode me enviar email sobre este envio.",
    submit: "Enviar jogo",
    sending: "Enviando…",
    successTitle: "Obrigado, recebemos!",
    successBody: "Vamos jogar em breve. Se combinar, escrevemos para você em cerca de duas semanas.",
    another: "Enviar outro jogo",
    errors: {
      check: (f) => `Confira este campo: ${f}.`,
      https: "Os links precisam começar com https://",
      repo: "Coloque o link de um repositório público com o código do jogo, por exemplo https://github.com/voce/seu-jogo. Perfis, downloads .zip e repositórios privados não valem.",
      slowDown: "São muitos envios. Tente de novo daqui a uma hora.",
      offline: "Não conseguimos enviar. Confira sua conexão e tente de novo, ou escreva para hello@gamelake.com.",
    },
  },
};

const tr: DevelopersStrings = {
  metaTitle: "Geliştiriciler: oyun yerleştir ya da gönder | GameLake",
  metaDescription: "GameLake oyunlarını tek satır kodla sitene ücretsiz yerleştir ya da HTML5 oyununu gönder; uygun olursa adın ve bağlantınla GameLake'te yayımlayalım.",
  h1: "Geliştiriciler için",
  embed: {
    rules: [
      "Çerçeveyi ve GameLake çubuğunu olduğu gibi bırak: kırpma, örtme, üstüne bir şey koyma ya da gizleme.",
      "Oyunu kendi oyunun gibi gösterme, altındaki kaynak bağlantısını kaldırma.",
      "Oyunları yasa dışı, yetişkin, nefret ya da kumar içerikli sitelere koyma.",
      "Bu kurallara uymayan bir yerleştirmeyi durdurabiliriz; oyunlar zamanla değişebilir ya da kaldırılabilir.",
    ],
  },
  contribute: {
    licence: [
      "Telif hakkı sende kalır. Oyununu başka her yerde satmaya ya da yayımlamaya devam edebilirsin.",
      "GameLake'e oyunu barındırmak, siteye uyarlamak (kontroller, düzen, Hops, kayıt), çevirmek ve başka sitelere yerleştirilenler dahil GameLake markasıyla göstermek için ücretsiz, münhasır olmayan, dünya çapında bir lisans verirsin.",
      "Oyunu senin yaptığını ya da içindeki her şeyin haklarına sahip olduğunu ve kimsenin hakkını ihlal etmediğini onaylarsın.",
    ],
  },
  form: {
    intro: "Oynanabilir bir sürümün bağlantısını gönder. E-postanı yalnızca bu oyunla ilgili sana yanıt vermek için kullanırız.",
    name: "Adın ya da stüdyon",
    email: "E-posta",
    title: "Oyunun adı",
    description: "Kısa açıklama",
    descriptionHint: "Ne, nasıl oynanıyor, onu eğlenceli yapan ne? En fazla 600 karakter.",
    playUrl: "Oynanabilir sürümün bağlantısı",
    playUrlHint: "Bir https bağlantısı; örneğin itch.io, GitHub Pages ya da kendi siten.",
    sourceUrl: "Kaynak kodun bağlantısı",
    sourceHint: "Zorunlu: oyunun tüm kodunu içeren, GitHub, GitLab, Codeberg ya da Bitbucket'ta herkese açık bir depo.",
    category: "Kategori",
    languages: "Oyunun desteklediği diller",
    rights: "Bu oyunu ben yaptım ya da içindeki her şeyin haklarına sahibim; yukarıdaki lisansı kabul ediyorum.",
    consent: "GameLake bu gönderimle ilgili bana e-posta gönderebilir.",
    submit: "Oyunu gönder",
    sending: "Gönderiliyor…",
    successTitle: "Teşekkürler, elimize ulaştı!",
    successBody: "Yakında oynayacağız. Uygun olursa yaklaşık iki hafta içinde sana yazarız.",
    another: "Başka bir oyun gönder",
    errors: {
      check: (f) => `Lütfen bu alanı kontrol et: ${f}.`,
      https: "Bağlantılar https:// ile başlamalı",
      repo: "Oyunun kodunu içeren herkese açık bir deponun bağlantısını ver; örneğin https://github.com/kullanici-adin/oyunun. Profiller, .zip indirmeleri ve gizli depolar geçmez.",
      slowDown: "Çok fazla gönderim yapıldı. Lütfen bir saat sonra yeniden dene.",
      offline: "Gönderemedik. Bağlantını kontrol edip yeniden dene ya da hello@gamelake.com adresine yaz.",
    },
  },
};

const fr: DevelopersStrings = {
  metaTitle: "Développeurs : intégrez ou proposez un jeu | GameLake",
  metaDescription: "Intégrez gratuitement n'importe quel jeu GameLake à votre site en une ligne de code, ou proposez votre jeu HTML5 pour qu'il soit publié sur GameLake avec crédit et lien.",
  h1: "Pour les développeurs",
  embed: {
    rules: [
      "Laissez le cadre et la barre GameLake tels quels : ne les rognez pas, ne les couvrez pas, ne les masquez pas.",
      "Ne présentez pas le jeu comme le vôtre et ne retirez pas le lien de crédit en dessous.",
      "N'intégrez pas les jeux sur des sites au contenu illégal, adulte, haineux ou de jeux d'argent.",
      "Nous pouvons arrêter une intégration qui enfreint ces règles, et les jeux peuvent évoluer ou être retirés.",
    ],
  },
  contribute: {
    licence: [
      "Vous gardez vos droits d'auteur. Vous pouvez continuer à vendre ou publier votre jeu partout ailleurs.",
      "Vous accordez à GameLake une licence gratuite, non exclusive et mondiale pour héberger le jeu, l'adapter au site (commandes, mise en page, Hops, sauvegarde), le traduire et le présenter avec la marque GameLake, y compris intégré sur d'autres sites.",
      "Vous confirmez avoir créé le jeu ou détenir les droits sur tout ce qu'il contient, et qu'il ne porte atteinte aux droits de personne.",
    ],
  },
  form: {
    intro: "Envoyez un lien vers une version jouable. Nous n'utiliserons votre email que pour vous répondre au sujet de ce jeu.",
    name: "Votre nom ou studio",
    email: "Email",
    title: "Titre du jeu",
    description: "Courte description",
    descriptionHint: "De quoi s'agit-il, comment y joue-t-on, qu'est-ce qui le rend amusant ? 600 caractères maximum.",
    playUrl: "Lien vers une version jouable",
    playUrlHint: "Un lien https, par exemple itch.io, GitHub Pages ou votre propre site.",
    sourceUrl: "Lien vers le code source",
    sourceHint: "Obligatoire : un dépôt public sur GitHub, GitLab, Codeberg ou Bitbucket contenant tout le code du jeu.",
    category: "Catégorie",
    languages: "Langues prises en charge",
    rights: "J'ai créé ce jeu ou je détiens les droits sur tout ce qu'il contient, et j'accepte la licence ci-dessus.",
    consent: "GameLake peut m'écrire au sujet de cet envoi.",
    submit: "Envoyer le jeu",
    sending: "Envoi…",
    successTitle: "Merci, c'est bien reçu !",
    successBody: "Nous y jouerons bientôt. S'il nous convient, nous vous écrirons sous deux semaines environ.",
    another: "Proposer un autre jeu",
    errors: {
      check: (f) => `Vérifiez ce champ : ${f}.`,
      https: "Les liens doivent commencer par https://",
      repo: "Indiquez un dépôt public contenant le code du jeu, par exemple https://github.com/vous/votre-jeu. Les profils, les téléchargements .zip et les dépôts privés ne comptent pas.",
      slowDown: "Beaucoup d'envois d'un coup. Réessayez dans une heure.",
      offline: "L'envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez à hello@gamelake.com.",
    },
  },
};

const de: DevelopersStrings = {
  metaTitle: "Für Entwickler: Spiele einbetten oder einreichen | GameLake",
  metaDescription: "Bette jedes GameLake-Spiel mit einer Zeile Code kostenlos auf deiner Website ein, oder reiche dein HTML5-Spiel ein und wir veröffentlichen es mit Nennung und Link.",
  h1: "Für Entwickler",
  embed: {
    rules: [
      "Lass den Rahmen und die GameLake-Leiste, wie sie sind: nicht beschneiden, abdecken, überlagern oder ausblenden.",
      "Gib das Spiel nicht als dein eigenes aus und entferne den Link darunter nicht.",
      "Bette die Spiele nicht auf Seiten mit illegalen, pornografischen, hetzerischen oder Glücksspiel-Inhalten ein.",
      "Wir können Einbettungen stoppen, die gegen diese Regeln verstoßen, und Spiele mit der Zeit ändern oder einstellen.",
    ],
  },
  contribute: {
    licence: [
      "Das Urheberrecht bleibt bei dir. Du kannst dein Spiel überall sonst weiter verkaufen oder veröffentlichen.",
      "Du gibst GameLake eine kostenlose, nicht exklusive, weltweite Lizenz, das Spiel zu hosten, an die Website anzupassen (Steuerung, Layout, Hops, Speichern), zu übersetzen und mit GameLake-Branding zu zeigen, auch eingebettet auf anderen Websites.",
      "Du bestätigst, dass du das Spiel gemacht hast oder die Rechte an allem darin besitzt und dass es keine Rechte anderer verletzt.",
    ],
  },
  form: {
    intro: "Schick uns einen Link zu einer spielbaren Version. Deine E-Mail nutzen wir nur, um dir zu diesem Spiel zu antworten.",
    name: "Dein Name oder Studio",
    email: "E-Mail",
    title: "Name des Spiels",
    description: "Kurze Beschreibung",
    descriptionHint: "Was ist es, wie spielt man es, was macht es spaßig? Bis zu 600 Zeichen.",
    playUrl: "Link zu einer spielbaren Version",
    playUrlHint: "Ein https-Link, z. B. itch.io, GitHub Pages oder deine eigene Website.",
    sourceUrl: "Link zum Quellcode",
    sourceHint: "Pflicht: ein öffentliches Repository auf GitHub, GitLab, Codeberg oder Bitbucket mit dem ganzen Code des Spiels.",
    category: "Kategorie",
    languages: "Sprachen des Spiels",
    rights: "Ich habe dieses Spiel gemacht oder besitze die Rechte an allem darin und stimme der Lizenz oben zu.",
    consent: "GameLake darf mir zu dieser Einreichung eine E-Mail schreiben.",
    submit: "Spiel senden",
    sending: "Wird gesendet …",
    successTitle: "Danke, ist angekommen!",
    successBody: "Wir spielen es bald. Wenn es passt, schreiben wir dir innerhalb von etwa zwei Wochen.",
    another: "Weiteres Spiel einreichen",
    errors: {
      check: (f) => `Bitte prüfe dieses Feld: ${f}.`,
      https: "Links müssen mit https:// beginnen",
      repo: "Verlinke ein öffentliches Repository mit dem Code des Spiels, z. B. https://github.com/du/dein-spiel. Profile, .zip-Downloads und private Repositorys zählen nicht.",
      slowDown: "Das sind viele Einreichungen. Bitte versuch es in einer Stunde noch einmal.",
      offline: "Senden hat nicht geklappt. Prüfe deine Verbindung und versuch es noch einmal, oder schreib an hello@gamelake.com.",
    },
  },
};

const pl: DevelopersStrings = {
  metaTitle: "Dla deweloperów: osadź darmowe gry lub wyślij swoją | GameLake",
  metaDescription: "Osadź dowolną grę GameLake na swojej stronie za darmo, jedną linijką kodu, albo wyślij nam swoją grę HTML5. Opublikujemy ją na GameLake z podaniem autora i linkiem.",
  h1: "Dla deweloperów",
  embed: {
    rules: [
      "Nie zmieniaj ramki ani paska GameLake: nie przycinaj ich, nie zasłaniaj, nie nakładaj niczego na nie i nie ukrywaj.",
      "Nie podawaj gry jako własnej i nie usuwaj linku z podpisem pod nią.",
      "Nie umieszczaj gier na stronach z treściami nielegalnymi, dla dorosłych, szerzącymi nienawiść lub związanymi z hazardem.",
      "Możemy wyłączyć osadzenie, które łamie te zasady, a z czasem możemy też zmieniać gry lub je wycofywać.",
    ],
  },
  contribute: {
    licence: [
      "Prawa autorskie zostają przy tobie. Możesz dalej sprzedawać i publikować swoją grę gdziekolwiek indziej.",
      "Udzielasz GameLake bezpłatnej, niewyłącznej licencji, obowiązującej na całym świecie, na hostowanie gry, dostosowanie jej do serwisu (sterowanie, układ, Hops, zapis postępów), tłumaczenie i pokazywanie z oznaczeniem GameLake, także w osadzeniach na innych stronach.",
      "Potwierdzasz, że sam zrobiłeś tę grę albo masz prawa do wszystkiego, co w niej jest, i że nie narusza ona niczyich praw.",
    ],
  },
  form: {
    intro: "Wyślij link do wersji, w którą można zagrać. Twojego maila użyjemy tylko po to, żeby odpisać w sprawie tej gry.",
    name: "Twoje imię lub studio",
    email: "E-mail",
    title: "Tytuł gry",
    description: "Krótki opis",
    descriptionHint: "Co to za gra, jak się w nią gra i co w niej fajnego? Do 600 znaków.",
    playUrl: "Link do wersji do gry",
    playUrlHint: "Link https, np. itch.io, GitHub Pages albo twoja strona.",
    sourceUrl: "Link do kodu źródłowego",
    sourceHint: "Wymagane: publiczne repozytorium na GitHubie, GitLabie, Codebergu lub Bitbuckecie z pełnym kodem gry.",
    category: "Kategoria",
    languages: "Języki, które obsługuje gra",
    rights: "Sam zrobiłem tę grę albo mam prawa do wszystkiego, co w niej jest, i zgadzam się na powyższą licencję.",
    consent: "GameLake może wysłać mi maila w sprawie tego zgłoszenia.",
    submit: "Wyślij grę",
    sending: "Wysyłanie…",
    successTitle: "Dzięki, mamy to!",
    successBody: "Wkrótce w nią zagramy. Jeśli do nas pasuje, odezwiemy się w ciągu około dwóch tygodni.",
    another: "Zgłoś kolejną grę",
    errors: {
      check: (f) => `Sprawdź to pole: ${f}.`,
      https: "Linki muszą zaczynać się od https://",
      repo: "Podaj link do publicznego repozytorium z kodem gry, np. https://github.com/ty/twoja-gra. Profile, pliki .zip i prywatne repozytoria się nie liczą.",
      slowDown: "To sporo zgłoszeń. Spróbuj ponownie za godzinę.",
      offline: "Nie udało się wysłać. Sprawdź połączenie i spróbuj jeszcze raz albo napisz na hello@gamelake.com.",
    },
  },
};

const it: DevelopersStrings = {
  metaTitle: "Per sviluppatori: incorpora giochi gratis | GameLake",
  metaDescription: "Incorpora gratis qualsiasi gioco di GameLake nel tuo sito con una riga di codice, o proponi il tuo gioco HTML5 per pubblicarlo con crediti e link.",
  h1: "Per sviluppatori",
  embed: {
    rules: [
      "Lascia il riquadro e la barra GameLake così come sono: non ritagliarli, coprirli, sovrapporci altro o nasconderli.",
      "Non presentare il gioco come tuo e non togliere il link ai crediti sotto il gioco.",
      "Non mettere i giochi su siti con contenuti illegali, per adulti, di odio o legati al gioco d’azzardo.",
      "Possiamo interrompere un’incorporazione che non rispetta queste regole, e col tempo possiamo modificare o ritirare dei giochi.",
    ],
  },
  contribute: {
    licence: [
      "Il copyright resta tuo. Puoi continuare a vendere o pubblicare il tuo gioco ovunque.",
      "Dai a GameLake una licenza gratuita, non esclusiva e valida in tutto il mondo per ospitare il gioco, adattarlo al sito (comandi, layout, Hops, salvataggio), tradurlo e mostrarlo con il marchio GameLake, anche nelle incorporazioni su altri siti.",
      "Confermi di aver creato il gioco o di avere i diritti su tutto ciò che contiene, e che non viola i diritti di nessun altro.",
    ],
  },
  form: {
    intro: "Mandaci il link a una versione giocabile. Useremo la tua email solo per risponderti su questo gioco.",
    name: "Il tuo nome o studio",
    email: "Email",
    title: "Titolo del gioco",
    description: "Breve descrizione",
    descriptionHint: "Cos’è, come si gioca, cosa lo rende divertente? Massimo 600 caratteri.",
    playUrl: "Link a una versione giocabile",
    playUrlHint: "Un link https, ad esempio itch.io, GitHub Pages o il tuo sito.",
    sourceUrl: "Link al codice sorgente",
    sourceHint: "Obbligatorio: un repository pubblico su GitHub, GitLab, Codeberg o Bitbucket con tutto il codice del gioco.",
    category: "Categoria",
    languages: "Lingue supportate dal gioco",
    rights: "Ho creato questo gioco o ho i diritti su tutto ciò che contiene, e accetto la licenza qui sopra.",
    consent: "GameLake può scrivermi via email riguardo a questa proposta.",
    submit: "Invia il gioco",
    sending: "Invio in corso…",
    successTitle: "Grazie, l’abbiamo ricevuto!",
    successBody: "Lo proveremo presto. Se è adatto, ti scriveremo entro circa due settimane.",
    another: "Proponi un altro gioco",
    errors: {
      check: (f) => `Controlla questo campo: ${f}.`,
      https: "I link devono iniziare con https://",
      repo: "Inserisci il link a un repository pubblico con il codice del gioco, ad esempio https://github.com/tu/il-tuo-gioco. Profili, download .zip e repository privati non valgono.",
      slowDown: "Sono tante proposte. Riprova tra un’ora.",
      offline: "Non siamo riusciti a inviarlo. Controlla la connessione e riprova, oppure scrivi a hello@gamelake.com.",
    },
  },
};

const ko: DevelopersStrings = {
  metaTitle: "개발자용: 무료 게임 임베드 또는 게임 제출 | GameLake",
  metaDescription: "코드 한 줄로 GameLake의 모든 게임을 내 사이트에 무료로 임베드하거나, 직접 만든 HTML5 게임을 제출해 제작자 표시와 링크와 함께 GameLake에 공개해 보세요.",
  h1: "개발자용",
  embed: {
    rules: [
      "프레임과 GameLake 바는 그대로 두세요. 잘라 내거나, 가리거나, 위에 무언가를 덮거나, 숨기면 안 돼요.",
      "게임을 직접 만든 것처럼 소개하거나 아래의 출처 링크를 지우지 마세요.",
      "불법, 성인, 혐오, 도박 콘텐츠가 있는 사이트에는 게임을 올리지 마세요.",
      "이 규칙을 어기는 임베드는 중단될 수 있으며, 게임은 시간이 지나며 바뀌거나 종료될 수 있어요.",
    ],
  },
  contribute: {
    licence: [
      "저작권은 그대로 가지고 있어요. 다른 곳에서 게임을 계속 판매하거나 공개해도 돼요.",
      "GameLake에 게임을 호스팅하고, 사이트에 맞게 조정하고(조작, 레이아웃, 홉스, 저장), 번역하고, 다른 사이트의 임베드를 포함해 GameLake 브랜드와 함께 보여 줄 수 있는 무료, 비독점, 전 세계 라이선스를 주게 돼요.",
      "게임을 직접 만들었거나 그 안의 모든 것에 대한 권리가 있고, 다른 사람의 권리를 침해하지 않는다는 것을 확인해요.",
    ],
  },
  form: {
    intro: "플레이할 수 있는 빌드의 링크를 보내 주세요. 이메일은 이 게임에 관한 답장에만 사용해요.",
    name: "이름 또는 스튜디오",
    email: "이메일",
    title: "게임 제목",
    description: "짧은 설명",
    descriptionHint: "어떤 게임인지, 어떻게 하는지, 무엇이 재미있는지 알려 주세요. 최대 600자.",
    playUrl: "플레이할 수 있는 빌드 링크",
    playUrlHint: "https 링크 (예: itch.io, GitHub Pages 또는 내 사이트).",
    sourceUrl: "소스 코드 링크",
    sourceHint: "필수: 게임의 전체 코드가 있는 GitHub, GitLab, Codeberg, Bitbucket 공개 저장소.",
    category: "카테고리",
    languages: "게임이 지원하는 언어",
    rights: "이 게임을 직접 만들었거나 그 안의 모든 것에 대한 권리가 있으며, 위의 라이선스에 동의해요.",
    consent: "GameLake가 이 제출에 관해 이메일을 보내도 좋아요.",
    submit: "게임 보내기",
    sending: "보내는 중…",
    successTitle: "고마워요, 잘 받았어요!",
    successBody: "곧 플레이해 볼게요. 잘 맞으면 2주 정도 안에 연락드릴게요.",
    another: "다른 게임 제출하기",
    errors: {
      check: (f) => `이 항목을 확인해 주세요: ${f}.`,
      https: "링크는 https://로 시작해야 해요",
      repo: "게임 코드가 있는 공개 저장소 링크를 넣어 주세요(예: https://github.com/you/your-game). 프로필, .zip 다운로드, 비공개 저장소는 안 돼요.",
      slowDown: "제출이 너무 많아요. 한 시간 뒤에 다시 시도해 주세요.",
      offline: "보내지 못했어요. 연결을 확인하고 다시 시도하거나 hello@gamelake.com으로 메일을 보내 주세요.",
    },
  },
};

const ja: DevelopersStrings = {
  metaTitle: "開発者向け：無料ゲームの埋め込み・ゲーム投稿 | GameLake",
  metaDescription: "GameLakeのゲームを1行のコードで無料であなたのサイトに埋め込めます。HTML5ゲームの投稿も受付中。クレジットとリンク付きでGameLakeに掲載します。",
  h1: "開発者のみなさまへ",
  embed: {
    rules: [
      "フレームとGameLakeバーはそのまま使ってください。切り取り、覆い隠し、重ね表示、非表示にはしないでください。",
      "ゲームを自作のように見せたり、下のクレジットリンクを削除したりしないでください。",
      "違法、アダルト、差別的、ギャンブルに関するコンテンツのサイトには設置しないでください。",
      "ルールに反する埋め込みは停止する場合があります。また、ゲームは今後変更または終了することがあります。",
    ],
  },
  contribute: {
    licence: [
      "著作権はあなたが持ち続けます。ほかの場所での販売や公開も自由です。",
      "GameLakeには、ゲームのホスティング、サイトに合わせた調整（操作、レイアウト、Hops、保存機能）、翻訳、GameLakeブランドでの表示（ほかのサイトへの埋め込みを含む）について、無料・非独占・全世界で使える権利をご提供いただきます。",
      "あなたがゲームを作ったこと、またはゲーム内のすべてに権利があること、そして他者の権利を侵害していないことをご確認いただきます。",
    ],
  },
  form: {
    intro: "遊べるバージョンのリンクを送ってください。メールアドレスは、このゲームについての返信にのみ使います。",
    name: "お名前またはスタジオ名",
    email: "メールアドレス",
    title: "ゲームのタイトル",
    description: "短い説明",
    descriptionHint: "どんなゲームで、どう遊び、どこが楽しいですか？ 600文字まで。",
    playUrl: "遊べるバージョンのリンク",
    playUrlHint: "httpsのリンク（itch.io、GitHub Pages、ご自身のサイトなど）。",
    sourceUrl: "ソースコードのリンク",
    sourceHint: "必須:ゲームの全コードを含む、GitHub・GitLab・Codeberg・Bitbucket の公開リポジトリ。",
    category: "カテゴリ",
    languages: "対応言語",
    rights: "このゲームは自分で作ったもの、またはすべてに権利があるものであり、上記のライセンスに同意します。",
    consent: "この投稿について、GameLakeからメールを受け取ることに同意します。",
    submit: "送信",
    sending: "送信中…",
    successTitle: "ありがとうございます、受け取りました！",
    successBody: "近いうちに遊ばせていただきます。掲載に合う場合は、約2週間以内にご連絡します。",
    another: "別のゲームを投稿する",
    errors: {
      check: (f) => `次の項目をご確認ください：${f}`,
      https: "リンクは https:// から始めてください",
      repo: "ゲームのコードがある公開リポジトリのリンクを入力してください(例: https://github.com/you/your-game)。プロフィール、.zip のダウンロード、非公開リポジトリは使えません。",
      slowDown: "投稿が多すぎます。1時間ほどあけてからもう一度お試しください。",
      offline: "送信できませんでした。接続を確認してもう一度お試しいただくか、hello@gamelake.com までご連絡ください。",
    },
  },
};

const nl: DevelopersStrings = {
  metaTitle: "Voor ontwikkelaars: spellen insluiten of insturen | GameLake",
  metaDescription: "Sluit elk GameLake-spel gratis in op je site met één regel code, of stuur je HTML5-spel in om op GameLake te publiceren met naam en link.",
  h1: "Voor ontwikkelaars",
  embed: {
    rules: [
      "Laat het frame en de GameLake-balk zoals ze zijn: niet bijsnijden, afdekken, overlappen of verbergen.",
      "Presenteer het spel niet als je eigen werk en haal de link met vermelding eronder niet weg.",
      "Zet de spellen niet op sites met illegale, erotische, haatdragende of gokinhoud.",
      "We kunnen een ingesloten spel stoppen als het deze regels overtreedt, en we kunnen spellen na verloop van tijd aanpassen of weghalen.",
    ],
  },
  contribute: {
    licence: [
      "Je houdt het auteursrecht. Je kunt je spel overal anders blijven verkopen of publiceren.",
      "Je geeft GameLake een gratis, niet-exclusieve licentie voor de hele wereld om het spel te hosten, aan te passen aan de site (besturing, opmaak, Hops, opslaan), te vertalen en te tonen met GameLake-huisstijl, ook in ingesloten versies op andere sites.",
      "Je bevestigt dat je het spel zelf hebt gemaakt of de rechten hebt op alles wat erin zit, en dat het geen rechten van anderen schendt.",
    ],
  },
  form: {
    intro: "Stuur een link naar een speelbare versie. We gebruiken je e-mailadres alleen om over dit spel te antwoorden.",
    name: "Je naam of studio",
    email: "E-mail",
    title: "Titel van het spel",
    description: "Korte beschrijving",
    descriptionHint: "Wat is het, hoe speel je het en wat maakt het leuk? Maximaal 600 tekens.",
    playUrl: "Link naar een speelbare versie",
    playUrlHint: "Een https-link, bijvoorbeeld itch.io, GitHub Pages of je eigen site.",
    sourceUrl: "Link naar de broncode",
    sourceHint: "Verplicht: een openbare repository op GitHub, GitLab, Codeberg of Bitbucket met alle code van het spel.",
    category: "Categorie",
    languages: "Talen die het spel ondersteunt",
    rights: "Ik heb dit spel zelf gemaakt of heb de rechten op alles wat erin zit, en ik ga akkoord met de licentie hierboven.",
    consent: "GameLake mag me mailen over deze inzending.",
    submit: "Spel versturen",
    sending: "Versturen…",
    successTitle: "Bedankt, we hebben het!",
    successBody: "We spelen het binnenkort. Past het bij ons, dan schrijven we je binnen ongeveer twee weken.",
    another: "Nog een spel insturen",
    errors: {
      check: (f) => `Controleer dit veld: ${f}.`,
      https: "Links moeten beginnen met https://",
      repo: "Link naar een openbare repository met de code van het spel, bijvoorbeeld https://github.com/jij/jouw-spel. Profielen, .zip-downloads en privérepository's tellen niet.",
      slowDown: "Dat zijn veel inzendingen. Probeer het over een uur opnieuw.",
      offline: "Versturen is niet gelukt. Controleer je verbinding en probeer het opnieuw, of schrijf naar hello@gamelake.com.",
    },
  },
};

const sv: DevelopersStrings = {
  metaTitle: "För utvecklare: bädda in gratisspel | GameLake",
  metaDescription: "Bädda in valfritt GameLake-spel på din sajt gratis med en kodrad, eller skicka in ditt HTML5-spel så publicerar vi det på GameLake med namn och länk.",
  h1: "För utvecklare",
  embed: {
    rules: [
      "Låt ramen och GameLake-fältet vara som de är: beskär, täck över, lägg inget ovanpå och dölj dem inte.",
      "Presentera inte spelet som ditt eget och ta inte bort länken med erkännande under det.",
      "Lägg inte spelen på sajter med olagligt, vuxet, hatfullt eller spelrelaterat innehåll.",
      "Vi kan stoppa en inbäddning som bryter mot reglerna, och vi kan ändra eller ta bort spel med tiden.",
    ],
  },
  contribute: {
    licence: [
      "Du behåller upphovsrätten. Du kan fortsätta sälja eller publicera ditt spel var du vill.",
      "Du ger GameLake en kostnadsfri, icke-exklusiv licens som gäller över hela världen för att vara värd för spelet, anpassa det till sajten (kontroller, layout, Hops, sparning), översätta det och visa det med GameLakes varumärke, även i inbäddningar på andra sajter.",
      "Du intygar att du har gjort spelet eller har rättigheterna till allt i det, och att det inte kränker någon annans rättigheter.",
    ],
  },
  form: {
    intro: "Skicka en länk till en spelbar version. Vi använder bara din e-post för att svara om det här spelet.",
    name: "Ditt namn eller din studio",
    email: "E-post",
    title: "Spelets titel",
    description: "Kort beskrivning",
    descriptionHint: "Vad är det, hur spelar man och vad gör det roligt? Max 600 tecken.",
    playUrl: "Länk till en spelbar version",
    playUrlHint: "En https-länk, till exempel itch.io, GitHub Pages eller din egen sajt.",
    sourceUrl: "Länk till källkoden",
    sourceHint: "Krävs: ett offentligt repo på GitHub, GitLab, Codeberg eller Bitbucket med spelets hela kod.",
    category: "Kategori",
    languages: "Språk som spelet har stöd för",
    rights: "Jag har gjort det här spelet eller har rättigheterna till allt i det, och jag godkänner licensen ovan.",
    consent: "GameLake får mejla mig om det här bidraget.",
    submit: "Skicka spel",
    sending: "Skickar…",
    successTitle: "Tack, vi har fått det!",
    successBody: "Vi spelar det snart. Om det passar hör vi av oss inom cirka två veckor.",
    another: "Skicka in ett till",
    errors: {
      check: (f) => `Kontrollera det här fältet: ${f}.`,
      https: "Länkar måste börja med https://",
      repo: "Länka till ett offentligt repo med spelets kod, till exempel https://github.com/du/ditt-spel. Profiler, .zip-nedladdningar och privata repon räknas inte.",
      slowDown: "Det var många bidrag. Försök igen om en timme.",
      offline: "Det gick inte att skicka. Kontrollera din uppkoppling och försök igen, eller skriv till hello@gamelake.com.",
    },
  },
};

export const developersStrings: Record<Locale, DevelopersStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

/** "Made by <name>" under a contributed game's title. */
export const creditStrings: Record<Locale, { madeBy: string }> = {
  en: { madeBy: "Made by" },
  es: { madeBy: "Creado por" },
  pt: { madeBy: "Criado por" },
  tr: { madeBy: "Yapımcı:" },
  fr: { madeBy: "Créé par" },
  de: { madeBy: "Gemacht von" },
  it: { madeBy: "Creato da" },
  pl: { madeBy: "Autor" },
  nl: { madeBy: "Gemaakt door" },
  sv: { madeBy: "Skapat av" },
  ja: { madeBy: "制作" },
  ko: { madeBy: "제작" },
};
