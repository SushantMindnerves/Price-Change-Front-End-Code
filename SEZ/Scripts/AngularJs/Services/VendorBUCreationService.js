(function () {
    angular.module('app').service("VendorBUService", ["$http", 'config', function ($http, config) {

       
        this.GetBUVerticals = function (sDomainId,Type) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetBUVerticals?DomainId=' + sDomainId + '&RType=' + Type,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetBUReasons = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetBUReasons',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetBUSubVerticals = function (sDomainId, Type) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetBUSubVerticals?DomainId=' + sDomainId + '&RType=' + Type,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetBUApprovarsByVerticals = function (VerticalId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetBUApprovarsByVerticals?VerticalId=' + VerticalId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }            
        this.getAllVendorDetails = function (_VBUModelSearch) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'VendorBlockUnblock/AllVendorDetails',
                data: JSON.stringify(_VBUModelSearch),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.getAllVendorDetailsByReason = function (_VBUModelSearch) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'VendorBlockUnblock/AllVendorDetailsByReason',
                data: JSON.stringify(_VBUModelSearch),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.getAllApproversDetails = function (IParam) {   
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/getAllApproversDetails',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getAllApproversDetailsForBlock = function (IParam) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/getAllApproversDetailsForBlock',
                params: IParam,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.SubmitVBURequest = function (_VBUModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'VendorBlockUnblock/CreateVBURequest',
                data: JSON.stringify(_VBUModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.NeedAmendmentRequest = function (_VBUModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'VendorBlockUnblock/NeedCorrectionVBURequest',
                data: JSON.stringify(_VBUModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        //Vendor BU Approvers
        this.GetVendrorBURequest = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetVendorBURequest?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.GetWorkFlowHistory = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetWorkFlowHistory?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.UpdateVenderBU = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorBlockUnblock/UpdateVenBU',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.UploadDocuments = function (files) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'Common/UploadFileVBU',
                data: files,
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            });
            return result;
        }
        this.SentBack = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorBlockUnblock/SentBack',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.RejectVender = function (vendor) {
            var result = $http({
                method: "POST",
                url: config.apiUrl + 'VendorBlockUnblock/RejectVendor',
                data: vendor,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.CheckVBU_CurrentStaus = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetCurrentStatus?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.DownloadAttach = function (AttachId) {
            var url = config.apiUrl + 'Common/DownloadAttachVBU?AttachId=' + AttachId;
            window.open(url, '_self', '');
        }
        this.GetAttachmentDocs = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/AttachmentsVBU?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.TransferVBURequest = function (_VBUModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'VendorBlockUnblock/TransferVBURequest',
                data: JSON.stringify(_VBUModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.getVenBlockUnblockReports = function (RequestId, VenCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorBlockUnblock/GetVenBlockUnblockReports?RequestId=' + RequestId + '&VenCode=' + VenCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.getExportToExcelURL = function (RequestId, VenCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith) {
            //return config.apiUrl + 'ExpenseReimbursement/ExportExcel?RequestId=' + objInput.RequestId + '&AppliedFrom=' + objInput.AppliedFrom
            //    + '&AppliedTill=' + objInput.AppliedTill + '&EmpCode=' + objInput.EmpCode + '&AcceptedFrom=' +
            //    objInput.AcceptedFrom + '&AcceptedTill=' + objInput.AcceptedTill + '&CompanyCode=' + objInput.CompanyCode;

            return config.apiUrl + 'VendorBlockUnblock/ExportExcel?RequestId=' + RequestId + '&VenCode=' + VenCode + '&InitiateFromDate=' + InitiateFromDate + '&InitiateToDate=' + InitiateToDate + '&PendingWith=' + PendingWith + '&StatusId=' + StatusId;
        }
        this.ITRFillingStaus = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'VendorMaster/ITRStatus',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();