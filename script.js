const categories = ["روايات","رعب","رومانسي","كتب"];

/* ======================
   BASE BOOKS (2000)
====================== */
const baseBooks = Array.from({length:2000}, (_,i)=>({
id:"book_"+(i+1),
title:"كتاب رقم "+(i+1),
desc:"وصف كتاب "+(i+1),
category:categories[i%4],
image:"https://images.unsplash.com/photo-1512820790803-83ca734da794",
file:"https://www.africau.edu/images/default/sample.pdf"
}));

/* ======================
   ADMIN BOOKS (localStorage)
====================== */
let customBooks = JSON.parse(localStorage.getItem("customBooks")) || [];

/* ======================
   FINAL BOOKS LIST
====================== */
let books = [...baseBooks, ...customBooks];

/* ======================
   STORAGE
====================== */
let ratings = JSON.parse(localStorage.getItem("ratings")) || {};
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

/* ======================
   DOM
====================== */
const container = document.querySelector(".books");
const input = document.querySelector("input");

let filteredBooks = books;
let page = 0;
let limit = 20;

/* ======================
   RENDER
====================== */
function render(){
container.innerHTML="";
page=0;
loadMore();
}

function loadMore(){

let slice = filteredBooks.slice(page*limit,(page+1)*limit);

slice.forEach(b=>{

container.innerHTML += `
<div class="card">

<img src="${b.image}">

<div class="card-content">

<h3>${b.title}</h3>
<p>${b.desc}</p>

<div class="stars">
${[1,2,3,4,5].map(i=>`
<span onclick="rate('${b.id}',${i})"
style="cursor:pointer;color:${ratings[b.id]>=i?'gold':'gray'}">★</span>
`).join('')}
</div>

<button onclick="fav('${b.id}')">❤️ مفضلة</button>

</div>
</div>
`;
});

page++;
}

render();

/* ======================
   SEARCH
====================== */
input.addEventListener("input",e=>{
filteredBooks = books.filter(b =>
b.title.toLowerCase().includes(e.target.value.toLowerCase())
);
render();
});

/* ======================
   FILTER
====================== */
function filter(c){
filteredBooks = c==="all"
? books
: books.filter(b=>b.category===c);

render();
}

/* ======================
   RATE
====================== */
function rate(id,val){
ratings[id]=val;
localStorage.setItem("ratings",JSON.stringify(ratings));
render();
}

/* ======================
   FAVORITES
====================== */
function fav(id){
let book = books.find(b=>b.id===id);

if(!favorites.find(f=>f.id===id)){
favorites.push(book);
localStorage.setItem("favorites",JSON.stringify(favorites));
alert("❤️ تمت الإضافة");
}
}

/* ======================
   TOP RATED
====================== */
function getTopRated(){
filteredBooks = [...books].sort((a,b)=>
(ratings[b.id]||0)-(ratings[a.id]||0)
);
render();
}

/* ======================
   RECOMMEND
====================== */
function getRecommended(){
filteredBooks = books.filter(b=>(ratings[b.id]||0)>=4);
render();
}

/* ======================
   MODE
====================== */
function toggleMode(){
document.body.classList.toggle("light");
}

/* ======================
   ADMIN SYNC (important)
====================== */
function syncBooks(){
customBooks = JSON.parse(localStorage.getItem("customBooks")) || [];
books = [...baseBooks, ...customBooks];
filteredBooks = books;
}

/* ======================
   INIT SYNC
====================== */
syncBooks();

/* ======================
   INFINITE SCROLL
====================== */
window.addEventListener("scroll",()=>{
if(window.innerHeight + window.scrollY >= document.body.offsetHeight - 200){
loadMore();
}
});
