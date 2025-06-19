import React from 'react';
import './Layout.scss';
import NavbarHeaderNew from "components/Header/NavbarHeaderNew";
import NavbarHeader from "components/Header/NavbarHeader";
interface LayoutProps {
  className?: string;
  contentClassName?: string;
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ className = '', contentClassName = '', children }) => {
  // const logOut = () => {
  //   sessionStorage.removeItem('token')
  //   localStorage.removeItem('token')
  //   window.location.href = '/dang-nhap'
  // }

  return (
    <>
      <div className={`app menu-collapsed ${className}`}>

        <NavbarHeaderNew></NavbarHeaderNew>
        <div className='app-main'>
          <NavbarHeader></NavbarHeader>
          {/* <Header /> */}
          <div className={`app-content ${contentClassName}`}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout;
