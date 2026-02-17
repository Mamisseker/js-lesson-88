//-------TASK1--------//

let p =document.createElement("p")
let body = document.querySelector("body")
body.appendChild(p)
p.id =('bublik')
p.textContent = "Остров"
console.log(document.querySelector("#bublik"))

//-------TASK2--------//

let btn = document.querySelector("button")
btn.style.width = "50px";
btn.style.height = "50px";
btn.style.background = "black";

btn.addEventListener("click" , (event =>{
    if (p.textContent == "Остров" )
        p.textContent = "Не Остров"
    else
        p.textContent = "Остров"
}))

//-------TASK4--------//

let img = document.createElement("img")
body.appendChild(img)
img.src = "https://media.zenfs.com/en/business_insider_articles_888/81d8bdb23d98c0428c83a7988b78a409"
img.style.width = "200px"
    img.style.height = "150px"

img.addEventListener("mouseover" , (events => {
    img.style.width = "300px"
    img.style.height = "250px"
}))

img.addEventListener("mouseout" , (events => {
    img.style.width = "200px"
    img.style.height = "150px"
}))

//-------TASK4--------//

let ol = document.createElement("ol")
body.appendChild(ol)
let add = document.querySelector(".add-element")
add.style.width = "50px";
add.style.height = "50px";
add.style.background = "green";
add.addEventListener("click",(adds =>{
    let li = document.createElement("li")
    ol.appendChild(li)
    li.textContent = "ребенок"
}))

//-------TASK5--------//

let srs = document.createElement("button")
body.appendChild(srs)
srs.style.width = "75px";
srs.style.height = "75px";
srs.style.background = "red";
srs.textContent = "Удалить последний элемент"
srs.addEventListener("click",(adds =>{
    let lastLi = ol.lastElementChild;
    if (lastLi) {
        lastLi.remove();
    }
}))

//-------TASK6--------//

let input1 = document.createElement("input")
body.appendChild(input1)
input1.addEventListener("input",text =>{
    p.textContent = input1.value
})

//-------TASK7--------//
let i = 0;
let div = document.createElement("Form")
body.appendChild(div)
div.style.display = "flex"
div.style.flexDirection = "column"
div.style.width = "200px"


let names = document.createElement("input")
let age = document.createElement("input")
let submits = document.createElement("button")
submits.style.width = "100%"
submits.style.height = "40px"
submits.style.background = "green"
submits.textContent = "Отправить жертву на остров"

div.appendChild(names)
div.appendChild(age)
div.appendChild(submits)
div.addEventListener("submit",event =>{
    event.preventDefault();
    let divs = document.createElement("div")
    let p = document.createElement("p")
    let s = document.createElement("p")
    p.textContent = names.value
    s.textContent = age.value
    divs.appendChild(p)
    divs.appendChild(s)

    body.appendChild(divs)

})



