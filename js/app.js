/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr')
const messageEl = document.querySelector('#message')
const resetBtnEl = document.querySelector('#reset-button')

/*-------------------------------- Constants --------------------------------*/

const board = [
    '', '', '',
    '', '', '',
    '', '', '']

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
]



/*---------------------------- Variables (state) ----------------------------*/

let turn = 'X'
let winner = false
let tie = false

/*-------------------------------- Functions --------------------------------*/


function render() {
    updateBoard()
    updateMessage()
}

function updateBoard() {
    //loop through the board variable using forEach
    board.forEach((cell, index) => {
        squareEls[index].textContent = cell
    })
}


function updateMessage() {
    if (winner === false && tie === false) {
        messageEl.textContent = `Its player ${turn} turn`
    }
    else if (winner === false && tie === true) {
        messageEl.textContent = `Its's a tie!`
    }
    else {
        messageEl.textContent = `Congracts player ${turn}`
    }
}

function handleClick(event) {
    const squareIndex = event.target.id
    if (board[squareIndex] === 'X' || board[squareIndex] === 'O') {
        return
    }
    else if (winner) {
        return
    }
    
    console.log(squareIndex)

    placePiece(squareIndex)

    checkForWinner()

    checkForTie()

    switchPlayerTurn()

    render()

}

function placePiece(index) {
    board[index] = turn
    console.log(board)
}

function checkForWinner() {
    winningCombos.forEach((winCombo) => {
        const a = board[winCombo[0]]
        const b = board[winCombo[1]]
        const c = board[winCombo[2]]

        if (a !== '' && a === b && a === c) {
            winner = true
        }
    })
    console.log('Win: ' + winner)
}

function checkForTie() {
    if (winner === true) {
        return
    }
    tie = board.every((item)=>item)
    
    console.log('Tie: ' + tie)
}

function switchPlayerTurn() {
    if (winner === true) {
        return
    }
    if (turn === 'X') {
        turn = 'O'
    }
    else {
        turn = 'X'
    }

    console.log(`It's ${turn} turn`)
}




function init() {
    console.log('init game')

    board.fill('')
    winner = false
    turn = 'X'
    tie = false
    render()

}
init()

/*----------------------------- Event Listeners -----------------------------*/


squareEls.forEach((sqr) => {
    sqr.addEventListener('click', handleClick)
})

resetBtnEl.addEventListener('click', init)

