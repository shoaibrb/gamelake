/** The HUD over the canvas (styles in penalty.module.css; game.ts finds the parts by data-pk). */
export const HUD = `<canvas data-pk="c"></canvas>
<canvas data-pk="trail"></canvas>
<div data-pk="load">Floodlights on…</div>
<div data-pk="hud" class="dim">
  <div class="side l">
    <button class="ib" data-pk="teach" aria-label="Teach me"><img src="/hop/face-think.svg" alt="" /></button>
  </div>
  <div class="bar"><div class="bug">
    <div class="score">
      <div class="plate you"><span class="strip"></span>YOU</div>
      <div class="mid"><span data-pk="sYou">0</span><span class="dash">–</span><span data-pk="sHops">0</span></div>
      <div class="plate hops"><span data-pk="nThem">HOPS</span><span class="strip"></span></div>
    </div>
    <div class="dots"><span class="who">YOU</span><div class="row" data-pk="dYou"></div><span class="who" data-pk="wThem">HOPS</span><div class="row" data-pk="dHops"></div></div>
  </div></div>
  <div class="side r">
    <button class="ib" data-pk="snd" aria-label="Sound" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>
    <button class="ib" data-pk="fs" aria-label="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
  </div>
  <div data-pk="wind" style="display:none"></div>
  <div data-pk="bubble"></div>
  <div class="foot"><div data-pk="phase"></div><div data-pk="hint"></div></div>
  <button data-pk="chip">CHIP</button>
  <div data-pk="gauge"><div class="g"><span>POWER</span><div class="pw" data-pk="pw"><i></i></div><b data-pk="pwT"></b></div><div class="g"><span>CURL</span><div class="cu" data-pk="cu"><i></i></div><b data-pk="cuT"></b></div></div>
</div>
<div data-pk="banner" class="banner"></div>
<div data-pk="start" class="over"></div>
<div data-pk="end" class="over"></div>`;
