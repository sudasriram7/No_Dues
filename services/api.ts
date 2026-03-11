import { User, DueRecord } from '../types';

const API_URL = 'http://localhost:5000/api';

export const api = {
    login: async (credentials: any): Promise<User> => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || `Login failed with status: ${res.status}`);
        }
        return res.json();
    },

    getUsers: async (): Promise<User[]> => {
        const res = await fetch(`${API_URL}/auth/users`);
        return res.json();
    },

    getDues: async (): Promise<DueRecord[]> => {
        const res = await fetch(`${API_URL}/dues`);
        return res.json();
    },

    addDue: async (dueData: any): Promise<DueRecord> => {
        const res = await fetch(`${API_URL}/dues`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dueData)
        });
        return res.json();
    },

    clearDue: async (id: string): Promise<DueRecord> => {
        const res = await fetch(`${API_URL}/dues/${id}/clear`, {
            method: 'PUT'
        });
        if (!res.ok) {
            throw new Error(`Failed to clear due: ${res.status}`);
        }
        return res.json();
    }
};
