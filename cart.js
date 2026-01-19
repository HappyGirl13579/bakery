const products = [
    [0, "White Sandwich Loaf", 1, 6.00, "Images/white sandwich.jpg"],
    [1, "Wheat Sandwich Loaf", 1, 6.00, "Images/wheat sandwich.jpg"],
    [2, "Cinnamon Rolls (6)", 6, 10.00, "Images/cinnamon rolls.jpg"],
    [3, "Cinnamon Rolls (12)", 12, 18.00, "Images/cinnamon rolls.jpg"]
]

function addToCart(productID, amount) {
    var cart_contents_string = localStorage.getItem("cart_contents")
    var cart_contents_list = {}
    if (cart_contents_string != null) {
        cart_contents_list = JSON.parse(cart_contents_string)
    }

    if (cart_contents_list[productID] != undefined) {
        cart_contents_list[productID] += amount
        if (cart_contents_list[productID] == 0) {
            delete cart_contents_list[productID]
        }
    } else {
        cart_contents_list[productID] = amount
    }

    localStorage.setItem("cart_contents", JSON.stringify(cart_contents_list));
    updateCart()
    updateCartItemAmount(productID)
}

function updateCartItemAmount(item) {
    var cart_contents_string = localStorage.getItem("cart_contents");
    var cart_contents_list = JSON.parse(cart_contents_string);
    if (cart_contents_list[item] != undefined) {
        const amount = document.getElementById("amount-" + item.toString());
        amount.textContent = cart_contents_list[item];

        const price = document.getElementById("price-" + item.toString());
        var init_price = Number(price.textContent.slice(1))
        price.textContent = ("$" + (products[item][3] * (cart_contents_list[item] / products[item][2])));
        var new_price = Number(price.textContent.slice(1))
        var diff = new_price - init_price

        const total_price = document.getElementById("total")
        var new_total_price = Number(total_price.textContent.slice(8)) + diff
        total_price.textContent = ("Total: $" + new_total_price);
    } else {
        const price = document.getElementById("price-" + item.toString());
        var amnt_to_remove = Number(price.textContent.slice(1))
        const total_price = document.getElementById("total")
        var new_total_price = Number(total_price.textContent.slice(8)) - amnt_to_remove
        total_price.textContent = ("Total: $" + new_total_price);
        removeCartItem(item)
    }
}

function removeCartItem(productID) {
    cart_item = document.getElementById("cart-item-" + productID.toString())
    cart_item.remove()

    var cart_contents_string = localStorage.getItem("cart_contents")
    var cart_contents_list = {}
    if (cart_contents_string != null) {
        cart_contents_list = JSON.parse(cart_contents_string)
        delete cart_contents_list[productID]
        if (Object.keys(cart_contents_list).length == 0){
            const bottom_container = document.getElementById("bottom-wrapper")
            bottom_container.remove()

            const div = document.createElement("div");
            div.className = "no_cart_items";

            title = document.createElement("p");
            title.className = "title";
            title.textContent = "You have no items in your cart.";
            div.appendChild(title);

            btn = document.createElement("a");
            btn.className = "button continue_shopping_btn";
            btn.textContent = "Continue Shopping";
            btn.href = "menu.html"
            div.appendChild(btn)

            container.appendChild(div);
        }
        localStorage.setItem("cart_contents", JSON.stringify(cart_contents_list));
    }
    updateCart()
}

const container = document.getElementById('cart-items-wrapper');

var cart_contents_string = localStorage.getItem("cart_contents")
var cart_contents_list = {}

if (cart_contents_string != "{}") {
    cart_contents_list = JSON.parse(cart_contents_string)
    var total_price = 0

    for (const [key, value] of Object.entries(cart_contents_list)) {
        const item = products[key];

        const div = document.createElement("div");
        div.className = "cart-item";
        div.id = "cart-item-" + item[0].toString()

        const rmv_btn = document.createElement("a");
        rmv_btn.className = "remove_btn";
        rmv_btn.addEventListener('click', () => {
            removeCartItem(item[0]);
        });
        const rmv_btn_img = document.createElement("img");
        rmv_btn_img.src = "Images/delete.png";
        rmv_btn.appendChild(rmv_btn_img)
        div.appendChild(rmv_btn)
        
        const img = document.createElement("img");
        img.className = "main-img"
        img.src = item[4];
        div.appendChild(img)

        const title = document.createElement('p');
        title.textContent = item[1];
        title.className = "title";
        div.appendChild(title);

        amount_div = document.createElement("div");
        amount_div.className = "amount-wrapper"

        const sub_btn = document.createElement("a");
        sub_btn.className = "button";
        sub_btn.addEventListener('click', () => {
            addToCart(item[0], -item[2]);
        });
        sub_btn.textContent = "-";
        amount_div.appendChild(sub_btn)

        const amount = document.createElement("p");
        amount.textContent = (value);
        amount.className = "amount";
        amount.id = "amount-" + item[0].toString()
        amount_div.appendChild(amount);

        const add_btn = document.createElement("a");
        add_btn.className = "button";
        add_btn.addEventListener('click', () => {
            addToCart(item[0], item[2]);
        });
        add_btn.textContent = "+";
        amount_div.appendChild(add_btn);

        div.appendChild(amount_div);
        
        const price = document.createElement('p');
        price.textContent = ("$" + (item[3] * (value / item[2])));
        total_price += (item[3] * (value / item[2]))
        price.className = "price";
        price.id = "price-" + item[0].toString()
        div.appendChild(price);
        
        container.appendChild(div);
    }

    const bottom_container = document.getElementById("bottom-wrapper");

    const total = document.createElement("h1");
    total.className = "total"
    total.id = "total"
    total.textContent = "Total: $" + total_price;
    bottom_container.appendChild(total);

    const checkout_btn = document.createElement("a");
    checkout_btn.className = "button checkout_btn"
    checkout_btn.textContent = "Proceed to Checkout"
    bottom_container.appendChild(checkout_btn)

} else {
    const div = document.createElement("div");
    div.className = "no_cart_items";

    title = document.createElement("p");
    title.className = "title";
    title.textContent = "You have no items in your cart.";
    div.appendChild(title);

    btn = document.createElement("a");
    btn.className = "button continue_shopping_btn";
    btn.textContent = "Continue Shopping";
    btn.href = "menu.html"
    div.appendChild(btn)

    container.appendChild(div);
}



// TODO:
// make checkout page
//    name, phone, address, comments, delivery/not
//    pick-up dates
// add sliced option to bread
// Finish home screen
//    add menu link/showcase, pick-up dates?
// make cinnamon rolls work right - 6 for $9, 12 for $15, 1 for $2