const clock = document.querySelector(".clock");
const eventTime = new Date(clock.dataset.date).getTime();
function tick() {
  const remaining = Math.max(0, Math.floor((eventTime - Date.now()) / 1000));
  const values = {
    days: Math.floor(remaining / 86400),
    hours: Math.floor(remaining / 3600) % 24,
    minutes: Math.floor(remaining / 60) % 60,
    seconds: remaining % 60
  };
  for (const [part, value] of Object.entries(values)) {
    clock.querySelector('[data-clock="' + part + '"]').textContent = String(value).padStart(2, "0");
  }
}
tick();
setInterval(tick, 1000);

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("animate");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  reveals.forEach(section => observer.observe(section));
}

const lightbox = document.querySelector(".lightbox");
const enlarged = lightbox.querySelector("img");
for (const photo of document.querySelectorAll(".gallery-image")) {
  photo.addEventListener("click", () => {
    const thumbnail = photo.querySelector("img");
    enlarged.src = thumbnail.currentSrc;
    enlarged.alt = thumbnail.alt;
    lightbox.showModal();
  });
}
lightbox.querySelector("button").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

const form = document.querySelector("#guest-form");
const guest = form.elements.namedItem("guest");
const submit = form.querySelector('button[type="submit"]');
const status = form.querySelector(".form-status");
guest.addEventListener("input", () => guest.setCustomValidity(""));
submit.disabled = false;
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = guest.value.trim();
  if (name.length < 2) {
    guest.setCustomValidity("Введите как минимум два символа.");
    guest.reportValidity();
    return;
  }
  form.reset();
  status.textContent = name + ", ваш демо-ответ принят.";
});

const launch = document.querySelector(".launch");
if (launch) {
  const stage = launch.closest(".rocket-stage");
  const message = stage.querySelector(".launch-status");
  launch.addEventListener("click", () => {
    const active = stage.classList.toggle("launched");
    launch.setAttribute("aria-pressed", String(active));
    launch.textContent = active ? "Вернуть ракету" : "Запустить ракету";
    message.textContent = active ? "Ракета на орбите!" : "Ракета на стартовой площадке.";
  });
}

