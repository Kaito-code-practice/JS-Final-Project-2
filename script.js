function navigate(page) {
  alert("Navigating to: " + page);
}

const AlertButton = document.getElementById('AlertButton');

AlertButton.addEventListener('click', function(){
  alert('Not Available');
});

function changeQty(button, amount){
    const span = button.parentElement.querySelector("span");
    let qty = parseInt(span.innerText);
    qty += amount;
    if(qty < 1) qty = 1;
    span.innerText = qty;
}

function addToCart(button){
    const card = button.closest(".card");
    const name = card.querySelector("h4").innerText;
    const qty = card.querySelector("span").innerText;

    alert(qty + " x " + name + " added to cart!");
}


const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert('Please enter both email and password.');
  } else if (!email.includes("@")) {
    alert('Please enter a valid email address.');
  } else if (password.length < 6) {
    alert('Password must be at least 6 characters.');
  } else {
  alert('Login successful!');
  
  }
});


