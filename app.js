document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("search-btn");
    const searchBar = document.querySelector(".search-bar");
    const resultsDiv = document.getElementById("results"); 

    button.addEventListener("click", (event) => {
        event.preventDefault();

        const query = searchBar.value.trim(); 

        const url = `/info2180-lab4/superheroes.php?query=${query}`;

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                resultsDiv.innerHTML = data; 
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                resultsDiv.innerHTML = `<p style="color: red; font-weight: bold;">Failed to load results. Check console for details. Error: ${error.message}</p>`;
            });
    });
});