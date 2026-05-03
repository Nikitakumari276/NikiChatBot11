// const API_KEY= "Add your API  key";

const chatbox = document.getElementById("chat-box");
const userInput = document.getElementById("user_input");
const sendBtn = document.getElementById("btn");

 window.onload = () => {
     const savedChat = localStorage.getItem("chatHistory");
     if(savedChat) chatbox.innerHTML = savedChat;
     chatbox.scrollTop = chatbox.scrollHeight;
 }

function addMessage(message, className){
    const msg = document.createElement("div");
    msg.classList.add("message", className);
    msg.textContent = message;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping(){
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message","bot-message");
    typingDiv.textContent = "AI is typing...";
    chatbox.appendChild(typingDiv);
    chatbox.scrollTop = chatbox.scrollHeight;
    return typingDiv;
}


async function getResponse(userMessage) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;  
    try{
     const response = await fetch(url, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
            contents: [{parts: [{text: userMessage}]}]
        })
    })

        const data= await response.json();
        if (!response.ok){
            console.error("API Error:", data);
            return data?.error?.message || "Error fetching response."
        }

        return(
            data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn,t get"
        )
    }
    catch (error){
 
    }
}

sendBtn.onclick = async () => {
    const message = userInput.value.trim();
    if(message === "") return;
    addMessage(message, "user-message");
    userInput.value = ""

    const typingDiv = showTyping();

    const botReply = await getResponse(message);
    typingDiv.remove();
    addMessage(botReply, "bot-message");

    localStorage.setItem("ChatHistory", chatbox.innerHTML);
}

userInput.addEventListener("keypress", (e) =>{
    if(e.key === "Enter") sendBtn.click();
})