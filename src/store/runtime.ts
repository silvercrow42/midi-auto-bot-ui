import {defineStore} from "pinia";
import {MidiFileInfo, WindowInfo} from "@/types";

export const useRuntimeStore = defineStore('runtime', {
    state: () => ({
        currentWindow: null,
        currentFile: null,
        programs: null,
        roomInfo: null,
        totalDuration: 0,
        currentTime: 0,
        isPlaying: false,
        transposeOctaves: 0,
        clientId: null,
    }),

    getters: {
        isBandMode(state): boolean {
            return state.roomInfo != null
        },
    },

    actions: {
        setCurrentWindow(window: WindowInfo) {
            this.currentWindow = window
        },
        setCurrentFile(file: MidiFileInfo) {
            this.currentFile = file
        },
        setRoomInfo(roomInfo: any) {
            this.roomInfo = roomInfo
        },
        setTotalDuration(duration: number) {
            this.totalDuration = duration
        },
        setPrograms(programs: number[]) {
            this.programs = programs
        },
        setCurrentTime(time: number) {
            this.currentTime = time
        },
        setIsPlaying(isPlaying: boolean) {
            this.isPlaying = isPlaying
        },
        setTransposeOctaves(octaves: number) {
            this.transposeOctaves = octaves
        },
        setClientId(clientId: string) {
            this.clientId = clientId
        },
    }
})
