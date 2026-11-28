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
  const choice=(area,topic,skill,L,prompt,answer,wrong,steps,hint,explanation)=>base(area,topic,skill,L,"multiple-choice",prompt,{options:[...new Set([String(answer),...wrong.map(String)])].slice(0,4).sort(()=>Math.random()-.5)},String(answer),steps,hint,explanation);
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
      a=rnd(120,450);b=rnd(20,Math.min(180,a-1));return problem(area,"strategie","Scegliere una strategia di calcolo",L,"In una raccolta ci sono "+a+" figurine. Se ne regalano "+b+" e poi se ne ricevono  "+rnd(10,30)+". Quante figurine ci sono alla fine?",a-b+20,["Sottrai le figurine regalate.","Aggiungi quelle ricevute."],"Risolvi nell'ordine in cui accadono le azioni.","Prima diminuiscono, poi aumentano. (Per questo esercizio il numero ricevuto è 20.)");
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
      if(L===0)return pick([
        choice(area,"figure-piane","Riconoscere figure piane",L,"Quale figura ha tre lati?", "triangolo",["quadrato","rettangolo","cerchio"],["Conta i lati del contorno."],"Pensa alla figura con tre segmenti.","Il triangolo ha tre lati."),
        truth(area,"linee","Distinguere linee aperte e chiuse",L,"Una linea chiusa delimita una regione.",true,["Una linea chiusa torna al punto di partenza."],"Immagina un contorno senza interruzioni.","Una linea chiusa separa una regione interna da quella esterna.")
      ]);
      if(L===1)return pick([
        numeric(area,"poligoni","Contare lati e vertici",L,"Quanti vertici ha un esagono?",6,["Conta i punti in cui si incontrano due lati."],"Ogni lato incontra il successivo in un vertice.","Un esagono ha sei lati e sei vertici."),
        truth(area,"quadrilateri","Riconoscere proprietà dei quadrilateri",L,"Un rettangolo ha quattro angoli retti.",true,["Ricorda la forma delle finestre o dei quaderni."],"Gli angoli del rettangolo sono tutti uguali.","Il rettangolo ha quattro angoli retti.")
      ]);
      if(L===2)return order(area,"perimetro-intuitivo","Ordinare lunghezze di contorni",L,"Ordina questi lati dal più corto al più lungo (in cm).",[ "3","7","5","4" ],["3","4","5","7"],["Confronta prima le unità.","Metti i numeri in ordine crescente."],"Il numero più piccolo viene per primo.","L'ordine crescente va dal valore minore al maggiore.");
      return truth(area,"simmetria","Riconoscere la simmetria",L,"Se una figura può essere divisa in due parti speculari da una linea, quella linea è un asse di simmetria.",true,["Le due metà devono corrispondere come in uno specchio."],"Immagina di piegare la figura lungo la linea.","Un asse di simmetria divide la figura in due parti speculari.");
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
      a=rnd(2,5);return truth(area,"stime","Valutare una misura plausibile",L,"Una matita è lunga circa 15 metri.",false,["Confronta la lunghezza con un oggetto che conosci."],"Una matita sta in una mano: 15 metri sarebbero enormi.","La frase è falsa: una matita misura circa 15 centimetri, non metri.");
    }
    if(area==="logica"){
      if(L===0){a=rnd(2,8);return gap(area,"sequenze","Individuare una regola",L,"Completa la sequenza: 2, 4, 6, 8, ___",10,["La sequenza aumenta sempre di 2."],"Aggiungi 2 al numero precedente.","La regola è +2.")}
      if(L===1)return order(area,"ordinamento","Ordinare numeri",L,"Metti i numeri in ordine crescente.",["18","7","25","12"],["7","12","18","25"],["Parti dal numero con meno decine."],"Crescente significa dal più piccolo al più grande.","L'ordine crescente parte dal valore minore.")
      if(L===2){a=rnd(3,8);return truth(area,"deduzione","Valutare un'affermazione logica",L,"Il numero "+(a*2)+" è pari e maggiore di "+(a*2-1)+".",true,["Un numero pari è divisibile in due gruppi uguali."],"Controlla entrambe le informazioni.","Entrambe le condizioni sono vere.")}
      return numeric(area,"pattern","Generalizzare una regola",L,"Completa la sequenza: 1, 4, 9, 16, ___",25,["Sono quadrati: 1×1, 2×2, 3×3, 4×4.","Il successivo è 5×5."],"Osserva 1, 4, 9 e 16 come prodotti di un numero per sé stesso.","Il numero successivo è 25, cioè 5×5.");
    }
    return numeric("calcolo","somma","Calcolare",L,"Quanto fa 2 + 2?",4,["Aggiungi due unità."],"Conta sulle dita.","Il risultato è 4.");
  }
  window.MathKidsEngine={generate,levelNames:["Facile","Intermedio","Avanzato","Esperto"]};
})();