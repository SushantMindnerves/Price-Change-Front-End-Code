(function () {
    angular.module('app').service("AdministratorService", ["$http", 'config', function ($http, config) {
        this.ReloadContries = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadContries',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.ReloadStates = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadStates',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadCompanies = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadCompanies',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadAccountGroups = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadAccountGroup',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadPlants = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadPlants',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadVendorSchema = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadVendorSchema',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadPaymentTerm = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadPaymentTerms',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadPurchaseOrg = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadPurchaseOrg',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ReloadCurrency = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/LoadCurrency',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();