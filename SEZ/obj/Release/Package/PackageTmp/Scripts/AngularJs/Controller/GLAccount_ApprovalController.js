(function () {
    angular.module('app').controller('GLAccount_ApprovalController', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'GLAccount_CreateService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var GL_CR = this;
            $scope.RequestId = $stateParams.portfolioId;
            $scope.GLAccountHistory = [];
            GL_CR.TaxCategory = [{ code: 'Only Input Tax Allowed', name: 'Only Input Tax Allowed' }, { code: 'Only OutPut Tax Allowed', name: 'Only OutPut Tax Allowed' }, { code: 'All Tax Types Allowed', name: 'All Tax Types Allowed' }];
            var ObjectArray = {};
            //Create New- GL Information
            ObjectArray.selectedtype = "";

            ObjectArray.RequestedBy = "";
            ObjectArray.RequestedTime = "";
            ObjectArray.CompanyInformation = "";
            ObjectArray.GLAccountDesc = "";
            ObjectArray.ReferenceGLAccount = "";
            ObjectArray.AccountGroup = "";
            ObjectArray.AccountType = "";
            ObjectArray.TaxCategory = "";
            ObjectArray.FinancialStatementVersion = "";
            ObjectArray.FinancialStatementVersionNode = "";
            //ControlData
            ObjectArray.OnlyBalancesInLocalCurrency = false;
            ObjectArray.PostingWOTaxAllowed = false;
            ObjectArray.LineItemDisplay = false;
            ObjectArray.OpenItemManagement = false;
            ObjectArray.GroupAccountNo = "";
            ObjectArray.FunctionArea = "";
            ObjectArray.GLAccountDescription = "";
            ObjectArray.RequestorRemark = "";
            ObjectArray.Status = "";
            ObjectArray.Existing_GLAccountNo = "";
            $scope.sDataObject = ObjectArray;

            var objFunctionlAreaSearchArray = {};
            objFunctionlAreaSearchArray.FunctionalArea = "";
            objFunctionlAreaSearchArray.FunctionalAreaDesc = "";
            $scope.FunctionlAreaSearch = objFunctionlAreaSearchArray;

            var objGLAccountSearchArray = {};
            objGLAccountSearchArray.GLAccount = "";
            objGLAccountSearchArray.GLAccountDesc = "";
            objGLAccountSearchArray.CompanyCode = "";
            objGLAccountSearchArray.ChartsOfAccount = "1000";
            $scope.GLAccountSearch = objGLAccountSearchArray;

            //Charts Of Acc-2000
            var objGLAccountSearchArray_2000 = {};
            objGLAccountSearchArray_2000.GLAccount = "";
            objGLAccountSearchArray_2000.GLAccountDesc = "";
            objGLAccountSearchArray_2000.CompanyCode = "";
            objGLAccountSearchArray_2000.ChartsOfAccount = "2000";
            $scope.GLAccountSearch_2000 = objGLAccountSearchArray_2000;

            //GL Account Details
            var objGLAccDetailsArray = {};
            objGLAccDetailsArray.GLAccountNo = "";
            objGLAccDetailsArray.ChartsOfAccount_GLDetails = "";
            objGLAccDetailsArray.FieldStatusGroup = "";
            objGLAccDetailsArray.ComapnyCode = "";
            objGLAccDetailsArray.AccountGroup_GLDetails = "";
            objGLAccDetailsArray.ShortText = "";
            objGLAccDetailsArray.LongText = "";
            objGLAccDetailsArray.PlStatusAccType = "";
            objGLAccDetailsArray.TaxCategory_GLDetails = "";
            objGLAccDetailsArray.TradingPartner = "";
            objGLAccDetailsArray.AccountType_GLDetails = "";
            objGLAccDetailsArray.TolleranceGroup = "";
            objGLAccDetailsArray.SortKey = "";
            objGLAccDetailsArray.AlternativeAccountNo = "";
            objGLAccDetailsArray.HouseBank = "";
            objGLAccDetailsArray.AccountId = "";
            objGLAccDetailsArray.AuthorisationGroup = "";
            objGLAccDetailsArray.PlanningLevel = "";
            objGLAccDetailsArray.PostAutomaticallyOnly = "";
            objGLAccDetailsArray.ReconcilationAccReadyforIP = "";
            objGLAccDetailsArray.SupplementAutoPosting = "";
            objGLAccDetailsArray.PostWOTaxAllowed = "";
            objGLAccDetailsArray.AccManagedinExtSystem = "";
            objGLAccDetailsArray.OpenItemMgnt = "";
            objGLAccDetailsArray.LineItemDisplay = "";
            objGLAccDetailsArray.ReleventToCashFlow = "";
            objGLAccDetailsArray.ReconcilationAccforAccType = "";
            objGLAccDetailsArray.Currency = "";
            objGLAccDetailsArray.OnlyBalancesinLocalCrncy = "";
            objGLAccDetailsArray.FunctionalArea = "";
            objGLAccDetailsArray.GroupAccountNo = "";
            $scope.sDataGLDetails = objGLAccDetailsArray;

            var objFinStmtVersionSearchArray = {};
            objFinStmtVersionSearchArray.FSVVersion = "";
            objFinStmtVersionSearchArray.FSVVersionName = "";
            $scope.FinStmtVersionSearch = objFinStmtVersionSearchArray;

            var objFinStmtVersionNodeSearchArray = {};
            objFinStmtVersionNodeSearchArray.FSVVersionNode = "";
            objFinStmtVersionNodeSearchArray.FSVVersion = "";
            $scope.FinStmtVersionNodeSearch = objFinStmtVersionNodeSearchArray;

            GL_CR.HideShowRequestType = function (SelectType) {
                   if (SelectType == "CreateNew") {
                    $("#createnew").css("display", "block");
                    $("#remarks").css("display", "block");
                    $("#submitbtn").css("display", "block");
                    $("#extendexisting").css("display", "none");
                    
                }
                else if (SelectType == "ExtendExisting") {
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "block");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                    $("#submitbtn").css("display", "block");
                }
                else if (SelectType == "UnblockExisting") {
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "none");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                    $("#submitbtn").css("display", "block");
                }
                else if (SelectType == "blockExisting") {
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "none");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                    $("#submitbtn").css("display", "block");
                }
            }
            GL_CR.ShowCompanyInfo = function () {
                $scope.CompanySearch = {};
                GL_CR.Companies = [];
                $("#SearchCompanyDetails").modal('show');
            }

            //Get FunctionlArea Details
            

            GL_CR.GetSelectedCompany = function (sValue) {
                $scope.sDataObject.CompanyInformation = sValue.CompName + '(' + sValue.CompCode + ')';
                $("#SearchCompanyDetails").modal('hide');
            }
            GL_CR.resetCompanyDetails = function () {
                $scope.CompanySearch = [];
            }
            //GL Account No
            GL_CR.GLAccountNoSearch = function () {
                GL_CR.GLAccountList = [];
                objGLAccountSearchArray.GLAccount = "";
                objGLAccountSearchArray.GLAccountDesc = "";
                objGLAccountSearchArray.CompanyCode = "";

                $('#glaccountdiv').show();
                $('#glaccountdetailsdiv').hide();
                $("#SearchGLAccountDetails").modal('show');
            }
            GL_CR.GetSelectedGLAccountDetails = function (sValue_GLAccount) {
                api_service.getGLAccountSelectedDetail(sValue_GLAccount).success(function (res) {
                    //GL_CR.GLAccountList = res;
                    $('#glaccountdiv').hide();
                    $('#glaccountdetailsdiv').show();
                    objGLAccDetailsArray.GLAccountNo = res[0].GLAccountNo;
                    objGLAccDetailsArray.ChartsOfAccount_GLDetails = res[0].ChartsOfAccount_GLDetails;
                    objGLAccDetailsArray.FieldStatusGroup = res[0].FieldStatusGroup;
                    objGLAccDetailsArray.ComapnyCode = sValue_GLAccount.CompanyCode;
                    objGLAccDetailsArray.AccountGroup_GLDetails = res[0].AccountGroup_GLDetails;
                    objGLAccDetailsArray.ShortText = res[0].ShortText;
                    objGLAccDetailsArray.LongText = res[0].LongText;
                    objGLAccDetailsArray.PlStatusAccType = res[0].PlStatusAccType;
                    objGLAccDetailsArray.TaxCategory_GLDetails = res[0].TaxCategory_GLDetails;
                    objGLAccDetailsArray.TradingPartner = res[0].TradingPartner;
                    objGLAccDetailsArray.AccountType_GLDetails = res[0].AccountType_GLDetails;
                    objGLAccDetailsArray.TolleranceGroup = res[0].TolleranceGroup;
                    objGLAccDetailsArray.SortKey = res[0].SortKey;
                    objGLAccDetailsArray.AlternativeAccountNo = res[0].AlternativeAccountNo;
                    objGLAccDetailsArray.HouseBank = res[0].HouseBank;
                    objGLAccDetailsArray.AccountId = res[0].AccountId;
                    objGLAccDetailsArray.AuthorisationGroup = res[0].AuthorisationGroup;
                    objGLAccDetailsArray.PlanningLevel = res[0].PlanningLevel;
                    objGLAccDetailsArray.PostAutomaticallyOnly = res[0].PostAutomaticallyOnly;
                    objGLAccDetailsArray.ReconcilationAccReadyforIP = res[0].ReconcilationAccReadyforIP;
                    objGLAccDetailsArray.SupplementAutoPosting = res[0].SupplementAutoPosting;
                    objGLAccDetailsArray.PostWOTaxAllowed = res[0].PostWOTaxAllowed;
                    objGLAccDetailsArray.AccManagedinExtSystem = res[0].AccManagedinExtSystem;
                    objGLAccDetailsArray.OpenItemMgnt = res[0].OpenItemMgnt;
                    objGLAccDetailsArray.LineItemDisplay = res[0].LineItemDisplay;
                    objGLAccDetailsArray.ReleventToCashFlow = res[0].ReleventToCashFlow;
                    objGLAccDetailsArray.ReconcilationAccforAccType = res[0].ReconcilationAccforAccType;
                    objGLAccDetailsArray.Currency = res[0].Currency;
                    objGLAccDetailsArray.OnlyBalancesinLocalCrncy = res[0].OnlyBalancesinLocalCrncy;
                    objGLAccDetailsArray.FunctionalArea = res[0].FunctionalArea;
                    objGLAccDetailsArray.GroupAccountNo = res[0].GroupAccountNo;

                });
            }
            GL_CR.btnOkClick = function (GLDetailsVAlue) {
                $("#SearchGLAccountDetails").modal('hide');
                $('#existingglaccountdetailsdiv').show();
                ObjectArray.Existing_GLAccountNo = GLDetailsVAlue.GLAccountNo;
               
            }
            GL_CR.GetGLAccountDetails = function () {
                api_service.getGLAccount($scope.GLAccountSearch).success(function (res) {
                    GL_CR.GLAccountList = res;
                });
            }
            GL_CR.resetGLAccountDetails = function () {
                objGLAccountSearchArray.GLAccount = "";
                objGLAccountSearchArray.GLAccountDesc = "";
                objGLAccountSearchArray.CompanyCode = "";
            }
            //Group Account No
            GL_CR.GroupAccountSearch = function () {
                GL_CR.GLAccountList = [];
                objGLAccountSearchArray_2000.GLAccount = "";
                objGLAccountSearchArray_2000.GLAccountDesc = "";
                $("#SearchGroupAccountDetails").modal('show');
            }
            GL_CR.GetGLAccountDetails_2000 = function () {
                api_service.getChartsOfAccList_2000($scope.GLAccountSearch_2000).success(function (res) {
                   GL_CR.GLAccountList = res;
                });
            }
            GL_CR.resetGLAccountDetails_2000 = function () {
                objGLAccountSearchArray_2000.GLAccount = "";
                objGLAccountSearchArray_2000.GLAccountDesc = "";
            }
            GL_CR.GetSelectedGroupAccountDetails = function (sValue_GLAccount) {
                $scope.sDataObject.GroupAccountNo = sValue_GLAccount.GLAccountDesc + '(' + sValue_GLAccount.GLAccount + ')'+'1000';
                $("#SearchGroupAccountDetails").modal('hide');
            }
            
            //Functional Area
            GL_CR.OpenFunctionalArea = function () {
                $scope.FunctionlAreaSearch = [];
                GL_CR.FunctionlAreaList  = [];
                $("#SearchFunctionalArea").modal('show');
            }
            GL_CR.GetFunctionlAreaDetails = function () {
                api_service.FunctionalAreaDetails($scope.FunctionlAreaSearch).success(function (res) {
                    GL_CR.FunctionlAreaList = res;
                });
            }
            GL_CR.GetSelectedFunctionArea = function (sValue_FunArea) {
                $scope.sDataObject.FunctionArea = sValue_FunArea.FunctionalAreaDesc + '(' + sValue_FunArea.FunctionalArea + ')';
                $("#SearchFunctionalArea").modal('hide');
            }
            GL_CR.resetFunctionalAreaDetails = function () {
                $scope.FunctionlAreaSearch = [];
            }
            
            GL_CR.CheckCurrentLengthRemark = function (sValue) {
                var TextLength = sValue.length;
                $scope.sDataObject.RemarkLength = TextLength;
            }
            GL_CR.SubmitGLAccountApprovedRequest = function () {
                if ($scope.sDataObject.Status != null && $scope.sDataObject.Status != "" && $scope.sDataObject.Status != undefined) {
                    var _GLAccRequestModel = $scope.sDataObject;
                    _GLAccRequestModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    _GLAccRequestModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                    _GLAccRequestModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                    _GLAccRequestModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                    _GLAccRequestModel.RequestId = $scope.RequestId;
                    _GLAccRequestModel.lstGLAccountHistory = $scope.GLAccountHistory;
                    if (GL_CR.ValidateMe(_GLAccRequestModel)) {
                        api_service.SubmitGLAccountApprovedRequest(_GLAccRequestModel).success(function (data) {
                            if (data != null && data != undefined && data.IsSuccess == "success") {
                                $scope.sDataObject = {};
                                toastr.success('GL Account Request creation has been done successfully.', 'Employee Self Services');
                                GL_CR.redirectToInstance();
                            }
                            else {
                                toastr.error('Error Occure during the creation GL Account Request, Please try again.', 'Employee Self Services');
                            }
                        })
                    }
                }
                else {
                    toastr.error('Please Select Action', 'Employee Self Services');
                }
            }
            GL_CR.redirectToInstance = function () {
                $state.go('Task/index');
            }
            GL_CR.ValidateMe = function (sModel) {
                var isValidate = true;
                console.log(sModel)
                if (sModel.lstGLAccountHistory[0].RequestType == "CreateNew") {
                    if (sModel.GLAccountDesc == null || sModel.GLAccountDesc == undefined || sModel.GLAccountDesc == "") {
                        toastr.warning('Please Enter GL Account Description', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.lstGLAccountHistory[0].ApprovalLevel == 2 && sModel.Status == 5 ) {
                        if (sModel.GroupAccountNo == null || sModel.GroupAccountNo == undefined || sModel.GroupAccountNo == "") {
                            toastr.warning('Please Select Group Account No', 'Employee Self Services');
                            return isValidate = false;
                        }
                    }
                }
                if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                    toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                    return isValidate = false;
                }
                return isValidate;
            }
            GL_CR.rbclickAction = function (Action_Value, ExistingGLAccNo) {
                if (Action_Value == "ProposeGL") {
                    if (ExistingGLAccNo != "") {
                        $('#idcontroldataheader').hide();
                        $('#idcontroldata').hide();
                        $('#idglaccdesc').hide();
                        $('#idgroupaccnumber').hide();
                        $('#idremarksbycompany').show();
                        $('#existingglaccountdetailsdiv').show();
                    }
                    else {
                        $('#idcontroldataheader').hide();
                        $('#idcontroldata').hide();
                        $('#idglaccdesc').hide();
                        $('#idgroupaccnumber').hide();
                        $('#idremarksbycompany').show();
                        toastr.warning('Please Select existing GL Account No', 'Employee Self Services');
                    }
                    ObjectArray.Status = 10;
                }
                else if (Action_Value == "Approve") {
                    $('#idcontroldataheader').show();
                    $('#idcontroldata').show();
                    $('#idglaccdesc').show();
                    $('#idremarksbycompany').show();
                    $('#idgroupaccnumber').hide();
                    $('#existingglaccountdetailsdiv').hide();

                    ObjectArray.Status = 5;
                }
                else if (Action_Value == "SubmittoSAPFITeam") {
                    $('#idcontroldataheader').show();
                    $('#idcontroldata').show();
                    $('#idglaccdesc').show();
                    $('#idgroupaccnumber').show();
                    $('#idremarksbycompany').show();
                    $('#existingglaccountdetailsdiv').hide();
                    ObjectArray.Status = 5;
                }
                
                else if (Action_Value == "Reject") {
                    $('#idcontroldataheader').hide();
                    $('#idcontroldata').hide();
                    $('#idglaccdesc').hide();
                    $('#idgroupaccnumber').hide();
                    $('#idremarksbycompany').show();
                    $('#existingglaccountdetailsdiv').hide();
                    ObjectArray.Status = 4;
                }
                else if (Action_Value == "Approve_Extend") {
                    ObjectArray.Status = 5;
                }
                else if (Action_Value == "Reject_Extend") {
                    ObjectArray.Status = 4;
                }
            }
            GL_CR.GetGLAccountDeatils = function () {
                api_service.Get_GLAccountDeatils($scope.RequestId).success(function (data) {
                    if (data != null &&
                        data != undefined) {
                        ObjectArray.selectedtype = data.lstGLAccountHistory[0].RequestType;
                        ObjectArray.RequestedBy = data.RequestedBy;
                        ObjectArray.RequestedTime = data.RequestedTime;
                        ObjectArray.CompanyInformation =data.CompanyInformation;
                        ObjectArray.GLAccountDesc = data.GLAccountDesc;
                        ObjectArray.GLAccountDescShort = data.GLAccountDescShort;
                        ObjectArray.ReferenceGLAccount = data.ReferenceGLAccount;
                        ObjectArray.AccountGroup = data.AccountGroup;
                        ObjectArray.AccountType = data.AccountType;
                        ObjectArray.TaxCategory = data.TaxCategory;
                        ObjectArray.FinancialStatementVersion = data.FinancialStatementVersion;
                        ObjectArray.FinancialStatementVersionNode = data.FinancialStatementVersionNode;
                        //ControlData
                        ObjectArray.OnlyBalancesInLocalCurrency = data.OnlyBalancesInLocalCurrency;
                        ObjectArray.PostingWOTaxAllowed = data.PostingWOTaxAllowed;
                        ObjectArray.LineItemDisplay = data.LineItemDisplay;
                        ObjectArray.OpenItemManagement = data.OpenItemManagement;
                        //ObjectArray.RequestorRemark = data.RequestorRemark;

                        if (data.lstGLAccountHistory != null &&
                            data.lstGLAccountHistory != undefined &&
                            data.lstGLAccountHistory.length > 0) {
                            $scope.GLAccountHistory = data.lstGLAccountHistory;
                            console.log(data.lstGLAccountHistory)
                            if (data.lstGLAccountHistory[0].RequestType == "CreateNew") {
                                if (data.lstGLAccountHistory[0].ApprovalLevel == 1) {
                                    $('#rbsapfi').hide();
                                    $('#lblsapfi').hide();
                                    $('#idremarks').hide();

                                    $('#rbApprove_Extend').hide();
                                    $('#lblApprove_Extend').hide();
                                    $('#rbReject_Extend').hide();
                                    $('#lblReject_Extend').hide();
                                }
                                else if (data.lstGLAccountHistory[0].ApprovalLevel == 2) {
                                    //SAP FI
                                    $('#rbApprove').hide();
                                    $('#lblApprove').hide();
                                    $('#idremarks').hide();

                                    $('#rbApprove_Extend').hide();
                                    $('#lblApprove_Extend').hide();
                                    $('#rbReject_Extend').hide();
                                    $('#lblReject_Extend').hide();
                                }
                                else if (data.lstGLAccountHistory[0].ApprovalLevel == 3) {
                                    $('#createnew').hide();
                                    $('#iddivradio').hide();
                                    $('#btnviewexisting').hide();
                                    //$('#idcomments').hide();
                                    $('#idremarks').show();
                                    $('#viewexistinggl').show();
                                    $('#existingglaccountdetailsdiv').show();

                                    $('#rbApprove_Extend').hide();
                                    $('#lblApprove_Extend').hide();
                                    $('#rbReject_Extend').hide();
                                    $('#lblReject_Extend').hide();
                                    ObjectArray.Status = 7;
                                    //show data
                                    GL_CR.GetSAPIFIDetails(data);
                                }

                            }
                            else if (data.lstGLAccountHistory[0].RequestType == "ExtendExisting") {
                                $('#createnew').hide();
                                $('#iddivradio').show();
                                $('#btnviewexisting').hide();
                                //$('#idcomments').hide();
                                $('#idremarks').show();
                                $('#viewexistinggl').show();
                                $('#existingglaccountdetailsdiv').show();
                                $('#rbApprove').hide();
                                $('#lblApprove').hide();
                                $('#rbReject').hide();
                                $('#lblReject').hide();
                                $('#rbsapfi').hide();
                                $('#lblsapfi').hide();
                                $('#rbproposeglrequest').hide();
                                $('#lblproposeglrequest').hide();
                                GL_CR.GetSAPIFIDetails(data);
                            }
                            else if (data.lstGLAccountHistory[0].RequestType == "UnblockExisting" || data.lstGLAccountHistory[0].RequestType == "blockExisting") {
                                $('#createnew').hide();
                                $('#iddivradio').show();
                                $('#btnviewexisting').hide();
                                //$('#idcomments').hide();
                                $('#idremarks').show();
                                $('#viewexistinggl').show();
                                $('#existingglaccountdetailsdiv').show();
                                $('#rbApprove').hide();
                                $('#lblApprove').hide();
                                $('#rbReject').hide();
                                $('#lblReject').hide();
                                $('#rbsapfi').hide();
                                $('#lblsapfi').hide();
                                $('#rbproposeglrequest').hide();
                                $('#lblproposeglrequest').hide();
                                GL_CR.GetSAPIFIDetails(data);
                            }
                            

                        }
                        
                    }
                    else {
                        console.log("GL Account not exist against this request");
                    }
                })
            }

            GL_CR.GetSAPIFIDetails = function (sValue_GLAccount) {
                api_service.getGLAccountSAPIFIDetail(sValue_GLAccount).success(function (res) {
                    console.log("aaaaaaaaacc",res)
                    ObjectArray.Existing_GLAccountNo = res[0].GLAccountNo;
                    objGLAccDetailsArray.GLAccountNo = res[0].GLAccountNo;
                    objGLAccDetailsArray.ChartsOfAccount_GLDetails = res[0].ChartsOfAccount_GLDetails;
                    objGLAccDetailsArray.AccountGroup_GLDetails = res[0].AccountGroup_GLDetails;
                    objGLAccDetailsArray.FieldStatusGroup = res[0].FieldStatusGroup;
                    objGLAccDetailsArray.ComapnyCode = sValue_GLAccount.CompanyInformation;
                    objGLAccDetailsArray.ShortText = res[0].ShortText;
                    objGLAccDetailsArray.LongText = res[0].LongText;
                   

                    objGLAccDetailsArray.PlStatusAccType= res[0].PlStatusAccType ;
                    objGLAccDetailsArray.TaxCategory_GLDetails=res[0].TaxCategory_GLDetails ;
                    objGLAccDetailsArray.TradingPartner=res[0].TradingPartner ;
                    objGLAccDetailsArray.AccountType_GLDetails=res[0].AccountType_GLDetails ;
                    objGLAccDetailsArray.TolleranceGroup=res[0].TolleranceGroup ;
                    objGLAccDetailsArray.SortKey=res[0].SortKey ;
                    objGLAccDetailsArray.AlternativeAccountNo=res[0].AlternativeAccountNo ;
                    objGLAccDetailsArray.HouseBank=res[0].HouseBank ;
                    objGLAccDetailsArray.AccountId=res[0].AccountId ;
                    objGLAccDetailsArray.AuthorisationGroup=res[0].AuthorisationGroup ;
                    objGLAccDetailsArray.PlanningLevel=res[0].PlanningLevel ;
                    objGLAccDetailsArray.PostAutomaticallyOnly=res[0].PostAutomaticallyOnly ;
                    objGLAccDetailsArray.ReconcilationAccReadyforIP=res[0].ReconcilationAccReadyforIP ;
                    objGLAccDetailsArray.SupplementAutoPosting=res[0].SupplementAutoPosting ;
                    objGLAccDetailsArray.PostWOTaxAllowed=res[0].PostWOTaxAllowed ;
                    objGLAccDetailsArray.AccManagedinExtSystem=res[0].AccManagedinExtSystem ;
                    objGLAccDetailsArray.OpenItemMgnt=res[0].OpenItemMgnt ;
                    objGLAccDetailsArray.LineItemDisplay=res[0].LineItemDisplay ;
                    objGLAccDetailsArray.ReleventToCashFlow=res[0].ReleventToCashFlow ;
                    objGLAccDetailsArray.ReconcilationAccforAccType=res[0].ReconcilationAccforAccType ;
                    objGLAccDetailsArray.Currency=res[0].Currency ;
                    objGLAccDetailsArray.OnlyBalancesinLocalCrncy=res[0].OnlyBalancesinLocalCrncy ;
                    objGLAccDetailsArray.FunctionalArea=res[0].FunctionalArea ;
                    objGLAccDetailsArray.GroupAccountNo=res[0].GroupAccountNo ;
                });
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    GL_CR.GetGLAccountDeatils();
                    $('#idcontroldataheader').hide();
                    $('#idcontroldata').hide();
                    $('#idglaccdesc').hide();
                    $('#idgroupaccnumber').hide();
                    $('#idremarksbycompany').hide();

                    //view existing div
                    $('#existingglaccountdetailsdiv').hide();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
        }
    ]);
})();
