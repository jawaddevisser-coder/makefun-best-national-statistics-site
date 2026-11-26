// NusaData router — reads the hash, renders the matching view, marks the nav.
// Routes: "" (overview), population, economy, prices, jobs, poverty, regions, about.
import { ROUTES } from "./views.js";

const app = document.getElementById("app");
const links = [...document.querySelectorAll("[data-nav]")];

function route() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  const render = ROUTES[hash] || ROUTES[""];
  const key = ROUTES[hash] ? hash : "";
  render(app);
  for (const link of links) {
    const name = link.dataset.nav;
    link.classList.toggle("active", (name === "home" && key === "") || name === key);
    if (link.classList.contains("active")) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
  document.title = key
    ? `NusaData — ${key[0].toUpperCase()}${key.slice(1)} · Indonesia in Numbers`
    : "NusaData — Indonesia in Numbers";
}

window.addEventListener("hashchange", route);
route();
