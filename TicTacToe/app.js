let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('#reset');
let currentPlayer = 'X';
let gameActive = true;
let counter =0;

// console.log(boxes);
boxes.forEach(box => {
    box.addEventListener('click',()=>{
        if(currentPlayer ==='X' && gameActive && box.innerText ===''){
        box.style.color = 'Green';
        box.innerText= 'X';
        currentPlayer = 'O';
        box.disabled = true;
        }
        else if(currentPlayer ==='O' && gameActive && box.innerText ===''){
            box.innerText= 'O';
            box.style.color = 'Red';
            currentPlayer = 'X';
            box.disabled = true;
        }
        checkWinner();
        counter= counter +1;
        console.log(counter);
        
        if(counter === 9 && gameActive){
            let msgbox = document.querySelector('.msgbox');
            msgbox.innerText = `It's a Draw!`;
            msgbox.classList.remove('hide');
            gameActive = false;
            counter =0;
        }
    })
})
resetButton.addEventListener('click',()=>{
    boxes.forEach(box=>{
        box.innerText='';
        currentPlayer='X';
        gameActive=true;
        let msgbox = document.querySelector('.msgbox');
        if(msgbox){
            msgbox.innerText = '';

        }
        counter=0;
        box.disabled = false;
    })
})

const checkWinner = () => {
    const winningCombinations = [
        [0, 1, 2],[3, 4, 5],[6, 7, 8],
        [0, 3, 6],[1, 4, 7],[2, 5, 8],
        [0, 4, 8],[2, 4, 6]
    ];
    
    for (let pattern of winningCombinations) {
        const [a, b, c] = pattern;
        // console.log(pattern[0], pattern[1], pattern[2]);
        // console.log(boxes[pattern[0]], boxes[pattern[1]], boxes[pattern[2]]);
        if(boxes[a].innerText === '' || boxes[b].innerText === '' || boxes[c].innerText === '') {
            continue;
        }
        
        if(boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
            // alert(`Player ${boxes[a].innerText} wins!`);
            let msgbox = document.querySelector('.msgbox');7
            msgbox.innerText = `Player ${boxes[a].innerText} wins!`;
            msgbox.classList.remove('hide');
            counter =0;
            gameActive = false;
            return;
        }
    }
}

const changeColor = (box)=>{
    if(currentPlayer ==='X'){
        box.style.color = 'Green';
    }
    else{
        box.style.color = 'Red';
    }
}
