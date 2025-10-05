import {defineStore} from "pinia";
import {MidiFileInfo, WindowInfo} from "@/types";

export const useRuntimeStore = defineStore('runtime', {
    state: () => ({
        currentWindow: null,
        currentFile: null,
        roomId: null,
    }),

    getters: {},

    actions: {
        setCurrentWindow(window: WindowInfo) {
            this.currentWindow = window
        },
        setCurrentFile(file: MidiFileInfo) {
            this.currentFile = file
        },
        setRoomId(roomId: number) {
            this.roomId = roomId
        },
    }
})
