document.addEventListener('DOMContentLoaded', () => {
    const numbersDisplay = document.getElementById('numbers-display');
    const generateBtn = document.getElementById('generate-btn');
    const historyList = document.getElementById('history-list');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load theme from local storage
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });

    const generateLottoNumbers = () => {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    };

    const getColorForNumber = (number) => {
        if (number <= 10) return '#f9c10a'; // Yellow
        if (number <= 20) return '#3498db'; // Blue
        if (number <= 30) return '#e74c3c'; // Red
        if (number <= 40) return '#9b59b6'; // Purple
        return '#2ecc71'; // Green
    };

    const displayNumbers = (numbers) => {
        numbersDisplay.innerHTML = '';
        numbers.forEach(number => {
            const circle = document.createElement('div');
            circle.className = 'number-circle';
            circle.textContent = number;
            circle.style.backgroundColor = getColorForNumber(number);
            numbersDisplay.appendChild(circle);
        });
    };

    const addToHistory = (numbers) => {
        const historyItem = document.createElement('li');
        historyItem.className = 'history-item';

        const timeStamp = new Date().toLocaleTimeString('ko-KR');
        const timeEl = document.createElement('span');
        timeEl.textContent = timeStamp;

        const numbersEl = document.createElement('div');
        numbersEl.className = 'history-numbers';

        numbers.forEach(number => {
            const smallCircle = document.createElement('div');
            smallCircle.className = 'number-circle-small';
            smallCircle.textContent = number;
            smallCircle.style.backgroundColor = getColorForNumber(number);
            numbersEl.appendChild(smallCircle);
        });
        
        historyItem.appendChild(timeEl);
        historyItem.appendChild(numbersEl);

        historyList.prepend(historyItem);
    };

    generateBtn.addEventListener('click', () => {
        const newNumbers = generateLottoNumbers();
        displayNumbers(newNumbers);
        addToHistory(newNumbers);
    });

    // Initial generation
    const initialNumbers = generateLottoNumbers();
    displayNumbers(initialNumbers);
    addToHistory(initialNumbers);
});
