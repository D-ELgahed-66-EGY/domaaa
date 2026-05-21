let customBooks = JSON.parse(localStorage.getItem("customBooks")) || [];

/* =========================
   ADD BOOK
========================= */
function addBook(){

let title = document.getElementById("title").value;
let desc = document.getElementById("desc").value;
let image = document.getElementById("image").value;
let file = document.getElementById("file").value;
let category = document.getElementById("category").value;

if(!title || !file){
alert("اكتب البيانات كاملة");
return;
}

let newBook = {
id: "custom_" + Date.now(),
title,
desc,
image: image || "https://images.unsplash.com/photo-1512820790803-83ca734da794",
file,
category
};

customBooks.push(newBook);

localStorage.setItem("customBooks", JSON.stringify(customBooks));

alert("تمت إضافة الكتاب 😼🔥");

clearInputs();
updateStats();
}

/* =========================
   DELETE BOOK
========================= */
function deleteBook(){

let id = document.getElementById("deleteId").value;

if(!id){
alert("اكتب ID الكتاب");
return;
}

customBooks = customBooks.filter(b => b.id !== id);

localStorage.setItem("customBooks", JSON.stringify(customBooks));

alert("تم الحذف 🗑");

updateStats();
}

/* =========================
   CLEAR INPUTS
========================= */
function clearInputs(){

document.getElementById("title").value = "";
document.getElementById("desc").value = "";
document.getElementById("image").value = "";
document.getElementById("file").value = "";

}

/* =========================
   STATS PANEL
========================= */
function updateStats(){

document.getElementById("stats").innerHTML = `
📚 الكتب المضافة من الأدمن: ${customBooks.length}
`;

}

/* =========================
   INIT
========================= */
updateStats();