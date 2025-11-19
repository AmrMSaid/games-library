import { Ui } from "./ui.js";

export class Details {
  constructor(id) {
    this.ui = new Ui();
    this.getDetails(id);

    document.getElementById("closeBtn").addEventListener("click", () => {
      document.querySelector(".games").classList.remove("d-none");
      document.querySelector(".details").classList.add("d-none");
    });
  }

  async getDetails(idGames) {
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
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGames}`,
      options
    )
      .then((response) => response.json())
      .then((response) => this.ui.renderGameDetails(response))
      .catch((err) => console.error(err))
      .finally(() => {
        loading.classList.add("d-none");
      });
  }
}
