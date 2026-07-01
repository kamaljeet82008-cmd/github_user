// SEARCH
let search = document.getElementById("search");
let btn = document.getElementById("btn");

// CARD
let card = document.getElementById("card");

// PROFILE
let avatar = document.getElementById("avatar");
let nameEl = document.getElementById("name");
let username = document.getElementById("username");
let bio = document.getElementById("bio");

// INFO
let locationn = document.getElementById("location");
let company = document.getElementById("company");
let website = document.getElementById("website");
let joined = document.getElementById("joined");

// STATS
let repos = document.getElementById("repos");
let followers = document.getElementById("followers");
let following = document.getElementById("following");

// ABOUT
let about = document.getElementById("about");
let created = document.getElementById("created");
let updated = document.getElementById("updated");

// LINKS
let followersLink = document.getElementById("followersLink");
let followingLink = document.getElementById("followingLink");
let profileBtn = document.getElementById("profileBtn");

// RECENT
let recentList = document.getElementById("recentList");
let clearRecent = document.getElementById("clearRecent");

// STORE RECENT SEARCHES
let recentSearches = [];

// SEARCH BUTTON
btn.addEventListener("click", function () {

    let user = search.value.trim();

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

            // USER NOT FOUND
            if (data.message === "Not Found") {
                alert("User Not Found");
                return;
            }

            // SHOW CARD
            card.classList.remove("hide");

            // PROFILE
            avatar.src = data.avatar_url;

            nameEl.textContent =
                data.name || data.login;

            username.textContent =
                "@" + data.login;

            bio.textContent =
                data.bio ||
                "No bio available";

            // INFO
            locationn.textContent =
                data.location ||
                "Not Available";

            company.textContent =
                data.company ||
                "Not Available";

            website.textContent =
                data.blog ||
                "No Website";

            joined.textContent =
                new Date(
                    data.created_at
                ).toLocaleDateString();

            // STATS
            repos.textContent =
                data.public_repos;

            followers.textContent =
                data.followers;

            following.textContent =
                data.following;

            // ABOUT
            about.textContent =
                data.bio ||
                "No description available";

            created.textContent =
                new Date(
                    data.created_at
                ).toLocaleDateString();

            updated.textContent =
                new Date(
                    data.updated_at
                ).toLocaleDateString();

            // FOLLOWERS LINK
            followersLink.href =
                `https://github.com/${data.login}?tab=followers`;

            // FOLLOWING LINK
            followingLink.href =
                `https://github.com/${data.login}?tab=following`;

            // PROFILE BUTTON
            profileBtn.onclick =
                function () {
                    window.open(
                        data.html_url
                    );
                };

            // RECENT SEARCHES
            addRecent(
                data.login,
                data.avatar_url
            );

        })

        .catch(function (error) {

            console.log(error);

            alert(
                "Something went wrong"
            );

        });

});

// ADD RECENT SEARCH
function addRecent(name, image) {

    // DUPLICATE REMOVE
    recentSearches =
        recentSearches.filter(
            function (item) {
                return item.name !== name;
            }
        );

    // ADD NEW
    recentSearches.unshift({
        name: name,
        image: image
    });

    // KEEP ONLY 5
    if (recentSearches.length > 5) {
        recentSearches.pop();
    }

    showRecent();
}

// SHOW RECENT
function showRecent() {

    recentList.innerHTML = "";

    recentSearches.forEach(
        function (item) {

            let div =
                document.createElement(
                    "div"
                );

            div.className =
                "recent-item";

            div.innerHTML = `
                <img src="${item.image}">
                <span>${item.name}</span>
            `;

            recentList.appendChild(
                div
            );
        }
    );
}

// CLEAR RECENT
clearRecent.addEventListener(
    "click",
    function () {

        recentSearches = [];

        recentList.innerHTML = "";

    }
);

// ENTER KEY SEARCH
search.addEventListener(
    "keypress",
    function (event) {

        if (event.key === "Enter") {
            btn.click();
        }

    }
);