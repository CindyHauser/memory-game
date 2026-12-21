import { getGameSettings, type GameSettings, type Player } from "./cards";
import { finishGame } from "./game-over";

let flippedCards: HTMLButtonElement[] = [];
let lockBoard: boolean = false;
let currentPlayer: Player = getGameSettings()?.player ?? 'blue';
let blueScore: number = 0;
let orangeScore: number = 0;
let gameFinished: boolean = false;

export function flipCard(gameBoard: HTMLElement): void {
    updateCurrentPlayerDisplay();
    gameBoard.addEventListener('click', handleCardClick);
}

function handleCardClick(e: MouseEvent): void {
    if (lockBoard) return;
    const card: HTMLButtonElement | null =
        (e.target as HTMLElement).closest(".card") as HTMLButtonElement | null;
    if (!card) return;
    if (card.classList.contains('is-flipped')) return;
    flippedCards.push(card);
    card.classList.add('is-flipped');
    if (flippedCards.length === 2) {
        lockBoard = true;
        compareCards();
    }
}

function compareCards(): void {
    const firstCardPath: string | undefined = flippedCards[0].dataset.card;
    const secondCardPath: string | undefined = flippedCards[1].dataset.card;
    if (firstCardPath === secondCardPath) {
        matchedCards();
    } else {
        notMatchedCards();
    }
}

function matchedCards(): void {
    if (currentPlayer === 'blue') {
        blueScore++;
    } else {
        orangeScore++;
    }
    updateScoreDisplay();
    flippedCards[0].classList.add('is-matched');
    flippedCards[1].classList.add('is-matched');
    flippedCards = [];
    lockBoard = false;
    checkGameEnd();
}

function notMatchedCards(): void {
    setTimeout(() => {
        flippedCards[0].classList.remove('is-flipped');
        flippedCards[1].classList.remove('is-flipped');
        flippedCards = [];
        lockBoard = false;
        switchPlayer();
    }, 600);
}

function switchPlayer(): void {
    if (currentPlayer === 'blue') {
        currentPlayer = 'orange';
    } else {
        currentPlayer = 'blue';
    }
    updateCurrentPlayerDisplay();
}

function updateCurrentPlayerDisplay(): void {
    const playerIcon: HTMLElement | null = document.querySelector('.memory-header__current-player-icon');
    if (!playerIcon) return;
    playerIcon.classList.remove('player-blue', 'player-orange');
    playerIcon.classList.add(`player-${currentPlayer}`);
}

function updateScoreDisplay(): void {
    const bluePoints: HTMLElement | null = document.querySelector('.memory-header__score-blue-points');
    const orangePoints: HTMLElement | null = document.querySelector('.memory-header__score-orange-points');
    if (!bluePoints || !orangePoints) return;
    bluePoints.textContent = blueScore.toString();
    orangePoints.textContent = orangeScore.toString();
}

function checkGameEnd(): void {
    if (gameFinished) return;
    const settings: GameSettings | null = getGameSettings();
    if (!settings) return;
    if (blueScore + orangeScore !== settings.boardSize / 2) return;
    gameFinished = true;
    finishGame(blueScore, orangeScore);
}