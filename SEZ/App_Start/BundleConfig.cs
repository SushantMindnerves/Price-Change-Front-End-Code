using System.Web.Optimization;

namespace SEZ.App_Start
{
    public class BundleConfig
    {
        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(
                new ScriptBundle("~/Bundles/angular/js")
                    .IncludeDirectory("~/Scripts/AngularJs", "*.js", true)
                    //.IncludeDirectory("~/Scripts/AngularJs/Controller", "*.js", true)
                    //.IncludeDirectory("~/Scripts/AngularJs/Services", "*.js", true)
                );

            bundles.Add(
                new StyleBundle("~/Bundles/Style")
                    .Include("~/Content/themes/base/theme.css", new CssRewriteUrlTransform())
                    //.Include("~/Content/toastr.css", new CssRewriteUrlTransform())
                    //.Include("~/Content/font-awesome.min.css", new CssRewriteUrlTransform())

                    // added new css 
                    .Include("~/Content/bootstrap.css", new CssRewriteUrlTransform())
                    .Include("~/Content/animate.min.css", new CssRewriteUrlTransform())
                    .Include("~/Content/dataTables.min.css", new CssRewriteUrlTransform())
                    .Include("~/Content/ITIndent.css", new CssRewriteUrlTransform())
                   .Include("~/Content/Vendor.css", new CssRewriteUrlTransform())
                   .Include("~/Content/angucomplete-alt.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/core.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/accordion.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/autocomplete.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/button.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/datepicker.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/dialog.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/draggable.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/menu.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/progressbar.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/resizable.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/selectable.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/selectmenu.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/sortable.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/slider.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/spinner.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/tabs.css", new CssRewriteUrlTransform())
                   .Include("~/Content/themes/base/tooltip.css", new CssRewriteUrlTransform())
                );

            bundles.Add(
                new ScriptBundle("~/Bundles/Common/Script")
                    .Include(
                        "~/Scripts/json2.min.js",
                        "~/Scripts/modernizr-2.6.2.js",
                        "~/Scripts/jquery-1.10.2.min.js",
                        "~/Scripts/jquery-ui-1.11.4.min.js",
                        "~/Scripts/bootstrap.min.js",
                        "~/Scripts/toastr.js",
                        "~/Scripts/angular-animate.min.js",
                        "~/Scripts/angular-sanitize.min.js",
                        "~/Scripts/angular-ui-router.min.js",
                        "~/Scripts/angular-ui/ui-bootstrap.js",
                        "~/Scripts/angular-ui/ui-bootstrap-tpls.js",
                        "~/Scripts/angular-ui/ui-utils.min.js",
                        "~/Scripts/angular-resource.min.js",
                        "~/Scripts/dirPagination.js",
                        "~/Scripts/angucomplete-alt.min.js",

                        // added new js files
                        "~/Scripts/bootstrap-progressbar.min.js",
                        "~/Scripts/jquery.dataTables.min.js",
                        "~/Scripts/angucomplete-alt.js"
                    )
                );

            bundles.Add(
                new ScriptBundle("~/Bundles/CustomJs")
                    .Include("~/Scripts/custom.js"));
        }
    }
}