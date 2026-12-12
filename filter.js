// filter.js: EVENTS PAGE. The All / Technical / Cultural / Sports buttons show or hide cards.

const filterButtons = document.querySelectorAll(".filter-button");
const eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;           // "all", "technical", "cultural" or "sports"

    // Highlight only the button that was clicked
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    // Show a card if "all" is chosen or the card's category matches
    eventCards.forEach(function (card) {
      card.hidden = !(chosen === "all" || card.dataset.category === chosen);
    });
  });
});
