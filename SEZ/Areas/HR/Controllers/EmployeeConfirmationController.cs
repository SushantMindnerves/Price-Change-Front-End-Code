using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.HR.Controllers
{
    public class EmployeeConfirmationController : Controller
    {
        // GET: HR/EmployeeConfirmation
        public ActionResult Index(string portfolioId = null)
        {
            return View();
        }

        public ActionResult Initiator(string InstaceId = null)
        {
            return View();
        }

        public ActionResult EmpConf_Report()
        {
            return View();
        }
    }
}