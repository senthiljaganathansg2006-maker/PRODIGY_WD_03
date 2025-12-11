let board = ["","","","","","","","",""];
let current = "X";
let gameOver = false;

function render() {
    const b = document.getElementById("board");
    b.innerHTML = "";
    board.forEach((val, i) => {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.innerText = val;
        cell.onclick = () => move(i);
        b.appendChild(cell);
    });
}

function move(i) {
    if (!gameOver && board[i] === "") {
        board[i] = current;
        current = current === "X" ? "O" : "X";
        checkWin();
        render();
    }
}

function checkWin() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for (let w of wins) {
        if (board[w[0]] && board[w[0]] === board[w[1]] && board[w[1]] === board[w[2]]) {
            document.getElementById("status").innerText = `${board[w[0]]} Wins! 🎉`;
            gameOver = true;
            return;
        }
    }
    if (!board.includes("")) {
        document.getElementById("status").innerText = "It's a Draw!";
        gameOver = true;
    }
}

function reset() {
    board = ["","","","","","","","",""];
    current = "X";
    gameOver = false;
    document.getElementById("status").innerText = "";
    render();
}

render();