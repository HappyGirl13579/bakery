import { products } from "./funcs.js"

window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    const img = document.getElementById("item-img");
    img.src = products[id].img;

    const title = document.getElementById("title");
    title.textContent = products[id].title;

    const desc = document.getElementById("description");
    desc.textContent = products[id].desc;
};