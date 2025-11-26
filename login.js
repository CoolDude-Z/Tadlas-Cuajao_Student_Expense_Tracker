const SUPABASE_URL = "https://otwtgurjhkvxxfrlqkpa.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90d3RndXJqaGt2eHhmcmxxa3BhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzU3MTgsImV4cCI6MjA3Nzg1MTcxOH0.stGDecJa0djPRN-32r1yryGlpjnehXkoUnt3qZQcvA8";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("✅ Auth script loaded");


const loginContainer = document.getElementById("loginFormContainer");
const signUpContainer = document.getElementById("signUpFormContainer");
document.getElementById("showSignUp").addEventListener("click", () => {
  loginContainer.classList.add("hidden");
  signUpContainer.classList.remove("hidden");
});
document.getElementById("showLogin").addEventListener("click", () => {
  signUpContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});

document.querySelectorAll(".toggle-password").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const target = document.getElementById(toggle.dataset.target);
    if (target.type === "password") {
      target.type = "text";
      toggle.textContent = "Hide";
    } else {
      target.type = "password";
      toggle.textContent = "Show";
    }
  });
});


document.getElementById("signUpForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value.trim();
  const confirm = document.getElementById("confirmPassword").value.trim();

  if (password !== confirm) {
    alert("❌ Passwords do not match!");
    return;
  }

  
  const { data: existing } = await supabase
    .from("user")
    .select("id")
    .eq("username", username)
    .single();

  if (existing) {
    alert("⚠️ Username already taken!");
    return;
  }

 
  const { error } = await supabase.from("user").insert([{ username, password }]);

  if (error) {
    alert("❌ Failed to create account: " + error.message);
    return;
  }

  alert("✅ Account created! You can now log in.");
  signUpContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});


document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const { data, error } = await supabase
    .from("user")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .single();

  if (error || !data) {
    alert("❌ Invalid username or password!");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(data));

  alert("✅ Login successful!");
  window.location.href = "index.html";
});

