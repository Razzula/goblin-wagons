PRAGMA foreign_keys = ON;

CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE,
    username TEXT UNIQUE,
    passwordHash TEXT NOT NULL,
    createdAt INTEGER NOT NULL
);
