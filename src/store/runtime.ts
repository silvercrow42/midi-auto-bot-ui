import {defineStore} from "pinia";
import {MidiFileInfo, WindowInfo} from "@/types";

export const useRuntimeStore = defineStore('runtime', {
    state: () => ({
        currentWindow: null,
        currentFile: null,
        channel: 0,
        roomId: null,
        totalDuration: 0,
        currentTime: 0,
        isPlaying: false,
    }),

    getters: {
        isBandMode(state): boolean {
            console.log(state.roomId)
            return state.roomId != null
        },
    },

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
        setTotalDuration(duration: number) {
            this.totalDuration = duration
        },
        setChannel(channel: number) {
            this.channel = channel
        },
        setCurrentTime(time: number) {
            this.currentTime = time
        },
        setIsPlaying(isPlaying: boolean) {
            console.log(isPlaying)
            this.isPlaying = isPlaying
        },
    }
})
