document.addEventListener('DOMContentLoaded', function () {
    const takeQuizBtn = document.getElementById('take-quiz');
    const quizSection = document.getElementById('quiz-section');
    const startBtn = document.getElementById('start-quiz');
    const questionArea = document.getElementById('quiz-question-area');
    const questionText = document.getElementById('question-text');
    const optionsDiv = document.getElementById('options');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const quizStart = document.getElementById('quiz-start');
    const resultDiv = document.getElementById('quiz-result');
    const scoreSpan = document.getElementById('score');
    const totalSpan = document.getElementById('total');
    const tryAgain = document.getElementById('try-again');
    const questionCount = document.getElementById('question-count');

    const questions = [
        { q: 'Which keyword is used to declare a variable that cannot be reassigned?', choices: ['var', 'let', 'const', 'fixed'], a: 2 },
        { q: 'What is the output type of 1 + "2" in JavaScript?', choices: ['number', 'string', 'object', 'NaN'], a: 1 },
        { q: 'Which method converts a JSON string into an object?', choices: ['JSON.parse', 'JSON.stringify', 'JSON.toObject', 'JSON.convert'], a: 0 },
        { q: 'Which array method creates a new array with results of calling a function on every element?', choices: ['forEach', 'map', 'filter', 'reduce'], a: 1 },
        { q: 'How do you write a comment in JavaScript?', choices: ['<!-- comment -->', '// comment', '# comment', '/* comment */ and //'], a: 3 },
        { q: 'Which operator is used for strict equality (value and type)?', choices: ['==', '!=', '===', '='], a: 2 },
        { q: 'Which built-in method returns the length of a string?', choices: ['size()', 'len()', 'length', 'count()'], a: 2 },
        { q: 'What does DOM stand for?', choices: ['Document Object Model', 'Data Object Model', 'Document Oriented Model', 'Display Object Manager'], a: 0 },
        { q: 'Which keyword schedules a function to run after a delay?', choices: ['setDelay', 'setTimeout', 'delay', 'wait'], a: 1 },
        { q: 'How do you create an arrow function?', choices: ['function => () {}', '() => {}', '-> {}', 'fn() => {}'], a: 1 },
        { q: 'Which loop is best when you know the number of iterations?', choices: ['for', 'while', 'do...while', 'forEach'], a: 0 },
        { q: 'What will typeof null return?', choices: ['null', 'object', 'undefined', 'number'], a: 1 }
    ];

    let current = 0;
    let score = 0;
    let selected = -1;

    takeQuizBtn && takeQuizBtn.addEventListener('click', function () {
        quizSection.classList.toggle('hidden');
        if (!quizSection.classList.contains('hidden')) quizSection.scrollIntoView({ behavior: 'smooth' });
    });

    startBtn && startBtn.addEventListener('click', startQuiz);
    nextBtn && nextBtn.addEventListener('click', handleNext);
    restartBtn && restartBtn.addEventListener('click', restartQuiz);
    tryAgain && tryAgain.addEventListener('click', restartQuiz);

    function startQuiz() {
        quizStart.classList.add('hidden');
        questionArea.classList.remove('hidden');
        resultDiv.classList.add('hidden');
        current = 0;
        score = 0;
        showQuestion(current);
    }

    function showQuestion(index) {
        const item = questions[index];
        questionCount.textContent = `Question ${index + 1} of ${questions.length}`;
        questionText.textContent = item.q;
        optionsDiv.innerHTML = '';
        selected = -1;
        nextBtn.disabled = true;

        item.choices.forEach((c, i) => {
            const b = document.createElement('button');
            b.className = 'option-btn';
            b.textContent = c;
            b.addEventListener('click', function () { selectOption(i, b); });
            optionsDiv.appendChild(b);
        });
    }

    function selectOption(i, btn) {
        Array.from(optionsDiv.children).forEach(ch => ch.classList.remove('selected'));
        btn.classList.add('selected');
        selected = i;
        nextBtn.disabled = false;
    }

    function handleNext() {
        const correctIndex = questions[current].a;
        Array.from(optionsDiv.children).forEach((ch, idx) => {
            ch.classList.remove('selected');
            if (idx === correctIndex) ch.classList.add('correct');
            if (idx === selected && idx !== correctIndex) ch.classList.add('wrong');
            ch.disabled = true;
        });

        if (selected === correctIndex) score++;

        current++;
        if (current >= questions.length) {
            nextBtn.disabled = true;
            restartBtn.classList.remove('hidden');
            setTimeout(showResult, 700);
            return;
        }

        nextBtn.disabled = true;
        setTimeout(function () {
            showQuestion(current);
        }, 700);
    }

    function showResult() {
        questionArea.classList.add('hidden');
        resultDiv.classList.remove('hidden');
        scoreSpan.textContent = score;
        totalSpan.textContent = questions.length;
        restartBtn.classList.remove('hidden');
    }

    function restartQuiz() {
        quizStart.classList.remove('hidden');
        questionArea.classList.add('hidden');
        resultDiv.classList.add('hidden');
        restartBtn.classList.add('hidden');
        nextBtn.disabled = true;
    }
});
