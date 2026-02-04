USE hr_ai_system;

-- Insert 40 Candidates
INSERT INTO candidates (name, experience, skills) VALUES
('Aarav Patel', 5, 'Leadership, Crisis Handling, Sustainability'),
('Meera Nair', 3, 'Team Motivation, Communication, HR Analytics'),
('Rahul Verma', 7, 'Operations, Risk Management, Strategy'),
('Sneha Iyer', 4, 'Sustainability, ESG, Corporate Policy'),
('Arjun Singh', 6, 'Leadership, Training, Mentorship'),
('Kavya Rao', 2, 'Recruitment, Communication, Engagement'),
('Rohit Sharma', 8, 'Crisis Response, Business Continuity'),
('Ananya Das', 5, 'Team Building, Culture Development'),
('Vikram Malhotra', 9, 'Corporate Strategy, Leadership'),
('Neha Kapoor', 3, 'Sustainability Reporting, Research'),

('Aditya Jain', 6, 'Operations, Decision Making'),
('Pooja Mehta', 4, 'HR Compliance, Communication'),
('Suresh Kumar', 10, 'Risk Analysis, Crisis Planning'),
('Divya Patel', 2, 'Employee Engagement, HR Tools'),
('Amit Shah', 7, 'Business Strategy, Leadership'),
('Rina Bose', 5, 'CSR, Sustainability'),
('Karan Malhotra', 8, 'Team Motivation, Training'),
('Isha Gupta', 3, 'Recruitment, Interviewing'),
('Nitin Agarwal', 9, 'Crisis Management, Planning'),
('Shalini Verma', 4, 'HR Operations, Reporting'),

('Yash Khanna', 6, 'Leadership, Sustainability'),
('Simran Kaur', 3, 'Motivation, Team Engagement'),
('Ravi Menon', 7, 'Business Continuity'),
('Priya Malhotra', 5, 'Training, HR Development'),
('Aakash Patel', 8, 'Crisis Leadership'),
('Bhavya Jain', 2, 'Recruitment Support'),
('Harish Rao', 9, 'Operations Strategy'),
('Nandini Iyer', 4, 'Sustainability Research'),
('Sahil Khan', 6, 'People Management'),
('Monica Dsouza', 5, 'Corporate Communication'),

('Deepak Yadav', 7, 'Leadership Coaching'),
('Tina Fernandes', 3, 'Engagement Strategy'),
('Rajiv Bansal', 10, 'Risk Leadership'),
('Pallavi Mishra', 2, 'HR Systems'),
('Farhan Ali', 6, 'Motivational Training'),
('Lakshmi Narayan', 8, 'Sustainability Policy'),
('Om Prakash', 9, 'Crisis Operations'),
('Ayesha Khan', 4, 'Team Leadership'),
('Kunal Verma', 7, 'Strategy & Planning'),
('Shreya Sen', 5, 'People Development');

-- Insert AI Evaluations (Auto Triggers Ranking)
INSERT INTO evaluations (candidate_id, crisis_score, sustainability_score, motivation_score)
SELECT id,
       FLOOR(RAND() * 40) + 60,
       FLOOR(RAND() * 40) + 60,
       FLOOR(RAND() * 40) + 60
FROM candidates;
