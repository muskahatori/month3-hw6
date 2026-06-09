const GAME_DURATION = 15;

let clicks = 0;
let timeLeft = GAME_DURATION;
let gameActive = false;
let interval = null;
let endTimeout = null;

const clickBtn = document.getElementById('btn-click');
const clickCount = document.getElementById('click-count');
const timerDisplay = document.getElementById('timer-display');
const resultMsg = document.getElementById('result-msg');
const resultText = document.getElementById('result-text');
const restartBtn = document.getElementById('btn-restart');

const getResult = (count) => {
    if (count <= 10) {
        return { comment: 'Ты вообще нажимал? Попробуй ещё раз', emoji: '😴', color: '#888' };
    } else if (count <= 25) {
        return { comment: 'Неплохо, но можно лучше!', emoji: '🙂', color: '#f0a500' };
    } else if (count <= 40) {
        return { comment: 'Хороший результат, так держать!', emoji: '👍', color: '#4caf50' };
    } else if (count <= 60) {
        return { comment: 'Огонь! Пальцы не устали?', emoji: '🔥', color: '#ff6600' };
    } else {
        return { comment: 'ЛЕГЕНДА. Ты сломал кнопку?', emoji: '🏆', color: '#a855f7' };
    }
};

const animateCount = () => {
    clickCount.style.transform = 'scale(1.4)';
    clickCount.style.transition = 'transform 0.1s';
    setTimeout(() => {
        clickCount.style.transform = 'scale(1)';
    }, 100);
};

const shakeTimer = () => {
    timerDisplay.style.animation = 'none';
    timerDisplay.style.color = '#e53935';
    timerDisplay.style.transform = 'scale(1.3)';
    timerDisplay.style.transition = 'transform 0.2s';
    setTimeout(() => {
        timerDisplay.style.transform = 'scale(1)';
    }, 200);
};

const startGame = () => {
    clicks = 0;
    timeLeft = GAME_DURATION;
    gameActive = true;

    clickCount.textContent = '0';
    timerDisplay.textContent = GAME_DURATION;
    timerDisplay.style.color = '';
    resultMsg.style.display = 'none';
    clickBtn.disabled = false;
    clickBtn.textContent = 'Клик!';

    interval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 5) {
            shakeTimer();
        }
    }, 1000);

    endTimeout = setTimeout(() => {
        endGame();
    }, GAME_DURATION * 1000);
};

const endGame = () => {
    gameActive = false;
    clearInterval(interval);
    clearTimeout(endTimeout);
    clickBtn.disabled = true;
    timerDisplay.textContent = '0';

    const { comment, emoji, color } = getResult(clicks);

    resultMsg.style.display = 'block';
    resultMsg.style.borderLeft = `4px solid ${color}`;
    resultMsg.style.paddingLeft = '12px';
    resultText.innerHTML = `
        <span style="font-size: 2rem;">${emoji}</span><br>
        <strong>Вы набрали ${clicks} кликов!</strong><br>
        <span style="color: ${color};">${comment}</span>
    `;
};

clickBtn.addEventListener('click', () => {
    if (!gameActive) {
        startGame();
        return;
    }
    clicks++;
    clickCount.textContent = clicks;
    animateCount();
});

restartBtn.addEventListener('click', () => {
    startGame();
});