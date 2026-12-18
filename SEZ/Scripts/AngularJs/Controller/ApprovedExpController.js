(function () {
    angular.module('app').controller('ApprovedExpController', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'appExpensesService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var AE = this;
            $scope.RequestId = $stateParams.portfolioId;
           
            
            $scope.ConveyanceActivity = [];
            $scope.FileUploadDetails = [];
            $scope.ApprovalHistory = [];
            AE.Category_ActivityDetails = [{ code: 'Material', name: 'Material' }, { code: 'Service', name: 'Service' }, { code: 'Admin', name: 'Admin' }, { code: 'Other', name: 'Other' }];

            var ObjectArray = {};
            //ApprovalNote
            ObjectArray.Company = "";
            ObjectArray.plant = "";
            ObjectArray.CostCenter = "";
            ObjectArray.PurchaseOrganisation = "";
            ObjectArray.BusinessVertical = "";
            ObjectArray.WTGModel = "";
            ObjectArray.ReasonCode = "";
            ObjectArray.MentionReasoncode = "NA";
            ObjectArray.Type = "";
            ObjectArray.Location = "";
            ObjectArray.State = "";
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
            ObjectArray.Status = "";
            ObjectArray.RemarkLength = "";
            $scope.sDataObject = ObjectArray;

            var objEmpSearchArray = {};
            objEmpSearchArray.DomainId = "";
            objEmpSearchArray.FirstName = "";
            objEmpSearchArray.LastName = "";
            objEmpSearchArray.Email = "";
            $scope.EmpSearch = objEmpSearchArray;

            var objMaterialSearchArray = {};
            objMaterialSearchArray.MaterialCode = "";
            objMaterialSearchArray.MaterialDesc = "";
            $scope.MaterialSearch = objMaterialSearchArray;

            var objFileUpload = {};
            objFileUpload.desc = "";
            objFileUpload.keyword = "";
            $scope.FileUploadDtl = objFileUpload;
            // Open PopUp SearchMaterialItem
            AE.SearchMaterialItem = function () {
                AE.MaterialData = [];
                $scope.MaterialSearch = {};
                $("#MaterialSearchModal").modal('show');
            }

            //File Upload
            AE.UploadFilePopUp = function () {
                $("#FileUploadingModal").modal('show');
            }

            AE.ResetFileUpload = function () {
                $scope.FileUploadDtl = [];
            }
            $scope.fileList = [];
            $scope.curFile;
            $scope.ImageProperty = {
                file: ''
            }

            $scope.setFile = function (element) {
                $scope.fileList = [];
                // get the files
                var files = element.files;
                for (var i = 0; i < files.length; i++) {
                    $scope.ImageProperty.file = files[i];
                    $scope.fileList.push($scope.ImageProperty);
                    $scope.ImageProperty = {};
                    $scope.$apply();
                }
            }

            
            AE.SearchEmployee = function (SelectApproval) {
                $scope.EmpSearch = {};
                AE.EmpData = [];
                sessionStorage.removeItem("ApprovalClickItem");
                sessionStorage.setItem("ApprovalClickItem", SelectApproval);
                $("#SearchEmployeeInformation").modal('show');
            }

            //Search Employee Data

            AE.resetEmpModal = function () {
                $scope.EmpSearch = {};
            }

            AE.ResetMaterialInformation = function () {
                $scope.MaterialSearch = {};
            }
            AE.searchEmployeeDetails = function () {

                api_service.getEmployeeDetails($scope.EmpSearch).success(function (res) {
                    AE.EmpData = res;
                });
            }
            AE.searchMaterialDetails = function () {
                api_service.getMaterialDetails($scope.MaterialSearch).success(function (res) {
                    AE.MaterialData = res;
                });
            }

            AE.GetSelectedEmployee = function (sValue) {
                var SelectedText = sessionStorage.getItem("ApprovalClickItem");
                if (SelectedText == "SiteIncharge") {
                    $scope.sDataObject.SiteIncharge = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnsitefa").prop("disabled", false);
                }
                else if (SelectedText == "SiteFA") {
                    $scope.sDataObject.SiteFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnverticalhod").prop("disabled", false);
                }
                else if (SelectedText == "VerticalHOD") {
                    $scope.sDataObject.VerticalHOD = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnstatehead").prop("disabled", false);
                }
                else if (SelectedText == "StateHead") {
                    $scope.sDataObject.StateHead = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnstatefa").prop("disabled", false);
                }
                else if (SelectedText == "StateFA") {
                    $scope.sDataObject.StateFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnibverticalhod").prop("disabled", false);
                }
                else if (SelectedText == "IBVericalHOD") {
                    $scope.sDataObject.IBVericalHOD = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnibfa").prop("disabled", false);
                }
                else if (SelectedText == "IBFA") {
                    $scope.sDataObject.IBFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    $("#btnibcfo").prop("disabled", false);
                }
                else if (SelectedText == "IBCFO") {
                    $scope.sDataObject.IBCFO = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                }
                
                $("#SearchEmployeeInformation").modal('hide');
            }
            
            AE.SubmitApprovedExpenses = function () {
                if ($scope.sDataObject.Status != null && $scope.sDataObject.Status != "" && $scope.sDataObject.Status != undefined) {
                    var _ApprovalExpModel = $scope.sDataObject;
                    _ApprovalExpModel.lstActivityDetail = $scope.ConveyanceActivity;
                    _ApprovalExpModel.lstFileUploadDetails = $scope.FileUploadDetails;
                    _ApprovalExpModel.RequestId = $scope.RequestId;
                    _ApprovalExpModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    _ApprovalExpModel.LastApproverLevel = $scope.LastApproverLevel;
                    console.log($window.sessionStorage.getItem("EmpCode"))
                    if ($window.sessionStorage.getItem("EmpCode") != "null") {
                        _ApprovalExpModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                    }
                    _ApprovalExpModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                    _ApprovalExpModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");

                    _ApprovalExpModel.lstApprovalHistory = $scope.ApprovalHistory;
                    if (AE.ValidateMe(_ApprovalExpModel)) {
                        api_service.UpdateApprovedExpenses(_ApprovalExpModel).success(function (data) {
                            if (data != null && data != undefined && data.IsSuccess == "success") {
                                var fd = new FormData();
                                toastr.success('Approval Expenses Update successfully.', 'Employee Self Services');
                                AE.redirectToInstance();
                            }
                            else {
                                toastr.error('Error Occure during the creation Approval Expenses, Please try again.', 'Employee Self Services');
                            }
                        })

                    }
                }
                else {
                    toastr.error('Please Select Perform Action', 'Employee Self Services');
                }
            }


            AE.ValidateMe = function (sModel) {
                
                var CurrentLevel = sModel.lstApprovalHistory[0].ApprovalLevel + 1;
                var isValidate = true;
                if (sModel.SiteFA == null || sModel.SiteFA == undefined || sModel.SiteFA == "" && CurrentLevel == "2" && sModel.Status==5) {
                    toastr.warning('Please Select Site FA', 'Employee Self Services');
                    return isValidate = false;
                }
                else if (sModel.VerticalHOD == null || sModel.VerticalHOD == undefined || sModel.VerticalHOD == "" && CurrentLevel == "3" && sModel.Status == 5) {
                    toastr.warning('Please Select Vertical HOD', 'Employee Self Services');
                    return isValidate = false;

                }
                else if (sModel.StateHead == null || sModel.StateHead == undefined || sModel.StateHead == "" && CurrentLevel == "4" && sModel.Status == 5) {
                    toastr.warning('Please Select State Head', 'Employee Self Services');
                    return isValidate = false;
                }
                else if (sModel.StateFA == null || sModel.StateFA == undefined || sModel.StateFA == "" && CurrentLevel == "5" && sModel.Status == 5) {
                    toastr.warning('Please Select State FA', 'Employee Self Services');
                    return isValidate = false;
                }
                else if (sModel.IBVericalHOD == null || sModel.IBVericalHOD == undefined || sModel.IBVericalHOD == "" && CurrentLevel == "6" && sModel.Status == 5) {
                    toastr.warning('Please Select IBVerical HOD', 'Employee Self Services');
                    return isValidate = false;

                }
                else if (sModel.IBFA == null || sModel.IBFA == undefined || sModel.IBFA == "" && CurrentLevel == "7" && sModel.Status == 5) {
                    toastr.warning('Please Select IBFA', 'Employee Self Services');
                    return isValidate = false;
                }
                else if (sModel.IBCFO == null || sModel.IBCFO == undefined || sModel.IBCFO == "" && CurrentLevel == "8" && sModel.Status == 5) {
                    toastr.warning('Please Select IBCFO', 'Employee Self Services');
                    return isValidate = false;
                }

                if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                    toastr.warning('Please Enter Site Incharge Remark', 'Employee Self Services');
                    return isValidate = false;
                }
                return isValidate;
            }
            AE.redirectToInstance = function () {
                $state.go('Task/index');
            }

            AE.CheckCurrentLengthRemark = function (sValue) {
                var TextLength = sValue.length;
                $scope.sDataObject.RemarkLength = TextLength;
            }


            //bind edit data
            AE.ApprovedClick = function () {

                ObjectArray.Status = 5;
            }
            AE.RejectClick = function () {

                ObjectArray.Status = 4;
            }
            
            AE.ApprovedAndCloseClick = function () {

                ObjectArray.Status = 7;
            }
            AE.CheckNULL = function (obj) {
                if (obj != null && obj != undefined && obj != "") {
                    return true;
                } else {
                    return false;
                }

            }

            AE.GetApprovedExpensesDeatils = function () {
                api_service.Get_ApprovedExpensesDeatils($scope.RequestId).success(function (data) {
                    if (data != null && data != undefined) {
                        console.log("data1", data)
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

                        //Show approved and close radio btn
                        if (data.lstApprovalHistory[0].ApprovalLevel >= 6) {
                            $("#ApproveAndClose,#lblapproveandclose").show();
                        }
                        else {
                            $("#ApproveAndClose,#lblapproveandclose").hide();
                        }

                        //disable approval detail button
                        //$("#btnsiteincharge").prop("disabled", true);
                        //$("#btnsitefa").prop("disabled", true);
                        //$("#btnverticalhod").prop("disabled", true);
                        //$("#btnstatehead").prop("disabled", true);
                        //$("#btnstatefa").prop("disabled", true);
                        //$("#btnibverticalhod").prop("disabled", true);
                        //$("#btnibfa").prop("disabled", true);
                        //$("#btnibcfo").prop("disabled", true);
                        

                        //Sequentially enabled approver
                       
                        if (data.SiteFA=="" ) {
                            $("#btnsitefa").prop("disabled", false);
                        }
                        else if (data.VerticalHOD == "" ) {
                            $("#btnverticalhod").prop("disabled", false);
                        }
                        else if (data.StateHead == "" ) {
                            $("#btnstatehead").prop("disabled", false);
                        }
                        else if (data.StateFA == "" ) {
                            $("#btnstatefa").prop("disabled", false);
                        }
                        else if (data.IBVericalHOD == "" ) {
                            $("#btnibverticalhod").prop("disabled", false);
                        }
                        else if (data.IBFA == "" ) {
                            $("#btnibfa").prop("disabled", false);
                        }
                        else if (data.IBCFO == "" ) {
                            $("#btnibcfo").prop("disabled", false);
                        }
                        

                        //Check Status and Hide Submit Button
                        var Approval_Status = data.lstApprovalHistory[0].Status;
                        $scope.LastApproverLevel = data.lstApprovalHistory[0].ApprovalLevel;
                        if (Approval_Status == "Rejected") {
                            $("#btncancel").prop("disabled", true);
                            $("#btnsubmit").prop("disabled", true);
                        }
                        else {
                            $("#btncancel").prop("disabled", false);
                            $("#btnsubmit").prop("disabled", false);
                        }
                    }
                    else {
                        console.log("Approval Expenses not exist against this request");
                    }
                })
            }

            //Download File
            AE.Download_File = function (FileName) {
                var myStr = FileName;
                var NewFileName = myStr.replace('&' , "And");
                api_service.DownloadAttach_AppExp(NewFileName);
                  
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined" &&
                $scope.RequestId != null &&
                $scope.RequestId != undefined &&
                $scope.RequestId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                   
                    AE.GetApprovedExpensesDeatils();
                    
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
        }
    ]);
})();
