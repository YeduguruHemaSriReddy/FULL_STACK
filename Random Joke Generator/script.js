const jokeList = {
    "funny cat": "funny+cat",
    "student joke": "student+joke",
    "programming joke": "programming+joke"
};

// Event Listener for button
document.getElementById("GetJokeBtn").addEventListener("click", () => {
    let joke = document.getElementById("jokeNameInput").value.toLowerCase();

    if (!jokeList[joke]) {
        document.getElementById("jokeInfo").innerText = "Joke not in list!";
        return;
    }

    let query = jokeList[joke];
    let url = `https://official-joke-api.appspot.com/random_joke`;

    // AJAX Fetch
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data && data.setup && data.punchline) {
                document.getElementById("jokeInfo").innerHTML = `
                    <h3>Joke Info</h3>
                    <p><b>Setup:</b> ${data.setup}</p>
                    <p><b>Punchline:</b> ${data.punchline}</p>
                `;
            } else {
                document.getElementById("jokeInfo").innerHTML = "No data available.";
            }
        })
        .catch(error => {
            console.error(error);
            document.getElementById("jokeInfo").innerText = "Couldn’t fetch a joke, try again!.";
        });
});

document.getElementById("NextJokeBtn").addEventListener("click", () => {
    let joke = document.getElementById("jokeNameInput").value.toLowerCase();

    if (!jokeList[joke]) {
        document.getElementById("jokeInfo").innerText = "Joke not in list!";
        return;
    }

    let query = jokeList[joke];
    let url = `https://official-joke-api.appspot.com/random_joke`;

    // AJAX Fetch
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data && data.setup && data.punchline) {
                document.getElementById("jokeInfo").innerHTML = `
                    <h3>Joke Info</h3>
                    <p><b>Setup:</b> ${data.setup}</p>
                    <p><b>Punchline:</b> ${data.punchline}</p>
                `;
            } else {
                document.getElementById("jokeInfo").innerHTML = "No data available.";
            }
        })

        .catch(error => {
            console.error(error);
            document.getElementById("jokeInfo").innerText = "Error fetching joke data.";
        });
});