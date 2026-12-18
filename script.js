
const chatList = document.getElementById("chatList");
const messagesBox = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const conversation = document.getElementById("conversation");
const welcome = document.getElementById("welcome");
const app = document.querySelector(".app");

let chats = JSON.parse(localStorage.getItem("chats")) || [
  {
    id: 1,
    name: "Alex",
    avatar: "A",
    messages: [
      { text: "Привет! Как дела?", mine: false },
      { text: "Всё отлично!", mine: true }
    ]
  },
  {
    id: 2,
    name: "Gaming Group",
    avatar: "G",
    messages: [
      { text: "Сегодня играем?", mine: false }
    ]
  },
  {
    id: 3,
    name: "Developer",
    avatar: "D",
    messages: [
      { text: "Как твой проект?", mine: false }
    ]
  }
];

let currentChat = null;

// SAVE
function save() {
  localStorage.setItem("chats", JSON.stringify(chats));
}

// CHAT LIST
function renderChats(filter = "") {
  chatList.innerHTML = "";

  chats
    .filter(chat =>
      chat.name.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach(chat => {
      const last = chat.messages.at(-1);

      const item = document.createElement("div");
      item.className = "chat-item";

      if (currentChat?.id === chat.id) {
        item.classList.add("selected");
      }

      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = chat.avatar;

      const info = document.createElement("div");
      info.className = "chat-info";

      const name = document.createElement("h4");
      name.textContent = chat.name;

      const preview = document.createElement("p");
      preview.textContent = last?.text || "Нет сообщений";

      info.append(name, preview);
      item.append(avatar, info);

      item.addEventListener("click", () => {
        openChat(chat.id);
      });

      chatList.appendChild(item);
    });
}

// OPEN CHAT
function openChat(id) {
  currentChat = chats.find(chat => chat.id === id);

  if (!currentChat) return;

  welcome.classList.add("hidden");
  conversation.classList.remove("hidden");

  document.getElementById("headerName").textContent =
    currentChat.name;

  document.getElementById("headerAvatar").textContent =
    currentChat.avatar;

  renderMessages();
  renderChats();

  app.classList.add("mobile-chat");
}

// RENDER MESSAGES
function renderMessages() {
  messagesBox.innerHTML = "";

  currentChat.messages.forEach((msg, index) => {
    const element = document.createElement("div");

    element.className =
      "message" + (msg.mine ? " mine" : "");

    const text = document.createElement("div");
    text.textContent = msg.text;

    const time = document.createElement("small");
    time.textContent = msg.time || "✓✓";

    element.append(text, time);

    if (msg.mine) {
      element.title = "Дважды нажмите, чтобы удалить";

      element.addEventListener("dblclick", () => {
        currentChat.messages.splice(index, 1);
        save();
        renderMessages();
        renderChats();
      });
    }

    messagesBox.appendChild(element);
  });

  messagesBox.scrollTop = messagesBox.scrollHeight;
}

// SEND MESSAGE
document.getElementById("messageForm").addEventListener(
  "submit",
  (e) => {
    e.preventDefault();

    const text = messageInput.value.trim();

    if (!text || !currentChat) return;

    currentChat.messages.push({
      text: text,
      mine: true,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    messageInput.value = "";

    save();
    renderMessages();
    renderChats();
  }
);

// SEARCH
document.getElementById("search").addEventListener(
  "input",
  (e) => {
    renderChats(e.target.value);
  }
);

// ADD CHAT
document.getElementById("addChat").addEventListener(
  "click",
  () => {
    const name = prompt("Введите имя пользователя:");

    if (!name || !name.trim()) return;

    const chat = {
      id: Date.now(),
      name: name.trim(),
      avatar: name.trim()[0].toUpperCase(),
      messages: []
    };

    chats.unshift(chat);

    save();
    renderChats();
    openChat(chat.id);
  }
);

// THEME
document.getElementById("themeBtn").addEventListener(
  "click",
  () => {
    document.body.classList.toggle("light");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("light")
        ? "light"
        : "dark"
    );
  }
);

// BACK BUTTON
document.getElementById("backBtn").addEventListener(
  "click",
  () => {
    app.classList.remove("mobile-chat");

    currentChat = null;

    conversation.classList.add("hidden");
    welcome.classList.remove("hidden");

    renderChats();
  }
);

// EMOJI
document.getElementById("emojiBtn").addEventListener(
  "click",
  () => {
    messageInput.value += " 😊";
    messageInput.focus();
  }
);

// LOAD THEME
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

// START
renderChats();
