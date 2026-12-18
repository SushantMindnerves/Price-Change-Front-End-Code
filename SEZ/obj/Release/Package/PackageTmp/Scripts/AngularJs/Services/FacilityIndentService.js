(function () {
    angular.module('app').service("FacilityIndentService", ["$http", 'config', function ($http, config) {

        this.GetEmployeeDetails = function (UserInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/info?Empcode=' + UserInput.EmpCode + '&Email=' + UserInput.InitiaterEmail + '&Domain=' + UserInput.DomainId,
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

        this.GetFacilityRequest = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Facility/GetFacilityRequest?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.CreateFacilityIndent = function (facility) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'Facility/Create',
                data: facility,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.ApproveFacilityIndent = function (facility) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'Facility/Approve',
                data: facility,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.RejectFacilityIndent = function (facility) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'Facility/Reject',
                data: facility,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetWorkFlowHistory = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'BankKey/History?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetExportToExcelURL = function (_filters) {
            return config.apiUrl + 'Facility/GetVPNReport?startDate=' + _filters.AppliedFrom + '&endDate=' + _filters.AppliedTill;
        }
        this.getFiDetails_ExportToExcel = function (EmailId, RaisedType, RequestId) {
            debugger
            return config.apiUrl + 'Facility/getFIDetailsExportToExcel?EmailId=' + EmailId + '&RaisedType=' + RaisedType + '&RequestId=' + RequestId;
        }
        this.getDepartment = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/FIDepartment',
               // params: _comp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getGrade = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/FIGrade',
                // params: _comp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();