(function () {
    angular.module('app').service("appExpensesService", ["$http", 'config', function ($http, config) {
        this.getComapnies = function (_comp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/Company',
                params: _comp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetPlants = function (IpurGrp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/Plant?CompCode=' + IpurGrp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetCostCenter = function (CompanyCode, PlantCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetCostCenterList?CompanyCode=' + CompanyCode + '&PlantCode=' + PlantCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetPurchaseOrgnisation = function (CompanyCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/PurchaseOrg_ApprovalExp?CompanyCode=' + CompanyCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetStateNamePlantWise = function (IpurGrp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetStateName?PlantCode=' + IpurGrp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getEmployeeDetails = function (_Emp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetEmployeeDetails',
                params: _Emp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getMaterialDetails = function (_Material) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetMaterialDetails',
                params: _Material,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.SubmitApprovalExpensesDetails = function (_ApprovalExpModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'AppExpenses/CreateAppExpenses',
                data: JSON.stringify(_ApprovalExpModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.UpdateApprovedExpenses = function (_ApprovalExpModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'AppExpenses/UpdateApprovedExpensesUser',
                data: JSON.stringify(_ApprovalExpModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.UploadDocuments_AppExpenses = function (files, DomainId) {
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
        this.Get_ApprovedExpensesDeatils = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetApprovedExpenseDeatils?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        //this.GetAppNoteDetails = function (RequestId) {
        //    var result = $http({
        //        method: "GET",
        //        url: config.apiUrl + 'AppExpenses/GetApprovalNoteDetails?RequestId=' + RequestId,
        //        headers: { 'Content-Type': 'application/json; charset=UTF-8' }
        //    });
        //    return result;
        //}

        this.GetUOMAndMaterialPrice = function (MaterialCode, PlantCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetUOMAndMaterialPrice?MaterialCode=' + MaterialCode + '&PlantCode=' + PlantCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetMaterialGLCode = function (MaterialCode, PlantCode, CompanyCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetMaterial_GLCode?MaterialCode=' + MaterialCode + '&PlantCode=' + PlantCode + '&CompanyCode=' + CompanyCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.DownloadAttach_AppExp = function (FileName) {
            var url = config.apiUrl + 'AppExpenses/DownloadAttach_AppExp?FileName=' + FileName;
            window.open(url, '_self', '');
        }
        //AppExpReport
        this.getRequestDetails = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'AppExpenses/GetReqDetails?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();