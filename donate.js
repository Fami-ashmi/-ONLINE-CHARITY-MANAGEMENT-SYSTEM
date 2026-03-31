function redirectPage() {

var charity = document.getElementById("charityType").value;

if(charity === "food") {

alert("Thank you for choosing Food Donation");
window.location.href = "food.html";

}

else if(charity === "medical") {

alert("Thank you for choosing Medical Help");
window.location.href = "medical.html";

}

else if(charity === "education") {

alert("Thank you for choosing Education Support");
window.location.href = "education.html";

}

else if(charity === "clothes") {

alert("Thank you for choosing Clothes Donation");
window.location.href = "clothes.html";

}

else {

alert("Please select a charity type before donating");

}

}