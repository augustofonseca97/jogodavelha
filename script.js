// 1- dados inicias 
//representação do quadro
let square = {
    a1:'', a2:'', a3:'',
    b1:'', b2:'', b3:'',
    c1:'', c2:'', c3:''
}

//vez de quem é !
let player = '';

//mwnsgaem de quem ganhou 
let warning = '';

//status do jogo
let playing = false;

reset();

// 2 - events 
document.querySelector('.reset').addEventListener('click', reset);
document.querySelectorAll('.item').forEach(item =>{
    item.addEventListener('click', itemClick);
});

//3-function
function itemClick(event){
    let item = event.target.getAttribute('data-item');
    if(playing && square[item]=== ''){
        square[item] = player;
        renderSquare();
        togglePlayer();
    }
}

function reset(){
    warning = '';
    //math.floor = escolhe um numero aleatorio 
    let random = Math.floor(Math.random() * 2);
    if(random === 0){
        player = 'x';
    }else{
        player = 'o';
    }

    for (let i in square){
        square[i] = '';
    }

    playing = true;
    

    renderSquare();
    renderInfo();
}

function renderSquare(){
    for(let i in square){
        let item = document.querySelector(`div[data-item= ${i}]`)
        item.innerHTML = square[i];
    }

    checkGame();
}

function renderInfo(){
    document.querySelector('.vez').innerHTML = player;
    document.querySelector('.resultado').innerHTML = warning;
}

//função pra anternar o jogador
function togglePlayer (){
    if(player === 'x'){
        player = 'o';
    }else{
        player = 'x';
    }

    renderInfo();
}

//caso queira fazer o codigo da função acima ficar menor, use a operação ternaria
//player = (player ==='x') ? '0' : 'x'

//função para checar o game 
function checkGame (){
    if(checkWinnerfor('x')){
        warning = 'o "x" venceu';
        playing= false;
    }else if (checkWinnerfor('o')){
        warning = 'O "o" venceu';
        playing= false;
    }else if (isFull ()){
        warning = 'empate';
        playing = false;
    }
}

function checkWinnerfor (player){
    let pos = [
        'a1,a2,a3',
        'b1,b2,b3',
        'c1,c2,c3',
        //vertical
        'a1,b1,c1',
        'a2,b2,c2',
        'a3,b3,c3',

        //em x
        'a1,b2,c3',
        'c1,b2,a3'

    ]

    for (let w in pos){
        let pArray = pos[w].split(',');
        //  verificar se a posição do player esta preenchida, percorrendo o array 
        let hasWon = pArray.every(option=>(square[option] === player)
        );
        if(hasWon){
            return true; 
        }

    }
    return false;
}

function isFull(){
for (let i in square){
    if(square[i] === ''){
        return false;
    }
}
return true
}