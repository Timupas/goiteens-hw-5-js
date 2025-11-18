import { error, alert, defaultModules } from '@pnotify/core';
import * as PNotifyMobile from '@pnotify/mobile';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';
import '@pnotify/mobile/dist/PNotifyMobile.css';

defaultModules.set(PNotifyMobile, {});

import Chart from 'chart.js/auto';


const keys = ['q', 'w', 'e', 'r', 't', 'y'];

let currentIndex = 0;
let currentKeyIndex = 0;

const vidpovidEl = document.querySelector('#key');
const stanEl = document.querySelector('.stan-span');
const pidkazkaBtnEl = document.querySelector('.pidkazka-btn');
const onivitiBtnEl = document.querySelector('.onoviti-btn');

const resetAll = () => {
    currentIndex = Math.round(Math.random() * (keys.length - 1));
}
resetAll();

window.addEventListener('keydown', onKeyClick);
pidkazkaBtnEl.addEventListener('click', onBtnClick);
onivitiBtnEl.addEventListener('click', onOnovClick);

function onKeyClick(event) {
    if (event.key === keys[currentIndex]) {
        stanEl.classList.remove('red');
        stanEl.classList.add('green');
        stanEl.textContent = `Ви вийграли! :)`;
        error({
            title: 'Сповіщення',
            text: 'Ви натиснули правильну клавішу!',
            hide: false
        });
        currentKeyIndex += 1;
    } else {
        stanEl.classList.remove('green');
        stanEl.classList.add('red');
        stanEl.textContent = `Ви програли! :(, спробуйте знову!`;
        error({
            title: 'Сповіщення',
            text: 'Ви натиснули неправильну клавішу!',
            hide: false
        });
    }
}

function onBtnClick() {
    vidpovidEl.textContent = keys[currentIndex];
}

function onOnovClick() {
    resetAll();
    stanEl.classList.remove('green');
    stanEl.classList.remove('red');
    vidpovidEl.textContent = '---';
    stanEl.textContent = '---';
}

//=================================2========================================================================

const chartData = {
    labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"],
    datasets: [
        {
            label: "Продажі за останній місяць",
            data: [150, 220, 180, 200, 250, 300, 280, 350, 400, 380, 420, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350],
            backgroundColor: "#2196f3",
            borderColor: "#2196f3",
            borderWidth: 1,
        },
    ],
};

const salesChart = new Chart(document.getElementById('salesChart'), {
  type: 'line',
  data: chartData,
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});