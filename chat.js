// Function to generate random aviation-related text
function getRandomMessage() {
    const messages = [
        "Did you know that commercial jets fly at around 35,000 feet? 🌍",
        "Aviation is the safest form of travel, with strict safety measures! ✈️",
        "Looking to book a flight? Check our latest deals! 🛫",
        "Want to become a pilot? Explore our training programs. 👨‍✈️",
        "Flying is like magic, don’t you think? 🛩️",
        "Our fleet is constantly updated to provide the best service! ✈️",
        "The sky is the limit, literally! 🚀",
        "Aviation is all about precision and teamwork. 🤝",
        "Planning your next adventure? Let us help you fly! 🗺️",
        "The aviation community is always ready to help. 🤗",
        "Time to check in for your flight! 🕒",
        "Traveling opens your mind and soul! 🌎",
        "Let us take you to new heights! 🛫",
        "Flying over the clouds feels like a dream. ☁️",
        "Adventure awaits, and the best way to get there is by flight! ✈️",
        "Explore the world with us! 🌍",
        "Aviation makes the impossible possible. 🛩️",
        "Do you have a dream destination? We can take you there. 🌏",
        "Enjoying the view from above! 🏞️",
        "Where will your next flight take you? 🛫",
        "Every flight has a story to tell. 📖"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
}

// Function to generate random FontAwesome icons
function getRandomIcon() {
    const icons = [
        'fa-user', 'fa-plane', 'fa-pilot', 'fa-globe', 'fa-map-marker-alt', 'fa-smile', 
        'fa-user-tie', 'fa-rocket', 'fa-airplane', 'fa-cogs', 'fa-compass', 'fa-flag-checkered', 
        'fa-cloud', 'fa-cloud-sun', 'fa-sun', 'fa-ship', 'fa-laptop', 'fa-bicycle', 'fa-bus'
    ];
    return icons[Math.floor(Math.random() * icons.length)];
}

// Function to generate random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to send a message
function sendMessage() {
    const userMessage = document.getElementById("user-message").value;
    
    if (userMessage.trim() !== "") {
        const messageArea = document.getElementById("message-area");
        
        // User message with random color and icon
        const userMessageElement = document.createElement("div");
        userMessageElement.classList.add("message");
        userMessageElement.innerHTML = `
            <i class="fas ${getRandomIcon()}"></i>
            <div class="user-message" style="color: ${getRandomColor()}">${userMessage}</div>
        `;
        messageArea.appendChild(userMessageElement);
        
        // Clear input field
        document.getElementById("user-message").value = "";

        // Scroll to the latest message
        messageArea.scrollTop = messageArea.scrollHeight;
        
        // Simulate bot response after 2 seconds
        setTimeout(() => {
            const botMessageElement = document.createElement("div");
            botMessageElement.classList.add("message");
            botMessageElement.innerHTML = `
                <i class="fas ${getRandomIcon()}"></i>
                <div class="bot-message">${getRandomMessage()}</div>
            `;
            messageArea.appendChild(botMessageElement);

            messageArea.scrollTop = messageArea.scrollHeight;
        }, 2000);
    }
}

// Function to close chat window
function closeChat() {
    document.getElementById("chat-box").style.display = "none";
}

// Load 50 messages on page load
document.addEventListener("DOMContentLoaded", function() {
    for (let i = 0; i < 50; i++) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message");
        messageElement.innerHTML = `
            <i class="fas ${getRandomIcon()}"></i>
            <div class="bot-message">${getRandomMessage()}</div>
        `;
        document.getElementById("message-area").appendChild(messageElement);
    }
});
