// Dom

// Element: các thẻ
// Cách truy suất
// - Cách lấy các cái thẻ trong js

let itemElement = document.getElementById("item_01");
console.log(itemElement);

let listElement = document.getElementById("list");
console.log(listElement);

let listItemElements = document.getElementsByClassName("item");
console.log(listItemElements);

Array.from(listItemElements).forEach((element) => {
    console.log(element.innerText);
});

let lisDivElement = document.getElementsByTagName("div");
console.log(lisDivElement);

let firstElement = document.querySelector("#item_01");
console.log(firstElement);

let secondElement = document.querySelectorAll(".item");
console.log(secondElement);


//
let listElements = document.getElementById("list");
console.log(listElements.innerText);
console.log(listElements.innerHTML);
console.log(listElements.innerContent);

let itemChangeElement = document.querySelectorAll("#item_01")[0];
itemChangeElement.innerText = "Xem phim"

console.log(itemChangeElement.classList);

itemChangeElement.classList.add("complete");

itemChangeElement.classList.remove("item");
console.log(itemChangeElement.classList.contains("complete"));

itemChangeElement.classList.toggle("firstElement")
console.log({document});


// Atribute
// Text




        