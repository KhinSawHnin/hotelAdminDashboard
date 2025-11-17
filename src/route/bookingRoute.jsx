
import NewCreateReservationPage from "../bookings/pages/NewCreateReservationPage";
import ReservationDetailPage from "../bookings/pages/ReservationDetailPage";
import ReservationEditPage from "../bookings/pages/ReservationEditPage";
import ReservationListPage from "../bookings/pages/ReservationListPage";
import ReservationRecordsPage from "../bookings/pages/ReservationRecordsPage";
import NewCreateCustomerPage from "../guests/pages/NewCreateCustomerPage";



const bookingRoute=[
    {
        path:"reservation",
        element:<ReservationListPage/>
    },
     {
        path:"reservation_register",
        element:<NewCreateReservationPage/>
    },

    {
        path:"reservation_detail/:id",
        element:<ReservationDetailPage/>
    },
    {
        path:"reservation_records",
        element:<ReservationRecordsPage/>
    },
    {
        path:"reservation_edit/:id",
        element:<ReservationEditPage/>

    }
]

export default bookingRoute;