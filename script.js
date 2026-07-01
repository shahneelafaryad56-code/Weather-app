const apiKey = 'f8424a4d2f01044eb0560486dae658fe'; // Replace with your key

document.getElementById('searchBtn').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if (city) fetchWeather(city);
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        
        // Handle incorrect city names (Error Handling requirement)
        if (!response.ok) throw new Error("City not found");
        
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        alert(error.message);
    }
}

function updateUI(data) {
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temp').textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
    document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
    
    const condition = data.weather[0].main; 
    document.getElementById('condition').textContent = `Condition: ${condition}`;

    // Show appropriate icon (Requirement: ☀️ Sunny, 🌧️ Rainy, ☁️ Cloudy)
    const iconDiv = document.getElementById('weatherIcon');
    if (condition === 'Clear') {
        iconDiv.textContent = '☀️';
    } else if (condition === 'Rain') {
        iconDiv.textContent = '🌧️';
    } else if (condition === 'Clouds') {
        iconDiv.textContent = '☁️';
    } else {
        iconDiv.textContent = '🌤️'; 
    }
}