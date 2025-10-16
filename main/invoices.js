import { login } from "../controller/loginControllers.js";
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    if (!form)
        return;
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const emailEl = document.getElementById("email");
        const passwordEl = document.getElementById("password");
        const email = emailEl?.value ?? "";
        const password = passwordEl?.value ?? "";
        try {
            const token = await login(email, password);
            localStorage.setItem("authToken", token);
            alert("Login successful!");
            window.location.href = "/invoices.html";
        }
        catch (err) {
            alert("Login failed: " + (err?.message ?? String(err)));
        }
    });
});
//# sourceMappingURL=invoices.js.map