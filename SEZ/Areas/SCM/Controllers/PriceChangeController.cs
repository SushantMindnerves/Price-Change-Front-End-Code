using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.SCM.Controllers
{
    public class PriceChangeController : Controller
    {
        // GET: SCM/PriceChange
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult Initiator()
        {
            return View();
        }
        public ActionResult Approval()
        {
            return View();
        }
        public ActionResult NeedAmendment()
        {
            return View();
        }
        public ActionResult PriceChangeReport()
        {
            return View();
        }
    }
}