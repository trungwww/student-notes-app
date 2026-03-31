CREATE DATABASE IF NOT EXISTS student_notes
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE student_notes;

CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO notes (title, content)
VALUES ('Ghi chu dau tien', 'Day la du lieu mau tu database');