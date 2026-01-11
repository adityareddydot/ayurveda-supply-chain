import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Leaf, Box, CheckCircle, Search } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-ayur-green text-ayur-cream p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                    <Leaf className="w-6 h-6" /> AyurTrace
                </Link>
                <div className="flex gap-6">
                    <Link to="/collect" className="hover:text-ayur-light flex items-center gap-1"><Leaf size={18} /> Collect</Link>
                    <Link to="/process" className="hover:text-ayur-light flex items-center gap-1"><Box size={18} /> Process</Link>
                    <Link to="/quality" className="hover:text-ayur-light flex items-center gap-1"><CheckCircle size={18} /> Quality</Link>
                    <Link to="/records" className="hover:text-ayur-light flex items-center gap-1"><Search size={18} /> Records</Link>
                    <Link to="/chain" className="hover:text-ayur-light flex items-center gap-1"><Search size={18} /> Explorer</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
