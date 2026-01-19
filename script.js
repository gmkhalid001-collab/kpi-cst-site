// script.js

// 3D Matrix/Programming Background Effect
const canvas = document.getElementById('canvas3d');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "01010101CST0101KPI10101";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) drops[x] = 1;

function drawBackground() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0F0'; // Green text
    ctx.font = fontSize + 'px arial';

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawBackground, 33);

// Photo Upload Logic
function previewImage(event) {
    const gallery = document.getElementById('imageGallery');
    const reader = new FileReader();
    reader.onload = function(){
        const img = document.createElement('img');
        img.src = reader.result;
        gallery.appendChild(img);
    }
    reader.readAsDataURL(event.target.files[0]);
}

// Project Addition Placeholder
function addProject() {
    const name = prompt("প্রজেক্টের নাম লিখুন:");
    if (name) {
        const list = document.getElementById('project-list');
        const p = document.createElement('p');
        p.innerText = "🚀 " + name;
        list.appendChild(p);
    }
}