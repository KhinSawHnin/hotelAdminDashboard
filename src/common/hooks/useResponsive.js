import { useState } from "react";


export const useResponsive=()=>{
     const [sidebarOpen, setSidebarOpen] = useState(false);
     

  const phoneToggleMenu = () => {
   setSidebarOpen((prev) => !prev);
  //  console.log("Sidebar closed");
  };
  const openMenuIcon=()=>{
    setSidebarOpen(true);
  }
  const closeMenuIcon = () => {
    setSidebarOpen(false);
      // console.log("Sidebar closed");
  };

  return{
    openMenuIcon,
    sidebarOpen,
    phoneToggleMenu,
    closeMenuIcon
  }
}