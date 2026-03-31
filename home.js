// Redirect to Donate Page

function donate(){
    window.location.href="donate.html";
}


// Welcome Message

window.onload=function(){
    alert("Welcome to Charity Management System");
}


// Simple Button Animation

function highlightButton(button){
    button.style.transform="scale(1.1)";
    
}

function normalButton(button){
    button.style.transform="scale(1)";
    
}
function donate(){
    window.location.href ="donate.html";
}
document.getElementById("donateForm").addEventListener("submit", function(event){

event.preventDefault();

var charity = document.getElementById("charityType").value;

alert("Thank you for donating to " + charity + " charity!");

});
