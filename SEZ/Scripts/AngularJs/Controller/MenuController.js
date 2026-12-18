(function () {
    angular.module('app').controller('MenuItemCtrl', ['$scope', 'LoggedUserDetails', '$location', '$window', 'config', function ($scope, LoggedUserInfo, $location, $window, config) {
        
        if (typeof (Storage) !== "undefined") {

            if ($window.sessionStorage.length > 0) {
                GetuserMenuList($window.sessionStorage.getItem("DomainId"));
            }
            else {
                //added by MrRtn for SOS on 22-June-2022
                var sosDomainId = getCookie("sosDomain");
                var sosEmail = getCookie("sosEmail");
                var sosEmpId = getCookie("sosEmpId");
                var sosUserName = getCookie("sosUserName");
                if (sosDomainId && sosEmail) {
                    $window.sessionStorage.setItem('DomainId', sosDomainId);
                    $window.sessionStorage.setItem('Email', sosEmail);
                    $window.sessionStorage.setItem('EmpCode', sosEmpId);
                    $window.sessionStorage.setItem('UserName', sosUserName);
                    GetuserMenuList($window.sessionStorage.getItem("DomainId"));
                }
            }
        }
       
        function GetuserMenuList(domain) {     
            var baseUrl = config.baseUrl;
            var sResult = LoggedUserInfo.LoggedUserMenu(domain);
            sResult.then(function (sTable) {
                if (sTable != null && sTable.data != null) {

                    $scope._menulist = sTable.data;
                }
            }, function () {
                toastr.warning('Menu not found!', 'SEZ - Warning');   
            });

        };

        ////added by MrRtn for SOS on 22-June-2022
        function getCookie(name) {
            let cookie = {};

            document.cookie.split(';').forEach(function (el) {
                let [k, v] = el.split('=');
                cookie[k.trim()] = v;
            })
            return cookie[name];
        }
    }])
})();