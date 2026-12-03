
const desktop = document.getElementById("desktop");
const bootScreen = document.getElementById("boot-screen");
const iconArea = document.getElementById("desktop-icons");
const windowArea = document.getElementById("window-area");
const appList = document.getElementById("app-list");

const apps = [
  { name: "Calculator", icon: "🧮", id: "calculator" },
  { name: "Notes", icon: "📝", id: "notes" },
  { name: "Text Editor", icon: "📄", id: "editor" },
  { name: "File Manager", icon: "📁", id: "files" },
  { name: "Image Viewer", icon: "🖼️", id: "images" },
  { name: "Media Player", icon: "🎵", id: "media" },
  { name: "PDF Viewer", icon: "📕", id: "pdf" },
  { name: "Calendar", icon: "📅", id: "calendar" },
  { name: "Weather", icon: "🌤️", id: "weather" },
  { name: "Game Center", icon: "🎮", id: "games" },
  { name: "System Info", icon: "💻", id: "system" },
  { name: "Settings", icon: "⚙️", id: "settings" }
];

let highestZ = 10;
let muted = false;

function startSystem() {
  setTimeout(() => {
    bootScreen.classList.add("hidden");
    desktop.classList.remove("hidden");
    showNotification("REDLINE OS is ready!");
  }, 3000);
}

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
  const date = now.toLocaleDateString();

  document.getElementById("clock").textContent = time;
  document.getElementById("taskbar-clock").textContent = time;
  document.getElementById("widget-date").textContent = date;
  document.getElementById("desktop-date").textContent = date;
}

function showNotification(message) {
  const area = document.getElementById("notifications");
  const note = document.createElement("div");

  note.textContent = message;
  note.style.cssText =
    "background:#200808;border:1px solid #ff2020;padding:12px;margin:8px;border-radius:8px;color:white;";

  area.appendChild(note);
  setTimeout(() => note.remove(), 3000);
}

function buildDesktop() {
  iconArea.innerHTML = "";
  appList.innerHTML = "";

  apps.forEach(app => {
    const icon = document.createElement("button");
    icon.className = "desktop-icon";
    icon.innerHTML =
      `<span class="icon-symbol">${app.icon}</span>${app.name}`;
    icon.addEventListener("click", () => openApp(app.id));
    iconArea.appendChild(icon);

    const menuButton = document.createElement("button");
    menuButton.textContent = `${app.icon} ${app.name}`;
    menuButton.addEventListener("click", () => {
      openApp(app.id);
      document.getElementById("start-menu").classList.add("hidden");
    });
    appList.appendChild(menuButton);
  });
}

function openApp(id) {
  const app = apps.find(item => item.id === id);
  if (!app) return;

  const win = document.createElement("section");
  win.className = "os-window";
  win.style.zIndex = ++highestZ;

  win.innerHTML = `
    <div class="window-titlebar">
      <span class="window-title">${app.icon} ${app.name}</span>
      <div class="window-controls">
        <button class="minimize">_</button>
        <button class="maximize">□</button>
        <button class="close">×</button>
      </div>
    </div>
    <div class="window-content">${getAppContent(id)}</div>
  `;

  windowArea.appendChild(win);

  win.querySelector(".close").onclick = () => win.remove();
  win.querySelector(".minimize").onclick = () => {
    win.classList.add("hidden");
  };
  win.querySelector(".maximize").onclick = () => {
    win.classList.toggle("maximized");
    if (win.classList.contains("maximized")) {
      win.dataset.oldStyle = win.getAttribute("style") || "";
      win.style.top = "0";
      win.style.left = "0";
      win.style.width = "100%";
      win.style.height = "calc(100% - 70px)";
      win.style.maxHeight = "none";
    } else {
      win.style.top = "15%";
      win.style.left = "25%";
      win.style.width = "min(600px, 85vw)";
      win.style.height = "";
      win.style.maxHeight = "70vh";
    }
  };

  win.addEventListener("mousedown", () => {
    win.style.zIndex = ++highestZ;
  });

  makeDraggable(win);
  setupApp(id, win);
}

function makeDraggable(win) {
  const bar = win.querySelector(".window-titlebar");
  let moving = false;
  let offsetX = 0;
  let offsetY = 0;

  bar.addEventListener("mousedown", event => {
    if (event.target.tagName === "BUTTON") return;
    moving = true;
    offsetX = event.clientX - win.offsetLeft;
    offsetY = event.clientY - win.offsetTop;
    win.style.zIndex = ++highestZ;
  });

  document.addEventListener("mousemove", event => {
    if (!moving) return;
    win.style.left = `${event.clientX - offsetX}px`;
    win.style.top = `${event.clientY - offsetY}px`;
  });

  document.addEventListener("mouseup", () => {
    moving = false;
  });
}

function getAppContent(id) {
  switch (id) {
    case "calculator":
      return `
        <input id="calc-display" placeholder="Enter a calculation">
        <button id="calc-button">Calculate</button>
        <p id="calc-result"></p>
      `;

    case "notes":
    case "editor":
      return `
        <textarea id="note-text" placeholder="Start typing..."></textarea>
        <button id="save-note">Save note</button>
        <p id="save-status"></p>
      `;

    case "files":
      return `
        <p>Choose files from your device. REDLINE OS will only access files you select.</p>
        <input type="file" id="file-picker" multiple>
        <ul id="file-list"></ul>
      `;

    case "images":
      return `
        <input type="file" id="image-picker" accept="image/*">
        <div id="image-area"></div>
      `;

    case "media":
      return `
        <input type="file" id="media-picker" accept="audio/*,video/*">
        <div id="media-area"></div>
      `;

    case "pdf":
      return `
        <input type="file" id="pdf-picker" accept="application/pdf">
        <div id="pdf-area"></div>
      `;

    case "calendar":
      return `
        <h3>Today's Date</h3>
        <p>${new Date().toLocaleDateString()}</p>
        <p>Calendar events can be added in a future update.</p>
      `;

    case "weather":
      return `
        <h3>Weather</h3>
        <p>Weather information is not connected yet.</p>
        <p>You can add your local weather manually in a future update.</p>
      `;

    case "games":
      return `
        <h3>Game Center</h3>
        <p>Your browser games can be added here.</p>
      `;

    case "system":
      return `
        <h3>REDLINE OS</h3>
        <p>Version: 2026-12-03.1</p>
        <p>Platform: ${navigator.platform}</p>
        <p>Language: ${navigator.language}</p>
        <p>Browser: ${navigator.userAgent}</p>
      `;

    case "settings":
      return `
        <h3>Personalize REDLINE OS</h3>
        <label>Choose a desktop color:</label>
        <input type="color" id="wallpaper-color" value="#180303">
        <button id="apply-color">Apply Color</button>
        <button id="reset-color">Reset Color</button>
      `;

    default:
      return "<p>App not found.</p>";
  }
}

function setupApp(id, win) {
  if (id === "calculator") {
    const input = win.querySelector("#calc-display");
    win.querySelector("#calc-button").onclick = () => {
      const result = win.querySelector("#calc-result");
      const expression = input.value.trim();

      if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        result.textContent = "Please enter a valid calculation.";
        return;
      }

      try {
        const answer = Function('"use strict"; return (' + expression + ')')();
        result.textContent =
          Number.isFinite(answer) ? `Answer: ${answer}` : "Invalid calculation.";
      } catch {
        result.textContent = "Invalid calculation.";
      }
    };
  }

  if (id === "notes" || id === "editor") {
    const area = win.querySelector("#note-text");
    const saveButton = win.querySelector("#save-note");
    const status = win.querySelector("#save-status");
    const key = `redline-note-${id}`;

    area.value = localStorage.getItem(key) || "";

    saveButton.onclick = () => {
      localStorage.setItem(key, area.value);
      status.textContent = "Saved in this browser!";
    };
  }

  if (id === "files") {
    const picker = win.querySelector("#file-picker");
    picker.onchange = () => {
      const list = win.querySelector("#file-list");
      list.innerHTML = "";

      [...picker.files].forEach(file => {
        const item = document.createElement("li");
        item.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
        list.appendChild(item);
      });
    };
  }

  if (id === "images") {
    const picker = win.querySelector("#image-picker");
    picker.onchange = () => {
      const file = picker.files[0];
      if (!file) return;

      const url = URL.createObjectURL(file);
      const area = win.querySelector("#image-area");
      area.innerHTML = `<img src="${url}" alt="Selected image" style="max-width:100%;max-height:350px;">`;
    };
  }

  if (id === "media") {
    const picker = win.querySelector("#media-picker");
    picker.onchange = () => {
      const file = picker.files[0];
      if (!file) return;

      const url = URL.createObjectURL(file);
      const area = win.querySelector("#media-area");
      const element = file.type.startsWith("video/")
        ? document.createElement("video")
        : document.createElement("audio");

      element.src = url;
      element.controls = true;
      element.style.maxWidth = "100%";
      area.replaceChildren(element);
    };
  }

  if (id === "pdf") {
    const picker = win.querySelector("#pdf-picker");
    picker.onchange = () => {
      const file = picker.files[0];
      if (!file) return;

      const url = URL.createObjectURL(file);
      const frame = document.createElement("iframe");
      frame.src = url;
      frame.title = "PDF Viewer";
      frame.style.width = "100%";
      frame.style.height = "400px";
      win.querySelector("#pdf-area").replaceChildren(frame);
    };
  }

  if (id === "settings") {
    const colorPicker = win.querySelector("#wallpaper-color");

    win.querySelector("#apply-color").onclick = () => {
      desktop.style.background = colorPicker.value;
      localStorage.setItem("redline-background", colorPicker.value);
      showNotification("Desktop color updated!");
    };

    win.querySelector("#reset-color").onclick = () => {
      desktop.style.background = "";
      localStorage.removeItem("redline-background");
      showNotification("Desktop color reset!");
    };
  }
}

document.getElementById("start-button").onclick = () => {
  document.getElementById("start-menu").classList.toggle("hidden");
};

document.getElementById("quick-settings-button").onclick = () => {
  document.getElementById("quick-panel").classList.toggle("hidden");
};

document.getElementById("theme-toggle").onclick = () => {
  document.body.classList.toggle("light-mode");
  showNotification("Theme changed!");
};

document.getElementById("mute-toggle").onclick = () => {
  muted = !muted;
  showNotification(muted ? "Sounds muted" : "Sounds enabled");
};

document.getElementById("dashboard-close").onclick = () => {
  document.getElementById("dashboard").classList.add("hidden");
};

document.getElementById("app-search").addEventListener("input", event => {
  const search = event.target.value.toLowerCase();

  [...appList.children].forEach(button => {
    button.style.display = button.textContent.toLowerCase().includes(search)
      ? "block"
      : "none";
  });
});

const savedBackground = localStorage.getItem("redline-background");
if (savedBackground) desktop.style.background = savedBackground;

buildDesktop();
updateClock();
setInterval(updateClock, 1000);
startSystem();

// Check for a new version every 45 seconds.
const currentVersion = "2026-12-03.1";
let updateReloaded = false;

async function checkForUpdates() {
  try {
    const response = await fetch("version.json?check=" + Date.now(), {
      cache: "no-store"
    });

    if (!response.ok) return;

    const data = await response.json();

    if (data.version && data.version !== currentVersion && !updateReloaded) {
      updateReloaded = true;
      showNotification("A REDLINE OS update is available. Reloading...");
      setTimeout(() => location.reload(), 2000);
    }
  } catch (error) {
    console.log("Update check unavailable.");
  }
}

setInterval(checkForUpdates, 45000);
