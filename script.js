const statusButton = document.querySelector('.status-button');
const resetButton = document.querySelector('.reset-button');
const statusText = document.querySelector('.status-text');
const statusPanel = document.querySelector('.status-panel');
const clickCountText = document.querySelector('.click-count');
const themeButton = document.querySelector('.theme-button');

let clickCount = 0;

statusButton.addEventListener('click', () => {
    statusText.textContent = 'Практическая работа выполнена!';
    statusPanel.classList.add('completed');

    clickCount += 1;
    clickCountText.textContent = clickCount;
    console.log(`Количество кликов: ${clickCount}`);
});

resetButton.addEventListener('click', () => {
    statusText.textContent = 'Работа ещё не отмечена как выполненная.';
    statusPanel.classList.remove('completed');
});

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});
