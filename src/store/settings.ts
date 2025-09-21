// stores/settings.ts
import {defineStore} from 'pinia'

export const useSettingsStore = defineStore('settings', {
    state: () => ({
        keyboardTheme: 'light',
    }),

    getters: {},

    actions: {

        setKeyboardTheme(theme: string) {
            this.keyboardTheme = theme
        }
    }
})
