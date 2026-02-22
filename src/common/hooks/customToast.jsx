import { toast } from "react-hot-toast";

const cutomToast = (message) => {
  toast.custom((t) => (
    <div
      className={`${
        t.visible ? "animate-enter" : "animate-leave"
      } flex justify-between items-center min-w-[250px] p-4 rounded-md bg-red-800 text-white`}
    >
      <span>🔔 {message}</span>
      <button
        className="ml-4 font-bold"
        onClick={() => toast.dismiss(t.id)} // ✅ manual close works
      >
        ✖
      </button>
    </div>
  ), {
    duration: Infinity, // stays forever
    position: "top-right",
  });
};