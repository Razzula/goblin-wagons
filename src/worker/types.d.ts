export interface User {
    id: string;

    /**
     * Email. Used for authentication.
    */
    email: string;

    /**
     * Display name used everywhere in the UI.
     */
    username: string;
}
