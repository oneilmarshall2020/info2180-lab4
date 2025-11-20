document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("search-btn");
    const searchBar = document.querySelector(".search-bar"); // Get the input field
    const resultsDiv = document.getElementById("results"); // Get the results container

    button.addEventListener("click", (event) => {
        event.preventDefault(); // Prevent default form submission behavior if applicable (though not needed here, it's good practice)

        const query = searchBar.value.trim(); // Get the text from the input and remove whitespace
        
        // Construct the URL with the search query as a parameter
        const url = `/info2180-lab4/superheroes.php?query=${query}`;

        fetch(url)
            .then(response => {
                // Check if the HTTP status is NOT a success (e.g., 404, 500)
                if (!response.ok) {
                    // Throw an error with the actual status code
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                // If successful, proceed to read the text
                return response.text();
            })
            .then(data => {
                // Success: update the results div
                resultsDiv.innerHTML = data; 
            })
            .catch(error => {
                // Display the specific error in the console
                console.error("Error fetching data:", error);
                
                // Also display a helpful error message on the page
                resultsDiv.innerHTML = `<p style="color: red; font-weight: bold;">Failed to load results. Check console for details. Error: ${error.message}</p>`;
            });
    });
});