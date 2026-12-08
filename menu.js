const searchBox = document.getElementById("search");
const sections = document.querySelectorAll(".menu-section");

const noResults = document.createElement("p");
noResults.id = "noResults";
noResults.textContent = "No dishes found. Try a different word.";
noResults.hidden = true;
document.querySelector("main").appendChild(noResults);

function searchMenu() {
  const query = searchBox.value.trim().toLowerCase();

  sections.forEach((section) => {
    const heading = section.querySelector("h2").textContent.toLowerCase();
    const headingMatches = heading.includes(query);

    section.querySelectorAll(":scope > .dish").forEach((dish) => {
      const name = dish.querySelector("h3").textContent.toLowerCase();
      dish.hidden = !(headingMatches || name.includes(query));
    });
  });

  let anyVisible = false;
  sections.forEach((section) => {
    const hasVisible = section.querySelector(".dish:not([hidden])") !== null;
    section.hidden = !hasVisible;
    if (hasVisible) anyVisible = true;
  });

  noResults.hidden = anyVisible;
}

searchBox.addEventListener("input", searchMenu);
