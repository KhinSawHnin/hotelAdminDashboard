
import CurrentGuestListPage from "../guests/pages/CurrentGuestListPage";
import CustomerRecordsPage from "../guests/pages/CustomerRecordsPage";
import GuestDetailPage from "../guests/pages/GuestDetailPage";
import GuestEditPage from "../guests/pages/GuestEditPage";
import GuestsListPage from "../guests/pages/GuestsListPage";
import NewCreateCustomerPage from "../guests/pages/NewCreateCustomerPage";



const guestsRoute=[
    {
        path:"guests",
        element:<GuestsListPage/>
    },
     {
        path:"guests_register",
        element:<NewCreateCustomerPage/>
    },
     {
        path:"guests_edit/:id",
        element:<GuestEditPage/>
    },
     {
        path:"guests_detail/:id",
        element:<GuestDetailPage/>
    },
     {
        path:"guests_records",
        element:<CustomerRecordsPage/>
    },
     {
        path:"guests_create",
        element:<NewCreateCustomerPage/>
    }
]

export default guestsRoute;