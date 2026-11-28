
// Social profile URLs will be added after design approval.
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

// Profile image modal
const trigger = document.getElementById("portrait-trigger");
const modal = document.getElementById("portrait-modal");
const closeButton = document.getElementById("portrait-close");

function openPortrait() {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePortrait() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

trigger.addEventListener("click", openPortrait);
closeButton.addEventListener("click", closePortrait);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closePortrait();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePortrait();
});
