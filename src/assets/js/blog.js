/* Reading-page enhancements. Every article is available without this file. */
(() => {
  "use strict";
  const input = document.getElementById("blogSearch");
  const topic = document.getElementById("blogTopic");
  const tools = document.getElementById("blogTools");
  const cards = [...document.querySelectorAll(".post-card[data-topic]")];
  const count = document.getElementById("blogCount");
  const reset = document.getElementById("blogReset");
  const empty = document.getElementById("blogEmpty");
  if (input && topic && tools && cards.length) {
    const validTopics = new Set([...topic.options].map(option => option.value));
    const restore = () => {
      const params = new URLSearchParams(location.search);
      input.value = params.get("q") || "";
      topic.value = validTopics.has(params.get("topic")) ? params.get("topic") : "all";
    };
    const update = (writeUrl = true) => {
      const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let visible = 0;
      for (const card of cards) {
        const haystack = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
        const matches = (topic.value === "all" || card.dataset.topic === topic.value) && words.every(word => haystack.includes(word));
        card.hidden = !matches;
        if (matches) visible++;
      }
      if (count) count.textContent = `${visible} field note${visible === 1 ? "" : "s"}`;
      if (reset) reset.hidden = !words.length && topic.value === "all";
      if (empty) empty.hidden = visible !== 0;
      if (writeUrl) {
        const url = new URL(location.href);
        if (input.value.trim()) url.searchParams.set("q", input.value.trim()); else url.searchParams.delete("q");
        if (topic.value !== "all") url.searchParams.set("topic", topic.value); else url.searchParams.delete("topic");
        history.replaceState(null, "", url);
      }
    };
    const clear = () => { input.value = ""; topic.value = "all"; update(); input.focus(); };
    restore(); update(false); tools.hidden = false;
    input.addEventListener("input", () => update());
    topic.addEventListener("change", () => update());
    tools.addEventListener("submit", event => { event.preventDefault(); update(); });
    reset?.addEventListener("click", clear);
    document.getElementById("blogEmptyReset")?.addEventListener("click", clear);
    addEventListener("popstate", () => { restore(); update(false); });
  }

  const bar = document.getElementById("readBar");
  const article = document.getElementById("noteArticle");
  if (bar && article) {
    let pending = false;
    const update = () => {
      pending = false;
      const rect = article.getBoundingClientRect();
      const available = rect.height - innerHeight;
      const progress = available > 0 ? Math.min(1, Math.max(0, -rect.top / available)) : 1;
      bar.style.width = `${progress * 100}%`;
    };
    const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    update();
  }

  const copy = document.getElementById("copyLink");
  const feedback = document.getElementById("copyFeedback");
  if (copy && feedback) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        feedback.textContent = "Article link copied.";
      } catch {
        feedback.textContent = "Copy the address from your browser’s address bar.";
      }
      feedback.classList.add("is-visible");
    });
  }
})();
