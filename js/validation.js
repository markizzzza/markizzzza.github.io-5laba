
document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('booking-form');

    if (!form) {
        return;
    }

    const fio = document.getElementById('fio');
    const phone = document.getElementById('phone');
    const email = document.getElementById('email');
    const direction = document.getElementById('direction');
    const policy = document.getElementById('policy');

    const successMessage =
        document.getElementById('success-message');

    const submitButton =
        form.querySelector('button[type="submit"]');
    const fioRegex = /^[А-Яа-яЁё\s-]+$/;

    const phoneRegex =
        /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    phone.addEventListener('input', function () {

        let digits = this.value.replace(/\D/g, '');

        if (digits.startsWith('7') ||
            digits.startsWith('8')) {
            digits = digits.slice(1);
        }

        digits = digits.slice(0, 10);

        let formatted = '+7';

        if (digits.length > 0) {
            formatted += '(' + digits.slice(0, 3);
        }

        if (digits.length >= 3) {
            formatted += ')';
        }

        if (digits.length > 3) {
            formatted += '-' + digits.slice(3, 6);
        }

        if (digits.length > 6) {
            formatted += '-' + digits.slice(6, 8);
        }

        if (digits.length > 8) {
            formatted += '-' + digits.slice(8, 10);
        }

        this.value = formatted;
    });
    function showError(id, message) {

        const errorElement = document.getElementById(id);

        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    function clearErrors() {

        document.querySelectorAll('.error-msg').forEach(
            function (element) {
                element.textContent = '';
            }
        );

        document.querySelectorAll('.input-error').forEach(
            function (element) {
                element.classList.remove('input-error');
            }
        );

        successMessage.textContent = '';
    }

    function validateForm() {

        let valid = true;

        const fioValue = fio.value.trim();
        const phoneValue = phone.value.trim();
        const emailValue = email.value.trim();

        if (
            fioValue.length < 5 ||
            !fioRegex.test(fioValue)
        ) {
            showError(
                'error-fio',
                'Введите корректное ФИО кириллицей.'
            );

            fio.classList.add('input-error');
            valid = false;
        }

        if (!phoneRegex.test(phoneValue)) {

            showError(
                'error-phone',
                'Введите телефон в формате +7(999)-123-45-67.'
            );

            phone.classList.add('input-error');
            valid = false;
        }

        if (!emailRegex.test(emailValue)) {

            showError(
                'error-email',
                'Введите корректный адрес электронной почты.'
            );

            email.classList.add('input-error');
            valid = false;
        }

        if (!direction.value) {

            showError(
                'error-direction',
                'Выберите танцевальное направление.'
            );

            direction.classList.add('input-error');
            valid = false;
        }

        if (!policy.checked) {

            showError(
                'error-policy',
                'Необходимо согласиться с обработкой данных.'
            );

            valid = false;
        }

        return valid;
    }
    form.addEventListener('submit', async function (event) {

        event.preventDefault();

        clearErrors();

        if (!validateForm()) {
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = 'Отправка...';

        try {

            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || 'Не удалось отправить заявку.'
                );
            }

            successMessage.style.color = '#159B84';
            successMessage.textContent = result.message;

            form.reset();

        } catch (error) {

            successMessage.style.color = '#DC4D55';

            successMessage.textContent =
                error.message ||
                'Ошибка соединения с сервером.';

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = 'Отправить заявку';

        }

    });

});
