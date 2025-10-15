// Получение элементов DOM
const form = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const output = document.getElementById('output');

// Стрелочная функция для сохранения данных в Local Storage
const saveToLocalStorage = (data) => {
    try {
        // Конвертация объекта в JSON строку и сохранение
        localStorage.setItem('userData', JSON.stringify(data));
        output.textContent = 'Данные успешно сохранены!';
    } catch (error) {
        output.textContent = `Ошибка при сохранении: ${error.message}`;
    }
};

// Стрелочная функция для загрузки данных из Local Storage
const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem('userData');
        if (data) {
            const parsedData = JSON.parse(data);
            output.innerHTML = `Имя: ${parsedData.name}<br>Email: ${parsedData.email}`;
        } else {
            output.textContent = 'Нет сохраненных данных';
        }
    } catch (error) {
        output.textContent = `Ошибка при загрузке: ${error.message}`;
    }
};

// Стрелочная функция для очистки Local Storage
const clearLocalStorage = () => {
    localStorage.removeItem('userData');
    output.textContent = 'Local Storage очищен!';
};

// Обработчик события отправки формы
form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const userData = {
        name: nameInput.value,
        email: emailInput.value
    };
    
    saveToLocalStorage(userData);
    form.reset();
});

// Обработчики событий для кнопок
loadBtn.addEventListener('click', loadFromLocalStorage);
clearBtn.addEventListener('click', clearLocalStorage);

// Демонстрация других типов событий
nameInput.addEventListener('input', (e) => {
    output.textContent = `Вы ввели: ${e.target.value}`;
});

// Обработчик события мыши
output.addEventListener('mouseover', () => {
    output.style.backgroundColor = '#f0f0f0';
});

output.addEventListener('mouseout', () => {
    output.style.backgroundColor = 'transparent';
});