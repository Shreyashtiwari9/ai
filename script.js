// ==========================================
// ASKAI - FRONTEND DEMO
// No Ollama / No API required
// ==========================================


// ---------- ELEMENTS ----------

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

const newChatBtn = document.getElementById("newChatBtn");
const themeBtn = document.getElementById("themeBtn");

const micBtn = document.getElementById("micBtn");
const voiceStatus = document.getElementById("voiceStatus");

const menuBtn = document.getElementById("menuBtn");
const closeSidebar = document.getElementById("closeSidebar");

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const chatHistory = document.getElementById("chatHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");

const suggestions = document.querySelectorAll(".suggestion");


// ---------- CHAT DATA ----------

let currentMessages = [];

let conversations = [];


// ---------- LOAD HISTORY ----------

try {

    const savedHistory =
        localStorage.getItem("askAI_history");

    if (savedHistory) {

        conversations =
            JSON.parse(savedHistory);

    }

} catch (error) {

    console.error("History error:", error);

}


// ---------- LOAD THEME ----------

const savedTheme =
    localStorage.getItem("askAI_theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerText = "☀️";

}


// ==========================================
// THEME
// ==========================================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const dark =
        document.body.classList.contains("dark");

    themeBtn.innerText =
        dark ? "☀️" : "🌙";

    localStorage.setItem(
        "askAI_theme",
        dark ? "dark" : "light"
    );

});


// ==========================================
// TEXTAREA AUTO RESIZE
// ==========================================

messageInput.addEventListener("input", () => {

    messageInput.style.height = "auto";

    messageInput.style.height =
        Math.min(
            messageInput.scrollHeight,
            150
        ) + "px";

});


// ==========================================
// ENTER SEND
// ==========================================

messageInput.addEventListener("keydown", (event) => {

    if (
        event.key === "Enter" &&
        !event.shiftKey
    ) {

        event.preventDefault();

        sendMessage();

    }

});


// ==========================================
// SEND BUTTON
// ==========================================

sendBtn.addEventListener(
    "click",
    sendMessage
);


// ==========================================
// MAIN SEND FUNCTION
// ==========================================

async function sendMessage() {

    const text =
        messageInput.value.trim();

    if (!text) {
        return;
    }


    // Hide welcome screen

    welcome.style.display = "none";


    // Add user message

    addMessage(
        "user",
        text
    );


    currentMessages.push({

        role: "user",

        content: text

    });


    // Clear input

    messageInput.value = "";

    messageInput.style.height = "auto";


    // Disable button

    sendBtn.disabled = true;


    // Show typing

    const typing =
        showTyping();


    try {

        // Demo AI delay

        await wait(700);


        // Remove typing

        typing.remove();


        // Generate answer

        const answer =
            generateAnswer(text);


        // Show AI answer

        addMessage(
            "assistant",
            answer
        );


        currentMessages.push({

            role: "assistant",

            content: answer

        });


        // Save chat

        saveConversation();


        // Speak answer

        speak(answer);


    } catch (error) {

        console.error(error);


        typing.remove();


        addMessage(
            "assistant",
            "Sorry, kuch problem aa gayi."
        );

    }


    sendBtn.disabled = false;

    messageInput.focus();

}


// ==========================================
// AI DEMO ANSWER
// ==========================================

function generateAnswer(text) {

    const question =
        text.toLowerCase().trim();


    // Greeting

    if (
        question.includes("hello") ||
        question.includes("hi") ||
        question.includes("hey") ||
        question.includes("namaste")
    ) {

        return `Namaste! 👋

Main AskAI hoon.

Aap mujhse programming, study, maths, general knowledge aur daily questions ke baare mein pooch sakte ho.

Abhi main demo mode mein hoon. Baad mein mujhe real AI model se connect kiya jayega. 🤖`;

    }


    // Java

    if (
        question.includes("java") &&
        (
            question.includes("kya") ||
            question.includes("what") ||
            question.includes("explain")
        )
    ) {

        return `Java ek popular programming language hai.

Java object-oriented programming ko support karti hai aur iska use:

• Web applications
• Backend development
• Desktop applications
• Android development
• Enterprise software

mein kiya jata hai.

Simple words mein:
Java se hum different types ke software applications bana sakte hain. 💻`;

    }


    // HTML

    if (
        question.includes("html")
    ) {

        return `HTML ka full form HyperText Markup Language hai.

HTML website ka structure banane ke liye use hoti hai.

Example:

<h1>Hello</h1>

Isse webpage par ek heading show hogi.

HTML = Website ka structure 🏗️`;

    }


    // CSS

    if (
        question.includes("css")
    ) {

        return `CSS ka full form Cascading Style Sheets hai.

CSS website ko beautiful aur responsive banane ke liye use hoti hai.

CSS se hum:

• Color
• Font
• Size
• Spacing
• Layout
• Animation
• Responsive design

control kar sakte hain.

HTML = Structure
CSS = Design 🎨`;

    }


    // JavaScript

    if (
        question.includes("javascript") ||
        question.includes("js")
    ) {

        return `JavaScript website ko interactive banati hai.

JavaScript se hum:

• Button click
• Form validation
• API calls
• Dynamic content
• Animations
• Web applications

bana sakte hain.

HTML = Structure
CSS = Design
JavaScript = Functionality ⚡`;

    }


    // C language

    if (
        question.includes(" c ") ||
        question === "c" ||
        question.includes("c language")
    ) {

        return `C ek powerful general-purpose programming language hai.

C ka use operating systems, embedded systems, system software aur programming fundamentals seekhne mein hota hai.

C programming ke important concepts:

• Variables
• Data Types
• Loops
• Functions
• Arrays
• Pointers
• Structures

C programming kaafi languages ke fundamentals samajhne mein help karti hai. 💻`;

    }


    // C++

    if (
        question.includes("c++")
    ) {

        return `C++ ek powerful programming language hai jo C language par based hai.

C++ mein:

• Object Oriented Programming
• Classes
• Objects
• Inheritance
• Polymorphism
• Encapsulation

jaise concepts use hote hain.

Competitive programming aur software development mein C++ kaafi popular hai. 🚀`;

    }


    // SQL

    if (
        question.includes("sql")
    ) {

        return `SQL ka full form Structured Query Language hai.

SQL ka use databases ke saath data ko:

• Create
• Read
• Update
• Delete

karne ke liye hota hai.

Example:

SELECT * FROM students;

Ye students table ka data retrieve karega. 🗄️`;

    }


    // DBMS

    if (
        question.includes("dbms") ||
        question.includes("database")
    ) {

        return `DBMS ka full form Database Management System hai.

DBMS ek software system hai jo database ke data ko store, manage aur retrieve karne mein help karta hai.

Examples:

• MySQL
• PostgreSQL
• Oracle
• SQL Server

DBMS ka main purpose data ko organized aur efficiently manage karna hai. 🗄️`;

    }


    // Maths

    if (
        question.includes("math") ||
        question.includes("calculate") ||
        question.includes("calculation")
    ) {

        return `Bilkul! 🧮

Aap maths ka question bhejo.

Example:

2 + 2
25 × 10
x² + 5x + 6 = 0

Main question ko samajhne aur step-by-step solution explain karne ke liye ready hoon.`;

    }


    // Study

    if (
        question.includes("study") ||
        question.includes("padhai") ||
        question.includes("exam")
    ) {

        return `Padhai ke liye ek simple strategy:

1. Pehle syllabus dekho.
2. Important topics identify karo.
3. Har topic ke short notes banao.
4. Daily revision karo.
5. Previous-year questions solve karo.
6. Exam se pehle mock test do.

Sabse important hai consistency. Roz thoda padhna ek din bahut zyada padhne se better hota hai. 📚`;

    }


    // Resume

    if (
        question.includes("resume") ||
        question.includes("cv")
    ) {

        return `Fresher resume mein generally ye sections hone chahiye:

• Name & Contact
• Career Summary
• Education
• Technical Skills
• Projects
• Certifications
• Achievements

Projects mein ye batao ki tumne kya banaya, kis technology ka use kiya aur usme tumhara role kya tha. 📄`;

    }


    // Website

    if (
        question.includes("website") ||
        question.includes("web development")
    ) {

        return `Website banane ke basic parts:

HTML → Structure
CSS → Design
JavaScript → Interactivity
Backend → Server-side logic
Database → Data storage

Tumhara AskAI project bhi isi architecture par banega. 🌐`;

    }


    // Default response

    return `Aapka question receive ho gaya. 🤖

Abhi AskAI demo mode mein chal raha hai, isliye main limited predefined topics par answers de raha hoon.

Aap try karo:

• "Java kya hai?"
• "HTML kya hai?"
• "CSS kya hai?"
• "JavaScript kya hai?"
• "SQL kya hai?"
• "DBMS kya hai?"
• "Mujhe study tips do"
• "Resume kaise banaye?"

Baad mein isi website ko real AI model se connect kar denge. 🚀`;

}


// ==========================================
// ADD MESSAGE
// ==========================================

function addMessage(
    role,
    text
) {

    const row =
        document.createElement("div");

    row.className =
        `message-row ${role}`;


    // AI avatar

    if (role === "assistant") {

        const avatar =
            document.createElement("div");

        avatar.className =
            "ai-avatar";

        avatar.innerText = "✨";

        row.appendChild(avatar);

    }


    // Bubble

    const bubble =
        document.createElement("div");

    bubble.className =
        "message-bubble";

    bubble.innerText =
        text;


    row.appendChild(bubble);


    messages.appendChild(row);


    scrollToBottom();


    return row;

}


// ==========================================
// TYPING
// ==========================================

function showTyping() {

    const row =
        document.createElement("div");

    row.className =
        "message-row assistant";


    const avatar =
        document.createElement("div");

    avatar.className =
        "ai-avatar";

    avatar.innerText = "✨";


    const bubble =
        document.createElement("div");

    bubble.className =
        "message-bubble";


    const typing =
        document.createElement("div");

    typing.className =
        "typing";


    typing.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;


    bubble.appendChild(typing);


    row.appendChild(avatar);

    row.appendChild(bubble);


    messages.appendChild(row);


    scrollToBottom();


    return row;

}


// ==========================================
// TEXT TO SPEECH
// ==========================================

function speak(text) {

    if (
        !("speechSynthesis" in window)
    ) {
        return;
    }


    window.speechSynthesis.cancel();


    const speech =
        new SpeechSynthesisUtterance(text);


    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;


    window.speechSynthesis.speak(
        speech
    );

}


// ==========================================
// VOICE INPUT
// ==========================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


let recognition = null;

let isRecording = false;


if (SpeechRecognition) {

    recognition =
        new SpeechRecognition();


    recognition.continuous = false;

    recognition.interimResults = false;

    recognition.lang = "hi-IN";


    recognition.onstart = () => {

        isRecording = true;

        micBtn.classList.add(
            "recording"
        );

        voiceStatus.classList.add(
            "show"
        );

    };


    recognition.onresult = (event) => {

        const transcript =
            event.results[0][0]
                .transcript;


        messageInput.value =
            transcript;


        messageInput.dispatchEvent(
            new Event("input")
        );

    };


    recognition.onerror = (event) => {

        console.error(
            "Voice error:",
            event.error
        );

    };


    recognition.onend = () => {

        isRecording = false;

        micBtn.classList.remove(
            "recording"
        );

        voiceStatus.classList.remove(
            "show"
        );

    };

}


// ==========================================
// MIC BUTTON
// ==========================================

micBtn.addEventListener(
    "click",
    () => {

        if (!recognition) {

            alert(
                "Voice input Chrome/Edge mein try karo."
            );

            return;

        }


        if (isRecording) {

            recognition.stop();

        } else {

            recognition.start();

        }

    }
);


// ==========================================
// SUGGESTION BUTTONS
// ==========================================

suggestions.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const prompt =
                    button.dataset.prompt;


                messageInput.value =
                    prompt;


                messageInput.dispatchEvent(
                    new Event("input")
                );


                sendMessage();

            }
        );

    }
);


// ==========================================
// NEW CHAT
// ==========================================

newChatBtn.addEventListener(
    "click",
    () => {

        currentMessages = [];

        messages.innerHTML = "";

        welcome.style.display =
            "block";


        messageInput.value = "";

        messageInput.style.height =
            "auto";


        closeMobileMenu();

        messageInput.focus();

    }
);


// ==========================================
// SAVE CHAT
// ==========================================

function saveConversation() {

    if (
        currentMessages.length < 2
    ) {
        return;
    }


    const firstMessage =
        currentMessages.find(
            message =>
                message.role === "user"
        );


    if (!firstMessage) {
        return;
    }


    const conversation = {

        id: Date.now(),

        title:
            firstMessage.content
                .substring(0, 45),

        messages:
            [...currentMessages]

    };


    conversations.unshift(
        conversation
    );


    conversations =
        conversations.slice(0, 20);


    localStorage.setItem(
        "askAI_history",
        JSON.stringify(
            conversations
        )
    );


    renderHistory();

}


// ==========================================
// RENDER HISTORY
// ==========================================

function renderHistory() {

    if (
        conversations.length === 0
    ) {

        chatHistory.innerHTML = `
            <div class="empty-history">
                No conversations yet
            </div>
        `;

        return;

    }


    chatHistory.innerHTML = "";


    conversations.forEach(
        conversation => {

            const button =
                document.createElement("button");


            button.className =
                "history-item";


            button.innerText =
                conversation.title;


            button.addEventListener(
                "click",
                () => {

                    loadConversation(
                        conversation
                    );

                    closeMobileMenu();

                }
            );


            chatHistory.appendChild(
                button
            );

        }
    );

}


// ==========================================
// LOAD CHAT
// ==========================================

function loadConversation(
    conversation
) {

    currentMessages =
        [...conversation.messages];


    messages.innerHTML = "";

    welcome.style.display =
        "none";


    currentMessages.forEach(
        message => {

            addMessage(
                message.role,
                message.content
            );

        }
    );

}


// ==========================================
// CLEAR HISTORY
// ==========================================

clearHistoryBtn.addEventListener(
    "click",
    () => {

        const confirmDelete =
            confirm(
                "Kya aap saari chat history delete karna chahte hain?"
            );


        if (!confirmDelete) {
            return;
        }


        conversations = [];


        localStorage.removeItem(
            "askAI_history"
        );


        renderHistory();

    }
);


// ==========================================
// FILE ATTACHMENT
// ==========================================

attachBtn.addEventListener(
    "click",
    () => {

        fileInput.click();

    }
);


fileInput.addEventListener(
    "change",
    () => {

        if (
            !fileInput.files.length
        ) {
            return;
        }


        const file =
            fileInput.files[0];


        messageInput.value =
            `📎 ${file.name}`;


        messageInput.dispatchEvent(
            new Event("input")
        );

    }
);


// ==========================================
// MOBILE SIDEBAR
// ==========================================

menuBtn.addEventListener(
    "click",
    () => {

        sidebar.classList.add(
            "open"
        );

        overlay.classList.add(
            "show"
        );

    }
);


closeSidebar.addEventListener(
    "click",
    closeMobileMenu
);


overlay.addEventListener(
    "click",
    closeMobileMenu
);


function closeMobileMenu() {

    sidebar.classList.remove(
        "open"
    );

    overlay.classList.remove(
        "show"
    );

}


// ==========================================
// SCROLL
// ==========================================

function scrollToBottom() {

    const chatArea =
        document.getElementById(
            "chatArea"
        );


    setTimeout(() => {

        chatArea.scrollTop =
            chatArea.scrollHeight;

    }, 50);

}


// ==========================================
// DELAY
// ==========================================

function wait(ms) {

    return new Promise(
        resolve =>
            setTimeout(
                resolve,
                ms
            )
    );

}


// ==========================================
// START
// ==========================================

renderHistory();

messageInput.focus();
