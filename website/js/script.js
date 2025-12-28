const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  body.classList.add("light-theme");
  toggleBtn.textContent = "☀️";
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-theme");

  if (body.classList.contains("light-theme")) {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "🌙";
  }
});

// ===== TIME BASED THEME (IST) =====
function applyTimeBasedTheme() {
  const body = document.body;

  // Remove old time classes
  body.classList.remove("morning", "day", "evening", "night");

  // Get IST time
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );

  const hour = now.getHours();

  if (hour >= 5 && hour < 11) {
    body.classList.add("morning");
  } else if (hour >= 11 && hour < 17) {
    body.classList.add("day");
  } else if (hour >= 17 && hour < 20) {
    body.classList.add("evening");
  } else {
    body.classList.add("night");
  }
}

applyTimeBasedTheme();



// ===== SCROLL ANIMATIONS =====
const animatedElements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach(el => observer.observe(el));



/* ===== BLOG SYSTEM ===== */

function getBlogs() {
  return JSON.parse(localStorage.getItem("blogs")) || [];
}

function saveBlog() {
  const title = document.getElementById("blog-title").value.trim();
  const content = document.getElementById("blog-content").value.trim();

  if (!title || !content) {
    alert("Fill all fields");
    return;
  }

  const blogs = getBlogs();
  const id = Date.now();

  blogs.unshift({
    id,
    title,
    content,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("blogs", JSON.stringify(blogs));
  alert("Blog published ✅");

  document.getElementById("blog-title").value = "";
  document.getElementById("blog-content").value = "";
}
