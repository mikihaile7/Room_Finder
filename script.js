const roomContainer = document.getElementById('room-container');
const resetBtn = document.getElementById('reset-btn');

// Define the exact list of room numbers
const roomNumbers = [
    '401', '402', '403', '501', '502', '503',
    '601', '602', '603', '701', '702', '703',
    '801', '802', '803', '901', '902', '903',
    '10-01', '10-02', '10-03'
];
const totalRooms = roomNumbers.length;

// Load data from localStorage or create new defaults (all false/available)
let roomStatus = JSON.parse(localStorage.getItem('hotelRooms')) || Array(totalRooms).fill(false);

function renderRooms() {
    roomContainer.innerHTML = '';
    roomStatus.forEach((isOccupied, index) => {
        const roomDiv = document.createElement('div');
        // --- THIS LINE WAS CHANGED ---
        roomDiv.innerText = `${roomNumbers[index]}`; 
        // -----------------------------
        roomDiv.className = `room ${isOccupied ? 'occupied' : 'available'}`;
        
        roomDiv.onclick = () => {
            roomStatus[index] = !roomStatus[index]; // Toggle status
            saveAndRefresh();
        };
        roomContainer.appendChild(roomDiv);
    });
}

function saveAndRefresh() {
    localStorage.setItem('hotelRooms', JSON.stringify(roomStatus)); // Save to browser
    renderRooms();
}

resetBtn.onclick = () => {
    if(confirm("Reset all rooms to Available?")) {
        roomStatus = Array(totalRooms).fill(false);
        saveAndRefresh();
    }
};

renderRooms(); // Initial draw
