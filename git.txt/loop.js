// цикли-личильгткт -- видтворюеться задану килькість разів
//          циклова хмина - та шо зминються з кожним повторенням
//          I   початкова значення цикловой зминной
//          I   I   циклова умова доки вона истинна цикл повторюеться
//          I   I   I       правело змини (перерахунку) писля кожного 
//          I   I   I       Iповторення: i++    - збильшення 1
//          I   I   I       I            i--    - зменшення 1
//          I   I   I       I            i += 2  - збильшення на 2
//          I   I   I       I            i /= 2  - удвичи минше з кожним повторенням
//          I   I   I       I  
//          I   I   I       I  
//          I   I   I       I   
for (let i = 0; i < 10; i++) {     // тило циклу - блок що повторюеться                                 
    div1.innerHTML +=                 // одне повторення - итерация
        "<span>"                          // += - оператор доповнення з кожним                              
        + i +                             // повторення величина div1.innerHTML        
        "</span>";                       // збильшуеться на видвоидний вираз              
}                                     // <span>0</span><span>1</span> ,,,
// cтворити у блоци div 2 10 кнопок з видповиним номиром 
var n = Math.floor(Math.random() * 10);
console.log(n);
for (let i = 0; i < 10; i++) {
    div2.innerHTML += //"<button>"  + i +  "</button>";     
        `<button onclick="if(${i}==${n})alert('+');else alert('-')">${i}</button>`;
}

function create() {
    var cnt = Number(input1.value);
    div3.innerHTML = "";
    for (let i = 0; i < cnt; i++) {
        div3.innerHTML += "😊 " //"\ufeff";

    }
}

function getPositiveInteger() {
    var number = Number(input1.value);

    if (!Number.isInteger(number) || number < 1) {
        div4.innerHTML = "Введіть додатне ціле число";
        return null;
    }

    return number;
}

function createMultiplication() {
    var number = getPositiveInteger();
    if (number === null) {
        return;
    }

    var operator = document.getElementById("arithmeticOperator").value;
    div4.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
        var result;
        switch (operator) {
            case "+":
                result = number + i;
                break;
            case "-":
                result = number - i;
                break;
            case "/":
                result = Number((number / i).toFixed(2));
                break;
            default:
                result = number * i;
        }
        div4.innerHTML += `<div>${number} ${operator} ${i} = ${result}</div>`;
    }
}

function createPythagoras() {
    var size = getPositiveInteger();
    if (size === null) {
        return;
    }

    var table = "<table border='1' cellpadding='5'><thead><tr><th></th>";

    for (let i = 1; i <= size; i++) {
        table += `<th>${i}</th>`;
    }
    table += "</tr></thead><tbody>";

    for (let row = 1; row <= size; row++) {
        table += `<tr><th>${row}</th>`;
        for (let column = 1; column <= size; column++) {
            table += `<td>${row * column}</td>`;
        }
        table += "</tr>";
    }

    table += "</tbody></table>";
    div4.innerHTML = table;
}

/*
д.з зробити генератор таблици множення 
a) користувач вводить число виводиться вси його добутки 
вид 1 до 10
наприклад введено 7 тоди виводиться 
7 * 1 = 7
7 * 2 = 14
7 * 3 = 21
7 * 4 = 28
7 * 5 = 35
7 * 6 = 42  
7 * 7 = 49  
7 * 8 = 56
7 * 9 = 63
7 * 10 = 70
б) користувач вводить число формуеться таблиця пифагора 
з усима добутками чисел вид 1 до введеного 
наприклад ввелено 3 тоди виводиться
    1 2 3
---------
1 I 1 2 3
2 I 2 4 6
3 I 3 6 9  
*/