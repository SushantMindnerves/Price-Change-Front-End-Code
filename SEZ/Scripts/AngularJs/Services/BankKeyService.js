(function () {
    angular.module('app').service("BankKeyService", ["$http", 'config', function ($http, config) {

        this.getCountriesList = function (CountryCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/countries?CountryCode=' + CountryCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getAllStates = function (Iparam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/States?CountryCode=' + Iparam.CountryCode + '&StateCode=' + Iparam.StateCode,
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

        this.getBankDetails = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'BankKey/Bank?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.CheckBankKeyAvailability = function (bankKey) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'BankKey/CheckAvailability?BankKey=' + bankKey,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SubmitBankKeyDetails = function (_BankKeyModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'BankKey/CreateBankKey',
                data: JSON.stringify(_BankKeyModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.ApprovedBankKey = function (_bankKey) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'BankKey/ApprovedBankKey',
                data: JSON.stringify(_bankKey),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.RejectBankKey = function (_bankkey) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'BankKey/RejectBankKey',
                data: JSON.stringify(_bankkey),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.UploadDocuments = function (files) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'Common/UploadFile',
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }

        this.GetAttachmentDocs = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/Attachments?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.DownloadAttach = function (AttachId) {
            var url = config.apiUrl + 'Common/DownloadAttach?AttachId=' + AttachId;
            window.open(url, '_self', '');
        }
        this.GetBankKeyVerificationApi = function (BankKey) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'BankKey/GetBankkeyVerificationApi?BankKey=' + BankKey,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();