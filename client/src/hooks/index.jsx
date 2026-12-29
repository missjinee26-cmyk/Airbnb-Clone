import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from "../utils/axios";

const AuthContext = createContext(null);
const PlaceContext = createContext(null);

export { AuthContext, PlaceContext };

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const usePlaces = () => {
  const context = useContext(PlaceContext);
  if (!context) {
    throw new Error('usePlaces must be used within a PlaceProvider');
  }
  return context;
};

export const useProvideAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // fetch user profile
      axiosInstance
        .get('/users/profile')
        .then((res) => {
          setUser(res.data.user || res.data);
        })
        .catch(() => {
          localStorage.removeItem('token');
          delete axiosInstance.defaults.headers.common['Authorization'];
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    try {
      const res = await axiosInstance.post('/users/login', credentials);
      const { token, user: userData } = res.data;
      localStorage.setItem('token', token);
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData);
      return { success: true, message: 'Login successful' };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Login failed',
      };
    }
  };

  const register = async (userData) => {
    try {
      const res = await axiosInstance.post('/users/register', userData);
      return { success: true, message: res.data.message || 'Registration successful' };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed',
      };
    }
  };

  const googleLogin = async (credential) => {
    try {
      const res = await axiosInstance.post('/users/google/auth', { name: '', email: '', credential });
      const { token, user: userData } = res.data;
      localStorage.setItem('token', token);
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData);
      return { success: true, message: 'Google login successful' };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Google login failed',
      };
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    delete axiosInstance.defaults.headers.common['Authorization'];
    setUser(null);
    window.location.href = '/login';
  }, []);

  return {
    user,
    login,
    register,
    googleLogin,
    logout,
    loading,
  };
};

export const AuthProvider = ({ children }) => {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useProvidePlaces = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get('/places/')
      .then((res) => {
        setPlaces(res.data.places || res.data || []);
      })
      .catch(() => setPlaces([]))
      .finally(() => setLoading(false));
  }, []);

  return {
    places,
    setPlaces,
    loading,
    setLoading,
  };
};

export const PlaceProvider = ({ children }) => {
  const allPlaces = useProvidePlaces();
  return <PlaceContext.Provider value={allPlaces}>{children}</PlaceContext.Provider>;
};
