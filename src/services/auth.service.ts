import axios from "axios";
import { User, SessionResponse } from "@/types/user";
import { Role } from "@/types/user";
import { API_BASE_URL } from "@/lib/config";

const authClient = axios.create({
    baseURL: `${API_BASE_URL}/api/auth`,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export interface SignUpData {
    email: string;
    password: string;
    name: string;
    role?: Role;
}

export interface SignInData {
    email: string;
    password: string;
}

export const authService = {
    async signUp(data: SignUpData) {
        const response = await authClient.post("/sign-up/email", data);
        return response.data;
    },

    async signIn(data: SignInData) {
        const response = await authClient.post("/sign-in/email", data);
        return response.data;
    },

    async signOut() {
        const response = await authClient.post("/sign-out");
        return response.data;
    },

    async getSession(): Promise<SessionResponse | null> {
        try {
            const response = await authClient.get("/get-session");
            return response.data;
        } catch {
            return null;
        }
    },

    async getCurrentUser(): Promise<User | null> {
        const session = await this.getSession();
        return session?.user || null;
    },
};
