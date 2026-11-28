/* MathKids exercise engine — original, rule-generated content.
   Curriculum reference: Italian primary grade 2. Advanced items are enrichment, not core targets. */
(() => {
  const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
  const pick=a=>a[rnd(0,a.length-1)];
  const base=(area,topic,skill,level,type,prompt,data,answer,steps,hint,explanation)=>({
    id: area+"-"+topic+"-"+Math.random().toString(36).slice(2,9),
    grade:"2 primaria",area,topic,skill,level,type,prompt,data,answer,solutionSteps:steps,hint,explanation,
    sourceReference:"Progettazione originale ispirata agli obiettivi curricolari di matematica della classe seconda; nessun testo di esercizi copiato."
  });
  const choice=(area,topic,skill,L,prompt,answer,wrong,steps,hint,explanation)=>{
    const correct=String(answer),options=[...new Set([correct,...wrong.map(String)])];
    if(options.length<4&&Number.isFinite(Number(correct))&&correct.trim()!==""){
      for(const delta of [1,-1,2,-2,5,-5]){const candidate=String(Number(correct)+delta);if(!options.includes(candidate))options.push(candidate);if(options.length===4)break;}
    }
    return base(area,topic,skill,L,"multiple-choice",prompt,{options:options.slice(0,4).sort(()=>Math.random()-.5)},correct,steps,hint,explanation);
  };
  const numeric=(area,topic,skill,L,prompt,answer,steps,hint,explanation)=>base(area,topic,skill,L,"numeric-input",prompt,{},String(answer),steps,hint,explanation);
  const gap=(area,topic,skill,L,prompt,answer,steps,hint,explanation)=>base(area,topic,skill,L,"fill-gap",prompt,{},String(answer),steps,hint,explanation);
  const order=(area,topic,skill,L,prompt,items,answer,steps,hint,explanation)=>base(area,topic,skill,L,"ordering",prompt,{items},answer.join("|"),steps,hint,explanation);
  const truth=(area,topic,skill,L,prompt,answer,steps,hint,explanation)=>base(area,topic,skill,L,"true-false",prompt,{},answer?"Vero":"Falso",steps,hint,explanation);
  const problem=(area,topic,skill,L,prompt,answer,steps,hint,explanation)=>base(area,topic,skill,L,"multi-step",prompt,{showSteps:true},String(answer),steps,hint,explanation);

  function generate(area,L){
    let a,b,c,n;
    if(area==="calcolo"){
      if(L===0){a=rnd(10,49);b=rnd(5,30);return pick([
        choice(area,"addizione","Calcolare somme entro 100",L,"Quanto fa "+a+" + "+b+"?",a+b,[a+b+10,a-b,a+b-10],["Parti dalle decine e poi aggiungi le unità."],"Prova a scomporre il secondo addendo.","Puoi aggiungere prima le decine e poi le unità."),
        gap(area,"scomposizione","Riconoscere decine e unità",L,"Completa: "+(a-a%10)+" + ___ = "+a,a%10,["Il numero è formato da decine e unità."],"Guarda quale parte manca per arrivare al numero.","La cifra delle unità completa la decina.")
      ])}
      if(L===1){a=rnd(20,89);b=rnd(10,99-a);return pick([
        numeric(area,"addizione","Calcolare somme con cambio",L,"Calcola: "+a+" + "+b,a+b,["Somma le unità.","Se superi 9, componi una decina.","Somma le decine."],"Controlla se le unità formano una nuova decina.","Quando le unità superano 9, si cambia una decina."),
        truth(area,"proprietà","Comprendere la proprietà commutativa",L,""+a+" + "+b+" dà lo stesso risultato di "+b+" + "+a+".",true,["Nell'addizione puoi cambiare l'ordine degli addendi."],"Prova a invertire i due numeri.","La somma non cambia se scambi l'ordine degli addendi.")
      ])}
      if(L===2){a=rnd(110,399);b=rnd(100,499);return pick([
        problem(area,"calcolo-mentale","Collegare scomposizione e addizione",L,"Calcola "+a+" + "+b+". Scomponi mentalmente i numeri in centinaia, decine e unità.",a+b,["Somma le centinaia.","Somma le decine e le unità.","Unisci i risultati parziali."],"Raggruppa prima centinaia e decine.","La scomposizione rende più semplice controllare il calcolo."),
        numeric(area,"sottrazione","Sottrarre entro 1.000",L,"Calcola: "+(a+b)+" − "+a,b,["Pensa all'addizione che completa "+a+" fino a "+(a+b)+".","Verifica il risultato con l'addizione."],"Quale numero aggiunto a "+a+" dà "+(a+b)+"?","La sottrazione è l'operazione inversa dell'addizione.")
      ])}
      a=rnd(120,450);b=rnd(20,Math.min(180,a-1));c=rnd(10,30);return problem(area,"strategie","Scegliere una strategia di calcolo",L,"In una raccolta ci sono "+a+" figurine. Se ne regalano "+b+" e poi se ne ricevono "+c+". Quante figurine ci sono alla fine?",a-b+c,["Sottrai le figurine regalate.","Aggiungi quelle ricevute."],"Risolvi in ordine le azioni.","Prima diminuiscono, poi aumentano.");
    }
    if(area==="tabelline"){
      a=rnd(2,L===0?5:10);b=rnd(2,L===0?5:10);
      if(L<2)return pick([
        choice(area,"moltiplicazione","Raggruppare quantità uguali",L,"Ci sono "+a+" gruppi da "+b+". Quanti oggetti in tutto?",a*b,[a+b,a*b+a,a*b-b],["Conta "+b+" per "+a+" volte."],"Disegna gruppi uguali o usa l'addizione ripetuta.","Moltiplicare significa sommare più gruppi uguali."),
        numeric(area,"divisione","Distribuire in parti uguali",L,""+(a*b)+" oggetti sono divisi in "+a+" gruppi uguali. Quanti oggetti in ogni gruppo?",b,["Cerca il numero che moltiplicato per "+a+" dà "+(a*b)+".","Controlla con la moltiplicazione."],"Quale tabellina contiene "+(a*b)+"?","La divisione distribuisce una quantità in gruppi uguali.")
      ]);
      a=rnd(3,12);b=rnd(3,10);return pick([
        numeric(area,"tabelline","Usare le tabelline",L,"Calcola: "+a+" × "+b,a*b,["Scomponi uno dei fattori se ti aiuta.","Verifica con un'addizione ripetuta."],"Puoi usare una tabellina conosciuta come punto di partenza.","La moltiplicazione può essere verificata con la divisione."),
        truth(area,"operazioni-inverse","Collegare moltiplicazione e divisione",L,"Se "+a+" × "+b+" = "+(a*b)+", allora "+(a*b)+" : "+a+" = "+b+".",true,["La divisione annulla la moltiplicazione."],"Usa la relazione tra le due operazioni.","L'affermazione è vera: sono operazioni inverse.")
      ]);
    }
    if(area==="problemi"){
      if(L===0){a=rnd(12,35);b=rnd(5,20);return problem(area,"additivo","Individuare dati e domanda",L,"Marta ha "+a+" adesivi e ne riceve altri "+b+". Quanti adesivi ha adesso?",a+b,["Individua la quantità iniziale.","Aggiungi gli adesivi ricevuti."],"La quantità aumenta: quale operazione puoi usare?","Quando una quantità aumenta, l'addizione aiuta a trovare il totale.")}
      if(L===1){a=rnd(35,90);b=rnd(10,30);return numeric(area,"sottrattivo","Risolvere un problema di resto",L,"In biblioteca ci sono "+a+" libri. "+b+" sono in prestito. Quanti libri restano sugli scaffali?",a-b,["Parti dal numero totale.","Togli i libri in prestito."],"La domanda chiede quanti ne restano.","Per trovare il resto sottrai la parte che manca.")}
      if(L===2){a=rnd(3,8);b=rnd(4,9);c=rnd(2,8);return problem(area,"due-passaggi","Risolvere un problema in due passaggi",L,"Una classe prepara "+a+" vassoi con "+b+" biscotti ciascuno. Durante la merenda ne mangiano "+c+". Quanti biscotti restano?",a*b-c,["Calcola quanti biscotti ci sono all'inizio: "+a+" × "+b+".","Sottrai i biscotti mangiati: "+(a*b)+" − "+c+"."],"Prima trova il totale, poi togli quelli mangiati.","Il problema richiede prima una moltiplicazione e poi una sottrazione.")}
      a=rnd(4,8);b=rnd(3,8);c=rnd(2,5);return problem(area,"inverso","Ragionare sui dati e sull'operazione inversa",L,"Ci sono "+(a*b+c)+" matite. "+c+" sono rosse e le altre sono divise in "+a+" astucci con lo stesso numero. Quante matite ci sono in ogni astuccio?",b,["Togli le "+c+" matite rosse dal totale.","Dividi il risultato in "+a+" gruppi uguali."],"Prima isola le matite negli astucci, poi distribuiscile.","È un problema a due passaggi: sottrazione e divisione.");
    }
    if(area==="geometria"){
      if(L===0){a=rnd(3,6);return pick([
        choice(area,"figure-piane","Riconoscere figure piane",L,"Quale figura ha tre lati?","triangolo",["quadrato","rettangolo","cerchio"],["Conta i lati del contorno."],"Pensa alla figura con tre segmenti.","Il triangolo ha tre lati."),
        choice(area,"contorni","Distinguere percorsi aperti e chiusi",L,"Quale percorso può racchiudere completamente uno spazio?","Un percorso chiuso senza interruzioni",["Un percorso con due estremità libere","Una linea spezzata che non si ricongiunge","Un tratto diritto"],["Un contorno deve ricongiungersi senza lasciare aperture."],"Immagina di seguire il bordo con il dito: riesci a tornare al punto di partenza?","Solo un percorso chiuso delimita completamente una parte interna."),
        choice(area,"percorsi-aperti","Riconoscere percorsi aperti",L,"Quale descrizione identifica una linea aperta?","Ha due estremità che non si incontrano",["Forma un contorno senza interruzioni","Torna al punto da cui è partita","Non presenta un punto iniziale né uno finale"],["Controlla se il percorso si ricongiunge."],"Se puoi individuare due estremità distinte, la linea è aperta.","Una linea aperta ha un inizio e una fine che non coincidono."),
        choice(area,"cerchio","Riconoscere forme negli oggetti",L,"Guardando un piatto dall'alto, quale forma geometrica ricorda il suo bordo?","cerchio",["triangolo","rettangolo","pentagono"],["Osserva il bordo: è tutto curvo e non ha vertici."],"Pensa a una forma senza angoli.","Il bordo del piatto ricorda una circonferenza; la regione interna è circolare."),
        gap(area,"elementi-figure","Usare il linguaggio della geometria",L,"Il punto in cui si incontrano due lati di una figura si chiama ___.","vertice",["I lati sono i segmenti che formano il contorno."],"È un punto, non un segmento.","Il vertice è il punto d'incontro tra due lati."),
        numeric(area,"poligoni-semplici","Contare lati e vertici",L,"Un "+({3:"triangolo",4:"quadrilatero",5:"pentagono",6:"esagono"}[a])+" ha quanti vertici?",a,["In un poligono ogni lato incontra il successivo in un vertice."],"Conta i punti d'incontro tra i lati.","In un poligono il numero dei vertici è uguale al numero dei lati.")
      ]);}
      if(L===1){a=rnd(5,8);return pick([
        numeric(area,"poligoni","Contare lati e vertici",L,"Quanti vertici ha un esagono?",6,["Conta i punti in cui si incontrano due lati."],"Ogni lato incontra il successivo in un vertice.","Un esagono ha sei lati e sei vertici."),
        truth(area,"quadrilateri","Riconoscere proprietà dei quadrilateri",L,"Un rettangolo ha quattro angoli retti.",true,["Ricorda la forma delle finestre o dei quaderni."],"Gli angoli del rettangolo sono tutti uguali.","Il rettangolo ha quattro angoli retti."),
        choice(area,"quadrato","Confrontare le proprietà delle figure",L,"Quale caratteristica hanno in comune tutti i quadrati?","Quattro lati della stessa lunghezza",["Tre lati e tre vertici","Solo due angoli retti","Un lato curvo"],["Confronta la lunghezza dei quattro lati."],"Nel quadrato i lati sono tutti uguali e gli angoli sono retti.","Tutti i quadrati hanno quattro lati congruenti e quattro angoli retti."),
        numeric(area,"lati","Associare nome e numero di lati",L,"Un pentagono ha quanti lati?",5,["Il prefisso penta- richiama il numero cinque."],"Conta i segmenti del contorno.","Un pentagono è un poligono con cinque lati."),
        numeric(area,"poligoni","Collegare lati e vertici",L,"Un poligono ha "+a+" lati. Quanti vertici ha?",a,["Ogni lato incontra un altro lato in un vertice."],"Nei poligoni semplici lati e vertici sono in ugual numero.","Il poligono ha "+a+" lati e "+a+" vertici.")
      ]);}
      if(L===2){
        a=rnd(3,12);b=rnd(2,9);
        return pick([
          numeric(area,"perimetro-rettangolo","Calcolare il perimetro di un rettangolo",L,"Un rettangolo ha i lati lunghi "+a+" cm e "+b+" cm. Quanto misura il suo perimetro?",2*(a+b),["Somma la lunghezza dei quattro lati.","Nel rettangolo i lati opposti sono uguali."],"Aggiungi due volte la lunghezza e due volte la larghezza.","Il perimetro è la misura del contorno: "+a+" + "+b+" + "+a+" + "+b+" = "+(2*(a+b))+" cm."),
          numeric(area,"perimetro-quadrato","Calcolare il perimetro di un quadrato",L,"Un quadrato ha il lato di "+a+" cm. Quanti centimetri misura tutto il contorno?",4*a,["I quattro lati del quadrato hanno la stessa lunghezza.","Moltiplica la misura di un lato per quattro."],"Somma quattro volte "+a+".","Il perimetro del quadrato è 4 × "+a+" = "+(4*a)+" cm."),
          choice(area,"figure-perimetri","Confrontare contorni",L,"Quale quadrato ha il perimetro maggiore?", "lato di "+(a+2)+" cm",["lato di "+a+" cm","lato di "+(a-1)+" cm","lato di "+(a+1)+" cm"],["I quadrati hanno quattro lati uguali.","Confronta la lunghezza di un lato: il maggiore produce il perimetro maggiore."],"Per confrontare i perimetri dei quadrati basta confrontare i lati.","A parità di forma, il quadrato con il lato più lungo ha anche il perimetro maggiore.")
        ]);
      }
      const symmetricShape=pick([{name:"quadrato",axes:4},{name:"rettangolo non quadrato",axes:2},{name:"triangolo equilatero",axes:3}]);
      return pick([
        numeric(area,"assi-simmetria","Individuare assi di simmetria",L,"Quanti assi di simmetria ha un "+symmetricShape.name+"?",symmetricShape.axes,["Prova a piegare idealmente la figura in modi diversi."],"Un asse è una linea che divide la figura in due metà speculari.","Un "+symmetricShape.name+" ha "+symmetricShape.axes+" assi di simmetria."),
        truth(area,"simmetria","Riconoscere la simmetria",L,"Se piegando una figura lungo una linea le due metà coincidono, quella linea è un asse di simmetria.",true,["Le due parti devono sovrapporsi perfettamente."],"Immagina di piegare la figura lungo la linea.","Un asse di simmetria divide una figura in due parti speculari."),
        choice(area,"simmetria-oggetti","Riconoscere la simmetria nella realtà",L,"Quale oggetto, visto frontalmente, presenta più chiaramente una simmetria destra-sinistra?","Una farfalla con le ali aperte",["Una palla","Una matita vista dall'alto","Una nuvola irregolare"],["Immagina una linea verticale al centro dell'oggetto."],"Le due ali della farfalla hanno una forma simile, come in uno specchio.","La farfalla è un esempio intuitivo di simmetria bilaterale.")
      ]);
    }
    if(area==="misure"){
      if(L===0){a=rnd(2,8);return pick([
        numeric(area,"lunghezze","Conoscere metro e centimetro",L,"Quanti centimetri ci sono in "+a+" metri?",a*100,["1 metro corrisponde a 100 centimetri.","Moltiplica il numero di metri per 100."],"Ogni metro contiene 100 centimetri.",""+a+" metri corrispondono a "+(a*100)+" centimetri."),
        choice(area,"tempo","Leggere le unità di tempo",L,"Quanti minuti ci sono in un'ora?",60,[30,100,90],["Un'ora è composta da 60 minuti."],"Pensa al quadrante dell'orologio.","Un'ora contiene 60 minuti.")
      ])}
      if(L===1){a=rnd(2,7);return numeric(area,"misure","Comporre misure omogenee",L,"Quanti centimetri sono "+a+" metri e 25 centimetri?",a*100+25,["Trasforma i metri in centimetri.","Aggiungi i 25 centimetri."],"Prima trasforma i metri, poi somma i centimetri.","Un metro vale 100 centimetri.")}
      if(L===2){a=rnd(2,8);return pick([
        numeric(area,"durate","Calcolare durate",L,"Quanti minuti sono "+a+" quarti d'ora?",a*15,["Un quarto d'ora dura 15 minuti.","Moltiplica 15 per il numero di quarti."],"Un quarto d'ora è un quarto di 60 minuti.","Ogni quarto d'ora dura 15 minuti."),
        problem(area,"denaro","Risolvere un problema con euro",L,"Un quaderno costa 2 €. Quanto costano 4 quaderni e una penna da 3 €?",11,["Calcola il costo dei quattro quaderni.","Aggiungi il costo della penna."],"Prima moltiplica il prezzo del quaderno per 4.","4 × 2 € = 8 €, poi 8 € + 3 € = 11 €.")
      ])}
      return pick([
        truth(area,"stime","Valutare una misura plausibile",L,"Una matita è lunga circa 15 metri.",false,["Confronta la lunghezza con un oggetto che conosci."],"Una matita sta in una mano: 15 metri sarebbero enormi.","La frase è falsa: una matita misura circa 15 centimetri, non metri."),
        truth(area,"stime","Valutare una misura plausibile",L,"Una porta è alta circa 2 metri.",true,["Confronta l'altezza con quella di una persona adulta."],"Una porta è poco più alta di una persona.","Due metri sono una stima ragionevole per l'altezza di una porta."),
        choice(area,"stime","Stimare una lunghezza",L,"Quale misura è più plausibile per la lunghezza di un quaderno?", "30 cm",["30 m","3 cm","3 km"],["Confronta il quaderno con il palmo della tua mano."],"Un quaderno è più lungo di pochi centimetri, ma molto più corto di un metro.","Una lunghezza intorno ai 30 centimetri è plausibile per un quaderno."),
        choice(area,"stime","Scegliere l'unità di misura",L,"Con quale unità misureresti la distanza tra due città?", "chilometri",["centimetri","millimetri","metri"],["Pensa a una distanza che richiede un viaggio in auto."],"Serve un'unità adatta a distanze lunghe.","Per la distanza tra città si usano normalmente i chilometri.")
      ]);
    }
    if(area==="logica"){
      if(L===0){a=rnd(1,9);b=rnd(2,5);return pick([
        gap(area,"sequenze","Individuare una regola",L,"Completa la sequenza: "+a+", "+(a+b)+", "+(a+2*b)+", "+(a+3*b)+", ___",a+4*b,["Confronta ogni numero con quello che lo precede."],"Di quanto aumenta ogni volta?","La sequenza cresce sempre di "+b+"."),
        choice(area,"sequenze","Riconoscere una regola numerica",L,"Quale numero continua la sequenza "+a+", "+(a+b)+", "+(a+2*b)+", "+(a+3*b)+"?",a+4*b,[a+3*b+1,a+4*b+2,a+5*b],["Individua la differenza tra due numeri vicini."],"La distanza tra un numero e il successivo resta uguale.","Ogni passaggio aggiunge "+b+".")
      ])}
      if(L===1){const values=[rnd(2,12),rnd(13,24),rnd(25,36),rnd(37,48)].map(String);const sorted=[...values].sort((x,y)=>Number(x)-Number(y));return pick([
        order(area,"ordinamento","Ordinare numeri",L,"Metti questi numeri in ordine crescente: "+values.join(", ")+".",values,sorted,["Crescente significa dal più piccolo al più grande."],"Cerca prima il numero con il valore minore.","L'ordine crescente parte dal valore minore."),
        order(area,"ordinamento","Ordinare numeri",L,"Riordina i numeri dal maggiore al minore.",values,[...sorted].reverse(),["Inizia dal numero più grande."],"Decrescente significa dal più grande al più piccolo.","L'ordine decrescente parte dal valore maggiore.")
      ])}
      if(L===2){a=rnd(3,8);b=rnd(2,5);return pick([
        truth(area,"deduzione","Valutare un'affermazione logica",L,"Il numero "+(a*2)+" è pari e maggiore di "+(a*2-1)+".",true,["Un numero pari è divisibile in due gruppi uguali."],"Controlla entrambe le informazioni.","Entrambe le condizioni sono vere."),
        truth(area,"deduzione","Individuare una contraddizione",L,"Il numero "+(a*2+1)+" è pari.",false,["Un numero pari si può dividere in due gruppi uguali senza resto."],"Osserva la cifra delle unità.","Un numero che termina con 1, 3, 5, 7 o 9 è dispari."),
        choice(area,"deduzione","Applicare più indizi",L,"Penso a un numero maggiore di "+a+" e minore di "+(a+4)+". Quale potrebbe essere?",a+2,[a,a+4,a+5],["Il numero deve stare strettamente tra i due estremi."],"Escludi i due estremi: non sono né maggiori né minori nel modo richiesto.",""+(a+2)+" è compreso tra "+a+" e "+(a+4)+".")
      ])}
      n=rnd(2,6);return pick([
        numeric(area,"pattern","Generalizzare una regola",L,"Completa la sequenza dei quadrati: "+(n*n)+", "+((n+1)*(n+1))+", "+((n+2)*(n+2))+", "+((n+3)*(n+3))+", ___",(n+4)*(n+4),["Ogni termine è un numero moltiplicato per sé stesso.","Il numero successivo è "+(n+4)+"×"+(n+4)+"."],"Individua i numeri che, moltiplicati per sé stessi, danno i termini della sequenza.","Il termine successivo è "+((n+4)*(n+4))+"."),
        choice(area,"pattern","Riconoscere una regola",L,"Quale numero completa la sequenza: 3, 6, 12, 24, ___?",48,[36,30,42],["Ogni numero è il doppio del precedente."],"La regola non aggiunge sempre la stessa quantità: moltiplica per 2.","Il numero successivo è 24 × 2 = 48.")
      ]);
    }
    return numeric("calcolo","somma","Calcolare",L,"Quanto fa 2 + 2?",4,["Aggiungi due unità."],"Conta sulle dita.","Il risultato è 4.");
  }
  window.MathKidsEngine={generate,levelNames:["Facile","Intermedio","Avanzato","Esperto"]};
})();