// console.log("=== Hour 1: JSON Basics ===");

// let student = {
//     name: "Alice",
//     age: 22,
//     marks: [85, 90, 78],
// };

// //Convert object to JSON string
// let jsonString = JSON.stringify(student);
// console.log("JSON String:", jsonString);

// //Convert JSON string to object
// let parsedObj= JSON.parse(jsonString);
// console.log("Parsed Object:", parsedObj);

// let book= {
//     title: ["JavaScript Essentials","Wings of Fire","The Alchemist"],
//     authorName: ["John Doe","APJ Abdul Kalam","Paulo Coelho"],
//     price: [500,250,300],
// };
// let jsString = JSON.stringify(book);
// console.log("JSON String:", jsString);

// //Convert JSON string to object
// let parseObj= JSON.parse(jsString);
// console.log("Parsed Object:", parseObj);


// console.log("=== Hour 2: AJAX and Fetch API ===");

// fetch('https://jsonplaceholder.typicode.com/posts/')
//     .then(response => response.json())
//     .then(data => console.log("Fetched Data:", data))
//     .catch(error => console.error('Error fetching data:', error));

// //Hour 3: Displaying JSON Data on webpage


// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(users => {
//         let output = "<h3>User List</h3><ul>";
//         users.forEach(user => {
//             output += `<li>${user.name} - ${user.email}</li>`;
//         });
//         output += "</ul>";
//         //Append result to page
//         document.body.innerHTML += output;
//     })
//     .catch(err => console.error('Error fetching users:', err));

// console.log("=== Hour 4: Weather App using OpenWeatherMap API ===");

const cityCoords = {
    "bangalore": { lat: 12.97, lon: 77.59 },
    "delhi": { lat: 28.61, lon: 77.23 },
    "mumbai": { lat: 19.07, lon: 72.87 },
    "london": { lat: 51.51, lon: -0.13 },
    "newyork": { lat: 40.71, lon: -74.01 }
};

//Event Listener for button
document.getElementById("fetchBtn").addEventListener("click", () => {
    let city = document.getElementById("cityInput").value.toLowerCase();
        if (!cityCoords[city]) {
        document.getElementById("weather").innerText = " City not in list!"; 
        return;
    }
    let coords = cityCoords[city];
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;
//AJAX FEtch
fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.current_weather) {
            document.getElementById("weather").innerHTML = `
                <h3>Weather in ${city}</h3>
                <p>Temp: ${data.current_weather.temperature}°C</p>
                <p>Wind: ${data.current_weather.windspeed} km/h</p>
                <p>Time: ${data.current_weather.time}</p>
            `;
        } else {
            document.getElementById("weather").innerHTML = "No data available.";
        }
    })
    .catch(error => {
        console.error(error);
        document.getElementById("weather").innerText = "Error fetching weather data.";
    });
});