export class Ui {
  renderGamesList(data) {
    let gamesContent = ``;
    for (let i = 0; i < data.length; i++) {
      gamesContent += `
        <div class="col">
        <div data-id="${data[i].id}" class="card bg-transparent" role="button">
          <img src="${data[i].thumbnail}" class="card-img-top" />
          <div class="card-body">
            <div class="d-flex justify-content-between">
              <h6 class="card-title text-white">${data[i].title}</h6>
              <h6 class="">
                <span class="badge text-bg-primary">Free</span>
              </h6>
            </div>
            <p class="card-text text-white-50 text-center">
              ${data[i].short_description.split(" ", 8).join(" ")}
            </p>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <span class="badge text-bg-secondary">${data[i].genre}</span>
            <span class="badge text-bg-secondary">
              ${data[i].platform}
            </span>
          </div>
        </div>
      </div>;
        `;
    }
    document.getElementById("games").innerHTML = gamesContent;
  }

  renderGameDetails(data) {
    const detailsContent = `
          <div class="col-md-4">
            <img
              src="${data.thumbnail}"
              class="w-100"
            />
          </div>
          <div class="col-md-8">
            <h4>Title: ${data.title}</h4>
            <p>Category: <span class="badge text-bg-info">${data.genre}</span></p>
            <p>Platform: <span class="badge text-bg-info">${data.platform}</span></p>
            <p>Status: <span class="badge text-bg-info">${data.status}</span></p>
            <p>${data.description}</p>
            <a
              class="btn btn-outline-warning text-white"
              target="_blank"
              href="${data.game_url}"
              >Show Game</a
            >
          </div>
    `;
    document.getElementById("details").innerHTML = detailsContent;
  }
}
