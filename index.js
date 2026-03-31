// Welcome message when page loads
window.onload = function() {
    alert("Welcome to Charity Management System");
};


// Donate Button Function
function donateNow() {
    window.location.href = "donate.html";
}


// Simple navigation hover effect
function highlight(link) {
    link.style.color = "yellow";
}

function normal(link) {
    link.style.color = "white";
}


// Thank you message example
function showMessage() {
    alert("Thank you for visiting our charity website!");
}