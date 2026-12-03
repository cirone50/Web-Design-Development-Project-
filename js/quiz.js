
let score = 0;
let answered = [];

document.getElementById("quiz").innerHTML = `
    <div class="quiz-question">
        <h3>Question 1</h3>
        <p>Which of these items can be recycled?</p>
        <button onclick="checkAnswer(1, false, this)">Banana peel</button>
        <button onclick="checkAnswer(1, true, this)">Plastic bottle</button>
        <button onclick="checkAnswer(1, false, this)">Food scraps</button>
    </div>

    <div class="quiz-question">
        <h3>Question 2</h3>
        <p>What should you do before recycling a plastic bottle?</p>
        <button onclick="checkAnswer(2, true, this)">Empty and rinse it</button>
        <button onclick="checkAnswer(2, false, this)">Fill it with water</button>
        <button onclick="checkAnswer(2, false, this)">Put food inside it</button>
    </div>

    <div class="quiz-question">
        <h3>Question 3</h3>
        <p>Which item can be reused at home?</p>
        <button onclick="checkAnswer(3, false, this)">Used tissues</button>
        <button onclick="checkAnswer(3, true, this)">Glass jars</button>
        <button onclick="checkAnswer(3, false, this)">Food wrappers</button>
    </div>

    <div class="quiz-question">
        <h3>Question 4</h3>
        <p>Why is recycling important?</p>
        <button onclick="checkAnswer(4, true, this)">It helps reduce waste</button>
        <button onclick="checkAnswer(4, false, this)">It creates more rubbish</button>
        <button onclick="checkAnswer(4, false, this)">It increases pollution</button>
    </div>

    <div class="quiz-question">
        <h3>Question 5</h3>
        <p>What is a good way to reduce plastic waste?</p>
        <button onclick="checkAnswer(5, false, this)">Use more plastic bags</button>
        <button onclick="checkAnswer(5, false, this)">Throw bottles away</button>
        <button onclick="checkAnswer(5, true, this)">Use a reusable shopping bag</button>
    </div>

    <p id="result">Your score: 0/5</p>
`;

function checkAnswer(question, correct, button) {

    if (answered.includes(question)) {
        return;
    }

    answered.push(question);

    if (correct) {
        score++;
        button.style.backgroundColor = "green";
    } else {
        button.style.backgroundColor = "red";
    }

    let buttons = button.parentElement.querySelectorAll("button");

    buttons.forEach(function(btn) {
        btn.disabled = true;
    });

    document.getElementById("result").innerHTML =
        "Your score: " + score + "/5";

    if (answered.length === 5) {
        document.getElementById("result").innerHTML +=
            "<br>Quiz completed! Well done!";
    }
}
