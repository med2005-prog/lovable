
// Hash for 'admin123'
const ADMIN_PASSWORD_HASH = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';

// Convert string to hex hash
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export const checkPassword = async (password) => {
    try {
        const hash = await sha256(password);
        return hash === ADMIN_PASSWORD_HASH;
    } catch (error) {
        console.error('Password verification failed:', error);
        return false;
    }
};

export const loginUser = () => {
    sessionStorage.setItem('isAdminAuthenticated', 'true');
    sessionStorage.setItem('loginTimestamp', Date.now().toString());
};

export const logoutUser = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    sessionStorage.removeItem('loginTimestamp');
};

export const isUserAuthenticated = () => {
    const isAuthenticated = sessionStorage.getItem('isAdminAuthenticated') === 'true';
    const loginTimestamp = sessionStorage.getItem('loginTimestamp');
    
    // Optional: Session expiry (e.g., 24 hours)
    if (isAuthenticated && loginTimestamp) {
        const now = Date.now();
        const twentyFourHours = 24 * 60 * 60 * 1000;
        if (now - parseInt(loginTimestamp) > twentyFourHours) {
            logoutUser();
            return false;
        }
        return true;
    }
    
    return false;
};
