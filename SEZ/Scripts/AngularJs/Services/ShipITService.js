(function () {
    angular.module('app').service("ShipITService", ["$http", 'config', function ($http, config) {

        this.GetModeOfShipment = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/ModeOfShipment',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetShipmentTerm = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/ShipmentTerm',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetGrossWeight = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/GrossWeight',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getsearchSupplierList = function (IParam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/searchSupplier',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getsearchDeliveryPlantList = function (IParam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/searchdeliveryplant',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getsearchmaterialdetails = function (IParam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/searchmaterialdetails',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //document upload
        this.UploadDocuments_ShipIT = function (files, DomainId) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'AppExpenses/UploadFile_AppExpense?DomainId=' + DomainId,
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }
        this.RemoveSelectedFile = function (FileName) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/Remove11?FileName=' + FileName,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.SubmitShipITDetails = function (_ShipITModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'ShipIT/CreateShipIT',
                data: JSON.stringify(_ShipITModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.ApprovedShipITDetails = function (_ShipITModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'ShipIT/ApprovedShipIT',
                data: JSON.stringify(_ShipITModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.Get_ShipITApprovalDeatils = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ShipIT/GetShipITApprovalDeatils?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]
    )
})();