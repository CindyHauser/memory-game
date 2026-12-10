import './styles/styles.scss'
import { startGame, initThemePreview, updateSettingsSummary, initSettingsSummary } from './ts/settings';
// import {getCardsForThemes} from './ts/cards';

function initGame(): void {
    startGame();
    initThemePreview();
    initSettingsSummary();
    updateSettingsSummary();
}

initGame();