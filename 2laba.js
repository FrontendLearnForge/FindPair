
const section=document.querySelector("section");
const playerLivesCount=document.querySelector("span");
const pointsCount=document.querySelector("b");
const table=document.querySelector("table");
const button=document.getElementById("start");
const h1=document.getElementsByClassName("tryalapoint");
let playerLives=3;//3
let points=0;
const countwin=64;
playerLivesCount.textContent=playerLives;
pointsCount.textContent=points;
//Карточки
const getData=() =>[
    {imgSrc:"ball.webp", name:"ball"},
    {imgSrc:"bear.webp", name:"bear"},
    {imgSrc:"cube-rub.webp", name:"cube-rub"},
    {imgSrc:"fish.webp", name:"fish"},
    {imgSrc:"goose.webp", name:"goose"},
    {imgSrc:"heart.webp", name:"heart"},
    {imgSrc:"PC.webp", name:"PC"},
    {imgSrc:"shield.webp", name:"shield"},
    {imgSrc:"smartphone.webp", name:"smartphone"},
    {imgSrc:"sword.webp", name:"sword"},
    {imgSrc:"tennis.webp", name:"tennis"},
    {imgSrc:"tshirt.webp", name:"tshirt"},
    {imgSrc:"apple.webp", name:"apple"},
    {imgSrc:"book.webp", name:"book"},
    {imgSrc:"burger.webp", name:"burger"},
    {imgSrc:"fish.webp", name:"fish"},
    {imgSrc:"car.webp", name:"car"},
    {imgSrc:"cat.webp", name:"cat"},
    {imgSrc:"chess.webp", name:"chess"},
    {imgSrc:"clock.webp", name:"clock"},
    {imgSrc:"ezg.webp", name:"ezg"},
    {imgSrc:"garmon.webp", name:"garmon"},
    {imgSrc:"guitar.webp", name:"guitar"},
    {imgSrc:"headphone.webp", name:"headphone"},
    {imgSrc:"lamp.webp", name:"lamp"},
    {imgSrc:"mouse.webp", name:"mouse"},
    {imgSrc:"piano.webp", name:"piano"},
    {imgSrc:"saksofon.webp", name:"saksofon"},
    {imgSrc:"shark.webp", name:"shark"},
    {imgSrc:"squirel.webp", name:"squirel"},
    {imgSrc:"tea.webp", name:"tea"},
    {imgSrc:"watermelon.webp", name:"watermelon"},
///////
    {imgSrc:"ball.webp", name:"ball"},
    {imgSrc:"bear.webp", name:"bear"},
    {imgSrc:"cube-rub.webp", name:"cube-rub"},
    {imgSrc:"fish.webp", name:"fish"},
    {imgSrc:"goose.webp", name:"goose"},
    {imgSrc:"heart.webp", name:"heart"},
    {imgSrc:"PC.webp", name:"PC"},
    {imgSrc:"shield.webp", name:"shield"},
    {imgSrc:"smartphone.webp", name:"smartphone"},
    {imgSrc:"sword.webp", name:"sword"},
    {imgSrc:"tennis.webp", name:"tennis"},
    {imgSrc:"tshirt.webp", name:"tshirt"},
    {imgSrc:"apple.webp", name:"apple"},
    {imgSrc:"book.webp", name:"book"},
    {imgSrc:"burger.webp", name:"burger"},
    {imgSrc:"fish.webp", name:"fish"},
    {imgSrc:"car.webp", name:"car"},
    {imgSrc:"cat.webp", name:"cat"},
    {imgSrc:"chess.webp", name:"chess"},
    {imgSrc:"clock.webp", name:"clock"},
    {imgSrc:"ezg.webp", name:"ezg"},
    {imgSrc:"garmon.webp", name:"garmon"},
    {imgSrc:"guitar.webp", name:"guitar"},
    {imgSrc:"headphone.webp", name:"headphone"},
    {imgSrc:"lamp.webp", name:"lamp"},
    {imgSrc:"mouse.webp", name:"mouse"},
    {imgSrc:"piano.webp", name:"piano"},
    {imgSrc:"saksofon.webp", name:"saksofon"},
    {imgSrc:"shark.webp", name:"shark"},
    {imgSrc:"squirel.webp", name:"squirel"},
    {imgSrc:"tea.webp", name:"tea"},
    {imgSrc:"watermelon.webp", name:"watermelon"},
];

//рандом
const randomize=()=>{ // переписать ранд, а то слишком просто
    const cardData=getData();
    cardData.sort(()=>Math.random()-0.5);
    return cardData;
};

//генератор карт
const cardGenerator=()=>{
    const cardData=randomize();
    cardData.forEach((item)=>{
        const card=document.createElement("div");
        const face=document.createElement("img");
        const back =document.createElement("div");
        card.classList="card";
        face.classList="face";
        back.classList="back";

        //Инфа грузится на карты
        face.src=item.imgSrc;
        card.setAttribute("name", item.name);
        // Карты выставляются в секцию
        section.appendChild(card);
        card.appendChild(face);
        card.appendChild(back);
        setTimeout(()=>section.style.pointerEvents="auto", 7500);
        card.addEventListener("click", (e)=>{
            if (!e.target.classList.contains("toggleCard"))
            {
            card.classList.toggle("toggleCard");
            checkCards(e);
            }
        });
    });
};

//Проверка совпадений
const checkCards=(e)=>{
    const clickedCard=e.target;
   // console.log(clickedCard);
    clickedCard.classList.add("flipped");
   // clickedCard.style.pointerEvents="none";
    const flippedCards=document.querySelectorAll(".flipped");
    const toggleCards=document.querySelectorAll(".toggleCard");
    //Логика игры
    console.log(section);
    if (flippedCards.length===2){
        section.style.pointerEvents="none";
        
        if(flippedCards[0].getAttribute("name")===flippedCards[1].getAttribute("name"))
            {
                //console.log("match");
                flippedCards.forEach((card)=>{
                    card.classList.remove("flipped");
                    card.style.pointerEvents="none";
                });
                points++;
                pointsCount.textContent=points;
            }
            else{
                //console.log("wrong");
                flippedCards.forEach((card)=>{
                    card.classList.remove("flipped");
                    setTimeout(()=>card.classList.remove("toggleCard"), 1000);
                });
                playerLives--;
                playerLivesCount.textContent=playerLives;
                if (playerLives===0){
                    setTimeout(()=>restart(), 1000);
                }
            }
            setTimeout(()=>section.style.pointerEvents="auto", 800);
    }
    //Победа
    if (toggleCards.length===countwin){
        points+=playerLives*2;
        pointsCount.textContent=points;
        setTimeout(()=> restart(), 1000);
    }
};

//Переписать функцию перезапуска!!!
//Перезапуск
const restart=()=>{
    record();
    let cardData=randomize();
    let faces=document.querySelectorAll(".face");
    let cards=document.querySelectorAll(".card");
    section.style.pointerEvents="none";
    cardData.forEach((item,index)=>{
        cards[index].classList.remove("toggleCard");
        //рандом
        setTimeout(()=>{
            cards[index].style.pointerEvents=null;
            faces[index].src=item.imgSrc;
            cards[index].setAttribute("name", item.name);
        }, 1000);
    });
    playerLives=3;
    playerLivesCount.textContent=playerLives;
    points=0;
    pointsCount.textContent=points;
};

//Запись результата
const record=()=>
{
    var playerName=window.prompt("Введите ваше имя:", "Игрок");
    if (playerName!== null)
    localStorage.setItem(playerName, points);
    h1[0].style.display="none";
h1[1].style.display="none";
    table.style.display="block";
    button.style.display="block";
    section.style.display="none";
    let newTbody = document.createElement('tbody'); 
    table.replaceChild(newTbody, table.getElementsByTagName('tbody')[0]);

    let arr = [];
 
    for (let i = 0;  i<localStorage.length; i++) 
        {
            let key = localStorage.key(i);
            arr.push({arrkey: key, value: localStorage.getItem(key)});
        }
      const newarr = arr.sort((a, b) => b.value-a.value);

      for(let i=0; i<newarr.length; i++) {
        var newRow = newTbody.insertRow();
    var newCell = newRow.insertCell();
    var newText = document.createTextNode(newarr[i].arrkey);
    newCell.appendChild(newText); 
    newCell = newRow.insertCell();
    newText = document.createTextNode(newarr[i].value);
    newCell.appendChild(newText);
      }
}

const startgame=()=>{
    table.style.display="none";
    button.style.display="none";
    h1[0].style.display="inline";
    h1[1].style.display="inline";
    section.style.display="grid";
    section.style.pointerEvents="none";
    cardGenerator();
}

localStorage.clear();
button.addEventListener("click", startgame);