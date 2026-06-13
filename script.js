let selectedMovie = "";
let ticketPrice = 0;

function bookMovie(movie, price){

selectedMovie = movie;
ticketPrice = price;

document.getElementById("selectedMovie").innerText =
"Selected Movie: " + movie;

document.getElementById("ticketPrice").innerText =
"Ticket Price: ₹" + price;

updateTotal();
}

function updateTotal(){

let seats =
parseInt(document.getElementById("seats").value);

let total = seats * ticketPrice;

document.getElementById("totalPrice").innerText =
"Total Amount: ₹" + total;
}

document.getElementById("seats")
.addEventListener("change", updateTotal);

function confirmBooking(){

let seats =
document.getElementById("seats").value;

if(selectedMovie === ""){
alert("Please select a movie first!");
return;
}

let total = seats * ticketPrice;

alert(
"🎟️ Booking Confirmed\n\n" +
"Movie: " + selectedMovie +
"\nSeats: " + seats +
"\nTicket Price: ₹" + ticketPrice +
"\nTotal Amount: ₹" + total
);
}
