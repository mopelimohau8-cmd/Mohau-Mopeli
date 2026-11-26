
// Change mode 
function changeMode() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("exploreLesothoDarkMode",
        document.body.classList.contains("dark-mode") ? "yes" : "no");
}

// Show more information on the About page
function showMore() {
    var moreInfo = document.getElementById("moreInfo");
    if (moreInfo) {
        moreInfo.style.display = "block";
        moreInfo.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

// Page navigation
function nextPage() { window.location.href = "services.html"; }
function nexxtPage() { window.location.href = "gallery.html"; }
function nexxxtPage() { window.location.href = "contact.html"; }
function nexxxttPage() { window.location.href = "about.html"; }

// Services data
var services = [
    { name: "Hotels", price: 600, type: "hotel" },
    { name: "Lodges", price: 800, type: "lodge" },
    { name: "Guest Houses", price: 500, type: "guest" }
];

// Search services
function searchservice() {
    var field = document.getElementById("search");
    var output = document.getElementById("searchResults");
    if (!field || !output) return;
    var search = field.value.toLowerCase().trim();
    var result = services.filter(function(service) {
        return service.name.toLowerCase().includes(search);
    });
    output.textContent = result.length
        ? result.map(function(service) { return service.name + " - M" + service.price; }).join(" | ")
        : "No services found";
}

// Find accommodation
function accomodation() {
    var field = document.getElementById("accommodationFilter");
    var output = document.getElementById("searchAccomodation");
    if (!field || !output) return;
    var type = field.value;
    var result = services.filter(function(service) { return service.type === type; });
    output.textContent = result.length
        ? result.map(function(service) { return service.name + " - M" + service.price; }).join(" | ")
        : "No accommodation found";
}

//add cart (shopping cart!)
var cart = [];
function addCart(type) {
    var place = type === "cheap"
        ? services.find(function(service) { return service.price < 700; })
        : services.find(function(service) { return service.price >= 700; });
    if (!place) return;
    var existing = cart.find(function(item) { return item.name === place.name; });
    if (existing) existing.quantity += 1;
    else cart.push({ name: place.name, price: place.price, quantity: 1 });
    displayCart();
}
function removeCart(index) {
    cart.splice(index, 1);
    displayCart();
}
function changeQuantity(index, amount) {
    if (!cart[index]) return;
    cart[index].quantity += amount;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    displayCart();
}
function displayCart() {
    var output = document.getElementById("cartResults");
    if (!output) return;
    if (cart.length === 0) {
        output.textContent = "Your cart is empty.";
        return;
    }
    var total = 0;
    output.innerHTML = "";
    cart.forEach(function(item, index) {
        total += item.price * item.quantity;
        var row = document.createElement("div");
        row.className = "cart-row";
        var details = document.createElement("span");
        details.textContent = item.name + " - M" + item.price + " x " + item.quantity;
        var controls = document.createElement("span");
        var minus = document.createElement("button");
        minus.type = "button"; minus.textContent = "-";
        minus.setAttribute("aria-label", "Decrease " + item.name + " quantity");
        minus.onclick = function() { changeQuantity(index, -1); };
        var plus = document.createElement("button");
        plus.type = "button"; plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase " + item.name + " quantity");
        plus.onclick = function() { changeQuantity(index, 1); };
        var remove = document.createElement("button");
        remove.type = "button"; remove.textContent = "Remove";
        remove.onclick = function() { removeCart(index); };
        controls.append(minus, plus, remove);
        row.append(details, controls);
        output.appendChild(row);
    });
    var totalLine = document.createElement("strong");
    totalLine.textContent = "Total: M" + total;
    output.appendChild(totalLine);
}

// Booking cost calculator
function booking() {
    var price = Number(document.getElementById("price").value);
    var nights = Number(document.getElementById("nights").value);
    var output = document.getElementById("bookingAnswer");
    if (!output) return;
    output.textContent = (price <= 0 || nights <= 0)
        ? "Enter a valid price and number of nights"
        : "Total booking cost: M" + (price * nights);
}

// Filter services
function filterService() {
    var field = document.getElementById("filterServices");
    var output = document.getElementById("filterResults");
    if (!field || !output) return;
    var type = field.value;
    var result = services.filter(function(service) {
        return type === "all" || service.type === type;
    });
    output.textContent = result.length
        ? result.map(function(service) { return service.name + " - M" + service.price; }).join(" | ")
        : "No services found";
}

// Delivery calculator
function delivery() {
    var distance = Number(document.getElementById("distance").value);
    var output = document.getElementById("deliveryAnswer");
    if (!output) return;
    output.textContent = distance <= 0
        ? "Enter a valid distance"
        : "Delivery cost: M" + (distance * 10);
}
function registration() {
    var visitors = Number(document.getElementById("visitorCount").value);
    var output = document.getElementById("registrationAnswer");
    if (!output) return;
    output.textContent = visitors <= 0
        ? "Enter a valid number of visitors"
        : "Registration fee: M" + (visitors * 50);
}


function showPicture(imageName) {
    var picture = document.getElementById("bigPicture");
    var modalElement = document.getElementById("pictureModal");
    if (!picture || !modalElement || typeof bootstrap === "undefined") return;
    picture.src = imageName;
    picture.alt = imageName.replace(".jpg", "").replace(/[-_]/g, " ") + " in Lesotho";
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
}


document.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("exploreLesothoDarkMode") === "yes") {
        document.body.classList.add("dark-mode");
    }
    document.querySelectorAll(".validated-form").forEach(function(form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            var oldMessage = form.querySelector(".form-message");
            if (oldMessage) oldMessage.remove();
            var message = document.createElement("p");
            message.className = "form-message";
            message.setAttribute("role", "status");
            if (!form.checkValidity()) {
                form.reportValidity();
                message.textContent = "Please complete all required fields correctly.";
                message.style.color = "red";
            } else {
                message.textContent = "Thank you! Your information has been checked. This is a demonstration form.";
                message.style.color = "green";
                form.reset();
            }
            form.appendChild(message);
        });
    });
});
