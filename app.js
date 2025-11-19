document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("search-btn");
    const searchBar = document.querySelector(".search-bar");
    const results = document.getElementById("results");

    button.addEventListener("click", () => {
        const query = searchBar.value.trim();

        fetch("superheroes.php?query=" + encodeURIComponent(query))
            .then(response => response.text())
            .then(data => {
                results.innerHTML = data;
            })
            .catch(error => console.error("Error:", error));
    });
});
