import { useState, useEffect } from 'react';
import { getChain } from '../services/api';
import { Leaf, Factory, FlaskConical, Database, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Records() {
    const [records, setRecords] = useState({ collections: [], processing: [], quality: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('collections');

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const res = await getChain();
            const chain = res.data;

            const collections = [];
            const processing = [];
            const quality = [];

            chain.forEach(block => {
                if (block.data && typeof block.data === 'object') {
                    if (block.data.type === 'COLLECTION') {
                        collections.push({ ...block.data, hash: block.hash, timestamp: block.timestamp });
                    } else if (block.data.type === 'PROCESSING') {
                        processing.push({ ...block.data, hash: block.hash, timestamp: block.timestamp });
                    } else if (block.data.type === 'QUALITY') {
                        quality.push({ ...block.data, hash: block.hash, timestamp: block.timestamp });
                    }
                }
            });

            setRecords({ collections, processing, quality });
        } catch (err) {
            console.error('Failed to fetch records:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const tabs = [
        { id: 'collections', label: 'Collections', icon: Leaf, count: records.collections.length },
        { id: 'processing', label: 'Processing', icon: Factory, count: records.processing.length },
        { id: 'quality', label: 'Quality Tests', icon: FlaskConical, count: records.quality.length },
    ];

    const formatDate = (ts) => new Date(ts).toLocaleString();

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Database className="w-8 h-8 text-ayur-green" />
                    <h1 className="text-3xl font-bold text-ayur-brown">All Records</h1>
                </div>
                <button
                    onClick={fetchRecords}
                    className="flex items-center gap-2 px-4 py-2 bg-ayur-green text-white rounded-lg hover:bg-green-700 transition"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${activeTab === tab.id
                                ? 'border-ayur-green text-ayur-green font-semibold'
                                : 'border-transparent text-gray-500 hover:text-ayur-brown'
                            }`}
                    >
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                        <span className={`px-2 py-0.5 text-xs rounded-full ${activeTab === tab.id ? 'bg-ayur-green text-white' : 'bg-gray-200'
                            }`}>
                            {tab.count}
                        </span>
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <RefreshCw className="w-8 h-8 animate-spin mx-auto text-ayur-green" />
                    <p className="mt-2 text-gray-500">Loading records...</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Collections Tab */}
                    {activeTab === 'collections' && (
                        records.collections.length === 0 ? (
                            <p className="text-center py-8 text-gray-500">No collection records found.</p>
                        ) : (
                            records.collections.map((r, i) => (
                                <div key={i} className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-ayur-brown">{r.id}</h3>
                                            <p className="text-sm text-gray-500">{formatDate(r.timestamp)}</p>
                                        </div>
                                        <Link to={`/scan/${r.id}`} className="text-ayur-green hover:underline text-sm">
                                            View Certificate →
                                        </Link>
                                    </div>
                                    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div><span className="text-gray-500">Collector:</span> <span className="font-medium">{r.collectorId}</span></div>
                                        <div><span className="text-gray-500">Species:</span> <span className="font-medium">{r.species}</span></div>
                                        <div><span className="text-gray-500">Lat:</span> <span className="font-medium">{r.location?.latitude?.toFixed(4)}</span></div>
                                        <div><span className="text-gray-500">Long:</span> <span className="font-medium">{r.location?.longitude?.toFixed(4)}</span></div>
                                    </div>
                                </div>
                            ))
                        )
                    )}

                    {/* Processing Tab */}
                    {activeTab === 'processing' && (
                        records.processing.length === 0 ? (
                            <p className="text-center py-8 text-gray-500">No processing records found.</p>
                        ) : (
                            records.processing.map((r, i) => (
                                <div key={i} className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-ayur-brown">{r.id}</h3>
                                            <p className="text-sm text-gray-500">{formatDate(r.timestamp)}</p>
                                        </div>
                                        <Link to={`/scan/${r.id}`} className="text-ayur-green hover:underline text-sm">
                                            View Certificate →
                                        </Link>
                                    </div>
                                    <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                        <div><span className="text-gray-500">Processor:</span> <span className="font-medium">{r.processorId}</span></div>
                                        <div><span className="text-gray-500">Type:</span> <span className="font-medium">{r.processType}</span></div>
                                        <div><span className="text-gray-500">Input Batches:</span> <span className="font-medium">{r.inputBatchIds?.join(', ')}</span></div>
                                    </div>
                                    {r.notes && <p className="mt-2 text-sm text-gray-600 italic">"{r.notes}"</p>}
                                </div>
                            ))
                        )
                    )}

                    {/* Quality Tab */}
                    {activeTab === 'quality' && (
                        records.quality.length === 0 ? (
                            <p className="text-center py-8 text-gray-500">No quality test records found.</p>
                        ) : (
                            records.quality.map((r, i) => (
                                <div key={i} className={`bg-white rounded-xl shadow p-5 border-l-4 ${r.passed ? 'border-green-500' : 'border-red-500'}`}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-ayur-brown">{r.id}</h3>
                                            <p className="text-sm text-gray-500">{formatDate(r.timestamp)}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${r.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {r.passed ? '✓ PASSED' : '✗ FAILED'}
                                        </span>
                                    </div>
                                    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div><span className="text-gray-500">Lab ID:</span> <span className="font-medium">{r.labId}</span></div>
                                        <div><span className="text-gray-500">Batch:</span> <span className="font-medium">{r.batchId}</span></div>
                                        <div><span className="text-gray-500">Moisture:</span> <span className="font-medium">{r.results?.moisture}%</span></div>
                                        <div><span className="text-gray-500">DNA Match:</span> <span className="font-medium">{r.results?.dnaVerified ? 'Yes' : 'No'}</span></div>
                                    </div>
                                </div>
                            ))
                        )
                    )}
                </div>
            )}
        </div>
    );
}
