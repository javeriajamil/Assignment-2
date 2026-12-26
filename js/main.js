const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const filters = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-kind]");
const emptyNote = document.querySelector("[data-empty]");
const form = document.querySelector("[data-form]");

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".nav-toggle-label").textContent = "Menu";
  });
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    let visible = 0;
    projects.forEach((project) => {
      const show = kind === "all" || project.dataset.kind === kind;
      project.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    emptyNote.hidden = visible > 0;
  });
});

const setError = (name, message) => {
  const field = form.elements[name].closest(".field");
  field.classList.toggle("is-invalid", Boolean(message));
  field.querySelector("[data-error]").textContent = message;
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector("[data-status]");
  status.textContent = "";
  status.classList.remove("is-success");

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const service = form.elements.service.value;
  const message = form.elements.message.value.trim();
  let valid = true;

  setError("name", name ? "" : "Add your name.");
  setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Add a valid email.");
  setError("service", service ? "" : "Choose a service.");
  setError("message", message.length >= 12 ? "" : "Add a few words about the project.");

  valid = name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && service && message.length >= 12;

  if (!valid) {
    status.textContent = "Check the fields above and try again.";
    return;
  }

  form.reset();
  status.classList.add("is-success");
  status.textContent = "Thanks. This page confirmed your brief. It is not emailed yet — use the address above until the form is connected.";
});
