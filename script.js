// ==========================================
// RuleBot AI - Script
// ==========================================

// Elements
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Send button
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        sendMessage();
    }
});

// Quick Reply
function quickReply(text){
    userInput.value = text;
    sendMessage();
}

// Send Message
function sendMessage(){

    const message = userInput.value.trim();

    if(message==="") return;

    addMessage(message,"user-message");

    userInput.value="";

    // Typing animation
    const typing=document.createElement("div");

    typing.className="bot-message typing";

    typing.innerHTML="🤖 RuleBot AI is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop=chatBox.scrollHeight;

    setTimeout(function(){

        typing.remove();

        const reply=getReply(message);

        addMessage(reply,"bot-message");

    },1000);

}

// Add Message
function addMessage(text, className){

    const message = document.createElement("div");
    message.className = className;

    // Current Time
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    message.innerHTML = `
        <div>${text}</div>
        <span class="message-time">${time}</span>
    `;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;

}

// Find Reply
function getReply(message){

    const key = message.toLowerCase().trim().replace(/[?.!,]/g,"");

    if(knowledgeBase[key]){
        return knowledgeBase[key];
    }

    return `
    ❌ Sorry, I don't know the answer.

    <br><br>

    Try asking:

    <br>• What is AI?
    <br>• What is HTML?
    <br>• What is CSS?
    <br>• What is JavaScript?
    <br>• What is Python?
    <br>• What is SQL?
    <br>• What is GitHub?
    <br>• Help
    `;
} 
function newChat(){

    chatBox.innerHTML = `

    <div class="bot-message">

        👋 Hello!

        <br><br>

        Welcome back to <b>RuleBot AI</b>.

        <br><br>

        Ask me anything about AI, Programming, HTML, CSS, JavaScript, Python and more.

    </div>

    `;

}
/* ===========================
   Sidebar Functions
=========================== */

function goHome(){

chatBox.innerHTML=`

<div class="bot-message">

🏠 <b>Welcome to RuleBot AI</b>

<br><br>

Ask anything about AI, Programming, HTML, CSS, JavaScript, Python, SQL and GitHub.

</div>

`;

}

function newChat(){

chatBox.innerHTML=`

<div class="bot-message">

👋 Hello!

<br><br>

New chat started.

How can I help you today?

</div>

`;

}

function showFeatures(){

chatBox.innerHTML=`

<div class="bot-message">

⭐ <b>RuleBot AI Features</b>

<br><br>

✅ Rule-Based Chatbot

<br>

✅ AI Questions

<br>

✅ HTML, CSS, JavaScript

<br>

✅ Python

<br>

✅ SQL

<br>

✅ Git & GitHub

<br>

✅ Resume Tips

<br>

✅ Professional UI

</div>

`;

}

function showAI(){

chatBox.innerHTML=`

<div class="bot-message">

🤖 <b>AI Topics</b>

<br><br>

• What is AI?

<br>

• Machine Learning

<br>

• Deep Learning

<br>

• NLP

<br>

• Computer Vision

<br>

• Robotics

</div>

`;

}

function showProgramming(){

chatBox.innerHTML=`

<div class="bot-message">

💻 <b>Programming Topics</b>

<br><br>

• C

<br>

• C++

<br>

• Java

<br>

• Python

<br>

• JavaScript

<br>

• SQL

</div>

`;

}

function showWeb(){

chatBox.innerHTML=`

<div class="bot-message">

🌐 <b>Web Development</b>

<br><br>

• HTML

<br>

• CSS

<br>

• JavaScript

<br>

• Responsive Design

<br>

• Bootstrap

</div>

`;

}

function showContact(){

chatBox.innerHTML=`

<div class="bot-message">

📞 <b>Developer</b>

<br><br>

Name: Latheef Shaik

<br>

Project: RuleBot AI

<br>

Internship: SAM AI Technologies

<br>

Email: latheefshaik123456789@gmail.com

</div>

`;

}
/* ==========================
   Clear Chat
========================== */

function clearChat(){

    const confirmClear = confirm("Are you sure you want to clear the chat?");

    if(confirmClear){

        localStorage.removeItem("rulebotChat");

        chatBox.innerHTML = `

        <div class="bot-message">

            👋 Hello!

            <br><br>

            Chat cleared successfully.

            <br><br>

            Ask me anything about AI, HTML, CSS, JavaScript, Python, SQL and GitHub.

        </div>

        `;

    }

}