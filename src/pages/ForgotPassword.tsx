import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import Logo from "../assets/images/logo.png";

function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset password requested for:', email);
  };

  return (
    <div className="min-h-screen bg-dark-900 bg-grids text-white relative overflow-hidden">          
      <div className="relative container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-md mx-auto text-center">
          <img src={Logo} alt="Aetherum Logo" width={50} className='mx-auto mb-4' />
          <h1 className="text-3xl font-bold mb-12">Forgot Your Password?</h1>

          <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl">
            <p className="text-gray-300 mb-8 text-center">
              Enter your email address and we will send you instruction to reset your password.
            </p>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-left">Email</label>
              <input
                type="email"
                id="email"
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Reset Password
            </button>

            <p className="text-sm text-center mt-6">
              Remember your password?{' '}
              <Link to="/login" className="text-blue-400 hover:text-blue-300">Login</Link>
            </p>
          </form>

          <div className="mt-12 flex justify-center gap-4 text-sm text-gray-400">
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <span>·</span>
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <span>·</span>
            <Link to="/docs" className="hover:text-white">Docs</Link>
            <span>·</span>
            <Link to="/help" className="hover:text-white">Helps</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;