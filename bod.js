const APIURL = 'https://api.github.com/users/';

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

async function getUser(username) {
    try {
        
        main.innerHTML = `<div class="card" style="justify-content:center"><h3>Loading...</h3></div>`;
        
        const { data } = await axios(username); 
        const response = await fetch(APIURL + username);

        if (!response.ok) throw new Error('User not found');

        const data = await response.json();
        
        
        createUserCard(data);
        
       
        getRepos(username);

    } catch(err) {
        createErrorCard('No profile with this username');
    }
}

async function getRepos(username) {
    try {
       
        const response = await fetch(APIURL + username + '/repos?sort=created');
        const data = await response.json();

        addReposToCard(data);
    } catch(err) {
        console.error('Problem fetching repos');
    }
}

function createUserCard(user) {
    const userID = user.name || user.login;
    const userBio = user.bio ? user.bio : '';
    
    const cardHTML = `
    <div class="card">
        <div>
            <img src="${user.avatar_url}" alt="${user.name}" class="avatar">
        </div>
        <div class="user-info">
            <h2>${userID}</h2>
            <p>${userBio}</p>
            
            <ul class="stats">
                <li>${user.followers} <strong>Followers</strong></li>
                <li>${user.following} <strong>Following</strong></li>
                <li>${user.public_repos} <strong>Repos</strong></li>
            </ul>

            <div id="repos" class="repos"></div>
        </div>
    </div>
    `;
    main.innerHTML = cardHTML;
}

function addReposToCard(repos) {
    const reposEl = document.getElementById('repos');

    
    repos
        .slice(0, 5) 
        .forEach(repo => {
            const repoEl = document.createElement('a');
            repoEl.classList.add('repo');
            repoEl.href = repo.html_url;
            repoEl.target = '_blank';
            repoEl.innerText = repo.name;
            
            reposEl.appendChild(repoEl);
        });
}

function createErrorCard(msg) {
    main.innerHTML = `
        <div class="card" style="justify-content:center; color: #ff6b6b;">
            <h2>${msg} </h2>
        </div>
    `;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = search.value;
    if (user) {
        getUser(user);
        search.value = '';
    }
});