const API_KEY = "";
const MODEL = "gemini-3.1-flash-lite";
let history = [];
async function send() {
    const input = document.getElementById("msg");
    const messages = document.getElementById("messages");
    const msg = input.value.trim();
    if (!msg) return;

    messages.innerHTML += `<p><b>You:</b> ${DOMPurify.sanitize(msg)}</p>`;
    input.value = "";
    const loading = document.createElement("p");
    loading.textContent = "Gemini is thinking...";
    messages.appendChild(loading);
    history.push({role:"user",parts:[{text:msg}]});
    try {
        const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
        {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({contents:history})
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error.message);
        const reply = data.candidates[0].content.parts
            .map(p => p.text || "").join("");
        history.push({role:"model",parts:[{text:reply}]});
        loading.innerHTML = "<b>Gemini:</b> " +
            DOMPurify.sanitize(marked.parse(reply));
    } catch(err) {
        history.pop();
        loading.textContent = "Error: " + err.message;
    }
    messages.scrollTop = messages.scrollHeight;
}
