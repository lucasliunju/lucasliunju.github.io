const publicationFilters = document.querySelector(".publication-filters");
const filterButtons = [...publicationFilters.querySelectorAll("button")];
const publications = [...document.querySelectorAll("#publication-list > .paper")];
const publicationStatus = document.querySelector(".publication-status");

function matchesTopic(publication, topic) {
  return topic === "all" || publication.dataset.topics.split(/\s+/).includes(topic);
}

for (const button of filterButtons) {
  const topic = button.dataset.topic;

  button.addEventListener("click", () => {
    for (const filterButton of filterButtons) {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    }
    for (const publication of publications) {
      publication.hidden = !matchesTopic(publication, topic);
    }
    publicationStatus.textContent = topic === "all"
      ? "Showing all publications."
      : `Showing publications for ${button.textContent.trim()}.`;
  });
}

publicationFilters.hidden = false;
