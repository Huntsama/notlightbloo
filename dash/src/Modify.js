import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from './ApiConfig';

function Modify() {
    const [images, setImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageToUpdate, setImageToUpdate] = useState(null); // State to keep track of which image is being updated

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const response = await axios.get(`${API_URL}/images/2`);
            setImages(response.data);
        } catch (error) {
            console.error('Error fetching images:', error);
        }
    };

    const deleteImage = async (id) => {
      const isConfirmed = window.confirm("Are you sure you want to delete this image?");
      if (isConfirmed) {
        try {
          await axios.delete(`${API_URL}/images/${id}`);
          fetchImages(); // Refresh the list after deletion
        } catch (error) {
          console.error('Error deleting image:', error);
        }
      }
    };
    

    const selectImageForUpdate = (id) => {
        setImageToUpdate(id);
        document.getElementById('imageUpload').click();
    };

    const handleImageUpload = async (event) => {
      const file = event.target.files[0];
      if (!file || !imageToUpdate) {
          return;
      }
  
      const formData = new FormData();
      formData.append('image', file);
  
      try {
          await axios.put(`${API_URL}/images/${imageToUpdate}`, formData, {
              headers: {
                  'Content-Type': 'multipart/form-data',
              },
          });
          console.log('Image updated successfully');
          fetchImages(); // Refresh the images list
          setImageToUpdate(null); // Reset the imageToUpdate state
      } catch (error) {
          console.error('Error updating image:', error);
      }
  };
  
  

    const openImageViewer = (imageUrl) => {
        setSelectedImage(imageUrl);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    return (
        <div className="bg-gray-100 min-h-screen p-5">
            <h2 className="text-3xl font-bold text-center mb-4">Modify Images</h2>
            <input type="file" id="imageUpload" hidden onChange={handleImageUpload} />
            <div className="grid grid-cols-3 gap-4">
                {images.map((image) => (
                    <div key={image.id} className="max-w-sm rounded overflow-hidden shadow-lg relative">
                        <img
                            src={`${API_URL.replace("/api", "")}${image.image_url}`}
                            alt="Uploaded"
                            className="w-full cursor-pointer"
                            onClick={() => openImageViewer(`${API_URL.replace("/api", "")}${image.image_url}`)}
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-75 flex justify-between p-2">
                            <button
                                className="text-white bg-red-500 hover:bg-red-700 font-bold py-2 px-4 rounded"
                                onClick={() => deleteImage(image.id)}
                            >
                                Delete
                            </button>
                            <button
                                className="text-white bg-blue-500 hover:bg-blue-700 font-bold py-2 px-4 rounded"
                                onClick={() => selectImageForUpdate(image.id)}
                            >
                                Update
                            </button>
                        </div>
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

export default Modify;
