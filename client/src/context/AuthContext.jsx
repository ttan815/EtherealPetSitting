// Provides shared auth context state to the React application.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getCurrentSession, loginAccount } from "../services/auth/auth-service";
import { LOGIN_SESSION_URL } from "../constants/shared/api";
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext()
/**
 * Provides the current authentication session to descendant components.
 * @param {{children: import("react").ReactNode}} props - The provider's React children.
 * @returns {JSX.Element} The authentication context provider.
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const refreshSession = useCallback(async () => {
        try {
            const sessionUser = await getCurrentSession()
            setUser(sessionUser)
            return Boolean(sessionUser)
        } catch {
            setUser(null)
            return false
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let active = true
        getCurrentSession()
            .then((sessionUser) => {
                if (active) setUser(sessionUser)
            })
            .catch(() => {
                if (active) setUser(null)
            })
            .finally(() => {
                if (active) setLoading(false)
            })
        return () => { active = false }
    }, [refreshSession])

    async function login(credentials) {
        const result = await loginAccount(credentials)
        if (result.ok) {
            const sessionUser = await refreshSession()
            return { ...result, user: sessionUser }
        }
        return result
    }

    async function logout() {
        // Logout endpoint is added alongside the cookie-backed session flow.
        const result = await fetch(`${LOGIN_SESSION_URL}/logout`, {
            method: "POST",
            credentials: "include",
        })
        if (result.ok) setUser(null)
        return result.ok
    }
    return (
        <AuthContext.Provider value={{ user, refreshSession, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}
/**
 * Reads the current authentication context, including its user and session refresh function.
 * @returns {{user: Object|null, refreshSession: Function, loading: boolean}} The authentication context value.
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);