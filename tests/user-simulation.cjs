const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json", ".css":"text/css; charset=utf-8" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const target = path.resolve(root, relative);
  if (!target.startsWith(root + path.sep) && target !== path.join(root, "index.html")) { res.writeHead(403); return res.end("Forbidden"); }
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
  const pageErrors = [];
  page.on("pageerror", e => pageErrors.push(String(e)));
  try {
    await page.goto("http://127.0.0.1:" + port + "/?test=1", { waitUntil: "domcontentloaded" });
    await page.locator("#classGate").waitFor({ state: "visible" });
    await page.locator('[data-grade="2"]').click();
    await page.locator("#home").waitFor({ state: "visible" });
    assert.match(await page.locator("#classBadge").textContent(), /Seconda primaria/);

    const visualAudit = await page.evaluate(() => {
      const engine = window.MathKidsEngine, visuals = window.MathKidsVisuals;
      const areas = ["calcolo", "tabelline", "problemi", "geometria", "misure", "logica", "dati", "relazioni"];
      const seen = new Set(), errors = [], samples = {};
      let rendered = 0;
      for (const area of areas) for (let level = 0; level < 4; level++) for (let n = 0; n < 300; n++) {
        const q = engine.generate(area, level);
        if (q.modelId) seen.add(q.modelId);
        const root = document.createElement("div");
        try {
          visuals.render(q, root);
          rendered++;
          if (q.modelId === "TAB-08" && q.visual?.kind === "array") {
            const expected = q.visual.rows * q.visual.cols;
            if (root.querySelectorAll(".visual-cell,.mk-v-square").length !== expected) errors.push("TAB-08 griglia non coerente");
          }
          if (q.modelId === "MIS-20") {
            const m = q.prompt.match(/usi (\d+) monet[ae] da 2 euro e (\d+) monet[ae] da 1 euro/);
            const coins = root.querySelectorAll(".mk-v-coin").length;
            if (!m || coins !== Math.min(Number(m[1]),8) + Math.min(Number(m[2]),8)) errors.push("MIS-20 monete visualizzate non coerenti");
          }
          if (q.modelId === "CAL-20") {
            const m = q.prompt.match(/(\d+) \+ ___ = (\d+)/);
            if (!m || !root.textContent.includes(m[2])) errors.push("CAL-20 visual non mostra il totale della consegna");
          }
          if (q.modelId === "GEO-13" && q.visual?.sides === 3 && root.querySelector("polygon")?.getAttribute("points")?.split(" ").length !== 3) errors.push("GEO-13 triangolo visualizzato con lati errati");
          if (q.modelId === "DAT-08" && root.querySelectorAll("table tr").length !== (q.visual.rows + 1)) errors.push("DAT-08 righe tabella incoerenti");
          if (q.modelId === "DAT-09" && !root.textContent.includes("×")) errors.push("DAT-09 confronto prodotti non visualizzato");
          if (q.modelId === "CAL-21" && !root.textContent.includes("→")) errors.push("CAL-21 catena visuale mancante");
          if (q.modelId) samples[q.modelId] = (samples[q.modelId] || 0) + 1;
        } catch (e) { errors.push(q.modelId + ": " + String(e)); }
        root.replaceChildren();
      }
      return { modelCount: engine.taskModels.length, seenModels: seen.size, missingModels: engine.taskModels.filter(m => !seen.has(m.id)).map(m => m.id), rendered, errors: errors.slice(0,30), samples };
    });
    assert.equal(visualAudit.modelCount, 176);
    assert.equal(visualAudit.seenModels, 176, "La simulazione visuale deve raggiungere tutti i modelli");
    assert.equal(visualAudit.missingModels.length, 0);
    assert.equal(visualAudit.errors.length, 0, JSON.stringify(visualAudit.errors));

    let exerciseInteractions = 0, blankAnswerTested = false;
    async function runSession({ area, level, daily = false }) {
      if (daily) {
        await page.locator("#dailyBtn").click();
      } else {
        await page.locator('[data-level="' + level + '"]').click();
        await page.locator('[data-area="' + area + '"]').click();
      }
      const prompts = new Set();
      for (let i = 0; i < 10; i++) {
        const current = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
        assert.ok(current.item && current.total === 10, "La sessione deve contenere 10 esercizi");
        assert.equal(current.index, i);
        assert.equal(await page.locator("#visualStage").textContent(), "", "La soluzione visuale non deve comparire prima della risposta");
        assert.equal(await page.locator("#feedback").evaluate(el => el.classList.contains("hidden")), true);
        assert.ok(!prompts.has(current.item.prompt), "Non ripetere una consegna nella stessa sessione");
        prompts.add(current.item.prompt);

        const intentionallyWrong = exerciseInteractions % 7 === 0;
        if (current.item.type === "multiple-choice" || current.item.type === "true-false") {
          const options = current.item.type === "true-false" ? ["Vero", "Falso"] : current.item.data.options;
          let pick = options.findIndex(x => String(x) === String(current.item.answer));
          if (intentionallyWrong) pick = options.findIndex(x => String(x) !== String(current.item.answer));
          assert.ok(pick >= 0);
          await page.locator("#answers .answer").nth(pick).click();
        } else {
          const value = intentionallyWrong ? "__risposta_errata__" : String(current.item.answer).replaceAll("|", ", ");
          if (!blankAnswerTested) {
            await page.locator("#freeAnswer").fill("");
            await page.locator("#answers .primary").click();
            assert.match(await page.locator("#feedback").textContent(), /Scrivi una risposta/);
            assert.equal(await page.locator("#nextBtn").isEnabled(), false, "Non si deve poter proseguire con una risposta vuota");
            blankAnswerTested = true;
          }
          await page.locator("#freeAnswer").fill(value);
          await page.locator("#answers .primary").click();
        }
        await page.locator("#feedback").waitFor({ state: "visible", timeout: 1000 }).catch(() => null);
        const actionState = await page.evaluate(() => window.__MATHKIDS_TEST__.current());
        const feedbackState = await page.locator("#feedback").evaluate(el => ({visible:!el.classList.contains("hidden"),text:el.textContent}));
        if (!feedbackState.visible) throw new Error("Nessun feedback dopo il tentativo: "+JSON.stringify({item:current.item,actionState,feedbackState,pageErrors}));
        assert.equal(await page.locator("#nextBtn").isEnabled(), true, JSON.stringify({item:current.item,actionState,feedback:await page.locator("#feedback").textContent(),nextDisabled:await page.locator("#nextBtn").getAttribute("disabled"),inputValue:await page.locator("#freeAnswer").count()?await page.locator("#freeAnswer").inputValue():"",inputDisabled:await page.locator("#freeAnswer").count()?await page.locator("#freeAnswer").isDisabled():null,confirmDisabled:await page.locator("#answers .primary").isDisabled().catch(()=>null),pageErrors}));
        if (intentionallyWrong) {
          const feedback = await page.locator("#feedback").textContent();
          assert.ok(feedback.includes("Una possibile risposta corretta"), "Dopo l'errore deve essere mostrata la soluzione");
          assert.ok(feedback.includes(String(current.item.answer).split("|")[0]), "La correzione deve corrispondere alla risposta attesa");
        } else {
          assert.ok((await page.locator("#scoreLive").textContent()).includes(String(current.score + 1)), "Il punteggio deve aumentare dopo una risposta corretta");
        }
        exerciseInteractions++;
        await page.locator("#nextBtn").click();
      }
      await page.locator("#results").waitFor({ state: "visible" });
      assert.match(await page.locator("#resultScore").textContent(), /^\d+\/10$/);
      await page.locator("#homeBtn").click();
      await page.locator("#home").waitFor({ state: "visible" });
    }

    for (const area of ["calcolo","tabelline","problemi","geometria","misure","logica","dati","relazioni"]) {
      for (let level = 0; level < 4; level++) await runSession({ area, level });
    }
    await runSession({ daily: true });

    const stats = await page.evaluate(() => window.__MATHKIDS_TEST__.stats());
    assert.equal(await page.evaluate(() => window.__MATHKIDS_TEST__.normalize("9:05")), "09:05");
    assert.equal(blankAnswerTested, true, "Il blocco delle risposte vuote deve essere provato");
    assert.equal(stats.done, 330, "Le statistiche devono registrare tutti gli esercizi completati");
    assert.ok(stats.correct > 0 && stats.correct < stats.done, 'Le statistiche devono distinguere risposte corrette e non corrette');
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator("#home").waitFor({ state: "visible" });
    assert.match(await page.locator("#classBadge").textContent(), /Seconda primaria/);
    assert.equal(await page.locator("#totalDone").textContent(), "330", "I progressi devono restare salvati dopo il reload");
    await page.locator("#changeClassBtn").click();
    await page.locator('[data-grade="3"]').click();
    assert.match(await page.locator("#classBadge").textContent(), /Terza primaria/);
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.match(await page.locator("#classBadge").textContent(), /Terza primaria/);
    assert.equal(pageErrors.length, 0, "Errori JavaScript in pagina: " + pageErrors.join("; "));

    console.log(JSON.stringify({
      status: "PASS",
      visualAudit: { models: visualAudit.modelCount, reached: visualAudit.seenModels, renderCalls: visualAudit.rendered },
      userSessions: 33,
      exerciseInteractions,
      exercises: stats.done,
      correctAnswers: stats.correct,
      persistedProfile: "Terza primaria",
      persistedProgress: "330",
      pageErrors
    }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
