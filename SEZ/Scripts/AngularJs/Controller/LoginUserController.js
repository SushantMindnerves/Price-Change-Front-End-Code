(function () {
    var controllerId = 'LoginUserCtrl';
    angular.module('app').controller(controllerId, ['$scope', 'UserInfoService', '$window', 'config', function ($scope, UserInfoService, $window, config) {
        

        $scope.SubmitUserLogin = function () {     
            var UserData = $scope.ObjLoginUser;
            if (UserData != null && UserData != "undefined") {
                var sResult = UserInfoService.LoginValidate(UserData);
                console.log(sResult);
                sResult.then(function (response) {
                    if (response != null && response.status == 200 && response.statusText == "OK") {

                        var DomainId = response.data.Domain;
                        var Email = response.data.Email;
                        var EmpCode = response.data.EmpId;
                        var UserName = response.data.UserName;

                        //var DomainId = "anupd";
                        //var Email = "anup.deo@suzlon.com";
                        //var EmpCode = "27643";
                        //var UserName = "Anup Deo";
                        
                        //var DomainId = "38083";
                        //var Email = "Kiran.Bhelke@suzlon.com";
                        //var EmpCode = "38083";
                        //var UserName = "Kiran Bhelke";

                        $window.sessionStorage.setItem('DomainId', DomainId);
                        $window.sessionStorage.setItem('Email', Email);
                        $window.sessionStorage.setItem('EmpCode', EmpCode);
                        $window.sessionStorage.setItem('UserName', UserName);

                        window.location.pathname = config.baseUrl;
                    }
                    else {
                        toastr.warning('Invalid UserId or Password', 'SEZ');
                    }
                }, function (error) {
                    toastr.warning("Invalid UserId or Password", 'SEZ');
                });
            }
        };

        $scope.init = function (emp) {     
            console.log(emp);
            var sResult = UserInfoService.LoginValidate(emp);
            sResult.then(function (response) {
                if (response != null && response.status == 200 && response.statusText == "OK") {

                    var DomainId = response.data.Domain;
                    var Email = response.data.Email;
                    var EmpCode = response.data.EmpId;
                    var UserName = response.data.UserName;

                    $window.sessionStorage.setItem('DomainId', DomainId);
                    $window.sessionStorage.setItem('Email', Email);
                    $window.sessionStorage.setItem('EmpCode', EmpCode);
                    $window.sessionStorage.setItem('UserName', UserName);

                    window.location.pathname = config.baseUrl;
                }
            });
        }
    }]);


    angular.module('app').controller('LoginUserInfoCtrl', ['$scope', '$window', 'config', function ($scope, $window, config) {

        if (typeof (Storage) !== "undefined") {
            var DomainId = $window.sessionStorage.getItem("DomainId");
            var Email = $window.sessionStorage.getItem("Email");
            var UserName = $window.sessionStorage.getItem("UserName");
            if (!DomainId || !Email || !UserName) {
                ClearSessionStorageData();
            }
            else {
                $scope.DomainId = DomainId;
                $scope.EmailAddress = Email;
                $scope.UserName = UserName;
            }
        } else {
            ClearSessionStorageData();
        }

        function ClearSessionStorageData() {
            setSessionToNull();
            $window.sessionStorage.clear();
            delete $sessionStorage;
            window.location.href = config.baseUrl + 'Login/Index';
        }

        function setSessionToNull() {
            $scope.DomainId = null;
            $scope.EmailAddress = null;
            $scope.UserName = null;
        }

        $scope.LogOut = function () {
            delete $sessionStorage;
            setSessionToNull();
            $window.sessionStorage.clear();
            window.location.href = config.baseUrl + 'Login/Index?usr=a';
        };

        $scope.GetUserSideMenu = function () {

        }
    }]);

})();