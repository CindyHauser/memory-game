import './styles/styles.scss'
import { startGame, initThemePreview, updateSettingsSummary, initSettingsSummary } from './ts/settings';
import { getGameSettings, renderCards, type GameSettings } from './ts/cards';

function initSettingsPage(): void {
    const startButton: HTMLElement | null = document.getElementById('startGameBtn');
    if (!startButton) return;
    startGame();
    initThemePreview();
    initSettingsSummary();
    updateSettingsSummary();
}

function initMemoryPage(): void {
    const gameBoard: HTMLElement | null = document.getElementById('gameBoard');
    if (!gameBoard) return;
    renderCards();
}

function initTheme(): void {
    const settings: GameSettings | null = getGameSettings();
    if (!settings) return;
    document.body.classList.add(`body-theme-${settings.theme}`);
}

// initTheme();
initSettingsPage();
initMemoryPage();