let form = document.getElementById("form")
let inp = document.getElementById("inp")
let inp2 = document.getElementById("inp2")
let text = document.getElementById("text")
let btn1 = document.getElementById("btn1")
let btn2 = document.getElementById("btn2")


form.addEventListener('submit', (e) =>{
    e.preventDefault()
    text.innerText = inp.value;
    inp.value = null
})

btn1.addEventListener("click", () => {
    let a = +text.textContent;
    a++;
    text.innerText = a;
})

btn2.addEventListener("click", () => {
    let b = +text.textContent;
    b--;
    text.innerText = b;
})

inp2.addEventListener("input", (e) => {
    text.style.color = e.target.value
} )