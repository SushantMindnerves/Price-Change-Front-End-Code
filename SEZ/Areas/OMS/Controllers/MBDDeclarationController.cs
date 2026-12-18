using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Areas.OMS.Controllers
{
    public class MBDDeclarationController : Controller
    {
        // GET: OMS/MBDDeclaration
        //  public ActionResult MBDDeclaration(string MBDID)
        public ActionResult MBDDeclaration()
        {
            return View();
        }

        public ActionResult MBDINFO()
        {
             return View();
        }

    }
}