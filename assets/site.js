(() => {
  const toggle = document.querySelector(".menu-button");
  const nav = document.querySelector("#nav");
  const mobile = window.matchMedia("(max-width: 650px)");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = mobile.matches && !open;
  };
  const syncMenu = () => {
    toggle.hidden = !mobile.matches;
    setOpen(false);
  };
  syncMenu();
  mobile.addEventListener("change", syncMenu);
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile.matches && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  const normalise = (text) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase("id");
  const search = document.querySelector("#project-search");
  if (search) {
    const query = search.querySelector("#q");
    const status = search.querySelector("#search-status");
    const projects = [...document.querySelectorAll("[data-project]")];
    const filter = () => {
      const words = normalise(query.value).trim().split(/\s+/);
      let count = 0;
      for (const project of projects) {
        const text = normalise(project.dataset.search);
        project.hidden = !words.every((word) => text.includes(word));
        if (!project.hidden) count += 1;
      }
      status.textContent = count ? count + " karya" : "Pencarian tidak menemukan karya. Coba kata lain.";
    };
    search.hidden = false;
    query.addEventListener("input", filter);
    search.addEventListener("submit", (event) => event.preventDefault());
    search.addEventListener("reset", () => requestAnimationFrame(() => {
      filter();
      query.focus();
    }));
    filter();
  }

  const print = document.querySelector(".print-button");
  if (print) {
    print.hidden = false;
    print.addEventListener("click", () => window.print());
  }
})();
