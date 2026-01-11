import React, { useState } from 'react';
import { recordCollection } from '../services/api';

const CollectionForm = () => {
    const [formData, setFormData] = useState({
        collectorId: '',
        species: 'Ashwagandha',
        latitude: '',
        longitude: ''
    });
    const [status, setStatus] = useState('');

    const getLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData(prev => ({
                    ...prev,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                }));
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                collectorId: formData.collectorId,
                timestamp: Date.now(),
                species: formData.species,
                location: {
                    latitude: parseFloat(formData.latitude) || 20.5937, // Fallback/Mock
                    longitude: parseFloat(formData.longitude) || 78.9629
                },
                metadata: {
                    source: "Wild Collection"
                }
            };
            await recordCollection(payload);
            setStatus('Collection Event Recorded Successfully!');
        } catch (error) {
            setStatus('Error: ' + error.response?.data?.error || error.message);
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-ayur-green mb-4">New Harvest Collection</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Collector ID</label>
                    <input
                        type="text"
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.collectorId}
                        onChange={e => setFormData({ ...formData, collectorId: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Species</label>
                    <select
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.species}
                        onChange={e => setFormData({ ...formData, species: e.target.value })}
                    >
                        <option>Ashwagandha</option>
                        <option>Tulsi</option>
                        <option>Brahmi</option>
                    </select>
                </div>
                <div className="flex gap-2">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Lat</label>
                        <input type="number" step="any" className="mt-1 block w-full p-2 border rounded" value={formData.latitude} readOnly />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Long</label>
                        <input type="number" step="any" className="mt-1 block w-full p-2 border rounded" value={formData.longitude} readOnly />
                    </div>
                </div>
                <button type="button" onClick={getLocation} className="text-sm text-blue-600 underline">
                    📍 Get Current Location
                </button>

                <button type="submit" className="w-full bg-ayur-green text-white p-2 rounded hover:bg-ayur-light">
                    Record to Blockchain
                </button>
            </form>
            {status && <p className="mt-4 text-center font-semibold text-ayur-earth">{status}</p>}
        </div>
    );
};

export default CollectionForm;
