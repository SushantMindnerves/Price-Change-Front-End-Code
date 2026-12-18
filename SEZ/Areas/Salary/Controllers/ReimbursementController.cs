using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Salary.Controllers
{
    public class ReimbursementController : Controller
    {
        // GET: Salary/Reimbursement
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult Initiator()
        {
            return View();
        }

        public ActionResult approval(string portfolioId=null)
        {
            return View();
        }

        public ActionResult Search()
        {
            return View();
        }

        public ActionResult PortalAccess()
        {
            return View();
        }
    }
}