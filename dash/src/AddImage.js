import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from "./ApiConfig";

function AddImage() {
    const [files, setFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles(selectedFiles);
        setPreviews(selectedFiles.map(file => URL.createObjectURL(file)));
        setUploadSuccess(false); 
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!files.length) {
            alert('Please select files to upload.');
            return;
        }

        const formData = new FormData();
        files.forEach(file => {
            formData.append('images', file);
        });
        formData.append('userId', '2'); 

        try {
            await axios.post(`${API_URL}/images`, formData, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                onUploadProgress: progressEvent => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    console.log(percentCompleted); 
                }
            });
            
            setUploadSuccess(true);
            setPreviews([]); 
            setFiles([]); // Clear the files state as well
        } catch (error) {
            console.error('Error uploading images:', error);
            alert('Failed to upload images.');
            setUploadSuccess(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-4">
            <form onSubmit={handleUpload} className="flex flex-col space-y-4">
                <div className="flex space-x-2 overflow-auto">
                    {previews.map((preview, index) => (
                        <img key={index} src={preview} alt="Preview" className="max-w-xs max-h-24" />
                    ))}
                </div>
                <input
                    type="file"
                    id="image"
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                    multiple
                />
                <label htmlFor="image" className="block cursor-pointer bg-blue-500 text-white py-2 px-4 rounded text-center">
                    Choose Files
                </label>
                <button type="submit" className="cursor-pointer bg-green-500 text-white py-2 px-4 rounded">
                    Upload Images
                </button>
            </form>
            {uploadSuccess && (
                <div className="mt-4 bg-green-100 text-green-700 p-3 rounded">
                    Images uploaded successfully!
                </div>
            )}
        </div>
    );
}

export default AddImage;
