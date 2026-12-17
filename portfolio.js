// Fælles navigation
const header = document.querySelector("header");
const footer = document.querySelector("footer");
const desktop = matchMedia("(min-width: 900px)");

const mobileToggle = header.querySelector(".menu-toggle");

const projectToggle = header.querySelector(".project-toggle");
const projectMenu = header.querySelector(".project-menu");

function closeMenu() {
  mobileToggle.setAttribute("aria-expanded", "false");
  projectToggle.setAttribute("aria-expanded", "false");
}

for (const toggle of [mobileToggle, projectToggle]) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
  });
}

document.addEventListener("keydown", event => {
  const toggle = desktop.matches ? projectToggle : mobileToggle;
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});

for (const event of ["click", "focusin"]) {
  document.addEventListener(event, e => {
    const menu = desktop.matches ? projectMenu : header;
    if (!menu.contains(e.target)) closeMenu();
  });
}
window.addEventListener("pageshow", closeMenu);

// Mobilprototypen accepterer også et træk på projektknappen.
const projectLink = document.querySelector(".intro + .intro .pill");
projectLink?.addEventListener("pointerdown", start => {
  if (desktop.matches || !start.isPrimary || start.button !== 0) return;
  projectLink.setPointerCapture(start.pointerId);
  const finish = end => {
    if (Math.abs(end.clientX - start.clientX) > 24) projectLink.click();
  };
  projectLink.addEventListener("pointerup", finish, { once: true });
  projectLink.addEventListener("lostpointercapture", () => {
    projectLink.removeEventListener("pointerup", finish);
  }, { once: true });
});

// Første klik vælger projektet, næste klik åbner det. Pilen går altid direkte til siden.
const preview = document.querySelector(".preview");
const choices = document.querySelectorAll(".choices button");
choices.forEach(button => {
  button.addEventListener("click", () => {
    const link = button.nextElementSibling;
    if (button.getAttribute("aria-pressed") === "true") {
      link.click();
      return;
    }
    choices.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    preview.href = link.href;
    preview.querySelector("img").src = button.dataset.image;
    preview.querySelector("img").alt = button.dataset.alt;
    preview.querySelector("span").textContent = button.firstChild.textContent.trim();
  });
});

const form = document.querySelector("form");
form?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = "Kontakt fra " + data.get("navn");
  const body = data.get("besked") + "\n\n" + data.get("navn") + "\n" + data.get("email");
  location.href = form.action + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

// Brug det originale ikon før afspilning og ved pause.
const video = document.querySelector("#pigerne");
const playButton = document.querySelector(".film-toggle");
if (video && playButton) {
  function showPlayButton() {
    video.controls = false;
    playButton.hidden = false;
    playButton.setAttribute("aria-label", video.ended ? "Afspil Pigerne igen" : "Afspil Pigerne");
    if (document.activeElement === video || document.activeElement === pauseButton) {
      playButton.focus({ preventScroll: true });
    }
  }

  function showControls() {
    video.controls = true;
    if (document.activeElement === playButton) video.focus({ preventScroll: true });
    playButton.hidden = true;
  }

  playButton.addEventListener("click", async () => {
    try {
      await video.play();
    } catch (error) {
      if (error.name !== "AbortError") showControls();
    }
  });
  const pauseButton = document.querySelector(".film-pause");
  pauseButton.addEventListener("click", () => video.pause());
  video.addEventListener("play", showControls);
  video.addEventListener("pause", showPlayButton);
  video.addEventListener("ended", showPlayButton);
  showPlayButton();
}

// Kun den første logorække skal læses op.
const logos = document.querySelector(".logos");
if (logos) {
  const copy = logos.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  logos.after(copy);
}

// Figma-mål i px: fil, x, y, diameter inkl. skygge, bevægelseskurve, sekunder.
const bubbles = {
  desktop0: [
    ["ellipse14.svg",305.92,468.36,90.38,"drift1",4.33333],
    ["ellipse11.svg",387.43,791.92,82.52,"drift2",4.33333],
    ["ellipse19.svg",569.70,680.86,82.52,"drift3",4.33333],
    ["ellipse13.svg",591.83,584.57,82.52,"drift4",4.33333],
    ["ellipse15.svg",320.19,709.49,108.62,"drift5",4.33333],
    ["ellipse18.svg",552.82,720.60,108.62,"drift6",4.33333],
    ["ellipse16.svg",455.64,758.11,69.47,"drift7",4.33333],
    ["ellipse17.svg",382.59,531.50,231.34,"drift8",4.33333],
    ["ellipse12.svg",156.39,-201.90,74.50,"drift9",4.33333],
    ["ellipse20.svg",-0.11,-47.99,75.37,"drift10",4.33333],
    ["ellipse21.svg",0.88,30.68,73.28,"drift11",4.33333],
    ["ellipse22.svg",201.44,-152.37,104.94,"drift12",4.33333],
    ["ellipse23.svg",1.13,-161.83,102.22,"drift1",4.33333],
    ["ellipse24.svg",109.55,-146.70,62.41,"drift2",4.33333],
    ["ellipse25.svg",41.11,-77.31,234.89,"drift3",4.33333]
  ],
  desktop1: [
    ["ellipse26.svg",435.50,132.68,90.38,"drift5",4.33333],
    ["ellipse27.svg",556.28,-132.50,90.38,"drift6",4.33333],
    ["ellipse28.svg",325.66,-179.48,90.38,"drift7",4.33333],
    ["ellipse29.svg",234.53,-116.48,90.38,"drift8",4.33333],
    ["ellipse30.svg",530.61,-49.09,119.47,"drift9",4.33333],
    ["ellipse31.svg",355.31,-235.54,119.47,"drift10",4.33333],
    ["ellipse32.svg",483.40,-138.84,75.83,"drift11",4.33333],
    ["ellipse33.svg",273.71,-112.80,256.04,"drift12",4.33333],
    ["ellipse34.svg",35.68,775.02,90.38,"drift1",4.33333],
    ["ellipse35.svg",282.62,763.71,90.38,"drift2",4.33333],
    ["ellipse36.svg",348.38,697.56,90.38,"drift3",4.33333],
    ["ellipse37.svg",13.24,662.20,119.47,"drift4",4.33333],
    ["ellipse38.svg",221.07,811.54,119.47,"drift5",4.33333],
    ["ellipse39.svg",124.24,780.28,75.83,"drift6",4.33333],
    ["ellipse40.svg",129.20,553.24,256.04,"drift7",4.33333]
  ],
  desktop2: [
    ["ellipse41.svg",-70.4,-337.16,88.28,"drift7",4.33333],
    ["ellipse42.svg",-260.69,-202.81,88.28,"drift8",4.33333],
    ["ellipse43.svg",-266.16,-103.41,88.28,"drift9",4.33333],
    ["ellipse44.svg",-247.12,-331.41,116.58,"drift10",4.33333],
    ["ellipse45.svg",-124.27,-283.13,74.13,"drift11",4.33333],
    ["ellipse46.svg",-206.08,-208.84,249.45,"drift12",4.33333]
  ],
  mobile2: [
    ["7-ellipse37.svg",-18.45,-102.22,35,"drift13",9],
    ["7-ellipse38.svg",-69.8,-61.79,35,"drift14",9],
    ["7-ellipse39.svg",-71.27,-32.34,35,"drift15",9],
    ["7-ellipse40.svg",-71.15,-86.76,43,"drift16",9],
    ["7-ellipse41.svg",-32.91,-85.67,31,"drift17",9],
    ["7-ellipse42.svg",-58.74,-61.22,82.0,"drift18",9]
  ],
  mobile0: [
    ["ellipse7.svg",21,-78,35,"drift19",9],
    ["7-ellipse11.svg",73.98,199.24,35,"drift20",9],
    ["7-ellipse20.svg",106.8,210.23,27.04,"drift20",9],
    ["ellipse8.svg",-16,-28,35,"drift21",9],
    ["7-ellipse19.svg",141.6,166.6,35,"drift22",9],
    ["ellipse9.svg",-12,-7,35,"drift23",9],
    ["7-ellipse13.svg",136.29,137.67,35,"drift24",9],
    ["ellipse10.svg",68,-28,35,"drift13",9],
    ["7-ellipse14.svg",69.29,125.32,35,"drift14",9],
    ["ellipse5.svg",-1,-67,43,"drift15",9],
    ["7-ellipse15.svg",57.97,167.93,43,"drift16",9],
    ["7-ellipse18.svg",120.97,182.97,43,"drift17",9],
    ["ellipse6.svg",42,-60,31,"drift18",9],
    ["7-ellipse16.svg",94.34,189.21,31,"drift19",9],
    ["ellipse4.svg",4.0,-44.0,82.0,"drift20",9],
    ["7-ellipse17.svg",76.34,114.31,82.0,"drift21",9]
  ],
  mobile1: [
    ["7-ellipse21.svg",30.34,223.35,35,"drift23",9],
    ["7-ellipse22.svg",86.34,188.35,35,"drift24",9],
    ["7-ellipse25.svg",92.34,165.35,35,"drift13",9],
    ["7-ellipse27.svg",10.64,143.33,35,"drift14",9],
    ["7-ellipse28.svg",105.34,24.57,35,"drift15",9],
    ["7-ellipse29.svg",12,200,43,"drift16",9],
    ["7-ellipse43.svg",50.52,213.52,31,"drift17",9],
    ["7-ellipse34.svg",21.65,142.33,82.0,"drift18",9],
    ["7-ellipse23.svg",145.71,-37.7,35,"drift19",9],
    ["7-ellipse24.svg",72.92,-59.08,35,"drift20",9],
    ["7-ellipse26.svg",58.13,-36.06,35,"drift21",9],
    ["7-ellipse36.svg",137.93,-67.08,35,"drift21",9],
    ["7-ellipse30.svg",131.58,-13.63,43,"drift22",9],
    ["7-ellipse31.svg",96.32,-67.96,43,"drift23",9],
    ["7-ellipse33.svg",126.11,-39.64,31,"drift24",9],
    ["7-ellipse35.svg",61.13,-34.52,82.0,"drift13",9]
  ]
};

function placeBubbles() {
  closeMenu();
  const layers = [...document.querySelectorAll(".art"), footer.querySelector(".bubbles")];
  layers.forEach((layer, i) => {
    layer.querySelectorAll(".bubble").forEach(image => image.remove());
    const group = (desktop.matches ? "desktop" : "mobile") + (layer.classList.contains("bubbles") ? 2 : i);
    for (const [file, x, y, size, motion, seconds] of bubbles[group]) {
      const image = new Image();
      image.className = "bubble";
      image.alt = "";
      image.src = "images/" + file;
      image.style.left = x / 10 + "rem";
      image.style.top = y / 10 + "rem";
      image.style.width = size / 10 + "rem";
      image.style.animationName = motion;
      image.style.animationDuration = seconds + "s";
      layer.append(image);
    }
  });
}
desktop.addEventListener("change", placeBubbles);
placeBubbles();
