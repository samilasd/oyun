let button1 = document.querySelector(".add")
let button2 = document.querySelector(".change")
let div2 = document.querySelector(".div2")
let div3 = document.querySelector(".div3")
let input = document.querySelector(".input")
let p = document.querySelector(".p")

button1.addEventListener("click",() =>{
    let li = document.createElement("li")
    li.textContent = "Hello"
    div2.append(li)
})

button2.addEventListener("click",() =>{
     let p = document.createElement("p")
    p.textContent = "Hello"
    div3.append(p)
})

input.addEventListener("input",(e) =>{
     let text = e.target.value
     p.append(text)
})