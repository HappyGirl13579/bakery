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
    } else {
        cart_contents_list[productID] = amount
    }

    localStorage.setItem("cart_contents", JSON.stringify(cart_contents_list));
    updateCart()
}

const container = document.getElementById('menu-items-wrapper');

// Show products on the screen
for (let i = 0; i < products.length; i++) {
    if (i % 2 == 0) {
        if (i > 0) {
            container.appendChild(row);
        }
        globalThis.row = document.createElement("div");
        row.className = "menu-row";
    }

    const item = products[i];

    const div = document.createElement("div");
    div.className = "menu-item";

    const title = document.createElement('h1');
    title.textContent = item[1];
    title.className = "title";
    div.appendChild(title);
    
    const price = document.createElement('p');
    price.textContent = (item[2] + " for $" + item[3]);
    price.className = "price";
    div.appendChild(price);

    const btn_wrapper = document.createElement("div");
    btn_wrapper.className = "btn-wrapper";

    const desc_btn = document.createElement('a');
    desc_btn.textContent = "View Description";
    desc_btn.className = "button";
    desc_btn.href = "menu-item.html?item=" + item[0];
    btn_wrapper.appendChild(desc_btn);

    const add_btn = document.createElement('a');
    add_btn.textContent = "Add to Cart";
    add_btn.className = "button";
    add_btn.addEventListener('click', () => {
        addToCart(item[0], item[2]);
    });
    btn_wrapper.appendChild(add_btn);

    div.appendChild(btn_wrapper)

    row.appendChild(div);
}

container.appendChild(row);