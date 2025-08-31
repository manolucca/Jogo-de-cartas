
const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById('score_points'),
    },

    cardSprites: {
        avatar: document.getElementById("card-image"), 
        name: document.getElementById("card-name"),
        type: document.getElementById("card-type"),
    },

    fieldCards: {
        player: document.getElementById("player-field-card"),
        computer: document.getElementById("computer-field-card"),
    },

    actions: {
        button: document.getElementById("next-duel"),
    }
};

const playerSides = {
    player1: "player-cards",
    computer: "computer-cards"
};

const cardData = [
    {
        id: 0,
        name: "Blue Eyes White Dragon",
        type: "Paper",
        img: "./src/assets/icons/dragon.png",
        WinOf: [1],
        LoseOf: [2],
    },
    {
        id: 1,
        name: "Dark Magician",
        type: "Rock",
        img: "./src/assets/icons/magician.png",
        WinOf: [2],
        LoseOf: [0],
    },
    {
        id: 2,
        name: "Exodia",
        type: "Scissors",
        img: "./src/assets/icons/exodia.png",
        WinOf: [0],
        LoseOf: [1],
    },
];

async function getRandomCardId() {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData[randomIndex].id;
}


async function createCardImage(IdCard, fieldSide) {
    const cardImage = document.createElement("img");
    cardImage.setAttribute("height", "100px"); 
    cardImage.setAttribute("src", "./src/assets/icons/card-back.png");
    cardImage.setAttribute("data-id", IdCard);
    cardImage.classList.add("card");

    if (fieldSide === playerSides.player1) {
        cardImage.addEventListener("click", () => {
            setCardsField(cardImage.getAttribute("data-id"));
        });
    }

    cardImage.addEventListener("mouseover", () => {
        drawSelectCard(IdCard);
    });

    return cardImage;
}


async function drawSelectCard(id) {
    const card = cardData[id];
    state.cardSprites.avatar.src = card.img;
    state.cardSprites.name.innerText = card.name;
    state.cardSprites.type.innerText = "Atributo: " + card.type;
}


async function drawCards(cardNumbers, fieldSide) {
    for (let i = 0; i < cardNumbers; i++) {
        const randomIdCard = await getRandomCardId();
        const cardImage = await createCardImage(randomIdCard, fieldSide);
        document.getElementById(fieldSide).appendChild(cardImage);
    }
}

async function setCardsField(cardId) {
    const playerCard = cardData[cardId];
    state.fieldCards.player.src = playerCard.img;

    const computerCardId = await getRandomCardId();
    const computerCard = cardData[computerCardId];
    state.fieldCards.computer.src = computerCard.img;

    checkDuelResult(playerCard, computerCard);
}

function checkDuelResult(playerCard, computerCard) {
    if (playerCard.WinOf.includes(computerCard.id)) {
        state.score.playerScore++;
        alert("Você venceu! " + playerCard.name + " derrotou " + computerCard.name);
    } else if (playerCard.LoseOf.includes(computerCard.id)) {
        state.score.computerScore++;
        alert("Você perdeu! " + computerCard.name + " derrotou " + playerCard.name);
    } else {
        alert("Empate!");
    }

    updateScore();
    state.actions.button.style.display = "block";
}


function updateScore() {
    state.score.scoreBox.innerText =
        `Win: ${state.score.playerScore} | Lose: ${state.score.computerScore}`;
}

function resetDuel() {
    state.fieldCards.player.src = "";
    state.fieldCards.computer.src = "";

    document.getElementById(playerSides.player1).innerHTML = "";
    document.getElementById(playerSides.computer).innerHTML = "";

    drawCards(5, playerSides.player1);
    drawCards(5, playerSides.computer);

    state.actions.button.style.display = "none";
}


async function setCardsField(cardId) {
    const playerCard = cardData[cardId];

    state.fieldCards.player.src = playerCard.img;

    state.cardSprites.avatar.src = playerCard.img;
    state.cardSprites.name.innerText = playerCard.name;
    state.cardSprites.type.innerText = "Atributo: " + playerCard.type;

    const computerCardId = await getRandomCardId();
    const computerCard = cardData[computerCardId];
    state.fieldCards.computer.src = computerCard.img;

    checkDuelResult(playerCard, computerCard);
}




function init() {
    drawCards(5, playerSides.player1);
    drawCards(5, playerSides.computer);

    const bgm = document.getElementById("bgm");
    bgm.play();
}

init();


