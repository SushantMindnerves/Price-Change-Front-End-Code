using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.Finance.Controllers
{
    public class BankKeyController : Controller
    {
        // GET: Finance/BankKey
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
    }
}