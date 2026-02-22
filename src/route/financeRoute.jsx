import BalanceSheetPage from "../finance/pages/BalanceSheetPage";
import ExpenseEditPage from "../finance/pages/ExpenseEditPage";
import ExpensesPage from "../finance/pages/ExpensesPage";
import PaymentListPage from "../finance/pages/PaymentListPage";
import RefundPage from "../finance/pages/RefundPage";
import ExpenseDetailPage from "../finance/pages/ExpenseDetailPage";
import PaymentDetailPage from "../finance/pages/PaymentDetailPage";
import PricingPage from "../finance/pages/PricingPage";
import PricingEditPage from "../finance/pages/PricingEditPage";

import NewBalanceSheetPage from "../finance/pages/NewBalanceSheetPage";
const financeRoute=[
    {
        path:"balance_sheet",
        element:<BalanceSheetPage/>
    },
       {
        path:"new_balance_sheet",
        element:<NewBalanceSheetPage/>
    },
     {
        path:"balance_expenses",
        element:<ExpensesPage/>
    },
    {
        path: "balance_expenseDetail/:id",
        element:<ExpenseDetailPage/>
    },
    {
        path:"balance_expenseEdit/:id",
        element:<ExpenseEditPage/>
    },
     {
        path:"balance_payment",
        element:<PaymentListPage/>
    },
     {
        path:"balance_refund",
        element:<RefundPage/>
    },
    {
        path: "balance_refundDetail/:id",
        element: <PaymentDetailPage/>
     },
      {
        path:"pricing_list",
        element:<PricingPage/>
    },
    {
        path:"pricing_edit/:id",
        element:<PricingEditPage/>
    },
]

export default financeRoute;