using System;
using System.Collections.Generic;
using System.Configuration;
using System.DirectoryServices;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.UI;

namespace SEZ.Controllers
{
    public class DashboardController : Controller
    {
        // GET: Dashboard
        public ActionResult Index(string Param = "33890")
        {
            if (!string.IsNullOrEmpty(Param))
            {
                string Domain_Id = string.Empty;
                try
                {
                    //Domain_Id = System.Text.ASCIIEncoding.ASCII.GetString(Convert.FromBase64String(Param));           
                    Domain_Id = Param;           
                    UserInfo clsUser = ADValidation(Domain_Id);
                    if (clsUser != null && !string.IsNullOrEmpty(clsUser.Email))
                    {
                        HttpCookie sosDomainCookies = new HttpCookie("sosDomain");
                        sosDomainCookies.Value = clsUser.Domain; //"33890";
                        sosDomainCookies.Expires = DateTime.Now.AddMinutes(10);
                        Response.Cookies.Add(sosDomainCookies);

                        HttpCookie sosEmailCookies = new HttpCookie("sosEmail");
                        sosEmailCookies.Value = clsUser.Email; //"srirama.namala@suzlon.com";
                        sosEmailCookies.Expires = DateTime.Now.AddMinutes(10);
                        Response.Cookies.Add(sosEmailCookies);

                        HttpCookie sosEmpIdCookies = new HttpCookie("sosEmpId");
                        sosEmpIdCookies.Value = clsUser.EmpId;
                        sosEmpIdCookies.Expires = DateTime.Now.AddMinutes(10);
                        Response.Cookies.Add(sosEmpIdCookies);

                        HttpCookie sosUserNameCookies = new HttpCookie("sosUserName");
                        sosUserNameCookies.Value = clsUser.UserName;
                        sosUserNameCookies.Expires = DateTime.Now.AddMinutes(10);
                        Response.Cookies.Add(sosUserNameCookies);

                        //Add the Cookie to Browser.
                    }
                    else
                    {
                        Response.Redirect("AccessDenied");
                    }
                }
                catch (Exception exp)
                {
                    Response.Redirect("AccessDenied");
                }
            }

            return View();
        }

        public ActionResult AccessDenied()
        {
            return View();
        }

        private UserInfo ADValidation(string domain)
        {
            UserInfo _user = new UserInfo();
            DirectoryEntry entry = new DirectoryEntry(ConfigurationManager.AppSettings["LDAPPath"].ToString());

            entry.Username = ConfigurationManager.AppSettings["LDAPUser"].ToString();
            entry.Password = ConfigurationManager.AppSettings["LDAPPwd"].ToString();
            //Search for account name
            string strSearch = "(samaccountname=" + domain.Trim().ToLower() + ")";
            DirectorySearcher dsSystem = new DirectorySearcher(entry, strSearch);

            //Find the user data
            SearchResult srResult = dsSystem.FindOne();
            _user.Domain = domain;
            _user.Email = (srResult.Properties["mail"][0].ToString() == string.Empty ? "" : srResult.Properties["mail"][0].ToString());
            _user.UserName = (srResult.Properties["displayName"][0].ToString() == string.Empty ? "" : srResult.Properties["displayName"][0].ToString());
            if (srResult.Properties.Contains("employeeid"))
                _user.EmpId = (srResult.Properties["employeeid"][0].ToString() == string.Empty ? "" : Convert.ToInt64(srResult.Properties["employeeid"][0].ToString()).ToString());

            return _user;
        }

        public class UserInfo
        {
            public string Domain { get; set; }
            public string EmpId { get; set; }
            public string UserName { get; set; }
            public string Email { get; set; }

        }
    }
}