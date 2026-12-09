const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json", ".css":"text/css; charset=utf-8" };
const server = http.createServer((req, res) => {
  const relative = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname).replace(/^\/+/, "") || "index.html";
  const target = path.resolve(root, relative);
  if (!target.startsWith(root + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(target, (err, body) => {
    if (err) { res.writeHead(404); return res.end("Not found: " + relative); }
    res.writeHead(200, { "content-type": mime[path.extname(target)] || "application/octet-stream", "cache-control":"no-store" });
    res.end(body);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  page.setDefaultTimeout(5000);
  const pageErrors = [];
  page.on("pageerror", e => pageErrors.push(String(e)));
  const areas = ["calcolo","tabelline","problemi","geometria","misure","logica","dati","relazioni"];

  async function submitAnswer(q, wrong, blankOnce) {
    if (q.type === "multiple-choice" || q.type === "true-false") {
      const options = q.type === "true-false" ? ["Vero","Falso"] : q.data.options;
      const correct = options.findIndex(x => String(x) === String(q.answer));
      assert.ok(correct >= 0, "Risposta corretta non presente tra le opzioni: " + q.modelId);
      const pick = wrong ? (correct === 0 ? 1 : 0) : correct;
      await page.locator("#answers .answer").nth(pick).click();
    } else {
      const input = page.locator("#freeAnswer");
      if (blankOnce) {
        await input.fill("");
        await page.locator("#answers .primary").click();
        assert.match(await page.locator("#feedback").textContent(), /Scrivi una risposta/);
        assert.equal(await page.locator("#nextBtn").isEnabled(), false);
      }
      const value = wrong ? "__risposta_errata__" : String(q.answer).replaceAll("|", ", ");
      await input.fill(value);
      await page.locator("#answers .primary").click();
    }
    await page.locator("#feedback").waitFor({ state: "visible", timeout: 1500 });
    assert.equal(await page.locator("#nextBtn").isEnabled(), true, "Avanti non abilitato per " + q.modelId);
    if (wrong) {
      const feedback = await page.locator("#feedback").textContent();
      assert.ok(feedback.includes("Una possibile risposta corretta"), "Manca la correzione per " + q.modelId);
    } else {
      assert.ok((await page.locator("#feedback").getAttribute("class")).includes("good"), "Feedback corretto non evidenziato per " + q.modelId);
    }
  }

  try {
    await page.goto("http://127.0.0.1:" + port + "/?test=1", { waitUntil: "domcontentloaded" });
    await page.locator("#classGate").waitFor({ state: "visible" });
    await page.locator('[data-grade="2"]').click();
    await page.locator("#home").waitFor({ state: "visible" });
    assert.match(await page.locator("#classBadge").textContent(), /Seconda primaria/);

    // Check that all eight areas can be started and that all four level filters work.
    for (let i = 0; i < areas.length; i++) {
      const level = i % 4;
      await page.locator('[data-level="' + level + '"]').click();
      await page.locator('[data-area="' + areas[i] + '"]').click();
      const session = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
      assert.equal(session.area, areas[i]);
      assert.equal(session.level, level);
      assert.equal(session.total, 10, "L'avvio standard deve preparare 10 esercizi");
      assert.equal(await page.locator("#visualStage").textContent(), "", "La soluzione non deve essere anticipata");
      await page.locator("#backBtn").click();
      await page.locator("#home").waitFor({ state: "visible" });
    }

    // Generate every actual model/level pair, and inspect its visual renderer.
    const audit = await page.evaluate(() => {
      const engine = window.MathKidsEngine, visuals = window.MathKidsVisuals;
      const questions = [], errors = [], visualKinds = {};
      for (const model of engine.taskModels) {
        for (const level of model.levels) {
          const q = engine.generateModel(model.id, level);
          if (!q) { errors.push(model.id + " livello " + level + ": generatore nullo"); continue; }
          if (!q.prompt || q.answer === undefined || !q.hint || !q.explanation) errors.push(model.id + ": contenuto incompleto");
          if (q.modelId !== model.id || q.level !== level) errors.push(model.id + ": metadati non coerenti");
          const root = document.createElement("div");
          try {
            visuals.render(q, root);
            if (q.visual?.kind && root.childElementCount === 0) errors.push(model.id + ": visual " + q.visual.kind + " non renderizzato");
            if (model.id === "MIS-20") {
              const m = q.prompt.match(/Hai (\d+) monet[ae] da 2 euro e (\d+) monet[ae] da 1 euro/);
              const coins = [...root.querySelectorAll(".mk-v-coin")];
              if (!m || coins.filter(x => x.textContent === "2 €").length !== Number(m?.[1]) || coins.filter(x => x.textContent === "1 €").length !== Number(m?.[2])) errors.push("MIS-20: visual monete non coerente con la consegna");
            }
            if (model.id === "GEO-19") {
              const m = q.prompt.match(/2 triangoli piccoli e (\d+) triangoli grandi/);
              const pieces = [...root.querySelectorAll(".mk-v-card")];
              if (!m || pieces.filter(x => x.textContent === "▲").length !== 2 || pieces.filter(x => x.textContent === "△").length !== Number(m?.[1])) errors.push("GEO-19: visual tangram non coerente con le parti");
            }
            if (model.id === "MIS-13") {
              const times = [...q.prompt.matchAll(/(\d{1,2}:\d{2})/g)].map(x => x[1]);
              const labels = root.querySelectorAll(".mk-v-card");
              if (times.length !== 2 || labels.length !== 3 || !labels[0].textContent.includes(times[0]) || !labels[2].textContent.includes(times[1])) errors.push("MIS-13: visual intervallo non coerente con inizio/fine");
            }
            if (model.id === "GEO-22") {
              const lines = root.querySelectorAll("svg line");
              if (!root.querySelector("svg") || lines.length !== 3 || !root.textContent.includes("Verticale") || !root.textContent.includes("Obliqua")) errors.push("GEO-22: visual orientamento linee incompleto");
            }
            if (model.id === "TAB-05") {
              const m = q.prompt.match(/maggiore: (\d+) × (\d+) oppure (\d+) × (\d+)/);
              if (!m || Number(q.answer) !== Number(m[3]) * Number(m[4])) errors.push("TAB-05: confronto prodotti senza dati coerenti");
            }
            if (["LOG-07","LOG-11","LOG-17"].includes(model.id)) {
              const m = q.prompt.match(/maggiore di (\d+).*minore di (\d+)/);
              const options = q.data?.options || [];
              const valid = options.filter(x => Number(x) > Number(m?.[1]) && Number(x) < Number(m?.[2]) && Number(x) % 2 === 0);
              if (!m || valid.length !== 1 || String(valid[0]) !== String(q.answer)) errors.push(model.id + ": scelta multipla con più o nessuna risposta valida");
            }
            if (model.id === "LOG-01") {
              const m = q.prompt.match(/e (\d+)\?/);
              if (!m || Number(m[1]) % 2 !== 1 || String(q.answer) !== m[1]) errors.push("LOG-01: il numero intruso non è dispari");
            }
            if (root.childElementCount) visualKinds[q.visual?.kind || "inferred"] = (visualKinds[q.visual?.kind || "inferred"] || 0) + 1;
          } catch (e) { errors.push(model.id + ": errore visual " + String(e)); }
          questions.push(q);
        }
      }
      return { questions, modelCount: engine.taskModels.length, visualKinds, errors };
    });
    assert.equal(audit.modelCount, 176);
    assert.equal(audit.questions.length, 407, "Devono essere generati tutti i 407 abbinamenti modello/livello");
    assert.equal(audit.errors.length, 0, JSON.stringify(audit.errors.slice(0, 20)));

    // La linea dei numeri deve mantenere scala e dimensioni, e usare passi simmetrici.
    const numberlineCheck = await page.evaluate(() => {
      const root = document.createElement("div");
      root.style.width = "500px";
      document.body.append(root);
      const q = { area:"calcolo", topic:"confronto", prompt:"Confronta i numeri 10 e 30", answer:"20", visual:{kind:"numberline",values:[10,30],start:20} };
      window.MathKidsVisuals.render(q, root);
      const line = root.querySelector(".visual-ruler");
      const marker = root.querySelector(".ruler-marker");
      const buttons = [...root.querySelectorAll(".mini-control")];
      const widthBefore = line.getBoundingClientRect().width;
      const labelsBefore = [...line.querySelectorAll("b")].map(x => x.textContent);
      const start = marker.style.left;
      buttons[1].click();
      const afterForward = marker.style.left;
      const widthAfterForward = line.getBoundingClientRect().width;
      const labelsAfterForward = [...line.querySelectorAll("b")].map(x => x.textContent);
      buttons[0].click();
      const afterBackward = marker.style.left;
      const widthAfterBackward = line.getBoundingClientRect().width;
      const neighbor = window.MathKidsVisuals.infer({area:"calcolo",topic:"successivo",prompt:"Quale numero viene subito dopo 23?"});
      root.remove();
      return {step:line.dataset.scaleStep,start,afterForward,afterBackward,widthBefore,widthAfterForward,widthAfterBackward,labelsBefore,labelsAfterForward,neighborDirection:neighbor.direction};
    });
    assert.equal(numberlineCheck.step, "2", "La scala deve ricavare il passo dalla distanza tra i valori");
    assert.equal(numberlineCheck.start, "50%", "Il segnaposto deve partire dal valore iniziale indicato");
    assert.equal(numberlineCheck.afterForward, "60%", "La freccia avanti deve spostare di un passo");
    assert.equal(numberlineCheck.afterBackward, "50%", "La freccia indietro deve ripercorrere lo stesso passo");
    assert.equal(numberlineCheck.widthAfterForward, numberlineCheck.widthBefore, "La linea non deve ridimensionarsi dopo il primo passo avanti");
    assert.equal(numberlineCheck.widthAfterBackward, numberlineCheck.widthBefore, "La linea non deve ridimensionarsi dopo il passo indietro");
    assert.deepEqual(numberlineCheck.labelsAfterForward, numberlineCheck.labelsBefore, "Le tacche della linea devono restare fisse durante lo spostamento");
    assert.equal(numberlineCheck.neighborDirection, "next", "Il renderer deve distinguere precedente e successivo");

    // Load the deterministic set through the real UI. Each answer uses the same controls
    // and handlers available to a child; the only test-only operation is selecting the next
    // model so every family and level is guaranteed to be covered.
    await page.evaluate(items => window.__MATHKIDS_TEST__.loadQuestions(items), audit.questions);
    let incorrect = 0, correct = 0, blankAnswerTested = false;
    for (let i = 0; i < audit.questions.length; i++) {
      const current = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
      const q = audit.questions[i];
      assert.equal(current.index, i);
      assert.equal(current.total, 407);
      assert.equal(current.item.modelId, q.modelId);
      assert.equal(current.item.level, q.level);
      assert.equal(await page.locator("#visualStage").textContent(), "", "Visual visibile prima della risposta: " + q.modelId);
      assert.equal(await page.locator("#feedback").evaluate(el => el.classList.contains("hidden")), true);

      const wrong = i % 13 === 0;
      const blank = !blankAnswerTested && !["multiple-choice","true-false"].includes(q.type);
      await submitAnswer(q, wrong, blank);
      if (blank) blankAnswerTested = true;
      if (wrong) incorrect++; else correct++;
      if (q.visual?.kind) {
        const visualState = await page.locator("#visualStage").evaluate(el => ({
          panel: !!el.querySelector(".hands-on"),
          board: !!el.querySelector(".mk-visual-board"),
          elements: el.querySelector(".mk-visual-board")?.childElementCount ?? 0
        }));
        assert.ok(visualState.panel && visualState.board && visualState.elements > 0,
          "Visual esplicito non effettivamente renderizzato per " + q.modelId + ": " + JSON.stringify(visualState));
      }
      if (i < audit.questions.length - 1) await page.locator("#nextBtn").click();
      else await page.locator("#nextBtn").click();
    }

    await page.locator("#results").waitFor({ state: "visible" });
    assert.equal(await page.locator("#resultScore").textContent(), correct + "/407");
    assert.equal(blankAnswerTested, true);

    // One ordinary 10-question session, completed entirely with the user-facing controls.
    await page.locator("#homeBtn").click();
    await page.locator("#home").waitFor({ state: "visible" });
    await page.locator('[data-level="1"]').click();
    await page.locator('[data-area="problemi"]').click();
    for (let i = 0; i < 10; i++) {
      const state = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
      await submitAnswer(state.item, false, false);
      await page.locator("#nextBtn").click();
    }
    await page.locator("#results").waitFor({ state: "visible" });
    await page.locator("#homeBtn").click();

    // Complete the mixed daily session as well.
    await page.locator("#dailyBtn").click();
    const dailyStart = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
    assert.equal(dailyStart.total, 10);
    for (let i = 0; i < 10; i++) {
      const state = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
      await submitAnswer(state.item, false, false);
      await page.locator("#nextBtn").click();
    }
    await page.locator("#results").waitFor({ state: "visible" });

    const stats = await page.evaluate(() => window.__MATHKIDS_TEST__.stats());
    assert.equal(stats.done, 427, "Le statistiche devono registrare tutti gli esercizi completati");
    assert.ok(stats.correct > 0 && stats.correct < stats.done, "Corrette ed errate vanno conteggiate separatamente");
    assert.equal(pageErrors.length, 0, "Errori JavaScript: " + pageErrors.join("; "));

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator("#home").waitFor({ state: "visible" });
    assert.match(await page.locator("#classBadge").textContent(), /Seconda primaria/);
    assert.equal(await page.locator("#totalDone").textContent(), "427", "Progressi non persistiti dopo il reload");
    await page.locator("#changeClassBtn").click();
    await page.locator('[data-grade="3"]').click();
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.match(await page.locator("#classBadge").textContent(), /Terza primaria/);
    assert.equal(pageErrors.length, 0, "Errori JavaScript dopo il reload: " + pageErrors.join("; "));

    console.log(JSON.stringify({
      status: "PASS",
      models: audit.modelCount,
      modelLevelCombinations: audit.questions.length,
      renderedVisuals: Object.values(audit.visualKinds).reduce((a,b)=>a+b,0),
      visualKinds: audit.visualKinds,
      simulatedAnswers: audit.questions.length + 20,
      deliberatelyWrong: incorrect,
      correctInModelSession: correct,
      completedSessions: 3,
      statsDone: stats.done,
      persistedProfile: "Terza primaria",
      pageErrors
    }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
