(function () {
    angular.module('app').controller('AppExp_ReportController', [
        '$scope', '$uibModal', '$filter', '$state', 'appExpensesService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var AE = this;
            $scope.ConveyanceActivity = [];
            $scope.FileUploadDetails = [];
            //Bind PaymentMode

            AE.Category_ActivityDetails = [{ code: 'Material', name: 'Material' }, { code: 'Service', name: 'Service' }, { code: 'Admin', name: 'Admin' }, { code: 'Other', name: 'Other' }];

            var ObjectArray = {};
            ObjectArray.CreatedBy = null;
            ObjectArray.RequestId = null;
            ObjectArray.Status = null;
            //ApprovalNote
            ObjectArray.Company = "";
            ObjectArray.Plant = "";
            ObjectArray.CostCenter = "";
            ObjectArray.PurchaseOrganisation = "";
            ObjectArray.BusinessVertical = "";
            ObjectArray.WTGModel = "";
            ObjectArray.ReasonCode = "";
            ObjectArray.MentionReasoncode = "NA";
            ObjectArray.Type = "";
            ObjectArray.Location = "";
            ObjectArray.State = null;
            //ObjectArray.Date1 = null;
            ObjectArray.ExpectedStartDate = "";
            ObjectArray.ExpectedCompletionDate = "";
            //Payment Mode
            ObjectArray.PaymentMode = null;
            ObjectArray.PaymentInterval = null;
            //Approval Details
            ObjectArray.SiteIncharge = null;
            ObjectArray.StateHead = null;
            ObjectArray.IBFA = null;
            ObjectArray.SiteFA = null;
            ObjectArray.StateFA = null;
            ObjectArray.IBCFO = null;
            ObjectArray.VerticalHOD = null;
            ObjectArray.IBVericalHOD = null;
            ObjectArray.RequestorRemark = null;
            ObjectArray.RemarkLength = "";
            $scope.sDataObject = ObjectArray;


            AE.SearchRequestList = function (RequestId) {
                AE.RequestList = {};
                api_service.getRequestDetails(RequestId).success(function (res) {
                    if (res.length > 0) {
                        $("#idReqDetails").css("display", "block");
                        AE.RequestList = res;
                        angular.element(document).ready(function () {
                            dTable = $('#RequestListtbl')
                            dTable.DataTable();
                        });
                    }
                    else {
                        $("#idReqDetails").css("display", "none");
                        toastr.error('No Record Found.', 'Employee Self Services');
                    }
                });
            }
            AE.Reset = function () {
                ObjectArray.RequestId = null;
            };
            AE.ClosePopUp = function () {
                debugger;
                $("#RequestDetails").modal('hide');
            };
           
            AE.ShowRequestDetails = function (RequestId) {
                $("#RequestDetails").modal('show');
                $("#reqdetails").css("display", "none");
                AE.GetApprovedExpensesDeatils(RequestId);

            }
            AE.GetApprovedExpensesDeatils = function (RequestId) {
                api_service.Get_ApprovedExpensesDeatils(RequestId).success(function (data) {
                    if (data != null && data != undefined) {
                        console.log("data1", data)
                        ObjectArray.CreatedBy = data.CreatedBy;
                        ObjectArray.RequestId = data.RequestId;
                        ObjectArray.Status = data.lstApprovalHistory[0].Status;

                        ObjectArray.Company = data.Company;
                        ObjectArray.plant = data.Plant;
                        ObjectArray.CostCenter = data.CostCenter;
                        ObjectArray.PurchaseOrganisation = data.PurchaseOrganisation;
                        ObjectArray.BusinessVertical = data.BusinessVertical;
                        ObjectArray.WTGModel = data.WTGModel;
                        ObjectArray.ReasonCode = data.ReasonCode;
                        ObjectArray.MentionReasoncode = data.MentionReasoncode;
                        ObjectArray.Area = data.Area;
                        ObjectArray.Type = data.Type;
                        ObjectArray.Location = data.Location;
                        ObjectArray.State = data.State;
                        ObjectArray.Date1 = data.Date1;
                        ObjectArray.ExpectedStartDate = data.ExpectedStartDate;
                        ObjectArray.ExpectedCompletionDate = data.ExpectedCompletionDate;
                        //Payment Mode
                        ObjectArray.PaymentMode = data.PaymentMode;
                        ObjectArray.PaymentInterval = data.PaymentInterval;
                        //Approval Details
                        ObjectArray.SiteIncharge = data.SiteIncharge;
                        ObjectArray.StateHead = data.StateHead;
                        ObjectArray.IBFA = data.IBFA;
                        ObjectArray.SiteFA = data.SiteFA;
                        ObjectArray.StateFA = data.StateFA;
                        ObjectArray.IBCFO = data.IBCFO;
                        ObjectArray.VerticalHOD = data.VerticalHOD;
                        ObjectArray.IBVericalHOD = data.IBVericalHOD;
                        //ObjectArray.RequestorRemark = data.RequestorRemark;
                       

                        if (data.lstActivityDetail != null &&
                            data.lstActivityDetail != undefined &&
                            data.lstActivityDetail.length > 0) {
                            $scope.ConveyanceActivity = data.lstActivityDetail;
                        }

                        if (data.lstApprovalHistory != null &&
                            data.lstApprovalHistory != undefined &&
                            data.lstApprovalHistory.length > 0) {
                            $scope.ApprovalHistory = data.lstApprovalHistory;
                        }
                        if (data.lstFileUploadDetails != null &&
                            data.lstFileUploadDetails != undefined &&
                            data.lstFileUploadDetails.length > 0) {
                            $scope.FileUploadDetails = data.lstFileUploadDetails;
                        }

                        
                        
                    }
                    else {
                        console.log("Approval Expenses not exist against this request");
                    }
                })
            }
            AE.PrintReqDetails = function (RequestId) {
                $("#btnprint").css("display", "none");
                $("#btncancel_print").css("display", "none");
                $("#btnprint_1").css("display", "none");
                $("#btncancel_1").css("display", "none");

                document.title = +RequestId+"_Approval Expense Report";
                
                var printContents = document.getElementById('reqdetails').innerHTML;
                var originalContents = document.body.innerHTML;
                document.body.innerHTML = printContents;
                    window.print();
                document.body.innerHTML = originalContents;
                window.location.reload(true); 
            }
            AE.ViewReqDetails = function () {
                $("#reqdetails").css("display", "block");
            }
            
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
        }
    ]);
})();
