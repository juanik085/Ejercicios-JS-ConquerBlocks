const boton = document.getElementById("changeColor");

boton.addEventListener("click", function() {

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const newColor = `rgb(${r}, ${g}, ${b})`;

    document.body.style.backgroundColor = newColor;

});