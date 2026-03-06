const API = "http://127.0.0.1:8000/api/v1";


// ---------------- LOGIN ----------------

function login(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch(API + "/login", {
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email:email,
password:password
})
})
.then(res=>res.json())
.then(data=>{

// SAVE TOKEN
localStorage.setItem("token", data.access_token);

window.location="dashboard.html";

});

}



// ---------------- REGISTER ----------------

function register(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch(API + "/register", {
method: "POST",
headers: {"Content-Type":"application/json"},
body: JSON.stringify({
email: email,
password: password
})
})
.then(res => res.json())
.then(data => {

alert("Registration successful!");

window.location = "index.html";

});

}



// ---------------- LOAD NOTES ----------------

function loadNotes(){

fetch(API + "/notes",{
method:"GET",
headers:{
Authorization:"Bearer " + localStorage.getItem("token")
}
})
.then(res=>res.json())
.then(data=>{

const list = document.getElementById("notes");

list.innerHTML="";

data.forEach(note=>{

const li=document.createElement("li");

li.innerHTML=`
<b>${note.title}</b>: ${note.content}
<br>
<button onclick="deleteNote(${note.id})">Delete</button>
<button onclick="editNote(${note.id}, '${note.title}', '${note.content}')">Edit</button>
`;

list.appendChild(li);

});

});

}
// ---------------- CREATE NOTE ----------------

function createNote(){

const title = document.getElementById("title").value;
const content = document.getElementById("content").value;

fetch(API + "/notes",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + localStorage.getItem("token")
},
body:JSON.stringify({
title:title,
content:content
})
})
.then(()=>{

document.getElementById("title").value="";
document.getElementById("content").value="";

loadNotes();

});

}



// ---------------- DELETE NOTE ----------------

function deleteNote(id){

fetch(API + "/notes/" + id,{
method:"DELETE",
headers:{
"Authorization":"Bearer " + localStorage.getItem("token")
}
})
.then(()=>loadNotes())

}



// ---------------- EDIT NOTE ----------------

function editNote(id,title,content){

document.getElementById("title").value = title;
document.getElementById("content").value = content;

const btn = document.querySelector(".create");

btn.innerText = "Update Note";

btn.onclick = function(){
updateNote(id);
};

}



// ---------------- UPDATE NOTE ----------------

function updateNote(id){

const title = document.getElementById("title").value;
const content = document.getElementById("content").value;

fetch(API + "/notes/" + id,{
method:"PUT",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + localStorage.getItem("token")
},
body:JSON.stringify({
title:title,
content:content
})
})
.then(()=>{

document.getElementById("title").value="";
document.getElementById("content").value="";

const btn = document.querySelector(".create");

btn.innerText="Create Note";
btn.onclick=createNote;

loadNotes();

});

}



// ---------------- LOGOUT ----------------

function logout(){

localStorage.removeItem("token");

window.location="index.html";

}