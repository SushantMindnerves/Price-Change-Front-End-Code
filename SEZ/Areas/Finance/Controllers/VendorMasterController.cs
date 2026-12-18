using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Finance.Controllers
{
    public class VendorMasterController : Controller
    {
        // GET: Finance/VendorMaster
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult approval(string portfolioId = null)
        {
            return View();
        }
        public ActionResult Report()
        {
            return View();
        }       
    }
}