let card = document.getElementById("#form");
card.style.boxShadow = `5px 5px 25px gray`;
let response = document.getElementsByClassName("response");
for (let i = 0; i < response.length; i++) {
  response[i].style.fontFamily = `sans-serif`;
}
let title = [...document.getElementsByTagName("h2")];
title.forEach((item) => {
  item.style.color = `white`;
});
let button = document.querySelector(".button");
button.style.fontFamily = `sans-serif`;
let container = [...document.querySelectorAll(".container")];
container.forEach((item) => {
  item.style.fontSize = `10px`;
});
