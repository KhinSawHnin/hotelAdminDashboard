import BalanceSheetPage from "../finance/pages/BalanceSheetPage";
import ExpensesPage from "../finance/pages/ExpensesPage";
import PaymentListPage from "../finance/pages/PaymentListPage";
import RefundPage from "../finance/pages/RefundPage";



const financeRoute=[
    {
        path:"balance_sheet",
        element:<BalanceSheetPage/>
    },
     {
        path:"balance_expenses",
        element:<ExpensesPage/>
    },
     {
        path:"balance_payment",
        element:<PaymentListPage/>
    },
     {
        path:"balance_refund",
        element:<RefundPage/>
    }
]

export default financeRoute;