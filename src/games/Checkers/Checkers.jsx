import { useState } from "react";
import './Checkers.css';

const initialBoard = Array(8).fill(null).map(() => Array(8).fill(""));

for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
        if ((x + y) % 2 === 1) { // dark squares
            if (y < 3) initialBoard[y][x] = "b";
            else if (y > 4) initialBoard[y][x] = "r";
        }
    }
}

const pieceMap = { r: "🔴", b: "⚫", R: "🟥", B: "⬛️" };

export default function CheckersGame() {
    const [board, setBoard] = useState(initialBoard);
    const [selected, setSelected] = useState(null);
    const [validMoves, setValidMoves] = useState([]);

    const inBounds = (x, y) => x >= 0 && x < 8 && y >= 0 && y < 8;

    const getMoves = (x, y) => {
        const piece = board[y][x];
        if (!piece) return [];
        const moves = [];
        const dirs = piece.toLowerCase() === "r" ? [[-1, -1], [1, -1]] : [[-1, 1], [1, 1]]; // r moves up, b moves down
        if (piece === "R") dirs.push([-1, 1], [1, 1]); // king can go both ways
        if (piece === "B") dirs.push([-1, -1], [1, -1]);

        dirs.forEach(([dx, dy]) => {
            const nx = x + dx, ny = y + dy;
            if (inBounds(nx, ny) && !board[ny][nx]) moves.push([nx, ny]);
            // jump
            const jumpX = x + dx * 2, jumpY = y + dy * 2;
            if (inBounds(jumpX, jumpY) && board[ny][nx] && board[ny][nx].toLowerCase() !== piece.toLowerCase() && !board[jumpY][jumpX]) {
                moves.push([jumpX, jumpY]);
            }
        });
        return moves;
    };

    const handleClick = (x, y) => {
        const piece = board[y][x];
        if (selected && validMoves.some(([mx, my]) => mx === x && my === y)) {
            const newBoard = board.map(r => [...r]);
            newBoard[y][x] = newBoard[selected[1]][selected[0]];
            newBoard[selected[1]][selected[0]] = "";
            // remove captured piece if jump
            if (Math.abs(selected[0] - x) === 2) {
                const capX = (selected[0] + x) / 2;
                const capY = (selected[1] + y) / 2;
                newBoard[capY][capX] = "";
            }
            // king me
            if (newBoard[y][x] === "r" && y === 0) newBoard[y][x] = "R";
            if (newBoard[y][x] === "b" && y === 7) newBoard[y][x] = "B";

            setBoard(newBoard);
            setSelected(null);
            setValidMoves([]);
        } else if (piece) {
            setSelected([x, y]);
            setValidMoves(getMoves(x, y));
        } else {
            setSelected(null);
            setValidMoves([]);
        }
    };

    return (
        <div className="checkers-game">
            <div className="board">
                {board.map((row, y) =>
                    row.map((cell, x) => {
                        const isDark = (x + y) % 2 === 1;
                        const isSelected = selected && selected[0] === x && selected[1] === y;
                        const isMove = validMoves.some(([mx, my]) => mx === x && my === y);
                        return (
                            <div
                                key={`${x}-${y}`}
                                className={`square ${isDark ? "dark" : "light"} ${isSelected ? "selected" : ""} ${isMove ? "highlight" : ""}`}
                                onClick={() => handleClick(x, y)}
                            >
                                {cell && <span className="piece">{pieceMap[cell]}</span>}
                            </div>
                        )
                    })
                )}
            </div>
        </div>
    );
}