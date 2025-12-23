import { useState } from "react";

const useToggleMenus = (initialMenus = {}) => {
  const [expandedMenus, setExpandedMenus] = useState(initialMenus);

 
  const toggleMenu = (menuKey) => {
    setExpandedMenus((prev) => ({
      [menuKey]: !prev[menuKey], // toggle the selected menu
    }));
  };

 
//   Check if a menu is open
  
  const isOpen = (menuKey) => !!expandedMenus[menuKey];

//    Close all menus
  
  const resetMenus = () => {
    setExpandedMenus({});
  };

  return { expandedMenus, toggleMenu, isOpen, resetMenus };
};

export default useToggleMenus;
