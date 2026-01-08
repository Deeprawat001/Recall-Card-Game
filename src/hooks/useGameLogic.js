import React from 'react'
import { useState, useEffect } from 'react';
export const useGameLogic = (cardValues) => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [moves, setMoves] = useState(0);
    const [score, setScore] = useState(0);
    const [islocked, setIsLocked] = useState(false);
    const shuffleArray = (arr) => {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };
    const initializeGame = () => {
        const shuffledArray = shuffleArray(cardValues);
        const finalCard = shuffledArray.map((value, index) => ({
            id: index,
            value,
            isFlipped: false,
            isMatched: false,
        }));
        setMoves(0);
        setScore(0);
        setFlippedCards([]);
        setMatchedCards([]);
        setIsLocked(false);
        setCards(finalCard);
    };

    useEffect(() => {
        initializeGame();
    }, []);
    const HandleOnClick = (card) => {
        if (card.isFlipped || card.isMatched || islocked) {
            return;
        }
        const newCard = (cards.map((c) => {
            if (c.id === card.id) {
                return { ...c, isFlipped: true }
            }
            else {
                return c;
            }
        }))
        setCards(newCard)
        const newFlippedCards = [...flippedCards, card.id];
        setFlippedCards(newFlippedCards);

        if (flippedCards.length === 1) {
            setIsLocked(true)
            const firstCard = cards[flippedCards[0]];

            if (firstCard.value === card.value) {
                setScore(score + 1);
                setTimeout(() => {
                    setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
                    setCards((prev) =>
                        prev.map((c) => {
                            if (c.id === card.id || c.id == firstCard.id) {
                                return { ...c, isMatched: true }
                            }
                            else {
                                return c;
                            }
                        }));
                    setIsLocked(false)
                    setFlippedCards([]);
                    //alert("Mil gyaa bhaiii")
                }, 500);

            }

            // flip card1 and card2 back to original if not matched
            else {
                setTimeout(() => {
                    const flippedBackCards = newCard.map((c) => {
                        if (newFlippedCards.includes(c.id) || c.id === card.id) {
                            return { ...c, isFlipped: false }
                        } else { return c; }
                    })
                    setCards(flippedBackCards);
                    setIsLocked(false)
                    setFlippedCards([]);
                }, 1000);

            }

            setMoves(moves + 1);
        }
    };
    const isWinner = matchedCards.length === cardValues.length;
    return { score, moves, initializeGame, isWinner, HandleOnClick, cards }
}
