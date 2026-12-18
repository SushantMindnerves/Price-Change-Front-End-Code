(function () {
    angular.module('app').controller('AppExpController', [
        '$scope', '$uibModal', '$filter', '$state', 'appExpensesService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var AE = this;
            $scope.ConveyanceActivity = [];
            $scope.FileUploadDetails = [];
            //Bind PaymentMode
            AE.PaymentMode = [{ code: 'Cheque', name: 'Cheque' }, { code: 'DD', name: 'DD' }, { code: 'Cash', name: 'Cash' }, { code: 'Neft', name: 'Neft' }];
            AE.PaymentInterval = [{ code: 'Single', name: 'Single' }, { code: 'Monthly', name: 'Monthly' }];
            AE.BusinessVertical = [{ code: 'Land', name: 'Land' }, { code: 'PE', name: 'PE' }, { code: 'Wind Resource', name: 'Wind Resource' }, { code: 'Planning', name: 'Planning' }, { code: 'OMS', name: 'OMS' }, { code: 'BD', name: 'BD' },
            { code: 'Projects', name: 'Projects' }, { code: 'Admin', name: 'Admin' }];
            AE.ReasonCode = [{ code: 'Others', name: 'Others' }, { code: 'Standard Requirement', name: 'Standard Requirement' }, { code: 'Damage', name: 'Damage' }, { code: 'Theft', name: 'Theft' }, { code: 'Extra Work', name: 'Extra Work' }];
            AE.Area = [{ code: 'Central', name: 'Central' }, { code: 'State', name: 'State' }];
            AE.Type = [{ code: 'Civil', name: 'Civil' }, { code: 'Electrical', name: 'Electrical' }, { code: 'Installation/Mechanical', name: 'Installation/Mechanical' }, { code: 'Crane Package', name: 'Crane Package' }, { code: 'Tools', name: 'Tools' }, { code: 'Logistic Requirement', name: 'Logistic Requirement' },
            { code: 'Material Purchase', name: 'Material Purchase' }, { code: 'CAPEX(Other than tools)', name: 'CAPEX(Other than tools)' }];
            AE.Category_ActivityDetails = [{ code: 'Material', name: 'Material' }, { code: 'Service', name: 'Service' }, { code: 'Admin', name: 'Admin' }, { code: 'Other', name: 'Other' }];

            var ObjectArray = {};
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

            //ADD Activity Details
            AE.addRow = function () {
                var ObjectArray_Activity = {};
                ObjectArray_Activity.Category = "";
                ObjectArray_Activity.MaterialCode = "";
                ObjectArray_Activity.MaterialDesc = "";
                ObjectArray_Activity.GlCode = "";
                ObjectArray_Activity.UOM = "";
                ObjectArray_Activity.MaterialPrice = "";
                ObjectArray_Activity.RequestedQty = "";
                ObjectArray_Activity.OtherLogistics = "";
                ObjectArray_Activity.TotalBaseAmount = "";
                ObjectArray_Activity.TotalAmount = "";
                ObjectArray_Activity.Remarks = "";
                $scope.ConveyanceActivity.push(ObjectArray_Activity);
            };
            //ADD Activity Details Search PopUp
            AE.GetSelectedMaterial = function (sValue) {
                var ObjectArray_ActivitySearch = {};
                ObjectArray_ActivitySearch.Category = "";
                ObjectArray_ActivitySearch.MaterialCode = sValue.MaterialCode;
                ObjectArray_ActivitySearch.MaterialDesc = sValue.MaterialDesc;
                //ObjectArray_ActivitySearch.GlCode = "";
                //ObjectArray_ActivitySearch.UOM = "";
                //ObjectArray_ActivitySearch.MaterialPrice = "";
                ObjectArray_ActivitySearch.RequestedQty = "";
                ObjectArray_ActivitySearch.OtherLogistics = "";
                ObjectArray_ActivitySearch.TotalBaseAmount = "";
                ObjectArray_ActivitySearch.TotalAmount = "";
                ObjectArray_ActivitySearch.Remarks = "";
                $scope.ConveyanceActivity.push(ObjectArray_ActivitySearch);
                $("#MaterialSearchModal").modal('hide');

                //bind GLCode
                api_service.GetMaterialGLCode(sValue.MaterialCode, $scope.sDataObject.Plant, $scope.sDataObject.Company).success(function (data) {
                    ObjectArray_ActivitySearch.GlCode = data;
                })
                //bind UOM and Material Price
                api_service.GetUOMAndMaterialPrice(sValue.MaterialCode, $scope.sDataObject.Plant).success(function (data) {
                    ObjectArray_ActivitySearch.UOM = data[0].UOM;
                    ObjectArray_ActivitySearch.MaterialPrice = data[0].MaterialPrice;
                })


            }
            //Delete Activity Details
            AE.RemoveRow = function () {
                for (var i = $scope.ConveyanceActivity.length - 1; i >= 0; i--) {
                    if ($scope.ConveyanceActivity[i].IsSelected != undefined &&
                        $scope.ConveyanceActivity[i].IsSelected == true) {
                        $scope.ConveyanceActivity.splice(i, 1);
                    }

                }

            }
            //Export To Excel
            AE.ExportExcelActivityDetails = function () {
                var blob = new Blob([document.getElementById('tblactivitydetails').innerHTML], {
                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8"
                });
                saveAs(blob, "Report.xls");
            }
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

            AE.UploadFile = function (FileUploadDtl) {
                
                if ($scope.files != undefined) {
                    console.log("aaaa", $scope.files)
                    if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                    {
                        //Store File in Folder
                        var fd = new FormData();
                        angular.forEach($scope.files, function (file) {
                            fd.append('file', file);
                        });
                        api_service.UploadDocuments_AppExpenses(fd,$window.sessionStorage.getItem("DomainId")).success(function (data) {
                            var ObjectArray_FileUpload = {};
                            if (data != null && data != undefined && data.IsSuccess != "error") {
                                ObjectArray_FileUpload.FileName =data.IsSuccess;
                                ObjectArray_FileUpload.size = $scope.files[0].size;
                                ObjectArray_FileUpload.Description = FileUploadDtl.Description;
                                ObjectArray_FileUpload.keyword = FileUploadDtl.keyword;
                                ObjectArray_FileUpload.CreatedBy = $window.sessionStorage.getItem("DomainId");
                                $scope.FileUploadDetails.push(ObjectArray_FileUpload);
                                toastr.success('File Uploaded successfully.', 'Employee Self Services');
                            }
                            else if (data != null && data != undefined && data.IsSuccess == "error") {
                                toastr.error('File not Attched Please Try Again', 'Employee Self Services');
                            }
                            $scope.FileUploadDtl = [];
                            $("input[type='file']").val('');
                            $scope.fileList = [];
                        })
                    }
                    else {
                        toastr.error('File Size Should Be Less Than 5 MB', 'Employee Self Services');
                    }
                }
                else {
                    toastr.error('Please Select Document', 'Employee Self Services');
                }
            }
           
            //Delete File Upload
            AE.RemoveFileUpload = function (sValue_File) {
                //Remove Folder
                api_service.RemoveSelectedFile(sValue_File.FileName).success(function (data) {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        toastr.warning('File Deleted Sucessfully.', 'Employee Self Services');
                    }
                });
                //Remove Grid
                for (var i = $scope.FileUploadDetails.length - 1; i >= 0; i--) {
                    if ($scope.FileUploadDetails[i].FileName != undefined &&
                        $scope.FileUploadDetails[i].FileName == sValue_File.FileName) {
                        $scope.FileUploadDetails.splice(i, 1);
                    }
                }
            }

            AE.ResetFileUpload = function () {
                $scope.FileUploadDtl = [];
            }
            //Download File
            AE.Download_File = function (FileName) {
                api_service.DownloadAttach_AppExp(FileName);

            }
            //Close File Upload

            //Bind Company Name
            AE.GetCompanyName = function () {
                api_service.getComapnies().success(function (res) {
                    AE.Companies = res;
                });
            }
            //Bind Plant
            AE.onChangeCompany = function (IpurGrp) {
                AE.PlantTypes = [];
                AE.CostCenter = [];
                console.log(AE.PlantTypes, AE.CostCenter)
                api_service.GetPlants(IpurGrp).success(function (res) {
                    if (res.length > 0) {
                        AE.PlantTypes = res;
                    }
                    else {
                        toastr.warning('Plant list not found.', 'Employee Self Services');
                    }
                });
            }
            //On Change Plant
            AE.onChangePlant = function (CompanyCode, PlantCode) {
                console.log(CompanyCode, PlantCode)
                if (PlantCode != null) {
                    api_service.GetCostCenter(CompanyCode, PlantCode).success(function (res) {
                        if (res.length > 0) {
                            console.log(res)
                            AE.CostCenter = res;
                        }
                        else {
                            toastr.warning('Cost Center list not found.', 'Employee Self Services');
                        }
                    });
                }

                //State Bind
                api_service.GetStateNamePlantWise(PlantCode).success(function (res) {
                    if (res.length > 0) {
                        $scope.sDataObject.State = res;
                    }
                    else {

                    }
                });

                //Purchase orgnistion Bind
                api_service.GetPurchaseOrgnisation(CompanyCode).success(function (res) {
                    if (res.length > 0) {
                        AE.PurchaseOrganisationList = res;
                    }
                    else {

                    }
                });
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
                   // $("#btnsitefa").prop("disabled", false);
                }
                else if (SelectedText == "SiteFA") {
                    $scope.sDataObject.SiteFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    //$("#btnverticalhod").prop("disabled", false);
                }
                else if (SelectedText == "VerticalHOD") {
                    $scope.sDataObject.VerticalHOD = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    //$("#btnstatehead").prop("disabled", false);
                }
                else if (SelectedText == "StateHead") {
                    $scope.sDataObject.StateHead = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    //$("#btnstatefa").prop("disabled", false);
                }
                else if (SelectedText == "StateFA") {
                    $scope.sDataObject.StateFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    //$("#btnibverticalhod").prop("disabled", false);
                }
                else if (SelectedText == "IBVericalHOD") {
                    $scope.sDataObject.IBVericalHOD = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                   // $("#btnibfa").prop("disabled", false);
                }
                else if (SelectedText == "IBFA") {
                    $scope.sDataObject.IBFA = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                   // $("#btnibcfo").prop("disabled", false);
                }
                else if (SelectedText == "IBCFO") {
                    $scope.sDataObject.IBCFO = sValue.FirstName + '(' + sValue.Email + ')' + '(' + sValue.DomainId + ')';
                    //$('#btnsave').show();
                }
                $("#SearchEmployeeInformation").modal('hide');
            }
            AE.getDateProperFormat = function (sDate) {
                var day = "";
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                if (sDate != undefined && sDate != "") {
                    day = sDate.getDate();
                    intmonth = sDate.getMonth();
                    intmonth += 1;
                    month = intmonth;
                    if (intmonth < 10) {
                        month = "0" + intmonth;
                    }
                    if (day < 10) {
                        day = "0" + day;
                    }
                    year = sDate.getFullYear();

                    formatedDate = day + "/" + month + "/" + year;
                }
                return formatedDate;
            }
            AE.CancelAppExp = function () {
                $scope.sDataObject = {};
                $scope.ConveyanceActivity = [];
                $scope.FileUploadDetails = [];
                AE.PlantTypes = [];
                AE.CostCenter = [];
                AE.Date1 = new Date();
                $scope.sDataObject.Date1 = AE.getDateProperFormat(AE.Date1);
                $scope.sDataObject.MentionReasoncode = "NA";
            }
            AE.SubmitApprovalExpenses = function () {
                var _ApprovalExpModel = $scope.sDataObject;
                _ApprovalExpModel.lstActivityDetail = $scope.ConveyanceActivity;
                _ApprovalExpModel.lstFileUploadDetails = $scope.FileUploadDetails;
                _ApprovalExpModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                _ApprovalExpModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                _ApprovalExpModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _ApprovalExpModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                //Date Conversion
                _ApprovalExpModel.ExpectedStartDate = $filter('date')($scope.sDataObject.ExpectedStartDate, 'dd-MMM-yyyy');
                _ApprovalExpModel.ExpectedCompletionDate = $filter('date')($scope.sDataObject.ExpectedCompletionDate, 'dd-MMM-yyyy');

                if (AE.ValidateMe(_ApprovalExpModel)) {
                    api_service.SubmitApprovalExpensesDetails(_ApprovalExpModel).success(function (data) {
                        console.log(_ApprovalExpModel)
                        console.log(data)

                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            var fd = new FormData();
                            $scope.sDataObject = {};
                            $scope.ConveyanceActivity = [];
                            $scope.FileUploadDetails = [];
                            AE.PlantTypes = [];
                            AE.CostCenter = [];
                            //Set Date
                            AE.Date1 = new Date();
                            $scope.sDataObject.Date1 = AE.getDateProperFormat(AE.Date1);
                            $scope.sDataObject.MentionReasoncode = "NA";
                            toastr.success('Approval Expenses creation has been done successfully.', 'Employee Self Services');
                        }
                        else {
                            toastr.error('Error Occure during the creation Approval Expenses, Please try again.', 'Employee Self Services');
                        }
                    })

                }
            }
            AE.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            AE.ValidateMe = function (sModel) {
                var isValidate = true;
                if (sModel.Company == null || sModel.Company == undefined || sModel.Company == "") {
                    toastr.warning('Please Select Comapny Name', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.Plant == null || sModel.Plant == undefined || sModel.Plant == "") {
                    toastr.warning('Please Select Plant', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.CostCenter == null || sModel.CostCenter == undefined || sModel.CostCenter == "") {
                    toastr.warning('Please Select Cost Center', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.BusinessVertical == null || sModel.BusinessVertical == undefined || sModel.BusinessVertical == "") {
                    toastr.warning('Please Select Business Vertical', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.ReasonCode == null || sModel.ReasonCode == undefined || sModel.ReasonCode == "") {
                    toastr.warning('Please Select ReasonCode', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.Area == null || sModel.Area == undefined || sModel.Area == "") {
                    toastr.warning('Please Select Area', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.Type == null || sModel.Type == undefined || sModel.Type == "") {
                    toastr.warning('Please Select Type', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.ExpectedStartDate == null || sModel.ExpectedStartDate == undefined || sModel.ExpectedStartDate == "") {
                    toastr.warning('Please Select Expected Start Date!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.ExpectedCompletionDate == null || sModel.ExpectedCompletionDate == undefined || sModel.ExpectedCompletionDate == "") {
                    toastr.warning('Please Select Expected Completion Date', 'Employee Self Services');
                    return isValidate = false;
                }

                //Validation for Activity Details
                if ($scope.ConveyanceActivity.length > 0) {
                    for (var i = $scope.ConveyanceActivity.length - 1; i >= 0; i--) {
                        if ($scope.ConveyanceActivity[i].MaterialDesc == undefined || $scope.ConveyanceActivity[i].MaterialDesc == null || $scope.ConveyanceActivity[i].MaterialDesc == "") {
                            toastr.warning('Please Enter Material Description', 'Employee Self Services');
                            return isValidate = false;
                        }
                        if ($scope.ConveyanceActivity[i].UOM == undefined || $scope.ConveyanceActivity[i].UOM == null || $scope.ConveyanceActivity[i].UOM == "") {
                            toastr.warning('Please Enter UOM', 'Employee Self Services');
                            return isValidate = false;
                        }
                        
                        if (($scope.ConveyanceActivity[i].MaterialPrice == undefined) || ($scope.ConveyanceActivity[i].MaterialPrice == null) || ($scope.ConveyanceActivity[i].MaterialPrice == "") && ($scope.ConveyanceActivity[i].MaterialPrice!="0")) {
                            toastr.warning('Please Enter Material Price', 'Employee Self Services');
                            return isValidate = false;
                        }

                        if ($scope.ConveyanceActivity[i].RequestedQty == undefined || $scope.ConveyanceActivity[i].RequestedQty == null || $scope.ConveyanceActivity[i].RequestedQty == "") {
                            toastr.warning('Please Enter Requested Qty', 'Employee Self Services');
                            return isValidate = false;
                        }
                        if ($scope.ConveyanceActivity[i].OtherLogistics == undefined || $scope.ConveyanceActivity[i].OtherLogistics == null || $scope.ConveyanceActivity[i].OtherLogistics == "") {
                            toastr.warning('Please Enter Tax(if applicable) and other Logistics for Activity Details', 'Employee Self Services');
                            return isValidate = false;
                        }
                        if ($scope.ConveyanceActivity[i].Remarks == undefined || $scope.ConveyanceActivity[i].Remarks == null || $scope.ConveyanceActivity[i].Remarks == "") {
                            toastr.warning('Please Enter Activity Remarks', 'Employee Self Services');
                            return isValidate = false;
                        }
                    }
                }
                else {
                    toastr.warning('Please Add Activity Details', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.PaymentMode == null || sModel.PaymentMode == undefined || sModel.PaymentMode == "") {
                    toastr.warning('Please Select Payment Mode', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.PaymentInterval == null || sModel.PaymentInterval == undefined || sModel.PaymentInterval == "") {
                    toastr.warning('Please Select Payment Interval', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.SiteIncharge == null || sModel.SiteIncharge == undefined || sModel.SiteIncharge == "") {
                    toastr.warning('Please Select Site Incharge', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                    toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                    return isValidate = false;
                }
                return isValidate;
            }
            AE.CalculateTotalBaseAmount = function (sValue) {
                sValue.TotalBaseAmount = (parseFloat(sValue.MaterialPrice * sValue.RequestedQty).toFixed(2))
                AE.CalculateTotalAmount(sValue);
            }
            AE.CalculateTotalAmount = function (sValue) {
                sValue.TotalAmount = (parseInt(sValue.OtherLogistics) + parseInt(sValue.TotalBaseAmount))
            }
            AE.CheckCurrentLengthRemark = function (sValue) {
                var TextLength = sValue.length;
                $scope.sDataObject.RemarkLength = TextLength;
            }
            AE.onChangeReasonCode = function (ReasonCode) {
                
                if (ReasonCode == "Others") {
                    ObjectArray.MentionReasoncode = "";
                    $("#mentionreasoncode").prop("disabled", false);
                }
                else {
                    ObjectArray.MentionReasoncode = "NA";
                    $("#mentionreasoncode").prop("disabled", true);
                }
            }

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    AE.GetCompanyName();
                    //Set Date
                    AE.Date1 = new Date();
                    ObjectArray.Date1 = AE.getDateProperFormat(AE.Date1);

                    //disable approver
                    //$("#btnsitefa").prop("disabled", true);
                    //$("#btnverticalhod").prop("disabled", true);
                    //$("#btnstatehead").prop("disabled", true);
                    //$("#btnstatefa").prop("disabled", true);
                    //$("#btnibverticalhod").prop("disabled", true);
                    //$("#btnibfa").prop("disabled", true);
                    //$("#btnibcfo").prop("disabled", true);

                    //$('#btnsave').hide();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
        }
    ]);
})();
