const preview: HTMLImageElement | null = document.getElementById('themePreview') as HTMLImageElement | null;
const codeTheme: HTMLElement | null = document.getElementById('codeThemeLabel');
const foodTheme: HTMLElement | null = document.getElementById('foodThemeLabel');
const codeRadio: HTMLInputElement | null = document.getElementById('codeTheme') as HTMLInputElement | null;
const foodRadio: HTMLInputElement | null = document.getElementById('foodTheme') as HTMLInputElement | null;
const selectedTheme: HTMLElement | null = document.getElementById('selectedTheme');
const selectedPlayer: HTMLElement | null = document.getElementById('selectedPlayer');
const selectedBoardSize: HTMLElement | null = document.getElementById('selectedBoardSize');

/**
 * Registers the start button click handler.
 *
 */
export function startGame(): void {
    const startBtn = document.getElementById('startGameBtn');
    startBtn?.addEventListener('click', handleStartClick);
}

/**
 * Handles the start-button click and starts the game when all settings are selected.
 *
 */
function handleStartClick(): void {
    const theme: HTMLInputElement | null = document.querySelector('input[name="theme"]:checked');
    const player: HTMLInputElement | null = document.querySelector('input[name="player"]:checked');
    const boardSize: HTMLInputElement | null = document.querySelector('input[name="boardSize"]:checked');
    if (theme && player && boardSize) {
        saveSettings(theme, player, boardSize);
        window.location.href = './memory.html';
    } else {
        alert('Please select all settings!');
    }
}

/**
 * Saves the selected theme, player, and board size in local storage.
 *
 * @param theme - The selected theme input.
 * @param player - The selected player input.
 * @param boardSize - The selected board-size input.
 */
function saveSettings(theme: HTMLInputElement, player: HTMLInputElement, boardSize: HTMLInputElement): void {
    localStorage.setItem('theme', theme.value);
    localStorage.setItem('player', player.value);
    localStorage.setItem('boardSize', boardSize.value);
}

/**
 * Initializes theme preview updates when the theme labels are hovered.
 *
 */
export function initThemePreview(): void {
    codeTheme?.addEventListener('mouseenter', () => {
        if (preview) {
            preview.src = '/assets/game_settings/code_vibes_theme.png';
        }
    });
    foodTheme?.addEventListener('mouseenter', () => {
        if (preview) {
            preview.src = '/assets/game_settings/food_theme.png';
        }
    });
    initThemePreviewChecked();
}

/**
 * Initializes the theme preview based on the selected radio button when the mouse leaves.
 *
 */
function initThemePreviewChecked(): void {
    codeTheme?.addEventListener('mouseleave', () => {
        preview && (codeRadio?.checked
            ? preview.src = '/assets/game_settings/code_vibes_theme.png'
            : preview.src = '/assets/game_settings/food_theme.png')
    });
    foodTheme?.addEventListener('mouseleave', () => {
        preview && (foodRadio?.checked
            ? preview.src = '/assets/game_settings/food_theme.png'
            : preview.src = '/assets/game_settings/code_vibes_theme.png'
        )
    });
}

/**
 * Updates the settings summary using the currently selected radio buttons.
 *
 */
export function updateSettingsSummary(): void {
    const theme: HTMLInputElement | null = document.querySelector('input[name="theme"]:checked');
    const player: HTMLInputElement | null = document.querySelector('input[name="player"]:checked');
    const boardSize: HTMLInputElement | null = document.querySelector('input[name="boardSize"]:checked');
    if (theme && selectedTheme) {
        selectedTheme.textContent = theme.value === 'food' ? 'Foods' : 'Code Vibes';
    }
    if (player && selectedPlayer) {
        selectedPlayer.textContent = player.value === 'blue' ? 'Blue' : 'Orange';
    }
    if (boardSize && selectedBoardSize) {
        selectedBoardSize.textContent = `${boardSize.value} Cards`;
    }
}

/**
 * Registers change listeners for all radio buttons in the settings page.
 *
 */
export function initSettingsSummary(): void {
    const radioButtons: NodeListOf<HTMLInputElement> =
        document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach((radio: HTMLInputElement): void => {
        radio.addEventListener('change', updateSettingsSummary);
    })
}