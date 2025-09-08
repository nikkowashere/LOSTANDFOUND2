export interface Item {
    id: string;
    name: string;
    description: string;
    status: 'lost' | 'found';
    owner: string; // User ID or username of the owner
    dateReported: Date;
    location: string;
}