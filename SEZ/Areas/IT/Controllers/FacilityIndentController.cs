using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.IT.Controllers
{
    public class FacilityIndentController : Controller
    {
        // GET: IT/FacilityIndent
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