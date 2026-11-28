
// Social profile URLs will be added after design approval.
const socials = [
  ["YouTube", "https://www.youtube.com/@nexiprimeb", "youtube", "FF0033"],
  ["TikTok", "https://www.tiktok.com/@nexiprimeb", "tiktok", "FFFFFF"],
  ["Instagram", "https://www.instagram.com/nexiprimeb/", "instagram", "E4405F"],
  ["Facebook", "https://www.facebook.com/share/1DB3LFLmFb/", "facebook", "1877F2"],
  ["X", "https://x.com/nexiprimeb", "x", "FFFFFF"],
  ["Threads", "https://www.threads.com/@nexiprimeb", "threads", "FFFFFF"],
  ["Pinterest", "https://pin.it/5QtaNgaFR", "pinterest", "E60023"],
  ["Snapchat", "https://www.snapchat.com/add/nexiprimeb", "snapchat", "FFFC00"]
];

const container = document.getElementById("social-links");

socials.forEach(([name, url, icon, color]) => {
  const a = document.createElement("a");
  a.className = "social-link";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", "Open NEXI on " + name);

  const img = document.createElement("img");
  img.className = "social-icon";
  img.src = "https://cdn.simpleicons.org/" + icon + "/" + color;
  img.alt = "";
  img.loading = "lazy";

  const label = document.createElement("span");
  label.className = "social-name";
  label.textContent = name;

  const arrow = document.createElement("span");
  arrow.className = "social-arrow";
  arrow.textContent = "↗";

  a.append(img, label, arrow);
  container.appendChild(a);
});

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
