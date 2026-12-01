# Audit qualità MathKids — 1 dicembre 2026

## Ambito

Revisione statica del motore `js/exercises.js`, del renderer `js/visuals.js`, dei test `tests/engine.test.cjs` e della simulazione browser `tests/user-simulation.cjs`. L'audit ha dato priorità alla coerenza tra consegna, dati dell'esercizio e rappresentazione visuale.

Questa revisione del codice non equivale all'esecuzione locale delle suite né a una validazione didattica con docenti e alunni.

## Rilievi e correzioni applicate

1. **Sovrascrittura dei visual espliciti.** La mappa dei template assegnava un visual generico anche quando il generatore aveva già preparato parametri specifici. Ora il template di fallback viene assegnato soltanto se non esiste già un visual esplicito. Questo preserva, tra gli altri, i parametri dello schieramento per il modello TAB-21.
2. **Pittogramma con scala variabile (DAT-21).** Il renderer riceveva numero di simboli e valore del simbolo invertiti. Ora `count` deriva dal numero di stelle e `value` dal valore di ciascuna stella.
3. **Tabella mela/pera (DAT-18).** Il visual generico ripeteva lo stesso dato su più righe. Ora la tabella riceve i due valori reali della consegna e le etichette Mela/Pera.
4. **Relazioni tra coppie (REL-19).** Il visual mostrava coppie fisse non collegate all'esercizio. Ora usa la risposta e i distrattori effettivi generati per la domanda.
5. **Inferenza visuale prudenziale.** Per gli esercizi catalogati senza un visual esplicito, il renderer non inventa più una rappresentazione basata soltanto su parole chiave e numeri estratti dal testo. In assenza di un template con dati associati, il visual resta nascosto.

## Test di regressione aggiunti

- DAT-21: verifica che valore e numero dei simboli nel visual coincidano con la consegna.
- DAT-18: verifica che i due valori della tabella coincidano con i dati testuali.
- TAB-21: verifica che righe e colonne dello schieramento rappresentino gruppi e oggetti.
- REL-19: verifica il formato della coppia corretta.

La cache del service worker è stata aggiornata a `mathkids-v26` per distribuire i file modificati anche alle installazioni PWA.

## Commit della revisione

- `d8d53f9` — associazione esplicita dei dati visuali ai modelli
- `536ada8` — rendering tabella e coppie basato sui dati dell'esercizio
- `5a6f4ac` / `ab10347` — controlli di regressione visuale
- `2ac5673` — visual catalogati non verificati nascosti; coppie collegate alle opzioni
- `5302ece` — cache PWA v26

## Attività ancora aperte

- Eseguire `npm test` e `npm run test:e2e` sul commit aggiornato e verificare l'esito del workflow GitHub Actions prima di considerare concluso il deploy.
- Estendere i test semantici visuale per visuale agli altri modelli: le nuove asserzioni coprono i casi appena corretti, non tutti i 176 modelli.
- Verificare che ogni rappresentazione visuale sia didatticamente utile, leggibile e non anticipi la soluzione.
- Completare la mappatura curricolare distinta per classe: il profilo 1ª–5ª resta una selezione locale e non certifica cinque programmi già validati.
- Pianificare una revisione indipendente con docenti e una prova d'uso con bambini.

## Esito

Le anomalie visuali individuate in questa prima verifica statica sono state corrette nel repository. La fase di audit complessivo resta aperta fino all'esecuzione della pipeline aggiornata e alla verifica semantica dei restanti modelli.
