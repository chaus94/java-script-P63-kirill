document.addEventListener('DOMContentLoaded', function() {
    /* В обробнику даної події доступні всі елементи сторінки,
    незалежно від порядку їх оголошення.  */
    moveGates();
});

let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates() {
    gatesLeft += gatesVelocity;
    if( gatesLeft >= 890 || gatesLeft <= 10 ) {
        gatesVelocity = -gatesVelocity;
    }
    // прямий доступ до елементів по id вважається ненадійним
    // рекомендується здійснювати пошук і перевірку
    const gate = document.getElementById('gates');
    if(!gate) {
        alert("id='gates' not found");
        return;
    }
    gate.style['margin-left'] = gatesLeft + 'px';
    gate.style['margin-top'] = Math.sqrt( Math.abs(gatesLeft - 400) ) * 5 + 10 + 'px';
    gate.innerText = `${gate.offsetLeft}; ${gate.offsetTop}`;
    setTimeout(moveGates, 20);
}

document.addEventListener('keydown', function(e) {
    if(ballTop == 400) {
        if(e.keyCode == 32) {  // натиснено пробіл    
            ballVelocity = 2;    
            moveBall();        
        }
        else if(e.keyCode == 13) {  // натиснено Enter
            ballVelocity = 4;
            moveBall(); 
        }
    }
    
    // console.log(e);
});

let ballTop = 400;
let ballVelocity = 2;

function moveBall() {
    ballTop -= ballVelocity;
    if( ballTop < 0 ) {  // Висота контакту з воротами
        if(gatesLeft < 500 && gatesLeft > 400) {
            alert("GOOOL");
        }
        else {
            alert("LOOOSE");
        }
        ballTop = 400;
        ball.style['margin-top'] = ballTop + 'px';
    }
    else {
        const ball = document.getElementById('ball');
        if(!ball) {
            alert("id='ball' not found");
            return;
        }
        ball.style['margin-top'] = ballTop + 'px';
        setTimeout(moveBall, 20);  
    }
}