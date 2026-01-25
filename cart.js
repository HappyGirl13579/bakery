import { products, calcPrice, updateCart} from "./funcs.js"

function addToCart(productID, amount) {
    var cart_contents_string = localStorage.getItem("cart_contents")
    var cart_contents_list = {}
    if (cart_contents_string != null) {
        cart_contents_list = JSON.parse(cart_contents_string)
    }

    if (cart_contents_list[productID] != undefined) {
        cart_contents_list[productID][0] += amount
        if (cart_contents_list[productID][0] == 0) {
            delete cart_contents_list[productID]
        }
    } else {
        cart_contents_list[productID][0] = amount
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
        price.textContent = ("$" + calcPrice(cart_contents_list[item], products[item].prices));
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
    //update total price real quick...
    const price = document.getElementById("price-" + productID.toString());
    var remove_amount = Number(price.textContent.slice(1))
    const total_price = document.getElementById("total")
    var new_total_price = Number(total_price.textContent.slice(8)) - remove_amount
    total_price.textContent = ("Total: $" + new_total_price);

    const cart_item = document.getElementById("cart-item-" + productID.toString())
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

            const title = document.createElement("p");
            title.className = "title";
            title.textContent = "You have no items in your cart.";
            div.appendChild(title);

            const btn = document.createElement("a");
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
        div.id = "cart-item-" + (item.id).toString()

        const rmv_btn = document.createElement("a");
        rmv_btn.className = "remove_btn";
        rmv_btn.addEventListener('click', () => {
            removeCartItem(item.id);
        });
        const rmv_btn_img = document.createElement("img");
        rmv_btn_img.src = "Images/delete.png";
        rmv_btn.appendChild(rmv_btn_img)
        div.appendChild(rmv_btn)
        
        const img = document.createElement("img");
        img.className = "main-img"
        img.src = item.img;
        div.appendChild(img)

        const title = document.createElement('p');
        title.textContent = item.title;
        title.className = "title";
        div.appendChild(title);

        const options_div = document.createElement("div");
        options_div.className = "options-wrapper"

        for (const option of item.options) {
            const checkbox = document.createElement('input');
            checkbox.id = (item.id.toString()) + "-" + option + "-option"
            checkbox.type = "checkbox";
            checkbox.className = "option-checkbox";
            checkbox.value = option;

            const label = document.createElement('label');
            label.htmlFor = (item.id.toString()) + "-" + option + "-option";
            label.appendChild(document.createTextNode(option));

            options_div.appendChild(checkbox)
            options_div.appendChild(label)
            options_div.appendChild(document.createElement('br'));
        }

        div.appendChild(options_div)

        const amount_div = document.createElement("div");
        amount_div.className = "amount-wrapper"

        const sub_btn = document.createElement("a");
        sub_btn.className = "button";
        sub_btn.addEventListener('click', () => {
            addToCart(item.id, -1);
        });
        sub_btn.textContent = "-";
        amount_div.appendChild(sub_btn)

        const amount = document.createElement("p");
        amount.textContent = (value);
        amount.className = "amount";
        amount.id = "amount-" + item.id.toString()
        amount_div.appendChild(amount);

        const add_btn = document.createElement("a");
        add_btn.className = "button";
        add_btn.addEventListener('click', () => {
            addToCart(item.id, 1);
        });
        add_btn.textContent = "+";
        amount_div.appendChild(add_btn);

        div.appendChild(amount_div);
        
        const price = document.createElement('p');
        price.textContent = ("$" + calcPrice(value, item.prices));
        total_price += (calcPrice(value, item.prices))
        price.className = "price";
        price.id = "price-" + item.id.toString()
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


