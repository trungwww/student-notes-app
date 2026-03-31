CREATE DATABASE IF NOT EXISTS student_notes;
USE student_notes;

CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notes (title, content)
VALUES ('Ghi chú đầu tiên', 'Đây là dữ liệu mẫu từ database');
