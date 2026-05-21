let baseBooks = 2000;

let customBooks = JSON.parse(localStorage.getItem("customBooks")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let ratings = JSON.parse(localStorage.getItem("ratings")) || {};

/* ======================
   UPDATE DASHBOARD
====================== */

document.getElementById("totalBooks").innerText =
baseBooks + customBooks.length;

document.getElementById("favorites").innerText =
favorites.length;

document.getElementById("ratings").innerText =
Object.keys(ratings).length;

document.getElementById("custom").innerText =
customBooks.length;

/* ======================
   BACK BUTTON
====================== */

function goBack(){
window.location.href = "index.html";
}