import {MidiFileInfo, WindowInfo} from "@/types";

export interface PyWebviewApis {
    load_midi_file: (file_path?: string) => Promise<any>;
    start_cmd: (position?: number) => Promise<any>;
    stop_cmd: (is_sync?: boolean) => Promise<any>;
    pause_cmd: (position?: number) => Promise<any>;
    seek_cmd: (position: number, is_sync?: boolean) => Promise<any>;
    get_track_summaries: () => Promise<any[]>;
    set_programs: (programs: number[], client_ids?: string[]) => Promise<any>;
    get_programs: () => Promise<number>;
    refresh_midi_list: () => Promise<MidiFileInfo[]>;
    keydown: (key: string) => Promise<any>;
    keyup: (key: string) => Promise<any>;
    get_all_windows: () => Promise<WindowInfo[]>;
    set_target_window: (hwnd: number) => Promise<any>;
    get_target_window: () => Promise<number>;
    get_notes_by_keys: (keys: string[]) => Promise<any[]>;

    apply_strategy: (mapper_json) => Promise<any>;
    save_strategy: (name, type, mapper_json) => Promise<any>;
    get_strategy_list: (name?: string, type?: string) => Promise<any[]>
    use_strategy: (id: number) => Promise<any>;
    get_strategy: (id: number) => Promise<any>;
    change_transpose_octaves: (octaves: number) => Promise<any>;
    get_strategy_name: () => Promise<string>;

    list_rooms: () => Promise<any[]>;
    join_room: (room_id?: string) => Promise<any>;
    create_room: (room_name?: string, secret?: boolean) => Promise<any>;
    leave_room: () => Promise<any>;
    get_room: () => Promise<any>;
    set_room_file: (file_path?: string) => Promise<any>;
    refresh_remote_file: (file_hash: string) => Promise<any>;
    change_username: (username: string) => Promise<any>;
    get_username: () => Promise<string>;
}
