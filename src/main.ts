import './styles/styles.scss'
import { startGame, initThemePreview, updateSettingsSummary, initSettingsSummary } from './ts/settings';

function initGame(): void {
    startGame();
    initThemePreview();
    initSettingsSummary();
    updateSettingsSummary();
}

initGame();