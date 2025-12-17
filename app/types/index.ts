/**
 * Represents the structure of a User object throughout the application.
 */
export interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    fullName?: string;
    avatar?: string;
    userType?: string;
    emailVerified?: boolean;
    phoneVerified?: boolean;
    profileCompleted?: boolean;
    roles?: string[];
}