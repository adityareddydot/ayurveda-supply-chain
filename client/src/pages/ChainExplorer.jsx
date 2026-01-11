import React, { useEffect, useState } from 'react';
import { getChain } from '../services/api';
import { Link } from 'react-router-dom';

const ChainExplorer = () => {
    const [chain, setChain] = useState([]);

    useEffect(() => {
        getChain().then(res => setChain(res.data));
    }, []);

    return (
        <div className="max-w-4xl mx-auto mt-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 font-mono">Blockchain Ledger</h2>
            <div className="space-y-4">
                {chain.map((block, index) => (
                    <div key={index} className="bg-white p-4 rounded shadow border-l-4 border-ayur-earth font-mono text-sm break-all">
                        <div className="flex justify-between text-gray-500 mb-2">
                            <span>Block #{index}</span>
                            <span>{new Date(block.timestamp).toLocaleString()}</span>
                        </div>
                        <div className="bg-gray-100 p-2 rounded mb-2">
                            <strong>Hash:</strong> {block.hash}
                        </div>
                        <div className="bg-gray-100 p-2 rounded mb-2">
                            <strong>Prev:</strong> {block.previousHash}
                        </div>
                        <div className="bg-ayur-cream p-3 rounded text-ayur-green overflow-auto">
                            <strong>Data:</strong>
                            <pre>{JSON.stringify(block.data, null, 2)}</pre>
                        </div>
                        {block.data && (block.data.id || block.data.batchId) && (
                            <Link to={`/scan/${block.data.id || block.data.batchId}`} className="text-blue-500 underline mt-2 block">
                                Trace This ID
                            </Link>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChainExplorer;
