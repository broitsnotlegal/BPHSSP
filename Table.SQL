CREATE TABLE study_plans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,              -- 어떤 학생의 계획인지
    day_of_week VARCHAR(10) NOT NULL,  -- mon, tue 등
    start_time TIME NOT NULL,          -- 18:00
    end_time TIME NOT NULL,            -- 19:30
    task_content TEXT NOT NULL,        -- "영어 필수 어휘..."
    is_completed BOOLEAN DEFAULT FALSE, -- 체크리스트 기능을 위한 컬럼
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);