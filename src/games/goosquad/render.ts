/**
 * Goo Squad's picture: glossy slime on a green cutting mat on a wooden desk (the "B" look Shoaib picked, plain mat with no
 * props, 22 Nov 2026). WebGL2 for the mat and the goo, a 2D canvas on top for the blobs, names and pop-ups.
 *
 * Land is two RGBA textures of the mat's cells (8 squads, one channel each), blurred up to 3× by FBO passes so it reads
 * as soft goo; only the rectangle that changed is uploaded and blurred again. Trails are drawn every frame on the GPU as
 * soft capsules (MAX blending) into their own field and joined to their squad's land as ONE goo (`fld`: a + b − ab, so the
 * line flows out of the land like Paper.io's, no outline or separate layer; Shoaib, 24 Nov 2026), a little lower and paler
 * than the land. Over another squad's land a line is shaded on top of it, so your line always shows. The desk and mat are baked once into one texture. Blobs and their shadows are pre-drawn once per squad.
 */
import { drawSay } from "../shared/ioSay";
import { CS, N, WW } from "./engine";

export const TEAMS = [
  { col: [1, 0.43, 0.69], css: "#ef5aa0", sk: ["#ff8cc2", "#d2337f"] },
  { col: [0.27, 0.8, 0.89], css: "#22b3cc", sk: ["#7fe6f2", "#1597af"] },
  { col: [1, 0.79, 0.27], css: "#e8a618", sk: ["#ffe07a", "#d9a00f"] },
  { col: [0.66, 0.53, 1], css: "#9a74f0", sk: ["#c6b0ff", "#7a55e0"] },
  { col: [0.5, 0.85, 0.3], css: "#4fae2e", sk: ["#a8ec7c", "#4a9e22"] },
  { col: [1, 0.56, 0.33], css: "#ec6d2c", sk: ["#ffb07a", "#d9561a"] },
  { col: [0.32, 0.56, 1], css: "#2f72e0", sk: ["#86b4ff", "#2457c9"] },
  { col: [0.92, 0.9, 0.97], css: "#8f88a8", sk: ["#ffffff", "#a9a3bd"] },
];

/** A blob as the picture needs it (offline straight from the engine, online from the table's snapshots). */
export type VBlob = {
  id: number;
  team: number;
  x: number;
  y: number;
  ang: number;
  alive: boolean;
  out: boolean;
  trailing: boolean;
  ghost: number;
  gx: number;
  gy: number;
  norev: boolean;
  shield: number;
  label: string;
  you: boolean;
};
export type Pop = { x: number; y: number; t: number; s: string; c: string };
const FONT = '"Baloo 2", system-ui, sans-serif';

const VS = `#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const COMMON = `
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*vn(p);p=p*2.03+17.1;a*=.5;}return v;}
float sdb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float lw(float d,float w,float px){return 1.-smoothstep(w,w+px*1.2,d);}`;
const BLUR = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D s;uniform float tx;
void main(){vec4 a=vec4(0);float w=0.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){float k=exp(-float(i*i+j*j)/2.6);a+=k*texture(s,uv+vec2(i,j)*tx*.45);w+=k;}o=a/w;}`;
const BAKE = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform float ww,hw;${COMMON}
vec3 wood(vec2 p){float pl=floor(p.y/170.);float y=p.y-pl*170.;float hx=h1(vec2(pl,3.));
 float g=fbm(vec2(p.x*.0035+hx*40.,y*.045+pl*7.));float r=sin(g*26.+y*.05)*.5+.5;
 vec3 c=mix(vec3(.30,.17,.09),vec3(.50,.30,.16),.35+.4*r+.25*(hx-.5));c*=.92+.12*vn(vec2(p.x*.02,y*.6));
 float jx=mod(p.x+hx*900.,1100.);c*=1.-.55*smoothstep(3.,0.,min(y,170.-y))-.5*smoothstep(3.,0.,min(jx,1100.-jx));return c;}
void main(){vec2 p=-700.+uv*(ww+1400.);float dm=sdb(p-ww*.5,vec2(hw+46.),34.);vec3 c;
 if(dm>0.){c=wood(p);c*=1.-.55*exp(-dm/26.)*smoothstep(-10.,40.,dm);}
 else{c=vec3(.17,.41,.34)*(.88+.2*fbm(p*.004)+.03*(vn(p*.15)-.5));c=mix(c,c*1.35+.04,smoothstep(-7.,-1.,dm)*.6);}
 vec2 lc=p-vec2(ww*.42,ww*.38);c*=.74+.38*exp(-dot(lc,lc)/(2300.*2300.));o=vec4(c,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;
uniform sampler2D A1,A2,B1,B2,BG,V;uniform vec2 cam,res;uniform float sc,tm,ww,gm,hw;uniform vec3 col[8];uniform vec3 mc;${COMMON}
const float TK=.9;
float smp(sampler2D S1,sampler2D S2,vec2 u,int t){return t<4?texture(S1,u)[t]:texture(S2,u)[t-4];}
void pick(vec4 x,vec4 y,out float m,out int t){m=x.r;t=0;if(x.g>m){m=x.g;t=1;}if(x.b>m){m=x.b;t=2;}if(x.a>m){m=x.a;t=3;}if(y.r>m){m=y.r;t=4;}if(y.g>m){m=y.g;t=5;}if(y.b>m){m=y.b;t=6;}if(y.a>m){m=y.a;t=7;}}
float fld(vec2 u,int t){float a=smp(A1,A2,u,t),b=smp(B1,B2,u,t)*TK;return a+b-a*b;}
vec3 shade(vec3 c,vec2 U,vec2 p,float m,int t,float wob,float thr,float lt){float e=1./(3.*170.);
 float hx=fld(U+vec2(e,0),t)-fld(U-vec2(e,0),t),hy=fld(U+vec2(0,e),t)-fld(U-vec2(0,e),t);
 vec3 n=normalize(vec3(-hx*5.,hy*5.,1.));vec3 L=normalize(vec3(-.45,.6,.66)),L2=normalize(vec3(.7,-.3,.6));
 float th=smoothstep(thr,thr+.38,m+wob);float dif=max(dot(n,L),0.);vec3 base=col[t];
 if(t==1)base*=.88+.24*fbm(p*.012+tm*.05);
 if(t==2)base=mix(base,base*vec3(1.05,1.,.85),fbm(p*.02));
 if(t==7)base=mix(base,.5+.5*cos(6.2831*(vec3(0.,.33,.67)+n.x*.9+n.y*.6+fbm(p*.006)*.8)),.32);
 base=mix(base,vec3(1),lt*.16);
 vec3 s=base*(.5+.62*dif)+base*.12*max(dot(n,L2),0.);
 float tr=t==6?.5:.0;s=mix(c*base*1.25,s,(.55+.45*th)*(1.-tr*(1.-th)));
 float sp=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),70.)*.95+pow(max(dot(n,normalize(L2+vec3(0,0,1))),0.),30.)*.18;
 s+=sp+pow(1.-n.z,2.)*.35;
 if(t==0||t==3){vec2 g=floor(p*.45);float r=h1(g);if(r>.93){float tw=.5+.5*sin(tm*4.+r*90.);vec2 f=fract(p*.45)-.5;float st=max(0.,1.-length(f)*4.)*tw;s+=st*(t==3?mix(vec3(1,.85,.4),vec3(.6,.9,1),h1(g+3.)):vec3(1.,.95,1.))*.9;}}
 if(t==2||t==6){vec2 g=floor(p*.08);vec2 f=fract(p*.08)-.5;float r=h1(g);if(r>.84){float d=length(f-vec2(h1(g+1.)-.5,h1(g+2.)-.5)*.5);s+=smoothstep(.09,.05,d)*smoothstep(.0,.06,d)*.3;}}
 return mix(c,s,smoothstep(thr-.012,thr+.012,m+wob));}
void main(){vec2 fc=gl_FragCoord.xy;vec2 p=cam+(fc-res*.5)*vec2(1,-1)/sc;float px=1./sc;
 vec3 c=texture(BG,(p+700.)/(ww+1400.)).rgb;float dm=sdb(p-ww*.5,vec2(hw+46.),34.);vec2 q=p-(ww*.5-hw);
 if(dm<0.){c*=1.+.07*(vn(p*1.3)-.5);
  vec2 m20=abs(mod(p+10.,20.)-10.),m100=abs(mod(p+50.,100.)-50.),m500=abs(mod(p+250.,500.)-250.);
  float l=max(lw(min(m20.x,m20.y),.3,px)*.07,max(lw(min(m100.x,m100.y),.6,px)*.15,lw(min(m500.x,m500.y),1.1,px)*.26));
  float d1=abs(dot(q,vec2(.7071,-.7071))),d2=abs(dot(q-vec2(0.,hw*2.),vec2(.7071,.7071))),d3=abs(dot(q-vec2(hw,0.),vec2(.866,-.5)));
  l=max(l,max(lw(d1,.5,px),max(lw(d2,.5,px),lw(d3,.5,px)))*.09);
  if(q.y<-14.&&q.y>-40.){float m=abs(mod(q.x+10.,20.)-10.),m1=abs(mod(q.x+50.,100.)-50.);l=max(l,max(lw(m,.5,px)*step(-24.,q.y),lw(m1,.8,px))*.55);}
  if(q.x<-14.&&q.x>-40.){float m=abs(mod(q.y+10.,20.)-10.),m1=abs(mod(q.y+50.,100.)-50.);l=max(l,max(lw(m,.5,px)*step(-24.,q.x),lw(m1,.8,px))*.55);}
  vec2 lq=p-vec2(ww*.42,ww*.38);c=mix(c,vec3(.62,.86,.76)*(.74+.38*exp(-dot(lq,lq)/(2300.*2300.))),l);
  vec2 sv=(fc-res*.5)/res.y-vec2(-.35,.3);c+=vec3(.05,.07,.06)*exp(-dot(sv,sv)*3.5);}
 vec2 U=p/ww;
 if(U.x>-.01&&U.y>-.01&&U.x<1.01&&U.y<1.01){vec2 so=vec2(9.,13.)/ww;vec4 s1=texture(A1,U-so),s2=texture(A2,U-so);float s=max(max(max(s1.r,s1.g),max(s1.b,s1.a)),max(max(s2.r,s2.g),max(s2.b,s2.a)));c*=1.-.42*smoothstep(.22,.62,s);
  if(gm>.5){float pe=.7/170.;float pv=(texture(V,U).r*2.+texture(V,U+vec2(pe,0)).r+texture(V,U-vec2(pe,0)).r+texture(V,U+vec2(0,pe)).r+texture(V,U-vec2(0,pe)).r)/6.;
   if(pv>.05){float e2=smoothstep(.25,.65,pv);float st=smoothstep(.4,.6,abs(fract((p.x+p.y)*.03-tm*.6)-.5)*2.);c=mix(c,mix(c*1.1,mc,.32+.16*st),e2);}}
  float wob=.012*sin(tm*2.3+p.x*.012+p.y*.009)+.008*sin(tm*3.1-p.y*.015);float thr=.46,m;int t;
  pick(texture(A1,U),texture(A2,U),m,t);float mb;int tb;pick(texture(B1,U),texture(B2,U),mb,tb);float tk=mb*TK;
  vec2 to=vec2(9.,13.)/ww;vec4 t1=texture(B1,U-to),t2=texture(B2,U-to);float ts=max(max(max(t1.r,t1.g),max(t1.b,t1.a)),max(max(t2.r,t2.g),max(t2.b,t2.a)))*TK;
  bool own=tk>thr-.06&&tb==t;
  if(own){float a=m;m=fld(U,t);c*=1.-.42*smoothstep(.22,.62,ts)*(1.-smoothstep(.3,.7,a));}
  else if(m<thr-.06)c*=1.-.42*smoothstep(.22,.62,ts);
  if(m+wob>thr-.06)c=shade(c,U,p,m,t,wob,thr,own?smoothstep(.15,.6,tk-smp(A1,A2,U,t)):0.);
  if(tk>thr-.06&&!own){c*=1.-.3*smoothstep(.22,.62,ts);c=shade(c,U,p,fld(U,tb),tb,wob,thr,smoothstep(.15,.6,tk-smp(A1,A2,U,tb)));}}
 float vg=length((fc-res*.5)/res);c*=1.-.28*vg*vg;o=vec4(pow(c,vec3(.97)),1);}`;
const TVS = `#version 300 es
in vec2 p;in vec4 sg;in vec4 mk;out vec2 wp;out vec4 s;out vec4 m;uniform float ww;
void main(){wp=p;s=sg;m=mk;gl_Position=vec4(p/ww*2.-1.,0,1);}`;
const TFS = `#version 300 es
precision highp float;in vec2 wp;in vec4 s;in vec4 m;out vec4 o;uniform float R;
void main(){vec2 pa=wp-s.xy,ba=s.zw-s.xy;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.);float d=length(pa-ba*h);o=m*pow(clamp(1.-d*d/(R*R),0.,1.),.8);}`;

type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
const M = N * 3;
const BGW = 2048;
const R_TRAIL = 11;
const MASKS = [
  [1, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 1],
];
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const cellOf = (x: number, y: number) => clamp(Math.floor(y / CS), 0, N - 1) * N + clamp(Math.floor(x / CS), 0, N - 1);

export class Renderer {
  private gl: WebGL2RenderingContext;
  private fx: CanvasRenderingContext2D;
  private pB: Prog;
  private pF: Prog;
  private pT: Prog;
  private vaoQ: WebGLVertexArrayObject;
  private vaoT: WebGLVertexArrayObject;
  private tbuf: WebGLBuffer;
  private d1 = new Uint8Array(N * N * 4);
  private d2 = new Uint8Array(N * N * 4);
  private tA1: WebGLTexture;
  private tA2: WebGLTexture;
  private bA: WebGLTexture[];
  private fA: WebGLFramebuffer[];
  private tBG: WebGLTexture;
  private dV = new Uint8Array(N * N * 4);
  private tV: WebGLTexture;
  private TA = new Float32Array(6 * 10 * 2048);
  private TB = new Float32Array(6 * 10 * 2048);
  private hadTrails = true;
  private dr: [number, number, number, number] | null = null;
  private animR: [number, number, number, number] | null = null;
  private animUntil = 0;
  private body: HTMLCanvasElement[];
  private shad: HTMLCanvasElement;
  private cols: number[];
  /** When each cell's goo started flowing in (seconds), for the claim animation. */
  readonly fillT = new Float32Array(N * N).fill(-9);
  /** Each blob's trail as points (the smooth line), and where it walked on its own land just before (to start the line there). */
  readonly paths: [number, number][][] = [];
  private hist: [number, number][][] = [];
  private squash: number[] = [];
  readonly pops: Pop[] = [];
  cam: [number, number] = [WW / 2, WW / 2];
  scale = 2;
  private shake = 0;
  private pvOn = false;
  private pvKey = "";
  private pvAt = 0;
  private vis = new Uint8Array(N * N);
  private Q = new Int32Array(N * N);
  private dpr = 1;
  private gdpr = 1;
  lowQ = false;
  private w = 1;
  private h = 1;
  lost = false;

  constructor(
    private glc: HTMLCanvasElement,
    private fxc: HTMLCanvasElement,
    private owner: Int8Array,
  ) {
    const gl = glc.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    const fx = fxc.getContext("2d");
    if (!gl || !fx) throw new Error("no webgl2");
    this.gl = gl;
    this.fx = fx;
    this.pB = this.prog(BLUR);
    this.pF = this.prog(FS);
    this.pT = this.prog(TFS, TVS, ["p", "sg", "mk"]);
    const pK = this.prog(BAKE);
    this.vaoQ = gl.createVertexArray()!;
    gl.bindVertexArray(this.vaoQ);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.vaoT = gl.createVertexArray()!;
    this.tbuf = gl.createBuffer()!;
    gl.bindVertexArray(this.vaoT);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.tbuf);
    for (const [l, n, o] of [
      [0, 2, 0],
      [1, 4, 8],
      [2, 4, 24],
    ]) {
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, gl.FLOAT, false, 40, o);
    }
    gl.bindVertexArray(this.vaoQ);
    this.tA1 = this.tex(N, N, this.d1);
    this.tA2 = this.tex(N, N, this.d2);
    this.bA = [0, 1, 2, 3].map(() => this.tex(M, M, null));
    this.fA = this.bA.map((t) => this.fbo(t));
    this.tV = this.tex(N, N, this.dV);
    // the desk and the mat, baked once (again if the mat's size changes: a party room without bots plays on a smaller one)
    this.tBG = this.tex(BGW, BGW, null, true);
    this.pK = pK;
    this.bake();
    this.cols = TEAMS.flatMap((t) => t.col);
    const SPR = 4;
    this.body = TEAMS.map((t) => {
      const c = document.createElement("canvas");
      c.width = c.height = 40 * SPR;
      const x = c.getContext("2d")!;
      x.scale(SPR, SPR);
      x.translate(20, 20);
      const g = x.createRadialGradient(-8, -9, 2, 0, 0, 20);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.2, t.sk[0]);
      g.addColorStop(1, t.sk[1]);
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, 18, 0, 7);
      x.fill();
      return c;
    });
    const c = document.createElement("canvas");
    c.width = c.height = 64 * SPR;
    const x = c.getContext("2d")!;
    x.scale(SPR, SPR);
    x.shadowColor = "rgba(0,30,20,.5)";
    x.shadowBlur = 9 * SPR;
    x.shadowOffsetX = 200 * SPR;
    x.fillStyle = "#000";
    x.beginPath();
    x.arc(32 - 200, 32, 18, 0, 7);
    x.fill();
    this.shad = c;
    glc.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.lost = true;
    });
    this.markAll();
  }

  private sh(t: number, src: string) {
    const gl = this.gl;
    const o = gl.createShader(t)!;
    gl.shaderSource(o, src);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) ?? "shader");
    return o;
  }
  private prog(f: string, v = VS, attrs = ["p"]): Prog {
    const gl = this.gl;
    const p = gl.createProgram()!;
    gl.attachShader(p, this.sh(gl.VERTEX_SHADER, v));
    gl.attachShader(p, this.sh(gl.FRAGMENT_SHADER, f));
    attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    const u: Prog["u"] = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(p, i)!;
      u[a.name.replace("[0]", "")] = gl.getUniformLocation(p, a.name);
    }
    return { p, u };
  }
  private tex(w: number, h: number, data: Uint8Array | null, mip = false) {
    const gl = this.gl;
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  private fbo(t: WebGLTexture) {
    const gl = this.gl;
    const f = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return f;
  }

  private mark(i0: number, j0: number, i1: number, j1: number) {
    i0 = clamp(i0 | 0, 0, N - 1);
    j0 = clamp(j0 | 0, 0, N - 1);
    i1 = clamp(i1 | 0, 0, N - 1);
    j1 = clamp(j1 | 0, 0, N - 1);
    this.dr = this.dr ? [Math.min(this.dr[0], i0), Math.min(this.dr[1], j0), Math.max(this.dr[2], i1), Math.max(this.dr[3], j1)] : [i0, j0, i1, j1];
  }
  markAll() {
    this.dr = [0, 0, N - 1, N - 1];
  }
  /** Draw another mat from now on (solo room ↔ online room): no lines, pop-ups or flowing goo carried over. */
  bind(owner: Int8Array) {
    this.owner = owner;
    this.fillT.fill(-9);
    this.paths.length = 0;
    this.hist.length = 0;
    this.pops.length = 0;
    this.animR = null;
    this.pvKey = "";
    this.markAll();
  }
  /** These cells just changed owner (already written into `owner`). They flow in from (ax, ay), nearest first. */
  changed(cells: ArrayLike<number>, ax: number, ay: number, now: number) {
    if (!cells.length) return;
    let i0 = N;
    let j0 = N;
    let i1 = -1;
    let j1 = -1;
    const cx = ax / CS;
    const cy = ay / CS;
    let far = 0;
    for (let n = 0; n < cells.length; n++) {
      const k = cells[n];
      const i = k % N;
      const j = (k / N) | 0;
      if (i < i0) i0 = i;
      if (i > i1) i1 = i;
      if (j < j0) j0 = j;
      if (j > j1) j1 = j;
      const d = Math.hypot(i - cx, j - cy);
      if (d > far) far = d;
      this.fillT[k] = now + Math.min(0.5, d * 0.012);
    }
    this.mark(i0 - 1, j0 - 1, i1 + 1, j1 + 1);
    const r: [number, number, number, number] = [i0 - 1, j0 - 1, i1 + 1, j1 + 1];
    this.animR = this.animR && now < this.animUntil ? [Math.min(this.animR[0], r[0]), Math.min(this.animR[1], r[1]), Math.max(this.animR[2], r[2]), Math.max(this.animR[3], r[3])] : r;
    this.animUntil = Math.max(this.animUntil, now + Math.min(0.5, far * 0.012) + 0.2);
  }

  private upload(T: number) {
    const r = this.dr;
    this.dr = null;
    if (!r) return;
    const gl = this.gl;
    const [x0, y0, x1, y1] = r;
    const w = x1 - x0 + 1;
    const h = y1 - y0 + 1;
    const { d1, d2, owner, fillT } = this;
    for (let j = y0; j <= y1; j++)
      for (let i = x0; i <= x1; i++) {
        const k = j * N + i;
        const b = k * 4;
        d1[b] = d1[b + 1] = d1[b + 2] = d1[b + 3] = d2[b] = d2[b + 1] = d2[b + 2] = d2[b + 3] = 0;
        const o = owner[k];
        if (o < 0) continue;
        const f = fillT[k];
        const v = T >= f + 0.14 ? 255 : T <= f ? 0 : ((T - f) / 0.14) * 255;
        if (o < 4) d1[b + o] = v;
        else d2[b + o - 4] = v;
      }
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, N);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tA1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, y0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, d1);
    gl.bindTexture(gl.TEXTURE_2D, this.tA2);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, y0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, d2);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    gl.useProgram(this.pB.p);
    gl.bindVertexArray(this.vaoQ);
    gl.viewport(0, 0, M, M);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(x0 * 3 - 8, y0 * 3 - 8, w * 3 + 16, h * 3 + 16);
    gl.uniform1f(this.pB.u.tx, 1 / N);
    gl.uniform1i(this.pB.u.s, 0);
    for (const [f, t] of [
      [this.fA[0], this.tA1],
      [this.fA[1], this.tA2],
    ] as const) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /** Follow each blob: its line starts where it left its land and is one smooth path to the blob. */
  track(b: VBlob[], dt: number) {
    for (const p of b) {
      const path = (this.paths[p.id] ??= []);
      const hist = (this.hist[p.id] ??= []);
      this.squash[p.id] = Math.max(0, (this.squash[p.id] ?? 0) - dt * 2.2);
      if (!p.alive || p.out) {
        path.length = 0;
        hist.length = 0;
        continue;
      }
      if (!p.trailing) {
        hist.push([p.x, p.y]);
        if (hist.length > 20) hist.shift();
        path.length = 0;
        continue;
      }
      if (!path.length) {
        for (const q of hist.length ? hist : [[p.x, p.y] as [number, number]]) path.push(q);
        hist.length = 0;
      }
      const l = path[path.length - 1];
      if ((l[0] - p.x) ** 2 + (l[1] - p.y) ** 2 > 25) path.push([p.x, p.y]);
    }
  }
  /** A trail that was already there when we arrived (online): its cells, in order. */
  seedPath(id: number, cells: number[]) {
    this.paths[id] = cells.map((k) => [((k % N) + 0.5) * CS, (Math.floor(k / N) + 0.5) * CS]);
    this.hist[id] = [];
  }
  squish(id: number) {
    this.squash[id] = 1;
  }
  pop(x: number, y: number, s: string, c: string) {
    this.pops.push({ x, y, t: 0, s, c });
  }
  bump(k: number) {
    this.shake = Math.max(this.shake, k);
  }

  private trails(b: VBlob[], meId: number) {
    const gl = this.gl;
    let need0 = 0;
    let need1 = 0;
    for (const p of b) {
      const path = this.paths[p.id];
      if (p.alive && path?.length) {
        if (p.team >= 4) need1 += (path.length + 2) * 60;
        else need0 += (path.length + 2) * 60;
      }
    }
    if (need0 > this.TA.length) this.TA = new Float32Array(need0 * 2);
    if (need1 > this.TB.length) this.TB = new Float32Array(need1 * 2);
    let oA = 0;
    let oB = 0;
    const R = R_TRAIL;
    const put = (T: Float32Array, off: number, ax: number, ay: number, bx: number, by: number, mk: number[]) => {
      let dx = bx - ax;
      let dy = by - ay;
      let l = Math.hypot(dx, dy);
      if (l < 0.01) {
        dx = 1;
        dy = 0;
        l = 1;
      }
      dx /= l;
      dy /= l;
      const nx = -dy * R;
      const ny = dx * R;
      const ex = dx * R;
      const ey = dy * R;
      const cx = [ax - ex + nx, ax - ex - nx, bx + ex + nx, bx + ex - nx];
      const cy = [ay - ey + ny, ay - ey - ny, by + ey + ny, by + ey - ny];
      for (const q of [0, 1, 2, 2, 1, 3]) {
        T[off] = cx[q];
        T[off + 1] = cy[q];
        T[off + 2] = ax;
        T[off + 3] = ay;
        T[off + 4] = bx;
        T[off + 5] = by;
        T[off + 6] = mk[0];
        T[off + 7] = mk[1];
        T[off + 8] = mk[2];
        T[off + 9] = mk[3];
        off += 10;
      }
      return off;
    };
    for (const p of b) {
      const pts = this.paths[p.id];
      if (!p.alive || !pts?.length) continue;
      const mk = MASKS[p.team % 4];
      const B = p.team >= 4;
      const T = B ? this.TB : this.TA;
      let o = B ? oB : oA;
      let px = pts[0][0];
      let py = pts[0][1];
      // your own line keeps every point; other lines skip every other one (half the quads, the same look)
      const skip = p.id !== meId;
      for (let i = 1; i <= pts.length; i++) {
        if (skip && i < pts.length - 1 && i % 2) continue;
        const q = i < pts.length ? pts[i] : [p.x, p.y];
        o = put(T, o, px, py, q[0], q[1], mk);
        px = q[0];
        py = q[1];
      }
      if (pts.length === 1) o = put(T, o, px, py, p.x, p.y, mk);
      if (B) oB = o;
      else oA = o;
    }
    const nA = oA / 10;
    const nB = oB / 10;
    if (!nA && !nB && !this.hadTrails) return;
    this.hadTrails = !!(nA || nB);
    gl.viewport(0, 0, M, M);
    gl.clearColor(0, 0, 0, 0);
    gl.useProgram(this.pT.p);
    gl.uniform1f(this.pT.u.ww, WW);
    gl.uniform1f(this.pT.u.R, R);
    gl.bindVertexArray(this.vaoT);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.tbuf);
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fA[2]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (nA) {
      gl.bufferData(gl.ARRAY_BUFFER, this.TA.subarray(0, oA), gl.STREAM_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, nA);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fA[3]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (nB) {
      gl.bufferData(gl.ARRAY_BUFFER, this.TB.subarray(0, oB), gl.STREAM_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, nB);
    }
    gl.disable(gl.BLEND);
    gl.blendEquation(gl.FUNC_ADD);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindVertexArray(this.vaoQ);
  }

  /** The striped preview of what you'd claim by going home now: everything your line and the way home would close off. */
  private preview(me: VBlob | undefined) {
    const gl = this.gl;
    const path = me ? this.paths[me.id] : undefined;
    if (!me || !me.alive || !me.trailing || !path?.length) {
      if (this.pvOn) {
        this.dV.fill(0);
        this.pvOn = false;
        this.pvKey = "";
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.tV);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, this.dV);
      }
      return;
    }
    const key = `${path.length}:${cellOf(me.x, me.y)}`;
    if (key === this.pvKey) return;
    this.pvKey = key;
    const { vis, Q, owner, dV } = this;
    const t = me.team;
    vis.fill(0);
    // walls: the line (its cells, as drawn) and the straight way home from the blob to where the line began
    const line = (ax: number, ay: number, bx: number, by: number) => {
      const n = Math.ceil(Math.hypot(bx - ax, by - ay) / (CS * 0.3)) + 1;
      for (let i = 0; i <= n; i++) vis[cellOf(ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n)] = 2;
    };
    for (let i = 1; i < path.length; i++) line(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1]);
    line(path[path.length - 1][0], path[path.length - 1][1], me.x, me.y);
    line(me.x, me.y, path[0][0], path[0][1]);
    let h = 0;
    let e = 0;
    const push = (k: number) => {
      if (!vis[k] && owner[k] !== t) {
        vis[k] = 1;
        Q[e++] = k;
      }
    };
    for (let i = 0; i < N; i++) {
      push(i);
      push((N - 1) * N + i);
      push(i * N);
      push(i * N + N - 1);
    }
    while (h < e) {
      const k = Q[h++];
      const x = k % N;
      if (x > 0) push(k - 1);
      if (x < N - 1) push(k + 1);
      if (k >= N) push(k - N);
      if (k < N * (N - 1)) push(k + N);
    }
    dV.fill(0);
    for (let k = 0; k < N * N; k++) if (vis[k] === 0 && owner[k] !== t) dV[k * 4] = 255;
    this.pvOn = true;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tV);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, dV);
  }

  /** Canvas sizes from the stage (CSS px). Attract mode draws the mat at 0.7× (it sits under a card). */
  resize(w: number, h: number, play: boolean) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.gdpr = !play ? 0.7 : this.lowQ ? 1 : Math.min(this.dpr, 1.5);
    const gw = Math.round(this.w * this.gdpr);
    const gh = Math.round(this.h * this.gdpr);
    if (this.glc.width !== gw || this.glc.height !== gh) {
      this.glc.width = gw;
      this.glc.height = gh;
    }
    const fw = Math.round(this.w * this.dpr);
    const fh = Math.round(this.h * this.dpr);
    if (this.fxc.width !== fw || this.fxc.height !== fh) {
      this.fxc.width = fw;
      this.fxc.height = fh;
    }
    this.scale = Math.max(Math.max(this.w, this.h) / (CS * 50), Math.min(this.w, this.h) / (CS * 28));
  }

  /** One frame. `follow` = the blob the camera follows; `me` = your blob (preview, crown), or -1. */
  draw(b: VBlob[], o: { T: number; dt: number; follow: VBlob | undefined; me: VBlob | undefined; play: boolean; touch: { ox: number; oy: number; x: number; y: number } | null; noRevive: string; revive: (s: number) => string; say?: (id: number) => string | undefined }) {
    if (this.lost) return;
    const { gl, fx, T } = { gl: this.gl, fx: this.fx, T: o.T };
    if (T < this.animUntil && this.animR) this.mark(...this.animR);
    this.upload(T);
    this.trails(b, o.me?.id ?? -1);
    this.pvAt -= o.dt;
    if (this.pvAt <= 0) {
      this.preview(o.play ? o.me : undefined);
      this.pvAt = 0.1;
    }
    const f = o.follow;
    if (f) {
      const tx = f.alive ? f.x : f.gx;
      const ty = f.alive ? f.y : f.gy;
      // the same follow at any frame rate (0.12 / 0.04 a frame at 60 Hz): a per-frame step trailed further on slow frames
      const k = 1 - Math.pow(o.play ? 0.88 : 0.96, Math.min(0.25, o.dt) * 60);
      this.cam[0] += (tx - this.cam[0]) * k;
      this.cam[1] += (ty - this.cam[1]) * k;
    }
    let sx = 0;
    let sy = 0;
    if (this.shake > 0) {
      sx = (Math.random() - 0.5) * this.shake * 16;
      sy = (Math.random() - 0.5) * this.shake * 16;
      this.shake = Math.max(0, this.shake - o.dt * 1.6);
    }
    const cam = this.cam;
    gl.viewport(0, 0, this.glc.width, this.glc.height);
    gl.useProgram(this.pF.p);
    gl.bindVertexArray(this.vaoQ);
    const u = this.pF.u;
    const texs: [WebGLTexture, string][] = [
      [this.bA[0], "A1"],
      [this.bA[1], "A2"],
      [this.bA[2], "B1"],
      [this.bA[3], "B2"],
      [this.tBG, "BG"],
      [this.tV, "V"],
    ];
    texs.forEach(([t, n], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.uniform1i(u[n], i);
    });
    gl.uniform2f(u.cam, cam[0] + sx, cam[1] + sy);
    gl.uniform2f(u.res, this.glc.width, this.glc.height);
    gl.uniform1f(u.sc, this.scale * this.gdpr);
    gl.uniform1f(u.tm, T);
    gl.uniform1f(u.ww, WW);
    gl.uniform1f(u.hw, this.hw);
    gl.uniform1f(u.gm, o.play ? 1 : 0);
    gl.uniform3fv(u.col, this.cols);
    gl.uniform3fv(u.mc, TEAMS[o.me?.team ?? 0].col);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    fx.setTransform(1, 0, 0, 1, 0, 0);
    fx.clearRect(0, 0, this.fxc.width, this.fxc.height);
    const S = this.scale * this.dpr;
    fx.setTransform(S, 0, 0, S, this.fxc.width / 2 - (cam[0] + sx) * S, this.fxc.height / 2 - (cam[1] + sy) * S);
    const vw = this.w / this.scale / 2 + 60;
    const vh = this.h / this.scale / 2 + 60;
    const on = (x: number, y: number) => Math.abs(x - cam[0]) < vw && Math.abs(y - cam[1]) < vh;
    for (const p of b)
      if (!p.alive && !p.out && p.ghost > 0 && on(p.gx, p.gy)) {
        fx.save();
        fx.globalAlpha = 0.4;
        this.blob(p.gx, p.gy, 0, p, T, 0);
        fx.globalAlpha = 0.9;
        fx.strokeStyle = p.norev ? "rgba(255,255,255,.45)" : "#fff";
        fx.lineWidth = 2.4;
        fx.setLineDash([2, 6]);
        fx.lineCap = "round";
        fx.beginPath();
        fx.arc(p.gx, p.gy, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, p.ghost / (p.norev ? 1.6 : 5)));
        fx.stroke();
        fx.restore();
        this.pill(p.gx, p.gy + 36, p.norev ? o.noRevive : o.revive(Math.ceil(p.ghost)), "rgba(16,40,34,.78)", "#fff");
      }
    for (const p of b)
      if (p.alive && on(p.x, p.y)) {
        if (p.shield > 0) {
          fx.save();
          fx.globalAlpha = Math.min(1, p.shield) * (0.55 + 0.25 * Math.sin(T * 12));
          fx.strokeStyle = "#fff";
          fx.lineWidth = 3;
          fx.beginPath();
          fx.arc(p.x, p.y, 27 + Math.sin(T * 6) * 1.5, 0, 7);
          fx.stroke();
          fx.globalAlpha *= 0.25;
          fx.fillStyle = "#e8fbff";
          fx.fill();
          fx.restore();
        }
        this.blob(p.x, p.y, p.ang, p, T, this.squash[p.id] ?? 0);
      }
    for (const p of b) if (p.alive && on(p.x, p.y)) this.pill(p.x, p.y + 33, p.label, p.you ? "#fff" : "rgba(255,255,255,.9)", p.you ? "#c21f6e" : TEAMS[p.team].css);
    // what each one just said (chat and quick lines): a paper slip over the blob
    if (o.say)
      for (const p of b) {
        const t = p.alive && on(p.x, p.y) ? o.say(p.id) : undefined;
        if (t) drawSay(this.fx, p.x, p.y - 26, t, { bg: "#fffaf2", ink: "#22302a", line: "#1e4d3a", font: `700 13px ${FONT}`, radius: 8 });
      }
    for (const q of this.pops) {
      q.t += o.dt;
      fx.save();
      fx.globalAlpha = 1 - Math.max(0, q.t - 1) / 0.4;
      fx.font = `800 22px ${FONT}`;
      fx.textAlign = "center";
      fx.lineWidth = 5;
      fx.strokeStyle = "#fff";
      fx.strokeText(q.s, q.x, q.y - q.t * 26);
      fx.fillStyle = q.c;
      fx.fillText(q.s, q.x, q.y - q.t * 26);
      fx.restore();
    }
    while (this.pops.length && this.pops[0].t > 1.4) this.pops.shift();
    const tc = o.touch;
    if (tc && o.play) {
      fx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      fx.strokeStyle = "rgba(255,255,255,.55)";
      fx.lineWidth = 3;
      fx.beginPath();
      fx.arc(tc.ox, tc.oy, 40, 0, 7);
      fx.stroke();
      fx.fillStyle = "rgba(255,255,255,.6)";
      fx.beginPath();
      fx.arc(tc.x, tc.y, 16, 0, 7);
      fx.fill();
    }
  }

  private pill(x: number, y: number, s: string, bg: string, fg: string) {
    const fx = this.fx;
    fx.font = `800 13px ${FONT}`;
    const w = fx.measureText(s).width + 18;
    fx.fillStyle = bg;
    fx.beginPath();
    fx.roundRect(x - w / 2, y - 10, w, 21, 10.5);
    fx.fill();
    fx.fillStyle = fg;
    fx.textAlign = "center";
    fx.textBaseline = "middle";
    fx.fillText(s, x, y + 1);
  }

  private blob(x: number, y: number, a: number, p: VBlob, t: number, sq: number) {
    const fx = this.fx;
    fx.save();
    fx.translate(x, y);
    const wob = Math.sin(t * 9 + p.id) * 0.04;
    const sx = 1.12 + wob + sq * 0.25;
    const sy = 0.9 - wob - sq * 0.18;
    fx.drawImage(this.shad, -28, -25, 64, 64);
    fx.save();
    fx.rotate(a);
    fx.scale(sx, sy);
    fx.drawImage(this.body[p.team], -20, -20, 40, 40);
    fx.restore();
    fx.fillStyle = "rgba(255,255,255,.78)";
    fx.beginPath();
    fx.ellipse(-7, -9.5, 6, 3.2, -0.6, 0, 7);
    fx.fill();
    fx.fillStyle = "rgba(255,255,255,.5)";
    fx.beginPath();
    fx.arc(8, -12, 1.6, 0, 7);
    fx.fill();
    const ex = Math.cos(a) * 4.5;
    const ey = Math.sin(a) * 4.5;
    for (const s of [-1, 1]) {
      const qx = ex - Math.sin(a) * s * 6;
      const qy = ey + Math.cos(a) * s * 6;
      fx.fillStyle = "#fff";
      fx.beginPath();
      fx.ellipse(qx, qy, 4, 4.8, 0, 0, 7);
      fx.fill();
      fx.fillStyle = "#1d1d2b";
      fx.beginPath();
      fx.arc(qx + Math.cos(a) * 1.4, qy + Math.sin(a) * 1.4, 2.4, 0, 7);
      fx.fill();
      fx.fillStyle = "#fff";
      fx.beginPath();
      fx.arc(qx + Math.cos(a) * 1.4 - 0.8, qy + Math.sin(a) * 1.4 - 1, 0.8, 0, 7);
      fx.fill();
    }
    if (p.you) {
      fx.fillStyle = "#ffd34d";
      fx.strokeStyle = "#c98a00";
      fx.lineWidth = 1;
      fx.beginPath();
      const cy = -19;
      fx.moveTo(-7, cy + 3);
      fx.lineTo(-7, cy - 4);
      fx.lineTo(-3.5, cy - 1);
      fx.lineTo(0, cy - 6);
      fx.lineTo(3.5, cy - 1);
      fx.lineTo(7, cy - 4);
      fx.lineTo(7, cy + 3);
      fx.closePath();
      fx.fill();
      fx.stroke();
    }
    fx.restore();
  }

  /** The minimap: every squad's land, the lines, and you. */
  mini(c: CanvasRenderingContext2D, size: number, b: VBlob[], me: VBlob | undefined) {
    const img = (this.mimg ??= c.createImageData(N, N));
    const d = img.data;
    const owner = this.owner;
    for (let k = 0; k < N * N; k++) {
      const ow = owner[k];
      const q = k * 4;
      if (ow >= 0) {
        const col = TEAMS[ow].col;
        d[q] = col[0] * 255;
        d[q + 1] = col[1] * 255;
        d[q + 2] = col[2] * 255;
      } else {
        d[q] = 38;
        d[q + 1] = 92;
        d[q + 2] = 78;
      }
      d[q + 3] = 255;
    }
    const m = (this.mcan ??= document.createElement("canvas"));
    m.width = m.height = N;
    m.getContext("2d")!.putImageData(img, 0, 0);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.imageSmoothingEnabled = false;
    const lo = this.lo, span = this.hi - this.lo;
    c.drawImage(m, lo, lo, span, span, 0, 0, size, size);
    const k = size / (span * CS);
    const o0 = lo * CS;
    c.translate(-o0 * k, -o0 * k);
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const p of b) {
      const pts = this.paths[p.id];
      if (!p.alive || !pts?.length) continue;
      c.strokeStyle = TEAMS[p.team].css;
      c.lineWidth = Math.max(1.5, size / N);
      c.beginPath();
      c.moveTo(pts[0][0] * k, pts[0][1] * k);
      for (const q of pts) c.lineTo(q[0] * k, q[1] * k);
      c.lineTo(p.x * k, p.y * k);
      c.stroke();
    }
    if (me) {
      const x = (me.alive ? me.x : me.gx) * k;
      const y = (me.alive ? me.y : me.gy) * k;
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(x, y, Math.max(3, size / 32), 0, 7);
      c.fill();
      c.strokeStyle = "#c21f6e";
      c.lineWidth = 2;
      c.stroke();
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
  }
  private mimg: ImageData | null = null;
  private mcan: HTMLCanvasElement | null = null;

  private pK: Prog;
  /** Half the width of the mat in play (world units). */
  private hw = WW / 2;
  private bake() {
    const gl = this.gl;
    const fBG = this.fbo(this.tBG);
    gl.useProgram(this.pK.p);
    gl.viewport(0, 0, BGW, BGW);
    gl.uniform1f(this.pK.u.ww, WW);
    gl.uniform1f(this.pK.u.hw, this.hw);
    gl.bindVertexArray(this.vaoQ);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fBG);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, this.tBG);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(fBG);
  }
  /** The part of the mat in play, in cells (lo..hi on both axes): the desk shows past it. */
  setBounds(lo: number, hi: number) {
    const hw = ((hi - lo) * CS) / 2;
    if (Math.abs(hw - this.hw) < 0.5) return;
    this.hw = hw;
    this.lo = lo;
    this.hi = hi;
    this.bake();
  }
  private lo = 0;
  private hi = N;

  dispose() {
    const gl = this.gl;
    for (const t of [this.tA1, this.tA2, this.tV, this.tBG, ...this.bA]) gl.deleteTexture(t);
    for (const f of this.fA) gl.deleteFramebuffer(f);
  }
}
