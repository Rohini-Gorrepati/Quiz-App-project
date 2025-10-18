-- Database: quiz_app

CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question TEXT,
  option1 VARCHAR(255),
  option2 VARCHAR(255),
  option3 VARCHAR(255),
  option4 VARCHAR(255),
  correct_option INT
);

CREATE TABLE leaderboard (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  score INT
);

INSERT INTO questions (question, option1, option2, option3, option4, correct_option) VALUES
('What does HTML stand for?', 'HyperText Markup Language', 'HighText Machine Language', 'Hyperloop Machine Learning', 'HyperText Markdown Language', 1),
('Which company developed JavaScript?', 'Microsoft', 'Sun Microsystems', 'Netscape', 'Google', 3),
('What does CSS stand for?', 'Colorful Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 3);
