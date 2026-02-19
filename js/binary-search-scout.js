let target, attemptsLeft, min, max;

function init() {
    target       = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = 7;
    min          = 1;
    max          = 100;

    document.getElementById('attempts-left').textContent = attemptsLeft;
    document.getElementById('range-text').textContent    = min + ' - ' + max;
    document.getElementById('guess').value               = '';
    document.getElementById('guess').disabled            = false;
    setFeedback('', '');
}

function checkGuess() {
    const input = document.getElementById('guess');
    const guess = parseInt(input.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        setFeedback('Inserisci un numero tra 1 e 100.', 'error');
        return;
    }

    attemptsLeft--;
    document.getElementById('attempts-left').textContent = attemptsLeft;
    input.value = '';

    if (guess === target) {
        const used = 7 - attemptsLeft;
        setFeedback(
            'Hai trovato la buca ' + target + ' in ' + used +
            (used === 1 ? ' tentativo!' : ' tentativi!'),
            'success'
        );
        document.getElementById('guess').disabled = true;
        return;
    }

    if (attemptsLeft === 0) {
        setFeedback('Tentativi esauriti. La buca era la numero ' + target + '.', 'error');
        document.getElementById('guess').disabled = true;
        return;
    }

    if (guess < target) {
        min = guess + 1;
        setFeedback('Troppo piccolo. La buca è tra ' + min + ' e ' + max + '.', 'hint');
    } else {
        max = guess - 1;
        setFeedback('Troppo grande. La buca è tra ' + min + ' e ' + max + '.', 'hint');
    }

    document.getElementById('range-text').textContent = min + ' - ' + max;
}

function setFeedback(msg, type) {
    const fb    = document.getElementById('feedback');
    fb.textContent = msg;
    fb.className   = type ? 'feedback ' + type + ' show' : 'feedback';
}

function reset() { init(); }

document.getElementById('guess').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') checkGuess();
});

init();
