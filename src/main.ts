import './styles/styles.scss'
import { startGame, initThemePreview, updateSettingsSummary, initSettingsSummary } from './ts/settings';
import { getGameSettings, renderCards, type GameSettings } from './ts/cards';
import { flipCard } from './ts/game';
import { initGameOverPage } from './ts/game-over';

function initSettingsPage(): void {
    const startButton: HTMLElement | null = document.getElementById('startGameBtn');
    if (!startButton) return;
    startGame();
    initThemePreview();
    initSettingsSummary();
    updateSettingsSummary();
}

function initMemoryPage(): void {
    const gameBoard: HTMLElement | null = renderCards();
    if (!gameBoard) return;
    flipCard(gameBoard);    
}

function initTheme(): void {
    const settings: GameSettings | null = getGameSettings();
    if (!settings) return;
    document.body.classList.add(`body-theme-${settings.theme}`);
}

function initGameOver(): void {
    const gameOverPage: HTMLElement | null = document.querySelector('.game-over');
    if (!gameOverPage) return;
    initGameOverPage();
}

initTheme();
initSettingsPage();
initMemoryPage();
initGameOver();