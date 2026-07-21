let cards = [];
let current = 0;

// загрузка данных
fetch("./data/lesen/cards.json")
.then(response => response.json())
.then(data => {
cards = data;
render();
})
.catch(error => {
console.log("JSON error:", error);
});

// отрисовка карточки
function render() {

if (!cards.length) return;

document.getElementById("variant").textContent =
cards[current].section + " | " + cards[current].variant;

document.getElementById("question-de").textContent =
cards[current].number + " " + cards[current].question_de;

document.getElementById("question-ru").textContent =
cards[current].question_ru;

document.getElementById("answer-de").textContent =
cards[current].answer_letter + " " + cards[current].answer_de;

document.getElementById("answer-ru").textContent =
cards[current].answer_ru;

document.getElementById("answer").style.display = "none";
}

// показать ответ
document.getElementById("showAnswer").onclick = () => {
document.getElementById("answer").style.display = "block";
};

// следующая карточка
document.getElementById("next").onclick = () => {
if (current < cards.length - 1) {
current++;
render();
}
};

// предыдущая карточка
document.getElementById("prev").onclick = () => {
if (current > 0) {
current--;
render();
}
};

document.getElementById("home").onclick = () => {
current = 0;
render();
};

// перейти в конец
document.getElementById("end").onclick = () => {
    current = cards.length - 1;
    render();
};