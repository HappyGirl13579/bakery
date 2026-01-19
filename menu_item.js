const items = [
    [0, "White Sandwich Loaf", "A sourdough bread made with just white flour."],
    [1, "Wheat Sandwich Loaf", "A sourdough bread made with primarily wheat flour."],
    [2, "Cinnamon Rolls (6)", "Delicious sourdough cinnamon rolls."],
    [3, "Cinnamon Rolls (12)", "Even more delicious sourdough cinnamon rolls."]
]

window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const item = urlParams.get('item');

    const img = document.getElementById("item-img");
    img.src = items[item][3];

    const title = document.getElementById("title");
    title.textContent = items[item][1];

    const desc = document.getElementById("description");
    desc.textContent = items[item][2];
};