import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from "../components/Navbar"
import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import { useResponsive } from '../hooks/useResponsive'
const HomePage = () => {
  
   const {sidebarOpen,
    phoneToggleMenu,
    closeMenuIcon}=useResponsive();
  return (
    // <div className="flex ">
    //    <Sidebar isOpen={sidebarOpen} onClose={closeMenuIcon} />
    //   <div className="flex-1">
    //     <Navbar onMenuClick={phoneToggleMenu} />
    //     <Suspense fallback={<p>Loading...</p>}>
    //       <Outlet />
    //     </Suspense>
    //   </div>
    // </div>
    <div className="flex h-screen overflow-hidden">
  {/* Sidebar  */}
  <Sidebar isOpen={sidebarOpen} onClose={closeMenuIcon} />

  {/* Main Content */}
  <div className="flex-1 flex flex-col h-full">
    
    {/* Navbar */}
    <Navbar onMenuClick={phoneToggleMenu} />

    {/* Outlet  */}
    <div className="flex-1 overflow-y-auto no-scrollbar ">
      <Suspense fallback={<p>Loading...</p>}>
        <Outlet />
      </Suspense>
    </div>
  </div>
</div>

  )
}

export default HomePage