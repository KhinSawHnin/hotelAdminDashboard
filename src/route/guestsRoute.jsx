
import CurrentGuestListPage from "../guests/pages/CurrentGuestListPage";
// import CustomerRecordsPage from "../guests/pages/CustomerRecordsPage";
import NewCreateCustomerPage from "../guests/pages/NewCreateCustomerPage";



const guestsRoute=[
    {
        path:"guests",
        element:<CurrentGuestListPage/>
    },
    //  {
    //     path:"guest_records",
    //     element:<CustomerRecordsPage/>
    // },
     {
        path:"guests_create",
        element:<NewCreateCustomerPage/>
    }
]

export default guestsRoute;