// Инициализация Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand();
tg.enableClosingConfirmation();

// Применяем тему Telegram
document.body.style.backgroundColor = tg.themeParams.bg_color || '#0a0e27';

// Состояние приложения
let state = {
    gender: null,
    exercise: null,
    count: null
};

// Элементы
const sections = {
    gender: document.getElementById('genderSection'),
    categories: document.getElementById('categoriesSection'),
    exercises: document.getElementById('exercisesSection'),
    count: document.getElementById('countSection'),
    result: document.getElementById('resultSection')
};

// Функция показа секции
function showSection(sectionName) {
    Object.values(sections).forEach(section => section.classList.add('hidden'));
    sections[sectionName].classList.remove('hidden');
}

// Шаблоны RP
const rpTemplates = {
    pushups: {
        male: [
            '/me быстро начал делать отжимания.',
            '/do Количество: {count}',
            '/todo Продолжая упражнение : Нужно держать темп.',
            '/me продолжает выполнять упражнение сохраняя темп.',
            '/do Видно напряжение в мышцах.',
            '/todo Сделав ещё несколько повторений : Осталось совсем немного.',
            '/me тяжело выдохнул продолжая упражнение.',
            '/todo Поднявшись после упражнения : Это была хорошая нагрузка.',
            '/me закончил выполнять отжимания.'
        ],
        female: [
            '/me быстро начала делать отжимания.',
            '/do Количество: {count}',
            '/todo Продолжая упражнение : Нужно держать темп.',
            '/me продолжает выполнять упражнение сохраняя темп.',
            '/do Видно напряжение в мышцах.',
            '/todo Сделав ещё несколько повторений : Осталось совсем немного.',
            '/me тяжело выдохнула продолжая упражнение.',
            '/todo Поднявшись после упражнения : Это была хорошая нагрузка.',
            '/me закончила выполнять отжимания.'
        ]
    },
    pullups: {
        male: [
            '/me подошёл к турнику и начал подтягиваться.',
            '/do Количество: {count}',
            '/todo Продолжая подтягивания : Нужно дотянуть до конца.',
            '/me продолжает подтягивания уверенным темпом.',
            '/do Хват на турнике остаётся крепким.',
            '/todo Сделав ещё несколько подтягиваний : Руки уже забиваются.',
            '/me сделал глубокий вдох продолжая тренировку.',
            '/todo Спрыгнув с турника : Это было тяжело.',
            '/me закончил выполнять подтягивания.'
        ],
        female: [
            '/me подошла к турнику и начала подтягиваться.',
            '/do Количество: {count}',
            '/todo Продолжая подтягивания : Нужно дотянуть до конца.',
            '/me продолжает подтягивания уверенным темпом.',
            '/do Хват на турнике остаётся крепким.',
            '/todo Сделав ещё несколько подтягиваний : Руки уже забиваются.',
            '/me сделала глубокий вдох продолжая тренировку.',
            '/todo Спрыгнув с турника : Это было тяжело.',
            '/me закончила выполнять подтягивания.'
        ]
    },
    squats: {
        male: [
            '/me начал выполнять приседания.',
            '/do Количество: {count}',
            '/todo Продолжая упражнение : Нельзя сбавлять темп.',
            '/me продолжает выполнять упражнение не сбавляя темп.',
            '/do Дыхание стало тяжелее.',
            '/todo Сделав ещё несколько приседаний : Ноги уже начинают гореть.',
            '/me выпрямился переводя дыхание.',
            '/todo Закончив упражнение : Нагрузка ощущается отлично.',
            '/me закончил выполнять приседания.'
        ],
        female: [
            '/me начала выполнять приседания.',
            '/do Количество: {count}',
            '/todo Продолжая упражнение : Нельзя сбавлять темп.',
            '/me продолжает выполнять упражнение не сбавляя темп.',
            '/do Дыхание стало тяжелее.',
            '/todo Сделав ещё несколько приседаний : Ноги уже начинают гореть.',
            '/me выпрямилась переводя дыхание.',
            '/todo Закончив упражнение : Нагрузка ощущается отлично.',
            '/me закончила выполнять приседания.'
        ]
    }
};

// Генерация RP
function generateRP() {
    const template = rpTemplates[state.exercise][state.gender];
    return template.map(line => line.replace('{count}', state.count)).join('\n');
}

// Обработчики выбора пола
document.querySelectorAll('.btn-gender').forEach(btn => {
    btn.addEventListener('click', () => {
        state.gender = btn.dataset.gender;
        tg.HapticFeedback.impactOccurred('medium');
        showSection('categories');
    });
});

// Обработчики категорий
document.querySelectorAll('.btn-category:not(.disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
        tg.HapticFeedback.impactOccurred('medium');
        showSection('exercises');
    });
});

// Обработчики упражнений
document.querySelectorAll('.btn-exercise').forEach(btn => {
    btn.addEventListener('click', () => {
        state.exercise = btn.dataset.exercise;
        tg.HapticFeedback.impactOccurred('medium');
        showSection('count');
        document.getElementById('countInput').focus();
    });
});

// Генерация RP
document.getElementById('generateBtn').addEventListener('click', () => {
    const count = parseInt(document.getElementById('countInput').value);
    
    if (!count || count <= 0) {
        tg.showAlert('❌ Введи корректное число!');
        return;
    }
    
    state.count = count;
    const rpText = generateRP();
    
    document.getElementById('resultBox').textContent = rpText;
    tg.HapticFeedback.notificationOccurred('success');
    showSection('result');
});

// Копирование
document.getElementById('copyBtn').addEventListener('click', () => {
    const text = document.getElementById('resultBox').textContent;
    navigator.clipboard.writeText(text).then(() => {
        tg.showPopup({
            title: '✅ Успешно',
            message: 'RP скопирована в буфер обмена!',
            buttons: [{type: 'ok'}]
        });
        tg.HapticFeedback.notificationOccurred('success');
    });
});

// Отправка в чат
document.getElementById('sendBtn').addEventListener('click', () => {
    const text = document.getElementById('resultBox').textContent;
    tg.sendData(text);
    tg.close();
});

// Кнопки назад
document.getElementById('backToCategories').addEventListener('click', () => {
    tg.HapticFeedback.impactOccurred('light');
    showSection('categories');
});

document.getElementById('backToExercises').addEventListener('click', () => {
    tg.HapticFeedback.impactOccurred('light');
    showSection('exercises');
});

document.getElementById('backToCount').addEventListener('click', () => {
    tg.HapticFeedback.impactOccurred('light');
    showSection('count');
});

// Enter для генерации
document.getElementById('countInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('generateBtn').click();
    }
});

console.log('🌃 RPM Helper WebApp загружен!');
