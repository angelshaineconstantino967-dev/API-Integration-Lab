// Select elements
const fetchBtn = document.getElementById('fetchBtn');
const dataContainer = document.getElementById('dataContainer');
const loading = document.getElementById('loading');

// API URL
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Add event listener
fetchBtn.addEventListener('click', fetchUsers);

function fetchUsers() {
    // Show loading
    loading.style.display = 'block';
    dataContainer.innerHTML = '';

    // Fetch data
    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(users => {
            loading.style.display = 'none';
            displayUsers(users);
        })
        .catch(error => {
            loading.style.display = 'none';
            dataContainer.innerHTML = `<p style="color: red;">Error fetching data: ${error.message}</p>`;
        });
}

function displayUsers(users) {
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        
        userCard.innerHTML = `
            <h3>${user.name} (@${user.username})</h3>
            <p>📧 ${user.email}</p>
            <p>📞 ${user.phone}</p>
            <p>🌐 ${user.website}</p>
            <p>🏠 ${user.address.street}, ${user.address.city}</p>
            <p>🏢 ${user.company.name}</p>
        `;
        
        dataContainer.appendChild(userCard);
    });
}