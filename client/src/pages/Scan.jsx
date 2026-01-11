import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getChain } from '../services/api';
import { Sprout, Factory, FlaskConical, MapPin, CheckCircle, XCircle } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

const Scan = () => {
    const { id } = useParams();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch full chain and filter.
        // In real app, API should do this.
        getChain().then(res => {
            const fullChain = res.data;
            // Simple filter: Find blocks containing this ID in any field or as primary ID.
            // Simplified logic: Just dump everything for now or filter loosely.
            // Let's filter blocks where data.id == id or data.batchId == id or data.inputBatchIds contains id.

            // Just displaying ALL events for Demo comfort if ID matches.
            const related = fullChain.filter(b => {
                if (!b.data) return false;
                const d = b.data;
                return d.id === id || d.batchId === id || (d.inputBatchIds && d.inputBatchIds.includes(id));
            });
            setHistory(related);
            setLoading(false);
        });
    }, [id]);

    const getIcon = (type) => {
        switch (type) {
            case 'COLLECTION': return <Sprout className="w-6 h-6 text-white" />;
            case 'PROCESSING': return <Factory className="w-6 h-6 text-white" />;
            case 'QUALITY': return <FlaskConical className="w-6 h-6 text-white" />;
            default: return <MapPin className="w-6 h-6 text-white" />;
        }
    };

    const getColor = (type) => {
        switch (type) {
            case 'COLLECTION': return 'bg-green-500';
            case 'PROCESSING': return 'bg-amber-600';
            case 'QUALITY': return 'bg-blue-500';
            default: return 'bg-gray-400';
        }
    };

    if (loading) return <div className="text-center mt-10">Searching Blockchain...</div>;

    if (history.length === 0) return (
        <div className="text-center mt-10">
            <h2 className="text-2xl text-gray-500">No records found for ID: {id}</h2>
            <p className="mt-4">Try recording some events first!</p>
        </div>
    );

    return (
        <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-xl">
            <div className="text-center mb-8 border-b pb-4">
                <h1 className="text-3xl font-bold text-ayur-green mb-2">Provenance Certificate</h1>
                <p className="text-gray-500">Immutable Record from Public Ledger</p>
                <div className="mt-4 flex justify-center">
                    <QRCodeCanvas value={`http://localhost:5173/scan/${id}`} size={100} />
                </div>
                <p className="text-xs text-gray-400 mt-2">{id}</p>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {history.map((block, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${getColor(block.data.type)}`}>
                            {getIcon(block.data.type)}
                        </div>

                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow">
                            <div className="flex items-center justify-between space-x-2 mb-1">
                                <span className="font-bold text-gray-900">{block.data.type}</span>
                                <span className="text-xs text-gray-500">{new Date(block.timestamp).toLocaleString()}</span>
                            </div>
                            <div className="text-sm text-gray-700">
                                {block.data.type === 'COLLECTION' && (
                                    <>
                                        <p>Species: <strong>{block.data.species}</strong></p>
                                        <p>Geo: {block.data.location?.latitude}, {block.data.location?.longitude}</p>
                                    </>
                                )}
                                {block.data.type === 'PROCESSING' && (
                                    <>
                                        <p>Process: <strong>{block.data.processType}</strong></p>
                                        <p>Facility: {block.data.metadata?.facility}</p>
                                    </>
                                )}
                                {block.data.type === 'QUALITY' && (
                                    <>
                                        <div className="flex items-center gap-2">
                                            <span>Result:</span>
                                            {block.data.passed ?
                                                <span className="text-green-600 flex items-center gap-1 font-bold"><CheckCircle size={14} /> PASSED</span> :
                                                <span className="text-red-600 flex items-center gap-1 font-bold"><XCircle size={14} /> FAILED</span>
                                            }
                                        </div>
                                        <p>Moisture: {block.data.results?.moisture}%</p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center bg-green-50 p-4 rounded border border-green-200">
                <h3 className="text-lg font-semibold text-green-800">Verified Ayurvedic Authenticity</h3>
                <p className="text-green-600 text-sm">This product serves as a verified example of sustainable sourcing.</p>
            </div>

            {/* Shareable Link Section */}
            <div className="mt-8 bg-gradient-to-r from-ayur-green/10 to-green-50 p-6 rounded-xl border border-green-200">
                <h3 className="text-xl font-bold text-ayur-brown mb-4 text-center">📤 Share This Certificate</h3>

                {/* Product Summary */}
                <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                    <h4 className="font-semibold text-gray-700 mb-2">Product Information</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <div><span className="text-gray-500">ID:</span> <span className="font-mono text-xs">{id}</span></div>
                        {history[0]?.data?.species && (
                            <div><span className="text-gray-500">Species:</span> <strong>{history[0].data.species}</strong></div>
                        )}
                        {history[0]?.data?.collectorId && (
                            <div><span className="text-gray-500">Collector:</span> {history[0].data.collectorId}</div>
                        )}
                        <div><span className="text-gray-500">Events:</span> {history.length} recorded</div>
                    </div>
                </div>

                {/* QR Code */}
                <div className="flex justify-center mb-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <QRCodeCanvas value={`${window.location.origin}/scan/${id}`} size={150} />
                    </div>
                </div>

                {/* Shareable Link */}
                <div className="flex flex-col items-center gap-2">
                    <p className="text-sm text-gray-600">Scan QR or share this link:</p>
                    <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border w-full max-w-md">
                        <input
                            type="text"
                            readOnly
                            value={`${window.location.origin}/scan/${id}`}
                            className="flex-1 bg-transparent text-sm font-mono text-gray-700 outline-none"
                        />
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(`${window.location.origin}/scan/${id}`);
                                alert('Link copied to clipboard!');
                            }}
                            className="px-3 py-1 bg-ayur-green text-white text-sm rounded hover:bg-green-700 transition"
                        >
                            Copy
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Scan;
