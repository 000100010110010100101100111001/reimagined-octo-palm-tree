const history = window.roseGrowth || [];
const garden = document.getElementById("garden");
const timeline = document.getElementById("timeline");

const maximum = Math.max(history.length, 1);

let frame = maximum;
let daylight = false;
let timer = null;

timeline.max = maximum;
timeline.value = maximum;

const width = 100;
const height = 33;

function draw() {
    const grid = Array.from(
        { length: height },
        () => Array(width).fill(" ")
    );

    function put(x, y, char) {
        if (x >= 0 && x < width && y >= 0 && y < height) {
            grid[y][x] = char;
        }
    }

    function stamp(x, y, lines) {
        lines.forEach((line, row) => {
            [...line].forEach((char, col) => {
                if (char !== " ") {
                    put(x + col, y + row, char);
                }
            });
        });
    }

    let seed = 1827;

    function random() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    }

    for (let i = 0; i < 34; i++) {
        put(
            Math.floor(random() * width),
            Math.floor(random() * 10),
            daylight ? "." : (i % 4 === 0 ? "*" : ".")
        );
    }

    if (daylight) {
        stamp(77, 2, [
            "   \\ | /",
            "  -- O --",
            "   / | \\"
        ]);
    } else {
        stamp(77, 2, [
            "   _..._",
            " .'     .",
            "/    .---'",
            "|   /",
            "\\   \\___",
            " '.___.'"
        ]);
    }

    const progress = frame / maximum;

    const positions = [
        6, 14, 22, 30, 38, 46,
        54, 62, 70, 78, 86, 94
    ];

    const flowers = Math.floor(progress * positions.length);

    for (let i = 0; i < flowers; i++) {
        const x = positions[i];
        const top = 11 + Math.floor(random() * 7);
        const bottom = 27 + i % 3;

        for (let y = top + 5; y <= bottom; y++) {
            put(x, y, "|");
        }

        stamp(x - 4, bottom - 5, [
            "\\   |   /",
            " \\  |  /",
            "  \\ | /",
            "   \\|/"
        ]);

        if (progress > 0.35) {
            stamp(x - 4, top, [
                " .-~~-.",
                "/ .--. \\",
                "| ( @ ) |",
                "\\ '--' /",
                " '-..-'"
            ]);
        } else {
            stamp(x - 1, top + 2, [
                ".-.",
                "(_)",
                " |"
            ]);
        }
    }

    for (let x = 0; x < width; x++) {
        put(x, 30, "_");

        if (random() > 0.7) {
            put(x, 29, iGrass(x));
        }

        if (random() > 0.75) {
            put(x, 31, ".");
        }
    }

    if (progress > 0.75) {
        stamp(22, 8, ["\\( )/", " /V\\"]);
        stamp(58, 6, ["\\( )/", " /V\\"]);
    }

    garden.textContent = grid.map(row => row.join("")).join("\n");

    document.getElementById("frame").textContent =
        `Growth frame ${frame} / ${maximum}`;

    document.getElementById("status").textContent =
        frame === 0 ? "Sleeping beneath the soil" :
        progress < 0.35 ? "Little buds" :
        progress < 0.75 ? "Beginning to bloom" :
        "In full bloom";
}

function iGrass(x) {
    return ["'", ",", "|", "/"][x % 4];
}

timeline.addEventListener("input", () => {
    frame = Number(timeline.value);
    draw();
});

document.getElementById("theme").addEventListener("click", () => {
    daylight = !daylight;
    document.body.classList.toggle("day", daylight);
    draw();
});

document.getElementById("reset").addEventListener("click", () => {
    frame = maximum;
    timeline.value = frame;
    draw();
});

document.getElementById("play").addEventListener("click", () => {
    if (timer) {
        clearInterval(timer);
        timer = null;
        return;
    }

    frame = 0;

    timer = setInterval(() => {
        frame = Math.min(
            maximum,
            frame + Math.max(1, Math.ceil(maximum / 100))
        );

        timeline.value = frame;
        draw();

        if (frame >= maximum) {
            clearInterval(timer);
            timer = null;
        }
    }, 70);
});

draw();

