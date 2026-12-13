
<?php

header('Content-Type: application/json; charset=utf-8');

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$host = 'localhost';
$dbname = 'dance_school';
$username = 'root';
$password = '';


function sendResponse($success, $message, $statusCode = 200) {

    http_response_code($statusCode);

    echo json_encode(
        [
            'success' => $success,
            'message' => $message
        ],
        JSON_UNESCAPED_UNICODE
    );

    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {

    sendResponse(
        false,
        'Разрешена только отправка POST-запроса.',
        405
    );
}

$fio = trim($_POST['fio'] ?? '');

$phone = trim($_POST['phone'] ?? '');

$email = trim($_POST['email'] ?? '');

$direction = trim($_POST['direction'] ?? '');

$consent = $_POST['policy'] ?? '';
$allowedDirections = [
    'Аргентинское танго',
    'Латина',
    'Фокстрот',
    'Венский вальс'
];
if (
    mb_strlen($fio, 'UTF-8') < 5 ||
    mb_strlen($fio, 'UTF-8') > 150 ||
    !preg_match('/^[А-Яа-яЁё\s-]+$/u', $fio)
) {

    sendResponse(
        false,
        'Введите корректное ФИО кириллицей.',
        400
    );
}
if (
    !preg_match(
        '/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/',
        $phone
    )
) {

    sendResponse(
        false,
        'Неверный формат номера телефона.',
        400
    );
}
if (
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    strlen($email) > 150
) {

    sendResponse(
        false,
        'Введите корректный адрес электронной почты.',
        400
    );
}
if (!in_array($direction, $allowedDirections, true)) {

    sendResponse(
        false,
        'Выберите доступное танцевальное направление.',
        400
    );
}
if ($consent !== '1') {

    sendResponse(
        false,
        'Необходимо согласие на обработку персональных данных.',
        400
    );
}
try {

    $connection = new mysqli(
        $host,
        $username,
        $password,
        $dbname
    );

    $connection->set_charset('utf8mb4');
    $statement = $connection->prepare(
        "INSERT INTO clients
        (fio, phone, email, direction, policy_consent)
        VALUES (?, ?, ?, ?, 1)"
    );

    $statement->bind_param(
        'ssss',
        $fio,
        $phone,
        $email,
        $direction
    );

    $statement->execute();

    $statement->close();

    $connection->close();

    sendResponse(
        true,
        'Ваша заявка успешно отправлена! Мы свяжемся с вами.'
    );

} catch (mysqli_sql_exception $exception) {

    error_log($exception->getMessage());

    sendResponse(
        false,
        'Не удалось сохранить заявку. Проверьте подключение к базе данных.',
        500
    );

}

?>
