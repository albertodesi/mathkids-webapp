/* MathKids Visual System: renderer modulare con template riutilizzabili. */
(() => {
 "use strict";
 const $=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const nums=q=>(q.prompt.match(/\d+/g)||[]).map(Number);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function infer(q){
  if(q.visual?.kind)return q.visual;
  const s=((q.topic||"")+" "+q.prompt).toLowerCase(),a=q.area,n=nums(q);
  if(/orolog|tempo|durat|intervallo/.test(s))return{kind:"clock",hour:n[0]||9,minute:0};
  if(/pittogram/.test(s))return{kind:"pictogram",values:n.slice(0,4)};
  if(/graf|frequenz|tabella|sondagg|preferenz/.test(s)||a==="dati")return{kind:"bars",values:n.slice(0,4).map((value,i)=>({label:["A","B","C","D"][i],value}))};
  if(/denaro|euro|monet|prezzo|costa/.test(s))return{kind:"money",values:n.slice(0,5)};
  if(/righello|lunghezz|metri|centimetri/.test(s))return{kind:"ruler"};
  if(/simmet/.test(s))return{kind:"symmetry"};
  if(/lati|vertici|poligon|triang|quadrato|rettang|figura/.test(s)||a==="geometria")return{kind:"polygon",sides:clamp(n[0]||4,3,7)};
  if(/schier|grupp|moltiplic|division|tabellin|fattor/.test(s)||a==="tabelline")return{kind:"array",rows:clamp(n[0]||3,2,8),cols:clamp(n[1]||4,2,8)};
  if(/sequenz|regolar|pattern/.test(s)||a==="logica")return{kind:"sequence",values:n.slice(0,5)};
  if(/macchina|ingresso|uscita|regola|corrispondenz/.test(s)||a==="relazioni")return{kind:"machine",values:n.slice(0,3)};
  if(/ordine|ordina|crescente|decrescente|confront/.test(s))return{kind:"numberline",values:n.slice(0,5)};
  if(/somma|addizion|sottrazion|resta|totale|aument|dimin/.test(s)||a==="calcolo"||a==="problemi")return{kind:"parts",values:n.slice(0,4)};
  if(/percorso|caselle|destra|sinistra|alto|basso/.test(s))return{kind:"grid"};
  if(a==="misure")return{kind:"ruler"};
  return{kind:"numberline",values:n.slice(0,4)};
 }
 function render(q,root){
  root.replaceChildren();const v=infer(q),ns="http://www.w3.org/2000/svg";
  const panel=$("div","hands-on"),head=$("b","hands-on-title","Osserva e prova"),hint=$("p","hands-on-hint"),board=$("div","mk-visual-board"),controls=$("div","hands-on-controls");
  board.style.cssText="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;width:100%;min-height:80px";
  const say=t=>hint.textContent=t,btn=(t,fn)=>{const b=$("button","mini-control",t);b.type="button";b.addEventListener("click",fn);controls.append(b);};
  const vals=(v.values?.length?v.values:nums(q)).slice(0,6);
  const chip=x=>{const e=$("span","visual-chip",String(x));e.style.cssText="display:inline-grid;place-items:center;min-width:42px;min-height:42px;padding:8px 12px;border-radius:12px;background:#fff0c8;border:2px solid #e8d18c;font-weight:850;font-size:19px";return e;};
  const done=()=>{panel.append(head,board,hint,controls);root.append(panel);};
  if(v.kind==="array"){
   const r=clamp(v.rows||vals[0]||3,2,8),c=clamp(v.cols||vals[1]||4,2,8),g=$("div","visual-grid");g.style.gridTemplateColumns="repeat("+c+",26px)";
   for(let i=0;i<r*c;i++){const x=$("button","visual-cell counter-cell");x.type="button";x.setAttribute("aria-label","Elemento "+(i+1));x.addEventListener("click",()=>{x.classList.toggle("marked");say("Hai selezionato "+g.querySelectorAll(".marked").length+" elementi.");});g.append(x);}
   board.append(g,$("span","small",r+" righe × "+c+" elementi"));say("Conta i gruppi per righe o per colonne.");btn("Colora tutti",()=>g.querySelectorAll(".visual-cell").forEach(x=>x.classList.add("marked")));btn("Azzera",()=>g.querySelectorAll(".visual-cell").forEach(x=>x.classList.remove("marked")));done();return;
  }
  if(v.kind==="numberline"||v.kind==="ruler"){
   const lo=v.kind==="ruler"?0:Math.floor(Math.min(...(vals.length?vals:[0]),0)/10)*10,hi=v.kind==="ruler"?10:Math.max(lo+10,Math.ceil(Math.max(...(vals.length?vals:[10]),10)/10)*10),step=hi-lo<=20?1:Math.ceil((hi-lo)/10);
   const line=$("div","visual-ruler interactive-ruler");line.style.cssText="position:relative;width:100%;max-width:440px;height:58px;background:repeating-linear-gradient(90deg,transparent 0 9.5%,#69736b 9.7% 10%);border-bottom:3px solid #69736b";
   for(let i=0;i<=10;i++){const t=$("b","",String(lo+(hi-lo)*i/10));t.style.cssText="position:absolute;bottom:-24px;left:"+i*10+"%;font-size:11px;transform:translateX(-50%)";line.append(t);}
   const marker=$("i","ruler-marker");line.append(marker);let pos=vals[0]||lo;const move=d=>{pos=clamp(pos+d,lo,hi);marker.style.left=((pos-lo)/(hi-lo)*100)+"%";say("Il segnaposto è sul "+pos+".");};move(0);board.append(line);say(v.kind==="ruler"?"Confronta le lunghezze sul righello.":"Muovi il segnaposto sulla linea dei numeri.");btn("← Indietro",()=>move(-step));btn("Avanti →",()=>move(step));done();return;
  }
  if(v.kind==="parts"){const a=vals[0]||8,b=vals[1]||5;board.append(chip(a),$("b","","+"),chip(b),$("b","","="),chip(vals[2]||a+b));say("Le due parti formano il totale.");done();return;}
  if(v.kind==="bars"){const data=v.values?.length?v.values:[{label:"A",value:3},{label:"B",value:5},{label:"C",value:2}],max=Math.max(1,...data.map(x=>x.value)),g=$("div","visual-bars");data.slice(0,4).forEach(x=>{const b=$("button","visual-bar interactive-bar");b.style.height=Math.max(8,x.value/max*85)+"px";b.append($("span","",String(x.value)),$("small","",x.label));b.addEventListener("click",()=>{g.querySelectorAll(".chosen").forEach(z=>z.classList.remove("chosen"));b.classList.add("chosen");say("Hai scelto "+x.label+": "+x.value+".");});g.append(b);});board.append(g);say("Tocca una colonna e confronta le altezze.");done();return;}
  if(v.kind==="pictogram"){(vals.length?vals:[2,4,3]).slice(0,4).forEach((x,i)=>{const row=$("div","visual-row");row.append($("b","",["A","B","C","D"][i]));for(let j=0;j<clamp(x,1,8);j++)row.append(chip("●"));board.append(row);});say("Ogni simbolo rappresenta una quantità.");done();return;}
  if(v.kind==="money"){(vals.length?vals:[2,1,1]).forEach(x=>{const coin=chip(x+" €");coin.style.cssText+=";border-radius:50%;width:58px;height:58px;background:#ffe39a;border-color:#d5a83f;font-size:14px";board.append(coin);});say("Raggruppa le monete e somma i loro valori.");done();return;}
  if(v.kind==="clock"){
   let h=clamp(v.hour||9,0,23)%12,m=clamp(v.minute||0,0,59);const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 200 180");svg.setAttribute("width","190");svg.setAttribute("height","170");svg.setAttribute("role","img");svg.setAttribute("aria-label","Orologio");
   const el=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,x])=>n.setAttribute(k,String(x)));return n;};svg.append(el("circle",{cx:100,cy:85,r:68,fill:"#fff",stroke:"#477aa8","stroke-width":4}));
   for(let i=1;i<=12;i++){const a=i*Math.PI/6-Math.PI/2,t=el("text",{x:100+53*Math.cos(a),y:89+53*Math.sin(a),"text-anchor":"middle","font-size":12,fill:"#263c54"});t.textContent=String(i);svg.append(t);}
   const sh=el("line",{x1:100,y1:85,x2:100,y2:45,stroke:"#263c54","stroke-width":6,"stroke-linecap":"round"}),sm=el("line",{x1:100,y1:85,x2:100,y2:30,stroke:"#ff7548","stroke-width":3,"stroke-linecap":"round"});svg.append(sh,sm,el("circle",{cx:100,cy:85,r:5,fill:"#263c54"}));
   const draw=()=>{const ah=(h/12+m/720)*2*Math.PI-Math.PI/2,am=m/60*2*Math.PI-Math.PI/2;sh.setAttribute("x2",100+34*Math.cos(ah));sh.setAttribute("y2",85+34*Math.sin(ah));sm.setAttribute("x2",100+53*Math.cos(am));sm.setAttribute("y2",85+53*Math.sin(am));say("L'orologio segna "+String(h||12).padStart(2,"0")+":"+String(m).padStart(2,"0")+".");};draw();board.append(svg);btn("+ 1 ora",()=>{h=(h+1)%12;draw();});btn("+ 5 minuti",()=>{m=(m+5)%60;draw();});btn("− 5 minuti",()=>{m=(m+55)%60;draw();});say("La lancetta corta indica le ore, quella lunga i minuti.");done();return;
  }
  if(v.kind==="polygon"||v.kind==="symmetry"){const sides=clamp(v.sides||vals[0]||4,3,8),svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 220 170");svg.setAttribute("width","220");svg.setAttribute("height","170");const pts=[];for(let i=0;i<sides;i++){const a=-Math.PI/2+i*2*Math.PI/sides;pts.push((110+65*Math.cos(a))+","+(82+65*Math.sin(a)));}const poly=document.createElementNS(ns,"polygon");poly.setAttribute("points",pts.join(" "));poly.setAttribute("fill","#dcecff");poly.setAttribute("stroke","#477aa8");poly.setAttribute("stroke-width","4");svg.append(poly);if(v.kind==="symmetry"){const axis=document.createElementNS(ns,"line");axis.setAttribute("x1","110");axis.setAttribute("x2","110");axis.setAttribute("y1","5");axis.setAttribute("y2","160");axis.setAttribute("stroke","#ff7548");axis.setAttribute("stroke-width","3");axis.setAttribute("stroke-dasharray","5 5");svg.append(axis);}board.append(svg);say(v.kind==="symmetry"?"La linea arancione è un possibile asse di simmetria.":"Conta i lati e i vertici.");done();return;}
  if(v.kind==="machine"){board.append(chip(vals[0]||3),$("b","","→"),chip("REGOLA"),$("b","","→"),chip(vals[2]||((vals[0]||3)+(vals[1]||2))));say("Segui il percorso dall'ingresso all'uscita.");done();return;}
  if(v.kind==="sequence"){(vals.length?vals:[2,4,6,8]).slice(0,5).forEach(x=>board.append(chip(x)));board.append(chip("?"));say("Osserva che cosa cambia da un numero al successivo.");done();return;}
  if(v.kind==="grid"){const g=$("div","visual-grid");g.style.gridTemplateColumns="repeat(6,26px)";for(let i=0;i<36;i++){const c=$("button","visual-cell counter-cell");c.type="button";if(i===30)c.classList.add("marked");g.append(c);}board.append(g);say("Segui le caselle per immaginare un percorso.");done();return;}
  (vals.length?vals:[1,2,3]).slice(0,5).forEach(x=>board.append(chip(x)));say("Usa i numeri e le informazioni della consegna per costruire una strategia.");done();
 }
 window.MathKidsVisuals={render,infer};
})();