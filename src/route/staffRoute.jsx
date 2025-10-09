import BalanceSheetPage from "../finance/pages/BalanceSheetPage";
import StaffDetailPage from "../staff/pages/StaffDetailPage";
import StaffListPage from "../staff/pages/StaffListPage";



const staffRoute=[
    {
        path:"staff",
        element:<StaffListPage/>
    },
    {
        path:"staff_detail/:id",
        element:<StaffDetailPage/>
    }
]

export default staffRoute;