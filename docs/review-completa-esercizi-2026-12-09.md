# Review approfondita MathKids — 9 dicembre 2026

**Repository:** [albertodesi/mathkids-webapp](https://github.com/albertodesi/mathkids-webapp)  
**Branch:** `main`  
**Ambito:** motore degli esercizi, consegne, risposte, distrattori, aiuti, spiegazioni, progressione, rappresentazioni visuali, sessioni e test automatici.

## 1. Sintesi esecutiva

Il catalogo attuale contiene **176 modelli** (22 per ciascuna delle 8 aree) e **407 abbinamenti modello/livello**. La review ha trovato e corretto difetti sostanziali: quesiti che anticipavano la risposta, domande prive dei dati da confrontare, alternative multiple che potevano essere corrette, distrattori errati, formulazioni grammaticalmente scorrette e visual non coerenti con il testo.

La validazione automatica ora copre molto meglio la coerenza dei dati e dei visual. Non è però corretto considerare MathKids già validato didatticamente: rimangono problemi di varietà, progressione tra livelli, sovrapposizione di competenze e calibrazione curricolare.

**Giudizio:** prototipo tecnicamente più robusto, adatto a una fase di prova supervisionata; non ancora uno strumento didattico validato per uso autonomo sistematico o per tutte le classi dalla prima alla quinta.

## 2. Metodo e copertura

La review ha incluso:

- lettura statica di `js/exercises.js`, `js/visuals.js`, `index.html`, test e documentazione;
- verifica della struttura di tutti i 176 modelli e dei 407 livelli ammessi;
- esecuzione isolata del motore con campionamento diretto di **80 varianti per ogni abbinamento modello/livello**: 32.560 quesiti;
- campionamento del generatore generale `generate(area, livello)`: **16.000 quesiti**, 500 per ognuna delle 32 combinazioni area/livello;
- generazione di **5 banche indipendenti da 1.000 esercizi**;
- controlli specifici di formule, opzioni, risposte univoche, visual e casi limite;
- esecuzione della pipeline GitHub Actions, che include la simulazione browser dell'intero percorso dello studente.

I campionamenti verificano le varianti effettivamente generate nei campioni e non costituiscono una dimostrazione matematica per ogni combinazione casuale possibile. La verifica pedagogica richiede inoltre docenti e bambini in situazione reale.

## 3. Esiti quantitativi

| Controllo | Esito |
|---|---:|
| Modelli registrati | 176 |
| Modelli per area | 22 × 8 |
| Abbinamenti modello/livello | 407 |
| Campioni diretti sui modelli | 32.560 |
| Campioni del generatore generale | 16.000 |
| Banche da 1.000 esercizi | 5 su 5 complete |
| Unicità testuale all'interno di ciascuna banca | 1.000/1.000 |
| Distribuzione per area nelle banche | 125 per area |
| Tipi di esercizio rilevati | 6 |

La suite motore di GitHub Actions ha verificato 176/176 modelli, generato cinque banche complete e controllato migliaia di quesiti. La simulazione browser è stata eseguita sul ramo aggiornato e ha verificato la generazione dei 407 abbinamenti, rendering dei visual, invio di risposte corrette/errate, sessioni standard e giornaliere e persistenza dei progressi.

**Nota sulla pipeline:** il risultato del workflow e il deploy su Pages vanno letti dalla run collegata alla revisione più recente, non da una precedente esecuzione. [Apri GitHub Actions](https://github.com/albertodesi/mathkids-webapp/actions).

## 4. Difetti individuati e correzioni applicate

| Area / modello | Problema rilevato | Intervento |
|---|---|---|
| MIS-20 – pagamento con monete | L'importo era già scritto nella domanda: il bambino doveva soltanto ripeterlo. | Riscritta la consegna come composizione del valore delle monete; test e visual allineati. |
| TAB-05 – confronto prodotti | Si chiedeva quale prodotto fosse maggiore senza mostrare i prodotti. | Inserite entrambe le moltiplicazioni nel testo e collegata la risposta al secondo prodotto. |
| LOG-01 – intruso | Il numero scelto poteva essere pari, quindi non esisteva un intruso univoco. | Generazione vincolata a un numero dispari. |
| LOG-04, LOG-07, LOG-11, LOG-17 | Gli intervalli potevano contenere più numeri pari validi tra le opzioni. | Intervalli e distrattori modificati per garantire una sola risposta coerente. |
| REL-04 | L'ingresso variava ma la consegna e la risposta restavano fisse. | Ingresso e uscita ora cambiano insieme secondo la regola del doppio. |
| REL-08, REL-14 | La tabella usava sempre la stessa regola e gli stessi ingressi. | Regola e ingressi parametrizzati; verificata la corrispondenza ingresso/uscita. |
| MIS-04, MIS-11, MIS-15, MIS-20 | Accordo singolare/plurale scorretto quando il numero di monete era 1. | Forme singolari e plurali gestite separatamente. |
| MIS-09, MIS-10, MIS-16 | Formulazioni come “1 litri”, “1 millilitri” e “1 settimane”. | Accordo grammaticale corretto. |
| MIS-12 e testo comune | Una sostituzione lessicale globale trasformava “più plausibile” in “più possibile”. | Rimossa la sostituzione che produceva italiano innaturale. |
| GEO-19 – tangram | Il visual non distingueva correttamente triangoli piccoli e grandi. | Il renderer mostra i due insiemi nella quantità effettiva del quesito. |
| GEO-22 – orientamento linee | Il visual mostrava rette/curve/spezzate, mentre il testo chiedeva verticale/orizzontale/obliqua. | Aggiunto un visual coerente con le tre direzioni richieste. |
| MIS-13 – intervalli di tempo | Il visual mostrava soltanto l'orario iniziale. | Mostra ora inizio e fine. È stata corretta anche una regressione JavaScript rilevata dalla simulazione browser. |
| DAT-01 (generatore generale) | Le frequenze potevano pareggiare quando la domanda chiedeva un massimo o minimo. | I dati generati per quel confronto sono distinti. |
| DAT-13 | La differenza richiesta poteva risultare negativa rispetto alla formulazione “in più”. | I dati sono generati in modo che la prima quantità sia maggiore. |
| TAB-20 | Alcuni distrattori della famiglia moltiplicazione/divisione potevano coincidere con una risposta corretta. | Distrattori resi incompatibili con l'identità richiesta. |
| CAL-08 – stima | “Arrotondando alle decine” non esplicitava che si dovessero arrotondare entrambi gli addendi. | Consegna resa esplicita e aggiunto test della formula di stima. |

I controlli corrispondenti sono stati inseriti in `tests/engine.test.cjs` e `tests/user-simulation.cjs`, così da ridurre il rischio che le stesse anomalie ricompaiano.

## 5. Varietà e ripetizione

Il catalogo ha un numero elevato di identificativi, ma questo non coincide con la stessa quantità di strutture cognitive indipendenti. Molti modelli cambiano soltanto numeri, nomi o opzioni; alcuni conservano la stessa frase per tutti i livelli.

Nel campione di 80 generazioni per combinazione, **60 dei 407 abbinamenti hanno prodotto una sola formulazione testuale distinta** e 183 ne hanno prodotte meno di 20. Il conteggio considera il testo della domanda, non l'ordine o la variazione delle opzioni: è quindi un indicatore della ripetizione delle consegne, non una misura completa della varietà dell'intero item.

Aree che richiedono un lavoro di diversificazione:
- modelli di classificazione, riconoscimento di proprietà e lessico geometrico con consegne fisse;
- alcune domande su eventi casuali, strumenti di misura, solidi e ordinamento di indizi;
- modelli in cui cambia il dato numerico ma non cambia la strategia richiesta;
- modelli che condividono lo stesso generatore o la stessa struttura con un diverso identificativo.

**Raccomandazione:** misurare la varietà su tutta la domanda (testo, dati, immagine, opzioni e abilità richiesta) e progettare più strutture cognitive per i modelli con ripetizione elevata. Non aumentare semplicemente il numero di ID.

## 6. Progressione e livelli

I livelli Facile, Intermedio, Avanzato ed Esperto sono etichette interne. Nel codice alcuni modelli usano parametri numerici diversi in base al livello; altri riutilizzano la stessa consegna e la stessa azione cognitiva su più livelli. La presenza di quattro livelli non dimostra quindi una progressione didattica regolare.

Da completare:
1. definire i prerequisiti per ogni competenza;
2. ordinare i livelli per complessità numerica, numero di passaggi, astrazione e autonomia richiesta;
3. evitare che il livello più alto aumenti soltanto i numeri;
4. introdurre varianti che cambino la rappresentazione o il ragionamento richiesto;
5. validare la difficoltà empiricamente con alunni, non soltanto con intervalli numerici.

## 7. Osservazioni qualitative ancora aperte

Queste sono priorità di revisione, non errori tutti già dimostrati dal test automatico:

- **Geometria:** GEO-04 chiede di contare i lati dei quadrati prima di unirli; la formulazione e la competenza dichiarata (“comporre figure”) non sono perfettamente allineate. GEO-11 conta figure separate: non misura davvero la composizione di una figura.
- **Problemi:** alcuni modelli di selezione e ordinamento delle azioni sono domande a scelta multipla con distrattori poco realistici; vanno rivisti per misurare il ragionamento e non soltanto l'eliminazione di opzioni assurde.
- **Dati e probabilità:** alcuni modelli usano esempi statici. È necessario ampliare situazioni e rappresentazioni per evitare che la risposta sia memorizzata.
- **Aiuti e spiegazioni:** sono presenti su tutti gli esercizi, ma la loro qualità deve essere verificata caso per caso: un suggerimento non deve contenere direttamente la risposta, e la spiegazione dovrebbe chiarire il procedimento, non limitarsi a ribadire il risultato.
- **Visual:** il controllo E2E dimostra che i visual vengono renderizzati e che alcuni visual specifici sono coerenti con i dati; non certifica che ogni visual sia didatticamente necessario o efficace.
- **Risposte aperte:** il controllo è basato soprattutto sulla normalizzazione testuale/numerica. Le risposte equivalenti espresse con unità, parole o procedimenti diversi potrebbero essere respinte, salvo i casi gestiti espressamente.

## 8. Copertura curricolare

Il profilo iniziale consente di selezionare la classe dalla prima alla quinta, ma il motore e i contenuti restano progettati prevalentemente per la seconda primaria. La selezione della classe non equivale a cinque curricoli distinti: il motore assegna inoltre ai quesiti una fascia di classe seconda.

Prima di presentare il prodotto come calibrato per tutte le classi occorre:
- mappare ogni modello e ogni livello agli obiettivi della classe corretta;
- separare contenuti essenziali, consolidamento e ampliamento;
- verificare prerequisiti e contenuti non ancora affrontati;
- controllare la corrispondenza con il curricolo verticale effettivamente adottato dalla scuola.

## 9. Conclusione e decisioni consigliate

**Non aggiungerei nuove aree o nuovi modelli prima di completare tre attività:**
1. diversificare i modelli con bassa varietà e rendere esplicita la progressione tra livelli;
2. rivedere manualmente coerenza tra abilità, consegna, aiuto, spiegazione e visual per ogni modello;
3. svolgere una prova pilota con docenti e bambini, registrando errori, tempi, richieste di aiuto e comprensione delle consegne.

La review automatica aumenta la fiducia nella coerenza tecnica del generatore; non sostituisce la revisione indipendente di docenti né la sperimentazione con alunni.

## 10. Matrice analitica dei 407 abbinamenti

Per una verifica puntuale è disponibile anche la [matrice CSV dei 407 abbinamenti modello/livello](review-matrice-407-modello-livello.csv). Contiene, per ogni abbinamento generabile, un esempio campionato di consegna, risposta attesa, tipo di risposta, dati/opzioni, aiuto, spiegazione, passaggi e parametri visuali. È un campione riproducibile con seed deterministico, non l'insieme di tutte le varianti casuali possibili.

## 11. Registro completo dei modelli

Il registro seguente riporta tutti i 176 modelli presenti nel branch esaminato, le competenze dichiarate, i livelli in cui vengono generati e la fascia curricolare impostata nel codice. La fascia è un metadato del progetto, non una certificazione dell'adeguatezza didattica.

### Calcolo

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| CAL-01 | Comporre e scomporre numeri | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-02 | Localizzare numeri sulla linea | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-03 | Confrontare e quantificare differenze | Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-04 | Trovare un termine sconosciuto | Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-05 | Stimare prima di calcolare | Avanzato, Esperto | Ampliamento |
| CAL-06 | Verificare un'operazione | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| CAL-07 | Ordinare numeri usando valore posizionale | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-08 | Stimare somme arrotondando alle decine | Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-09 | Individuare e correggere un errore di calcolo | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| CAL-10 | Completare una decina | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-11 | Confrontare strategie di calcolo | Avanzato, Esperto | Ampliamento |
| CAL-12 | Associare un'operazione a una situazione | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-13 | Riconoscere come cambia una somma | Avanzato, Esperto | Ampliamento |
| CAL-14 | Completare una decina con numeri diversi | Facile | Fondamentale/consolidamento |
| CAL-15 | Ordinare numeri a due cifre | Facile | Fondamentale/consolidamento |
| CAL-16 | Riconoscere numeri pari | Facile | Fondamentale/consolidamento |
| CAL-17 | Rappresentare numeri con abaco | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-18 | Collegare cifre e parole | Facile, Intermedio | Fondamentale/consolidamento |
| CAL-19 | Completare salti sulla linea dei numeri | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-20 | Mantenere in equilibrio un'uguaglianza | Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-21 | Eseguire una catena di operazioni in sequenza | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| CAL-22 | Completare una numerazione all'indietro | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |

### Tabelline e divisioni

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| TAB-01 | Leggere righe e colonne | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-02 | Ricavare un fattore | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-03 | Distribuire in parti uguali | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-04 | Contare quanti gruppi si formano | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| TAB-05 | Confrontare prodotti | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| TAB-06 | Interpretare il resto | Avanzato, Esperto | Ampliamento |
| TAB-07 | Collegare doppio e metà | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-08 | Ricostruire una dimensione dello schieramento | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-09 | Interpretare una divisione con resto | Avanzato, Esperto | Ampliamento |
| TAB-10 | Confrontare gruppi di uguale grandezza | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-11 | Individuare un errore in una tabellina | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-12 | Scegliere tra moltiplicazione e divisione | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-13 | Riconoscere prodotti equivalenti | Avanzato, Esperto | Ampliamento |
| TAB-14 | Calcolare il doppio come somma ripetuta | Facile | Fondamentale/consolidamento |
| TAB-15 | Riconoscere gruppi uguali in uno schema | Facile | Fondamentale/consolidamento |
| TAB-16 | Scegliere l'operazione per gruppi uguali | Facile | Fondamentale/consolidamento |
| TAB-17 | Rappresentare moltiplicazioni con oggetti | Facile, Intermedio | Fondamentale/consolidamento |
| TAB-18 | Distribuire oggetti in parti uguali | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-19 | Calcolare il totale da uno schieramento | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-20 | Collegare moltiplicazione e divisione | Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-21 | Rappresentare gruppi di tre con una moltiplicazione | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| TAB-22 | Confrontare due modi di distribuire una quantità | Intermedio, Avanzato | Fondamentale/consolidamento |

### Problemi

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| PRO-01 | Combinare due quantità | Facile, Intermedio | Fondamentale/consolidamento |
| PRO-02 | Confrontare quantità | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-03 | Riconoscere dati non necessari | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| PRO-04 | Risolvere partendo dal risultato | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| PRO-05 | Seguire l'ordine delle azioni | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| PRO-06 | Associare dati e domanda | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-07 | Formulare la domanda coerente con i dati | Facile, Intermedio | Fondamentale/consolidamento |
| PRO-08 | Individuare il dato necessario mancante | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| PRO-09 | Scegliere una strategia risolutiva | Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-10 | Valutare la plausibilità del risultato | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| PRO-11 | Risolvere una situazione in due passaggi | Avanzato, Esperto | Ampliamento |
| PRO-12 | Confrontare due procedure risolutive | Avanzato, Esperto | Ampliamento |
| PRO-13 | Rappresentare un problema con schema | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-14 | Scegliere la domanda che richiede un totale | Facile | Fondamentale/consolidamento |
| PRO-15 | Associare una situazione all'operazione | Facile | Fondamentale/consolidamento |
| PRO-16 | Riconoscere il dato necessario | Facile | Fondamentale/consolidamento |
| PRO-17 | Rappresentare un problema con parti e totale | Facile, Intermedio | Fondamentale/consolidamento |
| PRO-18 | Ordinare le azioni di un problema | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-19 | Selezionare i dati utili in un problema | Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-20 | Confrontare strategie per risolvere un problema | Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-21 | Scegliere la domanda coerente con un'operazione | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| PRO-22 | Capire quale dato manca per rispondere | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |

### Geometria

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| GEO-01 | Classificare poligoni | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-02 | Riconoscere solidi da oggetti | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-03 | Seguire spostamenti su griglia | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-04 | Comporre figure | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| GEO-05 | Descrivere posizioni e direzioni | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-06 | Collegare facce e solidi | Avanzato, Esperto | Ampliamento |
| GEO-07 | Classificare figure per proprietà | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-08 | Riconoscere una figura simmetrica | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| GEO-09 | Tradurre istruzioni in un percorso | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-10 | Associare solidi e superfici | Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-11 | Comporre figure con forme semplici | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| GEO-12 | Descrivere posizione rispetto a riferimenti | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-13 | Contare lati e vertici di poligoni | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-14 | Classificare figure in base ai lati | Facile | Fondamentale/consolidamento |
| GEO-15 | Riconoscere posizioni reciproche | Facile | Fondamentale/consolidamento |
| GEO-16 | Contare i vertici delle figure | Facile | Fondamentale/consolidamento |
| GEO-17 | Riconoscere linee rette e curve | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-18 | Misurare contorni su una griglia | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-19 | Comporre figure con forme semplici | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-20 | Localizzare caselle su una griglia | Facile, Intermedio | Fondamentale/consolidamento |
| GEO-21 | Seguire un percorso codificato con cambi di direzione | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| GEO-22 | Distinguere linee verticali, orizzontali e oblique | Facile, Intermedio | Fondamentale/consolidamento |

### Misure e tempo

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| MIS-01 | Scegliere unità e stime | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-02 | Leggere orari | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-03 | Confrontare misure omogenee | Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-04 | Comporre importi | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-05 | Calcolare durate | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| MIS-06 | Comporre unità equivalenti | Avanzato, Esperto | Ampliamento |
| MIS-07 | Ordinare misure espresse nella stessa unità | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-08 | Scegliere lo strumento di misura adatto | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-09 | Confrontare capacità in situazioni concrete | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-10 | Ricavare informazioni da un calendario | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-11 | Comporre e confrontare somme in euro | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-12 | Stimare masse plausibili | Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-13 | Calcolare intervalli temporali semplici | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| MIS-14 | Scegliere uno strumento per misurare | Facile | Fondamentale/consolidamento |
| MIS-15 | Comporre piccole quantità di denaro | Facile | Fondamentale/consolidamento |
| MIS-16 | Collegare giorni e settimane | Facile | Fondamentale/consolidamento |
| MIS-17 | Confrontare masse con una bilancia | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-18 | Confrontare capacità di contenitori | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-19 | Leggere giorni e settimane su un calendario | Facile, Intermedio | Fondamentale/consolidamento |
| MIS-20 | Comporre un prezzo con monete diverse | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-21 | Leggere un orario su un orologio analogico | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| MIS-22 | Calcolare il resto in una compravendita | Intermedio, Avanzato | Fondamentale/consolidamento |

### Logica

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| LOG-01 | Classificare per proprietà | Facile, Intermedio | Fondamentale/consolidamento |
| LOG-02 | Individuare regole alternate | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-03 | Ordinare informazioni | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-04 | Soddisfare più condizioni | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-05 | Contare possibilità | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-06 | Valutare affermazioni condizionali | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-07 | Classificare applicando due criteri | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-08 | Riconoscere regolarità in sequenze figurali | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-09 | Ordinare elementi da indizi indiretti | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-10 | Valutare proprietà numeriche | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-11 | Trovare soluzioni che rispettano vincoli | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-12 | Individuare il punto in cui una regola cambia | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| LOG-13 | Contare possibilità senza ripetizioni | Avanzato, Esperto | Ampliamento |
| LOG-14 | Completare una sequenza semplice | Facile | Fondamentale/consolidamento |
| LOG-15 | Riconoscere una proprietà dei numeri | Facile | Fondamentale/consolidamento |
| LOG-16 | Ricavare un ordine da indizi | Facile | Fondamentale/consolidamento |
| LOG-17 | Classificare oggetti secondo due proprietà | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-18 | Completare sequenze di figure | Facile, Intermedio | Fondamentale/consolidamento |
| LOG-19 | Risolvere indizi su una griglia | Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-20 | Seguire e correggere un percorso di istruzioni | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-21 | Riconoscere l'operatore di una sequenza | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| LOG-22 | Risolvere un indovinello usando più indizi | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |

### Dati e previsioni

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| DAT-01 | Leggere dati organizzati | Facile, Intermedio | Fondamentale/consolidamento |
| DAT-02 | Confrontare frequenze | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-03 | Individuare la categoria più frequente | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| DAT-04 | Ricostruire un dato | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| DAT-05 | Valutare possibilità intuitive | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| DAT-06 | Distinguere domande sui dati | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-07 | Interpretare un pittogramma | Facile, Intermedio | Fondamentale/consolidamento |
| DAT-08 | Leggere una tabella a doppia entrata | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| DAT-09 | Confrontare categorie di dati | Facile, Intermedio | Fondamentale/consolidamento |
| DAT-10 | Scegliere una domanda per raccogliere dati | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-11 | Distinguere possibile, impossibile e certo | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-12 | Formulare una previsione basata sui dati | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| DAT-13 | Ricavare totale e differenza da un grafico | Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-14 | Scegliere una domanda per un'indagine | Facile | Fondamentale/consolidamento |
| DAT-15 | Riconoscere un evento impossibile | Facile | Fondamentale/consolidamento |
| DAT-16 | Leggere un pittogramma semplice | Facile | Fondamentale/consolidamento |
| DAT-17 | Raccogliere dati con segni di conteggio | Facile, Intermedio | Fondamentale/consolidamento |
| DAT-18 | Leggere una tabella a doppia entrata visuale | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-19 | Rappresentare dati in un grafico | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-20 | Confrontare eventi possibili in un sacchetto | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-21 | Leggere un pittogramma con simbolo di valore variabile | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| DAT-22 | Confrontare categorie in un grafico | Intermedio, Avanzato | Fondamentale/consolidamento |

### Relazioni

| Modello | Competenza dichiarata | Livelli previsti | Fascia dichiarata |
|---|---|---|---|
| REL-01 | Applicare una regola input-output | Facile, Intermedio | Fondamentale/consolidamento |
| REL-02 | Individuare una regola da esempi | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| REL-03 | Invertire una trasformazione | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| REL-04 | Completare corrispondenze | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-05 | Riconoscere corrispondenze multiple | Avanzato, Esperto | Ampliamento |
| REL-06 | Applicare trasformazioni in sequenza | Avanzato, Esperto | Ampliamento |
| REL-07 | Ricostruire una regola additiva inversa | Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-08 | Completare una tabella di corrispondenze | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-09 | Applicare una regola moltiplicativa | Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-10 | Confrontare due regole di trasformazione | Avanzato, Esperto | Ampliamento |
| REL-11 | Raggruppare coppie secondo una relazione | Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-12 | Individuare un'uscita errata di una macchina | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
| REL-13 | Seguire una catena di trasformazioni | Avanzato, Esperto | Ampliamento |
| REL-14 | Completare una tabella con una regola | Facile | Fondamentale/consolidamento |
| REL-15 | Ricostruire un ingresso conoscendo l'uscita | Facile | Fondamentale/consolidamento |
| REL-16 | Riconoscere una relazione di doppio | Facile | Fondamentale/consolidamento |
| REL-17 | Completare una tabella ingresso-uscita | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-18 | Seguire due regole in sequenza | Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-19 | Collegare elementi secondo una regola | Facile, Intermedio | Fondamentale/consolidamento |
| REL-20 | Ricostruire il numero di partenza | Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-21 | Applicare una regola rappresentata da una freccia | Facile, Intermedio, Avanzato | Fondamentale/consolidamento |
| REL-22 | Scoprire una regola da più coppie di esempi | Intermedio, Avanzato, Esperto | Fondamentale/consolidamento |
