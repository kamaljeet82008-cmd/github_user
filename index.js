let search = document.getElementById("search");
let btn = document.getElementById("btn");

let avatar = document.getElementById("avatar");

let nameEl = document.getElementById("name");
let username = document.getElementById("username");
let bio = document.getElementById("bio");

let repos = document.getElementById("repos");
let followers = document.getElementById("followers");
let following = document.getElementById("following");

let locationn = document.getElementById("location");
let company = document.getElementById("company");
let website = document.getElementById("website");
let joined = document.getElementById("joined");

let about = document.getElementById("about");

let profileBtn = document.getElementById("profileBtn");

let followersLink =
    document.getElementById("followersLink");

let followingLink =
    document.getElementById("followingLink");


btn.addEventListener("click", function () {

    let user = search.value;

    if (user === "") {
        alert("Enter GitHub username");
        return;
    }

    fetch(`https://api.github.com/users/${user}`)

        .then(function (response) {
            return response.json();
        })

        .then(function (data) {

            console.log(data);

            if (data.message === "Not Found") {
                alert("User Not Found");
                return;
            }

            // Image
            avatar.src = data.avatar_url;

            // Name
            nameEl.textContent =
                data.name || data.login;

            // Username
            username.textContent =
                "@" + data.login;

            // Bio
            bio.textContent =
                data.bio || "No Bio Available";

            // Stats
            repos.textContent =
                data.public_repos;

            followers.textContent =
                data.followers;

            following.textContent =
                data.following;

            // Info
            locationn.textContent =
                data.location || "Not Available";

            company.textContent =
                data.company || "Not Available";

            website.textContent =
                data.blog || "No Website";

            joined.textContent =
                new Date(
                    data.created_at
                ).toLocaleDateString();

            // About
            about.textContent =
                data.bio || "No description available";

            // Profile Button
            profileBtn.onclick = function () {
                window.open(data.html_url);
            };

            // Followers Link
            followersLink.href =
                `https://github.com/${data.login}?tab=followers`;

            // Following Link
            followingLink.href =
                `https://github.com/${data.login}?tab=following`;

        })

        .catch(function (error) {
            console.log(error);
            alert("Something went wrong");
        });

});