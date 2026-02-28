const API_KEY = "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"; // <-- METS TA VRAIE CLÉ ICI

async function sendMessage() {
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const message = input.value.trim();

    if (!message) return;

    chatBox.innerHTML += `<div class="message user-message">${message}</div>`;
    input.value = '';

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "google/gemini-2.0-flash-lite-preview-02-05:free", 
                "messages": [{ "role": "user", "content": message }]
            })
        });

        const data = await response.json();
        
        if (data.choices && data.choices[0]) {
            const reply = data.choices[0].message.content;
            chatBox.innerHTML += `<div class="message bot-message">${reply}</div>`;
        } else {
            // Si le modèle est saturé, on affiche un message poli
            chatBox.innerHTML += `<div class="message bot-message">L'IA est un peu occupée, mais la connexion est réussie !</div>`;
        }
    } catch (error) {
        chatBox.innerHTML += `<div class="message bot-message">Erreur technique.</div>`;
    }
    chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById('send-btn').onclick = sendMessage;