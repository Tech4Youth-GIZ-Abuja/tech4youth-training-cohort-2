const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message");
const sendButton = document.getElementById("send-button");

const fileInput = document.getElementById("file-input");
const uploadButton = document.getElementById("upload-button");
const uploadStatus = document.getElementById("upload-status");

const memoryButton = document.getElementById("memory-button");
const memoryPanel = document.getElementById("memory-panel");
const memoryList = document.getElementById("memory-list");
const clearMemoryButton = document.getElementById("clear-memory-button");
const closeMemoryButton = document.getElementById("close-memory-button");

let conversationHistory = [];
let uploadedDocumentText = "";

try {
    conversationHistory =
        JSON.parse(localStorage.getItem("conversationHistory")) || [];
} catch (error) {
    conversationHistory = [];
}


// Display messages
function displayMessage(role, content) {
    const bubble = document.createElement("div");

    bubble.className =
        role === "user" ? "user-message" : "bot-message";

    bubble.textContent = content;
    chatBox.appendChild(bubble);

    chatBox.scrollTop = chatBox.scrollHeight;

    return bubble;
}


// Restore previous conversations
function loadConversation() {
    chatBox.innerHTML = "";

    conversationHistory.forEach(item => {
        displayMessage(item.role, item.content);
    });
}


// Upload document
async function uploadFile() {
    const file = fileInput.files[0];

    if (!file) {
        uploadStatus.textContent = "Please select a file first.";
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    uploadButton.disabled = true;
    uploadStatus.textContent = "Uploading and reading file...";

    try {
        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "File upload failed.");
        }

        uploadedDocumentText = data.text;

        uploadStatus.textContent =
            "Successfully uploaded: " + data.filename;

        displayMessage(
            "assistant",
            "I have received your document. You can now ask me questions about it."
        );

    } catch (error) {
        uploadedDocumentText = "";
        uploadStatus.textContent = "Error: " + error.message;

    } finally {
        uploadButton.disabled = false;
    }
}


// Send message
async function sendMessage() {
    const message = input.value.trim();

    if (!message || sendButton.disabled) return;

    displayMessage("user", message);

    input.value = "";
    sendButton.disabled = true;

    const botBubble = displayMessage("assistant", "Thinking...");

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory,
                document_text: uploadedDocumentText
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.reply || "Server error");
        }

        if (!data.reply) {
            throw new Error("No response received from AI");
        }

        botBubble.textContent = data.reply;

        conversationHistory.push(
            { role: "user", content: message },
            { role: "assistant", content: data.reply }
        );

        conversationHistory = conversationHistory.slice(-10);

        localStorage.setItem(
            "conversationHistory",
            JSON.stringify(conversationHistory)
        );

    } catch (error) {
        botBubble.textContent = "Error: " + error.message;
        console.error("Chat error:", error);

    } finally {
        sendButton.disabled = false;
        input.focus();
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}


// Load saved memories
async function loadMemories() {
    memoryList.textContent = "Loading memories...";

    try {
        const response = await fetch("/memory");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not load memories.");
        }

        memoryList.innerHTML = "";

        if (data.memories.length === 0) {
            memoryList.textContent = "No saved memories yet.";
            return;
        }

        data.memories.forEach(memory => {
            const item = document.createElement("div");
            item.className = "memory-item";

            const fact = document.createElement("span");
            fact.textContent = memory.fact;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function() {
                deleteMemory(memory.id);
            });

            item.appendChild(fact);
            item.appendChild(deleteButton);

            memoryList.appendChild(item);
        });

    } catch (error) {
        memoryList.textContent = "Error: " + error.message;
    }
}


// Delete one memory
async function deleteMemory(memoryId) {
    try {
        const response = await fetch("/memory/" + memoryId, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not delete memory.");
        }

        loadMemories();

    } catch (error) {
        alert(error.message);
    }
}


// Delete all memories
async function clearAllMemories() {
    const confirmed = confirm(
        "Are you sure you want to delete all saved memories?"
    );

    if (!confirmed) return;

    try {
        const response = await fetch("/memory", {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not clear memories.");
        }

        loadMemories();
        alert("All memories have been cleared.");

    } catch (error) {
        alert(error.message);
    }
}


// Open Memory Manager
memoryButton.addEventListener("click", function() {
    memoryPanel.style.display = "block";
    loadMemories();
});


// Close Memory Manager
closeMemoryButton.addEventListener("click", function() {
    memoryPanel.style.display = "none";
});


// Clear memories button
clearMemoryButton.addEventListener("click", clearAllMemories);


// Other button events
sendButton.addEventListener("click", sendMessage);
uploadButton.addEventListener("click", uploadFile);


// Enter key
input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});


// Restore conversation
loadConversation();

console.log("Abubakar Chatbot loaded successfully!");