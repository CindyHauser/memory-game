let flippedCards: HTMLButtonElement[] = [];
let lockBoard: boolean = false;
let currentPlayer: Player = getGameSettings()?.player ?? 'blue';
let blueScore: number = 0;
let orangeScore: number = 0;

type Theme = 'food' | 'code';
type Player = 'orange' | 'blue';
type BoardSize = 16 | 24 | 36;

export interface GameSettings {
    theme: Theme;
    player: Player;
    boardSize: BoardSize;
}

const foodCards: string[] = [
    '/assets/themes/food/food_1.png',
    '/assets/themes/food/food_2.png',
    '/assets/themes/food/food_3.png',
    '/assets/themes/food/food_4.png',
    '/assets/themes/food/food_5.png',
    '/assets/themes/food/food_6.png',
    '/assets/themes/food/food_7.png',
    '/assets/themes/food/food_8.png',
    '/assets/themes/food/food_9.png',
    '/assets/themes/food/food_10.png',
    '/assets/themes/food/food_11.png',
    '/assets/themes/food/food_12.png',
    '/assets/themes/food/food_13.png',
    '/assets/themes/food/food_14.png',
    '/assets/themes/food/food_15.png',
    '/assets/themes/food/food_16.png',
    '/assets/themes/food/food_17.png',
    '/assets/themes/food/food_18.png'
]

const codeCards: string[] = [
    '/assets/themes/code/code_1.png',
    '/assets/themes/code/code_2.png',
    '/assets/themes/code/code_3.png',
    '/assets/themes/code/code_4.png',
    '/assets/themes/code/code_5.png',
    '/assets/themes/code/code_6.png',
    '/assets/themes/code/code_7.png',
    '/assets/themes/code/code_8.png',
    '/assets/themes/code/code_9.png',
    '/assets/themes/code/code_10.png',
    '/assets/themes/code/code_11.png',
    '/assets/themes/code/code_12.png',
    '/assets/themes/code/code_13.png',
    '/assets/themes/code/code_14.png',
    '/assets/themes/code/code_15.png',
    '/assets/themes/code/code_16.png',
    '/assets/themes/code/code_17.png',
    '/assets/themes/code/code_18.png'
]

export function getGameSettings(): GameSettings | null {
    const theme: string | null = localStorage.getItem('theme');
    const player: string | null = localStorage.getItem('player');
    const boardSize: string | null = localStorage.getItem('boardSize');
    if ((theme !== 'food' && theme !== 'code') || (player !== 'blue' && player !== 'orange') ||
        (boardSize !== '16' && boardSize !== '24' && boardSize !== '36')) {
        return null;
    }
    return {
        theme: theme as Theme,
        player: player as Player,
        boardSize: Number(boardSize) as BoardSize
    };
}

function getCardsForThemes(): string[] | null {
    const settings: GameSettings | null = getGameSettings();
    if (!settings) {
        return null;
    }
    if (settings.theme === 'food') {
        return foodCards;
    }
    return codeCards;
}

function getCardsForBoardSize(): BoardSize | null {
    const settings: GameSettings | null = getGameSettings();
    if (!settings) {
        return null;
    }
    return settings.boardSize;
}

function shuffleCards(cards: string[]): void {
    for (let i: number = cards.length - 1; i > 0; i--) {
        const randomIndex: number = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[randomIndex]] = [cards[randomIndex], cards[i]];
    }
}

export function createCards(): string[] | null {
    const cardNumber: BoardSize | null = getCardsForBoardSize();
    if (!cardNumber) return null;
    const uniqueCardNumber: number = cardNumber / 2;
    const themeCards: string[] | null = getCardsForThemes();
    if (!themeCards) return null;
    shuffleCards(themeCards);
    const selectedCards: string[] = themeCards.slice(0, uniqueCardNumber);
    return createCardPairs(selectedCards);
}

export function createCardPairs(cards: string[]): string[] {
    const gameCards: string[] = [];
    cards.forEach((card: string): void => {
        gameCards.push(card, card);
    });
    shuffleCards(gameCards);
    return gameCards;
}

function createCardFace(imagePath: string, isBack: boolean): HTMLDivElement {
    const cardFace: HTMLDivElement = document.createElement('div');
    cardFace.classList.add('card__face');
    if (isBack) cardFace.classList.add('card__face--back');
    const cardImage: HTMLImageElement = document.createElement('img');
    cardImage.src = imagePath;
    cardFace.appendChild(cardImage);
    return cardFace;
}

function createCardElement(card: string, backsidePath: string): HTMLButtonElement {
    const cardElement: HTMLButtonElement = document.createElement('button');
    cardElement.type = 'button';
    cardElement.classList.add('card');
    cardElement.dataset.card = card;
    const cardInner: HTMLDivElement = document.createElement('div');
    cardInner.classList.add('card__inner');
    const cardFace: HTMLDivElement = createCardFace(card, false);
    const cardBackside: HTMLDivElement = createCardFace(backsidePath, true);
    cardInner.appendChild(cardFace);
    cardInner.appendChild(cardBackside);
    cardElement.appendChild(cardInner);
    return cardElement;
}

export function renderCards(): void {
    const gameBoard: HTMLElement | null = document.getElementById('gameBoard');
    if (!gameBoard) return;
    const cards: string[] | null = createCards();
    if (!cards) return;
    const settings: GameSettings | null = getGameSettings();
    if (!settings) return;
    gameBoard.classList.add(settings.boardSize === 16 ? 'grid-4' : 'grid-6');
    const backsidePath: string = settings.theme === 'food'
        ? '/assets/themes/food/card_food_backside.png' : '/assets/themes/code/card_code_backside.png';
    cards.forEach((card: string): void => {
        gameBoard.appendChild(createCardElement(card, backsidePath));
    })
    flipCard(gameBoard);
}

function flipCard(gameBoard: HTMLElement): void {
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

//Spieler- und Punktefunktionen:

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