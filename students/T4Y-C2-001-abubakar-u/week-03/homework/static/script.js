
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const newChatButton = document.getElementById("new-chat-btn");
const historySelect = document.getElementById("chat-history");
const deleteChatButton = document.getElementById("delete-chat-btn");
const renameChatButton = document.getElementById("rename-chat-btn");

const STORAGE_KEY = "usmanAI_conversations";

let conversationHistory = [];
let currentConversationId = null;


// Load saved conversations
function loadConversations() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}


// Save the current conversation
function saveCurrentConversation() {
    if (conversationHistory.length === 0) return;

    let conversations = loadConversations();

    if (!currentConversationId) {
        currentConversationId =
            Date.now().toString() + Math.random().toString(36).slice(2, 7);
    }

    const firstMessage = conversationHistory.find(
        message => message.role === "user"
    );

    const existingConversation = conversations.find(
        item => item.id === currentConversationId
    );

    const conversation = {
        id: currentConversationId,
        title: existingConversation
            ? existingConversation.title
            : (firstMessage
                ? firstMessage.content.substring(0, 35)
                : "New Conversation"),
        messages: conversationHistory,
        updatedAt: new Date().toISOString()
    };

    const index = conversations.findIndex(
        item => item.id === currentConversationId
    );

    if (index !== -1) {
        conversations[index] = conversation;
    } else {
        conversations.push(conversation);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));

    updateHistoryDropdown(currentConversationId);
}


// Update conversation dropdown
function updateHistoryDropdown(selectedId = "") {
    const conversations = loadConversations();

    historySelect.innerHTML =
        '<option value="">Select a conversation</option>';

    conversations.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    conversations.forEach(conversation => {
        const option = document.createElement("option");

        option.value = conversation.id;
        option.textContent = conversation.title;

        historySelect.appendChild(option);
    });

    historySelect.value = selectedId;
}


// Display messages
function addMessage(message, className) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message", className);
    messageElement.textContent = message;

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;

    return messageElement;
}


// Display AI response with Markdown
function displayAIMessage(message, container) {
    container.innerHTML = DOMPurify.sanitize(
        marked.parse(message)
    );

    formatCodeBlocks(container);
}


// Restore a saved conversation
function renderConversation(conversation) {
    chatBox.innerHTML = "";

    conversation.messages.forEach(message => {
        if (message.role === "user") {
            addMessage(message.content, "user-message");
        } else if (message.role === "assistant") {
            const messageElement = addMessage("", "bot-message");
            displayAIMessage(message.content, messageElement);
        }
    });

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Send messages
chatForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = userInput.value.trim();

    if (!message) return;

    addMessage(message, "user-message");

    conversationHistory.push({
        role: "user",
        content: message
    });

    userInput.value = "";

    const loadingMessage = addMessage("", "bot-message");

    loadingMessage.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    saveCurrentConversation();

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.reply || "Request failed.");
        }

        displayAIMessage(data.reply, loadingMessage);

        conversationHistory.push({
            role: "assistant",
            content: data.reply
        });

        saveCurrentConversation();

    } catch (error) {
        loadingMessage.textContent =
            "Sorry, I couldn't connect. Please try again.";

        console.error("Chat error:", error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
});


// Highlight code and add Copy buttons
function formatCodeBlocks(container) {
    container.querySelectorAll("pre code").forEach(codeBlock => {

        if (window.hljs) {
            window.hljs.highlightElement(codeBlock);
        }

        const pre = codeBlock.parentElement;

        if (pre.querySelector(".copy-code-btn")) return;

        const button = document.createElement("button");

        button.className = "copy-code-btn";
        button.textContent = "Copy";

        button.addEventListener("click", async function () {
            try {
                await navigator.clipboard.writeText(
                    codeBlock.innerText
                );

                button.textContent = "Copied!";

                setTimeout(() => {
                    button.textContent = "Copy";
                }, 1500);

            } catch (error) {
                button.textContent = "Copy failed";
            }
        });

        pre.appendChild(button);
    });
}


// Start a new conversation
newChatButton.addEventListener("click", function () {
    saveCurrentConversation();

    conversationHistory = [];
    currentConversationId = null;

    chatBox.innerHTML = "";

    addMessage(
        "Hello! Welcome to Usman AI. I'm here to answer your questions. How can I help you today?",
        "bot-message"
    );

    updateHistoryDropdown();
    userInput.focus();
});


// Load previous conversation
historySelect.addEventListener("change", function () {
    const selectedId = historySelect.value;

    if (!selectedId) return;

    saveCurrentConversation();

    const conversations = loadConversations();

    const conversation = conversations.find(
        item => item.id === selectedId
    );

    if (!conversation) return;

    currentConversationId = conversation.id;
    conversationHistory = [...conversation.messages];

    renderConversation(conversation);
    updateHistoryDropdown(currentConversationId);
});


// Delete conversation
deleteChatButton.addEventListener("click", function () {
    const selectedId = historySelect.value;

    if (!selectedId) {
        alert("Please select a conversation to delete.");
        return;
    }

    if (!confirm("Are you sure you want to delete this conversation?")) {
        return;
    }

    let conversations = loadConversations();

    conversations = conversations.filter(
        conversation => conversation.id !== selectedId
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));

    if (currentConversationId === selectedId) {
        currentConversationId = null;
        conversationHistory = [];

        chatBox.innerHTML = "";

        addMessage(
            "Hello! Welcome to Usman AI. How can I help you today?",
            "bot-message"
        );
    }

    updateHistoryDropdown(currentConversationId);

    alert("Conversation deleted successfully.");
});


// Rename conversation
renameChatButton.addEventListener("click", function () {
    const selectedId = historySelect.value;

    if (!selectedId) {
        alert("Please select a conversation to rename.");
        return;
    }

    let conversations = loadConversations();

    const conversation = conversations.find(
        item => item.id === selectedId
    );

    if (!conversation) return;

    const newTitle = prompt(
        "Enter a new name for this conversation:",
        conversation.title
    );

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Conversation name cannot be empty.");
        return;
    }

    conversation.title = newTitle.trim();

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(conversations)
    );

    updateHistoryDropdown(selectedId);

    alert("Conversation renamed successfully.");
});


// Load saved conversations when the page opens
updateHistoryDropdown();
