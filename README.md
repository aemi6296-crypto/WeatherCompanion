<div align="center">

# ☁️🌸 Weather Companion 🌸☁️

### *your tiny desktop buddy who tells you the weather (and blinks at you!)* 👀💕

<img src="assets/rainy-1.png" width="260">

<br>

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-EB6E4B?style=for-the-badge&logo=openweathermap&logoColor=white)

![Made with love](https://img.shields.io/badge/made%20with-💖%20%26%20vibes-ffb6c1?style=flat-square)
![Status](https://img.shields.io/badge/status-cozy%20%26%20working-b5ead7?style=flat-square)
![Platform](https://img.shields.io/badge/platform-desktop-c7ceea?style=flat-square)

</div>

<br>

---

## 🌷 What is this?

<table>
<tr>
<td>

💭 **Weather Companion** is a cozy little desktop app that shows the current weather using **live data** from the OpenWeatherMap API.

But it's not just numbers on a screen! 🙅‍♀️📊

There's a **cute animated girl** living inside the app who changes her **mood and pose** depending on the weather outside — sunny ☀️, rainy 🌧️, night time 🌙 and more. She even **blinks** 👁️✨ and shows you the temperature right on screen 🌡️

> *checking the weather, but make it adorable* 🎀

</td>
</tr>
</table>

<br>

## 🎀 Features

<table>
<tr>
<td align="center" width="25%">
<h3>🌦️</h3>
<b>Live Weather</b><br>
<sub>real-time data from OpenWeatherMap API</sub>
</td>
<td align="center" width="25%">
<h3>👧</h3>
<b>Animated Buddy</b><br>
<sub>her look changes with the weather outside</sub>
</td>
<td align="center" width="25%">
<h3>😉</h3>
<b>Blinking Eyes</b><br>
<sub>so she feels alive, not just a static picture</sub>
</td>
<td align="center" width="25%">
<h3>🌡️</h3>
<b>Temperature</b><br>
<sub>displayed right alongside your buddy</sub>
</td>
</tr>
</table>

<br>

## 🖼️ Sneak Peek

<div align="center">

<table>
<tr>
<td align="center">
<img src="assets/rainy-1.png" width="200"><br>
<sub>🌧️ <b>rainy day mood</b></sub>
</td>
<td align="center">
<img src="assets/night-1.png" width="200"><br>
<sub>🌙 <b>night time</b></sub>
</td>
<td align="center">
<img src="assets/night-2.png" width="200"><br>
<sub>✨ <b>mid-blink!</b></sub>
</td>
</tr>
</table>

</div>

<br>

## 🧁 The Story Behind It

<table>
<tr>
<td>

🎧 This was a **"vibe coding"** project — built in **VS Code**, experimenting and iterating as I went instead of planning every tiny detail first.

🎨 Every character asset and animation frame was **hand-designed in Figma**.

💻 It was my way of getting hands-on with **Electron** and seeing a real desktop app come to life on my own machine!

</td>
</tr>
</table>

> [!TIP]
> 📹 **Want to see how she was made?** I documented the whole building process in a video — find it in my [Instagram highlights](https://www.instagram.com/aemi._.213) 💕

<br>

## 🛠️ Tech Stack

<div align="center">

| | Tool | What it does |
|:---:|:---|:---|
| ⚡ | **Electron.js** | packages everything as a desktop app |
| 🧠 | **JavaScript** | app logic — `main.js` & `renderer.js` |
| 🎨 | **HTML / CSS** | the cozy interface & styling |
| 🌍 | **OpenWeatherMap API** | brings in real-time weather |
| ✏️ | **Figma** | designing the character & animation frames |

</div>

<br>

## 📂 Project Structure

```
🌸 WeatherCompanion/
├── 📄 main.js            → Electron main process (creates the app window)
├── 📄 renderer.js        → fetches weather + updates the character & UI
├── 🏠 index.html         → the main interface
├── 🎨 style.css          → all the pretty styling
├── 🖼️ assets/            → character images & animation frames
├── 📦 package.json       → dependencies & config
└── 🔒 config.js          → your API key (not included — you make this!)
```

<br>

## 🚀 Let's Run It!

<table>
<tr>
<td>

**🍓 Step 1 — Clone the repo**
```bash
git clone https://github.com/aemi6296-crypto/WeatherCompanion.git
```

**🍑 Step 2 — Hop into the folder**
```bash
cd WeatherCompanion
```

**🍋 Step 3 — Install the goodies**
```bash
npm install
```

**🍏 Step 4 — Add your API key**

Create a `config.js` file in the root folder:
```javascript
const API_KEY = "your_api_key_here";
module.exports = { API_KEY };
```

**🫐 Step 5 — Say hi to your new buddy!**
```bash
npm start
```

</td>
</tr>
</table>

> [!IMPORTANT]
> 🔐 `config.js` is intentionally left out of the repo (via `.gitignore`) to keep API keys private. Grab your own free key from [OpenWeatherMap](https://openweathermap.org/api) 🌤️

<br>

## 💌 A Little Note

<table>
<tr>
<td>

🌱 This project was made **for fun** and to practice building a real desktop application with Electron.

It's a sweet example of mixing an **external API** with a **playful, animated UI** — because who said weather apps have to be boring? 🌈

</td>
</tr>
</table>

<br>

---

<div align="center">

### ⭐ If she made you smile, leave a star! ⭐

<sub>made with 💖, ☕ and a lot of vibes by <a href="https://github.com/aemi6296-crypto">aemi</a></sub>

☁️ 🌸 ☀️ 🌧️ 🌙 ✨

</div>
