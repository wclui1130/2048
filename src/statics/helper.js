// helper functions independent with React states
export function getInitialBoard() {
    const dimension = 4;
    return Array(dimension).fill(0).map(() => Array(dimension).fill(0));
}

export function getInitialGame() {
    return {board: getInitialBoard(), score: 0, isGameOver: false};
}

// rotate the board by number of rotation rounds
export function rotateBoardFromGame(game, rotationRounds) {
    let round = 0;
    const board = game.board;
    const score = game.score;
    const isGameOver = game.isGameOver;
    // quick way to deep copy input board
    let newBoard = JSON.parse(JSON.stringify(board));

    while (round < rotationRounds) {
        const tempBoard = getInitialBoard();

        for (let i = 0; i < tempBoard.length; i++) {
            for (let j = tempBoard[i].length - 1; j >= 0; j--) {
                tempBoard[i][tempBoard[i].length - j - 1] = newBoard[j][i];
            }
        }

        newBoard = tempBoard;
        round++;
    }

    return {board: newBoard, score: score, isGameOver: isGameOver};
}

// assume everything goes from left to right, with rotation helper function
export function calculateGame(game) {
    const newBoard = getInitialBoard();
    const board = game.board;
    const isGameOver = game.isGameOver;
    let score = game.score;

    for (let i = 0; i < board.length; i++) {
        let prev = 0;
        let moveCount = board[i].length - 1;

        for (let j = board[i].length - 1; j >= 0; j--) {
            if (board[i][j] > 0) {
                if (prev === 0) {
                    prev = board[i][j];
                } else {
                    if (prev === board[i][j]) {
                        newBoard[i][moveCount] = prev + board[i][j];
                        score += 2 * board[i][j];
                        moveCount--;
                        prev = 0;
                    } else {
                        newBoard[i][moveCount] = prev;
                        moveCount--;
                        prev = board[i][j];
                    }
                }
            }
        }
        if (prev) {
            newBoard[i][moveCount] = prev;
        }
    }

    return {board: newBoard, score: score, isGameOver: isGameOver};
}

// fill in the null cells randomly by 2 or 4, and return a new board
export function generateNewBoardFromGame(game, isInitial) {
    let completeCount = 0;
    const maxCount = isInitial ? 16 : 1;
    const generateFour = !isInitial;
    const oldBoard = game.board;
    const oldScore = game.score;
    const isGameOver = game.isGameOver;
    const newBoard = getInitialBoard();
    let zeroCount = 0;

    // need to know how many zeros before assign probability on each cell
    for (let i = 0; i < oldBoard.length; ++i) {
        for (let j = 0; j < oldBoard[i].length; ++j) {
            if (oldBoard[i][j] === 0) zeroCount++;
        }
    }

    const probabilityToAddNumber = isInitial ? 0.5 : maxCount / zeroCount;

    for (let i = 0; i < oldBoard.length; ++i) {
        for (let j = 0; j < oldBoard[i].length; ++j) {
            if (oldBoard[i][j] === 0 && Math.random() < probabilityToAddNumber && completeCount < maxCount) {
                newBoard[i][j] = (generateFour && Math.random() > 0.5) ? 4 : 2;
                completeCount++;
            } else {
                newBoard[i][j] = oldBoard[i][j];
            }
        }
    }

    // probability assignment may not happen - fill in the first of the empty cell
    if (completeCount === 0 && !isInitial) {
        for (let i = 0; i < newBoard.length; ++i) {
            for (let j = 0; j < newBoard[i].length; ++j) {
                if (completeCount === 0 && newBoard[i][j] === 0) {
                    newBoard[i][j] = (generateFour && Math.random() > 0.5) ? 4 : 2;
                    completeCount++;
                }
            }
        }
    }

    return {board: newBoard, score: oldScore, isGameOver: isGameOver};
}

export function getSwipeGameResult(game, rotationBeforeSwipe, rotationAfterSwipe) {
    let rotatedGame = rotateBoardFromGame(game, rotationBeforeSwipe);
    let calculatedGame = calculateGame(rotatedGame);
    let revertedRotationGame = rotateBoardFromGame(calculatedGame, rotationAfterSwipe);

    // if there's no change, meaning that the direction is invalid, no additional generation
    let isValidMove = false;

    for (let i = 0; i < game.board.length; i++) {
        for (let j = 0; j < game.board[i].length; j++) {
            if (game.board[i][j] !== revertedRotationGame.board[i][j]) {
                isValidMove = true;
            }
        }
    }

    if (!isValidMove) {
        return game;
    }

    return generateNewBoardFromGame(revertedRotationGame, false);
}

export function getResultByRotation(game, direction) {
    let swipeLeftResult = getSwipeGameResult(game, 2, 2);
    let swipeRightResult = getSwipeGameResult(game, 0, 0);
    let swipeUpResult = getSwipeGameResult(game, 1, 3);
    let swipeDownResult = getSwipeGameResult(game, 3, 1);

    const isGameOver = checkIsGameOver(
        swipeLeftResult,
        swipeRightResult,
        swipeUpResult,
        swipeDownResult
    )

    if (isGameOver) return {...game, isGameOver: true};

    switch (direction) {
        case "ArrowUp":
            return swipeUpResult;
        case "ArrowDown":
            return swipeDownResult;
        case "ArrowLeft":
            return swipeLeftResult;
        case "ArrowRight":
            return swipeRightResult;
        default:
            return game;
    }
}

// check by rotating 4 cases and compare before after
export function checkIsGameOver(gameLeft, gameRight, gameUp, gameDown) {
    for (let i = 0; i < gameLeft.board.length; ++i) {
        for (let j = 0; j < gameLeft.board[i].length; ++j) {
            if (!(gameLeft.board[i][j] === gameRight.board[i][j] &&
                gameRight.board[i][j] === gameUp.board[i][j] &&
                gameUp.board[i][j] === gameDown.board[i][j])) {
                return false;
            }
        }
    }

    return true;
}

export function checkIsWinning(game) {
    return [].concat(...game.board).indexOf(2048) >= 0;
}