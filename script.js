
// Add the real profile URLs here after collecting them.
const socials = [
  ["YouTube", ""],
  ["TikTok", ""],
  ["Instagram", ""],
  ["Facebook", ""],
  ["X", ""],
  ["Threads", ""],
  ["Pinterest", ""],
  ["Snapchat", ""]
];

const container = document.getElementById("social-links");

socials.forEach(([name, url]) => {
  if (!url) return;

  const a = document.createElement("a");
  a.className = "social-link";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = name + " ↗";
  container.appendChild(a);
});

if (!container.children.length) {
  container.innerHTML =
    '<p class="section-sub">Social links are coming soon. 💜</p>';
}
