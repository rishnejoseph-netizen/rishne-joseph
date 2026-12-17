
let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} x ${item.quantity}
                    - ₹${itemTotal}
                </span>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

function removeItem(index) {

    cart.splice(index, 1);
    updateCart();

}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Your Order:\n";

    cart.forEach(item => {
        message += item.name + " x " +
        item.quantity + " = ₹" +
        (item.price * item.quantity) + "\n";
    });

    message += "\nTotal Amount: ₹" +
    cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    alert(message + "\n\nThank you for ordering!");

}

// Custom Cake Order
document.getElementById("orderForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("phone").value;
    let flavour = document.getElementById("flavour").value;
    let size = document.getElementById("size").value;
    let design = document.getElementById("design").value;
    let date = document.getElementById("deliveryDate").value;
    let address = document.getElementById("address").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    if (new Date(date + "T00:00:00") <
        new Date(new Date().toDateString())) {
        alert("Please select a valid future delivery date.");
        return;
    }

    let orderDetails = `
        Customer Name: ${name}
        Phone: ${phone}
        Cake Flavour: ${flavour}
        Cake Size: ₹${size}
        Design: ${design}
        Delivery Date: ${date}
        Address: ${address}
    `;

    document.getElementById("orderMessage").innerHTML =
        "<h3>🎉 Thank You " + name +
        "! Your cake order details have been received.</h3>";

    alert("Cake Order Details:\n" + orderDetails);

    this.reset();

});
