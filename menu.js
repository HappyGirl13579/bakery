import { products, updateCart } from "./funcs.js"

function addToCart(productID, amount) {
    var cart_contents_string = localStorage.getItem("cart_contents")
    var cart_contents_list = {}
    if (cart_contents_string != null) {
        cart_contents_list = JSON.parse(cart_contents_string)
    }

    if (cart_contents_list[productID] != undefined) {
        cart_contents_list[productID][0] += amount
    } else {
        const options_list = new Array(products[productID].options.length).fill(False);
        cart_contents_list[productID] = [amount, options_list]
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
    title.textContent = item.title;
    title.className = "title";
    div.appendChild(title);
    
    const price = document.createElement('div');
    for (const pricel of item.prices) {
        let pricep = document.createElement('p');
        pricep.textContent = pricel[0] + " for $" + pricel[1]
        price.appendChild(pricep)
    }
    div.appendChild(price);

    const btn_wrapper = document.createElement("div");
    btn_wrapper.className = "btn-wrapper";

    const desc_btn = document.createElement('a');
    desc_btn.textContent = "View Description";
    desc_btn.className = "button";
    desc_btn.href = "menu-item.html?id=" + item.id;
    btn_wrapper.appendChild(desc_btn);

    const add_btn = document.createElement('a');
    add_btn.textContent = "Add to Cart";
    add_btn.className = "button";
    add_btn.addEventListener('click', () => {
        addToCart(item.id, 1);
    });
    btn_wrapper.appendChild(add_btn);

    div.appendChild(btn_wrapper)

    row.appendChild(div);
}

container.appendChild(row);