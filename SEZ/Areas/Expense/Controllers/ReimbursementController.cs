using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Expense.Controllers
{
    public class ReimbursementController : Controller
    {
        // GET: Expense/Reimbursement
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult Initiator()
        {
            return View();
        }

        public ActionResult approval(string portfolioId = null)
        {
            return View();
        }

        public ActionResult Search()
        {
            return View();
        }
        
        public ActionResult MobileExpenseLimit()
        {
            return View();
        }
        public ActionResult SearchOtherExpense()
        {
            return View();
        }
    }
}