export function formatTime(second: number) {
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
}