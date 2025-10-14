
import CurrentGuestListPage from "../guests/pages/CurrentGuestListPage";
import CustomerRecordsPage from "../guests/pages/CustomerRecordsPage";
import GuestsListPage from "../guests/pages/GuestsListPage";
import NewCreateCustomerPage from "../guests/pages/NewCreateCustomerPage";



const guestsRoute=[
    {
        path:"guests",
        element:<GuestsListPage/>
    },
     {
        path:"guests_edit/:id",
        element:<GuestsListPage/>
    },
     {
        path:"guests_detail/:id",
        element:<GuestsListPage/>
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