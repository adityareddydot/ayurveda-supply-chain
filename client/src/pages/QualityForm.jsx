import React, { useState } from 'react';
import { recordQuality } from '../services/api';

const QualityForm = () => {
    const [formData, setFormData] = useState({
        labId: '',
        batchId: '',
        moisture: '',
        pesticide: 'None',
        dnaMatch: 'true'
    });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                labId: formData.labId,
                batchId: formData.batchId,
                testType: 'Standard Panel',
                results: {
                    moisture: parseFloat(formData.moisture),
                    pesticide: formData.pesticide,
                    dnaMatch: formData.dnaMatch === 'true'
                }
            };
            const res = await recordQuality(payload);
            setStatus(res.data.passed ? '✅ Test Passed & Recorded' : '❌ Test Failed & Recorded');
        } catch (error) {
            setStatus('Error: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Quality Lab Test</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Lab ID</label>
                    <input
                        type="text"
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.labId}
                        onChange={e => setFormData({ ...formData, labId: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Target Batch ID</label>
                    <input
                        type="text"
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.batchId}
                        onChange={e => setFormData({ ...formData, batchId: e.target.value })}
                        required
                    />
                </div>

                <div className="p-4 bg-gray-50 rounded border">
                    <h3 className="font-semibold mb-2">Test Results</h3>
                    <div>
                        <label className="block text-xs font-medium text-gray-700">Moisture % (Max 10)</label>
                        <input
                            type="number"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.moisture}
                            onChange={e => setFormData({ ...formData, moisture: e.target.value })}
                            required
                        />
                    </div>
                    <div className="mt-2">
                        <label className="block text-xs font-medium text-gray-700">Pesticide Found?</label>
                        <input
                            type="text"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.pesticide}
                            onChange={e => setFormData({ ...formData, pesticide: e.target.value })}
                        />
                    </div>
                    <div className="mt-2">
                        <label className="block text-xs font-medium text-gray-700">DNA Match?</label>
                        <select
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.dnaMatch}
                            onChange={e => setFormData({ ...formData, dnaMatch: e.target.value })}
                        >
                            <option value="true">Yes</option>
                            <option value="false">No</option>
                        </select>
                    </div>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                    Submit Results
                </button>
            </form>
            {status && <p className="mt-4 text-center font-semibold text-lg">{status}</p>}
        </div>
    );
};

export default QualityForm;
