/* MathKids exercise engine — contenuti originali, generati con regole e varianti.
   Riferimento metodologico: guida INVALSI Matematica classe II (a.s. 2020/21) e curricolo della primaria.
   Avanzato/Esperto includono ampliamenti, non obiettivi obbligatori. */
(() => {
 const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[rnd(0,a.length-1)];
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
 // Linguaggio pensato per bambini di seconda: frasi brevi, verbi concreti,
 // una richiesta alla volta. Si applica a consegne, aiuti e spiegazioni.
 const childText=value=>{
  if(typeof value!=="string")return value;
  let t=value;
  t=t.replace(/La macchina aggiunge (\d+)\. In ingresso entra (\d+)\. Quale numero esce\?/gi,"Parti da $2. Aggiungi $1. Quale numero ottieni?");
  t=t.replace(/La macchina moltiplica per (\d+)\. Se entra (\d+), (?:quale numero esce|esce ___)\?/gi,"Parti da $2. Moltiplica per $1. Quale numero ottieni?");
  t=t.replace(/Se entra (\d+), esce ___/gi,"Se parti da $1, quale numero ottieni? ___");
  t=t.replace(/In ingresso entra (\d+)/gi,"Parti dal numero $1");
  t=t.replace(/quale numero esce\?/gi,"quale numero ottieni?");
  t=t.replace(/La macchina raddoppia ogni numero/gi,"La macchina calcola il doppio");
  t=t.replace(/La macchina raddoppia/gi,"Raddoppia il numero");
  t=t.replace(/La macchina triplica/gi,"Moltiplica il numero per 3");
  t=t.replace(/La macchina moltiplica per (\d+)/gi,"Moltiplica il numero per $1");
  t=t.replace(/applica la stessa trasformazione/gi,"segui la stessa regola");
  t=t.replace(/trasformazione/gi,"regola");
  t=t.replace(/corrispondenza/gi,"collegamento");
  t=t.replace(/vincoli/gi,"condizioni");
  t=t.replace(/frequenza/gi,"numero di volte");
  // Manteniamo "plausibile": la sostituzione globale creava frasi innaturali ("più possibile").
  t=t.replace(/individua/gi,"trova");
  t=t.replace(/individuare/gi,"trovare");
  t=t.replace(/consecutivi/gi,"vicini");
  t=t.replace(/termine successivo/gi,"numero che viene dopo");
  t=t.replace(/termine/gi,"numero");
  t=t.replace(/equivalente/gi,"uguale");
  t=t.replace(/equivalenza/gi,"uguaglianza");
  t=t.replace(/scomponi/gi,"separa");
  t=t.replace(/scomposizione/gi,"divisione in parti");
  t=t.replace(/operazioni inverse/gi,"operazioni che annullano l'una l'altra");
  t=t.replace(/operazione inversa/gi,"operazione contraria");
  t=t.replace(/ordine crescente/gi,"ordine dal più piccolo al più grande");
  t=t.replace(/ordine decrescente/gi,"ordine dal più grande al più piccolo");
  t=t.replace(/soddisfa/gi,"rispetta");
  t=t.replace(/selezionare/gi,"scegliere");
  t=t.replace(/ricavare/gi,"trovare");
  t=t.replace(/valutare/gi,"capire");
  t=t.replace(/comporre/gi,"mettere insieme");
  t=t.replace(/categoria/gi,"gruppo");
  t=t.replace(/quantità/gi,"numero");
  return t;
 };
 const base=(ar,topic,skill,L,type,prompt,data,answer,steps,hint,explanation)=>({id:ar+"-"+topic+"-"+Math.random().toString(36).slice(2,9),grade:"2 primaria",area:ar,domain:({calcolo:"Numeri",tabelline:"Numeri",problemi:"Numeri",geometria:"Spazio e figure",misure:"Grandezza e misura",logica:"Relazioni e funzioni",dati:"Dati e previsioni",relazioni:"Relazioni e funzioni"})[ar]||ar,topic,skill,level:L,type,taskFamily:type,prompt:childText(prompt),data,answer:String(answer),solutionSteps:Array.isArray(steps)?steps.map(childText):steps,hint:childText(hint),explanation:childText(explanation),sourceReference:"Esercizio originale generato da regole; progettazione orientata alle competenze di classe seconda e alle tipologie della guida INVALSI Grado 2 (2025). Nessun quesito ufficiale o materiale editoriale è riprodotto."});
 const num=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"numeric-input",p,{},a,st,h,e);
 const gap=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"fill-gap",p,{},a,st,h,e);
 const tf=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"true-false",p,{},a?"Vero":"Falso",st,h,e);
 const order=(ar,t,s,L,p,items,ans,st,h,e)=>{let shown=shuffle(items);if(shown.map(String).join("|")===ans.map(String).join("|")&&shown.length>1){const last=shown.length-1;[shown[last],shown[last-1]]=[shown[last-1],shown[last]];}return base(ar,t,s,L,"ordering",p,{items:shown},ans.join("|"),st,h,e)};
 const prob=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"multi-step",p,{showSteps:true},a,st,h,e);
 const mc=(ar,t,s,L,p,a,wrong,st,h,e)=>{let opts=[...new Set([String(a),...wrong.map(String)])];if(opts.length<4&&/^-?\d+$/.test(String(a))){for(const d of [1,-1,2,-2,10,-10]){let v=String(Number(a)+d);if(!opts.includes(v))opts.push(v);if(opts.length===4)break}}while(opts.length<4){let v=pick(["Nessuna di queste","Non si può stabilire","Serve un altro dato","Tutte le precedenti"]);if(!opts.includes(v))opts.push(v)}return base(ar,t,s,L,"multiple-choice",p,{options:shuffle(opts).slice(0,4)},a,st,h,e)};
 const names=["Luca","Marta","Sofia","Tommaso","Amina","Leo","Giulia","Nico"],things=["figurine","matite","adesivi","biglie","libri","conchiglie","costruzioni","cartoncini"],places=["biblioteca","classe","palestra","giardino","negozio"];
 function generateCore(area,L){
  let a,b,c,n;
  if(area==="calcolo"){
   if(L===0){a=rnd(11,69);b=rnd(2,20);let tens=a-a%10;return pick([
    mc(area,"confronto","Confrontare numeri entro 100",L,"Quale numero è maggiore: "+a+" oppure "+(a+b)+"?",String(a+b),[String(a),String(a+10),String(a-1)],["Confronta prima le decine, poi le unità."],"Guarda quale numero ha più decine.","Se le decine sono uguali, confronta le unità."),
    gap(area,"scomposizione","Scomporre decine e unità",L,"Completa: "+a+" = "+tens+" + ___",a-tens,["Individua le decine complete.","La parte mancante è formata dalle unità."],"Togli le decine dal numero.","Il numero è composto da decine e unità."),
    gap(area,"precedente","Individuare il precedente",L,"Quale numero viene subito prima di "+a+"?",a-1,["Fai un passo indietro sulla linea dei numeri."],"Diminuisci di uno.","Il precedente si trova contando indietro di uno."),
    gap(area,"successivo","Individuare il successivo",L,"Dopo "+a+" viene il numero ___",a+1,["Fai un passo avanti sulla linea dei numeri."],"Aggiungi uno.","Il successivo si trova contando avanti di uno."),
    num(area,"addizione","Calcolare somme entro 100",L,"Calcola: "+a+" + "+b,a+b,["Scomponi il secondo addendo.","Aggiungi prima le decine, poi le unità."],"Procedi a piccoli passi.","La scomposizione aiuta a controllare il calcolo.")
   ])}
   if(L===1){a=rnd(21,69);b=rnd(11,Math.min(89,99-a));c=a+b;return pick([
    num(area,"addizione-cambio","Calcolare addizioni con cambio",L,"Calcola in colonna: "+a+" + "+b,c,["Somma le unità.","Se superi 9, forma una decina.","Somma le decine."],"Controlla se le unità formano una nuova decina.","Quando le unità superano 9 si forma una decina da riportare."),
    num(area,"sottrazione","Calcolare sottrazioni",L,"Calcola: "+c+" − "+a,b,["Parti dal numero più grande.","Puoi chiederti quanto manca da "+a+" a "+c+"."],"Usa l'addizione per controllare.","La sottrazione è corretta se "+a+" + "+b+" = "+c+"."),
    gap(area,"addendo-mancante","Trovare l'addendo mancante",L,"Completa: "+a+" + ___ = "+c,b,["La somma è "+c+".","Togli "+a+" da "+c+"."],"Quale numero completa la somma?","L'addendo mancante si trova con la sottrazione."),
    tf(area,"commutativa","Riconoscere la proprietà commutativa",L,a+" + "+b+" dà lo stesso risultato di "+b+" + "+a+".",true,["Prova a invertire l'ordine degli addendi."],"Nell'addizione l'ordine può cambiare.","La somma resta uguale scambiando gli addendi.")
   ])}
   if(L===2){a=rnd(110,480);b=rnd(100,Math.min(399,899-a));c=a+b;return pick([
    num(area,"valore-posizionale","Leggere il valore posizionale",L,"Nel numero "+a+", quale cifra indica le decine?",Math.floor(a/10)%10,["Leggi le cifre da destra: unità, decine, centinaia."],"La cifra delle decine è la seconda da destra.","Il valore di una cifra dipende dalla sua posizione."),
    gap(area,"sequenza-decine","Completare sequenze",L,"Completa: "+a+", "+(a+10)+", ___, "+(a+30),a+20,["Confronta due termini vicini."],"Qual è il salto costante?","La sequenza aumenta di dieci."),
    prob(area,"calcolo-mentale","Scomporre per calcolare",L,"In una raccolta ci sono "+a+" figurine e ne arrivano altre "+b+". Quante sono in tutto?",c,["Somma separatamente centinaia, decine e unità.","Ricomponi il numero."],"Raggruppa prima le centinaia.","La scomposizione rende più leggibile la somma."),
    num(area,"inversa","Usare operazioni inverse",L,"Da "+c+" togli "+a+". Quanto resta?",b,["Cerca il numero che aggiunto a "+a+" dà "+c+"."],"Completa: "+a+" + ___ = "+c,"Addizione e sottrazione sono operazioni inverse.")
   ])}
   a=rnd(150,650);b=rnd(20,Math.min(180,a-1));c=rnd(10,60);return prob(area,"variazioni-successive","Calcolare variazioni successive",L,"Un album contiene "+a+" figurine. Ne vengono regalate "+b+" e poi se ne aggiungono "+c+". Quante ne contiene ora?",a-b+c,["Sottrai le figurine regalate.","Aggiungi quelle ricevute."],"Segui le azioni nell'ordine in cui avvengono.","Prima la quantità diminuisce, poi aumenta.");
  }
  if(area==="tabelline"){
   a=rnd(2,L===0?5:10);b=rnd(2,L===0?5:10);c=a*b;
   if(L===0)return pick([
    mc(area,"gruppi-uguali","Rappresentare gruppi uguali",L,"Ci sono "+a+" sacchetti con "+b+" biglie ciascuno. Quante biglie in tutto?",c,[c+a,c-b,a+b],["Conta "+b+" per "+a+" volte.","Puoi scrivere un'addizione ripetuta."],"Quanti gruppi? Quanti oggetti per gruppo?","La moltiplicazione rappresenta gruppi con uguale quantità."),
    num(area,"addizione-ripetuta","Passare dall'addizione alla moltiplicazione",L,Array(a).fill(b).join(" + ")+" = ?",c,["Conta gli addendi uguali.","Moltiplica il valore dell'addendo per quante volte compare."],"Quante volte compare "+b+"?","Sommare "+b+" per "+a+" volte equivale a moltiplicare."),
    num(area,"ripartizione","Distribuire in parti uguali",L,c+" caramelle sono divise tra "+a+" bambini. Quante ne riceve ciascuno?",b,["Distribuisci una caramella per volta.","Controlla con la moltiplicazione."],"Dividi il totale in "+a+" gruppi uguali.",""+c+" : "+a+" = "+b+".")
   ]);
   a=rnd(3,12);b=rnd(3,10);c=a*b;
   if(L===1)return pick([
    num(area,"tabelline","Richiamare le tabelline",L,"Quanto fa "+a+" × "+b+"?",c,["Puoi partire da una tabellina conosciuta.","Scomponi uno dei fattori."],"Prova a usare una tabellina vicina.","La moltiplicazione conta gruppi uguali."),
    tf(area,"commutativa","Applicare la proprietà commutativa",L,a+" × "+b+" dà lo stesso risultato di "+b+" × "+a+".",true,["Immagina righe e colonne di uno schieramento."],"Scambiare righe e colonne cambia il totale?","Invertire i fattori non cambia il prodotto."),
    num(area,"contenenza","Risolvere una divisione per contenenza",L,"Quanti gruppi da "+b+" si formano con "+c+" oggetti?",a,["Forma gruppi di "+b+" oggetti.","Conta quanti gruppi ottieni."],"Stai cercando quante volte "+b+" è contenuto in "+c+".",""+c+" : "+b+" = "+a+".")
   ]);
   if(L===2)return pick([
    gap(area,"fattore-mancante","Trovare un fattore mancante",L,"Completa: "+a+" × ___ = "+c,b,["Pensa alla tabellina del "+a+"."],"Quale fattore produce "+c+"?","Il fattore mancante si trova usando la divisione."),
    num(area,"divisione","Collegare divisione e moltiplicazione",L,"Calcola: "+c+" : "+a,b,["Cerca il numero che moltiplicato per "+a+" dà "+c+"."],"Usa la tabellina del "+a+".","La divisione è l'operazione inversa della moltiplicazione."),
    mc(area,"schieramenti","Interpretare uno schieramento",L,"Uno schieramento ha "+a+" righe di "+b+" elementi. Quale calcolo dà il totale?",a+" × "+b,[b+" + "+a,a+" + "+b,a+" × "+(b+1)],["Conta le righe.","Osserva quanti elementi ci sono in ogni riga."],"Righe per elementi in ogni riga.","Il totale si trova moltiplicando righe e colonne.")
   ]);
   a=rnd(4,9);b=rnd(3,8);c=rnd(1,5);return prob(area,"problema-moltiplicativo","Risolvere un problema con gruppi uguali",L,"Per una festa si preparano "+a+" tavoli con "+b+" sedie ciascuno. Arrivano altre "+c+" sedie. Quante sedie ci sono in tutto?",a*b+c,["Calcola le sedie già disposte.","Aggiungi quelle arrivate dopo."],"Prima calcola i gruppi uguali, poi aggiungi.","Il problema combina moltiplicazione e addizione.");
  }
  if(area==="problemi"){
   const who=pick(names),thing=pick(things),place=pick(places);
   if(L===0){a=rnd(12,39);b=rnd(4,Math.min(20,a-1));return pick([
    prob(area,"aumento","Riconoscere un aumento",L,who+" ha "+a+" "+thing+" e ne trova altri "+b+". Quanti ne ha adesso?",a+b,["Individua la quantità iniziale.","Aggiungi gli oggetti trovati."],"La quantità aumenta.","Quando una quantità aumenta puoi usare l'addizione."),
    prob(area,"resto","Riconoscere una diminuzione",L,"Sul tavolo ci sono "+a+" "+thing+". "+b+" vengono messi via. Quanti ne restano?",a-b,["Parti dal totale.","Togli gli oggetti messi via."],"La quantità diminuisce.","Per trovare ciò che resta si usa la sottrazione."),
    mc(area,"scelta-operazione","Scegliere l'operazione",L,who+" ha "+a+" "+thing+" e ne riceve altri "+b+". Quale operazione serve per trovare il totale?","addizione",["sottrazione","moltiplicazione","divisione"],["La quantità aumenta.","La domanda chiede il totale."],"Devi unire due quantità.","L'addizione permette di trovare il totale.")
   ])}
   if(L===1){a=rnd(35,90);b=rnd(8,Math.min(30,a-1));return pick([
    prob(area,"resto","Calcolare una quantità che resta",L,"Nella "+place+" ci sono "+a+" "+thing+". "+b+" vengono utilizzati. Quanti ne restano?",a-b,["Individua il totale.","Sottrai la quantità utilizzata."],"La domanda chiede quanti ne restano.","Per trovare il resto si sottrae la parte utilizzata."),
    gap(area,"parte-mancante","Trovare una parte conoscendo il totale",L,"In una scatola ci sono "+a+" "+thing+". "+b+" sono blu e gli altri rossi. Quanti sono rossi?",a-b,["Il totale comprende blu e rossi.","Togli quelli blu."],"Totale meno parte conosciuta.","La parte mancante si trova sottraendo dal totale la parte nota."),
    prob(area,"differenza","Confrontare due quantità",L,who+" ha "+a+" "+thing+"; un altro bambino ne ha "+(a-b)+". Quanti "+thing+" in più ha "+who+"?",b,["Individua le due quantità.","Calcola la differenza."],"La domanda chiede quanti in più.","La differenza è la quantità maggiore meno la minore.")
   ])}
   if(L===2){a=rnd(3,8);b=rnd(4,9);c=rnd(2,8);return pick([
    prob(area,"due-passaggi","Risolvere un problema in due passaggi",L,"La classe prepara "+a+" vassoi con "+b+" biscotti ciascuno. Durante la merenda ne mangia "+c+". Quanti biscotti restano?",a*b-c,["Trova il totale con una moltiplicazione.","Sottrai i biscotti mangiati."],"Prima calcola quanti biscotti ci sono.","Il problema richiede moltiplicazione e sottrazione."),
    prob(area,"gruppi-e-aggiunta","Combinare moltiplicazione e addizione",L,"In palestra ci sono "+a+" squadre da "+b+" bambini. Arrivano altri "+c+" bambini. Quanti bambini ci sono ora?",a*b+c,["Calcola quanti bambini formano le squadre.","Aggiungi quelli arrivati dopo."],"Prima considera i gruppi uguali.","Il totale è dato dai gruppi più i bambini aggiunti.")
   ])}
   a=rnd(4,8);b=rnd(3,8);c=rnd(2,5);return prob(area,"divisione-e-dato-utile","Selezionare i dati utili",L,"Ci sono "+(a*b+c)+" matite: "+c+" sono rosse e le altre sono distribuite in "+a+" astucci uguali. Quante matite ci sono in ogni astuccio?",b,["Togli dal totale le matite rosse.","Dividi le matite rimaste in "+a+" gruppi."],"Le matite rosse vanno tolte prima di distribuire.","Prima si trova la quantità da distribuire, poi si divide.");
  }
  if(area==="geometria"){
   if(L===0){a=rnd(3,6);const shapes={3:"triangolo",4:"quadrilatero",5:"pentagono",6:"esagono"};return pick([
    mc(area,"figure-piane","Associare figura e numero di lati",L,"Quale figura ha "+a+" lati?",shapes[a],Object.values(shapes).filter(x=>x!==shapes[a]),["Conta i segmenti del contorno."],"Ogni lato è un segmento del bordo.","La figura con "+a+" lati si chiama "+shapes[a]+"."),
    num(area,"vertici","Contare i vertici",L,"Un "+shapes[a]+" ha quanti vertici?",a,["Ogni lato incontra il successivo in un punto."],"Conta i punti d'incontro.","In un poligono semplice lati e vertici sono in ugual numero."),
    mc(area,"linee","Distinguere linee aperte e chiuse",L,"Quale descrizione rappresenta una linea aperta?","Ha due estremità che non si incontrano",["Forma un contorno senza interruzioni","Torna al punto di partenza","Racchiude una regione"],["Controlla se il percorso si ricongiunge."],"Le due estremità restano separate.","Una linea aperta non racchiude una regione."),
    gap(area,"lessico","Usare il lessico geometrico",L,"Il punto in cui si incontrano due lati si chiama ___.","vertice",["I lati sono segmenti del contorno."],"È un punto, non una linea.","Il vertice è il punto d'incontro tra due lati."),
    mc(area,"solidi","Riconoscere solidi nella realtà",L,"Quale oggetto assomiglia a un cubo?","Un dado",["Una palla","Una lattina","Un cono gelato"],["Pensa alle facce quadrate."],"Un dado ha sei facce quadrate.","Il dado è un esempio di cubo.")
   ])}
   if(L===1){a=rnd(4,8);return pick([
    tf(area,"rettangolo","Riconoscere proprietà del rettangolo",L,"Un rettangolo ha quattro angoli retti.",true,["Pensa alla forma di un quaderno."],"Tutti i suoi angoli sono retti.","Il rettangolo ha quattro angoli retti."),
    mc(area,"quadrato","Riconoscere proprietà del quadrato",L,"Quale descrizione è corretta per un quadrato?","Quattro lati uguali e quattro angoli retti",["Solo due lati uguali","Tre angoli retti","Un lato curvo"],["Controlla lati e angoli."],"Nel quadrato tutte le lunghezze dei lati sono uguali.","Il quadrato ha quattro lati uguali e quattro angoli retti."),
    num(area,"poligoni","Collegare lati e vertici",L,"Un poligono ha "+a+" lati. Quanti vertici ha?",a,["Ogni lato incontra il successivo in un vertice."],"Conta gli incontri tra i lati.","In un poligono semplice lati e vertici sono in ugual numero."),
    mc(area,"piano-solido","Distinguere figure piane e solide",L,"Quale tra questi è un solido?","Cubo",["Quadrato","Triangolo","Cerchio"],["Un solido occupa spazio."],"Puoi tenerlo in mano e girarlo.","Il cubo è solido; quadrato, triangolo e cerchio sono figure piane.")
   ])}
   if(L===2){a=rnd(2,12);b=rnd(2,9);return pick([
    num(area,"perimetro-rettangolo","Calcolare il perimetro",L,"Un rettangolo ha lati di "+a+" cm e "+b+" cm. Quanto misura il contorno?",2*(a+b),["Somma tutti e quattro i lati.","I lati opposti sono uguali."],"Somma due volte "+a+" e due volte "+b+".","Il perimetro è la somma delle lunghezze dei lati."),
    num(area,"perimetro-quadrato","Calcolare il perimetro del quadrato",L,"Un quadrato ha il lato lungo "+a+" cm. Quanto misura il perimetro?",4*a,["Il quadrato ha quattro lati uguali."],"Moltiplica il lato per quattro.","Il perimetro del quadrato è quattro volte il lato."),
    mc(area,"confronto-perimetri","Confrontare perimetri",L,"Quale quadrato ha il perimetro maggiore?","lato di "+(a+2)+" cm",["lato di "+a+" cm","lato di "+(a-1)+" cm","lato di "+(a+1)+" cm"],["I lati di ogni quadrato sono uguali."],"Confronta la misura del lato.","A parità di forma, un lato più lungo produce un perimetro maggiore.")
   ])}
   const sh=pick([{name:"quadrato",axes:4},{name:"rettangolo non quadrato",axes:2},{name:"triangolo equilatero",axes:3}]);return pick([
    num(area,"simmetria","Contare assi di simmetria",L,"Quanti assi di simmetria ha un "+sh.name+"?",sh.axes,["Un asse divide la figura in due metà speculari."],"Immagina di piegare la figura lungo ogni possibile asse.","Un "+sh.name+" ha "+sh.axes+" assi di simmetria."),
    tf(area,"simmetria","Riconoscere una proprietà",L,"Se le due metà coincidono piegando una figura lungo una linea, quella linea è un asse di simmetria.",true,["Le due parti devono sovrapporsi."],"Pensa a una piega a metà.","Un asse divide la figura in due parti speculari."),
    mc(area,"solidi","Riconoscere un solido",L,"Quale solido ha due basi circolari e una superficie curva?","Cilindro",["Cubo","Piramide","Sfera"],["Pensa a una lattina."],"La lattina ha due basi rotonde.","Il cilindro ha due basi circolari parallele.")
   ]);
  }
  if(area==="misure"){
   if(L===0)return pick([
    mc(area,"unita-lunghezza","Scegliere l'unità adatta",L,"Con quale unità misureresti una matita?","centimetri",["chilometri","litri","chilogrammi"],["Pensa alla dimensione dell'oggetto."],"Una matita è un oggetto piccolo.","Per una matita è adatto il centimetro."),
    num(area,"tempo","Conoscere le unità di tempo",L,"Quanti minuti ci sono in un'ora?",60,["Un'ora è divisa in 60 minuti."],"Pensa al quadrante dell'orologio.","Un'ora contiene 60 minuti."),
    mc(area,"massa","Distinguere massa e capacità",L,"Con quale unità misuri la massa di una mela?","grammi",["litri","metri","ore"],["La massa indica quanto è pesante un oggetto."],"Una mela si pesa in grammi.","I grammi sono un'unità di massa.")
   ]);
   if(L===1){a=rnd(2,8);b=rnd(10,90);c=rnd(2,8);return pick([
    num(area,"conversione-lunghezze","Comporre metri e centimetri",L,"Quanti centimetri sono "+a+" metri e "+b+" centimetri?",a*100+b,["Trasforma i metri in centimetri.","Aggiungi i centimetri indicati."],"Un metro corrisponde a 100 centimetri.",""+a+" metri sono "+(a*100)+" centimetri."),
    num(area,"denaro","Calcolare il resto",L,"Hai 10 €. Compri un oggetto che costa "+c+" €. Quanto ricevi di resto?",10-c,["Sottrai il prezzo dai soldi consegnati."],"Fai 10 meno il prezzo.","Il resto è la differenza tra quanto paghi e quanto spendi."),
    mc(area,"capacita","Scegliere l'unità di capacità",L,"Quale unità useresti per misurare l'acqua in una bottiglia?","litri",["metri","chilogrammi","ore"],["Pensa a quanto liquido può contenere."],"La capacità riguarda i liquidi.","Il litro misura la capacità.")
   ])}
   if(L===2){a=rnd(1,5);b=rnd(1,4);c=rnd(2,8);return pick([
    num(area,"durate","Calcolare una durata",L,"Un'attività inizia alle 9:00 e dura "+(a*15)+" minuti. A che ora termina? Scrivi HH:MM.", String(9+Math.floor((a*15)/60)).padStart(2,"0")+":"+String((a*15)%60).padStart(2,"0"),["Parti dalle 9:00.","Aggiungi i minuti indicati."],"Ogni quarto d'ora aggiunge 15 minuti.","Termina alle 9 e "+(a*15)+" minuti."),
    prob(area,"denaro","Calcolare una spesa composta",L,"Compri "+a+" quaderni da 2 € ciascuno e una gomma da "+b+" €. Quanto spendi?",a*2+b,["Calcola il costo dei quaderni.","Aggiungi il prezzo della gomma."],"Prima calcola il costo degli oggetti uguali.","La spesa totale è il costo dei quaderni più quello della gomma."),
    mc(area,"stime","Valutare una misura plausibile",L,"Quale misura è plausibile per l'altezza di una porta?","2 m",["2 cm","20 m","200 km"],["Confronta la porta con l'altezza di una persona."],"Una porta è poco più alta di una persona.","Due metri sono una stima ragionevole.")
   ])}
   a=rnd(2,8);return pick([
    tf(area,"stime","Valutare una stima",L,"Una matita è lunga circa 15 metri.",false,["Confronta la misura con un oggetto noto."],"Una matita sta in una mano.","15 metri sarebbero più lunghi di una stanza."),
    mc(area,"unita-misura","Scegliere l'unità adeguata",L,"Quale unità useresti per la distanza tra due città?","chilometri",["centimetri","millimetri","grammi"],["La distanza è molto grande."],"Serve un'unità per distanze lunghe.","I chilometri sono adatti alle distanze tra città."),
    num(area,"quarti-ora","Calcolare durate",L,"Quanti minuti sono "+a+" quarti d'ora?",a*15,["Un quarto d'ora dura 15 minuti."],"Moltiplica 15 per il numero di quarti.","Ogni quarto d'ora corrisponde a 15 minuti.")
   ]);
  }
  if(area==="logica"){
   if(L===0){a=rnd(1,15);b=rnd(2,5);return pick([
    gap(area,"sequenze","Completare una sequenza",L,"Completa: "+a+", "+(a+b)+", "+(a+2*b)+", ___",a+3*b,["Confronta numeri vicini."],"Di quanto aumenta ogni volta?","La regola è aggiungere "+b+"."),
    mc(area,"classificazione","Individuare l'elemento diverso",L,"Quale numero è dispari?",String(2*rnd(1,8)+1),[String(2*rnd(1,8)),String(2*rnd(2,9)),String(2*rnd(3,10))],["Un numero pari si divide in due gruppi uguali."],"Cerca quello che non è divisibile in due gruppi uguali.","I numeri dispari non si dividono in due gruppi uguali senza resto."),
    tf(area,"possibile-impossibile","Distinguere possibile e impossibile",L,"Lanciando un dado normale può uscire il numero 8.",false,["Un dado normale ha sei facce numerate da 1 a 6."],"Controlla i numeri presenti sul dado.","È impossibile ottenere 8 con un dado a sei facce.")
   ])}
   if(L===1){const vals=shuffle([rnd(1,20),rnd(21,40),rnd(41,60),rnd(61,80)]).map(String),sorted=[...vals].sort((x,y)=>Number(x)-Number(y));return pick([
    order(area,"ordinamento","Ordinare numeri",L,"Metti in ordine crescente: "+vals.join(", ")+".",vals,sorted,["Crescente significa dal più piccolo al più grande."],"Cerca prima il numero minore.","L'ordine crescente parte dal valore minore."),
    order(area,"ordinamento","Ordinare numeri",L,"Metti in ordine decrescente: "+vals.join(", ")+".",vals,[...sorted].reverse(),["Decrescente significa dal più grande al più piccolo."],"Cerca prima il numero maggiore.","L'ordine decrescente parte dal valore maggiore."),
    gap(area,"pattern","Scoprire una regola",L,"Completa la sequenza: 5, 10, 15, 20, ___",25,["La differenza è costante."],"Aggiungi sempre la stessa quantità.","La sequenza aumenta di 5.")
   ])}
   if(L===2){a=rnd(3,9);return pick([
    tf(area,"deduzione","Valutare più indizi",L,"Il numero "+(a*2)+" è pari e maggiore di "+(a*2-1)+".",true,["Controlla separatamente le due condizioni."],"Verifica se è pari e se è maggiore.","Entrambe le condizioni sono vere."),
    mc(area,"intervalli","Ragionare con intervalli",L,"Quale numero si trova esattamente a metà tra "+a+" e "+(a+4)+"?",String(a+2),[String(a),String(a+4),String(a+5)],["Trova la distanza tra i due estremi e dividila in due parti uguali."],"Il numero cercato deve essere alla stessa distanza dai due estremi.",""+(a+2)+" è a metà tra "+a+" e "+(a+4)+"."),
    tf(area,"contraddizione","Riconoscere una contraddizione",L,"Il numero "+(a*2+1)+" è pari.",false,["Un numero pari si divide in due gruppi uguali."],"Osserva la cifra delle unità.","Un numero che termina con 1, 3, 5, 7 o 9 è dispari.")
   ])}
   n=rnd(2,7);return pick([
    num(area,"pattern-quadrati","Generalizzare una regola",L,"Completa: "+(n*n)+", "+((n+1)*(n+1))+", "+((n+2)*(n+2))+", ___",(n+3)*(n+3),["Ogni termine è un numero moltiplicato per sé stesso."],"Individua il numero da elevare al quadrato.","Il termine successivo è "+(n+3)+" × "+(n+3)+"."),
    mc(area,"probabilita","Valutare un evento casuale",L,"In un sacchetto ci sono 5 palline rosse e 1 blu. Quale colore è più probabile estrarre?","rosso",["blu","Hanno la stessa probabilità","È impossibile estrarre una pallina"],["Confronta quante palline ci sono per colore."],"Ci sono più palline rosse.","Con più palline rosse, è più probabile estrarne una rossa."),
    tf(area,"dati","Interpretare dati",L,"Se 6 bambini scelgono mela e 2 scelgono pera, la mela è la scelta più frequente.",true,["Confronta le quantità."],"Quale numero è maggiore?","La mela è stata scelta più volte.")
   ]);
  }

  if(area==="dati"){
   const categories=["mele","pere","banane","arance"];
   if(L===0){
    let counts; do { counts=categories.map(()=>rnd(1,8)); } while(new Set(counts).size<categories.length); const max=Math.max(...counts), min=Math.min(...counts), imax=counts.indexOf(max), imin=counts.indexOf(min);
    return pick([
     mc(area,"lettura-tabella","Leggere una tabella di frequenza",L,"In una tabella delle preferenze: "+categories.map((x,i)=>x+" "+counts[i]).join("; ")+". Quale frutto è stato scelto più spesso?",categories[imax],categories.filter(x=>x!==categories[imax]),["Confronta i numeri associati a ogni frutto.","Cerca il valore più grande."],"La frequenza più alta indica la scelta più numerosa.","Il valore maggiore è "+max+": "+categories[imax]+" è la scelta più frequente."),
     mc(area,"lettura-tabella","Confrontare quantità in una tabella",L,"Osserva i dati: "+categories.map((x,i)=>x+" "+counts[i]).join("; ")+". Quale frutto è stato scelto meno volte?",categories[imin],categories.filter(x=>x!==categories[imin]),["Confronta tutte le quantità.","Cerca il numero più piccolo."],"Individua la quantità minore.","Il valore minore è "+min+": "+categories[imin]+"."),
     num(area,"totale-dati","Calcolare il totale dei dati",L,"Quanti bambini hanno espresso una preferenza? "+counts.join(" + "),counts.reduce((s,v)=>s+v,0),["Somma tutte le quantità della tabella.","Controlla di non saltare una categoria."],"Aggiungi i quattro valori.","Il totale si ottiene sommando tutte le frequenze.")
    ]);
   }
   if(L===1){
    const c1=rnd(2,8),c2=rnd(2,8),c3=rnd(2,8),c4=rnd(2,8),vals=[c1,c2,c3,c4],total=vals.reduce((s,v)=>s+v,0);
    const pair=rnd(2,7),other1=pair===2?4:2,other2=pair===3?5:3;
    const equalVals=[pair,other1,pair,other2];
    return pick([
     prob(area,"grafico-a-tacche","Interpretare dati rappresentati",L,"Il grafico delle attività preferite mostra: lettura "+c1+", sport "+c2+", disegno "+c3+", musica "+c4+". Quanti bambini hanno scelto sport o disegno?",c2+c3,["Conta le stelle dello sport.","Aggiungi quelle del disegno."],"Considera insieme le due categorie richieste.","Sport e disegno rappresentano "+c2+" + "+c3+" bambini."),
     mc(area,"confronto-dati","Confrontare frequenze",L,"Risultati di un sondaggio: lettura "+equalVals[0]+", sport "+equalVals[1]+", disegno "+equalVals[2]+", musica "+equalVals[3]+". Quali due attività hanno lo stesso numero di preferenze?","lettura e disegno",["sport e musica","lettura e sport","disegno e musica"],["Cerca due valori uguali.","Non basarti sul nome delle categorie."],"Confronta i numeri, non le parole.","Lettura e disegno hanno entrambi "+pair+" preferenze."),
     num(area,"totale-dati","Calcolare il totale da una tabella",L,"Quattro squadre hanno raccolto "+vals.join(", ")+" punti. Quanti punti hanno raccolto in tutto?",total,["Somma i punti delle quattro squadre."],"Aggiungi i quattro punteggi.","Il totale è la somma dei valori.")
    ]);
   }
   if(L===2){
    const days=["lunedì","martedì","mercoledì","giovedì","venerdì"],vals=days.map(()=>rnd(3,12)),sum=vals.reduce((s,v)=>s+v,0),hi=Math.max(...vals),lo=Math.min(...vals),ih=vals.indexOf(hi),il=vals.indexOf(lo);
    return pick([
     prob(area,"confronto-giorni","Ricavare informazioni da dati",L,"La biblioteca ha registrato questi prestiti: "+days.map((d,i)=>d+" "+vals[i]).join("; ")+". Quanti libri in più sono stati prestati "+days[ih]+" rispetto a "+days[il]+"?",hi-lo,["Individua il valore maggiore e quello minore.","Calcola la differenza."],"Confronta il giorno con più prestiti e quello con meno.","La differenza è "+hi+" − "+lo+" = "+(hi-lo)+"."),
     mc(area,"evento-probabile","Confrontare eventi casuali",L,(()=>{const r=rnd(4,7),b=rnd(1,3),v=rnd(1,3);return "In una scatola ci sono "+r+" palline rosse, "+b+" blu e "+v+" verdi. Quale colore è più probabile estrarre?"})(),"rosso",["blu","verde","Hanno tutte la stessa probabilità"],["Confronta il numero di palline di ogni colore."],"Cerca il colore presente in quantità maggiore.","Ci sono più palline rosse, quindi è più probabile estrarne una rossa."),
     num(area,"media-non-formale","Confrontare e sommare dati",L,"In cinque giorni sono stati letti "+vals.join(", ")+" libri. Quanti libri sono stati letti complessivamente?",sum,["Somma i dati di tutti i giorni."],"Non calcolare la media: cerca il totale.","La domanda chiede il totale, quindi somma tutte le quantità.")
    ]);
   }
   const a=rnd(2,8),b=rnd(2,8),c=rnd(2,8),d=rnd(2,8),total=a+b+c+d;
   return pick([
    mc(area,"dati-mancanti","Individuare un dato mancante",L,"Il totale dei voti è "+total+". Tre categorie hanno "+a+", "+b+" e "+c+" voti. Quanti voti ha la quarta categoria?",String(d),[String(d+1),String(Math.max(0,d-1)),String(total)],["Somma i dati conosciuti.","Sottrai la somma dal totale."],"Prima trova quanti voti sono già conteggiati.","Il dato mancante è il totale meno la somma dei dati noti."),
    tf(area,"interpretazione","Valutare un'affermazione sui dati",L,"Se una categoria ha più preferenze di tutte le altre, è quella più frequente.",true,["Confronta la sua quantità con tutte le altre."],"Più frequente significa scelta più volte.","L'affermazione è vera per definizione di frequenza.")
   ]);
  }
  if(area==="relazioni"){
   if(L===0){
    const start=rnd(1,15),step=rnd(2,5);
    return pick([
     gap(area,"regolarita-additiva","Completare una sequenza numerica",L,"Completa la sequenza: "+start+", "+(start+step)+", "+(start+2*step)+", ___",start+3*step,["Confronta due numeri consecutivi.","Individua di quanto aumenta."],"Il salto è sempre uguale.","Ogni termine aumenta di "+step+"."),
     mc(area,"classificazione","Riconoscere una regola comune",L,"Quale numero completa il gruppo: 2, 4, 6, ___?", "8",["7","9","11"],["Osserva cosa hanno in comune i numeri."],"La sequenza procede con numeri pari.","Dopo 6 viene 8, mantenendo un aumento di 2."),
     tf(area,"relazione","Riconoscere una relazione",L,"Se a ogni stella corrispondono 2 punti, 3 stelle valgono 6 punti.",true,["Aggiungi 2 punti per ogni stella."],"Calcola 2 + 2 + 2.","La relazione è 2 punti per ciascuna stella.")
    ]);
   }
   if(L===1){
    const factor=rnd(2,5),input=rnd(2,9),output=input*factor;
    return pick([
     gap(area,"macchina-operatrice","Completare una macchina di calcolo",L,"La macchina raddoppia ogni numero: entra 7, esce 14. Se entra "+input+", quale numero esce?",input*2,["La regola è moltiplicare per 2."],"Applica la stessa trasformazione a "+input+".","La macchina raddoppia: "+input+" × 2 = "+(input*2)+"."),
     mc(area,"corrispondenze","Individuare una corrispondenza",L,"Ogni sacchetto contiene "+factor+" biglie. Quale quantità corrisponde a "+input+" sacchetti?",output,[output+factor,output-factor,input+factor],["Ogni sacchetto aggiunge sempre la stessa quantità."],"Conta "+factor+" biglie per ciascun sacchetto.","La corrispondenza è sacchetti × "+factor+"."),
     order(area,"relazione-crescente","Ordinare coppie secondo una regola",L,"Ordina i risultati della regola × "+factor+" per i numeri 1, 2, 3 e 4.",[String(4*factor),String(2*factor),String(factor),String(3*factor)],[String(factor),String(2*factor),String(3*factor),String(4*factor)],["Calcola il risultato per ogni numero.","Disponi i risultati dal più piccolo al più grande."],"Applica la stessa regola a tutti i numeri.","I risultati aumentano mantenendo la relazione × "+factor+".")
    ]);
   }
   if(L===2){
    const x=rnd(3,9),y=x*2+1,z=x*2+3;
    return pick([
     gap(area,"numero-vincoli","Trovare un numero con più condizioni",L,"Trova il numero che è maggiore di "+(x*2)+" e minore di "+(x*2+4)+", ed è dispari.",z-2,["Escludi gli estremi.","Tra i due numeri considera quello dispari."],"Il numero deve rispettare entrambe le condizioni.","L'unico intero che soddisfa i vincoli è "+(x*2+1)+"."),
     mc(area,"regola-inversa","Ricostruire una regola",L,"Una macchina trasforma 5 in 11 e 8 in 17. Quale regola può usare?", "Raddoppia e aggiungi 1",["Aggiungi 2","Moltiplica per 3","Sottrai 1"],["Verifica la regola su entrambi gli esempi."],"Prova a raddoppiare i numeri e poi confronta.","5 × 2 + 1 = 11 e 8 × 2 + 1 = 17."),
     tf(area,"equivalenza","Riconoscere espressioni equivalenti",L,"Per ogni numero, aggiungere 3 e poi 2 dà lo stesso risultato che aggiungere 5.",true,["Prova con un numero qualsiasi."],"Le due aggiunte possono essere unite.","Aggiungere 3 e poi 2 equivale ad aggiungere 5.")
    ]);
   }
   const n=rnd(3,8),m=rnd(2,5);
   return pick([
    prob(area,"relazione-a-due-passaggi","Applicare una regola in più passaggi",L,"Una macchina triplica un numero e poi sottrae 2. Che risultato produce se entra "+n+"?",n*3-2,["Moltiplica "+n+" per 3.","Sottrai 2 dal risultato."],"Applica le operazioni nell'ordine indicato.","Prima "+n+" × 3 = "+(n*3)+", poi sottrai 2."),
    mc(area,"condizioni-multiple","Selezionare un numero che rispetta più vincoli",L,"Quale numero è maggiore di "+n+"; è pari; ed è minore di "+(n+8)+"?",String((n%2===0?n+2:n+1)),[String(n),String(n+8),String(n+9)],["Controlla tutte e tre le condizioni.","Non basta rispettarne soltanto una."],"Deve essere compreso nell'intervallo e pari.","Il numero corretto soddisfa contemporaneamente tutti i vincoli.")
   ]);
  }

  return num("calcolo","somma","Calcolare",L,"Quanto fa 2 + 2?",4,["Aggiungi due unità."],"Conta sulle dita.","Il risultato è 4.");
 }

 function generateExpanded(area,L){
  let a,b,c,d;
  if(area==="geometria"){
   if(L===0){
    a=rnd(3,6);const labels={3:"triangolo",4:"quadrato",5:"pentagono",6:"esagono"};
    return pick([
     mc(area,"lati-figura","Collegare una figura al numero di lati",L,"Una figura ha "+a+" lati. Come si chiama?",labels[a],Object.values(labels).filter(v=>v!==labels[a]),["Conta i segmenti del contorno.","Non confondere lati e vertici."],"Ogni segmento del bordo è un lato.","Una figura con "+a+" lati si chiama "+labels[a]+"."),
     gap(area,"vertici-figura","Individuare i vertici di una figura",L,"Una figura con "+a+" lati ha ___ vertici.",a,["I vertici sono gli angoli della figura."],"A ogni lato corrisponde un vertice del poligono.","In un poligono semplice il numero di lati e vertici coincide."),
     mc(area,"oggetti-solidi","Associare oggetti e solidi",L,"Quale oggetto ha la forma più simile a una sfera?","Una palla",["Una scatola","Una lattina","Un dado"],["Pensa a un oggetto senza spigoli."],"Può rotolare in ogni direzione.","La palla ha una forma simile a una sfera."),
     tf(area,"linea-chiusa","Riconoscere una linea chiusa",L,"Una linea è chiusa quando il suo punto finale coincide con quello iniziale.",true,["Immagina di seguire il percorso con una matita."],"Il tratto torna al punto da cui è partito.","Una linea chiusa si ricongiunge al punto iniziale."),
     mc(area,"confini","Riconoscere il contorno",L,"Cammini lungo il bordo di un foglio rettangolare. Che cosa stai seguendo?","Il contorno",["La diagonale","Il centro","Una linea aperta"],["Pensa al bordo esterno del foglio."],"Il contorno delimita la figura.","Il contorno è la linea che delimita una figura."),
     mc(area,"figure-piane","Distinguere figure piane",L,"Quale figura non ha lati rettilinei?","Cerchio",["Triangolo","Rettangolo","Pentagono"],["Osserva se il bordo è curvo o formato da segmenti."],"Il suo contorno è curvo.","Il cerchio non ha lati rettilinei."),
     mc(area,"lati-multipli","Riconoscere il numero di lati",L,"Quale figura ha più lati: un triangolo o un pentagono?","Pentagono",["Triangolo","Hanno lo stesso numero","Nessuna delle due"],["Ricorda quanti lati hanno le due figure."],"Un triangolo ne ha 3, un pentagono 5.","Il pentagono ha più lati."),
     num(area,"conta-lati","Contare i lati",L,"Quanti lati ha un esagono?",6,["Conta i segmenti del suo contorno."],"Esa richiama il numero sei.","Un esagono ha sei lati."),
     mc(area,"forma-oggetti","Associare una forma a un oggetto",L,"Quale oggetto assomiglia a un cilindro?","Una lattina",["Un pallone","Un dado","Un cappello a punta"],["Osserva la forma delle basi."],"Ha due basi rotonde e una parte laterale curva.","Una lattina ha forma simile a un cilindro."),
     tf(area,"cerchio-raggio","Riconoscere il cerchio",L,"Tutti i punti del bordo di un cerchio sono alla stessa distanza dal centro.",true,["Immagina di misurare dal centro al bordo."],"La distanza dal centro è costante.","Questa è una proprietà del cerchio."),
     mc(area,"confine-aperto","Distinguere un percorso aperto",L,"Un sentiero parte da un albero e termina lontano, senza tornare al punto di partenza. È una linea…","aperta",["chiusa","circolare","che racchiude una regione"],["Controlla se inizio e fine coincidono."],"I due estremi restano separati.","Il percorso è una linea aperta."),
     gap(area,"nome-poligono","Associare nome e lati",L,"Un poligono con 5 lati si chiama ___.","pentagono",["Conta i lati e ricorda il nome."],"Penta richiama cinque.","Il pentagono ha cinque lati."),
     mc(area,"solido-piatto","Distinguere piano e solido",L,"Quale oggetto puoi girare e osservare da più lati perché occupa spazio?","Un cubo",["Un disegno di quadrato","Una linea","Un punto"],["Un solido ha tre dimensioni."],"Pensa a un dado vero, non al suo disegno.","Il cubo è un solido."),
     tf(area,"triangolo","Riconoscere un triangolo",L,"Un triangolo ha sempre tre vertici.",true,["Conta i punti in cui si incontrano i lati."],"Tre lati e tre vertici.","Un triangolo ha tre vertici."),
     mc(area,"linee-contorno","Riconoscere un contorno chiuso",L,"Quale forma delimita una superficie senza lasciare aperture?","Un rettangolo",["Una linea con due estremità separate","Un segmento","Una semiretta"],["Osserva se il bordo si ricongiunge."],"Il contorno deve essere continuo e chiuso.","Il rettangolo è delimitato da una linea chiusa.")
    ]);
   }
   if(L===1){
    a=rnd(3,8);b=rnd(3,8);
    return pick([
     mc(area,"angoli-retti","Riconoscere gli angoli retti",L,"Quale oggetto presenta normalmente quattro angoli retti?","Una finestra rettangolare",["Una palla","Un cono","Una ruota"],["Pensa agli angoli di una cornice."],"Gli angoli della cornice sono come quelli di un rettangolo.","Una finestra rettangolare presenta quattro angoli retti."),
     num(area,"lati-vertici","Collegare lati e vertici",L,"Un poligono ha "+a+" lati. Quanti vertici possiede?",a,["Ogni coppia di lati consecutivi si incontra in un vertice."],"Conta gli angoli del poligono.","Il numero di vertici coincide con quello dei lati."),
     tf(area,"quadrilateri","Classificare i quadrilateri",L,"Un quadrilatero è una figura con quattro lati.",true,["Il prefisso quadri richiama il numero quattro."],"Conta i lati della figura.","Un quadrilatero ha quattro lati."),
     mc(area,"solidi-facce","Riconoscere le facce di un solido",L,"Quale solido ha tutte le facce quadrate?","Cubo",["Cilindro","Sfera","Cono"],["Pensa a un dado."],"Un dado è formato da facce quadrate.","Il cubo ha sei facce quadrate."),
     mc(area,"classifica-figure","Classificare figure in base ai lati",L,"Quale figura appartiene al gruppo dei triangoli?","Una figura con 3 lati",["Una figura con 4 lati","Una figura con 5 lati","Una figura con 6 lati"],["Il nome triangolo contiene un indizio."],"Tri significa tre.","Un triangolo è un poligono con tre lati."),
     tf(area,"lati-uguali","Riconoscere proprietà del quadrato",L,"In un quadrato i quattro lati hanno la stessa lunghezza.",true,["Confronta i lati del quadrato."],"Il quadrato ha tutti i lati congruenti.","I quattro lati del quadrato sono uguali.")
    ]);
   }
   if(L===2){
    a=rnd(2,15);b=rnd(2,12);c=rnd(1,8);
    return pick([
     num(area,"lato-mancante","Ricavare un lato dal perimetro",L,"Un rettangolo ha perimetro "+(2*(a+b))+" cm e un lato misura "+a+" cm. Quanto misura l'altro lato?",b,["Dividi il perimetro per due per ottenere la somma dei due lati diversi.","Sottrai il lato conosciuto."],"Metà perimetro meno il lato noto.","La metà del perimetro è "+(a+b)+" cm; "+(a+b)+" − "+a+" = "+b+"."),
     mc(area,"area-griglia","Confrontare superfici su una griglia",L,"Un rettangolo occupa "+(a*b)+" quadretti. Quale altro rettangolo può avere la stessa area?",(a*b)+" quadretti",[""+(a*b+1)+" quadretti",""+(a*b-1)+" quadretti",""+(a+b)+" quadretti"],["L'area conta i quadretti interni."],"Confronta il numero totale di quadretti.","Due figure possono avere forme diverse ma la stessa area."),
     tf(area,"perimetro","Distinguere perimetro e superficie",L,"Il perimetro misura la lunghezza del contorno di una figura.",true,["Pensa al bordo di una figura."],"Non misura lo spazio interno.","Il perimetro è la misura del contorno."),
     num(area,"perimetro-poligono","Calcolare il contorno di un poligono",L,"Un triangolo ha lati di "+a+" cm, "+b+" cm e "+c+" cm. Quanto misura il perimetro?",a+b+c,["Somma la lunghezza di tutti i lati."],"Nessun lato va dimenticato.","Il perimetro è "+a+" + "+b+" + "+c+"."),
     mc(area,"dimensioni","Confrontare figure con stessa area",L,"Un rettangolo misura "+a+" quadretti per "+b+" quadretti. Quanti quadretti copre?",a*b,[a+b,a*b+2,a*b-1],["Moltiplica righe per colonne."],"Conta i quadretti in una riga e ripeti per ogni riga.","L'area è "+a+" × "+b+" = "+(a*b)+" quadretti.")
    ]);
   }
   a=rnd(2,8);b=rnd(2,8);
   return pick([
    mc(area,"solidi-proprieta","Confrontare proprietà dei solidi",L,"Quale solido ha una sola base circolare e un vertice appuntito?","Cono",["Cilindro","Cubo","Sfera"],["Pensa alla forma di un cono gelato."],"Ha una base rotonda e una punta.","Il cono ha una base circolare e un vertice."),
    num(area,"facce-cubo","Contare le facce di un solido",L,"Quante facce ha un cubo?",6,["Immagina un dado e conta tutte le sue facce."],"Anche quella sotto va contata.","Un cubo ha sei facce."),
    tf(area,"simmetria-assi","Riconoscere la simmetria",L,"Un asse di simmetria divide una figura in due parti che si sovrappongono perfettamente.",true,["Immagina di piegare la figura lungo l'asse."],"Le due metà devono coincidere.","Le due parti speculari coincidono se piegate lungo l'asse."),
    mc(area,"orientamento","Ragionare sulla posizione",L,"Se ruoti un quadrato di un quarto di giro, quale figura ottieni?","Ancora un quadrato",["Un triangolo","Un cerchio","Un rettangolo con più lati"],["La rotazione cambia la posizione, non la forma."],"I lati e gli angoli restano gli stessi.","Una rotazione conserva la forma del quadrato."),
    mc(area,"sviluppo-solido","Collegare una rete a un solido",L,"Una rete formata da sei quadrati uguali può costruire quale solido?","Cubo",["Sfera","Cono","Cilindro"],["Pensa alle sei facce di un dado."],"Ogni quadrato diventa una faccia.","Sei quadrati possono formare le sei facce di un cubo.")
   ]);
  }
  if(area==="misure"){
   if(L===0){
    a=rnd(5,30);b=rnd(1,5);
    return pick([
     mc(area,"stima-lunghezza","Stimare una lunghezza",L,"Quale misura è più plausibile per la lunghezza di un banco?","120 cm",["12 cm","12 m","120 km"],["Confronta il banco con un righello e con una persona."],"È lungo più di un quaderno, ma meno di una stanza.","Circa 120 centimetri è una misura plausibile."),
     mc(area,"unita-capacita","Scegliere un'unità di capacità",L,"Con quale unità si misura l'acqua contenuta in una bottiglia?","Litri",["Metri","Chilogrammi","Ore"],["Pensa a quanto liquido può contenere."],"La capacità riguarda i liquidi.","Il litro è un'unità di capacità."),
     mc(area,"unita-massa","Scegliere un'unità di massa",L,"Con quale unità si può pesare una mela?","Grammi",["Litri","Metri","Minuti"],["Pensa alla bilancia della cucina."],"La massa si misura con grammi o chilogrammi.","I grammi sono adatti alla massa di una mela."),
     num(area,"settimana","Usare il calendario",L,"Quanti giorni ci sono in "+b+" settimane?",b*7,["Una settimana contiene sette giorni."],"Moltiplica il numero di settimane per 7.",""+b+" settimane corrispondono a "+(b*7)+" giorni."),
     mc(area,"durata-giorno","Conoscere le unità di tempo",L,"Quante ore ci sono in un giorno?","24",["12","30","60"],["Un giorno comprende il giorno e la notte."],"Le ore sono 24.","Un giorno dura 24 ore."),
     mc(area,"mesi-anno","Usare il calendario",L,"Quanti mesi formano un anno?","12",["10","7","24"],["Pensa ai mesi da gennaio a dicembre."],"L'anno inizia a gennaio e termina a dicembre.","Un anno contiene 12 mesi."),
     mc(area,"unita-distanza","Scegliere un'unità per distanze lunghe",L,"Quale unità è più adatta per misurare la distanza tra due paesi?","Chilometri",["Centimetri","Millimetri","Grammi"],["La distanza è grande."],"Per le distanze tra luoghi si usano i chilometri.","Il chilometro è adatto alle grandi distanze."),
     mc(area,"stima-massa","Stimare una massa",L,"Quale massa è più plausibile per una mela?","150 g",["150 kg","150 mg","150 t"],["Confronta la mela con oggetti che conosci."],"Una mela si tiene in una mano.","150 grammi è una stima plausibile."),
     mc(area,"stima-capacita","Stimare una capacità",L,"Quanta acqua può contenere una bottiglietta?","500 ml",["500 litri","5 ml","50.000 litri"],["Pensa a una bottiglietta che porti nello zaino."],"Mezzo litro è una quantità comune.","500 ml corrispondono a mezzo litro."),
     mc(area,"euro-centesimi","Collegare euro e centesimi",L,"Quanti centesimi formano 2 euro?","200",["20","100","20.000"],["Un euro vale 100 centesimi."],"Raddoppia 100.","Due euro sono 200 centesimi."),
     mc(area,"unita-tempo","Scegliere un'unità di tempo",L,"Con quale unità misuri la durata di una ricreazione?","Minuti",["Chilogrammi","Metri","Litri"],["La ricreazione dura una parte della giornata."],"Può durare 10 o 15...","Per una breve durata si usano i minuti."),
     tf(area,"ora-minuti","Riconoscere un'equivalenza",L,"Mezz'ora corrisponde a 30 minuti.",true,["Un'ora contiene 60 minuti."],"La metà di 60 è 30.","Mezz'ora dura 30 minuti."),
     mc(area,"misura-matita","Scegliere una misura plausibile",L,"Quanto può essere lunga una matita?","15 cm",["15 m","15 km","15 mm"],["Confronta con la lunghezza della tua mano."],"Una matita è lunga alcuni centimetri.","15 centimetri è una misura plausibile."),
     mc(area,"litro","Riconoscere una quantità di capacità",L,"Quale quantità è uguale a un litro?","1000 ml",["100 ml","10 ml","10000 ml"],["Un litro contiene mille millilitri."],"Mille millilitri fanno un litro.","1 litro = 1000 millilitri."),
     mc(area,"monete","Comporre una somma di denaro",L,"Quali monete formano esattamente 1 euro?","Due monete da 50 centesimi",["Una moneta da 20 centesimi","Tre monete da 20 centesimi","Una moneta da 10 centesimi"],["Ricorda che 100 centesimi formano un euro."],"50 + 50 = 100 centesimi.","Due monete da 50 centesimi valgono un euro.")
    ]);
   }
   if(L===2){
    a=rnd(1,4);b=rnd(1,5);c=rnd(10,50);
    return pick([
     num(area,"orario-durata","Calcolare un orario di fine",L,"Un film inizia alle 14:00 e dura "+(a*15)+" minuti. A che ora termina? Scrivi HH:MM.",String(14+Math.floor(a*15/60)).padStart(2,"0")+":"+String((a*15)%60).padStart(2,"0"),["Parti dalle 14:00.","Aggiungi i minuti senza superare 60 alla volta."],"Ogni quarto d'ora aggiunge 15 minuti.","Il film termina all'orario iniziale più la durata."),
     num(area,"conversione-centimetri","Convertire metri in centimetri",L,"Quanti centimetri sono "+a+" m e "+c+" cm?",a*100+c,["Un metro equivale a 100 centimetri.","Aggiungi i centimetri rimasti."],"Trasforma prima i metri.",""+a+" m equivalgono a "+(a*100)+" cm."),
     num(area,"resto-denaro","Calcolare il resto",L,"Paghi con 10 euro un oggetto che costa "+(b+1)+" euro. Quanto ricevi?",10-(b+1),["Sottrai il prezzo dai 10 euro."],"10 meno il costo.","Il resto è la differenza tra somma pagata e prezzo."),
     mc(area,"durata","Confrontare durate",L,"Quale durata è più lunga?","90 minuti",["30 minuti","45 minuti","60 minuti"],["Confronta i numeri espressi nella stessa unità."],"Un'ora è 60 minuti.","90 minuti sono più di tutte le altre durate."),
     tf(area,"equivalenza-tempo","Riconoscere equivalenze di tempo",L,"Due quarti d'ora formano mezz'ora.",true,["Un quarto d'ora dura 15 minuti."],"15 + 15 = 30.","Due quarti d'ora corrispondono a 30 minuti.")
    ]);
   }
   if(L===3){
    a=rnd(2,6);b=rnd(10,50);c=rnd(2,8);
    return pick([
     num(area,"durata-composta","Calcolare una durata composta",L,"Un laboratorio inizia alle 9:00, dura "+a+" ore e altri "+b+" minuti. A che ora termina? Scrivi HH:MM.",String(9+a+Math.floor(b/60)).padStart(2,"0")+":"+String(b%60).padStart(2,"0"),["Aggiungi prima le ore.","Poi aggiungi i minuti."],"Somma separatamente ore e minuti.","L'orario finale si ottiene aggiungendo la durata all'orario iniziale."),
     num(area,"misure-miste","Comporre misure",L,"Quanti centimetri sono "+a+" metri e "+b+" centimetri?",a*100+b,["Ogni metro contiene 100 centimetri."],"Trasforma i metri e poi somma.",""+a+" m = "+(a*100)+" cm; aggiungi "+b+"."),
     mc(area,"stima-coerenza","Valutare una misura plausibile",L,"Quale misura è plausibile per la massa di uno zaino pieno?","3 kg",["3 g","30 kg","300 kg"],["Confronta con il peso che puoi sollevare."],"È più pesante di un quaderno, ma non quanto una persona.","Alcuni chilogrammi sono una stima ragionevole."),
     num(area,"settimane-giorni","Convertire settimane e giorni",L,"Quanti giorni sono "+a+" settimane e "+c+" giorni?",a*7+c,["Trasforma ogni settimana in 7 giorni.","Aggiungi i giorni extra."],"Calcola "+a+" × 7 e poi aggiungi "+c+".","Il totale è "+(a*7)+" + "+c+"."),
     tf(area,"stima-lunghezza","Valutare una stima",L,"Una strada tra due città può essere lunga 25 centimetri.",false,["Confronta la distanza con quella tra due luoghi."],"I centimetri sono adatti a oggetti piccoli.","Per una strada si usano chilometri, non centimetri.")
    ]);
   }
  }
  if(area==="logica"){
   if(L===0){
    a=rnd(1,9);b=rnd(2,5);
    return pick([
     gap(area,"sequenza-crescente","Completare una regolarità",L,"Completa: "+a+", "+(a+b)+", "+(a+2*b)+", ___",a+3*b,["Confronta i salti tra i numeri."],"Aggiungi sempre "+b+".","La regola è aggiungere "+b+" a ogni passaggio."),
     mc(area,"intruso","Individuare l'intruso",L,"Quale numero non appartiene al gruppo: 2, 4, 6, 9?", "9",["2","4","6"],["Tre numeri sono pari."],"Controlla quali numeri si dividono in due gruppi uguali.","9 è dispari, gli altri sono pari."),
     tf(area,"deduzione-pari","Usare una proprietà per dedurre",L,"Se un numero termina con 0, è sicuramente pari.",true,["Osserva la cifra delle unità."],"I numeri che terminano con 0 sono divisibili per 2.","L'affermazione è vera."),
     mc(area,"ordine-posizioni","Ragionare su posizioni",L,"In una fila, Anna è prima di Luca e Luca è prima di Mia. Chi è ultimo tra i tre?","Mia",["Anna","Luca","Non si può sapere"],["Metti in ordine le tre persone."],"Anna viene prima di Luca, che viene prima di Mia.","Mia è dopo gli altri due."),
     gap(area,"numero-mancante","Trovare un numero mancante",L,"Quale numero manca? 10, 20, ___, 40.",30,["La distanza tra i numeri è costante."],"Conta per decine.","La sequenza cresce di 10.")
    ]);
   }
   if(L===2){
    a=rnd(2,8);b=rnd(2,8);
    return pick([
     mc(area,"vincoli-numero","Trovare un numero che rispetta vincoli",L,"Quale numero è pari, maggiore di "+(a*2)+" e minore di "+(a*2+8)+"?",String(a*2+2),[String(a*2),String(a*2+9),String(a*2+1)],["Verifica una condizione alla volta."],"Deve essere pari e stare tra i due estremi.",""+(a*2+2)+" rispetta tutte le condizioni."),
     tf(area,"deduzione-logica","Valutare una deduzione",L,"Se tutti i gatti di una stanza sono neri e Micio è un gatto in quella stanza, allora Micio è nero.",true,["Applica la regola al caso specifico."],"Micio appartiene al gruppo descritto.","La conclusione segue dalle premesse."),
     mc(area,"sequenza-doppia","Riconoscere una sequenza",L,"Completa: 2, 4, 8, 16, ___", "32",["18","24","30"],["Osserva se si aggiunge o si moltiplica."],"Ogni numero è il doppio del precedente.","Il termine successivo è 16 × 2 = 32."),
     gap(area,"ordine-inverso","Completare un ordine decrescente",L,"Completa: 45, 40, 35, ___",30,["Osserva quanto diminuisce ogni volta."],"Sottrai 5.","La sequenza diminuisce di 5."),
     mc(area,"combinazioni","Contare combinazioni semplici",L,"Hai 2 magliette e 3 pantaloni. Quanti abbinamenti diversi puoi creare?",6,[5,4,8],["Per ogni maglietta puoi scegliere ciascun pantalone."],"Conta 3 abbinamenti per ogni maglietta.","2 × 3 = 6 abbinamenti.")
    ]);
   }
   a=rnd(3,9);b=rnd(2,6);
   return pick([
    mc(area,"sequenza-alternata","Riconoscere una regola alternata",L,"Completa: 2, 5, 3, 6, 4, 7, ___","5",["8","6","9"],["Osserva separatamente le posizioni dispari e pari."],"Una serie aumenta di 1, l'altra anche.","Dopo 2, 3, 4 viene 5."),
    num(area,"combinazioni","Calcolare combinazioni",L,"Ci sono "+a+" gusti di gelato e "+b+" tipi di cono. Quante scelte diverse puoi fare scegliendo un gusto e un cono?",a*b,["Ogni gusto può essere abbinato a ciascun cono."],"Moltiplica le possibilità delle due scelte.","Il numero di combinazioni è "+a+" × "+b+"."),
    mc(area,"deduzione-catena","Seguire una catena di indizi",L,"Tutti i quadrati sono rettangoli. Questa figura è un quadrato. Che cosa puoi concludere?","È anche un rettangolo",["Non ha angoli retti","Ha tre lati","È un cerchio"],["Applica la prima informazione alla figura."],"La figura appartiene anche al gruppo dei rettangoli.","Ogni quadrato è un particolare rettangolo."),
    tf(area,"condizione","Ragionare su una condizione",L,"Se oggi è martedì, tra due giorni sarà giovedì.",true,["Conta due giorni dopo martedì."],"Mercoledì è il primo giorno dopo.","La condizione porta a giovedì.")
   ]);
  }
  if(area==="relazioni"){
   a=rnd(1,15);b=rnd(2,6);c=rnd(2,9);
   if(L===0)return pick([
    gap(area,"regola-addizione","Applicare una regola",L,"La regola è aggiungere "+b+". Completa: "+a+" → ___",a+b,["Aggiungi il numero indicato."],"Calcola "+a+" + "+b+".","Il risultato è "+(a+b)+"."),
    mc(area,"coppie","Riconoscere una coppia corretta",L,"La regola è raddoppiare. Quale coppia è corretta?","4 → 8",["3 → 8","5 → 8","6 → 10"],["Il secondo numero deve essere il doppio del primo."],"Moltiplica il numero iniziale per 2.","4 raddoppiato dà 8."),
    gap(area,"tabella-input-output","Completare una corrispondenza",L,"Regola: aggiungi 3. Se entra 5, esce ___",8,["Aggiungi 3 al numero in ingresso."],"5 + 3 = ?","L'uscita è 8."),
    tf(area,"relazione-costante","Riconoscere una regola costante",L,"Se a ogni stella corrispondono 2 punti, 4 stelle valgono 8 punti.",true,["Aggiungi 2 per ogni stella."],"2 + 2 + 2 + 2 = 8.","La relazione è corretta."),
    mc(area,"classi","Riconoscere elementi con una proprietà",L,"Quale numero appartiene al gruppo dei multipli di 5?","20",["22","23","27"],["I multipli di 5 terminano con 0 o 5."],"Controlla la cifra delle unità.","20 è divisibile per 5.")
   ]);
   if(L===1)return pick([
    gap(area,"macchina-calcolo","Completare una macchina di calcolo",L,"La macchina moltiplica per "+b+". Se entra "+a+", esce ___",a*b,["Applica la moltiplicazione indicata."],"Calcola "+a+" × "+b+".","L'uscita è "+(a*b)+"."),
    mc(area,"regola-tabella","Individuare la regola di una tabella",L,"Una tabella associa 2 a 6, 3 a 9 e 4 a 12. Qual è la regola?","Moltiplica per 3",["Aggiungi 3","Moltiplica per 2","Aggiungi 4"],["Verifica la stessa operazione su tutte le coppie."],"2 × 3 = 6; 3 × 3 = 9.","La regola è moltiplicare per 3."),
    order(area,"ordina-uscite","Ordinare risultati di una regola",L,"Applica la regola × "+b+" ai numeri 1, 2, 3 e 4. Metti le uscite in ordine crescente.",[String(b),String(2*b),String(3*b),String(4*b)],[String(b),String(2*b),String(3*b),String(4*b)],["Calcola ogni prodotto."],"Ordina dal più piccolo al più grande.","Le uscite aumentano con i numeri di ingresso."),
    tf(area,"relazione-doppia","Riconoscere una relazione",L,"Se una macchina raddoppia e poi aggiunge 1, con ingresso 4 produce 9.",true,["Calcola prima il doppio."],"4 × 2 + 1 = ?","Il risultato è 9.")
   ]);
   if(L===2)return pick([
    gap(area,"regola-inversa","Ricostruire il valore iniziale",L,"Una macchina aggiunge "+b+". In uscita leggi "+(a+b)+". Quale numero era entrato?",a,["Annulla l'operazione eseguendo quella inversa."],"Sottrai "+b+" dal risultato.","L'ingresso era "+a+"."),
    mc(area,"regola-composta","Individuare una regola composta",L,"La macchina raddoppia e poi aggiunge 3. Cosa esce se entra "+a+"?",a*2+3,[a+3,a*2,a*3],["Segui le operazioni nell'ordine indicato."],"Prima moltiplica per 2, poi aggiungi 3.",""+a+" × 2 + 3 = "+(a*2+3)+"."),
    tf(area,"invariante","Riconoscere una proprietà che resta",L,"Se aggiungi 2 a un numero pari, ottieni ancora un numero pari.",true,["Prova con un numero pari."],"La somma di due numeri pari è pari.","La proprietà è sempre vera."),
    mc(area,"vincoli-relazione","Scegliere una coppia che rispetta una regola",L,"Quale coppia segue la regola: il secondo numero è 3 in più del primo?","5 → 8",["5 → 9","6 → 8","7 → 11"],["Calcola la differenza tra uscita e ingresso."],"La differenza deve essere sempre 3.","8 − 5 = 3.")
   ]);
   return pick([
    mc(area,"regola-multipla","Individuare una regola da più esempi",L,"Una macchina trasforma 3 in 7 e 5 in 11. Quale regola usa?","Raddoppia e aggiungi 1",["Aggiungi 4","Moltiplica per 3","Raddoppia e sottrai 1"],["Verifica la regola su entrambi gli esempi."],"3 × 2 + 1 = 7 e 5 × 2 + 1 = 11.","La regola è raddoppiare e aggiungere 1."),
    num(area,"regola-due-passaggi","Applicare una relazione a due passaggi",L,"Una macchina triplica il numero in ingresso e poi sottrae "+b+". Se entra "+a+", quale numero esce?",a*3-b,["Moltiplica per 3.","Sottrai il valore indicato."],"Esegui le operazioni nell'ordine.","Il risultato è "+(a*3-b)+"."),
    tf(area,"generalizzazione","Valutare una regola generale",L,"Se a ogni numero aggiungi 0, il numero non cambia.",true,["Prova con un numero qualsiasi."],"Lo zero non aggiunge quantità.","La regola vale per tutti i numeri.")
   ]);
  }
  return null;
 }

 // Catalogo di modelli: ogni builder rappresenta una diversa azione cognitiva,
 // non una semplice sostituzione di numeri o nomi nel testo.
 const taskModels = [
  {id:"CAL-01",area:"calcolo",topic:"scomposizione-additiva",skill:"Comporre e scomporre numeri",levels:[0,1],build:(L)=>{const n=rnd(21,99),t=Math.floor(n/10)*10,u=n%10;return gap("calcolo","scomposizione-additiva","Comporre e scomporre numeri",L,"Scomponi "+n+" in decine e unità: "+t+" + ___",u,["Individua le decine complete.","Calcola le unità rimaste."],"Togli le decine dal numero.","Un numero a due cifre è formato da decine e unità.")}},
  {id:"CAL-02",area:"calcolo",topic:"retta-numerica",skill:"Localizzare numeri sulla linea",levels:[0,1],build:(L)=>{const a=rnd(10,70),step=rnd(2,5),k=rnd(2,5);return num("calcolo","retta-numerica","Localizzare numeri sulla linea",L,"Sulla linea parti da "+a+" e fai "+k+" salti in avanti di "+step+". Dove arrivi?",a+k*step,["Ogni salto aggiunge "+step+".","Ripeti l'addizione "+k+" volte."],"Calcola "+k+" salti uguali.","La posizione finale si trova sommando il passo per il numero di salti.")}},
  {id:"CAL-03",area:"calcolo",topic:"confronto-distanza",skill:"Confrontare e quantificare differenze",levels:[1,2],build:(L)=>{const a=rnd(35,80),b=rnd(10,30);return num("calcolo","confronto-distanza","Confrontare e quantificare differenze",L,"Qual è la distanza tra "+a+" e "+(a+b)+" sulla linea dei numeri?",b,["Individua il numero maggiore.","Calcola quanto manca dal minore al maggiore."],"Conta i passi tra i due numeri.","La distanza numerica è la differenza tra i due valori.")}},
  {id:"CAL-04",area:"calcolo",topic:"equazione-additiva",skill:"Trovare un termine sconosciuto",levels:[1,2],build:(L)=>{const a=rnd(12,49),b=rnd(10,30);return gap("calcolo","equazione-additiva","Trovare un termine sconosciuto",L,"Trova il numero nascosto: ___ + "+a+" = "+(a+b),b,["La somma è nota.","Togli l'addendo conosciuto."],"Usa la sottrazione.","L'addendo mancante si ottiene sottraendo dalla somma l'altro addendo.")}},
  {id:"CAL-05",area:"calcolo",topic:"stima-risultato",skill:"Stimare prima di calcolare",levels:[2,3],build:(L)=>{const a=rnd(21,79),b=rnd(11,19),v=Math.round((a+b)/10)*10;return mc("calcolo","stima-risultato","Stimare prima di calcolare",L,"Senza fare il calcolo preciso, a quale decina è più vicino "+a+" + "+b+"?",String(v),[String(v-10),String(v+10),String(a+b)],["Arrotonda i numeri alla decina più vicina.","Somma le stime."],"Pensa a "+a+" come a circa "+(Math.round(a/10)*10)+".","La stima serve a prevedere l'ordine di grandezza del risultato.")}},
  {id:"CAL-06",area:"calcolo",topic:"controllo-inverso",skill:"Verificare un'operazione",levels:[1,2,3],build:(L)=>{const a=rnd(20,60),b=rnd(5,20);return tf("calcolo","controllo-inverso","Verificare un'operazione",L,"Se "+a+" + "+b+" = "+(a+b)+", allora "+(a+b)+" − "+b+" = "+a+".",true,["Usa la relazione inversa tra addizione e sottrazione."],"Ritrovi il numero iniziale?","La sottrazione annulla l'addizione eseguita.")}},
  {id:"TAB-01",area:"tabelline",topic:"schieramento-ricostruzione",skill:"Leggere righe e colonne",levels:[0,1,2],build:(L)=>{const r=rnd(2,8),c=rnd(2,8);return num("tabelline","schieramento-ricostruzione","Leggere righe e colonne",L,"Uno schieramento ha "+r+" righe e "+c+" elementi in ogni riga. Quanti elementi?",r*c,["Conta gruppi uguali.","Moltiplica righe per elementi in ogni riga."],"Pensa a "+r+" gruppi da "+c+".","Uno schieramento rappresenta una moltiplicazione.")}},
  {id:"TAB-02",area:"tabelline",topic:"fattore-sconosciuto",skill:"Ricavare un fattore",levels:[1,2],build:(L)=>{const a=rnd(2,9),b=rnd(2,10);return gap("tabelline","fattore-sconosciuto","Ricavare un fattore",L,a+" × ___ = "+(a*b),b,["Pensa alla tabellina del "+a+".","Cerca il fattore che produce il risultato."],"Quale numero moltiplicato per "+a+" dà "+(a*b)+"?","Il fattore sconosciuto si ricava usando la divisione.")}},
  {id:"TAB-03",area:"tabelline",topic:"divisione-ripartizione",skill:"Distribuire in parti uguali",levels:[0,1,2],build:(L)=>{const n=rnd(3,9),q=rnd(2,9);return num("tabelline","divisione-ripartizione","Distribuire in parti uguali",L,"Distribuisci "+(n*q)+" oggetti in "+n+" gruppi uguali. Quanti in ogni gruppo?",q,["Dividi il totale in gruppi della stessa grandezza.","Controlla moltiplicando."],"Quale numero per "+n+" dà "+(n*q)+"?","La divisione per ripartizione trova la quantità in ciascun gruppo.")}},
  {id:"TAB-04",area:"tabelline",topic:"divisione-contenenza",skill:"Contare quanti gruppi si formano",levels:[1,2,3],build:(L)=>{const n=rnd(3,9),q=rnd(2,8);return num("tabelline","divisione-contenenza","Contare quanti gruppi si formano",L,"Con "+(n*q)+" tessere, quanti gruppi da "+q+" puoi formare?",n,["Forma gruppi della dimensione indicata.","Conta i gruppi, non le tessere."],"Quante volte è contenuto "+q+" in "+(n*q)+"?","La divisione per contenenza conta il numero di gruppi.")}},
  {id:"TAB-05",area:"tabelline",topic:"confronto-prodotti",skill:"Confrontare prodotti",levels:[1,2,3],build:(L)=>{const a=rnd(2,8),b=rnd(2,8);return mc("tabelline","confronto-prodotti","Confrontare prodotti",L,"Quale prodotto è maggiore: "+a+" × "+b+" oppure "+a+" × "+(b+1)+"?",String(a*(b+1)),[String(a*b),String((a-1)*(b+1)),String(a*b+1)],["Calcola i due prodotti oppure confronta i fattori.","I due prodotti hanno il primo fattore uguale."],"Confronta "+a+" × "+b+" con "+a+" × "+(b+1)+".","A parità del primo fattore, il prodotto maggiore è quello con il secondo fattore maggiore.")}},
  {id:"TAB-06",area:"tabelline",topic:"resto-divisione",skill:"Interpretare il resto",levels:[2,3],build:(L)=>{const g=rnd(3,8),n=g*rnd(2,5)+rnd(1,g-1);return num("tabelline","resto-divisione","Interpretare il resto",L,"In "+n+" oggetti formi gruppi completi da "+g+". Quanti oggetti avanzano?",n%g,["Forma tutti i gruppi completi possibili.","Conta ciò che rimane fuori."],"Il resto è minore della grandezza del gruppo.","Il resto indica gli oggetti che non bastano a formare un altro gruppo.")}},
  {id:"PRO-01",area:"problemi",topic:"problema-combinazione",skill:"Combinare due quantità",levels:[0,1],build:(L)=>{const a=rnd(12,45),b=rnd(5,25);return prob("problemi","problema-combinazione","Combinare due quantità",L,"In una scatola ci sono "+a+" costruzioni rosse e "+b+" blu. Quante costruzioni ci sono in tutto?",a+b,["Individua le due parti.","Unisci le quantità."],"La domanda chiede il totale.","Per trovare il totale si sommano le parti.")}},
  {id:"PRO-02",area:"problemi",topic:"problema-confronto",skill:"Confrontare quantità",levels:[0,1,2],build:(L)=>{const a=rnd(25,70),b=rnd(5,24);return prob("problemi","problema-confronto","Confrontare quantità",L,"Sara ha "+a+" figurine e Marco ne ha "+(a-b)+". Quante figurine in più ha Sara?",b,["Confronta le due quantità.","Calcola la differenza."],"La domanda chiede quanti in più.","La differenza misura quanto una quantità supera l'altra.")}},
  {id:"PRO-03",area:"problemi",topic:"dato-superfluo",skill:"Riconoscere dati non necessari",levels:[1,2,3],build:(L)=>{const a=rnd(3,8),b=rnd(4,9),extra=rnd(2,7);return prob("problemi","dato-superfluo","Riconoscere dati non necessari",L,"In palestra ci sono "+a+" file di "+b+" sedie. La porta è alta "+extra+" metri. Quante sedie ci sono?",a*b,["Cerca i dati collegati alla domanda.","La porta non serve per contare le sedie."],"Quali numeri descrivono le file e le sedie?","Un dato è utile se serve a rispondere alla domanda.")}},
  {id:"PRO-04",area:"problemi",topic:"problema-inverso",skill:"Risolvere partendo dal risultato",levels:[1,2,3],build:(L)=>{const a=rnd(15,50),b=rnd(5,20);return gap("problemi","problema-inverso","Risolvere partendo dal risultato",L,"Dopo aver regalato "+b+" figurine, a Luca ne restano "+a+". Quante ne aveva prima?",a+b,["La quantità iniziale è maggiore di quella rimasta.","Aggiungi ciò che è stato regalato."],"Annulla la sottrazione con un'addizione.","La quantità iniziale è ciò che resta più ciò che è stato tolto.")}},
  {id:"PRO-05",area:"problemi",topic:"sequenza-azioni",skill:"Seguire l'ordine delle azioni",levels:[1,2,3],build:(L)=>{const a=rnd(20,60),b=rnd(5,15),c=rnd(3,12);return prob("problemi","sequenza-azioni","Seguire l'ordine delle azioni",L,"Un gioco parte da "+a+" punti, ne perde "+b+" e poi ne guadagna "+c+". Quanti punti ha alla fine?",a-b+c,["Applica prima la perdita.","Poi aggiungi i punti guadagnati."],"Segui l'ordine del racconto.","Le variazioni successive si applicano una dopo l'altra.")}},
  {id:"PRO-06",area:"problemi",topic:"scelta-domanda",skill:"Associare dati e domanda",levels:[0,1,2],build:(L)=>{const a=rnd(12,35),b=rnd(4,15);return mc("problemi","scelta-domanda","Associare dati e domanda",L,"Ci sono "+a+" libri sullo scaffale e "+b+" sul tavolo. Quale domanda richiede una sottrazione?","Quanti libri in più ci sono sullo scaffale?",["Quanti libri ci sono in tutto?","Quanti libri ci sono in due pile uguali?","Quanti libri ci sono in tutto se ne arrivano altri?"],["La sottrazione confronta o toglie quantità."],"Cerca una domanda che chieda una differenza.","La domanda sul confronto richiede di sottrarre le quantità.")}},
  {id:"GEO-01",area:"geometria",topic:"classificazione-lati",skill:"Classificare poligoni",levels:[0,1],build:(L)=>{const n=rnd(3,6),names={3:"triangolo",4:"quadrilatero",5:"pentagono",6:"esagono"};return mc("geometria","classificazione-lati","Classificare poligoni",L,"Come si chiama un poligono con "+n+" lati?",names[n],Object.values(names).filter(x=>x!==names[n]),["Conta i lati del contorno."],"Il nome dipende dal numero di lati.","Un poligono con "+n+" lati è un "+names[n]+".")}},
  {id:"GEO-02",area:"geometria",topic:"viste-solidi",skill:"Riconoscere solidi da oggetti",levels:[0,1],build:(L)=>{const opts=[["lattina","cilindro"],["dado","cubo"],["palla","sfera"],["cono gelato","cono"]],v=pick(opts);return mc("geometria","viste-solidi","Riconoscere solidi da oggetti",L,"Quale solido ricorda la forma di "+v[0]+"?",v[1],opts.filter(x=>x[1]!==v[1]).map(x=>x[1]),["Immagina l'oggetto nello spazio.","Osserva le superfici."],"Pensa alla forma dell'oggetto.","Gli oggetti quotidiani possono essere associati a solidi geometrici.")}},
  {id:"GEO-03",area:"geometria",topic:"percorso-griglia",skill:"Seguire spostamenti su griglia",levels:[0,1,2],build:(L)=>{const r=rnd(1,4),u=rnd(1,4);return num("geometria","percorso-griglia","Seguire spostamenti su griglia",L,"Su una griglia parti da una casella. Vai "+r+" caselle a destra e poi "+u+" caselle in alto. Quanti spostamenti fai in tutto?",r+u,["Conta i passi verso destra.","Aggiungi i passi verso l'alto."],"Somma i due tratti del percorso.","Il numero totale dei passi è la somma dei due spostamenti.");}},
  {id:"GEO-04",area:"geometria",topic:"composizione-figure",skill:"Comporre figure",levels:[1,2,3],build:(L)=>{const n=rnd(2,5);return num("geometria","composizione-figure","Comporre figure",L,"Un disegno è formato da "+n+" quadrati uguali. Quanti lati di quadrato hanno in totale prima di unirli?",n*4,["Ogni quadrato ha quattro lati.","Considera i lati prima di accostare le figure."],"Calcola quattro lati per ogni quadrato.","La domanda conta i lati delle singole figure prima dell'unione.")}},
  {id:"GEO-05",area:"geometria",topic:"orientamento",skill:"Descrivere posizioni e direzioni",levels:[0,1,2],build:(L)=>{const d=pick(["destra","sinistra","alto","basso"]),opp={destra:"sinistra",sinistra:"destra",alto:"basso",basso:"alto"};return mc("geometria","orientamento","Descrivere posizioni e direzioni",L,"Se ti sposti verso "+d+", quale direzione ti riporta al punto di partenza?",opp[d],[d,pick(["alto","basso"]),pick(["destra","sinistra"])].filter(x=>x!==opp[d]),["Pensa alla direzione opposta."],"Devi invertire il movimento.","La direzione opposta annulla lo spostamento.")}},
  {id:"GEO-06",area:"geometria",topic:"sviluppo-solido",skill:"Collegare facce e solidi",levels:[2,3],build:(L)=>{return mc("geometria","sviluppo-solido","Collegare facce e solidi",L,"Quale solido può avere sei facce quadrate uguali?","Cubo",["Sfera","Cilindro","Cono"],["Immagina di piegare sei quadrati.","Le facce diventano le superfici del solido."],"Un dado è un esempio.","Il cubo ha sei facce quadrate congruenti.")}},
  {id:"MIS-01",area:"misure",topic:"stima-unita",skill:"Scegliere unità e stime",levels:[0,1],build:(L)=>{const v=pick([["matita","centimetri", "chilometri"],["bottiglia d'acqua","litri","grammi"],["zaino","chilogrammi","millimetri"]]);return mc("misure","stima-unita","Scegliere unità e stime",L,"Quale unità è più adatta per misurare "+v[0]+"?",v[1],[v[2],"ore","gradi"],["Pensa alla grandezza che vuoi misurare."],"Scegli un'unità coerente con l'oggetto.","L'unità di misura deve essere adatta alla grandezza.")}},
  {id:"MIS-02",area:"misure",topic:"lettura-orologio",skill:"Leggere orari",levels:[0,1,2],build:(L)=>{const h=rnd(1,11),m=pick([0,15,30,45]);return mc("misure","lettura-orologio","Leggere orari",L,"Sono le "+String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+". Quanti minuti mancano all'ora successiva?",String(60-m),[String(m),String(30-m),String(60+m)],["L'ora successiva inizia con 60 minuti.","Calcola la parte che manca."],"Completa fino a 60.","Un'ora contiene 60 minuti.")}},
  {id:"MIS-03",area:"misure",topic:"confronto-misure",skill:"Confrontare misure omogenee",levels:[1,2],build:(L)=>{const a=rnd(1,5),b=rnd(10,90);return mc("misure","confronto-misure","Confrontare misure omogenee",L,"Quale misura è più lunga?",(a+1)+" m",[(a*100+b)+" cm",a+" m",b+" cm"],["Porta le misure nella stessa unità.","Poi confronta i valori."],"Ricorda che 1 metro equivale a 100 centimetri.","Le misure si confrontano dopo averle espresse nella stessa unità.")}},
  {id:"MIS-04",area:"misure",topic:"composizione-denaro",skill:"Comporre importi",levels:[0,1,2],build:(L)=>{const a=rnd(1,5),b=rnd(1,9),p2=a===1?"moneta":"monete",p1=b===1?"moneta":"monete";return num("misure","composizione-denaro","Comporre importi",L,"Hai "+a+" "+p2+" da 2 euro e "+b+" "+p1+" da 1 euro. Quanti euro hai?",2*a+b,["Calcola il valore delle monete da 2 euro.","Aggiungi le monete da 1 euro."],"Ogni moneta da 2 euro vale due euro.","Il valore totale è la somma dei valori delle monete.")}},
  {id:"MIS-05",area:"misure",topic:"durata-evento",skill:"Calcolare durate",levels:[1,2,3],build:(L)=>{const h=rnd(8,15),d=pick([15,30,45]);return num("misure","durata-evento","Calcolare durate",L,"Un'attività inizia alle "+String(h).padStart(2,"0")+":00 e dura "+d+" minuti. A che ora finisce? Scrivi HH:MM.",String(h+Math.floor(d/60)).padStart(2,"0")+":"+String(d%60).padStart(2,"0"),["Parti dall'ora iniziale.","Aggiungi i minuti della durata."],"L'attività termina dopo "+d+" minuti.","L'orario finale si ottiene sommando la durata all'orario iniziale.")}},
  {id:"MIS-06",area:"misure",topic:"equivalenza-multipla",skill:"Comporre unità equivalenti",levels:[2,3],build:(L)=>{const a=rnd(1,4),b=rnd(10,90);return num("misure","equivalenza-multipla","Comporre unità equivalenti",L,"Quanti centimetri sono "+a+" metri e "+b+" centimetri?",a*100+b,["Trasforma i metri in centimetri.","Aggiungi i centimetri."],"Un metro vale 100 centimetri.","Le unità composte si trasformano in un'unica unità prima di sommare.")}},
  {id:"LOG-01",area:"logica",topic:"classificazione-intruso",skill:"Classificare per proprietà",levels:[0,1],build:(L)=>{const n=2*rnd(5,9)+1;return mc("logica","classificazione-intruso","Classificare per proprietà",L,"Quale numero è l'intruso tra 2, 4, 6 e "+n+"?",String(n),["2","4","6"],["Cerca la proprietà comune ai primi tre numeri."],"I primi tre sono pari.","Il numero "+n+" è dispari, mentre gli altri sono pari.")}},
  {id:"LOG-02",area:"logica",topic:"sequenza-due-regole",skill:"Individuare regole alternate",levels:[1,2,3],build:(L)=>{const a=rnd(1,5);return gap("logica","sequenza-due-regole","Individuare regole alternate",L,"Completa la sequenza: "+a+", "+(a+3)+", "+(a+1)+", "+(a+4)+", "+(a+2)+", ___",a+5,["Osserva separatamente le posizioni dispari e pari.","Le due sequenze crescono con la stessa regola."],"La seconda, quarta e sesta posizione formano una sequenza.","La sequenza alterna due serie numeriche indipendenti.")}},
  {id:"LOG-03",area:"logica",topic:"deduzione-ordine",skill:"Ordinare informazioni",levels:[0,1,2],build:(L)=>{return mc("logica","deduzione-ordine","Ordinare informazioni",L,"Anna è più alta di Luca. Luca è più alto di Teo. Chi è il più basso?","Teo",["Anna","Luca","Non si può sapere"],["Metti in fila le persone dal più alto al più basso."],"Teo è dopo Luca nella catena.","Le due informazioni permettono di ordinare tutte e tre le persone.")}},
  {id:"LOG-04",area:"logica",topic:"vincoli-intersezione",skill:"Soddisfare più condizioni",levels:[1,2,3],build:(L)=>{const a=rnd(10,20);return mc("logica","vincoli-intersezione","Soddisfare più condizioni",L,"Quale numero è pari, maggiore di "+a+" e minore di "+(a+3)+"?",String(a%2===0?a+2:a+1),[String(a+3),String(a-1),String(a+4)],["Verifica tutte le condizioni una alla volta."],"Deve essere pari e stare nell'intervallo.","La risposta è l'unico numero pari compreso strettamente tra i due estremi.")}},
  {id:"LOG-05",area:"logica",topic:"possibilita-sistematiche",skill:"Contare possibilità",levels:[1,2,3],build:(L)=>{const a=rnd(2,4),b=rnd(2,5);return num("logica","possibilita-sistematiche","Contare possibilità",L,"Puoi scegliere una tra "+a+" magliette e uno tra "+b+" cappelli. Quanti abbinamenti diversi puoi fare?",a*b,["Per ogni maglietta puoi scegliere tutti i cappelli.","Conta senza ripetere."],"Forma "+b+" abbinamenti per ogni maglietta.","Il numero delle combinazioni è il prodotto delle possibilità indipendenti.")}},
  {id:"LOG-06",area:"logica",topic:"verita-condizione",skill:"Valutare affermazioni condizionali",levels:[1,2,3],build:(L)=>{const n=rnd(2,9);return tf("logica","verita-condizione","Valutare affermazioni condizionali",L,"Se un numero è multiplo di 2, allora "+(n*2)+" è pari.",true,["Controlla se "+(n*2)+" è divisibile per 2."],"Un multiplo di 2 è pari.","La condizione descrive correttamente un numero pari.")}},
  {id:"DAT-01",area:"dati",topic:"lettura-tabella",skill:"Leggere dati organizzati",levels:[0,1],build:(L)=>{const a=rnd(3,9),b=rnd(2,8),c=rnd(1,7);return num("dati","lettura-tabella","Leggere dati organizzati",L,"In una tabella sono registrate "+a+" preferenze per il blu, "+b+" per il rosso e "+c+" per il verde. Quante preferenze in tutto?",a+b+c,["Somma i valori delle tre categorie."],"Unisci tutte le preferenze.","Il totale si ottiene sommando le frequenze delle categorie.")}},
  {id:"DAT-02",area:"dati",topic:"confronto-frequenze",skill:"Confrontare frequenze",levels:[0,1,2],build:(L)=>{const a=rnd(5,12),b=rnd(1,4);return num("dati","confronto-frequenze","Confrontare frequenze",L,"Il gruppo A ha "+a+" voti e il gruppo B ne ha "+(a-b)+". Quanti voti di differenza?",b,["Confronta i due valori.","Calcola quanto manca."],"Sottrai il valore minore dal maggiore.","La differenza tra frequenze misura lo scarto tra categorie.")}},
  {id:"DAT-03",area:"dati",topic:"moda-categoria",skill:"Individuare la categoria più frequente",levels:[1,2,3],build:(L)=>{const a=rnd(4,9),b=rnd(2,a-1),c=rnd(1,b-1);return mc("dati","moda-categoria","Individuare la categoria più frequente",L,"Le preferenze sono: mela "+a+", pera "+b+", pesca "+c+". Quale frutto è più scelto?","Mela",["Pera","Pesca","Hanno tutti lo stesso numero"],["Confronta le frequenze."],"Cerca il valore più alto.","La categoria con frequenza maggiore è la più scelta.")}},
  {id:"DAT-04",area:"dati",topic:"dato-mancante",skill:"Ricostruire un dato",levels:[1,2,3],build:(L)=>{const a=rnd(15,35),b=rnd(4,12);return gap("dati","dato-mancante","Ricostruire un dato",L,"Tre gruppi raccolgono "+a+" oggetti in tutto. Due gruppi ne raccolgono "+b+" e "+(a-b-3)+". Il terzo ne raccoglie ___",3,["Somma i due dati conosciuti.","Sottrai la somma dal totale."],"Il totale comprende tutti e tre i gruppi.","Il dato mancante è la parte che completa il totale.")}},
  {id:"DAT-05",area:"dati",topic:"evento-casuale",skill:"Valutare possibilità intuitive",levels:[1,2,3],build:(L)=>{return mc("dati","evento-casuale","Valutare possibilità intuitive",L,"In un sacchetto ci sono 5 palline rosse e 1 blu. Quale colore è più probabile estrarre?", "Rosso",["Blu","I due colori sono ugualmente probabili","Non si può sapere"],["Confronta quanti elementi ci sono per ogni colore."],"Ci sono più palline rosse.","Un colore rappresentato da più palline ha maggiore probabilità di uscire.")}},
  {id:"DAT-06",area:"dati",topic:"domanda-statistica",skill:"Distinguere domande sui dati",levels:[0,1,2],build:(L)=>{return mc("dati","domanda-statistica","Distinguere domande sui dati",L,"Quale domanda richiede di raccogliere risposte da molte persone?","Qual è il frutto preferito della classe?",["Quanti lati ha un quadrato?","Quanto fa 7 + 5?","Quanti minuti ci sono in un'ora?"],["Una domanda statistica raccoglie risposte variabili."],"Le risposte possono essere diverse da persona a persona.","Le preferenze della classe si scoprono raccogliendo dati.")}},
  {id:"REL-01",area:"relazioni",topic:"macchina-operazione",skill:"Applicare una regola input-output",levels:[0,1],build:(L)=>{const a=rnd(2,15),b=rnd(2,6);return gap("relazioni","macchina-operazione","Applicare una regola input-output",L,"La macchina aggiunge "+b+". In ingresso entra "+a+". Quale numero esce?",a+b,["Applica la regola al numero in ingresso."],"Calcola "+a+" + "+b+".","L'uscita è il risultato della regola applicata all'ingresso.")}},
  {id:"REL-02",area:"relazioni",topic:"ricostruzione-regola",skill:"Individuare una regola da esempi",levels:[1,2,3],build:(L)=>{const k=rnd(2,5);return mc("relazioni","ricostruzione-regola","Individuare una regola da esempi",L,"La macchina trasforma 2 in "+(2*k)+" e 4 in "+(4*k)+". Quale regola usa?","Moltiplica per "+k,["Aggiungi "+k,"Moltiplica per "+(k+1),"Aggiungi "+(2*k)],["Verifica la stessa regola su entrambi gli esempi."],"Controlla quale operazione trasforma entrambi i numeri.","La regola corretta deve funzionare su tutte le coppie.")}},
  {id:"REL-03",area:"relazioni",topic:"inversione-macchina",skill:"Invertire una trasformazione",levels:[1,2,3],build:(L)=>{const a=rnd(5,20),b=rnd(2,9);return num("relazioni","inversione-macchina","Invertire una trasformazione",L,"Una macchina sottrae "+b+". In uscita leggi "+a+". Quale numero era entrato?",a+b,["Per annullare una sottrazione, aggiungi."],"Fai l'operazione inversa.","L'ingresso si ricostruisce aggiungendo ciò che la macchina ha tolto.")}},
  {id:"REL-04",area:"relazioni",topic:"coppie-correlate",skill:"Completare corrispondenze",levels:[0,1,2],build:(L)=>{const a=rnd(5,9);return gap("relazioni","coppie-correlate","Completare corrispondenze",L,"Completa la relazione: 2 → 4, 3 → 6, "+a+" → ___",a*2,["Osserva come cambia il secondo numero rispetto al primo."],"Il secondo numero è il doppio.","La regola raddoppia il numero in ingresso.")}},
  {id:"REL-05",area:"relazioni",topic:"relazione-non-univoca",skill:"Riconoscere corrispondenze multiple",levels:[2,3],build:(L)=>{return mc("relazioni","relazione-non-univoca","Riconoscere corrispondenze multiple",L,"Quale relazione può associare a uno stesso elemento più risultati?", "Una persona e i suoi hobby",["Una persona e la sua data di nascita","Un numero e il suo doppio","Un mese e il suo numero d'ordine"],["Chiediti se un elemento può avere più associazioni."],"Una persona può praticare diversi hobby.","Alcune relazioni ammettono più corrispondenze in uscita.")}},
  {id:"REL-06",area:"relazioni",topic:"regola-due-operazioni",skill:"Applicare trasformazioni in sequenza",levels:[2,3],build:(L)=>{const a=rnd(2,9),b=rnd(1,5);return num("relazioni","regola-due-operazioni","Applicare trasformazioni in sequenza",L,"Una macchina raddoppia e poi aggiunge "+b+". Se entra "+a+", cosa esce?",a*2+b,["Esegui prima il raddoppio.","Poi aggiungi "+b+"."],"Rispetta l'ordine delle due operazioni.","Una regola composta si applica seguendo la sequenza indicata.")}}
 ];

 // Catalogo ampliato: 160 modelli didattici originali, 20 per ciascuna delle 8 famiglie.
 const extraSpecs=[["CAL-07","calcolo","ordinamento-cifre","Ordinare numeri usando valore posizionale",[0,1],"order"],["CAL-08","calcolo","stima-decine","Stimare somme arrotondando alle decine",[1,2],"estimate"],["CAL-09","calcolo","errore-calcolo","Individuare e correggere un errore di calcolo",[1,2,3],"error"],["CAL-10","calcolo","complemento-decina","Completare una decina",[0,1],"complement"],["CAL-11","calcolo","confronto-operazioni","Confrontare strategie di calcolo",[2,3],"compare"],["CAL-12","calcolo","problema-operazione","Associare un'operazione a una situazione",[0,1,2],"chooseop"],["CAL-13","calcolo","invarianza-somma","Riconoscere come cambia una somma",[2,3],"invariant"],["TAB-07","tabelline","doppio-meta","Collegare doppio e metà",[0,1,2],"doublehalf"],["TAB-08","tabelline","schieramento-mancante","Ricostruire una dimensione dello schieramento",[1,2],"missingfactor"],["TAB-09","tabelline","divisione-con-resto","Interpretare una divisione con resto",[2,3],"remainder"],["TAB-10","tabelline","confronto-gruppi","Confrontare gruppi di uguale grandezza",[1,2],"comparegroups"],["TAB-11","tabelline","errore-tabellina","Individuare un errore in una tabellina",[1,2],"tableerror"],["TAB-12","tabelline","scelta-operazione","Scegliere tra moltiplicazione e divisione",[0,1,2],"chooseop"],["TAB-13","tabelline","fattori-equivalenti","Riconoscere prodotti equivalenti",[2,3],"equivalent"],["PRO-07","problemi","domanda-mancante","Formulare la domanda coerente con i dati",[0,1],"missingquestion"],["PRO-08","problemi","dati-mancanti","Individuare il dato necessario mancante",[1,2,3],"missingdata"],["PRO-09","problemi","scelta-strategia","Scegliere una strategia risolutiva",[1,2],"chooseop"],["PRO-10","problemi","controllo-risultato","Valutare la plausibilità del risultato",[1,2,3],"plausibility"],["PRO-11","problemi","problema-due-passaggi","Risolvere una situazione in due passaggi",[2,3],"twostep"],["PRO-12","problemi","confronto-risultati","Confrontare due procedure risolutive",[2,3],"compare"],["PRO-13","problemi","rappresentazione-problema","Rappresentare un problema con schema",[0,1,2],"model"],["GEO-07","geometria","proprieta-figure","Classificare figure per proprietà",[0,1],"classify"],["GEO-08","geometria","simmetria-visiva","Riconoscere una figura simmetrica",[1,2,3],"symmetry"],["GEO-09","geometria","percorso-istruzioni","Tradurre istruzioni in un percorso",[0,1,2],"path"],["GEO-10","geometria","solidi-facce","Associare solidi e superfici",[1,2],"solid"],["GEO-11","geometria","figure-composte","Comporre figure con forme semplici",[1,2,3],"compose"],["GEO-12","geometria","posizione-relativa","Descrivere posizione rispetto a riferimenti",[0,1],"position"],["GEO-13","geometria","conta-elementi-figura","Contare lati e vertici di poligoni",[0,1],"elements"],["MIS-07","misure","ordine-lunghezze","Ordinare misure espresse nella stessa unità",[0,1],"order"],["MIS-08","misure","scelta-strumento","Scegliere lo strumento di misura adatto",[0,1],"instrument"],["MIS-09","misure","confronto-capacita","Confrontare capacità in situazioni concrete",[0,1,2],"capacity"],["MIS-10","misure","lettura-calendario","Ricavare informazioni da un calendario",[0,1,2],"calendar"],["MIS-11","misure","composizione-euro","Comporre e confrontare somme in euro",[0,1,2],"money"],["MIS-12","misure","stima-massa","Stimare masse plausibili",[1,2],"mass"],["MIS-13","misure","intervallo-tempo","Calcolare intervalli temporali semplici",[1,2,3],"interval"],["LOG-07","logica","classificazione-doppio-criterio","Classificare applicando due criteri",[1,2,3],"twoCriteria"],["LOG-08","logica","sequenza-figurale","Riconoscere regolarità in sequenze figurali",[0,1,2],"pattern"],["LOG-09","logica","ordine-indizi","Ordinare elementi da indizi indiretti",[1,2,3],"deduce"],["LOG-10","logica","vero-falso-proprieta","Valutare proprietà numeriche",[0,1,2],"property"],["LOG-11","logica","vincoli-combinati","Trovare soluzioni che rispettano vincoli",[1,2,3],"constraints"],["LOG-12","logica","errore-regola","Individuare il punto in cui una regola cambia",[1,2,3],"ruleerror"],["LOG-13","logica","strategie-enumerazione","Contare possibilità senza ripetizioni",[2,3],"enumerate"],["DAT-07","dati","lettura-pittogramma","Interpretare un pittogramma",[0,1],"pictogram"],["DAT-08","dati","tabella-doppia-entrata","Leggere una tabella a doppia entrata",[1,2,3],"doubletable"],["DAT-09","dati","confronto-due-categorie","Confrontare categorie di dati",[0,1],"compare"],["DAT-10","dati","costruzione-domanda","Scegliere una domanda per raccogliere dati",[0,1,2],"survey"],["DAT-11","dati","evento-possibile-certo","Distinguere possibile, impossibile e certo",[0,1,2],"chance"],["DAT-12","dati","previsione-dati","Formulare una previsione basata sui dati",[1,2,3],"predict"],["DAT-13","dati","totale-grafico","Ricavare totale e differenza da un grafico",[1,2],"graph"],["REL-07","relazioni","regola-inversa-additiva","Ricostruire una regola additiva inversa",[1,2],"inverse"],["REL-08","relazioni","tabella-completamento","Completare una tabella di corrispondenze",[0,1,2],"table"],["REL-09","relazioni","regola-moltiplicativa","Applicare una regola moltiplicativa",[1,2],"machine"],["REL-10","relazioni","confronto-relazioni","Confrontare due regole di trasformazione",[2,3],"compare"],["REL-11","relazioni","classificazione-relazionale","Raggruppare coppie secondo una relazione",[1,2],"relationclass"],["REL-12","relazioni","errore-macchina","Individuare un'uscita errata di una macchina",[1,2,3],"ruleerror"],["REL-13","relazioni","catena-trasformazioni","Seguire una catena di trasformazioni",[2,3],"chain"]
 ,["CAL-14","calcolo","complemento-decina","Completare una decina con numeri diversi",[0],"complement"]
 ,["CAL-15","calcolo","ordinamento-numeri","Ordinare numeri a due cifre",[0],"order"]
 ,["CAL-16","calcolo","pari-dispari","Riconoscere numeri pari",[0],"property"]
 ,["TAB-14","tabelline","doppio-quantita","Calcolare il doppio come somma ripetuta",[0],"doublehalf"]
 ,["TAB-15","tabelline","schema-gruppi","Riconoscere gruppi uguali in uno schema",[0],"model"]
 ,["TAB-16","tabelline","operazione-gruppi","Scegliere l'operazione per gruppi uguali",[0],"chooseop"]
 ,["PRO-14","problemi","domanda-totale","Scegliere la domanda che richiede un totale",[0],"missingquestion"]
 ,["PRO-15","problemi","operazione-situazione","Associare una situazione all'operazione",[0],"chooseop"]
 ,["PRO-16","problemi","dato-necessario","Riconoscere il dato necessario",[0],"missingdata"]
 ,["GEO-14","geometria","classificazione-figure","Classificare figure in base ai lati",[0],"classify"]
 ,["GEO-15","geometria","posizione-relativa","Riconoscere posizioni reciproche",[0],"position"]
 ,["GEO-16","geometria","lati-e-vertici","Contare i vertici delle figure",[0],"elements"]
 ,["MIS-14","misure","strumenti-misura","Scegliere uno strumento per misurare",[0],"instrument"]
 ,["MIS-15","misure","comporre-denaro","Comporre piccole quantità di denaro",[0],"money"]
 ,["MIS-16","misure","giorni-settimane","Collegare giorni e settimane",[0],"calendar"]
 ,["LOG-14","logica","sequenza-numerica","Completare una sequenza semplice",[0],"pattern"]
 ,["LOG-15","logica","proprieta-pari","Riconoscere una proprietà dei numeri",[0],"property"]
 ,["LOG-16","logica","ordine-indizi","Ricavare un ordine da indizi",[0],"deduce"]
 ,["DAT-14","dati","domanda-indagine","Scegliere una domanda per un'indagine",[0],"survey"]
 ,["DAT-15","dati","evento-impossibile","Riconoscere un evento impossibile",[0],"chance"]
 ,["DAT-16","dati","pittogramma-semplice","Leggere un pittogramma semplice",[0],"pictogram"]
 ,["REL-14","relazioni","tabella-regola","Completare una tabella con una regola",[0],"table"]
 ,["REL-15","relazioni","macchina-inversa","Ricostruire un ingresso conoscendo l'uscita",[0],"inverse"]
 ,["REL-16","relazioni","relazione-doppio","Riconoscere una relazione di doppio",[0],"relationclass"]

 ,["CAL-17","calcolo","abaco-decine-unita","Rappresentare numeri con abaco",[0,1],"abacus"]
 ,["CAL-18","calcolo","numero-parole","Collegare cifre e parole",[0,1],"numberwords"]
 ,["CAL-19","calcolo","salti-retta","Completare salti sulla linea dei numeri",[0,1,2],"numberhops"]
 ,["CAL-20","calcolo","bilancia-uguaglianza","Mantenere in equilibrio un'uguaglianza",[1,2],"balance"]
 ,["TAB-17","tabelline","gruppi-concreti","Rappresentare moltiplicazioni con oggetti",[0,1],"arrayvisual"]
 ,["TAB-18","tabelline","distribuzione-visuale","Distribuire oggetti in parti uguali",[0,1,2],"sharevisual"]
 ,["TAB-19","tabelline","area-schieramento","Calcolare il totale da uno schieramento",[1,2],"arrayproduct"]
 ,["TAB-20","tabelline","divisione-inversa","Collegare moltiplicazione e divisione",[1,2],"divisionfamily"]
 ,["PRO-17","problemi","schema-parti-totale","Rappresentare un problema con parti e totale",[0,1],"barproblem"]
 ,["PRO-18","problemi","sequenza-azioni","Ordinare le azioni di un problema",[0,1,2],"actionorder"]
 ,["PRO-19","problemi","selezione-dati","Selezionare i dati utili in un problema",[1,2],"dataselect"]
 ,["PRO-20","problemi","confronto-strategie","Confrontare strategie per risolvere un problema",[1,2],"strategycompare"]
 ,["GEO-17","geometria","linee-geometriche","Riconoscere linee rette e curve",[0,1],"linetypes"]
 ,["GEO-18","geometria","perimetro-quadretti","Misurare contorni su una griglia",[0,1,2],"perimetergrid"]
 ,["GEO-19","geometria","composizione-tangram","Comporre figure con forme semplici",[0,1,2],"tangram"]
 ,["GEO-20","geometria","coordinate-griglia","Localizzare caselle su una griglia",[0,1],"coordinategrid"]
 ,["MIS-17","misure","bilancia-pesi","Confrontare masse con una bilancia",[0,1],"balance"]
 ,["MIS-18","misure","capacita-contenitori","Confrontare capacità di contenitori",[0,1],"capacityvisual"]
 ,["MIS-19","misure","calendario-settimana","Leggere giorni e settimane su un calendario",[0,1],"calendarvisual"]
 ,["MIS-20","misure","pagamento-monete","Comporre un prezzo con monete diverse",[0,1,2],"coinvisual"]
 ,["LOG-17","logica","insiemi-venn","Classificare oggetti secondo due proprietà",[0,1,2],"venn"]
 ,["LOG-18","logica","pattern-figure","Completare sequenze di figure",[0,1],"shapePattern"]
 ,["LOG-19","logica","griglia-logica","Risolvere indizi su una griglia",[1,2],"logicgrid"]
 ,["LOG-20","logica","percorso-codificato","Seguire e correggere un percorso di istruzioni",[0,1,2],"routecode"]
 ,["DAT-17","dati","conteggio-tacche","Raccogliere dati con segni di conteggio",[0,1],"tally"]
 ,["DAT-18","dati","tabella-doppia-visuale","Leggere una tabella a doppia entrata visuale",[0,1,2],"datamatrix"]
 ,["DAT-19","dati","grafico-costruzione","Rappresentare dati in un grafico",[0,1,2],"chartbuild"]
 ,["DAT-20","dati","probabilita-sacchetto","Confrontare eventi possibili in un sacchetto",[0,1,2],"chancevisual"]
 ,["REL-17","relazioni","tabella-ingresso-uscita","Completare una tabella ingresso-uscita",[0,1,2],"mappingtable"]
 ,["REL-18","relazioni","macchina-a-due-passi","Seguire due regole in sequenza",[1,2],"doublemachine"]
 ,["REL-19","relazioni","coppie-relazione","Collegare elementi secondo una regola",[0,1],"pairrelation"]
 ,["REL-20","relazioni","macchina-inversa-visuale","Ricostruire il numero di partenza",[1,2],"inversevisual"]

 ,["CAL-21","calcolo","catena-operazioni","Eseguire una catena di operazioni in sequenza",[0,1,2],"operationchain"]
 ,["CAL-22","calcolo","numerazione-regressiva","Completare una numerazione all'indietro",[0,1,2],"countback"]
 ,["TAB-21","tabelline","gruppi-di-tre","Rappresentare gruppi di tre con una moltiplicazione",[0,1,2],"trios"]
 ,["TAB-22","tabelline","confronto-distribuzione","Confrontare due modi di distribuire una quantità",[1,2],"distributioncompare"]
 ,["PRO-21","problemi","domanda-operazione","Scegliere la domanda coerente con un'operazione",[0,1,2],"matchquestion"]
 ,["PRO-22","problemi","dato-indispensabile","Capire quale dato manca per rispondere",[1,2,3],"enoughdata"]
 ,["GEO-21","geometria","percorso-con-svolte","Seguire un percorso codificato con cambi di direzione",[0,1,2],"codedroute"]
 ,["GEO-22","geometria","orientamento-linee","Distinguere linee verticali, orizzontali e oblique",[0,1],"lineorientation"]
 ,["MIS-21","misure","orologio-orario","Leggere un orario su un orologio analogico",[0,1,2],"analogclock"]
 ,["MIS-22","misure","resto-compravendita","Calcolare il resto in una compravendita",[1,2],"change"]
 ,["LOG-21","logica","regola-sequenza","Riconoscere l'operatore di una sequenza",[0,1,2],"sequenceoperator"]
 ,["LOG-22","logica","indovinello-numerico","Risolvere un indovinello usando più indizi",[1,2,3],"numberriddle"]
 ,["DAT-21","dati","pittogramma-scala","Leggere un pittogramma con simbolo di valore variabile",[0,1,2],"pictogramscale"]
 ,["DAT-22","dati","confronto-grafico","Confrontare categorie in un grafico",[1,2],"chartreason"]
 ,["REL-21","relazioni","freccia-operazione","Applicare una regola rappresentata da una freccia",[0,1,2],"arrowrule"]
 ,["REL-22","relazioni","scoprire-regola","Scoprire una regola da più coppie di esempi",[1,2,3],"hiddenrule"]

];
 function buildExtraModel(m,L){
  let a,b,c,n,answer,wrong,prompt,steps,hint,explanation;
  switch(m.kind){
   case "order": {const vals=[];while(vals.length<3){const n=rnd(12,99);if(!vals.includes(n))vals.push(n);}const sorted=[...vals].sort((x,y)=>x-y);if(vals.every((n,i)=>n===sorted[i]))[vals[0],vals[1]]=[vals[1],vals[0]];return order(m.area,m.topic,m.skill,L,"Metti in ordine dal più piccolo al più grande questi numeri: "+vals.join(", "),vals.map(String),sorted.map(String),["Confronta prima le decine.","Se le decine coincidono, confronta le unità."],"Parti dal numero più piccolo.","L'ordine crescente procede dal valore minore al maggiore.");}
   case "estimate": {a=rnd(21,79);b=rnd(11,39);answer=Math.round((Math.round(a/10)*10+Math.round(b/10)*10)/10)*10;return mc(m.area,m.topic,m.skill,L,"Stima "+a+" + "+b+" arrotondando ciascun addendo alla decina più vicina.",answer,[answer-10,answer+10,a+b],["Arrotonda entrambi gli addendi.","Somma le decine."],"Non serve il risultato esatto: cerca la decina più vicina.","La stima si ottiene arrotondando i numeri prima di sommarli.");}
   case "error": {a=rnd(12,39);b=rnd(10,29);return mc(m.area,m.topic,m.skill,L,"Un alunno scrive: "+a+" + "+b+" = "+(a+b+1)+". Qual è il risultato corretto?",a+b,[a+b-1,a+b+2,a+b+10],["Ricalcola l'operazione senza seguire il risultato proposto."],"Somma prima le unità e poi le decine.","Il risultato va verificato con il calcolo, non accettato perché scritto.");}
   case "complement": {a=rnd(1,9);return gap(m.area,m.topic,m.skill,L,"Quanto manca a "+(a*10- a)+" per arrivare a "+(a*10)+"?",a,["Confronta i due numeri.","Calcola la differenza."],"Completa la decina successiva.","Il complemento è la quantità necessaria per raggiungere la decina.");}
   case "compare": {a=rnd(3,9);b=rnd(3,9);return mc(m.area,m.topic,m.skill,L,"Quale affermazione è vera per "+a+" × "+b+" e "+b+" × "+a+"?", "Hanno lo stesso risultato",["Il primo è sempre maggiore","Il secondo è sempre maggiore","I risultati sono sempre diversi"],["Confronta i fattori scambiando l'ordine."],"Ricorda la proprietà commutativa.","Scambiare l'ordine dei fattori non cambia il prodotto.");}
   case "chooseop": {
    if(m.area==="tabelline"){a=rnd(3,9);b=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"Ci sono "+a+" scatole con "+b+" matite in ciascuna. Quale operazione trovi il totale?","Moltiplicazione",["Addizione di numeri diversi","Sottrazione","Divisione"],["Ci sono gruppi con lo stesso numero di oggetti."],"Conta gruppi uguali.","La moltiplicazione trova il totale di gruppi uguali.");}
    if(m.area==="calcolo"){a=rnd(12,35);b=rnd(3,12);const add=Math.random()<.5;return mc(m.area,m.topic,m.skill,L,add?"Nel cesto ci sono "+a+" mele. Ne aggiungono "+b+". Quale operazione serve per trovare il totale?":"Nel cesto ci sono "+a+" mele. Ne prendono "+b+". Quale operazione serve per trovare quante ne restano?",add?"Addizione":"Sottrazione",add?["Sottrazione","Moltiplicazione","Divisione"]:["Addizione","Moltiplicazione","Divisione"],["Capisci se la quantità aumenta o diminuisce."],"Le mele vengono aggiunte oppure tolte?","L'addizione unisce quantità; la sottrazione toglie una parte.");}
    a=rnd(8,24);b=rnd(3,Math.min(9,a-1));const mode=pick(["add","sub","diff"]);const prompt=mode==="add"?"In biblioteca ci sono "+a+" libri. Ne arrivano altri "+b+". Quale operazione trovi il totale?":mode==="sub"?"In biblioteca ci sono "+a+" libri. "+b+" vengono prestati. Quale operazione trovi quanti ne restano?":"Uno scaffale ha "+a+" libri e un altro "+(a-b)+". Quale operazione trovi quanti libri in più ci sono nel primo?";
    return mc(m.area,m.topic,m.skill,L,prompt,mode==="add"?"Addizione":"Sottrazione",mode==="add"?["Sottrazione","Moltiplicazione","Divisione"]:["Addizione","Moltiplicazione","Divisione"],["Leggi che cosa succede alle quantità."],"Devi unire, togliere o confrontare?","Scegli l'operazione in base alla domanda e a come cambiano le quantità.");
   }
   case "invariant": {a=rnd(10,50);b=rnd(2,9);return tf(m.area,m.topic,m.skill,L,"Se aumenti un addendo di "+b+" e diminuisci l'altro di "+b+", la somma resta uguale.",true,["Prova con una somma semplice.","Confronta l'aumento e la diminuzione."],"Le due variazioni si compensano.","Aggiungere e togliere la stessa quantità a due addendi conserva la somma.");}
   case "doublehalf": {a=rnd(2,20);return num(m.area,m.topic,m.skill,L,"Qual è il doppio di "+a+"?",a*2,["Aggiungi il numero a se stesso."],"Calcola "+a+" + "+a+".","Il doppio è due volte la stessa quantità.");}
   case "missingfactor": {a=rnd(2,9);b=rnd(2,9);return gap(m.area,m.topic,m.skill,L,a+" righe hanno "+(a*b)+" elementi in tutto. Quanti elementi ci sono in ogni riga?",b,["Distribuisci il totale in "+a+" righe uguali."],"Cerca il numero che moltiplicato per "+a+" dà "+(a*b)+".","Il fattore mancante si trova dividendo il totale per il numero di righe.");}
   case "remainder": {a=rnd(3,8);b=rnd(2,6);n=a*b+rnd(1,b-1);return num(m.area,m.topic,m.skill,L,"Con "+n+" oggetti formi gruppi completi da "+b+". Quanti ne restano?",n%b,["Forma tutti i gruppi completi possibili."],"Conta gli oggetti che non completano un altro gruppo.","Il resto è la quantità che rimane dopo aver formato gruppi completi.");}
   case "comparegroups": {a=rnd(3,8);b=rnd(2,7);c=rnd(2,7);return num(m.area,m.topic,m.skill,L,"Il gruppo A contiene "+a+" sacchetti da "+b+" oggetti. Il gruppo B contiene "+a+" sacchetti da "+c+". Quanti oggetti di differenza ci sono?",a*Math.abs(b-c),["Calcola il totale di ciascun gruppo."],"Confronta "+a+" gruppi da "+b+" con "+a+" gruppi da "+c+".","La differenza tra i totali è il numero richiesto.");}
   case "equivalent": {a=rnd(2,8);b=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"Quale moltiplicazione ha lo stesso risultato di "+a+" × "+b+"?",b+" × "+a,[a+" × "+(b+1),(a+1)+" × "+b,(a+1)+" × "+(b+1)],["Puoi scambiare l'ordine dei fattori."],"La proprietà commutativa permette di invertire i fattori.","I due prodotti sono equivalenti perché hanno gli stessi fattori.");}
   case "tableerror": {a=rnd(2,9);b=rnd(2,9);return mc(m.area,m.topic,m.skill,L,"Quale uguaglianza è sbagliata?",a+" × "+b+" = "+(a*b+1),[a+" × "+b+" = "+(a*b),a+" × "+(b+1)+" = "+(a*(b+1)),(a+1)+" × "+b+" = "+((a+1)*b)],["Verifica ogni prodotto."],"Moltiplica i due fattori e confronta il risultato.","L'uguaglianza è falsa se il prodotto non corrisponde al calcolo.");}
   case "missingquestion": {a=rnd(5,18);b=rnd(4,12);return mc(m.area,m.topic,m.skill,L,"Nel cestino ci sono "+a+" mele e "+b+" pere. Quale domanda si può risolvere sommando?", "Quanti frutti ci sono in tutto?",["Quante mele in più ci sono?","Quante pere mancano per avere tante pere quante mele?","Quante mele restano dopo averne mangiate?"],["La somma unisce le due quantità."],"Cerca una domanda che chieda il totale.","La domanda sul totale richiede di sommare le due categorie.");}
   case "missingdata": {a=rnd(10,30);return mc(m.area,m.topic,m.skill,L,"Vuoi sapere quanto costa comprare 3 quaderni uguali. Quale dato manca?", "Il prezzo di un quaderno",["Il colore della copertina","Il nome del negozio","Il numero di pagine"],["Individua quali informazioni servono per calcolare il costo."],"Per trovare il costo totale serve il prezzo unitario.","Il costo totale dipende dal prezzo di un quaderno e dalla quantità.");}

   case "plausibility": {a=rnd(3,8);return mc(m.area,m.topic,m.skill,L,"Una classe di "+a+" bambini riceve 2 matite ciascuno. Quale risultato è plausibile?",String(a*2),[String(a+2),String(a-2),String(a*2+20)],["Ogni bambino riceve due matite."],"Il totale deve essere il doppio del numero di bambini.","La stima deve rispettare il contesto e la quantità per persona.");}
   case "twostep": {a=rnd(15,40);b=rnd(4,10);c=rnd(3,9);return prob(m.area,m.topic,m.skill,L,"In una scatola ci sono "+a+" matite. Ne aggiungono "+b+" e poi ne tolgono "+c+". Quante matite restano?",a+b-c,["Aggiungi prima le matite nuove.","Poi togli quelle prelevate."],"Segui le azioni nell'ordine del testo.","Le variazioni successive vanno applicate nell'ordine in cui avvengono.");}
   case "model": {a=rnd(3,9);b=rnd(2,7);return mc(m.area,m.topic,m.skill,L,"Quale schema rappresenta "+a+" gruppi da "+b+" oggetti?",a+" × "+b,[a+" + "+b,a+" − "+b,b+" − "+a],["Cerca gruppi tutti della stessa grandezza."],"Gruppi uguali si rappresentano con una moltiplicazione.","La moltiplicazione rappresenta il numero di gruppi per la quantità in ciascun gruppo.");}
   case "classify": {return mc(m.area,m.topic,m.skill,L,"Quale figura ha sempre quattro lati?", "Quadrilatero",["Triangolo","Pentagono","Esagono"],["Collega il nome al numero dei lati."],"Il prefisso quadri- richiama il numero quattro.","Un quadrilatero è un poligono con quattro lati.");}
   case "symmetry": {return tf(m.area,m.topic,m.skill,L,"Una figura può essere divisa in due parti speculari da un asse di simmetria.",true,["Immagina di piegare la figura lungo l'asse."],"Le due parti devono sovrapporsi.","Un asse di simmetria divide una figura in due parti speculari.");}
   case "path": {a=rnd(1,4);b=rnd(1,4);return num(m.area,m.topic,m.skill,L,"Parti da una casella. Avanza "+a+(a===1?" casella":" caselle")+" e poi altre "+b+(b===1?" casella":" caselle")+". Quante caselle percorri in tutto?",a+b,["Somma i due tratti del percorso."],"Unisci i due spostamenti nella stessa direzione.","La lunghezza del percorso è la somma dei tratti.");}
   case "solid": {return mc(m.area,m.topic,m.skill,L,"Quale solido ha una superficie curva e due basi circolari?", "Cilindro",["Cubo","Piramide","Sfera"],["Pensa alla forma di una lattina."],"Le due basi sono cerchi.","Il cilindro ha due basi circolari e una superficie laterale curva.");}
   case "compose": {a=rnd(2,5);return num(m.area,m.topic,m.skill,L,"Una figura è formata da "+a+" quadrati uguali separati. Quanti quadrati la compongono?",a,["Conta le unità quadrate."],"Ogni tassello è un quadrato.","La composizione si descrive contando le figure elementari.");}
   case "position": {const d=pick(["sopra","sotto","a destra","a sinistra"]);const op={"sopra":"sotto","sotto":"sopra","a destra":"a sinistra","a sinistra":"a destra"};return mc(m.area,m.topic,m.skill,L,"Se un oggetto è "+d+" rispetto a un altro, dove si trova il secondo rispetto al primo?",op[d],[d,"davanti","dietro"],["Inverti il punto di vista."],"Scambia i due oggetti e ribalta la relazione.","Le relazioni spaziali dipendono dal riferimento e dal punto di vista.");}
   case "elements": {const n=rnd(3,6),names={3:"triangolo",4:"quadrilatero",5:"pentagono",6:"esagono"};return num(m.area,m.topic,m.skill,L,"Quanti vertici ha un "+names[n]+"?",n,["Conta gli angoli."],"Ogni vertice è un punto in cui si incontrano due lati.","Il numero dei vertici di un poligono coincide con il numero dei lati.");}
   case "instrument": {return mc(m.area,m.topic,m.skill,L,"Quale strumento useresti per misurare la lunghezza di un banco?", "Metro",["Bilancia","Orologio","Termometro"],["Individua la grandezza da misurare."],"Devi misurare una lunghezza.","Il metro è uno strumento adatto a misurare lunghezze.");}
   case "capacity": {a=rnd(1,5);b=rnd(1,5);const smaller=a===1?"1 litro":a+" litri",millilitres=b===1?"1 millilitro":b+" millilitri";return mc(m.area,m.topic,m.skill,L,"Quale contenitore può contenere più acqua?",(a+1)+" litri",[smaller,millilitres,"Un cucchiaino"],["Confronta le capacità nella stessa unità."],"Un litro è molto più di un millilitro.","La capacità indica quanto liquido può contenere un recipiente.");}
   case "calendar": {a=rnd(1,4);return num(m.area,m.topic,m.skill,L,"Una settimana ha 7 giorni. Quanti giorni ci sono in "+a+" "+(a===1?"settimana":"settimane")+"?",a*7,["Moltiplica i giorni di una settimana per il numero di settimane."],"Conta 7 giorni per ogni settimana.","Una settimana contiene sette giorni.");}
   case "money": {a=rnd(1,5);b=rnd(1,9);const plural2=a===1?"moneta":"monete",plural1=b===1?"moneta":"monete";return num(m.area,m.topic,m.skill,L,"Quanto valgono "+a+" "+plural2+" da 2 euro e "+b+" "+plural1+" da 1 euro?",2*a+b,["Calcola separatamente i due gruppi di monete."],"Somma i valori delle monete.","Il valore totale è la somma dei valori di ogni moneta.");}
   case "mass": {return mc(m.area,m.topic,m.skill,L,"Quale massa è più plausibile per un sacchetto di mele?", "2 kg",["2 g","200 kg","2 tonnellate"],["Immagina di sollevare il sacchetto."],"Un sacchetto di mele pesa più di pochi grammi ma molto meno di una persona.","La stima plausibile deve essere coerente con l'oggetto.");}
   case "interval": {a=rnd(8,11);b=pick([15,30,45]);const endHour=a+(b===45?0:0),endMinute=b;return num(m.area,m.topic,m.skill,L,"L'attività inizia alle "+String(a).padStart(2,"0")+":00 e finisce alle "+String(endHour).padStart(2,"0")+":"+String(endMinute).padStart(2,"0")+". Quanti minuti dura?",b,["Parti dall'ora di inizio e conta i minuti fino all'ora di fine."],"Conta i minuti tra l'ora di inizio e quella di fine.","La durata è il tempo che passa tra l'inizio e la fine.");}
   case "twoCriteria": {a=rnd(10,30);return mc(m.area,m.topic,m.skill,L,"Quale numero è pari, maggiore di "+a+" e minore di "+(a+3)+"?",String(a%2===0?a+2:a+1),[String(a+3),String(a-1),String(a+4)],["Controlla entrambe le proprietà."],"Deve essere pari e compreso tra i due estremi.","La risposta è l'unico numero pari nell'intervallo indicato.");}
   case "pattern": {a=rnd(1,8);return gap(m.area,m.topic,m.skill,L,"Completa la sequenza: "+a+", "+(a+2)+", "+(a+4)+", ___",a+6,["Osserva quanto aumenta ogni termine."],"Aggiungi sempre 2.","La regola della sequenza è aggiungere due.");}
   case "deduce": {return mc(m.area,m.topic,m.skill,L,"Marta arriva prima di Luca. Luca arriva prima di Sara. Chi arriva per ultimo?", "Sara",["Marta","Luca","Non si può sapere"],["Metti in ordine le tre persone."],"Sara viene dopo Luca.","La catena di confronti permette di individuare l'ultima persona.");}
   case "property": {a=rnd(2,9);return tf(m.area,m.topic,m.skill,L,"Il numero "+(a*2)+" è pari.",true,["Un numero pari è divisibile in due gruppi uguali."],"Termina con una cifra pari.","Il numero è pari perché è un multiplo di due.");}
   case "constraints": {a=rnd(10,30);return mc(m.area,m.topic,m.skill,L,"Quale numero è maggiore di "+a+", minore di "+(a+3)+" e pari?",String(a%2===0?a+2:a+1),[String(a+3),String(a-1),String(a+4)],["Controlla prima l'intervallo, poi la parità."],"Deve rispettare tutti e tre i vincoli.","La risposta è l'unico numero pari compreso strettamente tra gli estremi.");}
   case "ruleerror": {a=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"La regola è aggiungere "+a+". Quale passaggio è sbagliato?", "4 → "+(4+a+1),["1 → "+(1+a),"2 → "+(2+a),"3 → "+(3+a)],["Applica la stessa regola a ogni ingresso."],"Controlla se l'uscita è davvero "+a+" in più.","Un passaggio è errato se non rispetta la regola dichiarata.");}
   case "enumerate": {a=rnd(2,4);b=rnd(2,4);return num(m.area,m.topic,m.skill,L,"Con "+a+" magliette e "+b+" pantaloni, quanti abbinamenti diversi puoi formare?",a*b,["Per ogni maglietta abbina tutti i pantaloni."],"Costruisci gli abbinamenti senza saltarne." ,"Ogni maglietta si può associare a ciascun pantalone.");}
   case "pictogram": {a=rnd(2,6);b=rnd(1,5);return num(m.area,m.topic,m.skill,L,"In un pittogramma ogni simbolo vale 2 voti. Ci sono "+a+" simboli per il blu e "+b+" per il rosso. Quanti voti ha il blu?",a*2,["Moltiplica i simboli per il valore di ciascuno."],"Ogni simbolo rappresenta due voti.","Il totale rappresentato è il numero dei simboli moltiplicato per il valore unitario.");}
   case "doubletable": {a=rnd(2,5);b=rnd(2,5);return num(m.area,m.topic,m.skill,L,"In una tabella ogni riga ha "+a+" bambini e ci sono "+b+" righe. Quanti bambini sono in tutto?",a*b,["Interpreta righe e quantità per riga."],"Conta gruppi uguali.","Il totale è il prodotto delle righe per i bambini in ogni riga.");}
   case "survey": {return mc(m.area,m.topic,m.skill,L,"Quale domanda è adatta a un'indagine sulle merende preferite?", "Quale merenda scegli più spesso?",["Quanto fa 8 + 5?","Quanti lati ha un triangolo?","Che ora è?"],["Le risposte devono raccogliere preferenze."],"Una buona domanda permette risposte diverse dalle persone.","Un'indagine raccoglie dati su una caratteristica o preferenza.");}
   case "chance": {return mc(m.area,m.topic,m.skill,L,"In una scatola ci sono solo palline rosse. Estrarre una pallina blu è...", "Impossibile",["Certo","Possibile","Ugualmente probabile"],["Controlla quali palline sono presenti."],"Non c'è nessuna pallina blu.","Un evento impossibile non può verificarsi nelle condizioni descritte.");}
   case "predict": {a=rnd(4,10);b=rnd(1,3);return mc(m.area,m.topic,m.skill,L,"In tre giorni il parco ha avuto "+a+", "+(a+b)+" e "+(a+2*b)+" visitatori. Se la regolarità continua, quale numero segue?",String(a+3*b),[String(a+2*b),String(a+3*b+2),String(a+b+1)],["Osserva come cambiano i dati da un giorno al successivo."],"La quantità aumenta ogni giorno di "+b+".","La previsione segue la regolarità osservata, ma non garantisce il dato reale.");}
   case "graph": {a=rnd(5,12);b=rnd(2,Math.min(8,a-1));return num(m.area,m.topic,m.skill,L,"Un grafico mostra "+a+" preferenze per il calcio e "+b+" per il nuoto. Quante preferenze in più ha il calcio?",a-b,["Confronta i due valori."],"Sottrai le preferenze del nuoto da quelle del calcio.","Il calcio ha più preferenze; la differenza è "+a+" − "+b+".");}
   case "inverse": {a=rnd(3,9);b=rnd(2,8);return gap(m.area,m.topic,m.skill,L,"Una macchina aggiunge "+b+". In uscita leggi "+(a+b)+". Quale numero è entrato?",a,["Annulla l'addizione con l'operazione inversa."],"Sottrai "+b+" dall'uscita.","L'ingresso si ottiene togliendo l'incremento.");}
   case "table": {a=rnd(2,6);b=rnd(1,4);c=b+rnd(1,3);const d=c+rnd(1,3);return gap(m.area,m.topic,m.skill,L,"Regola: aggiungi "+a+". Ingresso "+b+" → "+(b+a)+"; ingresso "+c+" → "+(c+a)+"; ingresso "+d+" → ___",d+a,["Applica la stessa regola a ogni ingresso."],"Aggiungi "+a+" al numero in ingresso.","L'uscita si ottiene aumentando ogni ingresso della stessa quantità.");}
   case "machine": {a=rnd(2,8);b=rnd(2,5);return num(m.area,m.topic,m.skill,L,"Una macchina moltiplica per "+b+". Se entra "+a+", quale numero esce?",a*b,["Applica la moltiplicazione indicata."],"Calcola "+a+" × "+b+".","L'uscita è il prodotto tra ingresso e fattore.");}
   case "classify": {return mc(m.area,m.topic,m.skill,L,"Quale coppia rispetta la relazione 'il secondo numero è il doppio del primo'?", "4 → 8",["3 → 5","5 → 8","6 → 10"],["Controlla il rapporto tra i due numeri."],"Raddoppiare significa moltiplicare per due.","Solo la coppia 4 e 8 rispetta la relazione.");}
   case "relationclass": {return mc(m.area,m.topic,m.skill,L,"Quale coppia rispetta la relazione: il secondo numero è il doppio del primo?","4 → 8",["3 → 5","5 → 8","6 → 10"],["Calcola il doppio del primo numero."],"Il secondo valore deve essere due volte il primo.","Solo la coppia 4 → 8 soddisfa la relazione.");}
   case "chain": {a=rnd(2,8);b=rnd(1,5);return num(m.area,m.topic,m.skill,L,"Una macchina aggiunge "+b+" e poi raddoppia. Se entra "+a+", cosa esce?",(a+b)*2,["Esegui prima l'addizione."],"Dopo aver aggiunto "+b+", raddoppia il risultato.","Le trasformazioni in sequenza vanno applicate nell'ordine dichiarato.");}

   case "abacus": {a=rnd(2,9);b=rnd(0,9);n=a*10+b;return num(m.area,m.topic,m.skill,L,"Sull'abaco ci sono "+a+" decine e "+b+" unità. Quale numero rappresentano?",n,["Conta prima le decine, poi le unità."],"Ogni pallina nella colonna delle decine vale dieci.","L'abaco mostra il valore delle cifre in base dieci.");}
   case "numberwords": {const map={21:"ventuno",22:"ventidue",23:"ventitré",24:"ventiquattro",25:"venticinque",26:"ventisei",27:"ventisette",28:"ventotto",29:"ventinove",31:"trentuno",32:"trentadue",33:"trentatré",34:"trentaquattro",35:"trentacinque",36:"trentasei",37:"trentasette",38:"trentotto",39:"trentanove",41:"quarantuno",42:"quarantadue",43:"quarantatré",44:"quarantaquattro",45:"quarantacinque",46:"quarantasei",47:"quarantasette",48:"quarantotto",49:"quarantanove",51:"cinquantuno",52:"cinquantadue",53:"cinquantatré",54:"cinquantaquattro",55:"cinquantacinque",56:"cinquantasei",57:"cinquantasette",58:"cinquantotto",59:"cinquantanove",61:"sessantuno",62:"sessantadue",63:"sessantatré",64:"sessantaquattro",65:"sessantacinque",66:"sessantasei",67:"sessantasette",68:"sessantotto",69:"sessantanove"};a=pick(Object.keys(map).map(Number));return mc(m.area,m.topic,m.skill,L,"Quale numero corrisponde alla parola "+map[a]+"?",a,[a+1,a-1,a+10],["Leggi la decina e poi le unità."],"La parola indica prima le decine e poi le unità.","La scrittura in cifre rappresenta il numero espresso in parole.");}
   case "numberhops": {a=rnd(10,45);b=rnd(2,5);c=rnd(2,4);return gap(m.area,m.topic,m.skill,L,"Sulla linea parti da "+a+". Fai "+c+" salti in avanti di "+b+". Dove arrivi?",a+b*c,["Ogni salto aggiunge "+b+"."],"Aggiungi "+b+" per "+c+" volte.","La posizione finale si ottiene sommando tutti i salti.");}
   case "balance": {if(m.area==="misure"){a=rnd(2,8);b=rnd(1,8);return mc(m.area,m.topic,m.skill,L,"La bilancia mostra "+a+" cubetti uguali sul piatto A e "+b+" sul piatto B. Quale piatto è più pesante?",a>b?"Piatto A":b>a?"Piatto B":"Pesano uguale",["Piatto A","Piatto B","Pesano uguale"].filter(x=>x!==(a>b?"Piatto A":b>a?"Piatto B":"Pesano uguale")),["Confronta il numero di cubetti uguali."],"Più cubetti uguali indicano una massa maggiore.","La bilancia confronta le masse dei due piatti.");}a=rnd(4,18);b=rnd(2,9);return gap(m.area,m.topic,m.skill,L,"La bilancia è in equilibrio: "+a+" + ___ = "+(a+b)+". Quale numero manca?",b,["I due piatti devono avere lo stesso valore."],"Quanto manca a "+a+" per arrivare a "+(a+b)+"?","Un'uguaglianza è in equilibrio quando i due lati hanno lo stesso valore.");}
   case "arrayvisual": {a=rnd(2,6);b=rnd(2,5);return num(m.area,m.topic,m.skill,L,"Ci sono "+a+" file con "+b+" bottoni in ogni fila. Quanti bottoni vedi?",a*b,["Conta per file uguali."],"Moltiplica il numero delle file per i bottoni in ogni fila.","Lo schieramento rappresenta gruppi uguali.");}
   case "sharevisual": {a=rnd(2,5);b=rnd(2,6);return num(m.area,m.topic,m.skill,L,"Dividi "+(a*b)+" biscotti in "+a+" piatti uguali. Quanti biscotti metti in ogni piatto?",b,["Distribuisci un biscotto alla volta in ogni piatto."],"Dividi il totale per il numero dei piatti.","La divisione ripartisce una quantità in parti uguali.");}
   case "arrayproduct": {a=rnd(2,7);b=rnd(2,7);return num(m.area,m.topic,m.skill,L,"Uno schieramento ha "+a+" righe e "+b+" colonne. Quante caselle contiene?",a*b,["Conta le caselle di una riga e ripeti per ogni riga."],"Calcola "+a+" gruppi da "+b+".","Il prodotto corrisponde al numero totale di caselle.");}
   case "divisionfamily": {a=rnd(2,9);b=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"Se "+a+" × "+b+" = "+(a*b)+", quale divisione è corretta?",(a*b)+" ÷ "+a+" = "+b,[(a*b)+" ÷ "+b+" = "+(a+1),a+" ÷ "+b+" = "+(a*b),a+" × "+b+" = "+(a+b+1)],["Moltiplicazione e divisione sono operazioni collegate."],"Dividi il prodotto per uno dei fattori.","La divisione permette di ritrovare il fattore mancante.");}
   case "barproblem": {a=rnd(8,24);b=rnd(4,15);return num(m.area,m.topic,m.skill,L,"Nel parco ci sono "+a+" bambini e arrivano altri "+b+". Quanti bambini ci sono ora?",a+b,["Disegna una barra per i bambini già presenti e una per quelli arrivati."],"Unisci le due parti.","Il totale è formato dalla quantità iniziale e da quella aggiunta.");}
   case "actionorder": {a=rnd(3,8);b=rnd(2,6);return mc(m.area,m.topic,m.skill,L,"Per preparare "+a+" sacchetti con "+b+" caramelle ciascuno, che cosa fai per prima cosa?","Conto "+a+" sacchetti",["Distribuisco le caramelle avanzate","Conto le caramelle senza sapere quanti sacchetti servono","Sommo numeri a caso"],["Leggi il testo nell'ordine delle azioni."],"Prima prepara il numero giusto di sacchetti.","La soluzione segue i passaggi necessari nell'ordine corretto.");}
   case "dataselect": {a=rnd(3,8);b=rnd(2,7);return mc(m.area,m.topic,m.skill,L,"Per sapere quanti libri ci sono su "+a+" scaffali con "+b+" libri ciascuno, quali dati usi?","Numero di scaffali e libri per scaffale",["Colore degli scaffali","Altezza della porta","Giorno della settimana"],["Scegli solo le informazioni che servono alla domanda."],"Ti servono il numero degli scaffali e i libri su ciascuno.","I dati pertinenti sono quelli necessari per calcolare il totale.");}
   case "strategycompare": {a=rnd(12,30);b=rnd(11,19);return mc(m.area,m.topic,m.skill,L,"Per calcolare "+a+" + "+b+", quale strategia è corretta?","Scompongo "+b+" in decine e unità",["Tolgo "+b+" da "+a,"Divido "+a+" per "+b,"Moltiplico "+a+" per "+b],["Puoi aggiungere prima le decine e poi le unità."],"La strategia deve mantenere l'addizione richiesta.","Una strategia corretta porta allo stesso risultato dell'operazione.");}
   case "linetypes": {return mc(m.area,m.topic,m.skill,L,"Quale linea non cambia direzione e non è curva?","Linea retta",["Linea curva","Linea spezzata","Cerchio"],["Osserva se la linea è dritta o cambia direzione."],"Una retta non è curva e non presenta pieghe.","Le linee si distinguono in rette, curve e spezzate.");}
   case "perimetergrid": {a=rnd(2,5);b=rnd(2,4);return num(m.area,m.topic,m.skill,L,"Un rettangolo sulla griglia è largo "+a+" quadretti e lungo "+b+". Quanti quadretti servono per fare tutto il contorno?",2*(a+b),["Somma i quattro lati."],"Conta due lati lunghi e due lati corti.","Il contorno si misura sommando le lunghezze dei lati.");}
   case "tangram": {a=rnd(2,5);return num(m.area,m.topic,m.skill,L,"Un aquilone è formato da 2 triangoli piccoli e "+a+" triangoli grandi. Quanti triangoli ci sono in tutto?",a+2,["Ogni parte è un triangolo."],"Conta le forme che compongono la figura.","Una figura composta si può descrivere contando le sue parti.");}
   case "coordinategrid": {a=rnd(1,5);b=rnd(1,5);return mc(m.area,m.topic,m.skill,L,"Su una griglia, il punto è nella colonna "+a+" e nella riga "+b+". Quale coppia lo indica?","("+a+"; "+b+")",["("+b+"; "+a+")","("+a+"; "+(b+1)+")","("+(a+1)+"; "+b+")"],["Leggi prima la colonna e poi la riga."],"La prima coordinata indica la colonna, la seconda la riga.","La coppia individua una casella usando due riferimenti.");}
   case "capacityvisual": {a=rnd(2,8);b=rnd(1,a-1);return mc(m.area,m.topic,m.skill,L,"La bottiglia A contiene "+a+" bicchieri d'acqua. La bottiglia B ne contiene "+b+". Quale contiene di più?","Bottiglia A",["Bottiglia B","Hanno la stessa capacità","Non si può sapere"],["Confronta il numero di bicchieri."],"Più bicchieri uguali indicano una capacità maggiore.","A parità di unità, il numero maggiore indica più capacità.");}
   case "calendarvisual": {a=rnd(1,4);return mc(m.area,m.topic,m.skill,L,"Se oggi è lunedì, che giorno sarà tra "+a+" giorni?",["martedì","mercoledì","giovedì","venerdì"][a-1],["domenica","lunedì","non si può sapere"],["Conta un giorno alla volta sul calendario."],"Parti da martedì come primo giorno dopo oggi.","I giorni della settimana seguono sempre lo stesso ordine.");}
   case "coinvisual": {a=rnd(2,5);b=rnd(1,9);return num(m.area,m.topic,m.skill,L,"Hai "+a+" "+(a===1?"moneta da 2 euro":"monete da 2 euro")+" e "+b+" "+(b===1?"moneta da 1 euro":"monete da 1 euro")+". Quanti euro hai in tutto?",a*2+b,["Somma il valore delle monete da 2 e quello delle monete da 1."],"Ogni moneta da 2 vale due euro.","Il pagamento è la somma del valore di tutte le monete.");}
   case "venn": {a=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"Quale numero è pari, maggiore di "+a+" e minore di "+(a+3)+"?",String(a%2===0?a+2:a+1),[String(a+3),String(a-1),String(a+4)],["Deve stare tra i due numeri ed essere pari."],"Controlla entrambe le proprietà.","La risposta appartiene all'intersezione dei due gruppi ed è l'unico numero che soddisfa entrambi i vincoli.");}
   case "shapePattern": {return mc(m.area,m.topic,m.skill,L,"Completa la sequenza: cerchio, triangolo, cerchio, triangolo, cerchio, ___","Triangolo",["Cerchio","Quadrato","Rettangolo"],["La sequenza alterna due forme."],"Dopo il cerchio viene il triangolo.","La regola alterna cerchio e triangolo.");}
   case "logicgrid": {return mc(m.area,m.topic,m.skill,L,"Luca è prima di Marta. Marta è prima di Leo. Chi è al centro?","Marta",["Luca","Leo","Non si può sapere"],["Metti i tre nomi nell'ordine indicato."],"Marta è dopo Luca e prima di Leo.","Gli indizi definiscono un unico ordine.");}
   case "routecode": {a=rnd(1,4);b=rnd(1,4);return num(m.area,m.topic,m.skill,L,"Fai "+a+" "+(a===1?"passo":"passi")+" a destra e "+b+" "+(b===1?"passo":"passi")+" in alto. Quanti passi fai in tutto?",a+b,["Conta tutti i passi del percorso."],"Somma i due tratti.","Il percorso contiene la somma dei passi orizzontali e verticali.");}
   case "tally": {a=rnd(2,5);b=rnd(1,4);return num(m.area,m.topic,m.skill,L,"Nel conteggio ci sono "+a+" gruppi da cinque tacche e "+b+" "+(b===1?"tacca singola. Quante tacche sono in tutto?":"tacche singole. Quante tacche sono in tutto?"),a*5+b,["Ogni gruppo completo vale cinque."],"Conta cinque per ogni gruppo e aggiungi le tacche singole.","I segni di conteggio organizzano i dati in gruppi di cinque.");}
   case "datamatrix": {a=rnd(2,5);b=rnd(1,4);return num(m.area,m.topic,m.skill,L,"La tabella mostra "+a+" bambini che scelgono mela a pranzo e "+b+" che scelgono pera. Quanti bambini sono in tutto?",a+b,["Somma i due valori della tabella."],"Unisci i due gruppi.","Una tabella organizza dati che si possono confrontare e sommare.");}
   case "chartbuild": {a=rnd(2,6);b=rnd(2,6);const correct=a===b?"Le due colonne uguali":a>b?"La colonna rossa":"La colonna blu";return mc(m.area,m.topic,m.skill,L,"Un grafico deve mostrare "+a+" preferenze per il rosso e "+b+" per il blu. Quale colonna deve essere più alta?",correct,["La colonna rossa","La colonna blu","Le colonne non devono avere altezza"].filter(x=>x!==correct),["Confronta i due numeri prima di disegnare."],"La colonna più alta rappresenta il valore maggiore.","L'altezza delle colonne rappresenta la quantità dei dati.");}
   case "chancevisual": {a=rnd(2,6);b=rnd(1,4);return mc(m.area,m.topic,m.skill,L,"Nel sacchetto ci sono "+a+" palline rosse e "+b+" blu. Quale colore è più facile estrarre?",a>b?"Rosso":b>a?"Blu":"I due colori hanno la stessa possibilità",["È impossibile saperlo","Nessun colore","Sempre rosso"],["Confronta quante palline ci sono per ogni colore."],"Il colore con più palline ha più possibilità di uscire.","Con estrazione casuale, più elementi dello stesso colore aumentano la possibilità.");}
   case "mappingtable": {a=rnd(2,8);b=rnd(1,5);return gap(m.area,m.topic,m.skill,L,"La regola è aggiungere "+b+". Completa: "+a+" → ___",a+b,["Applica la stessa regola all'ingresso."],"Aggiungi "+b+" a "+a+".","La tabella collega ogni ingresso alla sua uscita secondo una regola.");}
   case "doublemachine": {a=rnd(2,8);b=rnd(1,5);return num(m.area,m.topic,m.skill,L,"La prima macchina aggiunge "+b+" e la seconda raddoppia. Se entra "+a+", quale numero ottieni?",(a+b)*2,["Prima aggiungi "+b+".","Poi calcola il doppio."],"Rispetta l'ordine delle due macchine.","Una catena di regole si esegue dall'ingresso verso l'uscita.");}
   case "pairrelation": {a=rnd(2,8);return mc(m.area,m.topic,m.skill,L,"Quale coppia segue la regola: il secondo numero è uno in più del primo?",a+" → "+(a+1),[(a+1)+" → "+a,a+" → "+(a+2),(a+2)+" → "+a],["Confronta i due numeri di ogni coppia."],"Il secondo deve essere esattamente uno in più.","Una coppia è corretta quando rispetta la regola data.");}
   case "inversevisual": {a=rnd(3,9);return gap(m.area,m.topic,m.skill,L,"La macchina raddoppia. In uscita trovi "+(a*2)+". Quale numero è entrato?",a,["Per tornare indietro dividi per due."],"Trova la metà di "+(a*2)+".","La metà annulla il raddoppio.");}
   case "operationchain": {a=rnd(12,28);b=rnd(2,9);c=rnd(1,Math.min(7,a+b-1));return num(m.area,m.topic,m.skill,L,"Parti da "+a+". Aggiungi "+b+", poi togli "+c+". Quale numero ottieni?",a+b-c,["Esegui prima l'addizione e poi la sottrazione."],"Segui l'ordine: prima aggiungi, poi togli.","In una catena di operazioni conta l'ordine indicato nella consegna.");}
   case "countback": {a=rnd(35,70);b=rnd(2,5);return gap(m.area,m.topic,m.skill,L,"Completa la numerazione all'indietro: "+a+", "+(a-b)+", ___, "+(a-3*b)+".",a-2*b,["Confronta i primi due numeri."],"Ogni volta diminuisce di "+b+".","La sequenza procede all'indietro con lo stesso salto.");}
   case "trios": {a=rnd(2,6);return mc(m.area,m.topic,m.skill,L,"Ci sono "+a+" gruppi con 3 oggetti in ciascuno. Quale moltiplicazione rappresenta i gruppi? ",a+" × 3",["3 + "+a,"3 × "+(a+1),a+" + 3"],["Il primo fattore indica quanti gruppi ci sono."],"Scrivi il numero dei gruppi per gli oggetti in ogni gruppo.","La moltiplicazione rappresenta gruppi uguali.");}
   case "distributioncompare": {a=rnd(3,8);b=rnd(2,5);c=rnd(2,5);const total=a*b;return mc(m.area,m.topic,m.skill,L,"Hai "+total+" gettoni. Li dividi in "+a+" gruppi uguali. Quale frase è corretta?", "Ogni gruppo contiene "+b+" gettoni",["Ogni gruppo contiene "+(b+1)+" gettoni","Ogni gruppo contiene "+(b-1)+" gettoni","Non si può distribuire in parti uguali"],["Dividi il totale per il numero dei gruppi."],"Calcola "+total+" : "+a+".","La distribuzione in parti uguali si controlla con la moltiplicazione.");}
   case "matchquestion": {a=rnd(18,35);b=rnd(4,12);return mc(m.area,m.topic,m.skill,L,"Nel cestino ci sono "+a+" mele e "+b+" pere. Quale domanda si risolve con una sottrazione?", "Quante mele in più ci sono rispetto alle pere?",["Quanti frutti ci sono in tutto?","Quanti frutti ci sono in due cestini uguali?","Quante mele ci sarebbero aggiungendone altre "+b+"?"],["La sottrazione può servire per confrontare due quantità."],"Cerca una domanda che chieda la differenza.","La domanda sul confronto richiede di sottrarre le quantità.");}
   case "enoughdata": {a=rnd(18,30);return mc(m.area,m.topic,m.skill,L,"In una scatola ci sono "+a+" matite. Luca ne prende alcune. Quante matite restano?", "Manca il numero di matite prese da Luca",["Basta sapere il colore della scatola","Basta sapere il nome di Luca","I dati sono già sufficienti"],["Per sapere quante ne restano devi conoscere quante ne sono state tolte."],"Manca una quantità importante.","Un problema si può risolvere solo se ci sono tutti i dati necessari.");}
   case "codedroute": {a=rnd(2,5);b=rnd(2,4);c=rnd(1,3);return mc(m.area,m.topic,m.skill,L,"Segui il percorso: "+a+" passi a destra, "+b+" in alto e "+c+" a sinistra. Quante volte cambi direzione?",2,[1,3,4],["Ogni passaggio da una direzione a un'altra è una svolta."],"Controlla quando passi da destra ad alto e da alto a sinistra.","Il percorso cambia direzione due volte.");}
   case "lineorientation": {const d=pick(["verticale","orizzontale","obliqua"]);const wrong=["verticale","orizzontale","obliqua"].filter(x=>x!==d);return mc(m.area,m.topic,m.skill,L,"Come si chiama una linea che "+(d==="verticale"?"va dall'alto verso il basso":d==="orizzontale"?"va da sinistra a destra":"è inclinata e non è né verticale né orizzontale")+"?", "Linea "+d,wrong.map(x=>"Linea "+x),["Osserva la direzione della linea."],"Immagina la linea rispetto al bordo del quaderno.","Le linee si possono distinguere in verticali, orizzontali e oblique.");}
   case "analogclock": {a=rnd(1,11);b=pick([0,15,30,45]);return num(m.area,m.topic,m.skill,L,"L'orologio segna le "+String(a).padStart(2,"0")+":"+String(b).padStart(2,"0")+". Scrivi l'orario nel formato HH:MM.",String(a).padStart(2,"0")+":"+String(b).padStart(2,"0"),["Osserva la lancetta corta per le ore e quella lunga per i minuti."],"Leggi prima le ore, poi i minuti.","L'orario si scrive con due cifre per le ore e due per i minuti.");}
   case "change": {a=rnd(4,14);b=pick([10,20,50]);if(b<=a)b=20;const change=b-a;return num(m.area,m.topic,m.skill,L,"Un quaderno costa "+a+" euro. Paghi con una banconota da "+b+" euro. Quanto resto ricevi?",change,["Il resto è la differenza tra quanto paghi e il prezzo."],"Da "+a+" arriva fino a "+b+".","Il resto si trova sottraendo il prezzo dalla somma pagata.");}
   case "sequenceoperator": {a=rnd(5,25);b=pick([-3,-2,2,3]);const seq=[a,a+b,a+2*b,a+3*b];const op=b>0?"+ "+b:"− "+Math.abs(b);return mc(m.area,m.topic,m.skill,L,"Quale regola segue questa sequenza? "+seq.join(", "),op,["+ "+(Math.abs(b)+1),"− "+(Math.abs(b)+1),b>0?"− "+b:"+ "+Math.abs(b)],["Confronta due numeri vicini."],"Calcola di quanto cambia ogni numero.","La regola è l'operazione che porta da un numero al successivo.");}
   case "numberriddle": {a=rnd(3,7);b=rnd(1,8);const answer=a*10+b;return mc(m.area,m.topic,m.skill,L,"Indovina il numero: ha "+a+" decine, "+b+" unità ed è maggiore di "+(answer-2)+". Qual è?",String(answer),[String(a+b*10),String(answer+2),String(answer-1)],["Metti insieme decine e unità."],"Prima forma il numero con le decine e le unità.","Un indovinello numerico si risolve usando tutti gli indizi.");}
   case "pictogramscale": {a=rnd(2,6);b=pick([2,5]);return num(m.area,m.topic,m.skill,L,"In un pittogramma ogni ★ vale "+b+" voti. Ci sono "+a+" stelle. Quanti voti sono in tutto?",a*b,["Moltiplica il valore di una stella per il numero di stelle."],"Conta "+b+" voti per ogni stella.","Il totale rappresentato è il numero di simboli moltiplicato per il valore di ciascuno.");}
   case "chartreason": {a=rnd(3,12);b=rnd(2,10);while(a===b)b=rnd(2,10);return mc(m.area,m.topic,m.skill,L,"Un grafico mostra "+a+" preferenze per il nuoto e "+b+" per il ciclismo. Quale attività ha più preferenze?",a>b?"Nuoto":"Ciclismo",["Hanno lo stesso numero","Non si può sapere","Nessuna delle due"],["Confronta le due colonne del grafico."],"La colonna più alta rappresenta più preferenze.","Per confrontare i dati basta osservare quale valore è maggiore.");}
   case "arrowrule": {a=rnd(5,25);b=pick([2,3,4,5,10]);return num(m.area,m.topic,m.skill,L,"La freccia indica: aggiungi "+b+". Se il numero in ingresso è "+a+", quale numero esce?",a+b,["Applica l'operazione indicata dalla freccia."],"Aggiungi "+b+" a "+a+".","La freccia collega ingresso e uscita secondo una regola.");}
   case "hiddenrule": {a=rnd(2,6);return mc(m.area,m.topic,m.skill,L,"Osserva le coppie: 2 → "+(2*a)+", 3 → "+(3*a)+", 5 → "+(5*a)+". Qual è la regola?", "Moltiplica per "+a,["Aggiungi "+a,"Raddoppia e aggiungi 1","Togli "+a],["Confronta ogni uscita con il numero in ingresso."],"Prova a dividere l'uscita per l'ingresso.","La stessa regola deve funzionare per tutte le coppie.");}
   default: return null;
  }
 }
 for(const spec of extraSpecs){
  taskModels.push({id:spec[0],area:spec[1],topic:spec[2],skill:spec[3],levels:spec[4],build:L=>{const meta={id:spec[0],area:spec[1],topic:spec[2],skill:spec[3],kind:spec[5]};const q=buildExtraModel(meta,L);if(q){q.modelId=spec[0];q.taskFamily=spec[0];q.topic=spec[2];q.skill=spec[3];q.curricularBand=spec[4].some(L=>L<=1)?"fondamentale-e-consolidamento":"ampliamento";}return q;}});
 }
 for(const m of taskModels){m.curricularBand=m.levels.some(L=>L<=1)?"fondamentale-e-consolidamento":"ampliamento";m.reviewStatus="reviewed-structural";}
 const modelById=Object.fromEntries(taskModels.map(m=>[m.id,m]));
 function generateFromCatalog(area,L,onlyModelId){
  const candidates=taskModels.filter(m=>m.area===area&&m.levels.includes(L)&&(!onlyModelId||m.id===onlyModelId));
  if(!candidates.length)return null;
  const model=pick(candidates),q=model.build(L);
  if(!q)return null;
  q.modelId=model.id;q.taskFamily=model.id;q.skill=model.skill;q.topic=model.topic;q.curricularBand=model.curricularBand;
  const nums=(q.prompt.match(/\d+/g)||[]).map(Number);
  if(["TAB-01","TAB-08","TAB-15","TAB-21"].includes(model.id)){const rows=nums[0]||3;const cols=model.id==="TAB-08"?Math.floor((nums[1]||12)/rows):(nums[1]||4);q.visual={kind:"array",rows:Math.min(10,rows),cols:Math.max(1,Math.min(10,cols))};}
  else if(model.id==="GEO-03") {const m=q.prompt.match(/Vai (\d+) caselle a destra e poi (\d+) caselle in alto/);q.visual={kind:"grid-path",right:Number(m?.[1]||2),up:Number(m?.[2]||2)};}
  else if(model.area==="dati"&&["DAT-01","DAT-02","DAT-03","DAT-04","DAT-07","DAT-13"].includes(model.id))q.visual={kind:"bars",values:nums.slice(0,4).map((v,i)=>({label:["A","B","C","D"][i],value:v}))};
  else if(model.id==="MIS-13") {const t=[...q.prompt.matchAll(/(\d{1,2}):(\d{2})/g)];if(t.length===2)q.visual={kind:"time-interval",startHour:Number(t[0][1]),startMinute:Number(t[0][2]),endHour:Number(t[1][1]),endMinute:Number(t[1][2])};}
   else if(model.id==="MIS-02"||model.id==="MIS-21") {const m=q.prompt.match(/(\d{1,2}):(\d{2})/);if(m)q.visual={kind:"clock",hour:Number(m[1]),minute:Number(m[2])};}
  else if(model.id==="MIS-03")q.visual={kind:"measure-compare",options:q.data?.options||[],answer:q.answer};
   else if(model.id==="MIS-07")q.visual={kind:"ruler",values:nums.slice(0,2)};
   else if(model.id==="DAT-08")q.visual={kind:"data-table",rows:nums[1]||2,perRow:nums[0]||3};
   else if(model.id==="DAT-18")q.visual={kind:"data-table",values:nums.slice(0,2),labels:["Mela","Pera"]};
   else if(model.id==="DAT-09")q.visual={kind:"products-compare",values:nums.slice(0,4)};
   else if(model.id==="CAL-21")q.visual={kind:"operation-chain"};
   else if(model.id==="TAB-21")q.visual={kind:"array"};
   else if(model.id==="GEO-21")q.visual={kind:"route-grid"};
   else if(model.id==="GEO-22")q.visual={kind:"line-orientation"};
   else if(model.id==="MIS-22")q.visual={kind:"money",values:nums.slice(0,2)};
   else if(model.id==="LOG-21")q.visual={kind:"sequence",values:nums.slice(0,5)};
   else if(model.id==="DAT-21")q.visual={kind:"pictogram-scale",value:nums[0],count:nums[1]};
   else if(model.id==="DAT-22")q.visual={kind:"bars",values:[{label:"Nuoto",value:nums[0]||1},{label:"Ciclismo",value:nums[1]||1}]};
   else if(model.id==="REL-21")q.visual={kind:"machine",input:nums[1],operation:"+"+(nums[0]||0),output:Number(q.answer)};
  else if(model.id==="GEO-01"||model.id==="GEO-07"||model.id==="GEO-13"){const name=q.prompt.match(/triangolo|quadrilatero|pentagono|esagono/i)?.[0]?.toLowerCase();const sidesByName={triangolo:3,quadrilatero:4,pentagono:5,esagono:6};q.visual={kind:"polygon",sides:sidesByName[name]||Math.max(3,Math.min(6,nums[0]||4))};}


  const visualTemplates={
   "CAL-17":{kind:"abacus"},"CAL-18":{kind:"number-cards"},"CAL-19":{kind:"numberline-hops"},"CAL-20":{kind:"balance"},
   "TAB-17":{kind:"array"},"TAB-18":{kind:"share"},"TAB-19":{kind:"array"},"TAB-20":{kind:"fact-family"},
   "PRO-17":{kind:"bar-model"},"PRO-18":{kind:"steps"},"PRO-19":{kind:"data-cards"},"PRO-20":{kind:"strategy-cards"},
   "GEO-17":{kind:"line-types"},"GEO-18":{kind:"perimeter-grid"},"GEO-19":{kind:"tangram"},"GEO-20":{kind:"coordinate-grid"},
   "MIS-17":{kind:"balance-scale"},"MIS-18":{kind:"containers"},"MIS-19":{kind:"calendar"},"MIS-20":{kind:"coins"},
   "LOG-17":{kind:"venn"},"LOG-18":{kind:"shape-pattern"},"LOG-19":{kind:"logic-order"},"LOG-20":{kind:"route-grid"},
   "DAT-17":{kind:"tally"},"DAT-18":{kind:"data-table"},"DAT-19":{kind:"bar-build"},"DAT-20":{kind:"chance-bag"},
   "REL-17":{kind:"mapping-table"},"REL-18":{kind:"double-machine"},"REL-19":{kind:"pair-cards"},"REL-20":{kind:"inverse-machine"}
  };
  if(visualTemplates[model.id]&&!q.visual)q.visual=visualTemplates[model.id];
  return q;
 }
 function generate(area,L){
  const easy=L===0;
  // Nel livello facile il catalogo non deve monopolizzare la sessione:
  // alterniamo modelli catalogati, esercizi contestuali e calcolo/ragionamento di base.
  const catalogChance=easy?0.62:0.94;
  if(Math.random()<catalogChance){const catalogQuestion=generateFromCatalog(area,L);if(catalogQuestion)return catalogQuestion;}
  const rich=["geometria","misure","logica","relazioni"].includes(area) ||
    (area==="tabelline"&&L===0);
  const expandedChance=easy?0.68:0.78;
  if(rich && Math.random()<expandedChance){const q=generateExpanded(area,L);if(q)return q;}
  return generateCore(area,L);
 }
 function generateSet(count=1000){
  const areas=["calcolo","tabelline","problemi","geometria","misure","logica","dati","relazioni"];
  const bank=[],seen=new Set(),familyCount={},levelCount={},bucketFails={},disabled=new Set();
  const targets=areas.map((area,i)=>({area,total:Math.floor(count/areas.length)+(i<count%areas.length?1:0),remaining:Math.floor(count/areas.length)+(i<count%areas.length?1:0)}));
  let attempts=0,stalled=0;
  while(bank.length<count && attempts<count*600){
   attempts++;
   const candidates=targets.filter(x=>x.remaining>0);
   if(!candidates.length)break;
   const target=candidates[Math.floor(Math.random()*candidates.length)];
   const available=[0,1,2,3].filter(L=>!disabled.has(target.area+"|"+L));
   if(!available.length){target.remaining=0;continue;}
   const minCount=Math.min(...available.map(L=>levelCount[target.area+"|"+L]||0));
   const preferred=available.filter(L=>(levelCount[target.area+"|"+L]||0)<=minCount+2);
   const level=pick(preferred);
   const bucket=target.area+"|"+level;
   const q=generate(target.area,level);
   const signature=target.area+"|"+level+"|"+q.prompt.toLowerCase().replace(/\s+/g," ").trim();
   const family=bucket+"|"+q.topic;
   const cap=55;
   if(!seen.has(signature)&&(familyCount[family]||0)<cap){
    seen.add(signature);familyCount[family]=(familyCount[family]||0)+1;
    levelCount[bucket]=(levelCount[bucket]||0)+1;
    q.bankIndex=bank.length+1;q.bankId="MK-"+String(bank.length+1).padStart(4,"0");
    bank.push(q);target.remaining--;bucketFails[bucket]=0;stalled=0;
   }else{
    bucketFails[bucket]=(bucketFails[bucket]||0)+1;stalled++;
    if(bucketFails[bucket]>90)disabled.add(bucket);
   }
   if(stalled>count*30)break;
  }
  const distribution={};
  for(const q of bank)distribution[q.area+"|"+q.level]=(distribution[q.area+"|"+q.level]||0)+1;
  return {items:bank,requested:count,generated:bank.length,uniquePrompts:seen.size,complete:bank.length===count,distribution};
 }
 window.MathKidsEngine={generate,generateSet,generateModel:(id,L)=>{const model=modelById[id];return model&&model.levels.includes(L)?generateFromCatalog(model.area,L,id):null;},taskModels:taskModels.map(({id,area,topic,skill,levels,curricularBand,reviewStatus})=>({id,area,topic,skill,levels,curricularBand,reviewStatus})),levelNames:["Facile","Intermedio","Avanzato","Esperto"]};
})();