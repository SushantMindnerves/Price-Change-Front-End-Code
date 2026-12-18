using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Finance.Controllers
{
    public class VendorBlockController : Controller
    {
        // GET: Finance/VendorBUnlock
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult approval(string portfolioId = null)
        {
            return View();
        }
        public ActionResult Initiator(string InstaceId = null)
        {
            return View();
        }
        public ActionResult NeedCorrection()
        {
            return View();
        }
        public ActionResult VendorBlockReport()
        {
            return View();
        }
        public ActionResult VendorBlockTransferRequest()
        {
            return View();
        }
    }
}