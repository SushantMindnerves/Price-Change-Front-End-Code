(function () {
    angular.module('app').controller('VendorMasterApprovalCtrl', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'VendorMasterService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;
            
            $scope.RequestId = $stateParams.portfolioId;
            vm.TitleTypes = [{ id: 'Company', name: 'Company' }, { id: 'M/s.', name: 'M/s.' }, { id: 'Mr.', name: 'Mr.' }, { id: 'Mrs.', name: 'Mrs.' }, { id: 'Ms.', name: 'Ms.' }];
            vm.GSTVendorClassificationType = [{ code: 'Registered', name: 'Registered' }, { code: 'Not Registered.', name: 'Not Registered' }, { code: 'Compound Scheme', name: 'Compound Scheme' }];
            //vm.MinorityIndicatorsTypes = [{ code: 'NA', name: 'Not Applicable' }, { code: 'MSM', name: 'MSM' }];
            vm.MinorityIndicatorsTypes = [
                { code: 'LRG', name: 'LRG - Large Enterprise' },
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
            vm.checkedSubCategory = [];
            vm.isAddApprPresent = false;

            vm.duplicatePAN = false;
           
            $scope.NeedAmendment = false;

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

            //$scope.files = [];
            //$scope.$on("fileSelected", function (event, args) {
            //    $scope.$apply(function () {
            //        var temp = {};
            //        temp[args.attrs.name] = args.file;
            //        $scope.files.push(temp);
            //    });
            //});

            //$scope.$on("fileUnSelected", function (event, args) {
            //    $scope.files = $scope.files.filter(x => Object.keys(x)[0] != args.attrs.name);
            //});

            vm.AdditinalApproval = [];
            vm.Approvals = [];

            vm.GetRequestInfo = function () {
                
                api_service.GetVendroMasterRequest($scope.RequestId).success(function (data) {
                    debugger;
                    console.log(data);
                    if (data.IsSuccess === "success") {
                        var ObjectArray = {};
                        ObjectArray.VenRefId = data.VenRefId;
                        ObjectArray.RequesterId = data.RequesterId.toLowerCase();
                        ObjectArray.RequestId = $scope.RequestId;
                        ObjectArray.Category = data.Category;
                        ObjectArray.IsPanApplicable = data.IsPanApplicable;
                        ObjectArray.IsBankReq = data.IsBankReq;
                        ObjectArray.AccGroup = data.AccGroup;
                        $scope.grpSearch.GroupCode = data.AccGroup;
                        $scope.CompSearch.CompCode = data.Company;
                        ObjectArray.Company = data.Company;
                        ObjectArray.VerticalId = data.VerticalId;
                        ObjectArray.PurchaseOrg = data.PurchaseOrg;
                        ObjectArray.Plant = data.Plant;
                        ObjectArray.VenType = data.VenType;
                        ObjectArray.SubCategory = data.SubCategory;
                        ObjectArray.PanNo = data.PanNo;
                        ObjectArray.PanReason = data.PanReason;
                        ObjectArray.DuplicatePanReason = data.DuplicatePanReason;
                        ObjectArray.BankReason = data.BankReason;
                        ObjectArray.CurrencyCode = data.CurrencyCode;
                        ObjectArray.BankKey = data.BankKey;
                        ObjectArray.ProposedNature = data.ProposedNature;
                        ObjectArray.SearchTerm = data.SearchTerm;
                        ObjectArray.ReconAccNo = data.ReconAccNo;
                        vm.ReconAccount = data.ReconAcc + ' (' + data.ReconAccNo + ')';
                        ObjectArray.Title = data.Title;
                        ObjectArray.VenName = data.VenName;
                        ObjectArray.BankRecVenName = data.BankRecVenName;
                        ObjectArray.VenSchema = data.VenSchema;
                        ObjectArray.ProposedNature = data.ProposedNature;
                        vm.checkedSubCategory = data.SubCategory.split(',');
                        ObjectArray.ReasonForNewVen = data.ReasonForNewVen;
                        ObjectArray.ExistingVenName = data.ExistingVenName;
                        ObjectArray.CompCIN = data.CompCIN;
                        ObjectArray.DirectorName = data.DirectorName;
                        ObjectArray.Minority = data.Minority;
                        ObjectArray.MinorityNo = data.MinorityNo;
                        ObjectArray.GstClassification = data.GstClassification;
                        ObjectArray.GstNo = data.GstNo;
                        ObjectArray.AddressLine1 = data.AddressLine1;
                        ObjectArray.AddressLine2 = data.AddressLine2;
                        ObjectArray.AddressLine3 = data.AddressLine3;
                        ObjectArray.AddressLine4 = data.AddressLine4;
                        ObjectArray.Country = data.Country;
                        ObjectArray.State = data.State;
                        ObjectArray.City = data.City;
                        ObjectArray.PinCode = data.PinCode;
                        ObjectArray.TelNo = data.TelNo;
                        ObjectArray.MobNo = data.MobNo;
                        ObjectArray.FaxNo = data.FaxNo;
                        ObjectArray.Email = data.Email;
                        ObjectArray.LocalRepresentative = data.LocalRepresentative;
                        ObjectArray.ManLocAddress = data.ManLocAddress;
                        ObjectArray.SuzlonEmail = data.SuzlonEmail;
                        ObjectArray.PayeeAccNo = data.PayeeAccNo;
                        ObjectArray.PayeeAccType = data.PayeeAccType;
                        ObjectArray.PayeeNameBankRec = data.PayeeNameBankRec;
                        ObjectArray.PayeeAddress = data.PayeeAddress;
                        ObjectArray.PaymentTerm = data.PaymentTerm;
                        ObjectArray.BankName = data.BankName;
                        ObjectArray.BankAddress = data.BankAddress;
                        ObjectArray.SwiftCode = data.SwiftCode;
                        ObjectArray.VendorBank = data.BankName + ' (' + data.BankKey + ')';
                        ObjectArray.Comments = "";
                        ObjectArray.VerPurAppr = "";
                        ObjectArray.QualityApprName = "";
                        ObjectArray.MEApprName = "";
                        ObjectArray.FinanceApprName = "";
                        ObjectArray.CentralPurApprName = "";
                        ObjectArray.FandASSCDT = "";
                        ObjectArray.FandASSC_CandB = "";
                        ObjectArray.FandASSC_CandB_3 = "";
                        ObjectArray.ActionBy = $window.sessionStorage.getItem("DomainId").toLowerCase();
                        ObjectArray.CurrentUser = $window.sessionStorage.getItem("UserName");
                        ObjectArray.CurrentUserEmail = $window.sessionStorage.getItem("Email");
                        ObjectArray.StatusId = data.StatusId;
                        ObjectArray.ITRStatus = data.ITRStatus;
                        ObjectArray.requestorEmailId = data.requestorEmailId;
                        ObjectArray.VerticalName = data.VerticalName;
                        ObjectArray.IsIRNApplicable = data.IsIRNApplicable;
                        ObjectArray.IndustryType = data.IndustryType;
                        ObjectArray.IsFAndADTTeam = data.IsFAndADTTeam;
                        ObjectArray.VerifiedPanName = data.VerifiedPanName;
                        ObjectArray.TDSComplience = data.TDSComplience;
                        ObjectArray.NameAtBank = data.NameAtBank;
                        ObjectArray.GstTradeName = data.GstTradeName;
                        ObjectArray.EInvoiceStatus = data.EInvoiceStatus;
                        ObjectArray.EFillingStatus = data.EFillingStatus;
                        ObjectArray.DateOfLastAgm = data.DateOfLastAgm;
                        ObjectArray.DateOfBalancesheet = data.DateOfBalancesheet;
                        ObjectArray.NameOfTheCompany = data.NameOfTheCompany;                     
                        ObjectArray.IntPanVal = data.IntPanVal;  
                        ObjectArray.IntIndTypeVal = data.IntIndTypeVal;  
                        ObjectArray.IntCINVal = data.IntCINVal;  
                        ObjectArray.IntGstVal = data.IntGstVal;  
                        ObjectArray.IntIRNVal = data.IntIRNVal;  
                        ObjectArray.IntAccVal = data.IntAccVal;  

                        $scope.sDataObject = ObjectArray;
                        //Added By Prashant on 15/11/2022
                        //Start
                        if (ObjectArray.GstClassification == 'Registered') {
                            $('.mandatory_asterisk').removeClass('d-none');
                        }
                        else {
                            $('.mandatory_asterisk').addClass('d-none');
                        }
                        //End
                        if (ObjectArray.VerifiedPanName) {
                            $("#vpanno").addClass('verified');
                        }                      

                        if (ObjectArray.NameOfTheCompany) {
                            $("#vcinno").addClass('verified');
                        }
                       
                        if (ObjectArray.GstTradeName) {
                            $("#vgstinno").addClass('verified');
                        }
                       
                        if (ObjectArray.NameAtBank) {
                            $("#vbankaccno").addClass('verified');
                        }                        

                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
            }

            vm.openforEdit = function () {
                $(".vertical").addClass("panel-readonly");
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

            vm.loadDependency = function () {
                console.log($scope.sDataObject);
                console.log($scope.sDataObject.RequesterId);
                if ($scope.sDataObject.RequesterId == $scope.sDataObject.ActionBy && $scope.sDataObject.StatusId==3) {
                    $scope.NeedAmendment = true;
                    vm.openforEdit();
                } else {
                    $(".approval").addClass("panel-readonly");
                    $(".btn-calendar").addClass("panel-readonly");
                }

                api_service.getVendorAccountGroup($scope.grpSearch).success(function (res) {
                    vm.vendorAccGroup = res[0].GroupName + ' (' + res[0].GroupCode + ')';
                });
                api_service.getComapnies($scope.CompSearch).success(function (res) {
                    vm.VendorCompany = res[0].CompName + '(' + res[0].CompCode + ')';
                });
                
                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        vm.WorkFlowHistory = reshistry;
                    }
                });
                api_service.GetAttachmentDocs($scope.RequestId).success(function (resAttch) {
                    if (resAttch.length > 0) {
                        console.log(resAttch);
                        vm.AttachedDocs = resAttch;
                    }
                });

                vm.GetPurchaseOrganisation($scope.CompSearch);
                vm.GetPlants($scope.CompSearch);
                vm.OnChangePurchseOrg($scope.sDataObject.PurchaseOrg);
                //vm.onChangeVertical($scope.sDataObject.VerticalId);
                vm.GetState($scope.sDataObject.Country, $scope.sDataObject.State);

                //api_service.GetBankKeys($scope.sDataObject.BankKey).success(function (res) {
                //    $scope.sDataObject.VendorBank = res[0].BankName + '(' + res[0].BankKey + ')';
                //    $scope.sDataObject.BankKey = res[0].BankKey;
                //    $scope.sDataObject.BankName = res[0].BankName;
                //    $scope.sDataObject.BankAddress = res[0].LocalAddress;
                //    $scope.sDataObject.SwiftCode = res[0].SwiftCode;
                //});

                console.log("IsFAndADTTeam:- ", $scope.sDataObject.IsFAndADTTeam);
                if ($scope.sDataObject && $scope.sDataObject.IsFAndADTTeam && $scope.sDataObject.IsFAndADTTeam == "YES") {
                    $('.ClsIndustryType').css('pointer-events', 'auto');
                    //$('.ClsIndustryType').css('background', '#2A3F54');
                }
            }

            $scope.FileFilter = function (type) {
                return function (item) {
                    return item.AttchDocName.includes(type);
                }
            };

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

            vm.onChangeVertical = function (VerticalId) {
                $scope.sDataObject.VerPurAppr = "Not Applicable";
                $scope.sDataObject.QualityApprName = "Not Applicable";
                $scope.sDataObject.MEApprName = "Not Applicable";
                $scope.sDataObject.FinanceApprName = "Not Applicable";
                $scope.sDataObject.CentralPurApprName = "Not Applicable";
                api_service.GetVerticalApprovals(VerticalId).success(function (appres) {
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
                debugger;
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

            vm.GetState = function (countrycode, statecode) {
                if (!(countrycode == null || countrycode == undefined)) {
                    console.log(countrycode);
                    console.log(statecode);
                    $scope.StateType = null;
                    vm.inputState = {
                        CountryCode: countrycode,
                        StateCode: statecode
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
                temcode = "";
                api_service.getPaymentTerms(temcode).success(function (res) {
                    if (res.length > 0) {
                        vm.PaymentTermType = res;
                    }
                    else {
                        toastr.warning('Payment term list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.isModelValid = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;
                if (res.ActionBy == undefined || res.ActionBy == null || res.ActionBy == "") {
                    vm.validMessage = "Domain Id is required";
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

            vm.UpdateVender = function () {
                check = confirm("Are you sure to Approve this Request?")
                if (check) {
                    if (vm.isModelValid()) {
                        console.log($scope.sDataObject);
                        api_service.UpdateVender($scope.sDataObject).success(function (res) {
                            console.log("res", res);
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                var fd = new FormData();
                                if (res.RequestId > 0) {
                                    var fd = new FormData();
                                    fd.append("RequestId", res.RequestId);
                                    fd.append("DomainId", $scope.sDataObject.ActionBy);
                                    angular.forEach($scope.VmFiles, function (item) {
                                        angular.forEach(item, function (x, y) {
                                            fd.append(y, x);
                                        });
                                    });
                                    api_service.UploadDocuments(fd).success(function (data) {
                                        if (data != null && data != undefined && data.IsSuccess == "success") {
                                            console.log(data.sMessage);
                                        }
                                    });
                                }

                                vm.redirectToTask();

                                if (res.Is_DMS == true) {
                                    toastr.success(res.sMessage, 'Employee Self Services');
                                }
                                else {
                                    toastr.success('vendor master creation has been updated successfully.', 'Employee Self Services');
                                }
                            }
                            else {

                                if (res != null && res != undefined &&
                                    (res.IsSuccess == "fail" || res.IsSuccess == "error") &&
                                    res.sMessage != null && res.sMessage != undefined) {
                                    toastr.error('vendor master creation has been failed. ' + res.sMessage, 'Employee Self Services');
                                }
                                else {
                                    toastr.error('vendor master creation has been failed !', 'Employee Self Services');
                                }
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }

            vm.RejectVender = function () {
                check = confirm("Are you sure to Reject this Request?")
                if (check) {
                    if (vm.isModelValid()) {
                        console.log($scope.sDataObject);
                        api_service.RejectVender($scope.sDataObject).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                vm.redirectToTask();
                                toastr.success('vendor master creation request has been rejected.', 'Employee Self Services');
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }

            vm.SentBack = function () {
                check = confirm("Are you sure to Sent Back this Request to Initiator?")
                if (check) {
                    if (vm.isModelValid()) {
                        console.log($scope.sDataObject);
                        api_service.SentBack($scope.sDataObject).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                vm.redirectToTask();
                                toastr.success('vendor master creation request has been sended back to initiator.', 'Employee Self Services');
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }

            vm.redirectToTask = function () {
                $state.go('Task/index');
            }

            vm.closeCurrentTab = function () {
                check = confirm("Are you sure to Cancel this Request?")
                if (check) {
                    $window.close();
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
                                var addApprObj = {};
                                addApprObj.ApprDesiganation = "DeviationApproval";
                                addApprObj.ApproverId = 'SSCAssurance';
                                addApprObj.ApproverName = null;
                                addApprObj.ApproverEmail = null;
                                vm.DeviationApprover.push(addApprObj);
                                toastr.info('This PAN number already exist in the records. you can use the same number. please specify the reason.', 'Employee Self Services');
                            } else {
                                vm.duplicatePAN = false;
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
                //var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; 
                var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                if (gstNo.length == 15) {
                    if (gstNo.match(regExp)) {
                        api_service.validateGst(gstNo).success(function (res) {
                            if (res.IsSuccess == "success") {
                                vm.duplicateGst = true;
                                $scope.sDataObject.duplicategstUsers = res.sMessage;
                                toastr.info('This GST number already exist in the records. you can not use the same number.', 'Employee Self Services');
                            } else {
                                vm.duplicateGst = false;

                            }
                        });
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
                $("#SearchBankKeyModal").modal('hide');
            }

            vm.isFullModelValid = function () {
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
                    //if (res.CompanyLetterHead == undefined || res.CompanyLetterHead == null || res.CompanyLetterHead == "") {
                    //    vm.validMessage = "file is required for attach bank account details on company letter head.";
                    //    return false;
                    //}
                    if (!(res.SuzlonEmail == undefined || res.SuzlonEmail == null || res.SuzlonEmail == "")) {
                        if (res.SuzlonEmail.length > 0) {
                            var regex = /^[_a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
                            if (!regex.test(res.SuzlonEmail)) {
                                vm.validMessage = "Suzlon contact Email Id is invalid";
                                return false;
                            }
                        }
                    }
                } else {
                    if (res.BankReason == undefined || res.BankReason == null || res.BankReason == "") {
                        vm.validMessage = "Reason For No Bank Key Selection is required.";
                        return false;
                    }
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
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "comment is required";
                    return false;
                }

                //Added By Prashant on 14/11/2022
                //Start
                if (res.GstClassification == "Registered") {

                    var GstN = res.GstNo;
                    var PN = res.PanNo;

                    if (!(GstN == null || GstN == undefined || GstN == '')) {

                        var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                        if (GstN.length == 15) {
                            if (GstN.match(regExp)) {

                                var PC = GstN.slice(2, -3);
                                if (!(PC == PN)) {
                                    vm.validMessage = "Kindly check correctness of GST and PAN Number";
                                    return false;
                                }
                                else {
                                    toastr.success('GST and PAN Number is Verified', 'Employee Self Services');
                                }
                            }
                            else {
                                vm.validMessage = "Please insert valid Gst Number.";
                                return false;
                            }
                        }
                    }
                    else {
                        vm.validMessage = "GSTIN Number is required for Registered Vendor";
                        return false;
                    }                  
                }
                //End 

                if (vm.validMessage == '') {
                    return true;
                }
            }
            //Added By Prashant for Gst Validation when Registered Vendor
            //Start
            vm.HideShowGstRequired = function (GstClassification) {
                var classificationType = $scope.sDataObject.GstClassification;
                if (classificationType == 'Registered') {
                    $('.mandatory_asterisk').removeClass('d-none');
                }
                else {
                    $('.mandatory_asterisk').addClass('d-none');
                }
            }
            vm.Cre = function () {
                api_service.UpdateAmendmentRequest($scope.sDataObject).success(function (res) {
                    if (!(res == null || res == undefined)) {
                        console.log(res);
                        if (res.IsSuccess == "success") {
                            var fd = new FormData();
                            fd.append("RequestId", $scope.RequestId);
                            fd.append("DomainId", $scope.sDataObject.ActionBy);
                            angular.forEach($scope.VmFiles, function (item) {
                                angular.forEach(item, function (x, y) {
                                    fd.append(y, x);
                                });
                            });
                            api_service.UploadDocuments(fd).success(function (data) {
                                console.log(data);
                                if (data.IsSuccess == "success") {
                                    vm.redirectToTask();
                                    toastr.success('vendor master resubmition has been done successfully.', 'Employee Self Services');
                                } else {
                                    toastr.error('Error occuured during file uploading.', 'Employee Self Services');
                                }
                            });
                        } else {
                            toastr.error('Error during cration of request', 'Employee Self Services');
                        }
                    }
                    //if (res != null && res != undefined && res.IsSuccess == "success") {
                    //    var fd = new FormData();
                    //    if (res.RequestId > 0) {
                    //        var fd = new FormData();
                    //        fd.append("RequestId", res.RequestId);
                    //        fd.append("DomainId", $scope.sDataObject.ActionBy);
                    //        angular.forEach($scope.VmFiles, function (item) {
                    //            angular.forEach(item, function (x, y) {
                    //                fd.append(y, x);
                    //            });
                    //        });
                    //        api_service.UploadDocuments(fd).success(function (data) {
                    //            if (data != null && data != undefined && data.IsSuccess == "success") {
                    //                console.log(data.sMessage);
                    //            }
                    //        });
                    //    }
                    //    vm.redirectToTask();
                    //    toastr.success('vendor master request reinitiated successfully.', 'Employee Self Services');
                    //}
                    else {
                        toastr.warning(res.sMessage, "Employee Self Services")
                    }
                });
            }
            //End
            vm.UpdateAmendmentRequest = function () {
                check = confirm("Are you sure to Resubmit this Request?")
                if (check) {
                    if (vm.isFullModelValid()) {

                        if ($scope.sDataObject.GstClassification == "Registered") {
                            api_service.validateGst($scope.sDataObject.GstNo).success(function (res) {
                                if (res.IsSuccess == "success") {
                                    $scope.sDataObject.duplicategstUsers = res.sMessage;
                                    toastr.info('This GST number already exist in the records. you can not use the same number.', 'Employee Self Services');
                                    return false;
                                } else {
                                    vm.Cre();
                                }
                            });
                        }
                        else {
                            $scope.sDataObject.duplicategstUsers = "";
                            vm.Cre();
                        }

                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }
            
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

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetVerticals();                   
                    vm.getAllCurrencies();
                    vm.GetAllCounties();
                    vm.GetPaymentTerms();
                    vm.GetRequestInfo();
                    vm.ITRFillingStaus();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
            // end line
        }
    ]);
})();