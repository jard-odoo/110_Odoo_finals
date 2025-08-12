import { Fragment, useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

import './navigation.styles.scss';

const Navigation = () => {
  const [Active, setActive] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  // Handle logout and navigation
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    try {
      logout();
      // The useEffect will handle navigation automatically
    } catch (error) {
      console.error('Logout error:', error);
      // Fallback navigation
      navigate('/login', { replace: true });
    }
  };

  return (
    <Fragment>
      <nav className={`navigation ${Active ? 'active' : ''}`}>
        <Link className={`logo-container ${Active ? 'active' : ''}`} to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
          🏠
        </Link>
        
        <div className={`nav-links-container ${Active ? 'active' : ''}`}>
          {isAuthenticated ? (
            <>
              <Link className='nav-link' to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Dashboard
              </Link>
              <Link className='nav-link' to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Rental
              </Link>
              <Link className='nav-link' to='/order/1' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Order
              </Link>
              <Link className='nav-link' to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Product
              </Link>
              <Link className='nav-link' to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Reporting
              </Link>
              <Link className='nav-link' to='/' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Setting
              </Link>
               {isAuthenticated && (
                <div className={`auth-container ${Active ? 'active' : ''}`}>
                  <span className='user-email'>{user?.email}</span>
                  <button className='logout-btn' onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <Link className='nav-link' to='/login' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Login
              </Link>
              <Link className='nav-link' to='/register' style={{ color: 'inherit', textDecoration: 'inherit' }}>
                Register
              </Link>
                    {isAuthenticated && (
                <div className={`auth-container ${Active ? 'active' : ''}`}>
                  <span className='user-email'>{user?.email}</span>
                  <button className='logout-btn' onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </>
          )}
        </div>

       

        <div className={`ham-menu ${Active ? 'active' : ''}`} onClick={() => { setActive(!Active) }}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
      <Outlet />
    </Fragment>
  );
};


export default Navigation;