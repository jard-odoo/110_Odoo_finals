import Login from './routes/login/Login';
import Register from './routes/signup/Register';
import Navigation from './routes/navigation/navigation';
import Home from './routes/home/home.component';
import ProductPage from './routes/ProductPage/ProductPage';
import OrderPage from './routes/OrderPage/OrderPage';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute/ProtectedRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path='/' element={<Navigation />}>
          <Route index element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path='product/:id' element={<ProtectedRoute><ProductPage /></ProtectedRoute>} />
          <Route path='order/:id' element={<ProtectedRoute><OrderPage /></ProtectedRoute>} />
        </Route>
        
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
