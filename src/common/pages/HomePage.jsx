import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from "../components/Navbar"
import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import { Client } from '@stomp/stompjs'
import { useRef, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useResponsive } from '../hooks/useResponsive'
import { BsXLg } from "react-icons/bs";
const HomePage = () => {
  
   const {sidebarOpen,
    phoneToggleMenu,
    closeMenuIcon } = useResponsive();
    const subscriptionRef = useRef(null);
  const clientRef = useRef(null);
const customToast = (message) => {
  toast.custom((t) => (
    <div
      className={`${
        t.visible ? "animate-enter" : "animate-leave"
      } flex justify-between items-center min-w-[250px] p-4 rounded-md bg-red-800 text-white`}
    >
      <span>🔔 {message}</span>
      <button
        className="ml-4 font-bold te text-white"
        onClick={() => toast.dismiss(t.id)} 
      >
      <BsXLg className='font-semibold size-6'/>

      </button>
    </div>
  ), {
    duration: Infinity, // stays forever
    position: "top-right",
  });
};
  useEffect(() => {
    const socketUrl = `${import.meta.env.VITE_WS_NOTI}`;
    const client = new Client({
      brokerURL: socketUrl,
      debug: () => {},
      onConnect: () => {
        console.log("Critical ws connected");
        subscriptionRef.current = client.subscribe("/topic/checkout-reminders", (msg) => {
          try {
            const message = msg.body;

       console.log("message",message)
    customToast(message)

          } catch {
            console.error("Error processing real-time updates.");
          }
        });
      },
      onStompError: () => {},
      onWebSocketError: () => {},
    });
    client.activate();
    clientRef.current = client;
    return () => {
      if (subscriptionRef.current && client.connected) {
        subscriptionRef.current.unsubscribe();
      }
      client.deactivate();
    };
  }, []);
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