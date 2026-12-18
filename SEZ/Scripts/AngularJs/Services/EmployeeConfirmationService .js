(function () {
    angular.module('app').service("EmployeeConfirmationService", ["$http", 'config', function ($http, config) {

        this.GetEmployeeDetails = function (UserInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'EmpConfirmation/EmployeeInfo?RequestId=' + UserInput.RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SubmitEmpConfirmationDetails = function (EmpConfirmationModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'EmpConfirmation/CreateEmpConfirmation',
                data: JSON.stringify(EmpConfirmationModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        //Get HR List
        this.GetHRList = function (EmpConfirmationModel) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'EmpConfirmation/GetHRList?COMPANYCODE=' + EmpConfirmationModel.COMPANYCODE + '&PersArea=' + EmpConfirmationModel.PersArea +
                    '&PersubArea=' + EmpConfirmationModel.PersubArea + '&BU=' + EmpConfirmationModel.BU + '&VERT=' + EmpConfirmationModel.VERT + '&SVRT=' + EmpConfirmationModel.SVRT,
                //url: config.apiUrl + 'EmpConfirmation/GetHRList',
                //data: JSON.stringify(EmpConfirmationModel),
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
                
            });
            return result;
        }
        //bind emp all details
        this.Get_EmployeeConfDeatils = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'EmpConfirmation/GetEmpAllDeatils?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //EmpCon_Report
        this.getEmpCon_ReportDetails = function (_EmpDetails) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'EmpConfirmation/GetEmpReportDetails',
                params: _EmpDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.DownloadPDFLetter = function (FileName) {
            var url = config.apiUrl + 'EmpConfirmation/DownloadEmpPDFLetter?FileName=' + FileName;
            window.open(url, '_self', '');
        }
        this.UploadDocuments_BUHRSign = function (files, RequestId) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'EmpConfirmation/UploadFile_BUHRSign?RequestId=' + RequestId,
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }
        this.RemoveSelectedFile_BUHRSign = function (FileName) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'EmpConfirmation/RemoveFileBUHRSign?FileName=' + FileName,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.DownloadEmpSign = function (FileName)
        {
            var urlSign = config.apiUrl + 'EmpConfirmation/DownloadEmpSignature?FileName=' + FileName;
            window.open(urlSign, '_self', '');

          
        }
       
    }]);
})();