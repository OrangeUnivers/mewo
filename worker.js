let frame = 0;
let files = [
    "mewo1.ico",
    "mewo2.ico"
]

// Function to send the count every second
function tick() {
    if (frame == 0) {
        frame = 1;
    } else {
        frame = 0;
    }
    let file = files[frame]
    postMessage({file}); // send message to main thread
    setTimeout(tick, 1200); // repeat every second
}

// Start the loop
tick();