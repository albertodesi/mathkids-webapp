/* MathKids Visual System: renderer modulare con template riutilizzabili. */
(() => {
 "use strict";
 const $=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const nums=q=>(q.prompt.match(/\d+/g)||[]).map(Number);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const visualCss=document.createElement("style");visualCss.textContent="\n.mk-v-board{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;width:100%;min-height:80px}\n.mk-v-card{display:inline-flex;align-items:center;justify-content:center;min-width:42px;min-height:42px;padding:8px 12px;border:2px solid #e8d18c;border-radius:12px;background:#fff0c8;font-size:18px;font-weight:850}\n.mk-v-rod{display:flex;flex-direction:column-reverse;align-items:center;gap:3px;padding:7px;border:2px solid #9ab5d0;border-radius:12px;min-width:38px}\n.mk-v-bead{width:17px;height:17px;border-radius:50%;background:#ff875e;border:1px solid #c85c3c}\n.mk-v-group{padding:9px;border:2px dashed #9ab8d0;border-radius:13px;min-width:48px;min-height:46px;display:flex;align-items:center;justify-content:center;gap:3px;flex-wrap:wrap}\n.mk-v-grid{display:grid;grid-template-columns:repeat(6,25px);gap:3px}\n.mk-v-square{width:25px;height:25px;background:#dcecff;border:1px solid #8bb8e8;border-radius:4px}\n.mk-v-line{display:flex;gap:7px;align-items:center;flex-wrap:wrap;justify-content:center}\n.mk-v-line span{padding:7px 10px;border-radius:9px;background:#f0f5f2;border:1px solid #cbd9d0;font-weight:800}\n.mk-v-circles{display:flex;align-items:center;justify-content:center;min-width:250px;height:125px}\n.mk-v-circle{width:130px;height:105px;border:3px solid #8bb8e8;border-radius:50%;background:#dcecffaa;display:grid;place-items:center;font-weight:800}\n.mk-v-circle+.mk-v-circle{margin-left:-24px;border-color:#f0a27d;background:#ffe0d0aa}\n.mk-v-table{border-collapse:separate;border-spacing:4px;font-size:13px}\n.mk-v-table td,.mk-v-table th{padding:8px 11px;background:#edf3f0;border-radius:7px}\n.mk-v-table th{background:#dcecff}\n.mk-v-coin{width:45px;height:45px;border-radius:50%;display:grid;place-items:center;background:#ffe39a;border:3px solid #d5a83f;font-size:12px;font-weight:900}\n.mk-v-day{padding:7px 8px;background:#eef4f1;border-radius:8px;font-size:12px}\n.mk-v-tally{font-family:monospace;font-size:20px;letter-spacing:1px;background:#fff5df;padding:10px;border-radius:10px}\n.mk-v-bag{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;max-width:200px;padding:13px;border:3px solid #9db8d1;border-radius:28px 28px 15px 15px;background:#f5f9fc}\n.mk-v-ball{width:20px;height:20px;border-radius:50%;background:#ff8c70;border:1px solid #c75c46}\n.mk-v-ball.blue{background:#8bb8e8;border-color:#477aa8}\n";document.head.append(visualCss);
 function infer(q){
  if(q.visual?.kind)return q.visual;
  // Per i modelli catalogati, niente inferenze generiche: senza dati espliciti il visual resta nascosto.
  if(q.modelId)return null;
  const s=((q.topic||"")+" "+q.prompt).toLowerCase(),a=q.area,n=nums(q);
  if(/precedente|successivo|prima di|dopo /.test(s))return{kind:"numberline",values:n.slice(0,1),focus:"neighbor",direction:/precedente|prima di/.test(s)?"previous":"next"};
  if(/orolog|tempo|durat|intervallo/.test(s))return{kind:"clock",hour:n[0]||9,minute:0};
  if(/pittogram/.test(s))return{kind:"pictogram",values:n.slice(0,4)};
  if(/graf|frequenz|tabella|sondagg|preferenz/.test(s))return{kind:"bars",values:n.slice(0,4).map((value,i)=>({label:["A","B","C","D"][i],value}))};
  if(/denaro|euro|monet|prezzo|costa/.test(s))return{kind:"money",values:n.slice(0,5)};
  if(/righello|lunghezz|metri|centimetri/.test(s))return{kind:"ruler"};
  if(/simmet/.test(s))return{kind:"symmetry"};
  if(/lati|vertici|poligon|triang|quadrato|rettang|figura/.test(s))return{kind:"polygon",sides:clamp(n[0]||4,3,7)};
  if(/schier|grupp|moltiplic|division|tabellin|fattor/.test(s))return{kind:"array",rows:clamp(n[0]||3,2,8),cols:clamp(n[1]||4,2,8)};
  if(/sequenz|regolar|pattern/.test(s))return{kind:"sequence",values:n.slice(0,5)};
  if(/macchina|ingresso|uscita|regola|corrispondenz/.test(s))return{kind:"machine",values:n.slice(0,3)};
  if(/ordine|ordina|crescente|decrescente|confront/.test(s))return{kind:"numberline",values:n.slice(0,5)};
  if(/somma|addizion|sottrazion|resta|totale|aument|dimin/.test(s))return{kind:"parts",values:n.slice(0,4)};
  if(/percorso|caselle|destra|sinistra|alto|basso/.test(s))return{kind:"grid"};
  return null;
 }
 function render(q,root){
  root.replaceChildren();const v=infer(q);if(!v)return;const n=nums(q),ns="http://www.w3.org/2000/svg";
  const panel=$("div","hands-on"),head=$("b","hands-on-title","Osserva e prova"),hint=$("p","hands-on-hint"),board=$("div","mk-visual-board"),controls=$("div","hands-on-controls");
  board.style.cssText="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;width:100%;min-height:80px";
  const say=t=>hint.textContent=t,btn=(t,fn)=>{const b=$("button","mini-control",t);b.type="button";b.addEventListener("click",fn);controls.append(b);};
  const vals=(v.values?.length?v.values:nums(q)).slice(0,6);
  const chip=x=>{const e=$("span","visual-chip",String(x));e.style.cssText="display:inline-grid;place-items:center;min-width:42px;min-height:42px;padding:8px 12px;border-radius:12px;background:#fff0c8;border:2px solid #e8d18c;font-weight:850;font-size:19px";return e;};
  const done=()=>{panel.append(head,board,hint,controls);root.append(panel);};
  if(v.kind==="array"){
   const r=clamp(v.rows||vals[0]||3,2,10),c=clamp(v.cols||vals[1]||4,2,10),g=$("div","visual-grid");g.style.gridTemplateColumns="repeat("+c+",26px)";
   for(let i=0;i<r*c;i++){const x=$("button","visual-cell counter-cell");x.type="button";x.setAttribute("aria-label","Elemento "+(i+1));x.addEventListener("click",()=>{x.classList.toggle("marked");say("Hai selezionato "+g.querySelectorAll(".marked").length+" elementi.");});g.append(x);}
   board.append(g,$("span","small",r+" righe × "+c+" elementi"));say("Conta i gruppi per righe o per colonne.");btn("Colora tutti",()=>g.querySelectorAll(".visual-cell").forEach(x=>x.classList.add("marked")));btn("Azzera",()=>g.querySelectorAll(".visual-cell").forEach(x=>x.classList.remove("marked")));done();return;
  }
  if(v.kind==="numberline"||v.kind==="ruler"){
   const numericValues=(v.values?.length?v.values:nums(q)).filter(Number.isFinite);
   const start=Number.isFinite(Number(v.start))?Number(v.start):(numericValues.length?numericValues[0]:0);
   let lo,hi,step;
   if(v.kind==="ruler"){
    lo=0;hi=Math.max(10,Math.ceil(Math.max(0,...numericValues)/10)*10);step=hi/10;
   }else if(v.focus==="neighbor"){
    step=1;lo=start-5;hi=start+5;
   }else{
    const minValue=numericValues.length?Math.min(...numericValues):0;
    const maxValue=numericValues.length?Math.max(...numericValues):minValue+10;
    step=Math.max(1,Math.ceil((maxValue-minValue)/10));
    lo=Math.floor(minValue/step)*step;hi=lo+step*10;
   }
   const line=$("div","visual-ruler interactive-ruler");
   line.style.cssText="position:relative;display:block;box-sizing:border-box;flex:0 0 min(100%, 440px);width:min(100%, 440px);max-width:440px;min-width:0;height:58px;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#69736b calc(10% - 1px) 10%);border-bottom:3px solid #69736b";
   line.dataset.scaleMin=String(lo);line.dataset.scaleMax=String(hi);line.dataset.scaleStep=String(step);
   for(let i=0;i<=10;i++){const t=$("b","",String(Math.round(lo+step*i)));t.style.cssText="position:absolute;bottom:-24px;left:"+i*10+"%;font-size:11px;transform:translateX(-50%)";line.append(t);}
   const marker=$("i","ruler-marker");marker.setAttribute("role","img");marker.setAttribute("aria-label","Segnaposto sul "+start);line.append(marker);
   let pos=clamp(start,lo,hi);
   const move=direction=>{pos=clamp(pos+direction*step,lo,hi);marker.style.left=((pos-lo)/(hi-lo)*100)+"%";marker.setAttribute("aria-label","Segnaposto sul "+pos);say("Il segnaposto è sul "+pos+".");};
   move(0);board.append(line);
   if(v.kind==="ruler")say("Confronta le lunghezze sul righello.");
   else if(v.focus==="neighbor")say(v.direction==="previous"?"Per trovare il precedente, fai un passo verso sinistra.":"Per trovare il successivo, fai un passo verso destra.");
   else say("Ogni spostamento vale "+step+". Usa le frecce per muoverti dello stesso passo in entrambe le direzioni.");
   btn("← Indietro",()=>move(-1));btn("Avanti →",()=>move(1));done();return;
  }
  if(v.kind==="operation-chain"){const [start,add,sub]=nums(q);board.append(chip(start),$("b","","+"),chip(add),$("b","","−"),chip(sub),$("b","","→"),chip(Number(q.answer)));say("Esegui le operazioni nell'ordine indicato.");done();return;}
  if(v.kind==="measure-compare"){(v.options||[]).forEach(option=>{const c=chip(option);if(String(option)===String(v.answer))c.style.background="#dff2df";board.append(c);});say("Confronta le misure e scegli quella più lunga.");done();return;}
  if(v.kind==="products-compare"){const a=vals[0]||2,b=vals[1]||3,c=vals[2]||3,d=vals[3]||2;board.append(chip(a+" × "+b),chip("= "+a*b),$("b","","·"),chip(c+" × "+d),chip("= "+c*d));say("Confronta i prodotti, non solo i singoli fattori.");done();return;}
  if(v.kind==="parts"){const a=vals[0]||8,b=vals[1]||5;const subtract=/\b(restano|resta|rimangono|rimane|tolgono|tolto|tolta|tolti|tolte|prendono|prende|usati|usate|regalati|regalate|persi|perse|mancano)\b/i.test(q.prompt);const result=subtract?a-b:a+b;board.append(chip(a),$("b","",subtract?"−":"+"),chip(b),$("b","","="),chip(result));say(subtract?"Togli una parte dal totale per trovare quanto resta.":"Le due parti formano il totale.");done();return;}
  if(v.kind==="bars"){const data=v.values?.length?v.values:[{label:"A",value:3},{label:"B",value:5},{label:"C",value:2}],max=Math.max(1,...data.map(x=>x.value)),g=$("div","visual-bars");data.slice(0,4).forEach(x=>{const b=$("button","visual-bar interactive-bar");b.style.height=Math.max(8,x.value/max*85)+"px";b.append($("span","",String(x.value)),$("small","",x.label));b.addEventListener("click",()=>{g.querySelectorAll(".chosen").forEach(z=>z.classList.remove("chosen"));b.classList.add("chosen");say("Hai scelto "+x.label+": "+x.value+".");});g.append(b);});board.append(g);say("Tocca una colonna e confronta le altezze.");done();return;}
  if(v.kind==="pictogram-scale"){const count=clamp(v.count||3,1,8),value=v.value||2,row=$("div","visual-row");row.append($("b","","★ = "+value));for(let j=0;j<count;j++)row.append(chip("★"));board.append(row);say("Ogni stella vale "+value+". Conta le stelle e usa il loro valore.");done();return;}
  if(v.kind==="pictogram"){(vals.length?vals:[2,4,3]).slice(0,4).forEach((x,i)=>{const row=$("div","visual-row");row.append($("b","",["A","B","C","D"][i]));for(let j=0;j<clamp(x,1,8);j++)row.append(chip("●"));board.append(row);});say("Ogni simbolo rappresenta una quantità.");done();return;}
  if(v.kind==="money"){(vals.length?vals:[2,1,1]).forEach(x=>{const coin=chip(x+" €");coin.style.cssText+=";border-radius:50%;width:58px;height:58px;background:#ffe39a;border-color:#d5a83f;font-size:14px";board.append(coin);});say("Raggruppa le monete e somma i loro valori.");done();return;}
  if(v.kind==="time-interval"){
   const fmt=(h,m)=>String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
   board.append($("span","mk-v-card","INIZIO · "+fmt(v.startHour,v.startMinute)),$("span","mk-v-card","→"),$("span","mk-v-card","FINE · "+fmt(v.endHour,v.endMinute)));
   say("Confronta l'orario di inizio con quello di fine per trovare quanto tempo è passato.");done();return;
  }
  if(v.kind==="clock"){
   let h=clamp(v.hour||9,0,23)%12,m=clamp(v.minute||0,0,59);const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 200 180");svg.setAttribute("width","190");svg.setAttribute("height","170");svg.setAttribute("role","img");svg.setAttribute("aria-label","Orologio");
   const el=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,x])=>n.setAttribute(k,String(x)));return n;};svg.append(el("circle",{cx:100,cy:85,r:68,fill:"#fff",stroke:"#477aa8","stroke-width":4}));
   for(let i=1;i<=12;i++){const a=i*Math.PI/6-Math.PI/2,t=el("text",{x:100+53*Math.cos(a),y:89+53*Math.sin(a),"text-anchor":"middle","font-size":12,fill:"#263c54"});t.textContent=String(i);svg.append(t);}
   const sh=el("line",{x1:100,y1:85,x2:100,y2:45,stroke:"#263c54","stroke-width":6,"stroke-linecap":"round"}),sm=el("line",{x1:100,y1:85,x2:100,y2:30,stroke:"#ff7548","stroke-width":3,"stroke-linecap":"round"});svg.append(sh,sm,el("circle",{cx:100,cy:85,r:5,fill:"#263c54"}));
   const draw=()=>{const ah=(h/12+m/720)*2*Math.PI-Math.PI/2,am=m/60*2*Math.PI-Math.PI/2;sh.setAttribute("x2",100+34*Math.cos(ah));sh.setAttribute("y2",85+34*Math.sin(ah));sm.setAttribute("x2",100+53*Math.cos(am));sm.setAttribute("y2",85+53*Math.sin(am));say("L'orologio segna "+String(h||12).padStart(2,"0")+":"+String(m).padStart(2,"0")+".");};draw();board.append(svg);btn("+ 1 ora",()=>{h=(h+1)%12;draw();});btn("+ 5 minuti",()=>{m=(m+5)%60;draw();});btn("− 5 minuti",()=>{m=(m+55)%60;draw();});say("La lancetta corta indica le ore, quella lunga i minuti.");done();return;
  }
  if(v.kind==="polygon"||v.kind==="symmetry"){const sides=clamp(v.sides||vals[0]||4,3,8),svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 220 170");svg.setAttribute("width","220");svg.setAttribute("height","170");const pts=[];for(let i=0;i<sides;i++){const a=-Math.PI/2+i*2*Math.PI/sides;pts.push((110+65*Math.cos(a))+","+(82+65*Math.sin(a)));}const poly=document.createElementNS(ns,"polygon");poly.setAttribute("points",pts.join(" "));poly.setAttribute("fill","#dcecff");poly.setAttribute("stroke","#477aa8");poly.setAttribute("stroke-width","4");svg.append(poly);if(v.kind==="symmetry"){const axis=document.createElementNS(ns,"line");axis.setAttribute("x1","110");axis.setAttribute("x2","110");axis.setAttribute("y1","5");axis.setAttribute("y2","160");axis.setAttribute("stroke","#ff7548");axis.setAttribute("stroke-width","3");axis.setAttribute("stroke-dasharray","5 5");svg.append(axis);}board.append(svg);say(v.kind==="symmetry"?"La linea arancione è un possibile asse di simmetria.":"Conta i lati e i vertici.");done();return;}
  if(v.kind==="machine"){const input=v.input??vals[0]??3,operation=v.operation??"REGOLA",output=v.output??(vals[2]||((vals[0]||3)+(vals[1]||2)));board.append(chip(input),$("b","","→"),chip(operation),$("b","","→"),chip(output));say("Segui il percorso dall'ingresso all'uscita.");done();return;}
  if(v.kind==="sequence"){(vals.length?vals:[2,4,6,8]).slice(0,5).forEach(x=>board.append(chip(x)));board.append(chip("?"));say("Osserva che cosa cambia da un numero al successivo.");done();return;}
  if(v.kind==="grid"){const g=$("div","visual-grid");g.style.gridTemplateColumns="repeat(6,26px)";for(let i=0;i<36;i++){const c=$("button","visual-cell counter-cell");c.type="button";if(i===30)c.classList.add("marked");g.append(c);}board.append(g);say("Segui le caselle per immaginare un percorso.");done();return;}

  const card=x=>$("span","mk-v-card",String(x));
  if(v.kind==="abacus"){const a=n[0]||4,b=n[1]||3;[[a,"DECINE"],[b,"UNITÀ"]].forEach(([k,label])=>{const rod=$("div","mk-v-rod");for(let i=0;i<Math.min(k,9);i++)rod.append($("i","mk-v-bead"));rod.append($("small","",label));board.append(rod);});say("Ogni pallina nelle decine vale 10. Ogni pallina nelle unità vale 1.");done();return;}
  if(v.kind==="number-cards"){const x=Number(q.answer)||42,t=Math.floor(x/10)*10;board.append(card(t),card("+"),card(x%10),card("="),card(x));say("Le decine e le unità formano il numero.");done();return;}
  if(v.kind==="numberline-hops"){const x=n[0]||10,count=n[1]||3,step=n[2]||2;for(let i=0;i<=count;i++)board.append(card(x+i*step));say("Ogni salto aggiunge "+step+". Segui i salti da sinistra a destra.");done();return;}
  if(v.kind==="balance"){const a=n[0]??8,b=n[1]??13;board.append(card(a),card("+"),card("?"),card("="),card(b));say("I due lati dell'uguaglianza devono avere lo stesso valore.");done();return;}
  if(v.kind==="share"){const total=n[0]||12,g=n[1]||3;for(let i=0;i<g;i++){const box=$("div","mk-v-group");for(let j=0;j<Math.min(8,Math.floor(total/g));j++)box.append($("i","mk-v-ball"));board.append(box);}say("Distribuisci gli oggetti in parti uguali.");done();return;}
  if(v.kind==="fact-family"){const a=n[0]||3,b=n[1]||4;board.append(card(a+" × "+b),card("= "+a*b),card(a*b+" ÷ "+a+" = "+b));say("Moltiplicazione e divisione sono collegate.");done();return;}
  if(v.kind==="bar-model"){const a=n[0]||12,b=n[1]||6;board.append(card(a),card("+"),card(b),card("="),card(a+b));say("Le due parti si uniscono per formare il totale.");done();return;}
  if(v.kind==="steps"||v.kind==="strategy-cards"||v.kind==="data-cards"){(v.kind==="steps"?["1. Leggi","2. Scegli i dati","3. Calcola","4. Controlla"]:v.kind==="strategy-cards"?["Disegno","Scomposizione","Calcolo"]:["Dati utili","Dati non utili"]).forEach(x=>board.append(card(x)));say("Osserva le schede e scegli quelle utili alla consegna.");done();return;}
  if(v.kind==="line-types"){["Retta ─────","Curva 〰","Spezzata ／＼"].forEach(x=>board.append(card(x)));say("Osserva come cambia la direzione di ogni linea.");done();return;}
  if(v.kind==="line-orientation"){
   const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 330 105");svg.setAttribute("width","330");svg.setAttribute("height","105");svg.setAttribute("role","img");svg.setAttribute("aria-label","Esempi di linee verticali, orizzontali e oblique");
   const line=(x1,y1,x2,y2)=>{const el=document.createElementNS(ns,"line");el.setAttribute("x1",x1);el.setAttribute("y1",y1);el.setAttribute("x2",x2);el.setAttribute("y2",y2);el.setAttribute("stroke","#477aa8");el.setAttribute("stroke-width","5");el.setAttribute("stroke-linecap","round");svg.append(el);};
   line(40,12,40,68);line(120,40,190,40);line(255,68,295,12);
   const label=(x,t)=>{const el=document.createElementNS(ns,"text");el.setAttribute("x",x);el.setAttribute("y","96");el.setAttribute("text-anchor","middle");el.setAttribute("font-size","11");el.setAttribute("fill","currentColor");el.textContent=t;svg.append(el);};
   label(40,"Verticale");label(155,"Orizzontale");label(275,"Obliqua");
   board.append(svg);say("Confronta le tre direzioni: dall'alto in basso, da sinistra a destra e in diagonale.");done();return;
  }
  if(["perimeter-grid","coordinate-grid","route-grid"].includes(v.kind)){const g=$("div","mk-v-grid"),a=n[0]||3,b=n[1]||2,cSteps=n[2]||0,marked=new Set();if(v.kind==="coordinate-grid")marked.add((b-1)*6+(a-1));if(v.kind==="route-grid"){let r=5,c=0;marked.add(r*6+c);for(let i=0;i<a&&c<5;i++){c++;marked.add(r*6+c);}for(let i=0;i<b&&r>0;i++){r--;marked.add(r*6+c);}for(let i=0;i<cSteps&&c>0;i++){c--;marked.add(r*6+c);}}if(v.kind==="perimeter-grid"){for(let r=0;r<Math.min(b,6);r++)for(let c=0;c<Math.min(a,6);c++)if(r===0||r===b-1||c===0||c===a-1)marked.add(r*6+c);}for(let i=0;i<36;i++){const c=$("button","mk-v-square");c.type="button";if(marked.has(i))c.style.background="#ffad8b";c.addEventListener("click",()=>c.style.background="#ff7548");g.append(c);}board.append(g);say(v.kind==="coordinate-grid"?"La casella evidenziata indica la posizione sulla griglia.":v.kind==="route-grid"?"Il percorso evidenzia gli spostamenti richiesti.":"Il bordo colorato rappresenta il contorno da misurare.");done();return;}
  if(v.kind==="tangram"){const small=n[0]||2,large=n[1]||1;for(let i=0;i<small+large;i++)board.append(card(i<small?"▲":"△"));say("Osserva "+small+" triangoli piccoli e "+large+" triangoli grandi; poi conta tutte le parti.");done();return;}
  if(v.kind==="balance-scale"){const a=n[0]||3,b=n[1]||2;board.append(card("● ".repeat(Math.min(a,8))),card("⚖"),card("● ".repeat(Math.min(b,8))));say("Confronta il numero di cubetti uguali sui due piatti.");done();return;}
  if(v.kind==="containers"){const a=n[0]||5,b=n[1]||3;[a,b].forEach((x,i)=>{const c=$("div","mk-v-group",["A","B"][i]+" · "+x);c.style.height=(38+x*8)+"px";board.append(c);});say("Confronta i livelli usando la stessa unità.");done();return;}
  if(v.kind==="calendar"){const days=["Lun","Mar","Mer","Gio","Ven","Sab","Dom"],target=n[0]||1;days.forEach((x,i)=>{const d=$("span","mk-v-day",x);if(i===target)d.style.background="#ffd2bd";board.append(d);});say("Il giorno evidenziato è quello che arriva dopo il numero di giorni indicato.");done();return;}
  if(v.kind==="coins"){const match=q.prompt.match(/Hai (\d+) monet[ae] da 2 euro e (\d+) monet[ae] da 1 euro/),a=Number(match?.[1]||0),b=Number(match?.[2]||0);for(let i=0;i<a;i++)board.append($("span","mk-v-coin","2 €"));for(let i=0;i<b;i++)board.append($("span","mk-v-coin","1 €"));say("Somma il valore di tutte le monete: ogni moneta da 2 euro vale due euro e ogni moneta da 1 euro vale un euro.");done();return;}
  if(v.kind==="venn"){const g=$("div","mk-v-circles");g.append($("div","mk-v-circle","PARI"),$("div","mk-v-circle","PIÙ GRANDE"));board.append(g);say("Cerca un numero che appartenga a entrambi i gruppi.");done();return;}
  if(v.kind==="shape-pattern"){["●","▲","●","▲","●","?"].forEach(x=>board.append(card(x)));say("Osserva la regola che alterna le forme.");done();return;}
  if(v.kind==="logic-order"){["Luca","Marta","Leo"].forEach(x=>board.append(card(x)));say("Disponi i nomi rispettando gli indizi.");done();return;}
  if(v.kind==="tally"){const a=n[0]||3,b=n[1]||2;board.append($("span","mk-v-tally",("||||/ ").repeat(a)+("| ").repeat(b)));say("Ogni gruppo completo di tacche vale cinque.");done();return;}
  if(v.kind==="data-table"){const t=$("table","mk-v-table"),head=$("tr");if(Array.isArray(v.values)&&v.values.length){head.append($("th","","Scelta"),$("th","","Bambini"));t.append(head);v.values.slice(0,4).forEach((value,i)=>{const tr=$("tr");tr.append($("td","",(v.labels||[])[i]||("Gruppo "+(i+1))),$("td","",String(value)));t.append(tr);});say("La tabella riporta gli stessi dati della consegna.");}else{const rows=v.rows||n[1]||2,perRow=v.perRow||n[0]||3;head.append($("th","","Gruppo"),$("th","","Bambini"));t.append(head);for(let i=1;i<=rows;i++){const tr=$("tr");tr.append($("td","",String(i)),$("td","",String(perRow)));t.append(tr);}say("Ogni riga mostra un gruppo. Confronta il numero di bambini in ogni gruppo.");}board.append(t);done();return;}
  if(v.kind==="bar-build"){const a=n[0]||4,b=n[1]||3;[a,b].forEach((x,i)=>{const c=card(["Rosso ","Blu "][i]+x);c.style.height=(35+x*9)+"px";c.style.alignItems="end";board.append(c);});say("Confronta i valori per scegliere la colonna più alta.");done();return;}
  if(v.kind==="chance-bag"){const a=n[0]||4,b=n[1]||2,g=$("div","mk-v-bag");for(let i=0;i<Math.min(a,8);i++)g.append($("i","mk-v-ball"));for(let i=0;i<Math.min(b,8);i++)g.append($("i","mk-v-ball blue"));board.append(g);say("Confronta quanti oggetti di ogni colore ci sono.");done();return;}
  if(v.kind==="mapping-table"){const match=q.prompt.match(/Completa: (\d+) →/),a=Number(match?.[1]||3),t=$("table","mk-v-table");t.innerHTML="<tr><th>Entra</th><th>Esce</th></tr><tr><td>"+a+"</td><td>?</td></tr>";board.append(t);say("Applica la regola indicata nella consegna.");done();return;}
  if(v.kind==="double-machine"){const match=q.prompt.match(/aggiunge (\d+) e la seconda raddoppia. Se entra (\d+)/),b=Number(match?.[1]||2),a=Number(match?.[2]||3);board.append(card(a),card("+"+b),card("× 2"),card("→"),card((a+b)*2));say("Esegui le due regole nell'ordine mostrato.");done();return;}
  if(v.kind==="pair-cards"){[q.answer,...(q.data?.options||[])].filter(Boolean).forEach(x=>board.append(card(x)));say("Confronta le coppie con la regola indicata nella consegna.");done();return;}
  if(v.kind==="inverse-machine"){const out=n[0]||12;board.append(card("?"),card("× 2"),card(out));say("Per tornare indietro usa l'operazione contraria.");done();return;}
  (vals.length?vals:[1,2,3]).slice(0,5).forEach(x=>board.append(chip(x)));say("Usa i numeri e le informazioni della consegna per costruire una strategia.");done();
 }
 window.MathKidsVisuals={render,infer};
})();