(function () {
    angular.module('app').service("Task", ["$http", 'config', function ($http, config) {

        this.getMyTask = function (TaskInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/Task?DomainId=' + TaskInput.DomainId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }])
})();