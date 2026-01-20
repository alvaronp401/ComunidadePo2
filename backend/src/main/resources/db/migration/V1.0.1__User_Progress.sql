-- Create Lesson Progress Table (Standardized with BIGSERIAL)
CREATE TABLE lesson_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    lesson_id VARCHAR(255) NOT NULL, 
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT uk_user_lesson UNIQUE (user_id, lesson_id)
);
