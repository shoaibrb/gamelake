import { locales } from "./i18n";

/*
  App mode: the Android app opens gamelake.com/?app=android in a full-screen Chrome window
  (a Trusted Web Activity). The script below, inlined at the top of every page, remembers that for
  the rest of the visit (sessionStorage) and marks <html data-app="android"> before anything paints.
  In app mode: no footer, Embed or full-screen buttons; games open full screen with a Library
  button; guides and info pages open in a browser tab over the app; the language follows the phone
  on first launch and can be changed in My games. Website visitors never see any of this.
*/

export const APP_LANG_KEY = "gl-lang";

/**
 * Inline <head> script. On the app's start page it also opens the player's language:
 * the one they picked in My games, else the phone's, if GameLake has it.
 */
export const appModeScript = `(function(){try{var q=new URLSearchParams(location.search),d=document.documentElement;if(q.get("app")==="android")sessionStorage.setItem("gl-app","android");if(!sessionStorage.getItem("gl-app"))return;d.dataset.app="android";if(q.get("app")!=="android")return;var L=${JSON.stringify(locales)},seg=location.pathname.split("/")[1],cur=L.indexOf(seg)>0?seg:"en";if(location.pathname!=="/"&&location.pathname!=="/"+cur+"/")return;var want=localStorage.getItem("${APP_LANG_KEY}");if(!want){var n=(navigator.languages||[navigator.language||"en"]);for(var i=0;i<n.length&&!want;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>-1)want=c}}if(want&&L.indexOf(want)>-1&&want!==cur)location.replace(want==="en"?"/":"/"+want+"/")}catch(e){}})();`;
