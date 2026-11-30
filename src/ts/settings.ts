export function startGame(): void {
    const startBtn = document.getElementById('startGameBtn');
    startBtn?.addEventListener('click', handleStartClick);
}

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

function saveSettings(theme: HTMLInputElement, player: HTMLInputElement, boardSize: HTMLInputElement): void {
    localStorage.setItem('theme', theme.value);
    localStorage.setItem('player', player.value);
    localStorage.setItem('boardSize', boardSize.value);
}