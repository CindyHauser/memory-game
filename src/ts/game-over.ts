export function finishGame(blueScore: number, orangeScore: number): void {
    localStorage.setItem('blueScore', blueScore.toString());
    localStorage.setItem('orangeScore', orangeScore.toString());
    setTimeout((): void => {
        window.location.href = './game-over.html';
    }, 1500);
}

export function initGameOverPage(): void {
    const blueScore: string | null = localStorage.getItem('blueScore');
    const orangeScore: string | null = localStorage.getItem('orangeScore');
    const blueScoreElement: HTMLElement | null = document.getElementById('gameOverScoreBlue');
    const orangeScoreElement: HTMLElement | null = document.getElementById('gameOverScoreOrange');
    if (!blueScoreElement || !orangeScoreElement) return;
    blueScoreElement.textContent = blueScore;
    orangeScoreElement.textContent = orangeScore;
}