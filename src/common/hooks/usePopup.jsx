import { useCallback, useState } from "react";

/*************  ✨ Windsurf Command 🌟  *************/
export function usePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false); 
 


  const open = useCallback((data = null) => {
    setPopupData(data);
    setIsOpen(true);
    setIsEditMode(false); // Ensure we are in view mode when opening
    
  },[]);


  const close =useCallback( () => {
    setIsOpen(false);
    setPopupData(null);
    setIsEditMode(false);
  },[]);

  const openEdit = () => {
    setIsEditMode(true);
    setIsOpen(true); // Ensure popup remains open
  };

  return { isOpen, popupData, isEditMode, open, close, openEdit };
}
/*******  2737fb1a-5b7c-4ec1-9514-3922c54027f3  *******/