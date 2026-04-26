const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

// Submit form
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const response = await fetch("/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
    });

    const data = await response.json();
    alert(data.message);

    loadUsers();
});

// Load users
async function loadUsers() {
    const res = await fetch("/users");
    const users = await res.json();

    userList.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `${user.name} - ${user.email}`;
        userList.appendChild(li);
    });
}

// Initial load
loadUsers();