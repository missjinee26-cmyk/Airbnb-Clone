import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';

import { useAuth } from '@/hooks';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [redirect, setRedirect] = useState(false);
  const auth = useAuth();

  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    const response = await auth.register(formData);
    if (response.success) {
      toast.success(response.message);
      setRedirect(true);
    } else {
      toast.error(response.message);
    }
  };

  const handleGoogleLogin = async (credential) => {
    const response = await auth.googleLogin(credential);
    if (response.success) {
      toast.success(response.message);
      setRedirect(true);
    } else {
      toast.error(response.message);
    }
  };

  if (redirect) {
    return <Navigate to="/" />;
  }

  if (auth.user) {
    return <Navigate to={'/account'} />;
  }

  const isValid =
    formData.name.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.password.trim() !== '' &&
    formData.confirmPassword.trim() !== '' &&
    formData.password === formData.confirmPassword;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div
          className={`p-8 rounded-2xl bg-white transition-all duration-300 mb-8 ${
            isValid
              ? 'border-2 border-[#f5385d] shadow-[0_0_30px_rgba(245,56,93,0.4)]'
              : 'border border-gray-100 shadow-sm'
          }`}
        >
          <h1 className="mb-4 text-center text-3xl font-bold text-gray-900 leading-tight">Register</h1>
          <p className="text-center text-gray-600 mb-8">Create your Airbnb Clone account</p>
          <form className="space-y-5" onSubmit={handleFormSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleFormData}
                className={`w-full rounded-xl border py-3 px-4 focus:ring-2 focus:outline-none ${
                  formData.name ? 'border-[#f5385d] focus:ring-[#f5385d]' : 'border-gray-300 focus:ring-gray-300'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleFormData}
                className={`w-full rounded-xl border py-3 px-4 focus:ring-2 focus:outline-none ${
                  formData.email ? 'border-[#f5385d] focus:ring-[#f5385d]' : 'border-gray-300 focus:ring-gray-300'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                name="password"
                type="password"
                placeholder="password"
                value={formData.password}
                onChange={handleFormData}
                className={`w-full rounded-xl border py-3 px-4 focus:ring-2 focus:outline-none ${
                  formData.password ? 'border-[#f5385d] focus:ring-[#f5385d]' : 'border-gray-300 focus:ring-gray-300'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="confirm password"
                value={formData.confirmPassword}
                onChange={handleFormData}
                className={`w-full rounded-xl border py-3 px-4 focus:ring-2 focus:outline-none ${
                  formData.confirmPassword && formData.password === formData.confirmPassword
                    ? 'border-[#f5385d] focus:ring-[#f5385d]'
                    : formData.confirmPassword
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-gray-300'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={!isValid}
              className="w-full py-3 rounded-xl font-bold text-lg transition-all duration-300"
              style={{
                backgroundColor: isValid ? '#f5385d' : '#d1d5db',
                color: isValid ? '#ffffff' : '#9ca3af',
                boxShadow: isValid ? '0 0 20px rgba(245, 56, 93, 0.6)' : 'none',
                cursor: isValid ? 'pointer' : 'not-allowed',
              }}
              onMouseEnter={(e) => {
                if (isValid) {
                  e.target.style.boxShadow = '0 0 30px rgba(245, 56, 93, 0.9)';
                  e.target.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (isValid) {
                  e.target.style.boxShadow = '0 0 20px rgba(245, 56, 93, 0.6)';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              Register
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-gray-50 px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-4">
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  handleGoogleLogin(credentialResponse.credential);
                }}
                onError={() => {
                  console.log('Login Failed');
                }}
                text="continue_with"
                style={{ width: '100%', height: '48px' }}
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already a member?{' '}
              <Link className="text-[#f5385d] font-medium hover:underline" to={'/login'}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
