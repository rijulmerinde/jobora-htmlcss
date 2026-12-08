const bar= document.getElementById("bar")
const menu = document.querySelector("#navbar ul");

if (bar){
    bar.addEventListener("click",()=>{
        menu.classList.toggle("active")
    })
}