/* MathKids exercise engine — contenuti originali, generati con regole e varianti.
   Riferimento metodologico: guida INVALSI Grado 2 (2025) e curricolo della primaria.
   Avanzato/Esperto includono ampliamenti, non obiettivi obbligatori. */
(() => {
 const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[rnd(0,a.length-1)];
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
 const base=(ar,topic,skill,L,type,prompt,data,answer,steps,hint,explanation)=>({id:ar+"-"+topic+"-"+Math.random().toString(36).slice(2,9),grade:"2 primaria",area:ar,domain:({calcolo:"Numeri",tabelline:"Numeri",problemi:"Numeri",geometria:"Spazio e figure",misure:"Grandezza e misura",logica:"Relazioni e funzioni",dati:"Dati e previsioni",relazioni:"Relazioni e funzioni"})[ar]||ar,topic,skill,level:L,type,taskFamily:type,prompt,data,answer:String(answer),solutionSteps:steps,hint,explanation,sourceReference:"Esercizio originale generato da regole; progettazione orientata alle competenze di classe seconda e alle tipologie della guida INVALSI Grado 2 (2025). Nessun quesito ufficiale o materiale editoriale è riprodotto."});
 const num=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"numeric-input",p,{},a,st,h,e);
 const gap=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"fill-gap",p,{},a,st,h,e);
 const tf=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"true-false",p,{},a?"Vero":"Falso",st,h,e);
 const order=(ar,t,s,L,p,items,ans,st,h,e)=>base(ar,t,s,L,"ordering",p,{items},ans.join("|"),st,h,e);
 const prob=(ar,t,s,L,p,a,st,h,e)=>base(ar,t,s,L,"multi-step",p,{showSteps:true},a,st,h,e);
 const mc=(ar,t,s,L,p,a,wrong,st,h,e)=>{let opts=[...new Set([String(a),...wrong.map(String)])];if(opts.length<4&&/^-?\d+$/.test(String(a))){for(const d of [1,-1,2,-2,10,-10]){let v=String(Number(a)+d);if(!opts.includes(v))opts.push(v);if(opts.length===4)break}}while(opts.length<4){let v=pick(["Nessuna di queste","Non si può stabilire","Serve un altro dato","Tutte le precedenti"]);if(!opts.includes(v))opts.push(v)}return base(ar,t,s,L,"multiple-choice",p,{options:shuffle(opts).slice(0,4)},a,st,h,e)};
 const names=["Luca","Marta","Sofia","Tommaso","Amina","Leo","Giulia","Nico"],things=["figurine","matite","adesivi","biglie","libri","conchiglie","costruzioni","cartoncini"],places=["biblioteca","classe","palestra","giardino","negozio"];
 function generate(area,L){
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
    mc(area,"intervalli","Ragionare con intervalli",L,"Penso a un numero maggiore di "+a+" e minore di "+(a+4)+". Quale potrebbe essere?",String(a+2),[String(a),String(a+4),String(a+5)],["Escludi gli estremi."],"Deve essere strettamente compreso tra i due numeri.",""+(a+2)+" è compreso tra "+a+" e "+(a+4)+"."),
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
    const counts=categories.map(()=>rnd(1,8)), max=Math.max(...counts), min=Math.min(...counts), imax=counts.indexOf(max), imin=counts.indexOf(min);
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
     prob(area,"grafico-a-tacche","Interpretare dati rappresentati",L,"Nel grafico delle attività preferite, ogni ★ vale un bambino: lettura "+"★".repeat(c1)+", sport "+"★".repeat(c2)+", disegno "+"★".repeat(c3)+", musica "+"★".repeat(c4)+". Quanti bambini hanno scelto sport o disegno?",c2+c3,["Conta le stelle dello sport.","Aggiungi quelle del disegno."],"Considera insieme le due categorie richieste.","Sport e disegno rappresentano "+c2+" + "+c3+" bambini."),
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
 window.MathKidsEngine={generate,levelNames:["Facile","Intermedio","Avanzato","Esperto"]};
})();