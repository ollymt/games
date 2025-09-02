import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import './Memory.css'

const emojiPool = [
    "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍍", "🥝",
    "🍑", "🍋", "🍊", "🍈", "🥥", "🥭", "🍐", "🥑",
    "🍅", "🥕", "🌽", "🥔", "🥦", "🥬", "🍆", "🫑",
    "🥒", "🌶️", "🧄", "🧅", "🍄", "🥜", "🌰", "🥨",
    "🍪", "🍩", "🍫", "🍿", "🍯", "🥛", "🧃", "🧊",
    "🍵", "☕", "🥤", "🍶", "🍺", "🍷", "🥂", "🍸",
    "🍹", "🍾", "🥡", "🍱", "🍣", "🍙", "🍤", "🥟",
    "🥠", "🍕", "🍔", "🌭", "🥪", "🌮", "🌯", "🥗",
    "🥘", "🍝", "🥞", "🧇", "🍳", "🥓", "🍖", "🍗",
    "🥩", "🧀", "🥚", "🍠", "🍛", "🍜", "🍲", "🥣"
];

const MOVES_CARD = "🎟️";

export default function MemoryGame() {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [turns, setTurns] = useState(0);
    const [difficulty, setDifficulty] = useState("easy");
    const [moves, setMoves] = useState(0);

    const shuffleCards = (arr) => [...arr].sort(() => Math.random() - 0.5);

    const initGame = (mode = difficulty) => {
        let numPairs =
            mode === "easy" ? 8 : mode === "medium" ? 18 : 32;

        let chosen = shuffleCards(emojiPool).slice(0, numPairs - 1);
        let withMovesCard = [...chosen, MOVES_CARD];
        let shuffled = shuffleCards([...withMovesCard, ...withMovesCard]).map(
            (val, i) => ({ id: i, value: val })
        );

        setCards(shuffled);
        setMatched([]);
        setTurns(0);
        setDifficulty(mode);
        setMoves(mode === "easy" ? 20 : mode === "medium" ? 35 : 50);

        // ===== show all cards for 1 second =====
        const allIds = shuffled.map((c) => c.id);
        setFlipped(allIds);          // flip all
        setTimeout(() => setFlipped([]), 1000); // then flip back
    };

    useEffect(() => {
        document.title = `(${moves} moves left!) memory ${difficulty} mode | games`;
    }, [moves])

    useEffect(() => { initGame("easy"); }, []);

    const handleFlip = (id) => {
        if (flipped.length === 2 || flipped.includes(id) || matched.includes(id) || moves <= 0) return;

        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setTurns((t) => t + 1);
            const [first, second] = newFlipped;

            if (cards[first].value === cards[second].value) {
                setMatched((m) => [...m, first, second]);
                if (cards[first].value === MOVES_CARD) setMoves((m) => m + 3);
                setTimeout(() => setFlipped([]), 800);
            } else {
                setMoves((m) => m - 1);
                /*
                if (difficulty === "hard") {
                    setTimeout(() => { setCards(shuffleCards(cards)); setFlipped([]); }, 1000);
                } else {
                */
                    setTimeout(() => setFlipped([]), 1000);
                
            }
        }
    };

    const allMatched = matched.length === cards.length && cards.length > 0;

    if (allMatched) {
        document.title = `YOU WIN! | memory ${difficulty} mode | games`;
    }

    return (
        <div className="memory-game">
            <h1>Memory Game</h1>
            <div className="stats">
                <p>Turns: {turns}</p>
                <p className={moves <= 5 ? "low" : ""}>🎯 Moves: {moves}</p>
            </div>

            {moves <= 0 && !allMatched && <p className="message lose">⛔ Out of Moves!</p>}
            {allMatched && <p className="message win">🎉 You Win!</p>}

            <div className="controls">
                <button
                    className={difficulty === "easy" ? "easy active" : "easy"}
                    onClick={() => initGame("easy")}>Easy (16)</button>
                <button
                    className={difficulty === "medium" ? "medium active" : "medium"}
                    onClick={() => initGame("medium")}>Normal (36)</button>
                <button
                    className={difficulty === "hard" ? "hard active" : "hard"}
                    onClick={() => initGame("hard")}>Hard 🔥 (64)</button>
                <button className="restart" onClick={() => initGame(difficulty)}>Restart</button>
            </div>

            <div className="board" style={{ gridTemplateColumns: `repeat(${Math.sqrt(cards.length)}, 1fr)` }}>
                {cards.map((card) => {
                    const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
                    return (
                        <div key={card.id} className="card-wrapper" onClick={() => handleFlip(card.id)}>
                            <motion.div className={`card-inner ${isFlipped ? "flipped" : ""}`} style={{ transformStyle: "preserve-3d" }}>
                                <div className="card-front">❓</div>
                                <div className="card-back">{card.value}</div>
                            </motion.div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}