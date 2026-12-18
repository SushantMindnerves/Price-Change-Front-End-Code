(function () {
    angular.module('app').controller('VendorMasterController', [
        '$scope', '$uibModal', '$filter', '$state', 'VendorMasterService', '$window', '$stateParams',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $stateParams) {        
            var vm = this;
            $scope.RequestId = $stateParams.InstaceId;
            console.log($scope.RequestId);
            $scope.initiator = false;
            $scope.DisableEInvoice = false;
            vm.IsSaved = false;
            if ($scope.RequestId != undefined && $scope.RequestId != "" && $scope.RequestId != null) {
                $scope.initiator = true;
                vm.IsSaved = true;
            }

            vm.TitleTypes = [{ id: 'Company', name: 'Company' }, { id: 'M/s.', name: 'M/s.' }, { id: 'Mr.', name: 'Mr.' }, { id: 'Mrs.', name: 'Mrs.' }, { id: 'Ms.', name: 'Ms.' }];
            vm.GSTVendorClassificationType = [{ code: 'Registered', name: 'Registered' }, { code: 'Not Registered.', name: 'Not Registered' }, { code: 'Compound Scheme', name: 'Compound Scheme' }];
            //vm.MinorityIndicatorsTypes = [{ code: 'NA', name: 'Not Applicable' }, { code: 'MSM', name: 'MSM' }];
            vm.MinorityIndicatorsTypes = [
                { code: 'LRG', name: 'LRG - Large Enterprise'},
                { code: 'MED', name: 'MED - Medium Enterprise' },
                { code: 'MIC', name: 'MIC - Micro Enterprise' },
                { code: 'MSM', name: 'MSM - Not Verified / Pending Verificat' },
                { code: 'NA', name: 'NA - Not Applicable' },
                { code: 'NV', name: 'NV - Not Verified' },
                { code: 'SML', name: 'SML - Small Enterprise' }
            ];
            vm.PayeeAccType = [{ code: 'Saving', name: 'Saving' }, { code: 'Current', name: 'Current' }];
            vm.SubCategory = ["Manufacture", "Trader", "Service Provider"]

            //start: added MrRtn on 20-may-2022
            vm.IsIRNTypes = [{ code: 'YES', name: 'YES' }, { code: 'NO', name: 'NO' }]; 
            vm.IndustryTypeList = [
                { code: '1-Not Verified', name: '1-Not Verified' },
                { code: '2-Normal TDS Rate', name: '2-Normal TDS Rate' },
                { code: '3-Higher TDS Rate', name: '3-Higher TDS Rate' },
                { code: '4-Not Applicable', name: '4-Not Applicable' },
            ]; 
            //end: added MrRtn on 20-may-2022
            //start: added Prashant on 30-Aug-2023          
            vm.StateCodeList = [
                { code: '35', name: '26' },
                { code: '37', name: '01' },
                { code: '12', name: '02' },
                { code: '18', name: '03' },
                { code: '10', name: '04' },
                { code: '04', name: '27' },
                { code: '22', name: '35' },
                { code: '33', name: 'A5' },
                { code: '07', name: '30' },
                { code: '00', name: '28' },
                { code: '00', name: 'EX' },
                { code: '30', name: '05' },
                { code: '24', name: '06' },
                { code: '24', name: 'A9' },
                { code: '33', name: 'A2' },
                { code: '06', name: '07' },
                { code: '02', name: '08' },
                { code: '20', name: '34' },
                { code: '01', name: '09' },
                { code: '29', name: '10' },
                { code: '29', name: 'A6' },
                { code: '32', name: '11' },
                { code: '31', name: '31' },
                { code: '23', name: '12' },
                { code: '33', name: 'A1' },
                { code: '27', name: '13' },
                { code: '27', name: 'A10' },
                { code: '14', name: '14' },
                { code: '33', name: 'A4' },
                { code: '17', name: '15' },
                { code: '15', name: '16' },
                { code: '13', name: '17' },
                { code: '21', name: '18' },
                { code: '34', name: '32' },
                { code: '03', name: '19' },
                { code: '08', name: '20' },
                { code: '11', name: '21' },
                { code: '33', name: '22' },
                { code: '33', name: 'A7' },
                { code: '36', name: '36' },
                { code: '33', name: 'A3' },
                { code: '33', name: 'A8' },
                { code: '16', name: '23' },
                { code: '25', name: '29' },
                { code: '09', name: '24' },
                { code: '05', name: '33' },
                { code: '19', name: '25' },              
            ];
            //end: added Prashant on 30-Aug-2023
            
            vm.checkedSubCategory = [];
            vm.isAddApprPresent = false;

            vm.duplicatePAN = false;
            vm.duplicateGst = false;
            vm.disabledPanFlag = false;
            vm.disabledGstFlag = false;
            vm.disabledCINFlag = false;
            vm.disabledVNFlag = false;
            vm.disabledPayeeNFlag = false;
            vm.disabledAccNoFlag = false;           
            var ObjectArray = {};
            ObjectArray.IsPanApplicable = true;
            ObjectArray.IsBankReq = true;
            ObjectArray.AccGroup = "";
            ObjectArray.BankName = "";
            ObjectArray.City = "";
            ObjectArray.State = "";
            ObjectArray.PostalCode = "";
            ObjectArray.SwiftCode = "";
            ObjectArray.Comments = "";
            ObjectArray.BankKey = "";
            ObjectArray.BankAddress = "";
            ObjectArray.BankCountry = "";
            ObjectArray.VerPurAppr = "";
            ObjectArray.QualityApprName = "";
            ObjectArray.MEApprName = "";
            ObjectArray.FinanceApprName = "";
            ObjectArray.CentralPurApprName = "";
            ObjectArray.Email = "";
            ObjectArray.FandASSCDT = "";
            ObjectArray.FandASSC_CandB = "";
            ObjectArray.FandASSC_CandB_3 = "";
            ObjectArray.CurrencyCode = "";
            ObjectArray.BankReason = "";
            ObjectArray.duplicatepanUsers = "";
            ObjectArray.duplicategstUsers = "";
            ObjectArray.ActionBy = $window.sessionStorage.getItem("DomainId");
            ObjectArray.CurrentUser = $window.sessionStorage.getItem("UserName");
            ObjectArray.CurrentUserEmail = $window.sessionStorage.getItem("Email");
            ObjectArray.VerifiedPanName = "";
            ObjectArray.TDSComplience = "N";
            ObjectArray.NameAtBank = "";
            ObjectArray.GstTradeName = ""; 
            ObjectArray.EInvoiceStatus = ""; 
            ObjectArray.EFillingStatus = ""; 
            ObjectArray.DateOfLastAgm = ""; 
            ObjectArray.DateOfBalancesheet = ""; 
            ObjectArray.NameOfTheCompany = "";  
            ObjectArray.IntPanVal = false; 
            ObjectArray.IntIndTypeVal = false; 
            ObjectArray.IntCINVal = false; 
            ObjectArray.IntGstVal = false; 
            ObjectArray.IntIRNVal = false; 
            ObjectArray.IntAccVal = false; 
            $scope.sDataObject = ObjectArray;
           

            var objGrpSearchArray = {};
            objGrpSearchArray.GroupCode = "";
            objGrpSearchArray.Range = "";
            objGrpSearchArray.GroupName = "";
            objGrpSearchArray.Indicator = "";
            $scope.grpSearch = objGrpSearchArray;

            var objCompSearchArray = {};
            objCompSearchArray.CompCode = "";
            objCompSearchArray.CompName = "";
            objCompSearchArray.Currency = "";
            $scope.CompSearch = objCompSearchArray;

            var objBankKeySearchArray = {};
            objBankKeySearchArray.BankKey = "";
            objBankKeySearchArray.BankName = "";
            objBankKeySearchArray.Address = "";
            $scope.BankKeySearch = objBankKeySearchArray;

            var objEmpSearchArray = {};
            objEmpSearchArray.DomainId = "";
            objEmpSearchArray.FirstName = "";
            objEmpSearchArray.LastName = "";
            objEmpSearchArray.Email = "";
            $scope.EmpSearch = objEmpSearchArray;
            
            if ($scope.initiator) {
                api_service.GetVendroMasterRequest($scope.RequestId).success(function (data) {                  
                    if (data.IsSuccess === "success") {
                        if (data.StatusId == 1) {
                            $scope.initiator = false;
                            vm.IsSaved = false;
                        }
                        else {
                            vm.IsSaved = true;
                        }

                        $scope.sDataObject = data;
                        $scope.sDataObject.VenRefId = data.VenRefId;
                        $scope.sDataObject.RequestId = $scope.RequestId;
                        $scope.grpSearch.GroupCode = data.AccGroup;
                        $scope.CompSearch.CompCode = data.Company;
                        console.log("hi");
                        console.log(data.BankKey);
                        if (data.BankKey != '') {
                            $scope.sDataObject.VendorBank = data.BankName + ' (' + data.BankKey + ')';
                        }
                        vm.ReconAccount = data.ReconAcc + ' (' + data.ReconAccNo + ')';
                        vm.checkedSubCategory = data.SubCategory.split(',');
                        $scope.sDataObject.ActionBy = $window.sessionStorage.getItem("DomainId");
                        $scope.sDataObject.CurrentUser = $window.sessionStorage.getItem("UserName");
                        $scope.sDataObject.CurrentUserEmail = $window.sessionStorage.getItem("Email"); 
                        //  //Added By Prashant on 14/11/2022
                        //Start
                        if ($scope.sDataObject.GstClassification == 'Registered') {
                            $('.mandatory_asterisk').removeClass('d-none');
                            $scope.DisableEInvoice = true;
                        }
                        else {
                            $('.mandatory_asterisk').addClass('d-none');
                            $scope.DisableEInvoice = false;
                        }
                        //End
                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
            }

            vm.loadDependency = function () {
                api_service.getVendorAccountGroup($scope.grpSearch).success(function (res) {
                    vm.vendorAccGroup = res[0].GroupName + ' (' + res[0].GroupCode + ')';
                });

                api_service.getComapnies($scope.CompSearch).success(function (res) {
                    vm.VendorCompany = res[0].CompName + '(' + res[0].CompCode + ')';
                });

                //api_service.GetBankKeys($scope.sDataObject.BankKey).success(function (res) {
                //    console.log(res);
                //    $scope.sDataObject.VendorBank = res[0].BankName + '(' + res[0].BankKey + ')';
                //    $scope.sDataObject.BankKey = res[0].BankKey;
                //    $scope.sDataObject.BankName = res[0].BankName;
                //    $scope.sDataObject.BankAddress = res[0].LocalAddress;
                //    $scope.sDataObject.SwiftCode = res[0].SwiftCode;
                //    $scope.sDataObject.BankCountry = res[0].Country;
                //});
                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        vm.WorkFlowHistory = reshistry;
                    }
                });

                api_service.GetAttachmentDocs($scope.RequestId).success(function (resAttch) {
                    if (resAttch.length > 0) {
                        vm.AttachedDocs = resAttch;
                    }
                });

                vm.GetPurchaseOrganisation($scope.CompSearch);
                vm.GetPlants($scope.CompSearch);
                vm.OnChangePurchseOrg($scope.sDataObject.PurchaseOrg);
                vm.onChangeVertical($scope.sDataObject.VerticalId,$scope.sDataObject.Category);
                vm.GetState($scope.sDataObject.Country, $scope.sDataObject.State);
            }

            vm.OpenuploadFileModel = function (fileCtlName) {
                vm.FileFor = fileCtlName;
                $("#fileUpload").val('');
                $("#FileUploadModel").modal('show');
            }

            $scope.VmFiles = [];
            vm.FileDetails = [];
            vm.UploadFile = function () {
                if ($scope.files != undefined) {
                    if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                    {
                        var temp = {};
                        temp[vm.FileFor] = $scope.files[0];
                        $scope.VmFiles.push(temp);
                        var addFileObj = {};
                        addFileObj.FileName = $scope.files[0].name;
                        addFileObj.FileFor = vm.FileFor;
                        vm.FileDetails.push(addFileObj);
                        console.log($scope.VmFiles);
                        //vm.resetFile();
                    }
                    else {
                        toastr.error('File Size Should Be Less Than 5 MB', 'Employee Self Services');
                    }
                }
                else {
                    toastr.error('Please Select Document', 'Employee Self Services');
                }
            }

            vm.resetFile = function () {
                $("#fileUpload").val('');
            }

            vm.removeUploadFile = function ($index) {
                vm.FileDetails.splice($index, 1);
                $scope.VmFiles.splice($index, 1);
            }
            //$scope.files = [];
            //$scope.$on("fileSelected", function (event, args) {
            //    console.log(args.file);
            //    $scope.$apply(function () {
            //        var temp = {};
            //        temp[args.attrs.name] = args.file;
            //        $scope.files.push(temp);
            //    });
            //    console.log($scope.files);
            //});

            //$scope.$on("fileUnSelected", function (event, args) {
            //    $scope.files = $scope.files.filter(x => Object.keys(x)[0] != args.attrs.name);
            //});
            
            vm.DeviationApprover = [];
            vm.AdditinalApproval = [];
            vm.Approvals = [];

            vm.GetVerticals = function () {
                api_service.GetVerticals().success(function (data) {
                    if (data.length > 0) {
                        $scope.VerticalTypes = data;
                    }
                    else {
                        toastr.warning('Vertical list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.onChangeVertical = function (VerticalId, Category) {
                console.log(Category);
                var CategoryType = 1;
                if (Category === "Category2") {
                    CategoryType = 2;
                }
                $scope.sDataObject.VerPurAppr = "Not Applicable";
                $scope.sDataObject.QualityApprName = "Not Applicable";
                $scope.sDataObject.MEApprName = "Not Applicable";
                $scope.sDataObject.FinanceApprName = "Not Applicable";
                $scope.sDataObject.CentralPurApprName = "Not Applicable";
                if (!(VerticalId == 'undefined' || VerticalId == '' || VerticalId==null)) {
                    api_service.GetVerticalApprovals(VerticalId, CategoryType).success(function (appres) {
                        vm.Approvals = appres;
                        angular.forEach(vm.Approvals, function (l) {
                            if (l.ApprDesiganation == "VerticalPurchase") {
                                $scope.sDataObject.VerPurAppr = l.ApproverName + ' (' + l.ApproverId + ')';
                            }
                            if (l.ApprDesiganation == "Quality") {
                                $scope.sDataObject.QualityApprName = l.ApproverName + ' (' + l.ApproverId + ')';
                            }
                            if (l.ApprDesiganation == "MEApproval") {
                                $scope.sDataObject.MEApprName = l.ApproverName + ' (' + l.ApproverId + ')';
                            }
                            if (l.ApprDesiganation == "Finance") {
                                $scope.sDataObject.FinanceApprName = l.ApproverName + ' (' + l.ApproverId + ')';
                            }
                            if (l.ApprDesiganation == "CentralPurchase") {
                                $scope.sDataObject.CentralPurApprName = l.ApproverName + ' (' + l.ApproverId + ')';
                            }
                        });
                        $scope.sDataObject.FandASSCDT = "Shared Services 1 Group";
                        $scope.sDataObject.FandASSC_CandB = "Shared Services 2 Group ";
                        $scope.sDataObject.FandASSC_CandB_3 = "Shared Services 3 Group ";
                    });
                }
            }

            vm.OnChangePurchseOrg = function (PurchaseOrgCode) {
                api_service.GetVendorSchema(PurchaseOrgCode).success(function (res) {
                    vm.VendorSchemaTypes = res;
                });
            }

            vm.GetAllCounties = function () {
                var countrycode = '';
                api_service.getCountriesList(countrycode).success(function (data) {
                    if (data.length > 0) {
                        $scope.ContryType = data;
                    }
                    else {
                        toastr.warning('Countries list not found.', 'Employee Self Services');
                    }
                })
            }

            vm.getAllCurrencies = function () {
                var Currencycode = '';
                api_service.getAllCurrencies(Currencycode).success(function (data) {
                    if (data.length > 0) {
                        $scope.CurrencyType = data;
                        $scope.sDataObject.CurrencyCode = data[81].CurrencyCode;
                    }
                    else {
                        toastr.warning('currencies list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.GetState = function (countrycode) {
                if (!(countrycode == null || countrycode == undefined)) {
                    $scope.StateType = null;
                    vm.inputState = {
                        CountryCode: countrycode,
                        StateCode: ''
                    }
                    api_service.getAllStates(vm.inputState).success(function (data) {
                        if (data.length > 0) {
                            $scope.StateType = data;
                        }
                        else {
                            toastr.warning('States not found.', 'Employee Self Services');
                        }
                    })
                }
            }

            vm.SearchVendorGroup = function () {
                $("#GroupSearchModal").modal('show');
            }

            vm.SearchCompany = function () {
                $("#SearchCompanyModal").modal('show');
            }

            vm.SearchBankKey = function () {
                $("#SearchBankKeyModal").modal('show');
            }

            vm.searchGrpModal = function () {
                api_service.getVendorAccountGroup($scope.grpSearch).success(function (res) {
                    vm.VenAccGroups = res;
                });
            }

            vm.resetGrpmodal = function () {
                $scope.grpSearch = {};
            }

            vm.resetCompModal = function () {
                $scope.CompSearch = {};
            }

            vm.resetBankKeyModal = function () {
                $scope.BankKeySearch = {};
            }

            vm.searchBankKeyModal = function () {
                api_service.GetBankKeys($scope.BankKeySearch.BankKey).success(function (res) {
                    vm.BankKeys = res;
                });
            }

            vm.searchCompanyModal = function () {
                api_service.getComapnies($scope.CompSearch).success(function (res) {
                    vm.Companies = res;
                });
            }

            vm.VerifyORValidatePAN = function (panNo) {
                var regExp = /[a-zA-z]{5}\d{4}[a-zA-Z]{1}/;
                if (panNo.length == 10) {
                    if (panNo.match(regExp)) {
                        api_service.validatePAN(panNo).success(function (res) {
                            if (res.IsSuccess == "success") {
                                vm.duplicatePAN = true;
                                $scope.sDataObject.duplicatepanUsers = res.sMessage;
                                var addApprObj = {};
                                addApprObj.ApprDesiganation = "DeviationApproval";
                                addApprObj.ApproverId = 'SSCAssurance';
                                addApprObj.ApproverName = null;
                                addApprObj.ApproverEmail = null;
                                vm.DeviationApprover.push(addApprObj);
                                toastr.info('This PAN number already exist in the records. you can use the same number. please specify the reason.', 'Employee Self Services');
                            } else {
                                vm.duplicatePAN = false;
                                $scope.sDataObject.duplicatepanUsers = "";                               
                            }
                        });
                    }
                    else {
                        toastr.warning('Please insert valid PAN Number.', 'Employee Self Services');
                        event.preventDefault();
                    }
                }
            }
            // Add Kiran
            vm.VerifyORValidateGst = function (gstNo) {
                debugger;
                //var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}\d{1}/; //old
                var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                if (gstNo.length == 15) {
                    if (gstNo.match(regExp)) {

                        var selecteditem = vm.StateCodeList.find(function (item) {
                            return item.name === $scope.sDataObject.State;
                        });

                        // Set the selected object as the value of the dropdown
                        var statecode = selecteditem.code; 
                        var GstInstatecode = $scope.sDataObject.State.slice(0, -13);

                        if (GstInstatecode == statecode) {

                            api_service.validateGst(gstNo).success(function (res) {
                                if (res.IsSuccess == "success") {
                                    vm.duplicateGst = true;
                                    $scope.sDataObject.duplicategstUsers = res.sMessage;
                                    if (vm.DeviationApprover.length == 0) {
                                        var addApprObj = {};
                                        addApprObj.ApprDesiganation = "DeviationApproval";
                                        addApprObj.ApproverId = 'SSCAssurance';
                                        addApprObj.ApproverName = null;
                                        addApprObj.ApproverEmail = null;
                                        vm.DeviationApprover.push(addApprObj);
                                    }
                                    toastr.info('This GST number already exist in the records. you can not use the same number.', 'Employee Self Services');

                                } else {
                                    vm.duplicateGst = false;
                                    $scope.sDataObject.duplicategstUsers = "";
                                }
                            });
                        }
                        else {
                            toastr.warning('Please insert valid GSTIN No for selected State', 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Please insert valid Gst Number.', 'Employee Self Services');
                        event.preventDefault();
                    }
                }
            }          

            vm.GetSelectedGroup = function (sValue) {
                vm.vendorAccGroup = sValue.GroupName + '(' + sValue.GroupCode + ')';
                $scope.sDataObject.AccGroup = sValue.GroupCode;
                api_service.getReconAccount(sValue.GroupCode).success(function (res) {
                    vm.ReconAccount = res.ReconAcc + ' (' + res.ReconnAccNo + ')';
                    $scope.sDataObject.ReconAccNo = res.ReconnAccNo;
                });
                $("#GroupSearchModal").modal('hide');
            }

            vm.GetSelectedCompany = function (sValue) {
                vm.VendorCompany = sValue.CompName + '(' + sValue.CompCode + ')';
                $scope.sDataObject.Company = sValue.CompCode;
                $("#SearchCompanyModal").modal('hide');
                vm.GetPurchaseOrganisation(sValue);
                vm.GetPlants(sValue);
            }

            vm.GetSelectedBankKey = function (sValue) {
                $scope.sDataObject.VendorBank = sValue.BankName + '(' + sValue.BankKey + ')';
                $scope.sDataObject.BankKey = sValue.BankKey;
                $scope.sDataObject.BankName = sValue.BankName;
                $scope.sDataObject.BankAddress = sValue.LocalAddress;
                $scope.sDataObject.SwiftCode = sValue.SwiftCode;
                $scope.sDataObject.BankCountry = sValue.Country;
                $("#SearchBankKeyModal").modal('hide');
            }

            vm.GetPurchaseOrganisation = function (IpurGrp) {
                api_service.GetPurchaseOrganisation(IpurGrp).success(function (res) {
                    if (res.length > 0) {
                        vm.PurchaseOrgTypes = res;
                    }
                    else {
                        toastr.warning('Purchase organisation list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.GetPlants = function (IpurGrp) {
                api_service.GetPlants(IpurGrp).success(function (res) {
                    if (res.length > 0) {
                        vm.PlantTypes = res;
                    }
                    else {
                        toastr.warning('Purchase organisation list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.GetPaymentTerms = function () {
                var temcode = "";
                api_service.getPaymentTerms(temcode).success(function (res) {
                    if (res.length > 0) {
                        vm.PaymentTermType = res;
                    }
                    else {
                        toastr.warning('Payment term list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.addApproval = function () {
                $scope.EmpSearch = {};
                vm.EmpData = [];
                $("#SearchEmployeeInformation").modal('show');
            }

            vm.searchEmployeeDetails = function () {
                api_service.getEmployeeDetails($scope.EmpSearch).success(function (res) {
                    vm.EmpData = res;
                });
            }

            vm.resetEmpModal = function () {
                $scope.EmpSearch = {};
            }

            vm.GetSelectedEmployee = function (sValue) {
                vm.isAddApprPresent = true;
                var addApprObj = {};
                addApprObj.ApprDesiganation = "AdditionalApproval";
                addApprObj.ApproverId = sValue.DomainId;
                addApprObj.ApproverName = sValue.FirstName;
                addApprObj.ApproverEmail = sValue.Email;
                vm.AdditinalApproval.push(addApprObj);
                $("#SearchEmployeeInformation").modal('hide');
            }

            vm.removeApproval = function ($index) {
                vm.AdditinalApproval.splice($index, 1); 
            }

            vm.IsSaveValidate = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;
                if (res.ActionBy == undefined || res.ActionBy == null || res.ActionBy == "") {
                    vm.validMessage = "Domain Id is required";
                    return false;
                }
                if (res.Category == undefined || res.Category == null || res.Category == "") {
                    vm.validMessage = "Vendor category is required";
                    return false;
                }
                if (res.AccGroup == undefined || res.AccGroup == null || res.AccGroup == "") {
                    vm.validMessage = "Vendor account Group is required";
                    return false;
                }
                if (res.Company == undefined || res.Company == null || res.Company == "") {
                    vm.validMessage = "Vendor company is required";
                    return false;
                }
                if (res.VenName == undefined || res.VenName == null || res.VenName == "") {
                    vm.validMessage = "Vendor Name is required";
                    return false;
                }
                if (res.BankRecVenName == undefined || res.BankRecVenName == null || res.BankRecVenName == "") {
                    vm.validMessage = "Vendor's Name as per Bank Rec is required";
                    return false;
                }
                if (res.ReasonForNewVen == undefined || res.ReasonForNewVen == null || res.ReasonForNewVen == "") {
                    vm.validMessage = "Reason for new vendor is required";
                    return false;
                }
                if (res.ExistingVenName == undefined || res.ExistingVenName == null || res.ExistingVenName == "") {
                    vm.validMessage = "Existing Vendor Name is required";
                    return false;
                }
                if (vm.validMessage == '') {
                    return true;
                }
            }

            vm.isModelValid = function () {
                debugger;
                vm.validMessage = '';
                var res = $scope.sDataObject;
                //var TempSTCode = res.GstNo.slice(0, -13);
                //var statecode = res.State;
                if (res.ActionBy == undefined || res.ActionBy == null || res.ActionBy == "") {
                    vm.validMessage = "Domain Id is required";
                    return false;
                }
                if (res.Category == undefined || res.Category == null || res.Category == "") {
                    vm.validMessage = "Vendor category is required";
                    return false;
                }
                if (res.AccGroup == undefined || res.AccGroup == null || res.AccGroup == "") {
                    vm.validMessage = "Vendor account Group is required";
                    return false;
                }
                if (res.Company == undefined || res.Company == null || res.Company == "") {
                    vm.validMessage = "Vendor company is required";
                    return false;
                }
                if (res.VerticalId == undefined || res.VerticalId == null || res.VerticalId == "") {
                    vm.validMessage = "vertical is required";
                    return false;
                }
                if (res.PurchaseOrg == undefined || res.PurchaseOrg == null || res.PurchaseOrg == "") {
                    vm.validMessage = "Purchse organisation is required";
                    return false;
                }

                if (res.IsPanApplicable == true) {
                    if (res.PanNo == undefined || res.PanNo == null || res.PanNo == "") {
                        vm.validMessage = "PAN number is required";
                        return false;
                    }
                    //if ($("#pancardcopy").val() == null || $("#pancardcopy").val() == "") {
                    //    vm.validMessage = "PAN card copy is required";
                    //    return false;
                    //}
                    if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "pancardcopy").length == 0 && (!vm.checkIfFileUploaded("pancardcopy"))) {
                        vm.validMessage = "PAN card copy is required";
                        return false;
                    }                    
                    if (res.VerifiedPanName == undefined || res.VerifiedPanName == null || res.VerifiedPanName == "") {
                        vm.validMessage = "Please verify Pan Number";
                        return false;
                    }
                    if (res.TDSComplience == undefined || res.TDSComplience == null || res.TDSComplience == "") {
                        vm.validMessage = "Please reverify Pan Number";
                        return false;
                    }
                    if (res.IntPanVal == false) {
                        vm.validMessage = "Please validate Pan Number";
                        return false;
                    }
                    if (res.IntIndTypeVal == false) {
                        vm.validMessage = "Please validate Industry Type";
                        return false;
                    }

                } else {
                    if (res.PanReason == undefined || res.PanReason == null || res.PanReason == "") {
                        vm.validMessage = "Reason is required why PAN is not applicable";
                        return false;
                    }
                }

                if (res.IsBankReq == true) {
                    if (res.VendorBank == undefined || res.VendorBank == null || res.VendorBank == "") {
                        vm.validMessage = "Vendor bank key is required.";
                        return false;
                    }
                    if (res.SuzlonEmail == undefined || res.SuzlonEmail == null || res.SuzlonEmail == "") {
                        vm.validMessage = "Email ID for Suzlon Contact is required";
                        return false;
                    }
                    if (res.PayeeAccNo == undefined || res.PayeeAccNo == null || res.PayeeAccNo == "") {
                        vm.validMessage = "Payee Acccount Number is required";
                        return false;
                    }
                    if (res.PayeeAccType == undefined || res.PayeeAccType == null || res.PayeeAccType == "") {
                        vm.validMessage = "Payee Account Type is required";
                        return false;
                    } 
                    if (res.PayeeNameBankRec == undefined || res.PayeeNameBankRec == null || res.PayeeNameBankRec == "") {
                        vm.validMessage = "Payee Name as per Bank Rec is required";
                        return false;
                    }
                    if (res.PayeeAddress == undefined || res.PayeeAddress == null || res.PayeeAddress == "") {
                        vm.validMessage = "Payee address is required";
                        return false;
                    }
                    //if ($("#BankLetterCheck").val() == null || $("#BankLetterCheck").val() == "") {
                    //    vm.validMessage = "Bank Letter/ Cancelled Cheque is required";
                    //    return false;
                    //}
                    if (($scope.VmFiles.filter(x => Object.keys(x)[0] === "BankLetterCheck").length == 0) && (!vm.checkIfFileUploaded("BankLetterCheck"))) {
                        vm.validMessage = "Bank Letter/ Cancelled Cheque is required";
                        return false;
                    }
                    if (!(res.SuzlonEmail == undefined || res.SuzlonEmail == null || res.SuzlonEmail == "")) {
                        if (res.SuzlonEmail.length > 0) {
                            var regex = /^[_a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
                            if (!regex.test(res.SuzlonEmail)) {
                                vm.validMessage = "Suzlon contact Email Id is invalid";
                                return false;
                            }
                        }
                    }
                    //if (res.CompanyLetterHead == undefined || res.CompanyLetterHead == null || res.CompanyLetterHead == "") {
                    //    vm.validMessage = "file is required for attach bank account details on company letter head.";
                    //    return false;
                    //}
                    
                    if (res.NameAtBank == undefined || res.NameAtBank == null || res.NameAtBank == "") {
                        vm.validMessage = "Please verify Account Number";
                        return false;
                    }
                    if (res.IntAccVal == false) {
                        vm.validMessage = "Please validate Account Number";
                        return false;
                    }

                } else {
                    if (res.BankReason == undefined || res.BankReason == null || res.BankReason == "") {
                        vm.validMessage = "Reason For No Bank Key Selection is required.";
                        return false;
                    }
                    
                    if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "BankAccCompLetterHead").length == 0 && (!vm.checkIfFileUploaded("BankAccCompLetterHead"))) {
                        vm.validMessage = "Bank Account Company Letter Head is required";
                        return false;
                    }
                    //if ($("#BankAccCompLetterHead").val() == null || $("#BankAccCompLetterHead").val() == "") {
                    //    vm.validMessage = "Bank Account Company Letter Head is required";
                    //    return false;
                    //}
                }

                if (res.CurrencyCode == undefined || res.CurrencyCode == null || res.CurrencyCode == "") {
                    vm.validMessage = "Currency is required";
                    return false;
                }
                if (res.ProposedNature == undefined || res.ProposedNature == null || res.ProposedNature == "") {
                    vm.validMessage = "Proposed nature of business with the vendor is required";
                    return false;
                }
                if (res.SubCategory == undefined || res.SubCategory == null || res.SubCategory == "") {
                    vm.validMessage = "Vendor Category is required";
                    return false;
                }
                if (res.SearchTerm == undefined || res.SearchTerm == null || res.SearchTerm == "") {
                    vm.validMessage = "Vendor search term is required";
                    return false;
                }
                if (res.Title == undefined || res.Title == null || res.Title == "") {
                    vm.validMessage = "Title is required";
                    return false;
                }
                if (res.VenName == undefined || res.VenName == null || res.VenName == "") {
                    vm.validMessage = "Vendor Name is required";
                    return false;
                }
                if (res.BankRecVenName == undefined || res.BankRecVenName == null || res.BankRecVenName == "") {
                    vm.validMessage = "Vendor's Name as per Bank Rec is required";
                    return false;
                }
                if (res.VenSchema == undefined || res.VenSchema == null || res.VenSchema == "") {
                    vm.validMessage = "Vendor Schema is required";
                    return false;
                }
                if (res.Plant == undefined || res.Plant == null || res.Plant == "") {
                    vm.validMessage = "Plant is required";
                    return false;
                }
                if (res.ReasonForNewVen == undefined || res.ReasonForNewVen == null || res.ReasonForNewVen == "") {
                    vm.validMessage = "Reason For New Vendor is required";
                    return false;
                }
                if (res.ExistingVenName == undefined || res.ExistingVenName == null || res.ExistingVenName == "") {
                    vm.validMessage = "Existing Vendor Name is required";
                    return false;
                }
                if (res.AddressLine1 == undefined || res.AddressLine1 == null || res.AddressLine1 == "") {
                    vm.validMessage = "Vendor Address is required";
                    return false;
                }
                //if ($("#AddressProof").val() == null || $("#AddressProof").val() == "") {
                //    vm.validMessage = "Address Proof is required";
                //    return false;
                //}
                if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "AddressProof").length == 0 && (!vm.checkIfFileUploaded("AddressProof"))) {
                    vm.validMessage = "Address Proof is required";
                    return false;
                }
                if (res.Country == undefined || res.Country == null || res.Country == "") {
                    vm.validMessage = "Country is required";
                    return false;
                }
                if (res.State == undefined || res.State == null || res.State == "") {
                    vm.validMessage = "State is required";
                    return false;
                }
                if (res.City == undefined || res.City == null || res.City == "") {
                    vm.validMessage = "city is required";
                    return false;
                }
                if (res.PinCode == undefined || res.PinCode == null || res.PinCode == "") {
                    vm.validMessage = "Pin Code is required";
                    return false;
                }
                if (res.Email.length > 0) {
                    var regex = /^[_a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
                    if (!regex.test(res.Email)) {
                        vm.validMessage = "Email Id is invalid";
                        return false;
                    }
                }
                
                if (res.PaymentTerm == undefined || res.PaymentTerm == null || res.PaymentTerm == "") {
                    vm.validMessage = "Payment Term is required";
                    return false;
                }
                if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "VendorDeclaration").length == 0 && (!vm.checkIfFileUploaded("VendorDeclaration"))) {
                    vm.validMessage = "Vendor Declaration Attachment is required";
                    return false;
                }
                //if ($("#VendorDeclaration").val() == null || $("#VendorDeclaration").val() == "") {
                //    vm.validMessage = "Vendor Declaration Attachment is required";
                //    return false;
                //}              

                
                
                if (res.Minority == undefined || res.Minority == null || res.Minority == "") {
                    vm.validMessage = "Minority Indicators is required";
                    return false;
                }
                
                if (res.Minority == "SML" || res.Minority == "MIC" || res.Minority == "MED" || res.Minority == "NA") {

                    if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "MinorityIndicator").length == 0 && (!vm.checkIfFileUploaded("MinorityIndicator"))) {
                        vm.validMessage = "Minority Indicators Copy require for : MED - Medium Enterprise, SML - Small Enterprise, MIC - Micro Enterprise, NA - Not Applicable";
                        return false;
                    }
                }
                if (res.MinorityNo == undefined || res.MinorityNo == null || res.MinorityNo == "") {
                    vm.validMessage = "Minority Indicators No is required";
                    return false;
                }
                if (res.GstClassification == undefined || res.GstClassification == null || res.GstClassification == "") {
                    vm.validMessage = "GST Vendor Classification is required";
                    return false;
                }
                //Added By Prashant on 14/11/2022
                //Start
                if (res.GstClassification == "Registered") {                    

                    if (res.State == undefined || res.State == null || res.State == "") {
                        vm.validMessage = "State is required";
                        return false;
                    }
                    else {
                        var GstN = res.GstNo;
                        var PN = res.PanNo;

                        if (!(GstN == null || GstN == undefined || GstN == '')) {

                            var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                            if (GstN.length == 15) {
                                if (GstN.match(regExp)) {

                                    var selecteditem = vm.StateCodeList.find(function (item) {
                                        return item.name === res.State;
                                    });

                                    // Set the selected object as the value of the dropdown
                                    var statecode = selecteditem.code;
                                    var GstInstatecode = res.GstNo.slice(0, -13);

                                    if (GstInstatecode == statecode) {

                                        var PC = GstN.slice(2, -3);
                                        if (!(PC == PN)) {
                                            vm.validMessage = "Kindly check correctness of GST and PAN Number";
                                            return false;
                                        }
                                        else {
                                            //toastr.success('GST and PAN Number is Verified', 'Employee Self Services');
                                            if (res.GstTradeName == undefined || res.GstTradeName == null || res.GstTradeName == "") {
                                                vm.validMessage = "Please verify GST No ";
                                                return false;
                                            }
                                            if (res.IntGstVal == false) {
                                                vm.validMessage = "Please validate Gst No";
                                                return false;
                                            }                                            
                                            if (res.IntIRNVal == false) {
                                                vm.validMessage = "Please validate IRN";
                                                return false;
                                            }
                                        }
                                    }
                                    else {
                                        toastr.warning('Please insert valid GSTIN No for selected State', 'Employee Self Services');
                                    }
                                }
                                else {
                                    vm.validMessage = "Please insert valid Gst Number.";
                                    return false;
                                }
                            }
                            else {
                                vm.validMessage = "Please insert valid Gst Number.";
                                return false;
                            }
                        }
                        else {
                            vm.validMessage = "GSTIN Number is required for Registered Vendor";
                            return false;
                        }

                        if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "GSTVendorClassfication").length == 0 && (!vm.checkIfFileUploaded("GSTVendorClassfication"))) {
                            vm.validMessage = "GST Vendor Certificate copy is required";
                            return false;
                        }
                    }

                }
                //End               

                if (res.IsIRNApplicable == undefined || res.IsIRNApplicable == null || res.IsIRNApplicable == "") {
                    vm.validMessage = "Is IRN Applicable is required";
                    return false;
                }
                
                if (res.IsIRNApplicable == "NO") {
                    if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "IRNDocument").length == 0 && (!vm.checkIfFileUploaded("IRNDocument"))) {
                        vm.validMessage = "IRN copy is required";
                        return false;
                    }
                }

                
                if (res.PanNo && res.PanNo.toLowerCase().indexOf('c') == 3) {
                    if (res.CompCIN == undefined || res.CompCIN == null || res.CompCIN == "") {
                        vm.validMessage = "Company CIN No. is required";
                        return false;
                    }
                    if (res.NameOfTheCompany == undefined || res.NameOfTheCompany == null || res.NameOfTheCompany == "") {
                        vm.validMessage = "Please verify CIN No ";
                        return false;
                    }
                    if (res.IntCINVal == false) {
                        vm.validMessage = "Please validate CIN";
                        return false;
                    }
                }

                if (res.CompCIN != undefined && res.CompCIN != null && res.CompCIN != "") {
                    if ($scope.VmFiles.filter(x => Object.keys(x)[0] === "CINNoCopy").length == 0 && (!vm.checkIfFileUploaded("CINNoCopy"))) {
                        vm.validMessage = " CIN No. Copy is required";
                        return false;
                    }
                }

                if (res.IndustryType == undefined || res.IndustryType == null || res.IndustryType == "") {
                    vm.validMessage = "Industry Type is required";
                    return false;
                }
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "comment is required";
                    return false;
                }               

                if (vm.validMessage == '') {
                    return true;
                }               
            }

            vm.toggleCheck = function (cat) {
                if (vm.checkedSubCategory.indexOf(cat) === -1) {
                    vm.checkedSubCategory.push(cat);
                } else {
                    vm.checkedSubCategory.splice(vm.checkedSubCategory.indexOf(cat), 1);
                }
                $scope.sDataObject.SubCategory = vm.checkedSubCategory.toString();
            }

            vm.SaveVender = function () {
                check = confirm("Are you sure to Save this Request?")
                if (check) {
                    console.log("Save");
                    if (vm.IsSaveValidate()) {
                        api_service.SaveVendor($scope.sDataObject).success(function (res) {
                            if (!(res == null || res == undefined)) {
                                console.log(res);
                                if (res.IsSuccess == "success") {
                                    var fd = new FormData();
                                    if (!(res.RequestId == null || res.RequestId == undefined)) {
                                        var fd = new FormData();
                                        fd.append("RequestId", res.RequestId);
                                        fd.append("DomainId", $scope.sDataObject.ActionBy);
                                        angular.forEach($scope.VmFiles, function (item) {
                                            angular.forEach(item, function (x, y) {
                                                fd.append(y, x);
                                            });
                                        });
                                        api_service.UploadDocuments(fd).success(function (data) {
                                            if (data.IsSuccess == "success") {
                                                vm.redirectToInstance();
                                                toastr.success('vendor master request has been Saved.', 'Employee Self Services');
                                            } else {
                                                toastr.error('Error occuured during file uploading.', 'Employee Self Services');
                                            }
                                        });
                                    }
                                } else {
                                    toastr.error('Error during saving the request', 'Employee Self Services');
                                }
                            }
                            else {
                                toastr.warning(res.sMessage, "Employee Self Services")
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services");
                    }
                }
            }
            //Added By Prashant for Gst Validation when Registered Vendor
            //Start
            vm.HideShowGstRequired = function (GstClassification) {
                var classificationType = $scope.sDataObject.GstClassification;
                if (classificationType == 'Registered') {
                    $('.mandatory_asterisk').removeClass('d-none');
                    $scope.DisableEInvoice = true;
                }
                else {
                    $('.mandatory_asterisk').addClass('d-none');
                    $scope.DisableEInvoice = false;
                }
            }
            vm.Cre = function () {
                debugger;
                $scope.sDataObject.Approvals = vm.AdditinalApproval.concat(vm.Approvals);
                api_service.CreateVender($scope.sDataObject).success(function (res) {
                    if (!(res == null || res == undefined)) {
                        console.log(res);
                        if (res.IsSuccess == "success") {
                            var fd = new FormData();
                            if (!(res.RequestId == null || res.RequestId == undefined)) {
                                var fd = new FormData();
                                fd.append("RequestId", res.RequestId);
                                fd.append("DomainId", $scope.sDataObject.ActionBy);
                                angular.forEach($scope.VmFiles, function (item) {
                                    angular.forEach(item, function (x, y) {
                                        fd.append(y, x);
                                    });
                                });
                                api_service.UploadDocuments(fd).success(function (data) {
                                    console.log(data);
                                    if (data.IsSuccess == "success") {
                                        vm.redirectToInstance();
                                        toastr.success('vendor master creation has been done successfully.', 'Employee Self Services');
                                    } else {
                                        toastr.error('Error occuured during file uploading.', 'Employee Self Services');
                                    }
                                });
                            }
                        } else {
                            toastr.error('Error during cration of request', 'Employee Self Services');
                        }
                    }
                    //if (res != null && res != undefined && res.IsSuccess == "success") {
                    //}
                    else {
                        vm.DeviationApprover = [];
                        vm.AdditinalApproval = [];
                        toastr.warning(res.sMessage, "Employee Self Services");
                    }
                });

            }
            //End

            vm.CreateVender = function () {
                check = confirm("Are you sure to Submit this Request?")
                if (check) {
                    if (vm.isModelValid()) {
                        if (vm.duplicatePAN) {
                            var postion = vm.Approvals.filter(x => x.ApproverEmail != "").length;
                            vm.Approvals.splice(postion, 0, vm.DeviationApprover[0]);
                        }

                        if ($scope.sDataObject.GstClassification == "Registered") {
                            api_service.validateGst($scope.sDataObject.GstNo).success(function (resp) {
                                if (resp.IsSuccess == "success") {
                                    $scope.sDataObject.duplicategstUsers = resp.sMessage;
                                    if (vm.DeviationApprover.length == 0) {
                                        var addApprObj = {};
                                        addApprObj.ApprDesiganation = "DeviationApproval";
                                        addApprObj.ApproverId = 'SSCAssurance';
                                        addApprObj.ApproverName = null;
                                        addApprObj.ApproverEmail = null;
                                        vm.DeviationApprover.push(addApprObj);
                                    }
                                    toastr.info('This GST number already exist in the records. you can not use the same number.', 'Employee Self Services');
                                    return false;

                                } else {
                                    $scope.sDataObject.duplicategstUsers = "";
                                    vm.Cre();
                                }
                            });
                        }
                        else {
                            vm.Cre();
                        }

                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }

            vm.checkIfFileUploaded = function (type) {
                if (vm.AttachedDocs !== undefined) {
                    return vm.AttachedDocs.some(function (item) {
                        return item.AttchDocName.includes(type);
                    });
                } else {
                    return false;
                }
            }

            vm.gotoBankKey = function () {
                $state.go('Finance/BankKey');
            }

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }

            vm.closeInfoModel = function () {
                $("#InfoMsgModel").modal('hide');
                $state.go('Instance/index');
            }

            vm.closeCurrentTab = function () {
                check = confirm("Are you sure to Cancel this Request?")
                if (check) {
                    if ($scope.initiator) {
                        $window.close();
                    } else {
                        $state.go('Instance/index');
                    }
                }
            }

            $scope.FileFilter = function (type) {
                return function (item) {
                    return item.AttchDocName.includes(type);
                }
            };

            vm.DownloadAttach = function (attachId) {
                api_service.DownloadAttach(attachId);
            }
            vm.ITRFillingStaus = function () {
                api_service.ITRFillingStaus().success(function (data) {
                    if (data.length > 0) {
                        console.log(data);
                        $scope.ITRStatusType = data;
                    }
                    else {
                        toastr.warning('ITR Status not found.', 'Employee Self Services');
                    }
                });
            }
            vm.GetGSTINVerificationApi = function (gstNo) {
                api_service.GetGSTINVerificationApi(gstNo).success(function (result) {                    
                    if (result.sData) {
                        if (result.sData.code == '200') {
                            if (result.sData.data.tradeNam) {
                                $scope.sDataObject.GstTradeName = result.sData.data.tradeNam;
                            }
                            else if (result.sData.data.lgnm) {
                                $scope.sDataObject.GstTradeName = result.sData.data.lgnm;
                            } 

                            $scope.sDataObject.EInvoiceStatus = result.sData.data.einvoiceStatus;
                            if (result.sData.data.einvoiceStatus == 'Yes') {
                                $scope.sDataObject.IsIRNApplicable = 'YES'                               
                            }
                            else if (result.sData.data.einvoiceStatus == 'No') {
                                $scope.sDataObject.IsIRNApplicable = 'NO'                               
                            } 
                            $("#vgstinno").addClass('verified');
                        }
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in GSTIN Verification API', 'Employee Self Services');
                    }
                });
            } 
            vm.GetCompanyMasterDataApi = function (CompCIN) {
                api_service.GetCompanyMasterDataApi(CompCIN).success(function (result) {                   
                    if (result.sData) {
                        debugger;
                        if (result.sData.code == '200') {                              
                            $scope.objectArray = [result.sData.data.company_master_data];                           
                            $scope.sDataObject.EFillingStatus = $scope.objectArray[0]['company_status(for_efiling)'];                           
                            $scope.sDataObject.DateOfLastAgm = result.sData.data.company_master_data.date_of_last_agm;
                            $scope.sDataObject.DateOfBalancesheet = result.sData.data.company_master_data.date_of_balance_sheet;
                            $scope.sDataObject.NameOfTheCompany = result.sData.data.company_master_data.company_name;
                            if ($scope.objectArray[0]['company_status(for_efiling)']) {
                                // Find the object in ITRStatusType array that matches the selectedName
                                var selectedStatus = $scope.ITRStatusType.find(function (item) {
                                    return item.Name === $scope.objectArray[0]['company_status(for_efiling)'];
                                });

                                // Set the selected object as the value of the dropdown
                                $scope.sDataObject.ITRStatus = selectedStatus.StatusId;                                
                            } 
                            $("#vcinno").addClass('verified');
                        }
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in MCA API', 'Employee Self Services');
                    }
                });
            } 
            vm.TestApi = function () {               
                api_service.TestApi().success(function (result) {                    
                    if (result.sData) {                       
                        if (result.sData.code == '200') {  
                            $scope.objectArr = [result.sData.data];
                            //$scope.sDataObject.EFillingStatus = $scope.objectArray[11]['date_of_last_agm'];
                            $scope.sDataObject.DateOfLastAgm = result.sData.data.company_master_data.date_of_last_agm;
                            $scope.sDataObject.DateOfBalancesheet = result.sData.data.company_master_data.date_of_balance_sheet;
                            $scope.sDataObject.NameOfTheCompany = result.sData.data.company_master_data.company_name;
                           
                        }
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in TDS COMPLIANCE API', 'Employee Self Services');
                    }
                });
            }   
            vm.GetBankVerificationApi = function (PayeeAccNo, BankKey) {
                api_service.GetBankVerificationApi(PayeeAccNo, BankKey).success(function (result) {                   
                    if (result.sData) {
                        if (result.sData.code == '200') {
                            if (result.sData.data.name_at_bank) {
                                $scope.sDataObject.NameAtBank = result.sData.data.name_at_bank;                               
                                $("#vbankaccno").addClass('verified');
                                toastr.success(result.sData.data.message, 'Employee Self Services');
                            }                            
                        }
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in Bank Verification API', 'Employee Self Services');
                    }
                });
            } 
            vm.GetTdsComplianceApi = function (panNo) {
                api_service.GetTdsComplianceApi(panNo).success(function (result) {             
                    if (result.sData) {
                        if (result.sData.code == '200') {
                            $scope.objectArray = [result.sData.data];

                            if ($scope.objectArray[0]['specified_person_us_206ab_&_206cca'] == 'Y') {
                                $scope.sDataObject.IndustryType = vm.IndustryTypeList[2].name;
                                $scope.sDataObject.TDSComplience = $scope.objectArray[0]['specified_person_us_206ab_&_206cca'];
                            }
                            else if ($scope.objectArray[0]['specified_person_us_206ab_&_206cca'] == 'N') {
                                $scope.sDataObject.IndustryType = vm.IndustryTypeList[1].name;
                                $scope.sDataObject.TDSComplience = $scope.objectArray[0]['specified_person_us_206ab_&_206cca'];
                            }
                        }
                        //else {
                        //    toastr.warning(result.sData.message, 'Employee Self Services');
                        //}
                    }
                    else {
                        toastr.warning('Error in TDS COMPLIANCE API', 'Employee Self Services');
                    }
                });
            }
            vm.GetPanVerificationAdvanceApi = function (panNo) {
                api_service.GetPanVerificationAdvanceApi(panNo).success(function (result) {
                    debugger;
                    if (result.sData) {
                        debugger;
                        if (result.sData.code == '200') {
                            if (result.sData.data.status == 'VALID') {
                                if (result.sData.data.full_name) {
                                    $scope.sDataObject.VerifiedPanName = result.sData.data.full_name;
                                }
                                else if (result.sData.data.first_name) {
                                    if (result.sData.data.last_name) {
                                        $scope.sDataObject.VerifiedPanName = result.sData.data.first_name + ' ' + result.sData.data.last_name;
                                    }
                                    else {
                                        $scope.sDataObject.VerifiedPanName = result.sData.data.first_name;
                                    }
                                }
                                else if (result.sData.data.last_name) {                                   
                                    $scope.sDataObject.VerifiedPanName = result.sData.data.last_name;                                   
                                }
                                $("#vpanno").addClass('verified');
                                
                            }
                            else {
                                toastr.warning('Pan Number Not-Valid', 'Employee Self Services');
                            }
                            
                        }
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in Pan Validation', 'Employee Self Services');
                    }
                });
            }
            vm.VerifyORValidateBank = function (PayeeAccNo, BankKey) {                               
                if ($scope.sDataObject.PayeeNameBankRec) {
                    if (PayeeAccNo) {                        
                            if (BankKey) {
                                vm.GetBankVerificationApi(PayeeAccNo, BankKey);
                                vm.disabledAccNoFlag = true;
                                vm.disabledPayeeNFlag = true;
                            }
                            else {
                                toastr.warning('Payee Bank Key Required', 'Employee Self Services');
                            }                       
                    }
                    else {
                        toastr.warning('Payee Bank Account No Required', 'Employee Self Services');
                    }
                }
                else {
                    toastr.warning('Please enter Payee Name', 'Employee Self Services');
                }
                
            }
            vm.VerifyORValidateCINNo = function (CompCIN) {
                if ($scope.sDataObject.VenName) {
                if (CompCIN){
                    if (CompCIN.length == 21) {
                        vm.GetCompanyMasterDataApi(CompCIN);
                        vm.disabledCINFlag = true;
                        vm.disabledVNFlag = true;                                               
                    }
                    else {
                        toastr.warning('Enter valid CIN No', 'Employee Self Services');
                    }
                }
                else {
                    toastr.warning('CIN No Required', 'Employee Self Services');
                }
                }
                else {
                toastr.warning('Please enter Vendor Name', 'Employee Self Services');
            }

            }
            vm.VerifyORValidatePanAPI = function (panNo) {
                if ($scope.sDataObject.VenName) {
                var regExp = /[a-zA-z]{5}\d{4}[a-zA-Z]{1}/;
                if (panNo.length == 10) {
                    if (panNo.match(regExp)) {
                        vm.GetPanVerificationAdvanceApi(panNo);
                        vm.GetTdsComplianceApi(panNo);
                        vm.disabledPanFlag = true;
                        vm.disabledVNFlag = true;
                    }
                    else {
                        toastr.warning('Please insert valid PAN Number.', 'Employee Self Services');
                        event.preventDefault();
                    }
                    }
                }
                else {
                    toastr.warning('Please enter Vendor Name', 'Employee Self Services');
                }
            }
            vm.VerifyORValidateGstinAPI = function (gstNo) {
                if ($scope.sDataObject.VenName) {

                    var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                    if (gstNo.length == 15) {
                        if (gstNo.match(regExp)) {
                            vm.GetGSTINVerificationApi(gstNo);
                            vm.disabledGstFlag = true;
                            vm.disabledVNFlag = true;
                        }
                        else {
                            toastr.warning('Please insert valid Gst Number.', 'Employee Self Services');
                            event.preventDefault();
                        }
                    }
                }
                else {
                    toastr.warning('Please enter Vendor Name', 'Employee Self Services');
                }
            }
            vm.EnablePan = function () {
                vm.disabledPanFlag = false;
                vm.disabledVNFlag = false;               
                $scope.sDataObject.VenName = "";
                $scope.sDataObject.PanNo = ""; 
                $scope.sDataObject.VerifiedPanName = ""; 
                $("#vpanno").removeClass('verified');
            }
            vm.EnableCIN = function () {
                vm.disabledCINFlag = false;
                vm.disabledVNFlag = false;
                $scope.sDataObject.VenName = "";
                $scope.sDataObject.CompCIN = "";
                $scope.sDataObject.EFillingStatus = "";
                $scope.sDataObject.DateOfLastAgm = "";
                $scope.sDataObject.DateOfBalancesheet = "";
                $scope.sDataObject.NameOfTheCompany = "";             
                $("#vcinno").removeClass('verified');
            }
            vm.EnableGSTINNO = function () {
                vm.disabledGstFlag = false;
                vm.disabledVNFlag = false;
                $scope.sDataObject.VenName = "";
                $scope.sDataObject.GstNo = "";
                $scope.sDataObject.GstTradeName = "";
                $scope.sDataObject.EInvoiceStatus = "";                  
                $("#vgstinno").removeClass('verified');
            }
            vm.EnableAccountNo = function () {
                vm.disabledAccNoFlag = false;
                vm.disabledPayeeNFlag = false;
                $scope.sDataObject.PayeeNameBankRec = "";
                $scope.sDataObject.PayeeAccNo = "";
                $scope.sDataObject.NameAtBank = ""; 
                $("#vbankaccno").removeClass('verified');
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetAllCounties();
                    vm.getAllCurrencies();
                    vm.GetVerticals();
                    vm.GetPaymentTerms();
                    vm.ITRFillingStaus();
                    //vm.TestApi();
                    if ($scope.RequestId == undefined || $scope.RequestId == "" || $scope.RequestId == null) {
                        $("#InfoMsgModel").modal('show');
                    }
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
            // end line
            vm.OnMinorityChange = function (Minority) {               
                if (Minority == "SML" || Minority == "MIC") {                   
                    $scope.sDataObject.PaymentTerm = "K006";
                }
                else {
                    $scope.sDataObject.PaymentTerm = "";
                }
            }
            vm.OnPanRequiredChange = function (IsPan) {
                if (IsPan) {
                    $scope.sDataObject.PanReason = '';
                }
                else {
                    $scope.sDataObject.PanNo = '';
                    vm.disabledPanFlag = false;
                    $scope.sDataObject.VerifiedPanName = "";
                    $("#vpanno").removeClass('verified');
                }
            }           
        }
    ]);
})();