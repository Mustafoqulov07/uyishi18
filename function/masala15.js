function formatTime(second) {
    let mm = Math.floor(second / 60);
    let ss = second % 60;

    return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

console.log(formatTime(125));