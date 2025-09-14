const bookList = {
    "wings of fire": "wings+of+fire",
    "ignited minds": "ignited+minds",
    "india 2020": "india+2020"
};0

// Event Listener for button
document.getElementById("GetInfoBtn").addEventListener("click", () => {
    let book = document.getElementById("bookNameInput").value.toLowerCase();

    if (!bookList[book]) {
        document.getElementById("bookInfo").innerText = "Book not in list!";
        return;
    }

    let query = bookList[book];
    let url = `https://www.googleapis.com/books/v1/volumes?q=${query}`;

    // AJAX Fetch
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.items && data.items.length > 0) {
                let info = data.items[0].volumeInfo;

                document.getElementById("bookInfo").innerHTML = `
                    <h3>Book Info</h3>
                    <p><b>Name:</b> ${info.title}</p>
                    <p><b>Author:</b> ${info.authors ? info.authors.join(", ") : "Unknown"}</p>
                    <p><b>Title:</b> ${info.subtitle || "N/A"}</p>
                    <p><b>Published Date:</b> ${info.publishedDate || "N/A"}</p>
                    <a href="${info.infoLink}" target="_blank">More Info</a>
                `;
            } else {
                document.getElementById("bookInfo").innerHTML = "No data available.";
            }
        })
        .catch(error => {
            console.error(error);
            document.getElementById("bookInfo").innerText = "Error fetching book data.";
        });
});
