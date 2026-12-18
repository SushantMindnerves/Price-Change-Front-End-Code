(function () {
    angular.module('app').controller('GLAccount_CreateController', [
        '$scope', '$uibModal', '$filter', '$state', 'GLAccount_CreateService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var GL_CR = this;
            GL_CR.TaxCategory = [{ code: 'Only Input Tax Allowed', name: 'Only Input Tax Allowed' }, { code: 'Only OutPut Tax Allowed', name: 'Only OutPut Tax Allowed' }, { code: 'All Tax Types Allowed', name: 'All Tax Types Allowed' }];
            var ObjectArray = {};
            //Create New- GL Information
            ObjectArray.CompanyInformation = "";
            ObjectArray.GLAccountDesc = "";
            ObjectArray.ReferenceGLAccount = "";
            ObjectArray.AccountGroup = "Select Ref. G/L to get Account Type";
            ObjectArray.AccountType = "Select Ref. G/L to get Account Type";
            ObjectArray.TaxCategory = "";
            ObjectArray.FinancialStatementVersion = "";
            ObjectArray.FinancialStatementVersionNode = "";
            //ControlData
            ObjectArray.OnlyBalancesInLocalCurrency = false;
            ObjectArray.PostingWOTaxAllowed = false;
            ObjectArray.LineItemDisplay = false;
            ObjectArray.OpenItemManagement = false;
            ObjectArray.RequestorRemark = "";
            ObjectArray.Existing_GLAccountNo = "";
            ObjectArray.Existing_CompanyCode = "";
            $scope.sDataObject = ObjectArray;

            var objCompanySearchArray = {};
            objCompanySearchArray.CompCode = "";
            objCompanySearchArray.CompName = "";
            objCompanySearchArray.CountryName = "";
            objCompanySearchArray.Currency = "";
            $scope.CompanySearch = objCompanySearchArray;

            var objGLAccountSearchArray = {};
            objGLAccountSearchArray.GLAccount = "";
            objGLAccountSearchArray.GLAccountDesc = "";
            objGLAccountSearchArray.CompanyCode = "";
            objGLAccountSearchArray.ChartsOfAccount = "1000";
            $scope.GLAccountSearch = objGLAccountSearchArray;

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
            objGLAccDetailsArray.NatureOfGLAccount_AccType= "";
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

            GL_CR.ClearAccountDetails = function () {
                //create new
                ObjectArray.CompanyInformation = "";
                ObjectArray.GLAccountDesc = "";
                ObjectArray.ReferenceGLAccount = "";
                ObjectArray.AccountGroup = "Select Ref. G/L to get Account Type";
                ObjectArray.AccountType = "Select Ref. G/L to get Account Type";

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
               
                //extend existing
                ObjectArray.Existing_GLAccountNo = "";
                ObjectArray.Existing_CompanyCode = "";
                //gl account details
                objGLAccountSearchArray.GLAccount = "";
                objGLAccountSearchArray.GLAccountDesc = "";
                objGLAccountSearchArray.CompanyCode = "";
                GL_CR.GLAccountList = {};

            }

            GL_CR.HideShowRequestType = function (SelectType) {
                GL_CR.ClearAccountDetails();
                if (SelectType == "CreateNew") {
                   
                    $("#createnew").css("display", "block");
                    $("#remarks").css("display", "block");
                    $("#submitbtn").css("display", "block");
                    $("#extendexisting").css("display", "none");
                    sessionStorage.setItem("RequestType", "CreateNew");
                   
                }
                   else if (SelectType == "ExtendExisting") {
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "block");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                       $("#submitbtn").css("display", "block");
                    sessionStorage.setItem("RequestType", "ExtendExisting");
                    
                }
                else if (SelectType == "UnblockExisting") {
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "none");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                       $("#submitbtn").css("display", "block");
                    sessionStorage.setItem("RequestType", "UnblockExisting");
                    
                }
                else if (SelectType == "blockExisting") {
                    
                    $("#createnew").css("display", "none");
                    $("#extendtocompanycode").css("display", "none");
                    $("#extendexisting").css("display", "block");
                    $("#remarks").css("display", "block");
                       $("#submitbtn").css("display", "block");
                    sessionStorage.setItem("RequestType", "blockExisting");
                   
                }
            }
            GL_CR.ShowCompanyInfo = function () {
                $scope.CompanySearch = {};
                GL_CR.Companies = [];
                $("#SearchCompanyDetails").modal('show');
            }

            //Get Company Details
            GL_CR.GetCompanyDetails = function () {
                api_service.getComapnies($scope.CompanySearch).success(function (res) {
                    GL_CR.Companies = res;
                });
            }

            GL_CR.GetSelectedCompany = function (sValue) {
                $scope.sDataObject.CompanyInformation = sValue.CompName + '(' + sValue.CompCode + ')';
                $scope.sDataObject.Existing_CompanyCode = sValue.CompName + '(' + sValue.CompCode + ')';
                $("#SearchCompanyDetails").modal('hide');
            }
            GL_CR.resetCompanyDetails = function () {
                $scope.CompanySearch = [];
            }
            
            //GL Account
            GL_CR.ShowGLAccount = function (CompanyInfo) {
                
                if (CompanyInfo != "" && CompanyInfo != null) {
                    objGLAccountSearchArray.GLAccount = "";
                    objGLAccountSearchArray.GLAccountDesc = "";
                    objGLAccountSearchArray.CompanyCode = "";
                   
                    GL_CR.GLAccountList = {};
                    $("#SearchGLAccountDetails").modal('show');
                    $('#glaccountdiv').show();
                    $('#glaccountdetailsdiv').hide();
                }
                else {
                    toastr.error('Please Select Company Code.', 'Employee Self Services');
                }
            }
            GL_CR.GetGLAccountDetails = function (_CompanyCode) {
                
                if (_CompanyCode != undefined && _CompanyCode != "") {
                    $('#glaccountdiv').show();
                    $('#glaccountdetailsdiv').hide();
                    api_service.getGLAccount($scope.GLAccountSearch).success(function (res) {
                        GL_CR.GLAccountList = res;
                    });
                }
                else {
                    toastr.error('Please Select Company Code.', 'Employee Self Services');
                }
            }
            GL_CR.resetGLAccountDetails = function () {
               // $scope.GLAccountSearch = [];
                objGLAccountSearchArray.GLAccount = "";
                objGLAccountSearchArray.GLAccountDesc = "";
                objGLAccountSearchArray.CompanyCode = "";
            }
            GL_CR.GetSelectedGLAccountDetails = function (sValue_GLAccount) {
                
                api_service.getGLAccountSelectedDetail(sValue_GLAccount).success(function (res) {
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
                    if (res[0].AccountType_GLDetails == "X") {
                        objGLAccDetailsArray.NatureOfGLAccount_AccType = "Balance Sheet";
                    }
                    else {
                        objGLAccDetailsArray.NatureOfGLAccount_AccType = "P&L Statement";
                    }
                    
                   
                });
            }
            
            GL_CR.btnOkClick = function (GLDetailsVAlue) {
                
                $("#SearchGLAccountDetails").modal('hide');
                ObjectArray.ReferenceGLAccount = GLDetailsVAlue.GLAccountNo;
                ObjectArray.AccountGroup = GLDetailsVAlue.GLAccountNo;
                ObjectArray.Existing_GLAccountNo = GLDetailsVAlue.GLAccountNo;
                if (GLDetailsVAlue.AccountType_GLDetails == "X") {
                    ObjectArray.AccountType = "Balance Sheet";
                }
                else {
                    ObjectArray.AccountType ="P&L Statement";
                }

                //Get Account Group
                //api_service.GetAccountGroup(GLDetailsVAlue.AccountGroup_GLDetails).success(function (res) {
                //   // GL_CR.FinancialStmtVersionNodeList = res;
                //});
            }
            //Financial Statement Version
            GL_CR.ShowFinancialStatementVersion = function () {
                GL_CR.FinancialStmtVersionList = {};
                $("#FinancialStatementVersionPopUp").modal('show');
            }
          
            GL_CR.GetFinancialStmtVersion = function () {
                api_service.FinancialStmtVersion($scope.FinStmtVersionSearch).success(function (res) {
                    GL_CR.FinancialStmtVersionList = res;
                });
            }
            GL_CR.resetFinancialStmtVersion = function () {
                $scope.FinStmtVersionSearch = {};
            }
            
            GL_CR.GetSelectedFSV = function (sValue) {
                $scope.sDataObject.FinancialStatementVersion = sValue.FSVVersionName + '(' + sValue.FSVVersion + ')';
                $("#FinancialStatementVersionPopUp").modal('hide');
            }

            //Financial Statement Version Node
            GL_CR.ShowFinancialStatementVersionNode = function (FSVVersion) {
                if (FSVVersion != "" && FSVVersion != null) {
                    objFinStmtVersionNodeSearchArray.FSVVersionNode = "";
                    GL_CR.FinancialStmtVersionNodeList = {};
                    $("#FinancialStatementVersionNodePopUp").modal('show');
                    var res = FSVVersion.split("(");
                    objFinStmtVersionNodeSearchArray.FSVVersion = res[1].replace(")", " ");;
                }
                else {
                    toastr.error('Please Select Financial Statement Version First.', 'Employee Self Services');
                }
                
            }
            GL_CR.GetFinancialStmtVersionNode = function () {
                api_service.FinancialStmtVersionNode($scope.FinStmtVersionNodeSearch).success(function (res) {
                    GL_CR.FinancialStmtVersionNodeList = res;
                });
            }
            GL_CR.resetFinStmtVersionNodeDetails = function () {
                objFinStmtVersionNodeSearchArray.FSVVersionNode = "";
            }

            GL_CR.GetSelectedFSVNode = function (FSVNodeValue) {
                
                $scope.sDataObject.FinancialStatementVersionNode = FSVNodeValue.FSVVersion + '(' + FSVNodeValue.FSCCode + ')';
                $("#FinancialStatementVersionNodePopUp").modal('hide');
            }
            GL_CR.CheckCurrentLengthRemark = function (sValue) {
                var TextLength = sValue.length;
                $scope.sDataObject.RemarkLength = TextLength;
            }
            GL_CR.SubmitGLAccountRequest = function () {
                var _GLAccRequestModel = $scope.sDataObject;
                _GLAccRequestModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                _GLAccRequestModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                _GLAccRequestModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _GLAccRequestModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                _GLAccRequestModel.RequestType = $window.sessionStorage.getItem("RequestType");
                if ($window.sessionStorage.getItem("RequestType") == "ExtendExisting") {
                    _GLAccRequestModel.ReferenceGLAccount = ObjectArray.Existing_GLAccountNo;
                    _GLAccRequestModel.CompanyInformation = ObjectArray.Existing_CompanyCode;
                }
                else if ($window.sessionStorage.getItem("RequestType") == "UnblockExisting" || $window.sessionStorage.getItem("RequestType") == "blockExisting") {
                    _GLAccRequestModel.ReferenceGLAccount = ObjectArray.Existing_GLAccountNo;
                    _GLAccRequestModel.CompanyInformation = objGLAccountSearchArray.CompanyCode;
                }
                if (GL_CR.ValidateMe(_GLAccRequestModel)) {
                    api_service.SubmitGLAccountRequest(_GLAccRequestModel).success(function (data) {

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
            GL_CR.ValidateMe = function (sModel) {
                debugger;
                var isValidate = true;
                var RequestType = sessionStorage.getItem("RequestType");
                if (RequestType == "CreateNew") {
                    if (sModel.CompanyInformation == null || sModel.CompanyInformation == undefined || sModel.CompanyInformation == "") {
                        toastr.warning('Please Select Comapny Information', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.GLAccountDesc == null || sModel.GLAccountDesc == undefined || sModel.GLAccountDesc == "") {
                        toastr.warning('Please Enter GL Account Description', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.GLAccountDescShort == null || sModel.GLAccountDescShort == undefined || sModel.GLAccountDescShort == "") {
                        toastr.warning('Please Enter GL Account Description(Short Text)', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.ReferenceGLAccount == null || sModel.ReferenceGLAccount == undefined || sModel.ReferenceGLAccount == "") {
                        toastr.warning('Please Select  Reference GL Account', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.FinancialStatementVersion == null || sModel.FinancialStatementVersion == undefined || sModel.FinancialStatementVersion == "") {
                        toastr.warning('Please Select Financial Statement Version', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.FinancialStatementVersionNode == null || sModel.FinancialStatementVersionNode == undefined || sModel.FinancialStatementVersionNode == "") {
                        toastr.warning('Please Select Financial Statement Version Node', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                        toastr.warning('Please Enter Remarks by Requestor', 'Employee Self Services');
                        return isValidate = false;
                    }
                }
                else if (RequestType == "ExtendExisting") {
                    if (sModel.Existing_GLAccountNo == null || sModel.Existing_GLAccountNo == undefined || sModel.Existing_GLAccountNo == "") {
                        toastr.warning('Please Select GL Account No', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.Existing_CompanyCode == null || sModel.Existing_CompanyCode == undefined || sModel.Existing_CompanyCode == "") {
                        toastr.warning('Please Select  Company Information', 'Employee Self Services');
                        return isValidate = false;
                    }
                    if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                        toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                        return isValidate = false;
                    }
                }
                else if (RequestType == "UnblockExisting" || RequestType == "blockExisting") {
                    if (sModel.Existing_GLAccountNo == null || sModel.Existing_GLAccountNo == undefined || sModel.Existing_GLAccountNo == "") {
                        toastr.warning('Please Select GL Account No', 'Employee Self Services');
                        return isValidate = false;
                    }
                    
                    if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                        toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                        return isValidate = false;
                    }
                }
                
                return isValidate;
            }
            GL_CR.redirectToInstance = function () {
                $state.go('Task/index');
            }
            //Extend Existing
            GL_CR.SearchGLAcc_ExtendExisting = function () {
                objGLAccountSearchArray.GLAccount = "";
                objGLAccountSearchArray.GLAccountDesc = "";
                objGLAccountSearchArray.CompanyCode = "";
                GL_CR.GLAccountList = {};

                $("#SearchGLAccountDetails").modal('show');
                $('#glaccountdiv').show();
                $('#glaccountdetailsdiv').hide();
                

            }
            GL_CR.ExtendToCompanyCode = function () {
                $scope.CompanySearch = {};
                GL_CR.Companies = [];
                $("#SearchCompanyDetails").modal('show');
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    $("#createnew").css("display", "none");
                    $("#extendexisting").css("display", "none");
                    $("#remarks").css("display", "none");
                    $("#submitbtn").css("display", "none");
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
        }
    ]);
})();
