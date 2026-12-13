
CREATE DATABASE IF NOT EXISTS dance_school
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE dance_school;
CREATE TABLE IF NOT EXISTS clients (
    id INT AUTO_INCREMENT PRIMARY KEY,

    fio VARCHAR(150) NOT NULL,

    phone VARCHAR(20) NOT NULL,

    email VARCHAR(150) NOT NULL,

    direction ENUM(
        'Аргентинское танго',
        'Латина',
        'Фокстрот',
        'Венский вальс'
    ) NOT NULL,

    policy_consent TINYINT(1) NOT NULL DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
