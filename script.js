const table = document.getElementById("table");
const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewerImage");
const closeButton = document.getElementById("close");

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("click", () => {

        viewerImage.src = card.dataset.image;

        table.style.opacity = "0";

        setTimeout(() => {

            table.style.display = "none";

            viewer.classList.add("show");

        }, 250);

    });

});

closeButton.addEventListener("click", () => {

    viewer.classList.remove("show");

    table.style.display = "flex";

    setTimeout(() => {

        table.style.opacity = "1";

    }, 10);

});