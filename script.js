// ========== Profile Photo Upload ==========
const fileInput = document.getElementById("profile-input");
const avatarCircle = document.getElementById("avatar-circle");

if (fileInput && avatarCircle) {
  fileInput.addEventListener("change", function () {
    const file = this.files && this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      avatarCircle.style.backgroundImage = `url(${e.target.result})`;
      avatarCircle.textContent = ""; // remove "M" letter when image loaded
    };
    reader.readAsDataURL(file);
  });
}

// ========== Auto-load GitHub Repos ==========
const githubUsername = "Mohammedhuzefimtiyaztamboli";
const githubContainer = document.getElementById("github-projects");
const githubError = document.getElementById("github-error");

if (githubContainer) {
  fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated`)
    .then((res) => res.json())
    .then((repos) => {
      if (!Array.isArray(repos)) {
        throw new Error("Unexpected response");
      }

      // Take top 6 non-fork repos
      const topRepos = repos
        .filter((repo) => !repo.fork)
        .slice(0, 6);

      if (topRepos.length === 0) {
        githubError.style.display = "block";
        githubError.textContent = "No public repositories found.";
        return;
      }

      topRepos.forEach((repo) => {
        const card = document.createElement("article");
        card.className = "project-card";

        card.innerHTML = `
          <h3>${repo.name}</h3>
          <p>${repo.description || "No description provided."}</p>
          <p class="project-meta">
            Language: ${repo.language || "N/A"} • ⭐ ${repo.stargazers_count}
          </p>
          <a href="${repo.html_url}" target="_blank" class="project-link">
            View on GitHub
          </a>
        `;

        githubContainer.appendChild(card);
      });
    })
    .catch((err) => {
      console.error("GitHub fetch error:", err);
      if (githubError) {
        githubError.style.display = "block";
      }
    });
}
