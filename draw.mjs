// Rebuild with node draw.mjs. The SVGs run without scripts, fonts or external requests.
import { writeFileSync } from "node:fs";


const tau = 2*Math.PI;
const {sin,cos} = Math;
const fmt = n => +n.toFixed(2);
const ink = "#0d1014", orange = "#ff6537", ivory = "#f5f2e9";
const text = (x,y,label,size,color=ivory,attrs="") =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${attrs}>${label}</text>`;
const mono = (x,y,label,size=18,color="#a3aeb6",attrs="") =>
  text(x,y,label,size,color,`font-family="Consolas,'Liberation Mono',monospace" letter-spacing="1.5" ${attrs}`);
const path = (d,stroke,width=1,attrs="") => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none" ${attrs}/>`;
const dot = (x,y,r,fill,attrs="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
const svg=(w,h,title,description,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title desc" font-family="Arial,Helvetica,sans-serif">
<title id="title">${title}</title><desc id="desc">${description}</desc>
${body.replace(/^ +$/gm, '')}
</svg>\n`;

// A tube along a (2,3) torus knot. Project circular sections onto the view
// plane as ellipses. Sort by depth so front loops cover the return path.
function point(t) {
  const r = 154+66*cos(3*t), a=2*t+.43;
  const x = r*cos(a), y = r*sin(a), z=98*sin(3*t);
  return [x, y*.93-z*.3676, y*.3676+z*.93];
}
function sculpture() {
  const count=330, rings=[];
  for(let i=0;i<count;i++){
    const t=tau*i/count;
    const [x,y,z]=point(t);
    const delta=point(t+.0001).map((v,k)=>v-point(t-.0001)[k]);
    const angle=Math.atan2(delta[1],delta[0])*180/Math.PI;
    const radius=53+z*.055;
    const rx=Math.max(1,Math.abs(delta[2])/Math.hypot(...delta)*radius);
    const opacity=.47+(z+144)/550;
    rings.push({z,code:`<ellipse class="wire" cx="0" cy="0" rx="${fmt(rx)}" ry="${fmt(radius)}" transform="translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(angle)})" stroke-opacity="${fmt(opacity)}" style="animation-delay:${fmt(-9+9*i/count)}s"/>`});
  }
  return rings.sort((a,b)=>a.z-b.z).map(r=>r.code).join("\n");
}
function cover(compact=false){
  const ticks=Array.from({length:96},(_,i)=>path(`M0 -269v${i%8?5:12}`,i%8?"#465058":"#abb5b9",1,`transform="rotate(${i*3.75})"`)).join("");
  const height = compact ? 790 : 612;
  return svg(1280,height,"Gedeon Matabaro","A pulse of light follows a three-dimensional knot. Software engineer, systems architect and product designer in Kinshasa.",`
  <defs>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">${dot(1,1,1,"#758896")}</pattern>
    <radialGradient id="glow"><stop stop-color="#552519"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/></radialGradient>
    <linearGradient id="fade"><stop stop-color="${ink}"/><stop offset=".45" stop-color="${ink}" stop-opacity=".94"/><stop offset="1" stop-color="${ink}" stop-opacity=".15"/></linearGradient>
  </defs>
  <style>
    .wire {fill:#160f10;stroke:${orange};stroke-width:1.7}
    @media all {
      .wire{animation:signal 9s linear infinite}
      @keyframes signal{0%,17%,100%{stroke:${orange}}4%{stroke:#fff7d6}9%{stroke:#ffaf66}45%,75%{stroke:#ff4313}}
      #axis{animation:turn 96s linear infinite}
      @keyframes turn{to{transform:rotate(360deg)}}
    }
  </style>
  <rect width="1280" height="${height}" rx="21" fill="${ink}"/>
  <rect width="1280" height="${height}" fill="url(#dots)" opacity=".42"/>
  <rect width="1280" height="${height}" rx="21" fill="url(#fade)"/>
  ${dot(955,302,345,"url(#glow)")}
  <g transform="translate(955 306)">
    ${path("M-310 0H310M0 -296V296","#34404b",1,'stroke-dasharray="3 7"')}
    <circle r="252" fill="none" stroke="#46505a" stroke-dasharray="2 5"/>
    <g id="axis">${ticks}${path("M-9 -269h18l-9 10Z",orange,2)}</g>
    <g transform="rotate(-18)">${sculpture()}</g>
  </g>
  <g transform="translate(63 58)" fill="${orange}">
    <path d="M0 0h48L36 12H12v24h24v-7H22l9-10h17v29H0Z"/>
    <path d="M56 48V0l22 20L100 0v48H87V27l-9 9-9-9v21Z"/>
  </g>
  ${mono(186,89,"KINSHASA  /  DR CONGO",compact?30:19,"#c2c7ca")}
  <g transform="translate(0 ${compact ? 65 : 0})" font-weight="700" letter-spacing="-8">
    ${text(55,254,"Gedeon",126)}
    ${text(55,369,`Matabaro<tspan fill="${orange}">.</tspan>`,126)}
  </g>
  ${compact ? `
  ${path("M64 566H620","#3e4548",2)}
  ${text(62,653,"Software engineer &amp; systems architect",57,ivory,'letter-spacing="-1.3"')}
  ${text(62,730,"DevOps &amp; product design",57,"#aeb7bd")}` : `
  ${path("M64 425H620","#3e4548",1.5)}
  ${text(63,488,"Software engineer &amp; systems architect",32,ivory,'letter-spacing="-.9"')}
  ${text(63,535,"DevOps &amp; product design",32,"#aeb7bd",'letter-spacing="-.9"')}
  `}`);
}
save("portrait",cover());
save("portrait-small",cover(true));


function exchange(compact=false){
  const signal="#ff6b39", ok="#9ce5c9", dim="#a8b7c4";
  const arrow=(x,y,dir,color)=>path(`M${x-10*dir} ${y-7}l${dir*10} 7 -${dir*10} 7`,color,3);
  const message=(y,a,b,label,color,index)=>{
    const direction=Math.sign(b-a);
    return `<g>
      ${path(`M${a} ${y}H${b}`,color,1.6,'stroke-dasharray="5 6"')}
      ${arrow(b,y,direction,color)}
      ${mono((a+b)/2,y-16,label,compact?40:22,color,'text-anchor="middle"')}
      <g class="m${index}" opacity="0">${dot(a,y,14,color,'opacity=".22"')}${dot(a,y,6,color)}</g>
    </g>`;
  };
  const motion = [
    [1, 3, 15, 646], [2,20,32,-399], [3,48,60,646], [4,69,81,-646]
  ].map(([i,a,b,dx])=>`.m${i}{animation:send${i} 10s linear infinite}
    @keyframes send${i}{0%,${a}%{transform:translateX(0);opacity:0}${a+1}%{opacity:1}${b}%{transform:translateX(${dx}px);opacity:1}${b+1}%,100%{transform:translateX(${dx}px);opacity:0}}`).join("\n");
  const height=compact?680:485;
  return svg(1200,height,"One action. Two requests. One record.","The device submits request 42. The server commits once but its reply is lost. A retry with the same key returns the original receipt.",`
    <style>
      @media all{
        ${motion}
        .lost{animation:lost 10s ease infinite}
        @keyframes lost{0%,31%,48%,100%{opacity:.55}34%,44%{opacity:1}}
        .confirmed{animation:confirm 10s ease infinite}
        @keyframes confirm{0%,80%,100%{fill:${ivory}}83%,96%{fill:${ok}}}
      }
    </style>
    <rect width="1200" height="${height}" rx="18" fill="${ink}"/>
    ${compact ? `
    ${mono(48,66,"DEVICE",39,ivory)}
    ${mono(1152,66,"SERVER",39,ivory,'text-anchor="end"')}
    ${path("M48 100H1152M260 119V640M940 119V640","#35404b",3)}
    ${message(198,277,923,"SEND   #42",ivory,1)}
    ${message(328,923,524,"RECEIPT",signal,2)}
    <g class="lost">${path("M460 310l36 36m0-36-36 36",signal,7)}${mono(433,340,"LOST",37,signal,'text-anchor="end"')}</g>
    ${message(458,277,923,"RETRY   #42",ivory,3)}
    ${message(588,923,277,"RECEIPT   #42",ok,4)}
    ${text(46,208,"Local",43)}
    ${text(46,338,"Waiting",43,dim)}
    ${text(46,468,"Online",43)}
    ${text(46,598,"Synced",43,ok)}
    ${text(968,208,"Write",43)}
    ${text(968,468,"Find #42",43)}
    ${text(968,598,"Replay",43,ok)}
    ` : `
    ${mono(40,54,"DEVICE",23,ivory)}
    ${mono(1160,54,"SERVER",23,ivory,'text-anchor="end"')}
    ${mono(600,54,"ONE TAP   /   TWO REQUESTS   /   ONE RECORD",17,dim,'text-anchor="middle"')}
    ${path("M40 81H1160M260 99V450M940 99V450","#35404b",1.5)}
    ${[151,241,331,421].map(y=>dot(260,y,5,ivory)+dot(940,y,5,ivory)).join("")}
    ${message(151,277,923,"SUBMIT   #42",ivory,1)}
    ${message(241,923,524,"RECEIPT",signal,2)}
    <g class="lost">${path("M476 228l26 26m0-26-26 26",signal,5)}${mono(458,248,"LOST",22,signal,'text-anchor="end"')}</g>
    ${message(331,277,923,"RETRY   #42",ivory,3)}
    ${message(421,923,277,"SAME RECEIPT",ok,4)}
    ${text(40,159,"Saved locally",27)}
    ${text(40,249,"Waiting",27,dim)}
    ${text(40,339,"Reconnected",27)}
    ${text(40,429,"Confirmed",28,ok,'font-weight="bold" class="confirmed"')}
    ${text(970,159,"Write once",27)}
    ${text(970,339,"Find #42",27)}
    ${text(970,429,"No new write",27,ok)}
  `}`);
}
save("exchange",exchange());
save("exchange-small",exchange(true));

// Let the host document choose motion via <picture>. An external SVG's own
// media query may not match the page-level motion preference in Chromium.
function save(name, svg) {
  writeFileSync("assets/"+name+".svg",svg);
  const still=svg.replace(/@media all[\s\S]*?<\/style>/,"</style>").replace(/ style="animation-delay:[^"]+"/g,"");
  writeFileSync("assets/"+name+"-still.svg",still);
}
