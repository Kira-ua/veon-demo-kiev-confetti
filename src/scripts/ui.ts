// Small islands of behaviour for the homepage. Everything works (and is visible) without this file.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Tabs «Для кого свято» (effect 4 is CSS): roving tabindex, arrows, Home/End. */
function initTabs(): void {
  document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((list) => {
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const select = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") || "");
        if (panel) panel.setAttribute("data-active", String(on));
      });
      if (focus) tab.focus();
    };
    // menu items «Школи і садочки», «Підліткам», «Квести…» jump to #dlya-koho and open their tab
    document.querySelectorAll<HTMLAnchorElement>("a[data-tab-link]").forEach((a) => {
      a.addEventListener("click", () => {
        const tab = tabs.find((t) => t.id === `tab-${a.dataset.tabLink}`);
        if (tab) select(tab);
      });
    });
    const fromHash = tabs.find((t) => location.hash === `#${t.id}`);
    if (fromHash) select(fromHash);
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const last = tabs.length - 1;
        let next = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = last;
        if (next >= 0) {
          e.preventDefault();
          select(tabs[next], true);
        }
      });
    });
  });
}

/* «Склад трупи»: name → photo in the frame (effect 3 is CSS clip-path). */
function initCast(): void {
  const index = document.querySelector<HTMLElement>("[data-cast]");
  if (!index) return;
  const names = Array.from(index.querySelectorAll<HTMLButtonElement>("[data-cast-item]"));
  const shots = Array.from(document.querySelectorAll<HTMLElement>("[data-cast-shot]"));
  const show = (n: number) => {
    names.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.castItem) === n)));
    shots.forEach((s) => (s.setAttribute("data-active", String(Number(s.dataset.castShot) === n))));
  };
  const wide = window.matchMedia("(min-width: 1024px)");
  names.forEach((b) => {
    const n = Number(b.dataset.castItem);
    b.addEventListener("click", () => show(n));
    b.addEventListener("focus", () => show(n));
    b.addEventListener("pointerenter", (e) => {
      if (wide.matches && (e as PointerEvent).pointerType === "mouse") show(n);
    });
  });
}

/* Effect 2: confetti dots from the main button on hover (mouse) or press (touch). Navigation is never delayed. */
function initBurst(): void {
  if (reduce.matches) return;
  const COUNT_DESK = 6;
  const COUNT_TOUCH = 4;
  document.querySelectorAll<HTMLElement>(".js-burst").forEach((btn) => {
    const layer = document.createElement("span");
    layer.className = "burst";
    layer.setAttribute("aria-hidden", "true");
    btn.prepend(layer);
    let busy = false;
    const fire = (count: number) => {
      if (busy || reduce.matches) return;
      busy = true;
      const w = btn.offsetWidth;
      const h = btn.offsetHeight;
      layer.textContent = "";
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("i");
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.6 - 0.3;
        const dx = Math.cos(a) * (w / 2 + 18 + Math.random() * 14);
        const dy = Math.sin(a) * (h / 2 + 18 + Math.random() * 12);
        dot.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        dot.style.setProperty("--dy", `${dy.toFixed(1)}px`);
        layer.append(dot);
      }
      btn.classList.remove("is-bursting");
      void btn.offsetWidth;
      btn.classList.add("is-bursting");
      window.setTimeout(() => {
        btn.classList.remove("is-bursting");
        busy = false;
      }, 460);
    };
    btn.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType === "mouse") fire(COUNT_DESK);
    });
    btn.addEventListener("pointerdown", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") fire(COUNT_TOUCH);
    });
  });
}

/* Effect 5: phone bottom bar appears once the hero has left the screen. */
function initActionBar(): void {
  const bar = document.querySelector<HTMLElement>("[data-abar]");
  const hero = document.getElementById("hero");
  if (!bar || !hero) return;
  if (!("IntersectionObserver" in window)) return;
  bar.classList.add("is-armed");
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
  }, { rootMargin: "0px 0px -35% 0px" }).observe(hero);
}

/* Menu (<details>): close after choosing an anchor, on Escape and on outside click. */
function initMenu(): void {
  const menu = document.querySelector<HTMLDetailsElement>("details.menu");
  if (!menu) return;
  const close = (focus = false) => {
    if (!menu.open) return;
    menu.open = false;
    if (focus) menu.querySelector("summary")?.focus();
  };
  menu.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", () => close()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close(true);
  });
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) close();
  });
}

/* FutureLink note: keep the «Розділ у розробці» hint inside the screen. */
function initFutureNotes(): void {
  const fit = (link: Element) => {
    const note = link.querySelector<HTMLElement>(".future-link__note");
    if (!note) return;
    note.style.translate = "";
    requestAnimationFrame(() => {
      const r = note.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      let dx = 0;
      if (r.right > vw - 8) dx = vw - 8 - r.right;
      if (r.left + dx < 8) dx = 8 - r.left;
      if (dx) note.style.translate = `${Math.round(dx)}px 0`;
    });
  };
  let timer = 0;
  const open = (link: Element) => {
    document.querySelectorAll(".future-link[data-open]").forEach((o) => o !== link && o.removeAttribute("data-open"));
    link.setAttribute("data-open", "true");
    fit(link);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => link.removeAttribute("data-open"), 2500);
  };
  document.querySelectorAll(".future-link").forEach((link) => {
    link.addEventListener("pointerenter", () => fit(link));
    link.addEventListener("focus", () => fit(link));
    // touch and keyboard: show «Розділ у розробці» on tap / Enter / Space (there is no page to open)
    link.addEventListener("click", () => open(link));
    link.addEventListener("keydown", (e) => {
      const k = (e as KeyboardEvent).key;
      if (k === "Enter" || k === " ") {
        e.preventDefault();
        open(link);
      }
    });
  });
}

initFutureNotes();
initTabs();
initCast();
initBurst();
initActionBar();
initMenu();
