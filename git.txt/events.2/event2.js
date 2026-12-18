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
    movegates();
});
let gatesLeft = 450;
let gatesVelocity = 10;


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
    setTimeout(movegates, 100);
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

    ballTop -= ballVelocity;
    ball.style.top = ballTop + 'px';

    const ballRect = ball.getBoundingClientRect();
    const gateRect = gate.getBoundingClientRect();

    if (ballRect.top <= gateRect.bottom) {
        const hit = ballRect.right > gateRect.left && ballRect.left < gateRect.right;
        result.textContent = hit ? 'GOAL!' : 'NO GOAL!';
        ballTop = 450;
        ball.style.top = ballTop + 'px';
        ballMoving = false;
        return;
    }

    setTimeout(moveBall, 1);
}