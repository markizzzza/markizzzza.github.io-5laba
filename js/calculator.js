
document.addEventListener('DOMContentLoaded', function () {
    const prices = {
        tango: {
            beginner: 800,
            basic: 900,
            advanced: 1000
        },

        latina: {
            beginner: 625,
            basic: 700,
            advanced: 780
        },

        foxtrot: {
            beginner: 400,
            basic: 480,
            advanced: 600
        },

        waltz: {
            beginner: 900,
            basic: 950,
            advanced: 1200
        }
    };
    const serviceSelect =
        document.getElementById('calc-service');

    const levelSelect =
        document.getElementById('calc-level');

    const lessonsInput =
        document.getElementById('calc-lessons');

    const resultElement =
        document.getElementById('calc-result');

    const errorElement =
        document.getElementById('calc-error');
    if (
        !serviceSelect ||
        !levelSelect ||
        !lessonsInput ||
        !resultElement ||
        !errorElement
    ) {
        return;
    }
    function calculate() {

        const service = serviceSelect.value;
        const level = levelSelect.value;
        const lessons = Number(lessonsInput.value);
        if (!prices[service]) {
            errorElement.textContent =
                'Выберите правильное направление.';
            resultElement.textContent = '—';
            return;
        }
        if (!prices[service][level]) {
            errorElement.textContent =
                'Выберите уровень подготовки.';
            resultElement.textContent = '—';
            return;
        }
        if (
            !Number.isInteger(lessons) ||
            lessons < 6 ||
            lessons > 14
        ) {
            errorElement.textContent =
                'Количество занятий должно быть от 6 до 14.';

            resultElement.textContent = '—';
            return;
        }
        const pricePerLesson = prices[service][level];
        const totalPrice = pricePerLesson * lessons;


        resultElement.textContent =
            totalPrice.toLocaleString('ru-RU');

        errorElement.textContent = '';
    }


    serviceSelect.addEventListener('change', calculate);


    levelSelect.addEventListener('change', calculate);


    lessonsInput.addEventListener('input', calculate);

    calculate();

});
