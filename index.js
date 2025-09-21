
const section=document.querySelector("section");
const playerLivesCount=document.getElementById("playerLivesCount");
const pointsCount=document.querySelector("b");
const table=document.querySelector("table");
const button=document.getElementById("start");
const h1=document.getElementsByClassName("tryalapoint");
const difficultyBtn = document.getElementById("difficulty-btn");
const difficultyOptions = document.querySelectorAll(".difficulty-option");
// Переменные для сложности
let difficulty = "Легкая"; // По умолчанию
let difficultySettings = {
    "Легкая": { cards: 16, lives: 5 },
    "Средняя": { cards: 32, lives: 3 }, 
    "Сложная": { cards: 64, lives: 3 }  
};

// Обработчики для опций сложности
difficultyOptions.forEach(option => {
    option.addEventListener("click", (e) => {
        const selectedLevel = e.target.getAttribute("data-level");
        difficulty = selectedLevel;
        difficultyBtn.textContent = selectedLevel;
    });
});

//Карточки
const getData = () => {
    const fullData = [
        { imgSrc: "pictures/box.jpg", name: "box" },
        { imgSrc: "pictures/ball.webp", name: "ball" },
        { imgSrc: "pictures/bear.webp", name: "bear" },
        { imgSrc: "pictures/cube-rub.webp", name: "cube-rub" },
        { imgSrc: "pictures/fish.webp", name: "fish" },
        { imgSrc: "pictures/goose.webp", name: "goose" },
        { imgSrc: "pictures/heart.webp", name: "heart" },
        { imgSrc: "pictures/PC.webp", name: "PC" },
        { imgSrc: "pictures/shield.webp", name: "shield" },
        { imgSrc: "pictures/smartphone.webp", name: "smartphone" },
        { imgSrc: "pictures/sword.webp", name: "sword" },
        { imgSrc: "pictures/tennis.webp", name: "tennis" },
        { imgSrc: "pictures/tshirt.webp", name: "tshirt" },
        { imgSrc: "pictures/apple.webp", name: "apple" },
        { imgSrc: "pictures/book.webp", name: "book" },
        { imgSrc: "pictures/burger.webp", name: "burger" },
        { imgSrc: "pictures/car.webp", name: "car" },
        { imgSrc: "pictures/cat.webp", name: "cat" },
        { imgSrc: "pictures/chess.webp", name: "chess" },
        { imgSrc: "pictures/clock.webp", name: "clock" },
        { imgSrc: "pictures/ezg.webp", name: "ezg" },
        { imgSrc: "pictures/garmon.webp", name: "garmon" },
        { imgSrc: "pictures/guitar.webp", name: "guitar" },
        { imgSrc: "pictures/headphone.webp", name: "headphone" },
        { imgSrc: "pictures/lamp.webp", name: "lamp" },
        { imgSrc: "pictures/mouse.webp", name: "mouse" },
        { imgSrc: "pictures/piano.webp", name: "piano" },
        { imgSrc: "pictures/saksofon.webp", name: "saksofon" },
        { imgSrc: "pictures/shark.webp", name: "shark" },
        { imgSrc: "pictures/squirel.webp", name: "squirel" },
        { imgSrc: "pictures/tea.webp", name: "tea" },
        { imgSrc: "pictures/watermelon.webp", name: "watermelon" }
    ];
    const settings = difficultySettings[difficulty];
    const selectedData = fullData.slice(0, settings.cards/2); 
    console.log(selectedData)
        console.log(...selectedData)
    return [...selectedData, ...selectedData];
};

//рандом
const randomize=()=>{ 
    const cardData=getData();
    cardData.sort(()=>Math.random()-0.5);
    return cardData;
};

// Функция для расчёта размера сетки
const calculateGridSize = (cardCount) => {
    let columns, rows, cardSize;
    
    if (cardCount === 16) {
        columns = 4;
        rows = 4;
        cardSize = '8rem'; 
    } else if (cardCount === 32) {
        columns = 8;
        rows = 4;
        cardSize = '6rem'; 
    } else if (cardCount === 64) {
        columns = 8;
        rows = 8;
        cardSize = '5rem'; 
    }
    
    return { columns, rows, cardSize };
};

//генератор карт
const cardGenerator = () => {
    const settings = difficultySettings[difficulty];
    const cardCount = settings.cards;
    
    // Рассчитываем размер сетки
    const gridSize = calculateGridSize(cardCount);
    const { columns, rows, cardSize } = gridSize;
    
    // Устанавливаем стили для section динамически
    section.style.gridTemplateColumns = `repeat(${columns}, ${cardSize})`;
    section.style.gridTemplateRows = `repeat(${rows}, ${cardSize})`;
    
    const cardData = randomize();
    cardData.forEach((item) => {
        const card = document.createElement("div");
        const face = document.createElement("img");
        const back = document.createElement("div");
        card.classList = "card";
        face.classList = "face";
        back.classList = "back";
        
        face.src = item.imgSrc;
        card.setAttribute("name", item.name);
        section.appendChild(card);
        card.appendChild(face);
        card.appendChild(back);
        
        setTimeout(() => section.style.pointerEvents = "auto", 7500);
        card.addEventListener("click", (e) => {
            if (!e.target.classList.contains("toggleCard")) {
                card.classList.toggle("toggleCard");
                checkCards(e);
            }
        });
    });
};

//Проверка совпадений
const checkCards=(e)=>{
    const clickedCard=e.target;
    clickedCard.classList.add("flipped");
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

//Перезапуск
const restart=()=>{
    record();
    const dropdown = document.querySelector('.dropdown');
    if (dropdown) {
        dropdown.classList.remove('disabled'); 
    }
    const settings = difficultySettings[difficulty];
    playerLives = settings.lives;
    playerLivesCount.textContent = playerLives;
    let cardData=randomize();
    let faces=document.querySelectorAll(".face");
    let cards=document.querySelectorAll(".card");
    section.style.pointerEvents="none";
    cardData.forEach((item,index)=>{
        cards[index].classList.remove("toggleCard");
        setTimeout(()=>{
            cards[index].style.pointerEvents=null;
            faces[index].src=item.imgSrc;
            cards[index].setAttribute("name", item.name);
        }, 1000);
    });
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

const startgame = () => {
    const settings = difficultySettings[difficulty];
    playerLives = settings.lives;
    console.log(playerLives) 
    playerLivesCount.textContent = playerLives;
    points = 0;
    pointsCount.textContent = points;
    countwin = settings.cards;

    const dropdown = document.querySelector('.dropdown');
    if (dropdown) {
        dropdown.classList.add('disabled'); 
    }
    table.style.display = "none";
    button.style.display = "none";
    h1[0].style.display = "inline";
    h1[1].style.display = "inline";
    section.style.display = "grid";
    section.style.pointerEvents = "none";
    cardGenerator();
};

// localStorage.clear();
button.addEventListener("click", startgame);