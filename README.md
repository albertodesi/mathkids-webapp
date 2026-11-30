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
- Catalogo strutturato di **128 modelli didattici**, 16 per ciascuna area.
- Prime rappresentazioni visive contestuali: schieramenti, percorsi su griglia, grafici a barre, righelli, poligoni e orologi. Ogni modello identifica una specifica azione cognitiva (per esempio ricostruire un dato, interpretare il resto, individuare una regola da esempi o confrontare frequenze) ed è parametrizzato con dati variabili.
- I modelli sono mescolati con i generatori preesistenti: il catalogo amplia la varietà, ma non costituisce ancora una banca di 1.000 strutture cognitive indipendenti. Le varianti dello stesso modello restano esercizi della stessa famiglia.
- Selezione delle sessioni senza ripetizioni già svolte sul dispositivo; nel livello facile alterna modelli catalogati e generatori di base, privilegiando famiglie di esercizio e argomenti diversi prima di riproporre una stessa struttura.
- Tipologie diverse: scelta multipla, risposta numerica libera, completamento, ordinamento, vero/falso e problemi a più passaggi.
- Generatori con dati e contesti variabili, esercizi inversi, problemi a uno o più passaggi, completamenti, confronti, schieramenti, stime, lettura di tabelle e grafici, probabilità intuitiva, regole, corrispondenze e vincoli.
- Esercizi ispirati anche alle strutture didattiche del quaderno operativo *Matematica 2ª* di Pianetabambini.it (sequenze, valore posizionale, calcolo in colonna, gruppi uguali, schieramenti, misure e geometria), senza riprodurre le schede originali.
- I livelli avanzato ed esperto introducono ampliamenti come perimetro, simmetria, analisi di dati, eventi casuali, relazioni e ragionamento con più vincoli.
- Suggerimenti, spiegazioni e passaggi di soluzione dopo la risposta.
- Progressi salvati localmente sul dispositivo (localStorage); nessun account o backend.
- PWA e service worker per l'uso offline dopo il primo caricamento.

## Struttura
- `index.html`: struttura della pagina, navigazione e gestione delle sessioni.
- `js/exercises.js`: generatore, archivio da 1.000 esercizi, 128 modelli didattici e metadati.
- `js/visuals.js`: sistema separato di template visivi; sceglie una rappresentazione in base a modello, area e consegna e la renderizza senza dipendenze esterne.

### Template visivi
Il renderer è organizzato per famiglie riutilizzabili: schieramenti e gruppi, linea dei numeri/righello, schema parti-totale, grafici a colonne, pittogrammi, monete, orologio interattivo, figure geometriche/simmetria, macchine input-output, sequenze e percorsi su griglia. I modelli possono specificare un visual esplicito; in assenza di questo il renderer applica una regola di inferenza basata su area e argomento. Le rappresentazioni sono un supporto didattico e vanno controllate per coerenza con il singolo esercizio.

Ogni esercizio contiene area, dominio, argomento, competenza, livello, famiglia di esercizio e, quando proviene dal catalogo, un identificativo stabile del modello didattico. Include inoltre risposta attesa, suggerimento, spiegazione e passaggi di soluzione. Le domande sono formulate in modo originale: le fonti orientano la scelta degli ambiti, delle competenze e delle tipologie, non sono una banca dati da cui vengono copiati gli esercizi. La guida INVALSI 2025 è usata come riferimento per la copertura degli ambiti e delle dimensioni; non implica che MathKids replichi la prova o ne costituisca una simulazione ufficiale.

## Riferimenti didattici
- [INVALSI – Prove ed esempi, Grado 2 (classe II primaria)](https://www.invalsi.it/rilevazioni-nazionali/prove-invalsi-esempi/)
- [INVALSI – Guida alla lettura della prova di Matematica, Grado 2, a.s. 2024/2025](https://invalsi-areaprove.cineca.it/docs/2025/Rilevazioni_Nazionali/Strumenti/Guida_MAT_G02_MS2025.pdf)
- [OILER – Matematica seconda primaria](https://it.oiler.education/scuola/materiali/primaria/matematica-seconda-elementare)
- [Istituto Comprensivo Pascoli – Matematica classe seconda](https://istitutocomprensivopascoli.edu.it/scheda-didattica/matematica-classe-seconda/)
- [Curricolo verticale I.C. Sonofri – Classe seconda](https://www.icsonofri.edu.it/sito/curricolo_istituto/ClasseSeconda_Scuola-Primaria.pdf)
- [YouMath – Matematica seconda elementare](https://www.youmath.it/scuola-primaria/matematica-scuola-primaria/seconda-elementare.html), indicato come risorsa di consultazione tematica.

I curricoli possono variare tra istituti e nel corso dell'anno. Prima di usare l'app come percorso didattico strutturato, confrontare gli argomenti con la programmazione effettiva della classe.

## Stack
HTML, CSS e JavaScript vanilla. Nessuna dipendenza runtime o licenza commerciale.


## Verifica pedagogica

La progettazione è stata riesaminata rispetto alla guida INVALSI Grado 2 e alle Indicazioni nazionali applicabili alla classe di riferimento. La verifica tecnica automatizzata non equivale a una validazione da parte di docenti o a una sperimentazione con alunni. I criteri e i limiti sono descritti in [docs/verifica-pedagogica.md](docs/verifica-pedagogica.md).

