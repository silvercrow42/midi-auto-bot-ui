import {HAS_NO_TEN} from "@/constants";

export const formatTime = (second: number) => {
    let m = parseInt(String(second / 60));
    let s = parseInt(String(second % 60));
    let formatTime = "";
    if (second == 0) {
        return "0'00''";
    }
    if (m == 0) {
        if (s >= 10) {
            formatTime = "0'" + s + "''";
        } else {
            formatTime = "0'0" + s + "''";
        }
    } else {
        if (s >= 10) {
            formatTime = m + "'" + s + "''";
        } else {
            formatTime = m + "'0" + s + "''";
        }
    }
    return formatTime;
};

export const isEmpty = value => {
    // 检查 null 和 undefined
    if (value == null) return true;

    // 检查空字符串
    if (typeof value === 'string') return value.trim().length === 0;

    // 检查空数组
    if (Array.isArray(value)) return value.length === 0;

    // 检查空对象
    if (typeof value === 'object') return Object.keys(value).length === 0;

    return false;
};

const noteWithOctaveRegex = /^(C|C#|D|D#|E|F|F#|G|G#|A|A#|B)([0-9]|10)$/;

export function isValidNoteWithOctave(input: string): boolean {
    // 基本格式检查
    if (!noteWithOctaveRegex.test(input)) {
        return false;
    }

    // 特殊规则检查：当octave为10时，note不能是'G#', 'A', 'A#', 'B'
    const match = input.match(noteWithOctaveRegex);
    if (match) {
        const note = match[1];
        const octave = parseInt(match[2]);

        if (octave === 10 && HAS_NO_TEN.has(note)) {
            return false;
        }
    }

    return true;
}

function splitNoteAndOctave(input: string): { note: string; octave: number } | null {
    if (!isValidNoteWithOctave(input)) {
        return null;
    }

    const match = input.match(noteWithOctaveRegex);
    if (match) {
        return {
            note: match[1],
            octave: parseInt(match[2])
        };
    }

    return null;
}