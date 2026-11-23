"use client";
import { useEffect, useRef, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./ioControls.module.css";

/**
 * The io games' Controls card (Shoaib, 23 Nov 2026: "a button in the menu to check the controls"): opened from a card on the start
 * screen, drawn in the game's own --cz-* colours over its frame. One row per action: what to do on a computer and on a touch
 * screen. Keys in {braces} are drawn as keycaps.
 */
export type IoGame = "goosquad" | "kitefight" | "fireflychoir" | "shadowtag" | "dominorush";

type Row = [action: string, pc: string, touch: string];
type Words = {
  card: string;
  sub: string;
  title: string;
  action: string;
  pc: string;
  touch: string;
  close: string;
  steer: Row;
  full: Row;
  move: Partial<Record<IoGame, Row>>;
  goo: Row;
};

const T: Record<Locale, Words> = {
  en: {
    card: "Controls",
    sub: "Keys, mouse and touch",
    title: "Controls",
    action: "Action",
    pc: "Computer",
    touch: "Phone or tablet",
    close: "Close",
    steer: ["Steer", "Move the mouse, or {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Drag anywhere on the field"],
    goo: ["Claim land", "Steer back into your own land to close the loop", "The same: drag back home"],
    move: {
      kitefight: ["Pull (speed burst)", "Hold {Space}, {Shift} or the left mouse button", "Hold the round Pull button"],
      fireflychoir: ["Blink on the beat", "{Space}, {Enter} or click", "Tap Blink, or tap with a second finger"],
      shadowtag: ["Dash", "{Space}, {Enter}, {Shift} or click", "Tap Dash, or tap with a second finger"],
      dominorush: ["Topple", "{Space}, {Enter} or click", "Tap Topple, or tap with a second finger"],
    },
    full: ["Full screen", "The button at the top right", "The button at the top right"],
  },
  es: {
    card: "Controles",
    sub: "Teclas, ratón y pantalla táctil",
    title: "Controles",
    action: "Acción",
    pc: "Ordenador",
    touch: "Móvil o tableta",
    close: "Cerrar",
    steer: ["Dirigir", "Mueve el ratón, o {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Arrastra el dedo por el campo"],
    goo: ["Conquistar terreno", "Vuelve a tu terreno para cerrar la vuelta", "Igual: arrastra de vuelta a casa"],
    move: {
      kitefight: ["Tirar (acelerón)", "Mantén {Espacio}, {Mayús} o el botón izquierdo", "Mantén pulsado el botón Tirar"],
      fireflychoir: ["Parpadear al ritmo", "{Espacio}, {Intro} o clic", "Toca Parpadear o toca con un segundo dedo"],
      shadowtag: ["Sprint", "{Espacio}, {Intro}, {Mayús} o clic", "Toca Sprint o toca con un segundo dedo"],
      dominorush: ["Tirar la fila", "{Espacio}, {Intro} o clic", "Toca Tirar o toca con un segundo dedo"],
    },
    full: ["Pantalla completa", "El botón de arriba a la derecha", "El botón de arriba a la derecha"],
  },
  pt: {
    card: "Controles",
    sub: "Teclas, mouse e toque",
    title: "Controles",
    action: "Ação",
    pc: "Computador",
    touch: "Celular ou tablet",
    close: "Fechar",
    steer: ["Guiar", "Mova o mouse, ou {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Arraste o dedo pelo campo"],
    goo: ["Conquistar território", "Volte para o seu território para fechar a volta", "Igual: arraste de volta para casa"],
    move: {
      kitefight: ["Puxar (arrancada)", "Segure {Espaço}, {Shift} ou o botão esquerdo", "Segure o botão Puxar"],
      fireflychoir: ["Piscar no ritmo", "{Espaço}, {Enter} ou clique", "Toque em Piscar ou toque com um segundo dedo"],
      shadowtag: ["Arranque", "{Espaço}, {Enter}, {Shift} ou clique", "Toque em Arranque ou com um segundo dedo"],
      dominorush: ["Derrubar", "{Espaço}, {Enter} ou clique", "Toque em Derrubar ou com um segundo dedo"],
    },
    full: ["Tela cheia", "O botão no canto superior direito", "O botão no canto superior direito"],
  },
  tr: {
    card: "Kontroller",
    sub: "Tuşlar, fare ve dokunmatik",
    title: "Kontroller",
    action: "Hareket",
    pc: "Bilgisayar",
    touch: "Telefon veya tablet",
    close: "Kapat",
    steer: ["Yönlendir", "Fareyi oynat ya da {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Sahada parmağını sürükle"],
    goo: ["Alan kap", "Döngüyü kapatmak için kendi alanına dön", "Aynısı: evine geri sürükle"],
    move: {
      kitefight: ["Çek (hız patlaması)", "{Boşluk}, {Shift} ya da sol fare tuşunu basılı tut", "Yuvarlak Çek düğmesini basılı tut"],
      fireflychoir: ["Ritimde yanıp sön", "{Boşluk}, {Enter} ya da tıkla", "Yanıp sön düğmesine ya da ikinci parmakla dokun"],
      shadowtag: ["Atıl", "{Boşluk}, {Enter}, {Shift} ya da tıkla", "Atıl düğmesine ya da ikinci parmakla dokun"],
      dominorush: ["Devir", "{Boşluk}, {Enter} ya da tıkla", "Devir düğmesine ya da ikinci parmakla dokun"],
    },
    full: ["Tam ekran", "Sağ üstteki düğme", "Sağ üstteki düğme"],
  },
  fr: {
    card: "Commandes",
    sub: "Clavier, souris et tactile",
    title: "Commandes",
    action: "Action",
    pc: "Ordinateur",
    touch: "Téléphone ou tablette",
    close: "Fermer",
    steer: ["Diriger", "Bouge la souris, ou {←} {↑} {→} {↓} / {Z} {Q} {S} {D}", "Glisse le doigt sur le terrain"],
    goo: ["Prendre du terrain", "Reviens dans ton terrain pour fermer la boucle", "Pareil : glisse jusqu'à chez toi"],
    move: {
      kitefight: ["Tirer (accélération)", "Maintiens {Espace}, {Maj} ou le bouton gauche", "Maintiens le bouton Tirer"],
      fireflychoir: ["Clignoter en rythme", "{Espace}, {Entrée} ou clic", "Touche Clignoter ou tape avec un deuxième doigt"],
      shadowtag: ["Foncer", "{Espace}, {Entrée}, {Maj} ou clic", "Touche Foncer ou tape avec un deuxième doigt"],
      dominorush: ["Renverser", "{Espace}, {Entrée} ou clic", "Touche Renverser ou tape avec un deuxième doigt"],
    },
    full: ["Plein écran", "Le bouton en haut à droite", "Le bouton en haut à droite"],
  },
  de: {
    card: "Steuerung",
    sub: "Tasten, Maus und Touch",
    title: "Steuerung",
    action: "Aktion",
    pc: "Computer",
    touch: "Handy oder Tablet",
    close: "Schließen",
    steer: ["Lenken", "Maus bewegen oder {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Irgendwo auf dem Feld ziehen"],
    goo: ["Land holen", "Zurück in dein Land lenken, um die Schleife zu schließen", "Genauso: nach Hause ziehen"],
    move: {
      kitefight: ["Ziehen (Tempostoß)", "{Leertaste}, {Umschalt} oder linke Maustaste halten", "Den runden Ziehen-Knopf halten"],
      fireflychoir: ["Im Takt blinken", "{Leertaste}, {Enter} oder Klick", "Blinken tippen oder mit einem zweiten Finger tippen"],
      shadowtag: ["Sprint", "{Leertaste}, {Enter}, {Umschalt} oder Klick", "Sprint tippen oder mit einem zweiten Finger tippen"],
      dominorush: ["Umstoßen", "{Leertaste}, {Enter} oder Klick", "Umstoßen tippen oder mit einem zweiten Finger tippen"],
    },
    full: ["Vollbild", "Der Knopf oben rechts", "Der Knopf oben rechts"],
  },
  pl: {
    card: "Sterowanie",
    sub: "Klawisze, mysz i dotyk",
    title: "Sterowanie",
    action: "Akcja",
    pc: "Komputer",
    touch: "Telefon lub tablet",
    close: "Zamknij",
    steer: ["Kieruj", "Ruszaj myszką albo {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Przeciągaj palcem po planszy"],
    goo: ["Zajmij teren", "Wróć na swój teren, żeby zamknąć pętlę", "Tak samo: przeciągnij do domu"],
    move: {
      kitefight: ["Ciągnij (przyspieszenie)", "Przytrzymaj {Spacja}, {Shift} albo lewy przycisk myszy", "Przytrzymaj okrągły przycisk Ciągnij"],
      fireflychoir: ["Mrugaj do rytmu", "{Spacja}, {Enter} albo klik", "Stuknij Mrugnij albo drugim palcem"],
      shadowtag: ["Zryw", "{Spacja}, {Enter}, {Shift} albo klik", "Stuknij Zryw albo drugim palcem"],
      dominorush: ["Przewróć", "{Spacja}, {Enter} albo klik", "Stuknij Przewróć albo drugim palcem"],
    },
    full: ["Pełny ekran", "Przycisk w prawym górnym rogu", "Przycisk w prawym górnym rogu"],
  },
  it: {
    card: "Comandi",
    sub: "Tasti, mouse e touch",
    title: "Comandi",
    action: "Azione",
    pc: "Computer",
    touch: "Telefono o tablet",
    close: "Chiudi",
    steer: ["Dirigi", "Muovi il mouse, o {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Trascina il dito sul campo"],
    goo: ["Conquista terreno", "Torna nel tuo terreno per chiudere il giro", "Uguale: trascina fino a casa"],
    move: {
      kitefight: ["Tira (scatto)", "Tieni premuto {Spazio}, {Maiusc} o il tasto sinistro", "Tieni premuto il pulsante Tira"],
      fireflychoir: ["Lampeggia a tempo", "{Spazio}, {Invio} o clic", "Tocca Lampeggia o tocca con un secondo dito"],
      shadowtag: ["Scatto", "{Spazio}, {Invio}, {Maiusc} o clic", "Tocca Scatto o tocca con un secondo dito"],
      dominorush: ["Abbatti", "{Spazio}, {Invio} o clic", "Tocca Abbatti o tocca con un secondo dito"],
    },
    full: ["Schermo intero", "Il pulsante in alto a destra", "Il pulsante in alto a destra"],
  },
  nl: {
    card: "Besturing",
    sub: "Toetsen, muis en touch",
    title: "Besturing",
    action: "Actie",
    pc: "Computer",
    touch: "Telefoon of tablet",
    close: "Sluiten",
    steer: ["Sturen", "Beweeg de muis, of {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Sleep ergens over het veld"],
    goo: ["Land pakken", "Stuur terug je eigen land in om de lus te sluiten", "Hetzelfde: sleep terug naar huis"],
    move: {
      kitefight: ["Trekken (snelheid)", "Houd {Spatie}, {Shift} of de linkermuisknop ingedrukt", "Houd de ronde knop Trekken ingedrukt"],
      fireflychoir: ["Knipperen op de tel", "{Spatie}, {Enter} of klik", "Tik op Knipper of tik met een tweede vinger"],
      shadowtag: ["Sprint", "{Spatie}, {Enter}, {Shift} of klik", "Tik op Sprint of tik met een tweede vinger"],
      dominorush: ["Omgooien", "{Spatie}, {Enter} of klik", "Tik op Omgooien of tik met een tweede vinger"],
    },
    full: ["Volledig scherm", "De knop rechtsboven", "De knop rechtsboven"],
  },
  sv: {
    card: "Kontroller",
    sub: "Tangenter, mus och pekskärm",
    title: "Kontroller",
    action: "Handling",
    pc: "Dator",
    touch: "Mobil eller surfplatta",
    close: "Stäng",
    steer: ["Styr", "Rör musen, eller {←} {↑} {→} {↓} / {W} {A} {S} {D}", "Dra var som helst på planen"],
    goo: ["Ta mark", "Styr tillbaka in i din egen mark för att stänga slingan", "Samma: dra tillbaka hem"],
    move: {
      kitefight: ["Dra (fartökning)", "Håll {Mellanslag}, {Shift} eller vänster musknapp", "Håll den runda Dra-knappen"],
      fireflychoir: ["Blinka i takt", "{Mellanslag}, {Enter} eller klick", "Tryck på Blinka eller med ett andra finger"],
      shadowtag: ["Rusa", "{Mellanslag}, {Enter}, {Shift} eller klick", "Tryck på Rusa eller med ett andra finger"],
      dominorush: ["Välta", "{Mellanslag}, {Enter} eller klick", "Tryck på Välta eller med ett andra finger"],
    },
    full: ["Helskärm", "Knappen uppe till höger", "Knappen uppe till höger"],
  },
  ja: {
    card: "操作方法",
    sub: "キー・マウス・タッチ",
    title: "操作方法",
    action: "操作",
    pc: "パソコン",
    touch: "スマホ・タブレット",
    close: "閉じる",
    steer: ["移動", "マウスを動かす、または {←} {↑} {→} {↓} / {W} {A} {S} {D}", "フィールドのどこでもドラッグ"],
    goo: ["陣地を取る", "自分の陣地に戻って線を閉じる", "同じく自分の陣地へドラッグ"],
    move: {
      kitefight: ["引く（加速）", "{Space}・{Shift}・左クリックを押し続ける", "丸い「引く」ボタンを押し続ける"],
      fireflychoir: ["拍に合わせて光る", "{Space}・{Enter}・クリック", "「光る」をタップ、または2本目の指でタップ"],
      shadowtag: ["ダッシュ", "{Space}・{Enter}・{Shift}・クリック", "「ダッシュ」をタップ、または2本目の指でタップ"],
      dominorush: ["倒す", "{Space}・{Enter}・クリック", "「倒す」をタップ、または2本目の指でタップ"],
    },
    full: ["全画面", "右上のボタン", "右上のボタン"],
  },
  ko: {
    card: "조작법",
    sub: "키보드, 마우스, 터치",
    title: "조작법",
    action: "동작",
    pc: "컴퓨터",
    touch: "휴대폰·태블릿",
    close: "닫기",
    steer: ["이동", "마우스를 움직이거나 {←} {↑} {→} {↓} / {W} {A} {S} {D}", "필드 아무 곳이나 드래그"],
    goo: ["땅 차지하기", "내 땅으로 돌아와 고리를 닫기", "똑같이 집으로 드래그"],
    move: {
      kitefight: ["당기기 (가속)", "{Space}, {Shift} 또는 마우스 왼쪽 버튼을 누르고 있기", "둥근 당기기 버튼을 누르고 있기"],
      fireflychoir: ["박자에 맞춰 반짝이기", "{Space}, {Enter} 또는 클릭", "반짝이기 버튼이나 두 번째 손가락으로 탭"],
      shadowtag: ["대시", "{Space}, {Enter}, {Shift} 또는 클릭", "대시 버튼이나 두 번째 손가락으로 탭"],
      dominorush: ["쓰러뜨리기", "{Space}, {Enter} 또는 클릭", "쓰러뜨리기 버튼이나 두 번째 손가락으로 탭"],
    },
    full: ["전체 화면", "오른쪽 위 버튼", "오른쪽 위 버튼"],
  },
};

/** The start card's Controls card. */
export function ioControlsCard(locale: Locale) {
  const w = T[locale];
  return { title: w.card, sub: w.sub };
}

/** Keycap icon for the card. */
export const KEYS_ICON = (
  <>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M7 10h1M11 10h1M15 10h1M8 14h8" />
  </>
);

function keys(t: string): ReactNode[] {
  return t.split(/(\{[^}]+\})/).map((p, i) => (p.startsWith("{") ? <kbd key={i}>{p.slice(1, -1)}</kbd> : p));
}

export function IoControls({ locale, game, onClose }: { locale: Locale; game: IoGame; onClose: () => void }) {
  const w = T[locale];
  const close = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // the start card can sit part off screen on a phone's page: bring the whole Controls card into view
    card.current?.scrollIntoView({ block: "nearest" });
    close.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [onClose]);
  const rows: Row[] = [w.steer, game === "goosquad" ? w.goo : w.move[game]!, w.full];
  return (
    <div className={s.scrim} onClick={onClose}>
      <div ref={card} className={s.card} role="dialog" aria-modal="true" aria-labelledby="io-ctl-title" onClick={(e) => e.stopPropagation()}>
        <div className={s.head}>
          <h2 id="io-ctl-title">{w.title}</h2>
          <button ref={close} type="button" className={s.close} onClick={onClose} aria-label={w.close}>
            ✕
          </button>
        </div>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">{w.action}</th>
              <th scope="col">{w.pc}</th>
              <th scope="col">{w.touch}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, pc, touch]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td data-l={w.pc}>{keys(pc)}</td>
                <td data-l={w.touch}>{keys(touch)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
