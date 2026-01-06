export function formatCreatedAt(dateString) {
    const date = new Date(dateString);
  
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice();
  
    // let hours = date.getHours();
    // const minutes = String(date.getMinutes()).padStart(2, '0');
    // const ampm = hours >= 12 ? ' PM' : ' AM';
  
    // hours = hours % 12 || 12;
  
    return `${year}-${month}-${day}`;
  }
  

export function getTodayAtNoon() {
   const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}T12:00:00`;

}

// export function getToday(date) {
//     const d = date ? new Date(date) : new Date();
//   d.setHours(12, 0, 0, 0); // 12:00 PM
//   return d;
// }

// export function getDateTime(dateString) {
//     const date = new Date(dateString);
  
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = String(date.getFullYear()).slice();

//     const hours = String(date.getHours()).padStart(2, "0");
//     const minutes = String(date.getMinutes()).padStart(2, "0");
  
//     // let hours = date.getHours();
//     // const minutes = String(date.getMinutes()).padStart(2, '0');
//     // const ampm = hours >= 12 ? ' PM' : ' AM';
  
//     // hours = hours % 12 || 12;
  
//       return `${year}-${month}-${day}T${hours}:${minutes}:00`;
//   }
  export function getDateTime(dateString) {
  const date = new Date(dateString);

//   console.log("date",dateString);
// console.log("date string",new Date(dateString).toString());
// console.log("date is",new Date(dateString).toISOString());
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}T${hh}:${min}:00`;
}


  export const formatDateTime12Hour = (isoString) => {
  const date = new Date(isoString);

  const datePart = date.toISOString().split("T")[0]; // YYYY-MM-DD

  const timePart = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return `${datePart} ${timePart}`;
};
