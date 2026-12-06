-- github users sign in without a password
ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;

-- private github emails come back empty, so email can be blank too
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;

-- links an account to a github user, unique so one github login = one account
ALTER TABLE users ADD COLUMN github_id VARCHAR(50) UNIQUE;
