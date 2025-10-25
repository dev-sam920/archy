// Change this to match your backend URL
const API_URL = 'http://localhost:5000/api';

class AuthService {
    async login(email, password) {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            if (data.token) {
                localStorage.setItem('user', JSON.stringify(data));
            }
            return data;
        } catch (error) {
            throw error;
        }
    }

    async signup(name, email, password) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const userData = { 
                    name, 
                    email, 
                    password, // Store password for demo purposes only
                    token: `demo-${Date.now()}` 
                };
                localStorage.setItem('user', JSON.stringify(userData));
                resolve(userData);
            }, 1000);
        });
    }

    logout() {
        localStorage.removeItem('user');
    }

    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    isAuthenticated() {
        return !!this.getCurrentUser();
    }
}

export default new AuthService();