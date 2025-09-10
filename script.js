// Store participant entries
let participants = [];

document.getElementById('entryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const xHandle = document.getElementById('xHandle').value.trim();
    if (xHandle && !participants.includes(xHandle)) {
        participants.push(xHandle);
        document.getElementById('entryMessage').textContent = `${xHandle} added!`;
        document.getElementById('participantsList').innerHTML += `<li>${xHandle}</li>`;
        document.getElementById('xHandle').value = '';
    } else {
        document.getElementById('entryMessage').textContent = 'Invalid handle or already entered!';
    }
});

// Winner selection (for testing)
document.getElementById('pickWinner').addEventListener('click', function() {
    if (participants.length > 0) {
        const winner = participants[Math.floor(Math.random() * participants.length)];
        document.getElementById('winnerDisplay').textContent = `Congratulations @${winner}! You won a Based Voxel Punk NFT!`;
    } else {
        document.getElementById('winnerDisplay').textContent = 'No participants yet!';
    }
});

// Countdown timer (24 hours from now)
function updateTimer() {
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 24); // 24 hours from now
    const timer = setInterval(() => {
        const now = new Date();
        const timeDiff = endTime - now;
        if (timeDiff <= 0) {
            clearInterval(timer);
            document.getElementById('timer').textContent = 'Time is up! Winner will be announced soon.';
            return;
        }
        const hours = Math.floor(timeDiff / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        document.getElementById('timer').textContent = `Time remaining: ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}

updateTimer();