PRAGMA foreign_keys = ON;

-- USERS
INSERT INTO users (
    id, email, username, passwordHash, createdAt
) VALUES
(
    'tester',
    'test',
    'Tester',
    '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    strftime('%s','now') * 1000
);
