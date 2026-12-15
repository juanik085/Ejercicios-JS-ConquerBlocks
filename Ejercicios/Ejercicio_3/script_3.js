console.log("JS conectado correctamente")

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

const items = [];

form.addEventListener("submit", (event) => {
    
    event.preventDefault();

    console.log("Formulario enviado")

    const taskText = input.value.trim();
    const buttonText = "Eliminar"

    if (!taskText) return;

    items.push(taskText);

    const li = document.createElement("li");
    const button = document.createElement("button");

    li.textContent = taskText;
    button.textContent = buttonText;

    li.appendChild(button);
    list.appendChild(li);

    button.addEventListener("click", () => {
        const index = Array.from(list.children).indexOf(li);

        items.splice(index, 1);
        list.removeChild(li);
    });

    input.value = ""
});


button.addEventListener("click", () => {
   list.removeChild(li); 
});