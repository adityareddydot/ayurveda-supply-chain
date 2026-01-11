import React, { useState } from 'react';
import { recordProcessing } from '../services/api';

const ProcessingForm = () => {
    const [formData, setFormData] = useState({
        processorId: '',
        inputBatchIds: '',
        processType: 'Drying',
        notes: ''
    });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                processorId: formData.processorId,
                inputBatchIds: formData.inputBatchIds.split(',').map(s => s.trim()),
                processType: formData.processType,
                metadata: {
                    notes: formData.notes,
                    facility: "AyurProcess Hub 1"
                }
            };
            await recordProcessing(payload);
            setStatus('Processing Step Recorded Successfully!');
        } catch (error) {
            setStatus('Error: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-ayur-earth mb-4">Processing Entry</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Processor ID</label>
                    <input
                        type="text"
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.processorId}
                        onChange={e => setFormData({ ...formData, processorId: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Input Batch IDs (comma separated)</label>
                    <input
                        type="text"
                        placeholder="COL-170..., COL-171..."
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.inputBatchIds}
                        onChange={e => setFormData({ ...formData, inputBatchIds: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Process Type</label>
                    <select
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.processType}
                        onChange={e => setFormData({ ...formData, processType: e.target.value })}
                    >
                        <option>Drying</option>
                        <option>Grinding</option>
                        <option>Extraction</option>
                        <option>Packaging</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Notes / Temp / Humidity</label>
                    <textarea
                        className="mt-1 block w-full p-2 border rounded"
                        value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    />
                </div>

                <button type="submit" className="w-full bg-ayur-earth text-white p-2 rounded hover:opacity-90">
                    Record Processing
                </button>
            </form>
            {status && <p className="mt-4 text-center font-semibold text-ayur-green">{status}</p>}
        </div>
    );
};

export default ProcessingForm;
