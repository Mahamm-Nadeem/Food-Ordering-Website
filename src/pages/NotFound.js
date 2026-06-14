import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-orange-600">404</h1>
      <p className="text-xl my-4">Page Not Found</p>
      <Link to="/" className="text-orange-600 underline">Return Home</Link>
    </div>
  );
}