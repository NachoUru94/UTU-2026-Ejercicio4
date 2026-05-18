//alert("hola mundo");
//debugger;
//const title = document.getElementById('title');
//console.log("elemento title", title);
//const links = document.querySelectorAll('a');
//console.log("elemento links", links);

const items = document.getElementsByClassName('item');
console.log("estos son mis items", items);

const items2 = document.querySelectorAll(".item");
console.log("estos son mis items", items2);

items2.forEach(items2 => {
    console.log("items2", items2);
});

for (let i = 0; i < items.length; i++) {
    const itemActivo = items[i];

    if (i == 0) {
        itemActivo.innerHTML = "<b>Se fue</b>";
    }
    if (i == 1) {
        itemActivo.texContent = "<b> Se quedo </b>";
    }

    if (i == 2) {
        itemActivo.style.color = "red";

    };


}



const list = document.querySelector('ul');
console.log("lista", list);
list.classList.add("shiny");

const newItem = document.createElement("li");
newItem.innerHTML = "<b>item 4</b>";
newItem.style.color = "blue";
list.appendChild(newItem);

const lists = document.querySelectorAll("ul");
const newItem2 = newItem.cloneNode();
newItem2.innerHTML = "<b>item 5</b>";
newItem2.style.color = "green";
lists[1].appendChild(newItem2);

//boton
document.getElementById("MyBtn").addEventListener("click", () => {
    alert("Pagina de prueba!")
});


const btnAgregar = document.getElementById("BtnAgregar");
btnAgregar.addEventListener("click", () => {
    const newItem = document.createElement("li");
    newItem.innerHTML = "<b>item con boton 1</b>";
    newItem.style.color = "green";
    list.appendChild(newItem);
});

const btnAgregar3 = document.getElementById("BtnAgregar3");
btnAgregar3.addEventListener("click", () => {
    const newItem = document.createElement("li");
    newItem.innerHTML = "<b>item con boton 3</b>";
    newItem.style.color = "green";
    lists[2].appendChild(newItem);
});

const btnBorrar = document.getElementById("BtnBorrar");
btnBorrar.addEventListener("click", () => {
    const lists = document.querySelectorAll("li");
    lists[lists.length - 1].remove();

});

/* intentar agregar un item con nombre especifico */

const btnAgregarItem = document.getElementById("BtnAgregarItem");
const AgregarItem = document.getElementById("Agregaritem");
btnAgregarItem.addEventListener("click", () => {
    const newItem = document.createElement("li");
    newItem.innerHTML = "<b>" + AgregarItem.value + " </b> ";
    list.appendChild(newItem);
});





for (var i = 0; i < 3; i++) {
    setTimeout(() => { console.log(i); }, 1000);
}
for (let i = 0; i < 3; i++) {
    setTimeout(() => { console.log(i); }, 1000);
}

/* forma para escribir una funcion para multiplicar */
const duplicar = (num) => num * 2;
console.log(duplicar(5));



/* formas apra escribir funciones lo cual retorna una letra */
const funcionA = () => 'A';
const funcionB = () => { return "B"; }

const funcionC = () => {
    const c = 'C';
    return c;
}

console.log(funcionA());
console.log(funcionB());
console.log(funcionC());




