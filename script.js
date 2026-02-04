const express = require("express");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = 3000;

// Replace with your OpenWeather API key
const API_KEY = "YOUR_API_KEY_HERE";

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Custom weather API endpoint (this is your "clone")
app.get("/api/weather", async (req, res) => {
    const city = req.query.city;

    if (!city) {
        return res.status(400).json({ error: "City is required" });
    }

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            return res.status(404).json({ error: "City not found" });
        }

        // Send only useful data (like a real API design)
        res.json({
            city: data.name,
            country: data.sys.country,
            temperature: data.main.temp,
            condition: data.weather[0].main,
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed
        });

    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
