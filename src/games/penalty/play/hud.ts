import { fill, type PenaltyText } from "../strings";

/** The HUD over the canvas (styles in penalty.module.css; game.ts finds the parts by data-pk). Words come in the page's language. */
export const hud = (t: PenaltyText) => `<canvas data-pk="c"></canvas>
<canvas data-pk="trail"></canvas>
<div data-pk="load"></div>
<div data-pk="hud" class="dim">
  <div class="side l">
    <button class="ib" data-pk="menu" aria-label="${t.menu}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <button class="ib face" data-pk="teach" aria-label="${t.teach}"><img src="/hop/face-think.svg" alt="" /></button>
  </div>
  <div class="bar"><div class="bug">
    <div class="score">
      <div class="plate you"><span class="strip"></span>${t.you}</div>
      <div class="mid"><span data-pk="sYou">0</span><span class="dash">–</span><span data-pk="sHops">0</span></div>
      <div class="plate hops"><span data-pk="nThem">${t.hops}</span><span class="strip"></span></div>
    </div>
    <div class="dots"><span class="who">${t.you}</span><div class="row" data-pk="dYou"></div><span class="who" data-pk="wThem">${t.hops}</span><div class="row" data-pk="dHops"></div></div>
  </div></div>
  <div class="side r">
    <span data-pk="audio"></span>
    <button class="ib" data-pk="fs" aria-label="${t.full}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
  </div>
  <div data-pk="wind" style="display:none"></div>
  <div data-pk="bubble"></div>
  <div class="foot"><div data-pk="phase"></div><div data-pk="hint"></div></div>
  <button data-pk="chip">${t.chipBtn}</button>
  <div data-pk="gauge"><div class="g"><span>${t.power}</span><div class="pw" data-pk="pw"><i></i></div><b data-pk="pwT"></b></div><div class="g"><span>${t.curl}</span><div class="cu" data-pk="cu"><i></i></div><b data-pk="cuT"></b></div></div>
</div>
<div data-pk="banner" class="banner"></div>`;

export { fill };
