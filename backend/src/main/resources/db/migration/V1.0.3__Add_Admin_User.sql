-- Add Admin User manually to DB to ensure ID exists for audits
INSERT INTO users (email, password, roles, created_at, updated_at)
VALUES ('alvaro.noronhap076@gmail.com', 'admin123', 'admin', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;
