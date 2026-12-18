(function () {
    angular.module('app').service("PriceChangeService", ["$http", 'config', function ($http, config) {
        //var PC = this;

        this.GetPurchaseOrganisation = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/PurchaseOrg',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetCompanyName = function (PurOrgCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/ComapnyName?PurchaseGCode=' + PurOrgCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetPlantDetails = function (CompanyCode, TYPE) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/PlantDetails?CompanyCode=' + CompanyCode + '&TYPE=' + TYPE,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getVendorDetails = function (PurchaseOrgCode, PlantCode, VendorCode, VendorName) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/VendorDetails?PurchaseOrgCode=' + PurchaseOrgCode + '&PlantCode=' + PlantCode + '&VendorCode=' + VendorCode + '&VendorName=' + VendorName,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getMaterialDetails = function (PurchaseOrgCode, PlantCode, VendorCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/MaterialDetails?PurchaseOrgCode=' + PurchaseOrgCode + '&PlantCode=' + PlantCode + '&VendorCode=' + VendorCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetAllPriceInfo = function (MaterialCode, PurchaseOrgCode, PlantCode, VendorCode, CompanyCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetAllPriceInfo?MaterialCode=' + MaterialCode + '&PurchaseOrgCode=' + PurchaseOrgCode + '&PlantCode=' + PlantCode + '&VendorCode=' + VendorCode + '&CompanyCode=' + CompanyCode,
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

        this.GetVertical = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/VerticalDetails',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetFinalVerifier = function (VerticalID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/FinalVerifier?VerticalID=' + VerticalID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.SubmitPriceDetails = function (PriceDetails) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'PriceChange/SubmitPriceChangeDetails',
                data: PriceDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.UpdatePriceDetails = function (PriceDetails) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'PriceChange/UpdatePriceChangeDetails',
                data: PriceDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.NeedAmend_SubmitPriceDetails = function (PriceDetails) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'PriceChange/NeedAmendment_SubmitPriceChangeDetails',
                data: PriceDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetPriceDetails = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/PriceDetails?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }


        this.GetPaymentTerms = function (TermCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/PaymentTerm?TermCode=' + TermCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetFreightTerms = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/FreightTerm',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.CheckUserAuthentication = function (DomainId, SelectType) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetCheckUserAuthentication?DomainId=' + DomainId + '&SelectType=' + SelectType,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.UploadDocuments_PC = function (files, DomainId) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'PriceChange/UploadFile_PC?DomainId=' + DomainId,
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }
        this.RemoveSelectedFile = function (FileName) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/RemoveFilePC?FileName=' + FileName,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.UpdatePriceDetails = function (PriceDetails) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'PriceChange/UpdatePriceChangeDetails',
                data: PriceDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetMaterialDetails_MatCodeWise = function (MaterialId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/MaterialDetailsMcodewiseUpdated?MaterialId=' + MaterialId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.PriceHistoryDetails_MatCodeWise = function (MaterialId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/PriceHistoryDetailsMcodewise?MaterialId=' + MaterialId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.UploadDocuments_PC = function (files, DomainId) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'PriceChange/UploadFile_PC?DomainId=' + DomainId,
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }
        this.RemoveSelectedFile = function (FileName) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/RemoveFilePC?FileName=' + FileName,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.CheckPC_CurrentStaus = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetCurrentStatus?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        //Price Change Report
        this.getPC_ReportDetails = function (_RequestDetails) {
            debugger;
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetPCReportDetails',
                params: _RequestDetails,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

       

        this.getPC_ExportToExcel = function (RequestId, TYPE, Plant, Requestor, Status, Approver, To, From, FromDate, toDate, RequestType) {
            return config.apiUrl + 'PriceChange/ExportToExcel?RequestId=' + RequestId + '&TYPE=' + TYPE + '&Plant=' + Plant + '&Requestor=' + Requestor + '&Status=' + Status + '&Approver=' + Approver + '&To=' + To + '&From=' + From + '&FromDate=' + FromDate + '&toDate=' + toDate + '&RequestType=' + RequestType;
        }
       
        this.getPC_DocumentDetails = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetPCDocumentDetails?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.DownloadAttachPriceChange = function (FileName) {
            var url = config.apiUrl + 'PriceChange/DownloadFilePriceChange?FileName=' + FileName;
           
            window.open(url, '_self', '');
        }
        this.ViewFilePC = function (FileName) {
            debugger;
           var url = config.apiUrl + 'PriceChange/ViewFilePriceChange?FileName=' + FileName;
            console.log("sssssss", url)
            window.open(url, '_blank', '');
        }

        this.GetApprovalList_OMSDept = function (TotalPrice) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/ApproverList_OMSDept?TotalPrice=' + TotalPrice,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.GetPOList_MaterialWise = function (MaterialCode, PurchaseOrgCode, PlantCode, VendorCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'PriceChange/GetPOListMaterialWise?MaterialCode=' + MaterialCode + '&PurchaseOrgCode=' + PurchaseOrgCode + '&PlantCode=' + PlantCode + '&VendorCode=' + VendorCode ,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();