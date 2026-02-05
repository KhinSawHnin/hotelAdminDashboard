export function formatCreatedAt(dateString) {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice();

  return `${year}-${month}-${day}`;
}

export function getTodayAtNoon() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0"); 
  const minutes = String(now.getMinutes()).padStart(2, "0"); 
  return `${year}-${month}-${day}${hours}:${minutes}`;
}

export function getCheckoutDay() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}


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


export function formatMyanmarDateTime(dateString) {
  if (!dateString) return "None";

  const date = new Date(dateString);

  // Convert to Myanmar time
  const options = { timeZone: "Asia/Yangon" };
  const year = date.toLocaleString("en-US", { ...options, year: "numeric" });
  const month = date.toLocaleString("en-US", { ...options, month: "2-digit" });
  const day = date.toLocaleString("en-US", { ...options, day: "2-digit" });

  let hours = date.toLocaleString("en-US", { ...options, hour: "2-digit", hour12: false });
  const minutes = date.toLocaleString("en-US", { ...options, minute: "2-digit" }).padStart(2, "0"); 
     let seconds = date.toLocaleString("en-US", { ...options, second: "2-digit" }).padStart(2, "0"); ;




  hours = parseInt(hours, 10);
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const hoursStr = String(hours).padStart(2, "00");

  return `${year}-${month}-${day} ${hoursStr}:${minutes}:${seconds} ${ampm}`;
}
