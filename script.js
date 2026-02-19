function getProfile() {
    const username = document.getElementById("username").value;
    const profileDiv = document.getElementById("profile");

    if (username === "") {
        alert("Please enter username");
        return;
    }

    profileDiv.innerHTML = "Loading...";

    fetch(`https://api.github.com/users/${username}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("User not found");
            }
            return response.json();
        })
        .then(data => {
            profileDiv.innerHTML = `
                <div class="card">
                    <img src="${data.avatar_url}" alt="Profile Image">
                    <h2>${data.name || data.login}</h2>
                    <p>${data.bio || "No bio available"}</p>

                    <div class="stats">
                        <div>
                            <h3>${data.public_repos}</h3>
                            <p>Repos</p>
                        </div>
                        <div>
                            <h3>${data.followers}</h3>
                            <p>Followers</p>
                        </div>
                        <div>
                            <h3>${data.following}</h3>
                            <p>Following</p>
                        </div>
                    </div>

                    <br>
                    <a href="${data.html_url}" target="_blank">
                        Visit Profile
                    </a>
                </div>
            `;
        })
        .catch(error => {
            profileDiv.innerHTML = `<p style="color:red;">User not found</p>`;
        });
}
