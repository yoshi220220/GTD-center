function typeMessage(text, cls) {
  const chat = document.getElementById("chat");
  const div = document.createElement("div");
  div.className = "message " + cls;
  chat.appendChild(div);

  // ここを空に初期化（安全のため）
  div.textContent = "";

  let i = 0;
  const interval = setInterval(() => {
    div.textContent += text[i];
    i++;
    chat.scrollTop = chat.scrollHeight;
    if (i >= text.length) clearInterval(interval);
  }, 25);
}