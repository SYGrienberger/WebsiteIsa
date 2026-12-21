// Openingstijden: pas hier aan (ook in de JSON-LD in index.html bijwerken)
const openingstijden = {
  dagen: "wo \u2013 zo",
  tijden: "09:00 \u2013 16:00",
  extra: "", // bv. "tweede paasdag ook geopend"; leeg = geen extra regel
};

// Aangepaste openingstijden (pop-up met afbeelding). De link verdwijnt
// vanzelf vanaf de datum in "tot" (lokale tijd van de bezoeker).
// Volgende keer: nieuwe afbeelding in assets/, tekst en datum aanpassen.
const aangepasteTijden = {
  tekst: "Aangepaste openingstijden feestdagen",
  afbeelding: "assets/feestdagen.webp",
  alt: "Openingstijden kerst en oud en nieuw: wo 23 dec 09.00-16.00, do 24 dec 09.00-14.00 (bestellen kan), vr 25 t/m zo 27 dec gesloten, wo 30 dec 09.00-16.00 en do 31 dec 09.00-15.00 (met oliebollenverkoop), vr 1 t/m zo 3 jan gesloten",
  tot: new Date(2027, 0, 4), // 4 januari 2027 00:00 = na 3 januari weg
};

function openAangepasteTijden() {
  let dialoog = document.getElementById("aangepaste-tijden");
  if (!dialoog) {
    dialoog = document.createElement("dialog");
    dialoog.id = "aangepaste-tijden";
    dialoog.className = "popup-tijden";
    dialoog.setAttribute("aria-label", aangepasteTijden.tekst);
    dialoog.innerHTML = `
      <button type="button" class="close-btn" aria-label="Sluiten">×</button>
      <img src="${aangepasteTijden.afbeelding}" alt="${aangepasteTijden.alt}" width="1000" height="1333" />`;
    dialoog.querySelector(".close-btn").addEventListener("click", () => dialoog.close());
    // Klik naast de afbeelding (op de achtergrond) sluit ook
    dialoog.addEventListener("click", (e) => {
      if (e.target === dialoog) dialoog.close();
    });
    document.body.appendChild(dialoog);
  }
  dialoog.showModal();
}

document.addEventListener("DOMContentLoaded", () => {
  ["openingstijden-desktop", "openingstijden-mobiel"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = `Openingstijden:<br />${openingstijden.dagen}<br />${openingstijden.tijden}`;
      if (openingstijden.extra) {
        el.innerHTML += `<br />${openingstijden.extra}`;
      }
      if (new Date() < aangepasteTijden.tot) {
        const link = document.createElement("a");
        link.className = "link tijden-link";
        link.href = aangepasteTijden.afbeelding; // zonder JS opent de afbeelding gewoon
        link.textContent = aangepasteTijden.tekst;
        link.addEventListener("click", (e) => {
          e.preventDefault();
          openAangepasteTijden();
        });
        el.append(document.createElement("br"), link);
      }
    }
  });
  // Alle code hier binnen
  const contactLink = document.querySelector(".contact-link");
  if (contactLink) {
    contactLink.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    });
  }
  // 1. Viewport fix
  const setVh = () => {
    document.documentElement.style.setProperty(
      "--vh",
      `${window.innerHeight * 0.01}px`
    );
  };
  window.addEventListener("resize", setVh);
  setVh();

  // 2. Sticky text
  const cornerLeft = document.getElementById("corner-left");
  const cornerRight = document.getElementById("corner-right");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const screenId = entry.target.id;
          switch (screenId) {
            case "home":
              cornerLeft.textContent = "kantine";
              cornerRight.textContent = "+ bakkerij";
              cornerLeft.style.opacity = 1;
              cornerRight.style.opacity = 1;
              checkIfCornerLiftIsAllowed();
              break;
            case "info":
              cornerLeft.textContent = "zuurdesem";
              cornerRight.textContent = "+ viennoiserie";
              cornerLeft.style.opacity = 1;
              cornerRight.style.opacity = 1;
              checkIfCornerLiftIsAllowed();
              break;
            case "info-slides":
              cornerLeft.textContent = "";
              cornerRight.textContent = "";
              cornerLeft.style.opacity = 0;
              cornerRight.style.opacity = 0;
              checkIfCornerLiftIsAllowed();
              break;
            case "info-text":
              cornerLeft.textContent = "";
              cornerRight.textContent = "";
              cornerLeft.style.opacity = 0;
              cornerRight.style.opacity = 0;
              checkIfCornerLiftIsAllowed();
              break;
            case "contact":
              cornerLeft.style.opacity = 0;
              cornerRight.style.opacity = 0;
              checkIfCornerLiftIsAllowed();
              break;
          }
        }
      });
    },
    { threshold: 0.5 }
  );

  document
    .querySelectorAll(".screen")
    .forEach((screen) => observer.observe(screen));
});

function checkIfCornerLiftIsAllowed() {
  const cornerLeft = document.getElementById("corner-left");
  if (window.innerWidth < 400 && cornerLeft.textContent == "kantine") {
    cornerLeft.classList.add("corner-lifted");
  } else {
    cornerLeft.classList.remove("corner-lifted");
  }
}

function openMenu(type) {
  const overlay = document.getElementById("side-menu-overlay");
  const drinksSection = document.getElementById("menu-drinks");
  const foodSection = document.getElementById("menu-food");

  // Reset: verberg alles eerst
  drinksSection.classList.remove("active");
  foodSection.classList.remove("active");

  // Toon het menu
  overlay.classList.add("open");

  // Toon de juiste sectie (of allebei als je dat liever hebt, maar dit is netter)
  if (type === "drinks") {
    drinksSection.classList.add("active");
  } else if (type === "food") {
    foodSection.classList.add("active");
  } else {
    // Fallback: toon beide als er geen type is meegegeven
    drinksSection.classList.add("active");
    foodSection.classList.add("active");
  }
}

function closeMenu() {
  const overlay = document.getElementById("side-menu-overlay");
  overlay.classList.remove("open");
}

// Sluit menu als je op de donkere achtergrond klikt (buiten het menu)
document
  .getElementById("side-menu-overlay")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closeMenu();
    }
  });

// Sluit menu met Escape toets
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});
