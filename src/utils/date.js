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


