# MathKids

Web app leggera per esercitarsi in matematica nella scuola primaria, con un profilo iniziale selezionabile dalla **prima alla quinta classe**. La selezione viene salvata sul dispositivo. La copertura didattica completa e calibrata per ciascuna classe è in fase di estensione: il catalogo attuale deriva ancora in larga parte dalla progettazione originaria per la seconda primaria.

🚀 **[Apri MathKids](https://albertodesi.github.io/mathkids-webapp/)**

## Profilo scolastico
- All’avvio viene richiesta la classe frequentata (1ª–5ª primaria).
- La classe selezionata resta memorizzata sul dispositivo e può essere cambiata dalla home.
- **Nota importante:** la selezione del profilo è attiva, ma non equivale ancora a cinque curricoli distinti. I contenuti attuali non sono ancora stati integralmente rimappati e validati per tutte le classi; non vanno quindi considerati già calibrati dalla prima alla quinta.

## Cosa include
- Otto aree: numeri e calcolo; tabelline e divisioni; problemi; geometria; misure e tempo; logica; dati e previsioni; relazioni e funzioni.
- Quattro livelli progressivi. I livelli avanzato ed esperto includono attività di ragionamento e ampliamento: non indicano che ogni argomento sia un obiettivo obbligatorio di seconda.
- Archivio generato di **1.000 esercizi per sessione**, distribuiti tra le otto aree e quattro livelli; ogni avvio crea una banca varia e bilanciata per area.
- Catalogo strutturato di **176 modelli didattici**, 22 per ciascuna area.
- Sistema di template visivi dedicato (`js/visuals.js`): abaco, valore posizionale, linea dei numeri, bilancia, schieramenti, distribuzione, diagrammi parti-totale, griglie, linee, forme, calendario, monete, tabelle, grafici, pittogrammi, tacche di conteggio, insiemi, macchine e sequenze. Ogni modello identifica una specifica azione cognitiva (per esempio ricostruire un dato, interpretare il resto, individuare una regola da esempi o confrontare frequenze) ed è parametrizzato con dati variabili. I 16 modelli aggiunti includono catene di calcolo, numerazioni all'indietro, gruppi di tre, confronto delle domande, percorsi codificati con svolte, lettura dell'orologio, resto, indovinelli numerici, pittogrammi con scala variabile e regole dedotte da coppie.
- I modelli sono mescolati con i generatori preesistenti: il catalogo amplia la varietà, ma non costituisce ancora una banca di 1.000 strutture cognitive indipendenti. Le varianti dello stesso modello restano esercizi della stessa famiglia.
- Selezione delle sessioni che privilegia esercizi e famiglie non ancora proposti sul dispositivo; quando le varianti disponibili sono esaurite, riprende quelle meno recenti senza duplicare consegne nella stessa sessione. La ricerca di nuove varianti ha un limite, per evitare che l'avvio di un allenamento resti bloccato.
- Tipologie diverse: scelta multipla, risposta numerica libera, completamento, ordinamento, vero/falso e problemi a più passaggi.
- Generatori con dati e contesti variabili, esercizi inversi, problemi a uno o più passaggi, completamenti, confronti, schieramenti, stime, lettura di tabelle e grafici, probabilità intuitiva, regole, corrispondenze e vincoli.
- Esercizi ispirati anche alle strutture didattiche del quaderno operativo *Matematica 2ª* di Pianetabambini.it (sequenze, valore posizionale, calcolo in colonna, gruppi uguali, schieramenti, misure e geometria), senza riprodurre le schede originali.
- I livelli avanzato ed esperto introducono ampliamenti come perimetro, simmetria, analisi di dati, eventi casuali, relazioni e ragionamento con più vincoli.
- Suggerimenti, spiegazioni e passaggi di soluzione dopo la risposta. Il visual di supporto è nascosto fino all'invio della risposta.
- Progressi salvati localmente sul dispositivo (localStorage); nessun account o backend.
- PWA e service worker per l'uso offline dopo il primo caricamento.

## Struttura
- `index.html`: struttura della pagina, navigazione e gestione delle sessioni.
- `js/exercises.js`: generatore, archivio da 1.000 esercizi, 176 modelli didattici (22 per area) e metadati.
- `js/visuals.js`: sistema separato di template visivi; sceglie una rappresentazione in base a modello, area e consegna e la renderizza senza dipendenze esterne.

### Template visivi
Il renderer è organizzato per famiglie riutilizzabili: schieramenti e gruppi, linea dei numeri/righello, schema parti-totale, grafici a colonne, pittogrammi, monete, orologio interattivo, figure geometriche/simmetria, macchine input-output, sequenze e percorsi su griglia. I modelli del catalogo usano visual espliciti quando sono disponibili dati coerenti con la consegna; il renderer non inventa un visual per i modelli catalogati privi di parametri espliciti. L'inferenza generica resta limitata agli esercizi non associati a un modello del catalogo. Le rappresentazioni sono un supporto didattico e vanno controllate per coerenza con il singolo esercizio.

Ogni esercizio contiene area, dominio, argomento, competenza, livello, famiglia di esercizio e, quando proviene dal catalogo, un identificativo stabile del modello didattico. Include inoltre risposta attesa, suggerimento, spiegazione e passaggi di soluzione. Le domande sono formulate in modo originale: le fonti orientano la scelta degli ambiti, delle competenze e delle tipologie, non sono una banca dati da cui vengono copiati gli esercizi. La guida INVALSI di classe II (a.s. 2020/21) e la prova di matematica per seconde pubblicata dall'I.C. Pascoli nel 2025 sono usate per osservare ambiti, processi e formati dei quesiti; non implica che MathKids replichi le prove o ne costituisca una simulazione ufficiale.


## Review qualità
- [Review approfondita di modelli, consegne, logiche e visual (9 dicembre 2026)](docs/review-completa-esercizi-2026-12-09.md). Include il registro dei 176 modelli, i campionamenti automatici, i difetti corretti e le attività didattiche ancora aperte.
- [Matrice dei 407 esempi modello/livello (CSV)](docs/review-matrice-407-modello-livello.csv). Include consegna, risposta, opzioni/dati, aiuto, spiegazione e visual campionato per ogni abbinamento.

## Riferimenti didattici
- [INVALSI – Guida alla lettura della prova di Matematica, classe II primaria, a.s. 2020/21](https://www.invalsi.it/wp-content/uploads/2024/09/2.-Guida-alla-lettura-Prova-di-Matematica-classe-II-primaria-Fascicolo-1-Guida_alla_lettura_MAT_G02_MS2021.pdf)
- [INVALSI – Guida alla lettura della prova di Matematica, Grado 2, a.s. 2024/2025](https://www.invalsi.it/wp-content/uploads/2025/09/Guida_MAT_G02_MS2025.pdf)
- [I.C. Pascoli – Prova di matematica per seconde (2025)](https://istitutocomprensivopascoli.edu.it/wp-content/uploads/2025/06/Prova-di-matematica-seconde-1.pdf)
- [OILER – Matematica seconda primaria](https://it.oiler.education/scuola/materiali/primaria/matematica-seconda-elementare)
- [Istituto Comprensivo Pascoli – Matematica classe seconda](https://istitutocomprensivopascoli.edu.it/scheda-didattica/matematica-classe-seconda/)
- [Curricolo verticale I.C. Sonofri – Classe seconda](https://www.icsonofri.edu.it/sito/curricolo_istituto/ClasseSeconda_Scuola-Primaria.pdf)
- [YouMath – Matematica seconda elementare](https://www.youmath.it/scuola-primaria/matematica-scuola-primaria/seconda-elementare.html), indicato come risorsa di consultazione tematica.


- [Maestra Lu – Matematica classe seconda, schede didattiche miste](https://maestralu.altervista.org/matematica-classe-seconda-schede-didattiche/)
- [Maestra Lu – Diario didattico di matematica, aprile 2026](https://maestralu.altervista.org/matematica-classe-seconda-aprile/)
- [La Teca Didattica – Attività e schede didattiche classe seconda](https://www.latecadidattica.it/seconda2016/seconda-16-17.htm)
- [Maestra MG – Seconda classe, matematica](https://maestramg.altervista.org/seconda-classe-matematica/)
- [Pianetabambini – Quaderno operativo di matematica, classe seconda](https://pianetabambini.it/shop/matematica-classe-2/)
- [MIM – Indicazioni Nazionali per il curricolo, 2025](https://www.mim.gov.it/documents/20182/0/INDICAZIONI_NAZIONALI_7_7_2025.pdf/63802aed-f9f4-dd6e-f427-c45aa9222f31?t=1751893295452&version=1.0)

Alcuni collegamenti già elencati in precedenti versioni (YouMath, OILER e il PDF del curricolo I.C. Sonofri) non sono stati leggibili integralmente durante questa revisione; sono quindi mantenuti come piste bibliografiche, non come fonti verificate in questo aggiornamento.

I curricoli possono variare tra istituti e nel corso dell'anno. Prima di usare l'app come percorso didattico strutturato, confrontare gli argomenti con la programmazione effettiva della classe.

## Audit qualità

La prima revisione statica della coerenza tra consegne, dati e rappresentazioni visuali è documentata in [docs/audit-qualita-2026-12-01.md](docs/audit-qualita-2026-12-01.md). Le correzioni sono state applicate; l'audit resta aperto fino all'esecuzione della pipeline aggiornata e alla verifica semantica dei restanti modelli.

## Test e qualità
- `npm test`: controlli sui generatori, sui 176 modelli, sulle opzioni, sulle risposte e su cinque generazioni della banca da 1.000 esercizi.
- `npm run test:e2e`: simulazione Playwright in Chromium di tutti i **407 abbinamenti modello/livello**, rendering dei visual, invio di risposte giuste e sbagliate, sessioni normali e sfida quotidiana, feedback, statistiche e persistenza.
- La pubblicazione su GitHub Pages avviene nello stesso workflow e solo se entrambi i test terminano correttamente.

La suite verifica il comportamento tecnico; non sostituisce la validazione didattica di un docente o la prova con bambini.

## Stack
HTML, CSS e JavaScript vanilla. Nessuna dipendenza runtime o licenza commerciale.


## Verifica pedagogica

La progettazione è stata riesaminata rispetto alla guida INVALSI Grado 2 e alle Indicazioni nazionali applicabili alla classe di riferimento. La verifica tecnica automatizzata non equivale a una validazione da parte di docenti o a una sperimentazione con alunni. I criteri e i limiti sono descritti in [docs/verifica-pedagogica.md](docs/verifica-pedagogica.md).

