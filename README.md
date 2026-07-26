# Weather Companion

A cozy desktop weather app built with Electron.js, featuring a cute animated character that reacts to the current weather.

<p align="center">
  <img src="assets/rainy-1.png" width="250">
</p>

## Description

Weather Companion is a simple desktop application that shows the current weather for a location using live data from the OpenWeatherMap API. What makes it different from a typical weather app is the animated character on screen — she changes her mood and pose based on what the weather actually is outside (sunny, rainy, night time, and so on), and she even blinks! It turns checking the weather into something a little more fun than just reading numbers off a screen. Alongside the animated character, she also displays the current temperature right on screen.

This was a "vibe coding" project — built in VS Code, experimenting and iterating as I went rather than planning out every detail in advance. The character assets and animation frames were designed in **Figma**. It was a great way to get hands-on with Electron and get a real desktop app running on my own machine.

📹 I documented the full building process in a video, which you can find on my [Instagram highlights](https://www.instagram.com/aemi._.213).

## Features

- **Live weather data** pulled from the OpenWeatherMap API
- **Animated character** that changes based on current weather conditions
- **Blinking eye animation** for a more lively, less static feel
- Clean, simple desktop interface built with HTML, CSS, and JavaScript, running inside an Electron shell

## Preview

<p align="center">
  <img src="assets/night-1.png" width="200">
  <img src="assets/night-2.png" width="200">
</p>
## Tech Stack

- **Electron.js** — for packaging the app as a desktop application
- **JavaScript** — app logic (`main.js` for the Electron main process, `renderer.js` for the UI logic)
- **HTML/CSS** — interface and styling
- **OpenWeatherMap API** — for real-time weather data
- **Figma** — used to design the character assets and animation frames

## File Structure

- `main.js` — the Electron main process file, responsible for creating the app window.
- `renderer.js` — handles fetching weather data from the API and updating the character/UI based on the result.
- `index.html` — the main interface of the app.
- `style.css` — styling for the app.
- `assets/` — images and animation frames used for the character.
- `package.json` / `package-lock.json` — project dependencies and configuration for Electron.

## How to Run

1. Clone this repository:
   ```
   git clone https://github.com/aemi6296-crypto/WeatherCompanion.git
   ```
2. Navigate into the project folder:
   ```
   cd WeatherCompanion
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Add your own OpenWeatherMap API key by creating a `config.js` file in the root folder:
   ```javascript
   const API_KEY = "your_api_key_here";
   module.exports = { API_KEY };
   ```
   This file is intentionally excluded from the repository (via `.gitignore`) to keep API keys private.
5. Run the app:
   ```
   npm start
   ```

## Note

This project was built for fun and to practice building a real desktop application with Electron it's a good example of combining an external API with a more playful, animated UI instead of a plain data display.
