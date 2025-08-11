import { Fragment, useState } from 'react';
import {  Outlet, Link } from 'react-router-dom';
// import { ReactComponent as CrwnLogo } from '../../assets/crown.svg';

import './navigation.styles.scss';


const Navigation = () => {
  const [Active, setActive] = useState(false);

  return (
    <Fragment>
      <nav className={`navigation  ${Active ? 'active':''}`}>
        <Link className={`logo-container  ${Active ? 'active':''}`} to='/' style={{ color: 'inherit', textDecoration: 'inherit'}}>
          🏠
        </Link>
        <div className={`nav-links-container  ${Active ? 'active':''}`}>
            <Link className='nav-link' to='/' style={{color: 'inherit', textDecoration: 'inherit'}}>
                Home
            </Link>
            <Link className='nav-link' to='/sign-in' style={{color: 'inherit', textDecoration: 'inherit'}}>
                Sign In
            </Link>
            <Link className='nav-link' to='/register' style={{color: 'inherit', textDecoration: 'inherit'}}>
                Register
            </Link>
        </div>
        <div class={`ham-menu ${Active ? 'active':''}`} onClick={() => {setActive(!Active)}}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
      <Outlet />
    </Fragment>
    // <Fragment>
    //   <div className={`nav-links-container  ${Active ? 'active':''}`}>
    //     <Link className='nav-link' to='/' style={{color: 'inherit', textDecoration: 'inherit'}}>
    //       Home
    //     </Link>
    //     <Link className='nav-link' to='/item/add' style={{color: 'inherit', textDecoration: 'inherit'}}>
    //       Add New
    //     </Link>
    //     <Link className='nav-link' to='/sign-in' style={{color: 'inherit', textDecoration: 'inherit'}}>
    //       SIGN IN
    //     </Link>
    //   </div>
       
    //   {/* <nav className='navigation'> */}
    //     {/* <Link className='logo-container' to='/' style={{ color: 'inherit', textDecoration: 'inherit'}}>
    //         💁
    //     </Link> */}
    //     {/* <div className='nav-links-container'>
    //       <span></span>
    //       <span></span>
    //       <span></span>
    //     </div>
    //   </nav> */}
    //   <nav>
        // <div class={`ham-menu ${Active ? 'active':''}`} onClick={() => {setActive(!Active)}}>
        //   <span></span>
        //   <span></span>
        //   <span></span>
        // </div>
    //   </nav>

    // </Fragment>
  );
}


export default Navigation;