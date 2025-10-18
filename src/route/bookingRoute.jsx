
import BookingListPage from "../bookings/pages/BookingListPage";
import ReservationDetailPage from "../bookings/pages/ReservationDetailPage";
import ReservationEditPage from "../bookings/pages/ReservationEditPage";



const bookingRoute=[
    {
        path:"reservation",
        element:<BookingListPage/>
    },
    {
        path:"reservation_detail:/id",
        element:<ReservationDetailPage/>
    },
    {
        path:"reservation_edit:/id",
        element:<ReservationEditPage/>

    }
]

export default bookingRoute;