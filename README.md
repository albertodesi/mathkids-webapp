# MathKids

Web app leggera per esercitarsi in matematica nella scuola primaria, con riferimento prevalente alla **classe seconda**.

🚀 **[Apri MathKids](https://albertodesi.github.io/mathkids-webapp/)**

## Cosa include
- Sei aree: numeri e calcolo; tabelline e divisioni; problemi; geometria; misure e tempo; logica.
- Quattro livelli progressivi. I livelli avanzato ed esperto includono attività di ragionamento e ampliamento: non indicano che ogni argomento sia un obiettivo obbligatorio di seconda.
- Esercizi generati da regole originali, con tipologie diverse: scelta multipla, risposta numerica libera, completamento, ordinamento, vero/falso e problemi a più passaggi.
- Generatori con dati e contesti variabili, esercizi inversi, problemi a uno o più passaggi, completamenti, confronti, schieramenti, stime e ragionamento.
- Esercizi ispirati anche alle strutture didattiche del quaderno operativo *Matematica 2ª* di Pianetabambini.it (sequenze, valore posizionale, calcolo in colonna, gruppi uguali, schieramenti, misure e geometria), senza riprodurre le schede originali.
- I livelli avanzato ed esperto introducono ampliamenti come perimetro, simmetria e ragionamento su dati e probabilità.
- Suggerimenti, spiegazioni e passaggi di soluzione dopo la risposta.
- Progressi salvati localmente sul dispositivo (localStorage); nessun account o backend.
- PWA e service worker per l'uso offline dopo il primo caricamento.

## Struttura
- `index.html`: interfaccia e gestione delle sessioni.
- `js/exercises.js`: generatore degli esercizi e metadati didattici.

Ogni esercizio contiene area, argomento, competenza, livello, tipologia, risposta attesa, suggerimento, spiegazione e passaggi di soluzione. Le domande sono formulate in modo originale: le fonti sotto orientano la scelta degli argomenti e delle competenze, non sono una banca dati da cui vengono copiati gli esercizi.

## Riferimenti didattici
- [Pianetabambini.it – Matematica 2ª, quaderno operativo (copia dimostrativa consultata)](https://www.pianetabambini.it/)
- [OILER – Matematica seconda primaria](https://it.oiler.education/scuola/materiali/primaria/matematica-seconda-elementare)
- [Istituto Comprensivo Pascoli – Matematica classe seconda](https://istitutocomprensivopascoli.edu.it/scheda-didattica/matematica-classe-seconda/)
- [Curricolo verticale I.C. Sonofri – Classe seconda](https://www.icsonofri.edu.it/sito/curricolo_istituto/ClasseSeconda_Scuola-Primaria.pdf)
- [YouMath – Matematica seconda elementare](https://www.youmath.it/scuola-primaria/matematica-scuola-primaria/seconda-elementare.html), indicato come risorsa di consultazione tematica.

I curricoli possono variare tra istituti e nel corso dell'anno. Prima di usare l'app come percorso didattico strutturato, confrontare gli argomenti con la programmazione effettiva della classe.

## Stack
HTML, CSS e JavaScript vanilla. Nessuna dipendenza runtime o licenza commerciale.
