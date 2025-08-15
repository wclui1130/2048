import {useEffect, useState} from "react";
import {
    checkIsWinning,
    generateNewBoardFromGame,
    getInitialGame, getResultByRotation
} from "../statics/helper";
import GameCell from "./GameCell";


function GameBoard() {
    const [currentGame, setCurrentGame] = useState(getInitialGame());
    const [isWinning, setIsWinning] = useState(false);
    const handleKeyDown = (event) => {
        let newGame = currentGame;

        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(event.key) >= 0) {
            newGame = getResultByRotation(currentGame, event.key);
        }

        setCurrentGame(newGame);
        setIsWinning(checkIsWinning(newGame));
    };
    const initializeGame = () => {
        setCurrentGame(generateNewBoardFromGame(getInitialGame(), true));
        setIsWinning(false);
    }

    useEffect(() => {
        console.log("GameBoard initialized");
        initializeGame();
    }, []);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        console.log("New GameBoard updated");

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [currentGame]);

    return (
        <div>
            <div id={"gameContainer"}>
                {
                    [].concat(...currentGame.board).map((item, index) => {
                        return (
                            <GameCell key={index} cellNumber={item}/>
                        )
                    })
                }
            </div>
            {
                <p>Current Score: {currentGame.score}</p>
            }
            <div>
                {
                    currentGame.isGameOver && (
                        <button onClick={(e) => initializeGame()}>
                            GAME OVER!!! Retry
                        </button>
                    )
                }
            </div>
            <div>
                {
                    isWinning && (
                        <button onClick={(e) => initializeGame()}>
                            Win!!! But no prize - Retry
                        </button>
                    )
                }
            </div>
        </div>
    )
        ;
}

export default GameBoard;
