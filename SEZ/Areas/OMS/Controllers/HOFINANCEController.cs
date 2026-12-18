using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.OMS.Controllers
{
    public class HOFINANCEController : Controller
    {
        // GET: OMS/HOFINANCE
        public ActionResult HOFINANCEMBDINFO()
        {
            return View();
        }

        public ActionResult HOFINANCEMBDDECLARATION()
        {
            return View();
        }
    }
}