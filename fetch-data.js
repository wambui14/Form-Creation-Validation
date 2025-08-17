// 1. Define the async function
async function fetchUserData() {
    // 2. API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // 3. Select the data container
    const dataContainer = document.getElementById('api-data');

    try {
        // 4. Fetch data
        const response = await fetch(apiUrl);
        const users = await response.json();

        // 5. Clear any existing content (like loading message)
        dataContainer.innerHTML = '';

        // 6. Create and append user list
        const userList = document.createElement('ul');

        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        });

        dataContainer.appendChild(userList);
    } catch (error) {
        // 7. Error handling
        dataContainer.innerHTML = '';
        dataContainer.textContent = 'Failed to load user data.';
        console.error('Error fetching user data:', error);
    }
}

// 8. Run fetchUserData when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', fetchUserData);
