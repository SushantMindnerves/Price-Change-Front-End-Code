(function () {
    angular.module('app').service("ExpenseReimbursementService", ["$http", 'config', function ($http, config) {

        this.GetEmployeeDetails = function (UserInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/ExpInfo?Email=' + UserInput.InitiaterEmail + '&Domain=' + UserInput.DomainId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.getVehicleRemisType = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetVehicleReimburseType',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.getFuelReimbursementRate = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetFuelReimbursementRate',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.getMobileExpenseLimit = function (EmpCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetMobileExpenseLimit?EmpCode=' + EmpCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getEmployeeReportingLine = function (EmpCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/GetEmployeeReportingLine?EmpCode=' + EmpCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SubmitRIMByIni = function (_ExpRModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'ExpenseReimbursement/InsertExpenseReimbursement',
                data: JSON.stringify(_ExpRModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }


        this.SubmitByApprover = function (_ExpRModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'ExpenseReimbursement/SubmitExpenseReimbursement',
                data: JSON.stringify(_ExpRModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }


        this.getReimbursementRequestDeatils = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetReimbursementRequestDeatils?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        //this.getOtherReimbursement = function (RequestId) {
        //    var result = $http({
        //        method: "GET",
        //        url: config.apiUrl + 'ExpenseReimbursement/GetOtherReimbursement?RequestId=' + RequestId,
        //        headers: { 'Content-Type': 'application/json; charset=UTF-8' }
        //    });
        //    return result;
        //}

        //this.getMobileReimbursement = function (RequestId) {
        //    var result = $http({
        //        method: "GET",
        //        url: config.apiUrl + 'ExpenseReimbursement/GetMobileReimbursement?RequestId=' + RequestId,
        //        headers: { 'Content-Type': 'application/json; charset=UTF-8' }
        //    });
        //    return result;
        //}

        this.getMobileExpenseLimitAllEmployee = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetMobileExpenseLimitAllEmployee',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.submitMobileExpenseLimit = function (sModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'ExpenseReimbursement/InsertMobileExpenseLimit',
                data: JSON.stringify(sModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.getSearchUser = function (searchText) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetSearchUser?searchText=' + searchText,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.getExpenseReports = function (RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetExpenseReports?RequestId=' + RequestId + '&EmpCode=' + EmpCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.getExportToExcelURL = function (RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            //return config.apiUrl + 'ExpenseReimbursement/ExportExcel?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom
            //    + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' +
            //    objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;

            return config.apiUrl + 'ExpenseReimbursement/ExportExcel?RequestId=' + RequestId + '&EmpCode=' + EmpCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId;
        }

        this.getExportToPDFURL = function (RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            //return config.apiUrl + 'ExpenseReimbursement/ExportPDF?RequestId=' + RequestId + '&AppliedFrom=' +
            //    objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' +
            //    objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;

            return config.apiUrl + 'ExpenseReimbursement/ExportPDF?RequestId=' + RequestId + '&EmpCode=' + EmpCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId;
        }

        this.getOtherExpenseReport = function (RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'ExpenseReimbursement/GetOtherExpenseReport?RequestId=' + RequestId + '&EmpCode=' + EmpCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getOtherExportToExcelURL = function (RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            //return config.apiUrl + 'ExpenseReimbursement/ExportExcel?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom
            //    + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' +
            //    objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;

            return config.apiUrl + 'ExpenseReimbursement/ExportToExcel?RequestId=' + RequestId + '&EmpCode=' + EmpCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId;
        }


        this.getExportToPDFDownload = function (RequestId) {
            return config.apiUrl + 'ExpenseReimbursement/GetGeneratePDFDownload?RequestId=' + RequestId;
        }

    }])
})();