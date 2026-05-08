// =========================
// FILE : script.js
// =========================

// Ambil tombol
const changeTextBtn = document.getElementById("changeTextBtn");

// Ambil text tentang saya
const aboutText = document.getElementById("about-text");

// Daftar text random
const texts = [

    "Halo! Saya Ahmad. Saya suka olahraga dan membaca novel.",

    "Saya ingin menjadi programmer sukses di masa depan.",

    "Futsal adalah olahraga favorit saya!",

    "Saya suka mendengarkan musik saat santai."
];

// Saat tombol diklik
changeTextBtn.addEventListener("click", function(){

    // Ambil text random
    const randomText = texts[Math.floor(Math.random() * texts.length)];

    // Ganti isi text
    aboutText.innerText = randomText;

});