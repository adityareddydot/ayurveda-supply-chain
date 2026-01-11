import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Factory, FlaskConical, Search } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="text-center mt-10">
            <h1 className="text-4xl font-bold text-ayur-green mb-4">Ayurvedic Supply Chain</h1>
            <p className="text-xl text-ayur-earth mb-10">Blockchain-Verified Traceability from Farm to Shelf</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                <Link to="/collect" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-center">
                    <Sprout size={48} className="text-ayur-green mb-4" />
                    <h3 className="text-xl font-semibold">Farmer / Collector</h3>
                    <p className="text-gray-500 mt-2">Log Harvest Geo-tags</p>
                </Link>

                <Link to="/process" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-center">
                    <Factory size={48} className="text-ayur-earth mb-4" />
                    <h3 className="text-xl font-semibold">Processor</h3>
                    <p className="text-gray-500 mt-2">Log Drying & Grinding</p>
                </Link>

                <Link to="/quality" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-center">
                    <FlaskConical size={48} className="text-blue-500 mb-4" />
                    <h3 className="text-xl font-semibold">Quality Lab</h3>
                    <p className="text-gray-500 mt-2">Upload Test Results</p>
                </Link>

                <Link to="/chain" className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-center">
                    <Search size={48} className="text-purple-500 mb-4" />
                    <h3 className="text-xl font-semibold">Public Ledger</h3>
                    <p className="text-gray-500 mt-2">Verify Provenance</p>
                </Link>
            </div>

            <div className="mt-12 p-8 bg-ayur-green text-white rounded-lg mx-4">
                <h2 className="text-2xl font-bold mb-4">Consumer Transparency</h2>
                <p>Scan the QR code on any product to see its full journey.</p>
            </div>
        </div>
    );
};

export default Dashboard;
