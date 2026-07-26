const character = document.getElementById('character');
const closeBtn = document.getElementById('close-btn');
const temperature = document.getElementById('temperature');


const { API_KEY } = require('./config.js');
const CITY = 'Canada';


const sprites = {
  morning: ['assets/morning-1.png', 'assets/morning-2.png'],
  rainy: ['assets/rainy-1.png', 'assets/rainy-2.png'],
  cloudy: ['assets/cloudy-1.png', 'assets/cloudy-2.png'],
  night: ['assets/night-1.png', 'assets/night-2.png']
};

let currentMood = 'morning';
let frameIndex = 0;

character.src = sprites[currentMood][0];

// Blink animation
function blinkAnimation() {
  frameIndex = (frameIndex + 1) % sprites[currentMood].length;
  character.src = sprites[currentMood][frameIndex];
}
setInterval(blinkAnimation, 600);

// Mood change karna
function setMood(mood) {
  if (currentMood === mood) return;
  currentMood = mood;
  frameIndex = 0;
  character.src = sprites[mood][0];
}

// Weather + time se decide karna
function decideMood(weatherType, hour) {
  console.log('Weather:', weatherType, '| Hour:', hour);

  if (hour >= 20 || hour < 5) {
    setMood('night');
  } else if (hour >= 6 && hour < 11) {
    setMood('morning');
  } else if (weatherType === 'Rain' || weatherType === 'Thunderstorm' || weatherType === 'Drizzle') {
    setMood('rainy');
  } else if (weatherType === 'Clouds') {
    setMood('cloudy');
  } else {
    setMood('morning');
  }
}


async function getWeather() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.weather && data.weather.length > 0) {
      const weatherType = data.weather[0].main;
      const hour = new Date().getHours();
      decideMood(weatherType, hour);

      const temp = Math.round(data.main.temp);
      temperature.textContent = `${temp}°C`;
    }
  } catch (error) {
    console.log('Error:', error);
  }
}

getWeather();
setInterval(getWeather, 30 * 60 * 1000);

closeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  window.close();
});