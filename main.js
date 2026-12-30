/* WUNMOWIN — interface behaviour. Content lives in content.js. */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  const esc = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  const safeUrl = (value = "") => {
    const url = String(value).trim();
    if (!url) return "";
    const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(url);
    return !hasScheme || /^(https?:|mailto:)/i.test(url) ? url : "";
  };
  const reduceMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const pageStart = performance.now();

  document.documentElement.classList.add("js");

  function setText(selector, value) {
    const el = $(selector);
    if (el) el.textContent = value == null ? "" : String(value);
  }

  /* ---------------------------------------------------------------
     Marquees
  --------------------------------------------------------------- */
  function marqueeGroup(items) {
    return items
      .map(
        (item) =>
          `<span class="marquee__item"><span>${esc(item)}</span><span class="marquee__star" aria-hidden="true">✦</span></span>`
      )
      .join("");
  }

  function buildMarquee(el, items) {
    if (!el) return;
    const group = marqueeGroup(items);
    el.innerHTML =
      `<div class="marquee__track"><div class="marquee__group">${group}</div>` +
      `<div class="marquee__group" aria-hidden="true">${group}</div></div>`;
  }

  const tickerItems = [data.tagline, data.availability, data.season, "EDIT / RHYTHM / FEELING"];
  buildMarquee($("#topTicker"), [...tickerItems, ...tickerItems, ...tickerItems]);
  buildMarquee($("#heroMarquee"), [...data.marquee, ...data.marquee]);
  buildMarquee($("#footerMarquee"), [
    `${data.brand}®`,
    data.tagline,
    data.availability,
    data.season,
    ...data.marquee,
    ...data.marquee
  ]);

  /* ---------------------------------------------------------------
     Shared content
  --------------------------------------------------------------- */
  $$("[data-brand]").forEach((el) => (el.textContent = data.brand));
  $$(".brand").forEach((el) => el.setAttribute("aria-label", `${data.brand} — back to top`));
  $$("[data-tagline]").forEach((el) => (el.textContent = data.tagline));
  document.title = `${data.brand} — Video Editor Portfolio`;
  setText("#footerWordmark", data.brand);
  setText("#year", new Date().getFullYear());
  setText("#menuEmail", data.email);
  setText("#menuNote", data.availability);
  setText("#footerLine", data.footer.line);
  setText("#backToTop", data.footer.backToTop);

  const menuEmailLink = $("#menuEmail");
  if (menuEmailLink) menuEmailLink.href = `mailto:${data.email}`;

  /* ---------------------------------------------------------------
     Hero
  --------------------------------------------------------------- */
  const hero = data.hero;
  const frame = hero.frame || {};
  const reelUrl = safeUrl(data.reelUrl);

  setText("#heroEyebrow", hero.eyebrow);
  setText("#heroIntro", hero.intro);
  setText("#heroSeason", data.season);
  setText("#reelFile", frame.file);
  setText("#reelScene", frame.scene);
  setText("#reelStamp", frame.stamp);
  setText("#reelFootL", frame.footerLeft);
  setText("#reelFootR", frame.footerRight);
  setText("#stickerTop", frame.stickerTop);
  setText("#stickerAccent", frame.stickerAccent);
  setText("#stickerNote", frame.stickerNote);

  const heroTitle = $("#heroTitle");
  if (heroTitle) {
    const lines = Array.isArray(hero.lines) ? hero.lines : [];
    heroTitle.setAttribute("aria-label", `${lines.join(" ")} ${hero.accent}`);
    heroTitle.innerHTML =
      lines
        .map(
          (line, index) =>
            `<span class="hero__line${index === 1 ? " hero__line--indent" : ""}" style="--i:${index}">${esc(line)}</span>`
        )
        .join("") +
      `<span class="hero__line hero__line--accent" style="--i:${lines.length}"><span class="hero__accent">${esc(hero.accent)}</span></span>`;
  }

  const heroTags = $("#heroTags");
  if (heroTags) {
    heroTags.innerHTML = (hero.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join("");
  }

  const primaryCta = $("#heroPrimary");
  const secondaryCta = $("#heroSecondary");
  const contactCtaHero = $("#heroContact");
  const navReel = $("#navReel");
  const menuReel = $("#menuReel");

  if (primaryCta && secondaryCta) {
    if (reelUrl) {
      primaryCta.textContent = hero.reelCta || "PLAY SHOWREEL";
      primaryCta.href = reelUrl;
      primaryCta.target = "_blank";
      primaryCta.rel = "noopener";

      secondaryCta.textContent = hero.primaryCta;
      secondaryCta.href = "#work";

      if (contactCtaHero) {
        contactCtaHero.textContent = hero.secondaryCta;
        contactCtaHero.hidden = false;
      }
      if (navReel) {
        navReel.href = reelUrl;
        navReel.hidden = false;
      }
      if (menuReel) {
        menuReel.href = reelUrl;
        menuReel.hidden = false;
      }
    } else {
      primaryCta.textContent = hero.primaryCta;
      primaryCta.href = "#work";
      secondaryCta.textContent = hero.secondaryCta;
      secondaryCta.href = "#contact";
      if (contactCtaHero) contactCtaHero.hidden = true;
    }
  }

  /* Running timecode in the hero frame */
  const tcEl = $("#reelTc");
  function drawTimecode() {
    if (!tcEl) return;
    const total = (performance.now() - pageStart) / 1000;
    const hours = Math.floor(total / 3600) % 24;
    const minutes = Math.floor(total / 60) % 60;
    const seconds = Math.floor(total) % 60;
    const frames = Math.floor((total % 1) * 24);
    tcEl.textContent = `TC ${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
  }
  if (tcEl) {
    if (reduceMotion) {
      tcEl.textContent = "TC 00:01:14:08";
    } else {
      drawTimecode();
      window.setInterval(drawTimecode, 84);
    }
  }

  /* ---------------------------------------------------------------
     Selected work
  --------------------------------------------------------------- */
  const work = data.work;
  setText("#workKicker", work.kicker);
  setText("#workNote", work.note);
  setText("#workLead", work.lead);
  setText("#workFootNote", work.footNote);
  setText("#workFootCta", work.footCta);

  const workTitle = $("#workTitle");
  if (workTitle) {
    workTitle.setAttribute("aria-label", `${work.titleTop} ${work.titleAccent}`);
    workTitle.innerHTML =
      `<span class="work__title-line">${esc(work.titleTop)}</span>` +
      `<span class="work__title-line work__title-line--accent">${esc(work.titleAccent)}` +
      `<sup class="work__reg" aria-hidden="true">®</sup></span>`;
  }

  const projects = Array.isArray(work.projects) ? work.projects : [];
  const layouts = ["feature", "square", "portrait", "banner"];
  const tones = ["lime", "acid", "pink", "cobalt", "violet"];

  function projectMarkup(project, index) {
    const number = pad(index + 1);
    const layout = layouts.includes(project.layout) ? project.layout : "portrait";
    const tone = tones.includes(project.tone) ? project.tone : "lime";
    const href = `#project-${esc(project.id)}`;
    const title = `<a href="${href}" data-project="${esc(project.id)}">${esc(project.title)}</a>`;

    const media =
      `<a class="project__media" href="${href}" data-project="${esc(project.id)}" aria-label="Open case study: ${esc(project.title)}">` +
      `<img src="${esc(project.image)}" alt="${esc(project.imageAlt || project.title)}" width="${Number(project.imageW) || 736}" height="${Number(project.imageH) || 981}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">` +
      `<span class="project__scan" aria-hidden="true"></span>` +
      `<span class="project__index" aria-hidden="true">${number}</span>` +
      `<span class="project__cat" aria-hidden="true">${esc(project.category)}</span>` +
      `<span class="project__view" aria-hidden="true">OPEN CASE <span>↗</span></span>` +
      `</a>`;

    if (layout === "banner") {
      return (
        `<article class="project project--banner tone-${tone}" data-reveal style="--i:${index % 3}">` +
        media +
        `<div class="project__info">` +
        `<p class="project__meta">${esc(project.category)} / ${esc(project.runtime)} / ${esc(project.year)}</p>` +
        `<h3 class="project__title">${title}</h3>` +
        `<p class="project__line">${esc(project.blurb)}</p>` +
        `<a class="project__more" href="${href}" data-project="${esc(project.id)}">OPEN CASE STUDY <span aria-hidden="true">↗</span></a>` +
        `</div></article>`
      );
    }

    return (
      `<article class="project project--${layout} tone-${tone}" data-reveal style="--i:${index % 3}">` +
      media +
      `<div class="project__info">` +
      `<h3 class="project__title">${title}</h3>` +
      `<p class="project__meta">${esc(project.runtime)} / ${esc(project.year)}</p>` +
      `</div></article>`
    );
  }

  const workGrid = $("#workGrid");
  if (workGrid) workGrid.innerHTML = projects.map(projectMarkup).join("");

  /* ---------------------------------------------------------------
     Approach
  --------------------------------------------------------------- */
  const approach = data.approach;
  setText("#approachKicker", approach.kicker);
  setText("#approachNote", approach.note);
  setText("#approachLead", approach.lead);
  setText("#approachQuoteLabel", approach.quoteLabel);

  const approachTitle = $("#approachTitle");
  if (approachTitle) {
    approachTitle.innerHTML =
      `<span class="approach__title-line">${esc(approach.titleTop)}</span>` +
      `<span class="approach__title-line approach__title-line--accent">${esc(approach.titleAccent)}</span>`;
  }

  const approachSteps = $("#approachSteps");
  if (approachSteps) {
    approachSteps.innerHTML = (approach.steps || [])
      .map(
        (step, index) =>
          `<li class="step step--${index}" data-reveal style="--i:${index}">` +
          `<div class="step__top"><span class="step__no">${pad(index + 1)}</span>` +
          `<span class="step__label">${esc(step.label)}</span></div>` +
          `<h3 class="step__title">${esc(step.title)}</h3>` +
          `<p class="step__body">${esc(step.body)}</p>` +
          `<ul class="step__tags" aria-label="Focus areas">` +
          (step.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join("") +
          `</ul></li>`
      )
      .join("");
  }

  const quoteEl = $("#approachQuote");
  if (quoteEl) {
    const quote = approach.quote || {};
    quoteEl.innerHTML =
      `${esc(quote.before || "")}<em>${esc(quote.highlight || "")}</em>${esc(quote.after || "")}`;
  }

  /* ---------------------------------------------------------------
     About
  --------------------------------------------------------------- */
  const about = data.about;
  setText("#aboutKicker", about.kicker);
  setText("#aboutNote", about.note);
  setText("#aboutLead", about.lead);
  setText("#aboutCaption", about.boardCaption);

  const aboutTitle = $("#aboutTitle");
  if (aboutTitle) {
    aboutTitle.innerHTML =
      `<span class="about__title-line">${esc(about.titleTop)}</span>` +
      `<span class="about__title-line about__title-line--accent">${esc(about.titleAccent)}</span>`;
  }

  const aboutBody = $("#aboutBody");
  if (aboutBody) {
    aboutBody.innerHTML = (about.body || []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join("");
  }

  const aboutTools = $("#aboutTools");
  if (aboutTools) {
    aboutTools.innerHTML = (about.toolkit || []).map((tool) => `<li>${esc(tool)}</li>`).join("");
  }

  const aboutSticker = $("#aboutSticker");
  if (aboutSticker) {
    aboutSticker.innerHTML = (about.sticker || []).map((word) => `<span>${esc(word)}</span>`).join("");
  }

  /* ---------------------------------------------------------------
     Contact
  --------------------------------------------------------------- */
  const contact = data.contact;
  setText("#contactKicker", contact.kicker);
  setText("#contactNote", contact.note);
  setText("#contactEyebrow", contact.eyebrow);
  setText("#contactBody", contact.body);
  setText("#contactSmall", contact.small);

  const contactTitle = $("#contactTitle");
  if (contactTitle) {
    const lines = Array.isArray(contact.titleLines) ? contact.titleLines : [];
    contactTitle.innerHTML = lines
      .map(
        (line, index) =>
          `<span class="contact__title-line${index === 1 ? " contact__title-line--cut" : ""}">${esc(line)}</span>`
      )
      .join("");
  }

  const mailHref = `mailto:${data.email}?subject=${encodeURIComponent("Project enquiry via portfolio")}`;
  const contactCta = $("#contactCta");
  if (contactCta) {
    contactCta.textContent = `${contact.ctaLabel} ↗`;
    contactCta.href = mailHref;
  }

  const emailText = $("#emailText");
  if (emailText) {
    emailText.textContent = data.email;
    emailText.href = mailHref;
  }

  const copyBtn = $("#copyEmail");
  const copyLabelEl = $("#copyLabel");
  if (copyLabelEl) copyLabelEl.textContent = contact.copyLabel;

  const contactSocials = $("#contactSocials");
  if (contactSocials) {
    const links = (data.socials || []).filter((social) => safeUrl(social.url));
    if (links.length) {
      contactSocials.innerHTML = links
        .map(
          (social) =>
            `<a href="${esc(safeUrl(social.url))}" target="_blank" rel="noopener">${esc(social.label)} ↗</a>`
        )
        .join("");
    } else {
      contactSocials.hidden = true;
    }
  }

  async function copyEmailAddress() {
    if (!copyBtn || !copyLabelEl) return;
    const text = data.email;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-1000px";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      helper.remove();
    }

    copyLabelEl.textContent = copied ? contact.copiedLabel : "SELECT + COPY";
    copyBtn.classList.toggle("is-copied", copied);
    window.setTimeout(() => {
      copyLabelEl.textContent = contact.copyLabel;
      copyBtn.classList.remove("is-copied");
    }, 1900);
  }

  if (copyBtn) copyBtn.addEventListener("click", copyEmailAddress);

  /* ---------------------------------------------------------------
     Reveal on scroll
  --------------------------------------------------------------- */
  const revealEls = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------
     Header: scroll progress + active section
  --------------------------------------------------------------- */
  const progress = $("#scrollProgress");
  let scrollTicking = false;

  function onScroll() {
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        scrollTicking = false;
        onScroll();
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  const navLinks = $$(".nav__link[data-nav]");
  const navSections = ["work", "approach", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (navLinks.length && navSections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) =>
            link.classList.toggle("is-active", link.dataset.nav === entry.target.id)
          );
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ---------------------------------------------------------------
     Mobile menu
  --------------------------------------------------------------- */
  const menuToggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  let menuOpen = false;
  let dialogOpen = false;

  function syncScrollLock() {
    document.documentElement.classList.toggle("is-locked", menuOpen || dialogOpen);
  }

  function setMenu(open, returnFocus = true) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.inert = !open;
    syncScrollLock();

    if (open) {
      const firstLink = $("a", mobileMenu);
      if (firstLink) window.setTimeout(() => firstLink.focus({ preventScroll: true }), 140);
    } else if (returnFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setMenu(!menuOpen));
  if (mobileMenu) {
    $$("a", mobileMenu).forEach((link) =>
      link.addEventListener("click", () => setMenu(false, false))
    );
  }

  window.addEventListener(
    "resize",
    () => {
      if (menuOpen && window.innerWidth > 980) setMenu(false, false);
    },
    { passive: true }
  );

  /* ---------------------------------------------------------------
     Project case study dialog
  --------------------------------------------------------------- */
  const dialog = $("#projectDialog");
  const caseClose = $("#caseClose");
  const casePlayer = $("#casePlayer");
  const caseVideoLink = $("#caseVideoLink");
  const caseContact = $("#caseContact");
  const caseImage = $("#caseImage");
  const caseMedia = $("#caseMedia");
  let activeProject = null;
  let lastTrigger = null;

  function fillList(el, items) {
    if (!el) return;
    el.innerHTML = (items || []).map((item) => `<li>${esc(item)}</li>`).join("");
  }

  function videoEmbed(url, title) {
    const value = String(url);
    const youtube = value.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (youtube) {
      return (
        `<iframe src="https://www.youtube-nocookie.com/embed/${youtube[1]}" ` +
        `title="${esc(title)} — video player" loading="lazy" ` +
        `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
      );
    }
    const vimeo = value.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo) {
      return (
        `<iframe src="https://player.vimeo.com/video/${vimeo[1]}" ` +
        `title="${esc(title)} — video player" loading="lazy" ` +
        `allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
      );
    }
    if (/\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(value)) {
      return `<video src="${esc(value)}" controls playsinline preload="metadata"></video>`;
    }
    return "";
  }

  function openProject(id, trigger) {
    if (!dialog) return;
    const index = projects.findIndex((project) => project.id === id);
    if (index < 0) return;

    const project = projects[index];
    const number = pad(index + 1);
    const tone = tones.includes(project.tone) ? project.tone : "lime";
    activeProject = project;
    lastTrigger = trigger || null;

    if (caseMedia) caseMedia.className = `case__media tone-${tone}`;
    if (caseImage) {
      caseImage.src = project.image;
      caseImage.alt = project.imageAlt || project.title;
      caseImage.width = Number(project.imageW) || 736;
      caseImage.height = Number(project.imageH) || 981;
    }

    setText("#caseStamp", `CASE_${number} / ${project.category}`);
    setText("#caseKicker", `CASE ${number} / ${project.category}`);
    setText("#caseTitle", project.title);
    setText("#caseBlurb", project.blurb);
    setText("#caseBrief", project.brief);

    const meta = [
      ["YEAR", project.year],
      ["RUNTIME", project.runtime],
      ["ROLE", project.role],
      ["FORMAT", project.category]
    ];
    const caseMeta = $("#caseMeta");
    if (caseMeta) {
      caseMeta.innerHTML = meta
        .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
        .join("");
    }

    const caseApproach = $("#caseApproach");
    if (caseApproach) {
      caseApproach.innerHTML = (project.approach || [])
        .map((step) => `<li>${esc(step)}</li>`)
        .join("");
    }
    fillList($("#caseDeliverables"), project.deliverables);
    fillList($("#caseTools"), project.tools);

    const url = safeUrl(project.videoUrl);
    const embed = url ? videoEmbed(url, project.title) : "";
    if (casePlayer) {
      casePlayer.innerHTML = embed;
      casePlayer.hidden = !embed;
    }
    if (caseVideoLink) {
      if (url) {
        caseVideoLink.href = url;
        caseVideoLink.hidden = false;
      } else {
        caseVideoLink.hidden = true;
        caseVideoLink.removeAttribute("href");
      }
    }
    if (caseContact) {
      caseContact.href = `mailto:${data.email}?subject=${encodeURIComponent(
        `Full reel request: ${project.title}`
      )}`;
    }

    dialogOpen = true;
    syncScrollLock();

    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (caseClose) caseClose.focus({ preventScroll: true });
  }

  function finishClose() {
    if (!dialogOpen) return;
    dialogOpen = false;
    syncScrollLock();
    if (casePlayer) casePlayer.innerHTML = "";
    if (lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function closeProject() {
    if (dialog && dialog.open) dialog.close();
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest ? event.target.closest("[data-project]") : null;
    if (!trigger) return;
    event.preventDefault();
    openProject(trigger.dataset.project, trigger);
  });

  if (dialog) {
    dialog.addEventListener("close", finishClose);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeProject();
    });
  }
  if (caseClose) caseClose.addEventListener("click", closeProject);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) setMenu(false);
  });
})();
