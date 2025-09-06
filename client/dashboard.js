// client/dashboard.js
document.getElementById('logout').addEventListener('click', function () {
    localStorage.removeItem('token'); // Clear the stored token
    window.location.href = 'login.html'; // Redirect to the login page
});

const uploadForm = document.getElementById('uploadForm');
uploadForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const formData = new FormData();
    formData.append('image', document.getElementById('image').files[0]);
    formData.append('userId', '2'); // Replace 'THE_CURRENT_USER_ID' with the actual ID


    fetch(`${API_BASE_URL}/images`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: formData
    })
        .then(response => response.text())
        .then(result => {
            alert('Image uploaded successfully!');
            document.getElementById('fetchImages').click(); // Automatically fetch the latest images list
        })
        .catch(error => console.error('Error uploading image:', error));
});

document.getElementById('fetchImages').addEventListener('click', function () {
    fetch(`${API_BASE_URL}/images/2`, { // Make sure API_BASE_URL is correct
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    })
    .then(response => response.json())
    .then(images => {
        const imagesList = document.getElementById('imagesList');
        imagesList.innerHTML = ''; // Clear existing images
        images.forEach(image => {
            const imgElement = document.createElement('img');
            imgElement.src = `http://localhost:3000${image.image_url}`; // Ensure this points to where your server serves images
            imgElement.style.width = '100px'; // Adjust styling as needed
            imgElement.alt = 'User Uploaded Image'; // Good practice to include alt attributes
            imagesList.appendChild(imgElement);
        });
    })
    .catch(error => console.error('Error fetching images:', error));
});





document.getElementById('updateImage').addEventListener('click', function () {
    const id = document.getElementById('updateImageId').value;
    const imageUrl = document.getElementById('newImageUrl').value;

    fetch(`${API_BASE_URL}/images/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ imageUrl }) // Assuming you're only updating the image URL
    })
        .then(response => response.text())
        .then(result => {
            alert('Image updated successfully!');
            document.getElementById('fetchImages').click(); // Refresh the images list
        })
        .catch(error => console.error('Error updating image:', error));
});

document.getElementById('deleteImage').addEventListener('click', function () {
    const id = document.getElementById('deleteImageId').value;

    fetch(`${API_BASE_URL}/images/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    })
        .then(response => response.text())
        .then(result => {
            alert('Image deleted successfully!');
            document.getElementById('fetchImages').click(); // Refresh the images list
        })
        .catch(error => console.error('Error deleting image:', error));
});
