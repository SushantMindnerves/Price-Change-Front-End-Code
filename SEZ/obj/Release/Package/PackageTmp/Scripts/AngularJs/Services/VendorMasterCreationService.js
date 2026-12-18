(function () {
    angular.module('app').service("VendorMasterService", ["$http", 'config', function ($http, config) {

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

        this.getAllCurrencies = function (CurrencyCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/Currency?CurrencyCode=' + CurrencyCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }

            });
            return result;
        }

        this.getVendorAccountGroup = function (IParam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/VenGroup',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getComapnies = function (_comp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/Company',
                params: _comp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetPurchaseOrganisation = function (IpurGrp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/PurchaseOrg?CompCode=' + IpurGrp.CompCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetVerticals = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/Verticals',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.validatePAN = function (Pan) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/ValidatePAN?PanNo=' + Pan,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetBankKeys = function (bankkey) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/BankKeys?BankKey=' + bankkey,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetVerticalApprovals = function (verticalId, CatType) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/Approvals?VerticalId=' + verticalId +'&CategoryType='+CatType,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetPlants = function (IpurGrp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/Plant?CompCode=' + IpurGrp.CompCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetWorkFlowHistory = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VenMst/History?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getReconAccount = function (VenAccGroup) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/ReconAcc?VenAccGrp=' + VenAccGroup,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getPaymentTerms = function (TermCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/PaymentTerm?TermCode=' + TermCode,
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

        this.GetVendorSchema = function (PurOrgCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/VenSchema?PurchaseGroup='+PurOrgCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.CreateVender = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/CreateVen',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SaveVendor = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/SaveVendor',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetVendroMasterRequest = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetVendorRequest?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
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

        this.GetWorkFlowHistory = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'BankKey/History?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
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

        this.UpdateVender = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/UpdateVen',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.RejectVender = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/RejectVendor',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SentBack = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/SentBack',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        
        this.UpdateAmendmentRequest = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorMaster/UpdAmendmentReq',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.DownloadAttach = function (AttachId) {
            var url = config.apiUrl + 'Common/DownloadAttach?AttachId=' + AttachId;
            window.open(url, '_self', '');
        }

        this.GetReport = function (objInput) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetReport?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&InitiatedBy=' + objInput.InitiatedBy + '&VendorName=' + objInput.VendorName + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode + '&StatusId=' + objInput.StatusId + '&ActivityName=' + objInput.ActivityName + '&VerticalId=' + objInput.VerticalId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetExportToExcelURL = function (objInput) {
            return config.apiUrl + 'VendorMaster/ExportExcel?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&InitiatedBy=' + objInput.InitiatedBy + '&VendorName=' + objInput.VendorName + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode + '&StatusId=' + objInput.StatusId + '&ActivityName=' + objInput.ActivityName + '&VerticalId=' + objInput.VerticalId;
        }

        this.GetExportToPDFURL = function (objInput) {
            return config.apiUrl + 'VendorMaster/ExportPDF?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom + '&AppliedTill=' + objInput.AppliedTill + '&InitiatedBy=' + objInput.InitiatedBy + '&VendorName=' + objInput.VendorName + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode + '&StatusId=' + objInput.StatusId + '&ActivityName=' + objInput.ActivityName + '&VerticalId=' + objInput.VerticalId;
        }

        this.validateGst = function (gst) {           
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/ValidateGst?GstNo=' + gst,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.ITRFillingStaus = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/ITRStatus',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.TestApi = function () {          
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/TestApi',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }      
        this.GetPanVerificationAdvanceApi = function (Pan) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetPanVerificationAdvanceApi?PanNo=' + Pan,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetTdsComplianceApi = function (Pan) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetTdsComplianceApi?PanNo=' + Pan,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetBankVerificationApi = function (PayeeAccNo, BankKey) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetBankVerificationApi?PayeeAccNo=' + PayeeAccNo + '&&BankKey=' + BankKey,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //GetCompanyMasterDataApi
        this.GetGSTINVerificationApi = function (gstNo) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetGSTINVerificationApi?GstNo=' + gstNo,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetCompanyMasterDataApi = function (CompCIN) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/GetCompanyMasterDataApi?CINNo=' + CompCIN,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();