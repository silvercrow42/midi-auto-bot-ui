import {MidiFileInfo} from "@/types";

export interface PyWebviewApis {
    load_midi_file: (file_path?: string) => Promise<any>;
    start_playback: () => Promise<any>;
    stop_playback: () => Promise<any>;
    pause_playback: () => Promise<any>;
    seek_playback: (position: number) => Promise<any>;
    get_track_summaries: () => Promise<any[]>;
    set_channels: (channels: number[]) => Promise<any>;
    get_channels: () => Promise<number[]>;
    refresh_midi_list: () => Promise<MidiFileInfo[]>;
    keydown: (key: string) => Promise<any>;
    keyup: (key: string) => Promise<any>;
}