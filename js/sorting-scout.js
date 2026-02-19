const N = 8;
let array        = [];
let sortedCount  = 0;
let mistakes     = 0;

function init() {
    const used = new Set();
    array = [];
    while (array.length < N) {
        const v = Math.floor(Math.random() * 71) + 20;
        if (!used.has(v)) { used.add(v); array.push(v); }
    }
    sortedCount = 0;
    mistakes    = 0;
    updateStats();
    render();
    setFeedback('Clicca la barra piu bassa tra quelle blu!', 'hint');
}

function getMinUnsortedIndex() {
    let minIdx = sortedCount;
    for (let i = sortedCount + 1; i < N; i++) {
        if (array[i] < array[minIdx]) minIdx = i;
    }
    return minIdx;
}

function handleClick(index) {
    if (index < sortedCount) return;

    const minIdx = getMinUnsortedIndex();

    if (index === minIdx) {
        [array[index], array[sortedCount]] = [array[sortedCount], array[index]];
        sortedCount++;
        updateStats();
        render();

        if (sortedCount === N) {
            setFeedback('Perfetto! Hai ordinato tutti gli scout con ' + mistakes + ' errori.', 'success');
        } else {
            setFeedback('Giusto! Ora trova il piu basso tra quelli blu rimasti.', 'success');
        }
    } else {
        mistakes++;
        updateStats();
        render([index]);
        setFeedback('Non e il piu basso! Guarda meglio tra le barre blu.', 'error');
        setTimeout(function () { render(); }, 700);
    }
}

function render(wrongClicks) {
    wrongClicks = wrongClicks || [];
    const container = document.getElementById('bars');
    container.innerHTML = '';

    array.forEach(function (value, index) {
        const bar = document.createElement('div');
        bar.className    = 'bar';
        bar.style.height = (value * 2.2) + 'px';

        if (index < sortedCount) {
            bar.classList.add('sorted');
        } else if (wrongClicks.includes(index)) {
            bar.classList.add('swapping');
            bar.style.cursor = 'pointer';
            bar.onclick = function () { handleClick(index); };
        } else {
            bar.style.cursor = 'pointer';
            bar.onclick = function () { handleClick(index); };
        }

        const label       = document.createElement('div');
        label.className   = 'bar-value';
        label.textContent = value;
        bar.appendChild(label);
        container.appendChild(bar);
    });
}

function updateStats() {
    document.getElementById('sorted-count').textContent = sortedCount + ' / ' + N;
    document.getElementById('mistakes').textContent     = mistakes;
}

function setFeedback(msg, type) {
    const fb    = document.getElementById('feedback');
    fb.textContent = msg;
    fb.className   = type ? 'feedback ' + type + ' show' : 'feedback';
}

function reset() { init(); }

init();
