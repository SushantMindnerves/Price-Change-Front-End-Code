(function () {
    angular.module('app').service("SalaryReimbursementService", ["$http", 'config', function ($http, config) {

        this.GetEmployeeDetails = function (UserInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'user/info?Email=' + UserInput.InitiaterEmail + '&Domain=' + UserInput.DomainId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getSAPMonthlyReport = function (UInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'sap/SalaryInfo?EmpCode=' + UInput.EmpCode + '&Testdate=' + UInput.SDate,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getRequestById = function (RInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'SalaryReimbursement/GetReimbuse?RequestId=' + RInput.RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.chechDuplicateOverDb = function (objInputRow) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'SalaryReimbursement/CheckTelMonth?BillDate=' + objInputRow.BillDate + '&Empcode=' + objInputRow.Empcode + '&SubType=' + objInputRow.SubType,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' },
                async: true
            });
            return result;
        }

        this.createSubmitClaim = function (ReimbusmentClaim) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'SalaryReimbursement/CreateClaim',
                data: ReimbusmentClaim,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.ApprovedClaim = function (ReimbusmentClaim) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'SalaryReimbursement/ApproveClaim',
                data: ReimbusmentClaim,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetReimbuseReport = function (objInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'SalaryReimbursement/GetReport?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' + objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetReimbuseStatus = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'SalaryReimbursement/IsActive',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.ChangeReimburseStatus = function (IsActive) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'SalaryReimbursement/ChangeStatus?IsActive='+ IsActive ,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetExportToExcelURL = function (objInput) {
            return config.apiUrl + 'SalaryReimbursement/ExportExcel?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' + objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;
        }

        this.GetExportToPDFURL = function (objInput) {
            return config.apiUrl + 'SalaryReimbursement/ExportPDF?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' + objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;
        }
    }])
})();