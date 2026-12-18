using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Security.Claims;
using System.Security.Principal;
using System.Web;
using System.Web.Mvc;

namespace SEZ.Controllers
{
    public class LoginController : Controller
    {
        // GET: Login
        public ActionResult Index(string usr = null)
        {
            //    if (string.IsNullOrEmpty(usr))
            //    {
            //        IDictionary<string, string> usr1 = new Dictionary<string, string>();
            //        usr1.Add("DomainId", GetWindowUser());
            //        usr1.Add("Password", ConfigurationManager.AppSettings["MstPassword"].ToString());
            //        @ViewBag.CurUsr = usr1;
            //    }
            return View();
        }

        public ActionResult Validate(string DomainId, string Password)
        {
            return RedirectToAction("index");
        }

        public string GetWindowUser()
        {
            string res = string.Empty;
            try
            {
                ClaimsIdentity identity;
                if (Convert.ToBoolean(ConfigurationManager.AppSettings["IsCheckProdIdentity"]))
                    identity = HttpContext.User.Identity as WindowsIdentity; // For production
                else
                    identity = WindowsIdentity.GetCurrent(); // For TFS

                var currentLoginId = identity.Name;
                string[] arr = currentLoginId.Split('\\');
                if (arr[0] == "SUZLON")
                    res = arr[1];
            }
            catch (Exception)
            {
            }
            return res;
        }
    }
}