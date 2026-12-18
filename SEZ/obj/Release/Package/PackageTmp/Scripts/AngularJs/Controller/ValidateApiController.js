(function () {
    angular.module('app').controller('ValidateApiController', [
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
            ObjectArray.TDSComplience = "";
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
            ObjectArray.AdharSeedingStatus = "";             
            $scope.sDataObject = ObjectArray;                                            
         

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

            vm.toggleCheck = function (cat) {
                if (vm.checkedSubCategory.indexOf(cat) === -1) {
                    vm.checkedSubCategory.push(cat);
                } else {
                    vm.checkedSubCategory.splice(vm.checkedSubCategory.indexOf(cat), 1);
                }
                $scope.sDataObject.SubCategory = vm.checkedSubCategory.toString();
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
                                $("#vbankkeyno").addClass('verified');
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
                        else {
                            toastr.warning(result.sData.message, 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.warning('Error in TDS COMPLIANCE API', 'Employee Self Services');
                    }
                });
            }
            vm.GetPanVerificationAdvanceApi = function (panNo) {
                api_service.GetPanVerificationAdvanceApi(panNo).success(function (result) {               
                    if (result.sData) {                  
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
                                $scope.sDataObject.AdharSeedingStatus = result.sData.data.aadhaar_seeding_status;
                                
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
                    if (PayeeAccNo) {                        
                            if (BankKey) {
                                vm.GetBankVerificationApi(PayeeAccNo, BankKey);                               
                            }
                            else {
                                toastr.warning('Payee Bank Key Required', 'Employee Self Services');
                            }                       
                    }
                    else {
                        toastr.warning('Payee Bank Account No Required', 'Employee Self Services');
                    }                                
            }
            vm.VerifyORValidateCINNo = function (CompCIN) {               
                if (CompCIN){
                    if (CompCIN.length == 21) {
                        vm.GetCompanyMasterDataApi(CompCIN);                                                                       
                    }
                    else {
                        toastr.warning('Enter valid CIN No', 'Employee Self Services');
                    }
                }
                else {
                    toastr.warning('CIN No Required', 'Employee Self Services');
                }               
            }
            vm.VerifyORValidatePanAPI = function (panNo) {                
                var regExp = /[a-zA-z]{5}\d{4}[a-zA-Z]{1}/;
                if (panNo.length == 10) {
                    if (panNo.match(regExp)) {
                        vm.GetPanVerificationAdvanceApi(panNo);
                        vm.GetTdsComplianceApi(panNo);
                        
                    }
                    else {
                        toastr.warning('Please insert valid PAN Number.', 'Employee Self Services');
                        event.preventDefault();
                    }
                }               
            }
            vm.VerifyORValidateGstinAPI = function (gstNo) {               

                    var regExp = /\d{2}[a-zA-z]{5}\d{4}[a-zA-Z]{1}\d{1}[a-zA-Z]{1}[a-zA-Z0-9]{1}/; //kiran's machine
                    if (gstNo.length == 15) {
                        if (gstNo.match(regExp)) {
                            vm.GetGSTINVerificationApi(gstNo);                                                  
                        }
                        else {
                            toastr.warning('Please insert valid Gst Number.', 'Employee Self Services');
                            event.preventDefault();
                        }
                    }
                
            }
            vm.EnablePan = function () {                                          
                $scope.sDataObject.PanNo = ""; 
                $scope.sDataObject.VerifiedPanName = ""; 
                $scope.sDataObject.TDSComplience = ""; 
                $scope.sDataObject.AdharSeedingStatus = "";
                $("#vpanno").removeClass('verified');
            }
            vm.EnableCIN = function () {                
                $scope.sDataObject.VenName = "";
                $scope.sDataObject.CompCIN = "";
                $scope.sDataObject.EFillingStatus = "";
                $scope.sDataObject.DateOfLastAgm = "";
                $scope.sDataObject.DateOfBalancesheet = "";
                $scope.sDataObject.NameOfTheCompany = "";             
                $("#vcinno").removeClass('verified');
            }
            vm.EnableGSTINNO = function () {                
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
                $("#vbankkeyno").addClass('verified');
            }     

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {                    
                    vm.ITRFillingStaus();                                      
                }
                else {                   
                    console.log("Invalid User Id..!");
                }
            }
            // end line
        }
    ]);
})();