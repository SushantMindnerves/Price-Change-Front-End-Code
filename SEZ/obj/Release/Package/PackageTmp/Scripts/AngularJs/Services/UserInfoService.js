(function () {
    angular.module('app').service("UserInfoService", ["$http", 'config', function ($http, config) {
        this.LoginValidate = function (UserData) { 
       
            var _login = { 'domain': UserData.DomainId, 'password': UserData.Password };

            console.log("config.loginUrl", config.loginUrl);
            console.log("config.tokenUrl", config.tokenUrl);

            var result = $http({
                method: "POST",
                url: config.loginUrl + '' + config.tokenUrl,
                data: JSON.stringify(_login),
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetUser = function (DomainId, userPassword) {
            var _login = { 'domain': DomainId, 'password': userPassword };

            var result = $http({
                method: "POST",
                url: config.loginUrl + '' + config.tokenUrl,
                data: JSON.stringify(_login),
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);



    angular.module('app').service("LoggedUserDetails", ["$http", 'config', function ($http, config) {

        //this.LoggedUserMenu = function (inputPara) {
        //    var result = $http({
        //        method: "GET",
        //        url: config.apiUrl + 'user/menu?domain=' + inputPara.DomainId + '&IsInternet=' + inputPara.AppType,
        //        headers: { 'Content-Type': 'application/json; charset=UTF-8' }
        //    });
        //    return result;
        //}

        this.LoggedUserMenu = function (inputPara) {
            
            var result = $http({
                method: "GET",
                //url: config.apiUrl + 'user/menu?domain=' + inputPara.DomainId + '&IsInternet=' + inputPara.AppType,
                url: config.apiUrl + 'user/menu?domain=' + inputPara,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }



        this.getMyInstance = function (InputPara) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/Instance?DomainId=' + InputPara.DomainId + '&IsInternet=' + InputPara.AppType,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();