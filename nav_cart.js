function updateCart() {
    var cart_contents_string = localStorage.getItem("cart_contents")
    var cart_contents_list = {}
    const cart_num = document.getElementById("cart-num")
    if (cart_contents_string != null) {
        cart_contents_list = JSON.parse(cart_contents_string)
        cart_num.textContent = Object.keys(cart_contents_list).length;
    } else {
        cart_num.textContent = 0;
    }
}

updateCart()