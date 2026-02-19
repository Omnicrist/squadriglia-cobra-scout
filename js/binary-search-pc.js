let min, max, attempts, currentGuess, active;

function init() {
    min           = 1;
    max           = 100;
    attempts      = 0;
    currentGuess  = null;
    active        = false;

    document.getElementById('attempt-num').textContent    = '-';
    document.getElementById('range-text').textContent     = '1 - 100';
    document.getElementById('pc-bubble').style.display   = 'none';
    document.getElementById('answer-buttons').style.display = 'none';
    document.getElementById('start-row').style.display   = 'flex';
    document.getElementById('reset-row').style.display   = 'none';
    setFeedback('', '');
    updateNumberLine(1, 100, null);
}

function startGame() {
    active = true;
    document.getElementById('start-row').style.display = 'none';
    makeGuess();
}

function makeGuess() {
    if (!active) return;

    currentGuess = Math.floor((min + max) / 2);
    attempts++;

    document.getElementById('attempt-num').textContent  = attempts;
    document.getElementById('range-text').textContent   = min + ' - ' + max;
    document.getElementById('pc-thinking').textContent  =
        'Cerco tra ' + min + ' e ' + max + '. Il punto di mezzo è...';
    document.getElementById('pc-guess').textContent     = currentGuess;
    document.getElementById('pc-bubble').style.display  = 'block';
    document.getElementById('answer-buttons').style.display = 'flex';

    updateNumberLine(min, max, currentGuess);
    setFeedback('', '');
}

function answer(response) {
    if (!active) return;

    if (response === 'correct') {
        setFeedback(
            'Trovato! Il tuo numero era ' + currentGuess +
            ', indovinato in ' + attempts +
            (attempts === 1 ? ' tentativo.' : ' tentativi.'),
            'success'
        );
        endGame();
    } else if (response === 'higher') {
        min = currentGuess + 1;
        if (min > max) { cheat(); return; }
        makeGuess();
    } else if (response === 'lower') {
        max = currentGuess - 1;
        if (min > max) { cheat(); return; }
        makeGuess();
    }
}

function cheat() {
    setFeedback('Le risposte non tornano. Hai cambiato numero?', 'error');
    endGame();
}

function endGame() {
    active = false;
    document.getElementById('answer-buttons').style.display = 'none';
    document.getElementById('reset-row').style.display      = 'flex';
}

function updateNumberLine(lo, hi, guess) {
    const leftPct  = ((lo - 1) / 99) * 100;
    const widthPct = Math.max(((hi - lo) / 99) * 100, 1);

    const rangeEl = document.getElementById('nl-range');
    rangeEl.style.left  = leftPct + '%';
    rangeEl.style.width = widthPct + '%';

    const guessEl = document.getElementById('nl-guess');
    if (guess !== null) {
        guessEl.style.left    = 'calc(' + ((guess - 1) / 99 * 100) + '% - 2px)';
        guessEl.style.display = 'block';
    } else {
        guessEl.style.display = 'none';
    }
}

function setFeedback(msg, type) {
    const fb    = document.getElementById('feedback');
    fb.textContent = msg;
    fb.className   = type ? 'feedback ' + type + ' show' : 'feedback';
}

function reset() { init(); }

init();
