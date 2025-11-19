import { Details } from "./details.js";
import { Ui } from "./ui.js";

export class Games {
  constructor() {
    this.ui = new Ui();
    this.getGames("mmorpg");

    document.querySelectorAll(".genres a").forEach((link) => {
      link.addEventListener("click", (e) => {
        document.querySelector(".genres .active").classList.remove("active");
        e.target.classList.add("active");
        this.getGames(e.target.dataset.category);
        window.scroll({
          top: 125,
          left: 0,
          behavior: "smooth",
        });
        const btn = document.querySelector(".navbar-toggler");
        btn.classList.add("collapsed");
        btn.setAttribute("aria-expanded", "false");
        document.querySelector(".navbar-collapse").classList.remove("show");
      });
    });
  }

  async getGames(category) {
    const loading = document.querySelector(".loading");
    loading.classList.remove("d-none");

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "203958c634mshfb2129aa9956855p1b25fbjsn6ad5ac458b13",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    const api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      options
    );
    const response = await api.json();
    this.ui.renderGamesList(response);
    this.displayDetailsOnClick();
    loading.classList.add("d-none");
  }

  displayDetails(id) {
    const details = new Details(id);
    document.querySelector(".games").classList.add("d-none");
    document.querySelector(".details").classList.remove("d-none");
  }

  displayDetailsOnClick() {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        this.displayDetails(id);
      });
    });
  }
}
