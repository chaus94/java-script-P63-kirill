/* Життєвий цикл програми — послідовність етапів, які вона
проходить протягом роботи: від початку (запуску)
до завершення. */

/* Формування сторінки у браузері проходить кілька етапів:
завантаження, виконання HTML, побудова представлення
розрахункових координат всіх елементів й особливість ще
у тому, що скрипти виконуються у тому порядку, в якому
вони зазначені в HTML. Зокрема, якщо скрипт знаходиться
до того, як інший елемент, цей скрипт "не бачить" його елемента.
Тому скрипти розміщують у самому кінці, перед закриттям </body>. */
/* б) Звернення до елементів починається тоді, коли
подається подія життєвого циклу про готовність всього документа */

document.addEventListener('DOMContentLoaded', function () {
    /* В обробнику даної події доступні всі елементи сторінки,
    незалежно від порядку їх оголошення. */
    setupStatistics();
    movegates();
});
let gatesLeft = 450;
let gatesVelocity = 2;

const strikeSpeeds = {
    1: 2,
    2: 4,
    3: 7
};

let selectedStrength = 2;
const statistics = {
    1: { hits: 0, misses: 0 },
    2: { hits: 0, misses: 0 },
    3: { hits: 0, misses: 0 }
};

function setupStatistics() {
    document.querySelectorAll('.strength-button').forEach(function(button) {
        button.addEventListener('click', function() {
            selectStrength(Number(button.dataset.strength));
        });
    });

    document.getElementById('reset-statistics').addEventListener('click', resetStatistics);
    renderStatistics();
}

function selectStrength(strength) {
    if (!Object.prototype.hasOwnProperty.call(strikeSpeeds, strength) || ballMoving) {
        return;
    }

    selectedStrength = strength;
    document.querySelectorAll('.strength-button').forEach(function(button) {
        button.classList.toggle('active', Number(button.dataset.strength) === strength);
    });
}

function recordAttempt(hit) {
    if (hit) {
        statistics[selectedStrength].hits++;
    } else {
        statistics[selectedStrength].misses++;
    }
    renderStatistics();
}

function resetStatistics() {
    Object.values(statistics).forEach(function(stat) {
        stat.hits = 0;
        stat.misses = 0;
    });
    renderStatistics();
}

function renderStatistics() {
    let totalHits = 0;
    let totalMisses = 0;

    Object.entries(statistics).forEach(function(entry) {
        const strength = entry[0];
        const stat = entry[1];
        const attempts = stat.hits + stat.misses;
        const row = document.querySelector('[data-strength-row="' + strength + '"]');

        if (row) {
            row.querySelector('.hits').textContent = stat.hits;
            row.querySelector('.misses').textContent = stat.misses;
            row.querySelector('.attempts').textContent = attempts;
        }

        totalHits += stat.hits;
        totalMisses += stat.misses;
    });

    document.getElementById('total-hits').textContent = totalHits;
    document.getElementById('total-misses').textContent = totalMisses;
    document.getElementById('total-attempts').textContent = totalHits + totalMisses;
}


function movegates() {
    gatesLeft += gatesVelocity;
    if (gatesLeft >= 890 || gatesLeft <= 10) {
        gatesVelocity = -gatesVelocity;
    }

    // Прямий доступ до елементів по id вважається ненадійним.
    // Рекомендується здійснювати пошук і перевірку.
    const gate = document.getElementById('gates');
    if (!gate) {
        alert("id-'gates' not found");
        return;
    }

    gate.style['margin-left'] = gatesLeft + 'px';
    gate.style['margin-top'] = Math.sqrt(Math.abs(gatesLeft - 400)) * 5 + 10 + 'px';
    updateGatesMetrics(gate);
    setTimeout(movegates, 20);
}

function updateGatesMetrics(gate) {
    const metricsBlock = document.getElementById('gates-metrics');
    if (!metricsBlock) {
        return;
    }

    const rect = gate.getBoundingClientRect();
    const styles = getComputedStyle(gate);
    const metrics = {
        clientWidth: gate.clientWidth,
        clientHeight: gate.clientHeight,
        offsetWidth: gate.offsetWidth,
        offsetHeight: gate.offsetHeight,
        scrollWidth: gate.scrollWidth,
        scrollHeight: gate.scrollHeight,
        scrollLeft: gate.scrollLeft,
        scrollTop: gate.scrollTop,
        offsetLeft: gate.offsetLeft,
        offsetTop: gate.offsetTop,
        offsetParent: gate.offsetParent ? gate.offsetParent.id || gate.offsetParent.tagName : '-',
        marginLeft: styles.marginLeft,
        marginTop: styles.marginTop,
        marginRight: styles.marginRight,
        marginBottom: styles.marginBottom,
        rectX: rect.x.toFixed(1),
        rectY: rect.y.toFixed(1),
        rectTop: rect.top.toFixed(1),
        rectRight: rect.right.toFixed(1),
        rectBottom: rect.bottom.toFixed(1),
        rectLeft: rect.left.toFixed(1),
        rectWidth: rect.width.toFixed(1),
        rectHeight: rect.height.toFixed(1)
    };

    Object.entries(metrics).forEach(function(entry) {
        const metric = metricsBlock.querySelector('[data-metric="' + entry[0] + '"]');
        if (metric) {
            metric.textContent = entry[1];
        }
    });
}

let ballTop = 450;
let ballVelocity = 2;
let ballMoving = false;

document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' && !ballMoving) {
        e.preventDefault();
        document.getElementById('result').textContent = '';
        ballMoving = true;
        moveBall();
    }
});

document.addEventListener('keydown', function(e) {
    const strengthKeys = {
        Digit1: 1,
        Digit2: 2,
        Digit3: 3
    };

    if (Object.prototype.hasOwnProperty.call(strengthKeys, e.code)) {
        selectStrength(strengthKeys[e.code]);
    }
});

document.addEventListener('keydown', function(e) {
    if (e.code === 'KeyD' && !ballMoving) {
        moveBallHorizontally(10);
    }
});

document.addEventListener('keydown', function(e) {
    if (e.code === 'KeyA' && !ballMoving) {
        moveBallHorizontally(-10);
    }
});

function moveBallHorizontally(distance) {
    const ball = document.getElementById('ball');
    const field = document.getElementById('field');

    if (!ball || !field) {
        console.error('Не знайдено м’яч або поле.');
        return;
    }

    const currentLeft = parseFloat(getComputedStyle(ball).left);
    const maxLeft = field.clientWidth - ball.offsetWidth;
    const nextLeft = Math.max(0, Math.min(maxLeft, currentLeft + distance));
    ball.style.left = nextLeft + 'px';
}

function moveBall() {
    const ball = document.getElementById('ball');
    const gate = document.getElementById('gates');
    const result = document.getElementById('result');

    if (!ball || !gate || !result) {
        console.error('Не знайдено м’яч, ворота або поле результату.');
        ballMoving = false;
        return;
    }

    ballVelocity = strikeSpeeds[selectedStrength];
    ballTop -= ballVelocity;
    ball.style.top = ballTop + 'px';

    const ballRect = ball.getBoundingClientRect();
    const gateRect = gate.getBoundingClientRect();

    if (ballRect.top <= gateRect.bottom) {
        const hit = ballRect.right > gateRect.left && ballRect.left < gateRect.right;
        result.textContent = hit ? 'GOAL!' : 'NO GOAL!';
        recordAttempt(hit);
        ballTop = 450;
        ball.style.top = ballTop + 'px';
        ballMoving = false;
        return;
    }

    setTimeout(moveBall, 1);
}