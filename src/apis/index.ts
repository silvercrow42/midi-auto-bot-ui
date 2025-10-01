import {MidiFileInfo, WindowInfo} from "@/types";

export interface PyWebviewApis {
    load_midi_file: (file_path?: string) => Promise<any>;
    start_playback: () => Promise<any>;
    stop_playback: () => Promise<any>;
    pause_playback: () => Promise<any>;
    seek_playback: (position: number) => Promise<any>;
    get_track_summaries: () => Promise<any[]>;
    set_channel: (channels: number) => Promise<any>;
    get_channel: () => Promise<number>;
    refresh_midi_list: () => Promise<MidiFileInfo[]>;
    keydown: (key: string) => Promise<any>;
    keyup: (key: string) => Promise<any>;
    get_key_map: (key: string) => Promise<any>;
    set_key_map: (key: string, notes: any[]) => Promise<any>;
    get_all_windows: () => Promise<WindowInfo[]>;
    set_target_window: (hwnd: number) => Promise<any>;
    get_notes_by_keys: (keys: string[]) => Promise<any[]>;
    apply_strategies: (mapping_matrix: any[][], level: number, octave: number, ratio: number) => Promise<any>;
    get_mapping_matrix: () => Promise<any[][]>
    get_remapping_matrix: () => Promise<any[][]>
}
