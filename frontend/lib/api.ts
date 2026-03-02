// lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export const fetchWithAuth = async (endpoint: string, options: RequestInit = {}) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

    const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `API Error: ${response.status}`);
    }

    return response.json();
};

export const api = {
    login: async (username: string, password: string) => {
        // Standard OAuth2 form submission requires URLSearchParams
        const formData = new URLSearchParams();
        formData.append("username", username);
        formData.append("password", password);

        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Invalid credentials");
        }

        const data = await response.json();
        if (typeof window !== "undefined") {
            localStorage.setItem("access_token", data.access_token);
        }
        return data;
    },

    register: async (email: string, password: string, role: string = "CUSTOMER") => {
        return fetchWithAuth("/auth/register", {
            method: "POST",
            body: JSON.stringify({ email, password, role })
        });
    },

    logout: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("access_token");
        }
    },

    getProjects: async () => {
        return fetchWithAuth("/projects");
    },

    createProject: async (title: string) => {
        return fetchWithAuth("/projects", {
            method: "POST",
            body: JSON.stringify({ title })
        });
    }
};
