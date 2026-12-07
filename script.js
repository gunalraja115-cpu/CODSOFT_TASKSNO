function sendMessage() {

    let input = document.getElementById("userInput");

    let userText = input.value.trim();

    if (userText === "") {
        return;
    }

    displayMessage(userText, "user-message");

    input.value = "";

    let response = getBotResponse(userText);

    setTimeout(function () {
        displayMessage(response, "bot-message");
    }, 500);


function displayMessage(message, className) {

    let chatBox = document.getElementById("chatBox");

    let messageElement = document.createElement("div");

    messageElement.className = "message " + className;

    messageElement.textContent = message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}


function getBotResponse(input) {

    let message = input.toLowerCase();

    // Greeting responses

    if (message.match(/\b(hi|hello|hey)\b/)) {
        return "Hello! Nice to meet you. How can I help you?";
    }

    // Good morning

    else if (message.includes("good morning")) {
        return "Good morning! Have a wonderful day!";
    }

    // Good evening

    else if (message.includes("good evening")) {
        return "Good evening! How is your day going?";
    }

    // Name

    else if (message.includes("your name")) {
        return "I am a Rule-Based Chatbot created using JavaScript!";
    }

    // How are you

    else if (message.includes("how are you")) {
        return "I am doing great! Thanks for asking.";
    }

    // Help

    else if (message.includes("help")) {
        return "Sure! You can ask me about Java, HTML, CSS, JavaScript, college or programming.";
    }

    // Java

    else if (message.includes("java")) {
        return "Java is an object-oriented programming language used to develop applications.";
    }

    // HTML

    else if (message.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create web page structures.";
    }

    // CSS

    else if (message.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to style web pages.";
    }

    // JavaScript

    else if (message.includes("javascript")) {
        return "JavaScript is a programming language used to make websites interactive.";
    }

    // Programming

    else if (message.includes("programming")) {
        return "Programming means writing instructions for computers to perform tasks.";
    }

    // College

    else if (message.includes("college")) {
        return "College life is a great opportunity to learn new skills and build your career!";
    }

    // Joke

    else if (message.includes("joke")) {
        return "Why do programmers prefer dark mode? Because light attracts bugs! 😂";
    }

    // Thank you

    else if (message.includes("thank")) {
        return "You're welcome! Happy to help you.";
    }

    // Bye

    else if (message.match(/\b(bye|goodbye)\b/)) {
        return "Goodbye! Have a nice day. See you again!";
    }

    // Default response

    else {
        return "Sorry, I don't understand that question. Try asking me something about programming!";
    }
}


// Enter key support

document.getElementById("userInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

})}