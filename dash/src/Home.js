import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from './ApiConfig';
import { useAuth } from './AuthContext';

function Dashboard() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [images, setImages] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.token && user?.username) {
      fetchImages(user.username, user.token);
    }
  }, [user?.username, user?.token]);

  const fetchImages = async (username, token) => {
    try {
      const response = await axios.get(`${API_URL}/images/${username}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Construct the full URL for each image
      const imageUrls = response.data.map(filename => ({
        id: filename,
        image_url: `http://localhost:8000/images/${username}/${filename}`, // Replace 0.0.0.0 with localhost
      }));
      setImages(imageUrls);
    } catch (error) {
      console.error('Failed to fetch images:', error);
    }
  };

  const handleImageClick = imageUrl => {
    setSelectedImage(imageUrl); // Use for displaying a larger view or modal
  };

  const closeModal = () => {
    setSelectedImage(null); // Close the modal or clear the selected image
  };

  return (
    <div className="bg-gray-100 min-h-screen p-5">
      <h1 className="text-3xl font-bold text-center mb-4">Gallery</h1>
      <div className="grid grid-cols-3 gap-4">
        {images.map((image) => (
          <div key={image.id} className="max-w-sm rounded overflow-hidden shadow-lg cursor-pointer">
            <img className="w-full" src={image.image_url} alt={image.id} />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center" onClick={closeModal}>
          <img src={selectedImage} alt="Enlarged view" className="max-w-3xl max-h-full" />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
