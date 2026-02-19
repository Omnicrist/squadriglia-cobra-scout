const N = 8;
let array        = [];
let sorting      = false;
let comparisons  = 0;
let swaps        = 0;

function init() {
    const used = new Set();
    array = [];
    while (array.length < N) {
        const v = Math.floor(Math.random() * 71) + 20;
        if (!used.has(v)) { used.add(v); array.push(v); }
    }
    sorting     = false;
    comparisons = 0;
    swaps       = 0;
    updateStats(0);
    render();
    setMessage('');
    setFeedback('', '');
    document.getElementById('start-btn').disabled = false;
}

function updateStats(step) {
    document.getElementById('step-num').textContent    = step || '-';
    document.getElementById('comparisons').textContent = comparisons;
    document.getElementById('swaps').textContent       = swaps;
}

function render(comparing, minIdx, sortedCount) {
    comparing   = comparing   || [];
    minIdx      = (minIdx !== undefined) ? minIdx : -1;
    sortedCount = sortedCount || 0;

    const container = document.getElementById('bars');
    container.innerHTML = '';

    array.forEach(function (value, index) {
        const bar        = document.createElement('div');
        bar.className    = 'bar';
        bar.style.height = (value * 2.2) + 'px';

        if      (index < sortedCount)            bar.classList.add('sorted');
        else if (index === minIdx)               bar.classList.add('swapping');
        else if (comparing.includes(index))      bar.classList.add('comparing');

        const label       = document.createElement('div');
        label.className   = 'bar-value';
        label.textContent = value;
        bar.appendChild(label);
        container.appendChild(bar);
    });
}

async function startSort() {
    if (sorting) return;
    sorting = true;
    document.getElementById('start-btn').disabled = true;

    function getSpeed() {
        return parseInt(document.getElementById('speed').value);
    }

    for (let i = 0; i < N - 1; i++) {
        let minIdx = i;
        updateStats(i + 1);
        setMessage('Passo ' + (i + 1) + ': cerco il piu basso tra le barre ' + (i + 1) + ' - ' + N);
        render([], minIdx, i);
        await sleep(getSpeed());

        for (let j = i + 1; j < N; j++) {
            comparisons++;
            updateStats(i + 1);
            render([j], minIdx, i);
            setMessage('Confronto ' + array[j] + ' con il minimo attuale (' + array[minIdx] + ')...');
            await sleep(getSpeed());

            if (array[j] < array[minIdx]) {
                minIdx = j;
                render([j], minIdx, i);
                setMessage('Trovato uno piu basso: ' + array[minIdx] + '!');
                await sleep(getSpeed());
            }
        }

        if (minIdx !== i) {
            setMessage('Scambio ' + array[i] + ' con ' + array[minIdx]);
            render([], minIdx, i);
            await sleep(getSpeed());
            var tmp = array[i]; array[i] = array[minIdx]; array[minIdx] = tmp;
            swaps++;
            updateStats(i + 1);
        } else {
            setMessage(array[i] + ' e già al posto giusto!');
        }

        render([], -1, i + 1);
        await sleep(getSpeed());
    }

    render([], -1, N);
    setMessage('');
    setFeedback(
        'Ordinamento completato! ' + comparisons + ' confronti e ' + swaps +
        ' scambi.',
        'success'
    );
    sorting = false;
}

function setMessage(msg) {
    document.getElementById('pc-message').textContent = msg;
}

function setFeedback(msg, type) {
    const fb    = document.getElementById('feedback');
    fb.textContent = msg;
    fb.className   = type ? 'feedback ' + type + ' show' : 'feedback';
}

function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
}

function reset() { init(); }

init();
