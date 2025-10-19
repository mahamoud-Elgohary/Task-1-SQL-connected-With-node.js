const baseUrl = "http://localhost:3000/api";

// --- LOGIN ---
async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  try {
    const res = await fetch(`${baseUrl}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) throw new Error("Login failed");
    window.location = "dashboard.html";
  } catch (err) {
    msg.textContent = "Unauthorized user";
  }
}

if (window.location.pathname.endsWith("dashboard.html")) {
  fetch(`${baseUrl}/databases`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("databases");
      container.innerHTML = "<h3>Databases:</h3><ul>" +
        data.map(d => `<li>${d.Database}</li>`).join("") +
        "</ul>";
    });
}

// --- ADD DATABASE ---
async function addDatabase() {
  const dbname = document.getElementById("dbname").value;
  const res = await fetch(`${baseUrl}/databases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dbname })
  });
  const data = await res.json();
  document.getElementById("msg").textContent = data.message;
}

// --- ADD USER ---
async function addUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const res = await fetch(`${baseUrl}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  document.getElementById("msg").textContent = data.message;
}

// --- CREATE TABLE ---
async function createTable() {
  const dbname = document.getElementById("dbname").value;
  const tablename = document.getElementById("tablename").value;
  const res = await fetch(`${baseUrl}/tables`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dbname, tablename })
  });
  const data = await res.json();
  document.getElementById("msg").textContent = data.message;
}
