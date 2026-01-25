export const products = [
    {
        id : 0, 
        title : "White Sandwich Loaf",
        prices : [[1, 6.00]],
        img : "Images/white sandwich.jpg",
        desc : "A sourdough bread made with just white flour.",
        options : ["Sliced"]
    },
    {
        id : 1,
        title : "Wheat Sandwich Loaf",
        prices : [[1, 6.00]],
        img : "Images/wheat sandwich.jpg",
        desc : "A sourdough bread made with primarily wheat flour.",
        options : ["Sliced"]
    },
    {
        id : 2,
        title : "Cinnamon Rolls",
        prices : [[1, 2.00], [6, 9.00], [12, 15.00]],
        img : "Images/cinnamon rolls.jpg",
        desc : "Delicious sourdough cinnamon rolls.",
        options : []
    }
]

export function updateCart() {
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

export function calcPrice(amount, price_list) {
    price_list.sort((a, b) => {
        return b[0] - a[0];
    });
    let total_price = 0

    for (const price of price_list) {
        if (amount >= price[0]) {
            let x = Math.floor(amount/price[0])
            total_price += price[1]*x
            amount -= x*price[0]
        }
    }

    return total_price
}