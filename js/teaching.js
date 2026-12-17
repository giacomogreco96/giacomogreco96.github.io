/* ==========================================================================
   Teaching data
   -------------------------------------------------------------------------
   I could not access the content of your existing Google Sites "Teaching"
   page automatically, so this file ships with ONE template entry showing
   the expected shape — replace it (and add one object per course/role).

     role        : e.g. "Teaching Assistant", "Instructor"
     title       : course name
     context     : programme / institution / academic year
     description : optional 1-2 line note (leave "" to omit)
     materials   : array of { label, url } — one button per Drive link,
                   e.g. lecture notes, exercise sheets, past exams
   ========================================================================== */
/*const TEACHING = [
  {
    role: "Teaching Assistant",
    title: "Example course — replace with your real course title",
    context: "Example programme, Example University · A.Y. 2024/2025",
    description: "Delete this placeholder once you've added your own courses below (or edit js/teaching.js directly).",
    materials: [
      { label: "Lecture notes (Drive)", url: "#" },
      { label: "Exercise sheets (Drive)", url: "#" }
    ]
  }
];*/


const TEACHING = [
  {
    role: "Professore a contratto",
    title: "Complementi di Probabilità (Conditional expectation and martingale theory)",
    context: "CdL Magistrale in Matematica, Università di Roma Tor Vergata · A.A. 2026/2027",
    description: "20 hours",
    materials: [
      {label: "Canale Microsoft Teams", url: "https://teams.microsoft.com/l/channel/19%3AUZCtNcxhzlsErvDOcGBcojDrNzL_WBBE4jLCnC6EVbE1%40thread.tacv2/General?groupId=89458e14-a8f0-47ef-9b39-3492f6b788d0&tenantId=24c5be2a-d764-40c5-9975-82d08ae47d0e"}
    ],
    popups: [
      {
        label: "Dispense ed esercitazioni",
        title: "Complementi di Probabilità — dispense ed esercitazioni",
        sections: [
          {
            heading: "Dispense",
            links: [
              {label: "Lezione 1 — La media condizionale", url: "assets/compl_prob/lezione01.pdf"},
              {label: "Lezione 2 — Proprietà della media condizionale", url: "assets/compl_prob/lezione02.pdf"},
              {label: "Lezione 3 — Lemma di congelamento e leggi condizionali", url: "assets/compl_prob/lezione03.pdf"},
              {label: "Lezione 4 — Filtrazioni e tempi d'arresto", url: "assets/compl_prob/lezione04.pdf"},
              {label: "Lezione 5 — Martingale, super- e submartingale", url: "assets/compl_prob/lezione05.pdf"},
              {label: "Lezione 6 — Teorema d'arresto di Doob e rovina del giocatore", url: "assets/compl_prob/lezione06.pdf"},
              {label: "Lezione 7 — Attraversamenti e convergenza q.c.", url: "assets/compl_prob/lezione07.pdf"}
            ]
          },
          {
            heading: "Esercitazioni",
            links: []
          }
        ]
      }
    ]
  },
  {
    role: "Professore a contratto",
    title: "Exercise sessions corso Matematica",
    context: "CdL Scienze Biologiche Tor Vergata · A.Y. 2025/2026",
    description: "30 hours",
    materials: [
      {label: "old webpage", url: "https://sites.google.com/view/giacomogreco/teaching"}
    ]
  }
];


function renderTeaching(){
  const list = document.getElementById("teachingList");
  const frag = document.createDocumentFragment();

  TEACHING.forEach((course) => {
    const li = document.createElement("li");
    li.className = "pub";

    const tag = document.createElement("span");
    tag.className = "pub__tag pub__tag--preprint";
    tag.textContent = course.role;
    li.appendChild(tag);

    const title = document.createElement("p");
    title.className = "pub__title";
    title.textContent = course.title;
    li.appendChild(title);

    const context = document.createElement("p");
    context.className = "pub__venue";
    context.textContent = course.context;
    li.appendChild(context);

    if (course.description){
      const desc = document.createElement("p");
      desc.className = "pub__authors";
      desc.textContent = course.description;
      li.appendChild(desc);
    }

    const actions = document.createElement("div");
    actions.className = "pub__actions";

    (course.materials || []).forEach(m => {
      const a = document.createElement("a");
      a.className = "btn btn--ghost btn--sm";
      a.href = m.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = m.label;
      actions.appendChild(a);
    });

    (course.popups || []).forEach(pp => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--ghost btn--sm";
      btn.textContent = pp.label;
      btn.addEventListener("click", () => openMaterialsModal(pp));
      actions.appendChild(btn);
    });

    if (actions.children.length) li.appendChild(actions);

    frag.appendChild(li);
  });

  list.appendChild(frag);
}

/* ==========================================================================
   Pop-up (dispense / esercitazioni)
   ========================================================================== */
const overlay     = document.getElementById("modalOverlay");
const modalBody   = document.getElementById("modalBody");
const modalTitle  = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
let lastFocused = null;

function openMaterialsModal(popup){
  modalKicker.textContent = "Materiale del corso";
  modalTitle.textContent = popup.title;
  modalBody.innerHTML = "";

  popup.sections.forEach(sec => {
    const h = document.createElement("h4");
    h.className = "modal__heading";
    h.textContent = sec.heading;
    modalBody.appendChild(h);

    if (!sec.links.length){
      const p = document.createElement("p");
      p.className = "modal__empty";
      p.textContent = "In arrivo.";
      modalBody.appendChild(p);
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "modal__links";
    sec.links.forEach(l => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = l.label;
      li.appendChild(a);
      ul.appendChild(li);
    });
    modalBody.appendChild(ul);
  });

  lastFocused = document.activeElement;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeModal(){
  overlay.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.getElementById("modalClose").addEventListener("click", closeModal);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeModal(); });

/* Mobile nav toggle (same behaviour as the homepage) */
const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("topbar__nav-mobile");
navToggle.addEventListener("click", () => {
  const isOpen = navMobile.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navMobile.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navMobile.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}));

renderTeaching();
