-- Create saved_chats table for Omniverse Chat Application
CREATE TABLE IF NOT EXISTS saved_chats (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    preview TEXT,
    mode VARCHAR(50),
    message_count INTEGER DEFAULT 0,
    messages JSONB NOT NULL,
    session_id VARCHAR(255),
    uploaded_files JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for user_id lookup
CREATE INDEX IF NOT EXISTS idx_saved_chats_user_id ON saved_chats(user_id);

-- Create index for date lookup
CREATE INDEX IF NOT EXISTS idx_saved_chats_date ON saved_chats(date);

-- Create index for mode lookup
CREATE INDEX IF NOT EXISTS idx_saved_chats_mode ON saved_chats(mode);

-- Create index for created_at lookup
CREATE INDEX IF NOT EXISTS idx_saved_chats_created_at ON saved_chats(created_at);
