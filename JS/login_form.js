async function login(username, password) {
    try {
        const response = await fetch("https://api.example.com/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            console.log("Login success! Token:", data.token);
        } else {
            console.log("Login failed:", data.message);
        }

    } catch (error) {
        console.log("Network error:", error);
    }
}

login("sokha", "123456");