-- Create Database
CREATE DATABASE IF NOT EXISTS hr_ai_system;
USE hr_ai_system;

-- Candidates Table
CREATE TABLE candidates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  experience INT NOT NULL,
  skills TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluations Table
CREATE TABLE evaluations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  candidate_id INT NOT NULL,
  crisis_score INT CHECK (crisis_score BETWEEN 0 AND 100),
  sustainability_score INT CHECK (sustainability_score BETWEEN 0 AND 100),
  motivation_score INT CHECK (motivation_score BETWEEN 0 AND 100),
  evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (candidate_id) REFERENCES candidates(id)
);

-- Rankings Table
CREATE TABLE rankings (
  candidate_id INT PRIMARY KEY,
  total_score INT NOT NULL,
  rank_position INT NOT NULL,

  FOREIGN KEY (candidate_id) REFERENCES candidates(id)
);

-- Indexes for Performance
CREATE INDEX idx_candidate_name ON candidates(name);
CREATE INDEX idx_total_score ON rankings(total_score);

-- Trigger: Auto-update rankings after evaluation insert
DELIMITER //

CREATE TRIGGER update_ranking_after_eval
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
  DECLARE total INT;

  SET total = NEW.crisis_score
            + NEW.sustainability_score
            + NEW.motivation_score;

  INSERT INTO rankings (candidate_id, total_score, rank_position)
  VALUES (NEW.candidate_id, total, 0)
  ON DUPLICATE KEY UPDATE total_score = total;

  SET @rank = 0;
  UPDATE rankings r
  JOIN (
    SELECT candidate_id, (@rank := @rank + 1) AS new_rank
    FROM rankings
    ORDER BY total_score DESC
  ) ranked
  ON r.candidate_id = ranked.candidate_id
  SET r.rank_position = ranked.new_rank;
END;
//

DELIMITER ;
