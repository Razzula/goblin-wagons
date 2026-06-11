import { User } from './types';

export interface UserEntry extends User {
    /**
     * Hashed password (never store plain text passwords)
     * Null for non-auth users or placeholders
    */
    passwordHash: string;

    /**
     * Unix timestamp (milliseconds)
     */
    createdAt: number;
}
