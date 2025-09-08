// This file defines TypeScript interfaces for the application, including types for items and users.

export interface Item {
    id: string;
    name: string;
    description: string;
    status: 'lost' | 'found';
    owner: string; // User ID of the owner
    createdAt: Date;
    updatedAt: Date;
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string; // In a real application, this should be hashed
    createdAt: Date;
    updatedAt: Date;
}