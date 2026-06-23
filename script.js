import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXU1qlv2VFhtQIEbFRgVQPHo769wRLkUA",
  authDomain: "weather-cloud-app-85170.firebaseapp.com",
  projectId: "weather-cloud-app-85170",
  storageBucket: "weather-cloud-app-85170.firebasestorage.app",
  messagingSenderId: "753832653354",
  appId: "1:753832653354:web:33a5cc0443295986bfc953"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

window.getWeather = async function(){

    const city =
        document.getElementById("cityInput").value;

    const apiKey =
        "c49b683038d5644caf41c491c0ac841e";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response =
        await fetch(url);

    const data =
        await response.json();

    if(data.cod != 200){

        alert("City not found");

        return;
    }

    document.getElementById("weatherResult").innerHTML =
    `
    <h2>${data.name}</h2>

    <p>🌡 Temperature: ${data.main.temp}°C</p>

    <p>💧 Humidity: ${data.main.humidity}%</p>

    <p>🌬 Wind: ${data.wind.speed} m/s</p>

    <p>☁ Weather: ${data.weather[0].description}</p>
    `;

    await addDoc(
        collection(db,"searchHistory"),
        {
            city:data.name,
            temperature:data.main.temp,
            createdAt:new Date()
        }
    );

    loadHistory();
}

async function loadHistory(){

    const history =
        document.getElementById("historyList");

    history.innerHTML = "";

    const q =
        query(
            collection(db,"searchHistory"),
            orderBy("createdAt","desc")
        );

    const snapshot =
        await getDocs(q);

    snapshot.forEach(doc=>{

        const item =
            document.createElement("li");

        item.textContent =
            doc.data().city;

        history.appendChild(item);

    });
}

loadHistory();