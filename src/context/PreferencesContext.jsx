
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react'

const PreferencesContext = createContext(null)

const STORAGE_KEY = 'rwanda-explorer-preferences'

const getSavedPreferences = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)

        if (saved) {
            const parsed = JSON.parse(saved)

            return {
                theme: parsed.theme === 'dark' ? 'dark' : 'light',
                currency: parsed.currency === 'USD' ? 'USD' : 'RWF',
            }
        }
    } catch {
        // Use default preferences.
    }

    return {
        theme: 'light',
        currency: 'RWF',
    }
}

export function PreferencesProvider({ children }) {
    const [preferences, setPreferences] = useState(
        getSavedPreferences
    )

    const toggleTheme = () => {
        setPreferences((previous) => ({
            ...previous,
            theme: previous.theme === 'light' ? 'dark' : 'light',
        }))
    }

    const setCurrency = (currency) => {
        if (!['RWF', 'USD'].includes(currency)) return

        setPreferences((previous) => ({
            ...previous,
            currency,
        }))
    }

    useEffect(() => {
        document.documentElement.dataset.theme = preferences.theme

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            )
        } catch {
            // Persistence is optional.
        }
    }, [preferences])

    const value = useMemo(
        () => ({
            theme: preferences.theme,
            currency: preferences.currency,
            toggleTheme,
            setCurrency,
        }),
        [preferences]
    )

    return (
        <PreferencesContext.Provider value={value}>
            {children}
        </PreferencesContext.Provider>
    )
}

export function usePreferences() {
    const context = useContext(PreferencesContext)

    if (!context) {
        throw new Error(
            'usePreferences must be used within PreferencesProvider'
        )
    }

    return context
}
