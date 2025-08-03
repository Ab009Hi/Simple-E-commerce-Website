let main=document.getElementById("main")
let black=document.getElementById("bblack")
let white=document.getElementById("bwhite")
let olive=document.getElementById("bolive")
let violet=document.getElementById("bviolet")
black.onclick=()=>{
    main.src="./black.jpeg"
}
white.onclick=()=>{
    main.src="./white.jpeg"
}
violet.onclick=()=>{
    main.src="./violet.jpeg"
}
olive.onclick=()=>{
    main.src="./olive.jpeg"
}
// Select all buttons with class 's'
const sizeButtons = document.getElementsByClassName("s");

for (let i = 0; i < sizeButtons.length; i++) {
  sizeButtons[i].addEventListener("click", function () {
    // Optional: Reset styles for all buttons before applying to the clicked one
    for (let j = 0; j < sizeButtons.length; j++) {
      sizeButtons[j].style.backgroundColor = ""; // reset to default
      sizeButtons[j].style.color = "";           // reset to default
    }

    // Set background and text color for clicked button
    this.style.backgroundColor = "black";
    this.style.color = "white";
  });
}
