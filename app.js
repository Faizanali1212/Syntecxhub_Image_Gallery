
var filterButtons = document.querySelectorAll(".filter-buttons button");
var filterableCards = document.querySelectorAll(".filterable_cards .card");
var lightbox = document.querySelector(".lightbox");
var closeIcon = document.querySelector(".close-icon");
var previewImg = lightbox.querySelector("img");

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        var currentActive = document.querySelector(".active");
        if (currentActive) {
            currentActive.classList.remove("active");
        }
        this.classList.add("active");

        var filterName = this.getAttribute("data-name");

        for (var j = 0; j < filterableCards.length; j++) {
            var card = filterableCards[j];
            var cardCategory = card.getAttribute("data-name");

            if (filterName === "all" || cardCategory === filterName) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        }
    });
}

for (var k = 0; k < filterableCards.length; k++) {
    filterableCards[k].addEventListener("click", function () {
        var imageURL = this.querySelector("img").src;
        previewImg.src = imageURL;
        lightbox.classList.add("show");
    });
}

closeIcon.onclick = function () {
    lightbox.classList.remove("show");
};

lightbox.onclick = function (e) {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
};