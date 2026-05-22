const qrRail = document.getElementById("qrRail");
const qrTrigger = document.getElementById("qrTrigger");
const helpTrigger = document.getElementById("helpTrigger");
const supportDock = document.querySelector(".support-dock");
const smartRail = document.getElementById("smartRail");
const smartTrigger = document.getElementById("smartTrigger");
const carouselTrack = document.getElementById("carouselTrack");
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");
const carouselDots = document.querySelectorAll("#carouselDots button");
const slides = document.querySelectorAll(".carousel-slide");
const bookTrack = document.getElementById("bookTrack");
const bookPrev = document.getElementById("bookPrev");
const bookNext = document.getElementById("bookNext");
const bookCards = document.querySelectorAll(".book-showcase__card");
const bookInfoTitle = document.getElementById("bookInfoTitle");
const bookInfoAuthor = document.getElementById("bookInfoAuthor");
const bookInfoMeta1 = document.getElementById("bookInfoMeta1");
const bookInfoMeta2 = document.getElementById("bookInfoMeta2");
const bookInfoLink = document.getElementById("bookInfoLink");
const defaultBookLink = "https://imath.ehep.com.cn/#/";

let currentSlide = 0;
let autoPlayId = null;
let currentBookIndex = 0;
let bookAutoPlayId = null;

bookCards.forEach((card) => {
  const label = card.querySelector(".book-showcase__label");
  const title = (card.dataset.title || label?.textContent || "book").trim();
  const link = (card.dataset.link || "").trim() || defaultBookLink;
  card.dataset.link = link;
  card.classList.add("book-showcase__card--linked");

  const action = card.querySelector(".book-showcase__card-action");
  if (action) {
    action.remove();
  }

  let overlay = card.querySelector(".book-showcase__overlay");
  if (!overlay) {
    overlay = document.createElement("a");
    overlay.className = "book-showcase__overlay";
    overlay.target = "_blank";
    overlay.rel = "noreferrer";
    card.appendChild(overlay);
  }

  overlay.href = link;
  overlay.setAttribute("aria-label", `Open ${title}`);
});

function renderCarousel(index) {
  if (!carouselTrack || !slides.length) {
    return;
  }

  currentSlide = index;
  carouselTrack.style.transform = `translateX(-${index * 100}%)`;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });

  carouselDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
}

function nextSlide() {
  renderCarousel((currentSlide + 1) % slides.length);
}

function prevSlide() {
  renderCarousel((currentSlide - 1 + slides.length) % slides.length);
}

function startAutoPlay() {
  if (!slides.length) {
    return;
  }
  stopAutoPlay();
  autoPlayId = window.setInterval(nextSlide, 4800);
}

function stopAutoPlay() {
  if (autoPlayId) {
    window.clearInterval(autoPlayId);
    autoPlayId = null;
  }
}

if (carouselPrev && carouselNext && slides.length) {
  const url = new URL(window.location.href);
  const requestedSlide = Number(url.searchParams.get("slide"));
  const initialSlide =
    Number.isInteger(requestedSlide) && requestedSlide >= 1 && requestedSlide <= slides.length
      ? requestedSlide - 1
      : 0;

  carouselPrev.addEventListener("click", () => {
    prevSlide();
    startAutoPlay();
  });

  carouselNext.addEventListener("click", () => {
    nextSlide();
    startAutoPlay();
  });

  carouselDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      renderCarousel(index);
      startAutoPlay();
    });
  });

  carouselTrack.addEventListener("mouseenter", stopAutoPlay);
  carouselTrack.addEventListener("mouseleave", startAutoPlay);
  renderCarousel(initialSlide);
  startAutoPlay();
}

function renderBookCarousel(index) {
  if (!bookTrack || !bookCards.length) {
    return;
  }

  currentBookIndex = index;
  const isCompactBookView = window.matchMedia("(max-width: 720px)").matches;
  const slots = isCompactBookView
    ? [
        { left: 0, top: 8, height: 238, rotate: -0.8, opacity: 1, z: 7, blur: 0, saturate: 1, brightness: 1, labelOpacity: 1 },
        { left: 34, top: 34, height: 204, rotate: 1.1, opacity: 0.96, z: 6, blur: 0.2, saturate: 0.94, brightness: 0.97, labelOpacity: 0.94 },
        { left: 48, top: 50, height: 180, rotate: -1.1, opacity: 0.88, z: 5, blur: 0.45, saturate: 0.88, brightness: 0.94, labelOpacity: 0.84 },
        { left: 60, top: 64, height: 158, rotate: 0.9, opacity: 0.78, z: 4, blur: 0.8, saturate: 0.8, brightness: 0.9, labelOpacity: 0.72 },
        { left: 70, top: 76, height: 136, rotate: -0.8, opacity: 0.68, z: 3, blur: 1.2, saturate: 0.72, brightness: 0.86, labelOpacity: 0.58 },
        { left: 78, top: 86, height: 116, rotate: 0.7, opacity: 0.58, z: 2, blur: 1.6, saturate: 0.66, brightness: 0.82, labelOpacity: 0.44 }
      ]
    : [
        { left: 0, top: 0, height: 290, rotate: -0.9, opacity: 1, z: 7, blur: 0, saturate: 1, brightness: 1, labelOpacity: 1 },
        { left: 34, top: 34, height: 252, rotate: 1.2, opacity: 0.96, z: 6, blur: 0.2, saturate: 0.94, brightness: 0.97, labelOpacity: 0.94 },
        { left: 49, top: 54, height: 222, rotate: -1.2, opacity: 0.88, z: 5, blur: 0.45, saturate: 0.88, brightness: 0.94, labelOpacity: 0.84 },
        { left: 61, top: 72, height: 194, rotate: 0.95, opacity: 0.78, z: 4, blur: 0.85, saturate: 0.8, brightness: 0.9, labelOpacity: 0.72 },
        { left: 71, top: 86, height: 168, rotate: -0.85, opacity: 0.68, z: 3, blur: 1.2, saturate: 0.72, brightness: 0.86, labelOpacity: 0.58 },
        { left: 79, top: 98, height: 144, rotate: 0.75, opacity: 0.56, z: 2, blur: 1.6, saturate: 0.66, brightness: 0.82, labelOpacity: 0.44 }
      ];

  bookCards.forEach((card, cardIndex) => {
    const relativeIndex = (cardIndex - index + bookCards.length) % bookCards.length;
    const slot = slots[relativeIndex];
    card.style.setProperty("--book-left", `${slot.left}%`);
    card.style.setProperty("--book-top", `${slot.top}px`);
    card.style.setProperty("--book-height", `${slot.height}px`);
    card.style.setProperty("--book-rotate", `${slot.rotate}deg`);
    card.style.setProperty("--book-opacity", String(slot.opacity));
    card.style.setProperty("--book-z", String(slot.z));
    card.style.setProperty("--book-blur", `${slot.blur}px`);
    card.style.setProperty("--book-saturate", String(slot.saturate));
    card.style.setProperty("--book-brightness", String(slot.brightness));
    card.style.setProperty("--book-label-opacity", String(slot.labelOpacity));
    card.classList.toggle("is-active", relativeIndex === 0);
  });

  const activeCard = bookCards[index];
  if (activeCard && bookInfoTitle && bookInfoAuthor && bookInfoMeta1 && bookInfoMeta2 && bookInfoLink) {
    bookInfoTitle.textContent = activeCard.dataset.title || "";
    bookInfoAuthor.textContent = activeCard.dataset.author || "";
    bookInfoMeta1.textContent = activeCard.dataset.meta1 || "";
    bookInfoMeta2.textContent = activeCard.dataset.meta2 || "";

    const link = activeCard.dataset.link || defaultBookLink;
    if (link) {
      bookInfoLink.href = link;
      bookInfoLink.style.display = "inline-flex";
    } else {
      bookInfoLink.removeAttribute("href");
      bookInfoLink.style.display = "none";
    }
  }
}

function nextBookSlide() {
  renderBookCarousel((currentBookIndex + 1) % bookCards.length);
}

function prevBookSlide() {
  renderBookCarousel((currentBookIndex - 1 + bookCards.length) % bookCards.length);
}

function startBookAutoPlay() {
  if (!bookCards.length) {
    return;
  }
  stopBookAutoPlay();
  bookAutoPlayId = window.setInterval(nextBookSlide, 5400);
}

function stopBookAutoPlay() {
  if (bookAutoPlayId) {
    window.clearInterval(bookAutoPlayId);
    bookAutoPlayId = null;
  }
}

if (bookPrev && bookNext && bookCards.length) {
  bookPrev.addEventListener("click", () => {
    prevBookSlide();
    startBookAutoPlay();
  });

  bookNext.addEventListener("click", () => {
    nextBookSlide();
    startBookAutoPlay();
  });

  bookTrack.addEventListener("mouseenter", stopBookAutoPlay);
  bookTrack.addEventListener("mouseleave", startBookAutoPlay);
  renderBookCarousel(0);
  startBookAutoPlay();
  window.addEventListener("resize", () => {
    renderBookCarousel(currentBookIndex);
  });
}

if (qrRail && qrTrigger) {
  qrTrigger.addEventListener("click", () => {
    const active = qrRail.classList.toggle("active");
    qrTrigger.setAttribute("aria-expanded", String(active));
    if (active && smartRail && smartTrigger) {
      smartRail.classList.remove("active");
      smartTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", (event) => {
    if (!qrRail.contains(event.target)) {
      qrRail.classList.remove("active");
      qrTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

if (helpTrigger && supportDock) {
  helpTrigger.addEventListener("click", () => {
    const active = supportDock.classList.toggle("active-help");
    helpTrigger.setAttribute("aria-expanded", String(active));
    if (active && qrRail && qrTrigger) {
      qrRail.classList.remove("active");
      qrTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", (event) => {
    if (!supportDock.contains(event.target)) {
      supportDock.classList.remove("active-help");
      helpTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

const linearTrackPath = document.getElementById("linear-track-path");
const linearTracker = document.getElementById("linearTracker");
const linearValueX = document.getElementById("linearValueX");
const linearValueY = document.getElementById("linearValueY");

if (linearTrackPath && linearTracker && linearValueX && linearValueY && typeof linearTrackPath.getTotalLength === "function") {
  const pathLength = linearTrackPath.getTotalLength();
  const duration = 7800;
  const xMin = 0;
  const xMax = 100;
  const yMin = 0;
  const yMax = 100;

  const easeInOutSine = (value) => -(Math.cos(Math.PI * value) - 1) / 2;

  const renderLinearTracker = (time) => {
    const cycle = (time % duration) / duration;
    const pingPong = cycle < 0.5 ? cycle * 2 : (1 - cycle) * 2;
    const eased = easeInOutSine(pingPong);
    const point = linearTrackPath.getPointAtLength(pathLength * eased);
    const xValue = Math.round(xMin + (xMax - xMin) * eased);
    const normalizedY = Math.max(0, Math.min(1, (222 - point.y) / (222 - 4)));
    const yValue = Math.round(yMin + (yMax - yMin) * normalizedY);

    linearTracker.setAttribute("transform", `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
    linearValueX.textContent = `x: ${xValue}`;
    linearValueY.textContent = `y: ${yValue}`;

    window.requestAnimationFrame(renderLinearTracker);
  };

  window.requestAnimationFrame(renderLinearTracker);
}

const calcHighlightRect = document.getElementById("calcHighlightRect");
const calcHighlightDot = document.getElementById("calcHighlightDot");
const calcSparkles = document.getElementById("calcSparkles");

if (calcHighlightRect && calcHighlightDot && calcSparkles) {
  const calcBars = [
    { x: 16, y: 168, width: 28, height: 56, rx: 6, cx: 30 },
    { x: 58, y: 142, width: 28, height: 82, rx: 6, cx: 72 },
    { x: 100, y: 158, width: 28, height: 66, rx: 6, cx: 114 },
    { x: 142, y: 106, width: 30, height: 118, rx: 8, cx: 157 },
    { x: 186, y: 168, width: 28, height: 56, rx: 6, cx: 200 },
    { x: 228, y: 134, width: 28, height: 90, rx: 6, cx: 242 },
    { x: 270, y: 116, width: 28, height: 108, rx: 6, cx: 284 }
  ];

  const baseSparkleAnchor = { x: 157, y: 106 };
  const holdDuration = 1220;
  const moveDuration = 780;
  let currentIndex = 3;
  let phaseStart = 0;

  const easeInOutCubic = (value) =>
    value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

  const lerp = (start, end, amount) => start + (end - start) * amount;

  const applyCalcState = (fromBar, toBar, progress) => {
    const x = lerp(fromBar.x, toBar.x, progress);
    const y = lerp(fromBar.y, toBar.y, progress);
    const width = lerp(fromBar.width, toBar.width, progress);
    const height = lerp(fromBar.height, toBar.height, progress);
    const rx = lerp(fromBar.rx, toBar.rx, progress);
    const cx = lerp(fromBar.cx, toBar.cx, progress);

    calcHighlightRect.setAttribute("x", x.toFixed(2));
    calcHighlightRect.setAttribute("y", y.toFixed(2));
    calcHighlightRect.setAttribute("width", width.toFixed(2));
    calcHighlightRect.setAttribute("height", height.toFixed(2));
    calcHighlightRect.setAttribute("rx", rx.toFixed(2));
    calcHighlightDot.setAttribute("cx", cx.toFixed(2));

    const sparkleX = cx - baseSparkleAnchor.x;
    const sparkleY = y - baseSparkleAnchor.y;
    calcSparkles.setAttribute("transform", `translate(${sparkleX.toFixed(2)} ${sparkleY.toFixed(2)})`);
  };

  const animateCalcHighlight = (time) => {
    if (!phaseStart) {
      phaseStart = time;
      applyCalcState(calcBars[currentIndex], calcBars[currentIndex], 1);
    }

    const elapsed = time - phaseStart;

    if (elapsed < holdDuration) {
      applyCalcState(calcBars[currentIndex], calcBars[currentIndex], 1);
      window.requestAnimationFrame(animateCalcHighlight);
      return;
    }

    const nextIndex = (currentIndex + 1) % calcBars.length;
    const moveElapsed = Math.min((elapsed - holdDuration) / moveDuration, 1);
    const eased = easeInOutCubic(moveElapsed);
    applyCalcState(calcBars[currentIndex], calcBars[nextIndex], eased);

    if (moveElapsed >= 1) {
      currentIndex = nextIndex;
      phaseStart = time;
    }

    window.requestAnimationFrame(animateCalcHighlight);
  };

  window.requestAnimationFrame(animateCalcHighlight);
}

const probRadarFill = document.getElementById("probRadarFill");
const probRadarLine = document.getElementById("probRadarLine");
const probRadarDots = document.getElementById("probRadarDots");

if (probRadarFill && probRadarLine && probRadarDots) {
  const probDots = Array.from(probRadarDots.querySelectorAll("circle"));
  const center = { x: 160, y: 142 };
  const angles = [-90, -18, 54, 126, 198].map((deg) => (deg * Math.PI) / 180);
  const baseRadii = [58, 61, 57, 57, 61];
  const targetRadii = [92, 92, 90, 90, 92];
  const segmentDuration = 1680;
  const duration = segmentDuration * angles.length;

  const toPoint = (angle, radius) => {
    return {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius
    };
  };

  const renderProbRadar = (time) => {
    const progress = (time % duration) / duration;
    const segmentProgress = progress * angles.length;
    const activeIndex = Math.floor(segmentProgress) % angles.length;
    const activePhase = segmentProgress - Math.floor(segmentProgress);
    let pulse = 0;

    if (activePhase >= 0.18 && activePhase < 0.5) {
      pulse = (activePhase - 0.18) / 0.32;
    } else if (activePhase >= 0.5 && activePhase < 0.68) {
      pulse = 1;
    } else if (activePhase >= 0.68 && activePhase < 1) {
      pulse = 1 - (activePhase - 0.68) / 0.32;
    }

    const points = angles.map((angle, dotIndex) => {
      const radius =
        dotIndex === activeIndex
          ? baseRadii[dotIndex] + (targetRadii[dotIndex] - baseRadii[dotIndex]) * pulse
          : baseRadii[dotIndex];
      return toPoint(angle, radius);
    });

    const polygonPoints = points.map((point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(" ");
    probRadarFill.setAttribute("points", polygonPoints);
    probRadarLine.setAttribute("points", `${polygonPoints} ${points[0].x.toFixed(2)},${points[0].y.toFixed(2)}`);

    probDots.forEach((dot, dotIndex) => {
      dot.setAttribute("cx", points[dotIndex].x.toFixed(2));
      dot.setAttribute("cy", points[dotIndex].y.toFixed(2));
      dot.classList.toggle("is-active", dotIndex === activeIndex && pulse > 0.05);
    });

    window.requestAnimationFrame(renderProbRadar);
  };

  window.requestAnimationFrame(renderProbRadar);
}
