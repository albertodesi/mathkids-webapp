const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../js/exercises.js"), "utf8");
const sandbox = { window: {}, Math, console };
vm.runInNewContext(source, sandbox, { timeout: 5000 });
const engine = sandbox.window.MathKidsEngine;
assert.ok(engine, "MathKidsEngine deve essere esportato");
assert.equal(engine.taskModels.length, 176, "Il catalogo deve contenere 176 modelli");

const areas = ["calcolo", "tabelline", "problemi", "geometria", "misure", "logica", "dati", "relazioni"];
const byArea = Object.fromEntries(areas.map(area => [area, engine.taskModels.filter(m => m.area === area)]));
for (const area of areas) assert.equal(byArea[area].length, 22, area + ": attesi 22 modelli");
const ids = engine.taskModels.map(m => m.id);
assert.equal(new Set(ids).size, ids.length, "Gli ID dei modelli devono essere univoci");

const validTypes = new Set(["multiple-choice", "numeric-input", "fill-gap", "ordering", "true-false", "multi-step"]);
const observedModels = new Set();
const typeCount = {};
let sampled = 0;
const failures = [];

function fail(message, q) {
  failures.push({ message, id: q?.modelId, area: q?.area, level: q?.level, prompt: q?.prompt, answer: q?.answer });
}

for (const area of areas) {
  for (let level = 0; level < 4; level++) {
    for (let i = 0; i < 1200; i++) {
      const q = engine.generate(area, level);
      sampled++;
      if (!q || !q.prompt?.trim() || !String(q.answer ?? "").trim() || !q.hint?.trim() || !q.explanation?.trim()) fail("Consegna/risposta/aiuto/spiegazione assente", q);
      if (!validTypes.has(q.type)) fail("Tipo di esercizio non gestito dall'interfaccia", q);
      if (q.modelId) observedModels.add(q.modelId);
      typeCount[q.type] = (typeCount[q.type] || 0) + 1;

      if (q.type === "multiple-choice") {
        const options = q.data?.options || [];
        if (options.length !== 4 || new Set(options.map(String)).size !== 4 || !options.map(String).includes(String(q.answer))) fail("Scelta multipla: servono quattro opzioni diverse e la soluzione", q);
      }
      if (q.type === "true-false" && !["Vero", "Falso"].includes(q.answer)) fail("Vero/falso con soluzione non riconosciuta", q);
      if (q.type === "ordering") {
        const items = q.data?.items || [];
        const answer = String(q.answer).split("|");
        if (items.length !== answer.length || new Set(items.map(String)).size !== items.length || items.map(String).join("|") === answer.join("|")) fail("Ordinamento non mescolato o con elementi duplicati", q);
        if (items.some(x => !answer.includes(String(x)))) fail("Ordinamento: insieme degli elementi incoerente", q);
      }
      if (q.modelId === "CAL-21") {
        const m = q.prompt.match(/Parti da (\d+)\. Aggiungi (\d+), poi togli (\d+)/);
        if (!m || Number(q.answer) !== Number(m[1]) + Number(m[2]) - Number(m[3])) fail("Catena di operazioni incoerente", q);
      }
      if (q.modelId === "CAL-22") {
        const m = q.prompt.match(/all'indietro: (\d+), (\d+), ___, (\d+)/);
        if (!m || Number(q.answer) !== Number(m[2]) - (Number(m[1]) - Number(m[2]))) fail("Numerazione regressiva incoerente", q);
      }
      if (q.modelId === "TAB-08") {
        const m = q.prompt.match(/(\d+) righe hanno (\d+) elementi/);
        if (!m || Number(m[2]) % Number(m[1]) !== 0 || q.visual?.cols !== Number(m[2]) / Number(m[1])) fail("Schieramento con fattore mancante incoerente", q);
      }
      if (q.modelId === "TAB-21" && !String(q.answer).includes(" × 3")) fail("Rappresentazione dei gruppi di tre incoerente", q);
      if (q.modelId === "PRO-22" && q.answer !== "Manca il numero di matite prese da Luca") fail("Dato mancante non corretto", q);
      if (q.modelId === "GEO-13") {
        const name = q.prompt.match(/triangolo|quadrilatero|pentagono|esagono/)?.[0];
        const expected = { triangolo: 3, quadrilatero: 4, pentagono: 5, esagono: 6 }[name];
        if (q.visual?.sides !== expected) fail("Disegno poligono non coerente con la consegna", q);
      }
      if (q.modelId === "GEO-21" && q.answer !== "2") fail("Numero di svolte del percorso non corretto", q);
      if (q.modelId === "MIS-20") {
        const m = q.prompt.match(/Hai (\d+) monet[ae] da 2 euro e (\d+) monet[ae] da 1 euro\. Quanti euro hai in tutto\?/);
        if (!m || Number(q.answer) !== Number(m[1]) * 2 + Number(m[2]) || /Per pagare \d+ euro/.test(q.prompt)) fail("Quesito sulle monete incoerente o con soluzione anticipata", q);
      }
      if (q.modelId === "MIS-21" && !/^\d{2}:\d{2}$/.test(q.answer)) fail("Orario analogico non formattato HH:MM", q);
      if (q.modelId === "MIS-22") {
        const m = q.prompt.match(/costa (\d+) euro\. Paghi con una banconota da (\d+) euro/);
        if (!m || Number(q.answer) !== Number(m[2]) - Number(m[1])) fail("Resto della compravendita errato", q);
      }
      if (q.modelId === "DAT-21") {
        const m = q.prompt.match(/ogni ★ vale (\d+) voti\. Ci sono (\d+) stelle/);
        if (!m || Number(q.answer) !== Number(m[1]) * Number(m[2])) fail("Pittogramma con scala errata", q);
        if (q.visual?.kind !== "pictogram-scale" || q.visual.value !== Number(m[1]) || q.visual.count !== Number(m[2])) fail("Visual del pittogramma non coerente con scala e simboli", q);
      }
      if (q.modelId === "DAT-18") {
        const m = q.prompt.match(/[Tt]abella mostra (\d+) bambini che scelgono mela.*?e (\d+) che scelgono pera/);
        if (!m || q.visual?.kind !== "data-table" || q.visual.values?.[0] !== Number(m[1]) || q.visual.values?.[1] !== Number(m[2])) fail("Visual della tabella non coerente con i dati", q);
      }
      if (q.modelId === "TAB-21") {
        const m = q.prompt.match(/Ci sono (\d+) gruppi con 3 oggetti/);
        if (!m || q.visual?.kind !== "array" || q.visual.rows !== Number(m[1]) || q.visual.cols !== 3) fail("Visual dei gruppi di tre non coerente", q);
      }
      if (q.modelId === "REL-19" && !/^\d+ → \d+$/.test(String(q.answer))) fail("Coppia della relazione non valida", q);
      if (q.modelId === "DAT-09" && q.visual?.kind !== "products-compare") fail("Confronto di prodotti con visual non pertinente", q);
      if (q.modelId === "DAT-08" && q.visual?.kind !== "data-table") fail("Tabella a doppia entrata con visual non pertinente", q);
      if (q.modelId === "CAL-20") {
        const m = q.prompt.match(/(\d+) \+ ___ = (\d+)/);
        if (!m || Number(q.answer) !== Number(m[2]) - Number(m[1])) fail("Equazione della bilancia errata", q);
      }
      if (q.modelId === "REL-21") {
        const m = q.prompt.match(/aggiungi (\d+)\. Se il numero in ingresso è (\d+)/);
        if (!m || Number(q.answer) !== Number(m[1]) + Number(m[2])) fail("Regola della freccia errata", q);
      }
    }
  }
}

const missingModels = ids.filter(id => !observedModels.has(id));
if (missingModels.length) failures.push({ message: "Modelli non raggiunti dal generatore", missingModels });

const bankRuns = [];
for (let run = 0; run < 5; run++) {
  const bank = engine.generateSet(1000);
  const areaCounts = Object.fromEntries(areas.map(a => [a, bank.items.filter(q => q.area === a).length]));
  const unique = new Set(bank.items.map(q => q.area + "|" + q.level + "|" + q.prompt.toLowerCase().replace(/\s+/g, " ").trim())).size;
  if (!bank.complete || bank.generated !== 1000 || unique !== 1000 || areas.some(a => areaCounts[a] !== 125)) {
    failures.push({ message: "Archivio da 1.000 non completo/bilanciato", run, complete: bank.complete, generated: bank.generated, unique, areaCounts });
  }
  bankRuns.push({ complete: bank.complete, unique, areaCounts });
}

assert.equal(failures.length, 0, "Errori nei controlli: " + JSON.stringify(failures.slice(0, 12), null, 2));
console.log(JSON.stringify({
  status: "PASS",
  models: engine.taskModels.length,
  modelsPerArea: Object.fromEntries(areas.map(a => [a, byArea[a].length])),
  sampledExercises: sampled,
  modelsObserved: observedModels.size,
  exerciseTypes: typeCount,
  generatedBanks: bankRuns.length,
  bankRuns
}, null, 2));
