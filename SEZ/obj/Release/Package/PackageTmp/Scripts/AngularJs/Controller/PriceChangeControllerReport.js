(function () {
    angular.module('app').controller('PriceChangeControllerReportPDF', [
        '$scope', '$uibModal', '$filter', '$state', 'PriceChangeService', '$window',
        function ($scope, $uibModal, $filter, $state, PriceChangeService, $window) {
            var PC = this;
            var ObjectArray = {};
            ObjectArray.InstanceId = null;
            ObjectArray.ddlRequestType = null;
            ObjectArray.Plant = null;
            ObjectArray.Requestor = null;
            ObjectArray.ddlStatus = null;
            ObjectArray.Approver = null;
            ObjectArray.To = null;
            ObjectArray.From = null;
            $scope.sDataObject = ObjectArray;

            //Select Price Chage Type Event
            PC.HideShowPriceChangeType = function (SelectType) {

                //Check User Authentication based on selected Type
                PriceChangeService.CheckUserAuthentication($window.sessionStorage.getItem("DomainId"), SelectType).success(function (res) {
                    if (res == 1) {
                        $("#divNecelle").css("display", "block");
                        $("#divPriceChangeType").css("display", "none");
                        $scope.sDataObject.TYPE = SelectType;
                    }
                    else {
                        toastr.warning('You are not authosrised for ' + SelectType, 'Price Change Services');
                    }
                });
            }

            //Reset 
            PC.Reset = function () {
                $scope.sDataObject = {};
            }

            //Serach Report Details
            PC.SearchPCReportDetails = function (RequestDetails) {
                PC.PriceReportDetails = {};
                PriceChangeService.getPC_ReportDetails(RequestDetails).success(function (res) {
                    if (res.length > 0) {
                        $("#divReportDetails").css("display", "block");
                        PC.PriceReportDetails = res;

                    }
                    else {
                        $("#divReportDetails").css("display", "none");
                        toastr.error('No Record Found.', 'Price Change Report');
                    }
                });
            }

            //Export Table to PDF
            PC.PDFDetails = function () {
                $("#btnpdf").css("display", "none");
                //$("#btnexcel").css("display", "none");
                $("#exportOpId").css("display", "none");

                document.title = "Price Change Report";
                var printContents = document.getElementById('divReportDetails').innerHTML;
                var originalContents = document.body.innerHTML;
                document.body.innerHTML = printContents;
                window.print();
                document.body.innerHTML = originalContents;
                window.location.reload(true);
            }

            //Show Request Details PDF Popup

            PC.ShowPDFDetails = function (RequestId) {
                debugger;
                $("#modalPDFReport").modal('show');
                modalPDFReport.RequestId = RequestId;
                PriceChangeService.getPC_ReportDetails(modalPDFReport).success(function (res) {
                    if (res.length > 0) {
                        PC.PriceReportDetailsPDF = res;
                        $scope.sDataObject.RequestIdReport = RequestId;
                        $scope.sDataObject.Vendor = "(" + res[0].VendorCode + ")" + res[0].VendorName;
                        $scope.sDataObject.ApprovedOn = res[0].FirstApproverDate;

                        $scope.sDataObject.RequestorReport = res[0].Requestor;
                        $scope.sDataObject.RequestType = res[0].TYPE;
                        $scope.sDataObject.RequestedOn = res[0].RequestedOn;
                        $scope.sDataObject.PaymentTerm = res[0].PaymentTerm;
                        $scope.sDataObject.FrightTerm = res[0].FrightTerm;
                        $scope.sDataObject.Currency = res[0].Currency;
                        $scope.sDataObject.ExchangeRatePDF = res[0].ExchangeRatePDF;
                        $scope.sDataObject.AnnualImpact = res[0].AnnualImpact;
                        $scope.sDataObject.RemarkForOpenPO = res[0].RemarkForOpenPO;
                        $scope.sDataObject.ReasonForPriceChange = res[0].ReasonForPriceChange;
                        $scope.sDataObject.DocumentName = res[0].DocumentName;

                        $scope.sDataObject.CreatedBy = res[0].Requestor;
                        $scope.sDataObject.CreatedOn = res[0].RequestedOn;
                        $scope.sDataObject.ApprovedBy = res[0].FirstApproverName;
                        $scope.sDataObject.ApprovedOn = res[0].FirstApproverDate;
                        $scope.sDataObject.Company = res[0].CompName;
                        $scope.sDataObject.TotalAnnualImpactPrice = res[0].TotalAnnualImpactPrice;
                        //sessionStorage.setItems("arrayList", res);

                        PC.PriceReportApprovalDetailsPDF = res[0].Approvals;

                    }
                    else {
                        toastr.error('No Record Found.', 'Price Change Report');
                    }
                });
            }

            //Export Table to PDF
            PC.PDFDetails = function () {
                $("#btnPrint").css("display", "none");

                document.title = "Price Change Report";
                var printContents = document.getElementById('printReport').innerHTML;
                var originalContents = document.body.innerHTML;
                document.body.innerHTML = printContents;
                window.print();
                document.body.innerHTML = originalContents;
                window.location.reload(true);
            }

            //Documents detail
            PC.ShowDocumentDetails = function (RequestId) {
                $scope.FileUploadDetails = [];
                $("#FileUploadingModal").modal('show');
                PriceChangeService.getPC_DocumentDetails(RequestId).success(function (res) {
                    if (res.lstFileUploadDetails_PC != null &&
                      res.lstFileUploadDetails_PC != undefined &&
                      res.lstFileUploadDetails_PC.length > 0) {
                        $scope.FileUploadDetails = res.lstFileUploadDetails_PC;
                    }
                });
            }

            //Download File
            PC.DownloadFile = function (FileName) {
                FileName = FileName.replace("&", "REPLACEAND");
                PriceChangeService.DownloadAttachPriceChange(FileName);

            }

            //Page Load Function
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    $("#divNecelle").css("display", "none");
                }
            }
        }

    ]);
})();