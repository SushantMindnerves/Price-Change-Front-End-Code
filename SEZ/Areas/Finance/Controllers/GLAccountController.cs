using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Finance.Controllers
{
    public class GLAccountController : Controller
    {
        // GET: Finance/GLAccount
       

       
        public ActionResult Create()
        {
            return View();
        }
        public ActionResult Approval(string portfolioId = null)
        {
            return View();
        }

        public ActionResult Initiator(string InstaceId = null)
        {
            return View();
        }
    }
}