(function () {
    angular.module('app').controller('BankKeyCtlr', [
        '$scope', '$uibModal', '$filter', '$state', 'BankKeyService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {

            if (!localStorage.getItem('pageLoaded')) {
                // Page hasn't been loaded, so proceed
                // Add your code here

                // Set a flag in localStorage to indicate that the page has been loaded
                localStorage.setItem('pageLoaded', 'true');
            }

            var vm = this;
            vm.disabledBankKeyVerifiedFlag = false;
            vm.disabledBankKeyFlag = false;
            vm.disabledBankNameFlag = false;
            vm.disabledBranchFlag = false;
            vm.disabledLocalAddressFlag = false;
            vm.disabledCityFlag = false;
            $scope.ContryType = null;
            $scope.StateType = null;
            var ObjectArray = {};
            ObjectArray.BankKey = "";
            ObjectArray.Country = "";
            ObjectArray.BankName = "";
            ObjectArray.Branch = "";
            ObjectArray.LocalAddress = "";
            ObjectArray.City = "";
            ObjectArray.State = "";
            ObjectArray.PostalCode = "";
            ObjectArray.SwiftCode = "";
            ObjectArray.Comments = "";
            $scope.sDataObject = ObjectArray;

            vm.StateCodeList = [
                { code: '26', name: 'ANDAMAN AND NICOBAR ISLANDS' },
                { code: '01', name: 'ANDHRA PRADESH' },
                { code: '02', name: 'ARUNACHAL PRADESH' },
                { code: '03', name: 'ASSAM' },
                { code: '04', name: 'BIHAR' },
                { code: '27', name: 'CHANDIGARH' },
                { code: '35', name: 'CHHATTISGARH' },               
                { code: '30', name: 'DELHI'},                             
                { code: '05', name: 'GOA' },
                { code: '06', name: 'GUJARAT' },                          
                { code: '07', name: 'HARYANA' },
                { code: '08', name: 'HIMACHAL PRADESH' },
                { code: '34', name: 'JHARKHAND' },
                { code: '09', name: 'JAMMU AND KASHMIR' },
                { code: '10', name: 'KARNATAKA' },                
                { code: '11', name: 'KERALA' },
                { code: '31', name: 'LAKSHADWEEP' },
                { code: '12', name: 'MADHYA PRADESH' },              
                { code: '13', name: 'MAHARASHTRA' },            
                { code: '14', name: 'MANIPUR' },         
                { code: '15', name: 'MEGHALAYA' },
                { code: '16', name: 'MIZORAM' },
                { code: '17', name: 'NAGALAND' },
                { code: '18', name: 'ODISHA' },
                { code: '32', name: 'PUDUCHERRY' },
                { code: '19', name: 'PUNJAB' },
                { code: '20', name: 'RAJASTHAN' },
                { code: '21', name: 'SIKKIM' },
                { code: '22', name: 'TAMIL NADU' },              
                { code: '36', name: 'TELANGANA' },               
                { code: '23', name: 'TRIPURA' },
                { code: '29', name: 'DADRA AND NAGAR HAVELI AND DAMAN AND DIU' },
                { code: '24', name: 'UTTAR PRADESH' },
                { code: '33', name: 'UTTARAKHAND' },
                { code: '25', name: 'WEST BENGAL' },            
            ];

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
                if ($scope.sDataObject.Country == "IN") {
                    vm.disabledBankNameFlag = true;
                    vm.disabledBranchFlag = true;
                    vm.disabledLocalAddressFlag = true;
                    vm.disabledCityFlag = true;
                }
                else {
                    vm.disabledBankNameFlag = false;
                    vm.disabledBranchFlag = false;
                    vm.disabledLocalAddressFlag = false;
                    vm.disabledCityFlag = false;
                    $scope.sDataObject.BankKey = '';
                    $scope.sDataObject.BankName = '';
                    $scope.sDataObject.Branch = '';
                    $scope.sDataObject.LocalAddress = '';
                    $scope.sDataObject.City = '';
                    $scope.sDataObject.State = '';
                    $("#vBankKey").removeClass('verified');
                    vm.disabledBankKeyFlag = false;
                    vm.disabledBankKeyVerifiedFlag = false;
                }
            }

            vm.ValidateIFSC = function (IFSCode) {
                var reg = /^[A-Za-z]{4}0[A-Z0-9]{6}$/;
                return reg.test(IFSCode);;
            }

          

            vm.CheckBankKeyAvailable = function (bankKey) {
                if ($scope.sDataObject.Country == null || $scope.sDataObject.Country == undefined || $scope.sDataObject.Country == "") {
                    $scope.sDataObject.BankKey = "";
                    toastr.warning('Please select country!', 'Employee Self Services');
                }

                if (bankKey.length > 10) {
                    if ($scope.sDataObject.Country == "IN") {
                        if (!vm.ValidateIFSC($scope.sDataObject.BankKey)) {
                            toastr.warning('Please input valid ifsc code!', 'Employee Self Services');
                            return false;
                        }
                    }
                    api_service.CheckBankKeyAvailability(bankKey).success(function (data) {
                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            $scope.sDataObject.BankKey = "";
                            toastr.error('Bank key already available.', 'Employee Self Services');
                        }
                    })
                }
            }

            vm.submitBankKeyDetails = function () {
                var _BankKeyModel = $scope.sDataObject;
                _BankKeyModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                if ($window.sessionStorage.getItem("EmpCode") != "null") {
                    _BankKeyModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                }
                _BankKeyModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _BankKeyModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                console.log(_BankKeyModel);
                
                if (vm.ValidateMe(_BankKeyModel)) {
                    if ($scope.files != undefined && $scope.files.length > 0) {
                        api_service.SubmitBankKeyDetails(_BankKeyModel).success(function (data) {
                            if (data != null && data != undefined && data.IsSuccess == "success") {
                                var fd = new FormData();
                                if (data.RequestId > 0) {
                                    fd.append("RequestId", data.RequestId);
                                    fd.append("DomainId", _BankKeyModel.CurrentUser);
                                    angular.forEach($scope.files, function (file) {
                                        fd.append('file', file);
                                    });
                                    api_service.UploadDocuments(fd).success(function (data) {
                                        if (data != null && data != undefined && data.IsSuccess == "success") {
                                            console.log(data.sMessage);
                                        }
                                    });
                                }
                                vm.redirectToInstance();
                                toastr.success('Bank key creation has been done successfully.', 'Employee Self Services');
                            }
                            else {
                                toastr.error('Error Occure during the creation bank key, Please try again.', 'Employee Self Services');
                            }
                        })
                    } else {
                        toastr.warning('Please select atleast one file for bank proof!', 'Employee Self Services');
                    }
                }
            }

            vm.ValidateMe = function(sModel) {

                var isValidate = true;

                if (sModel.BankKey == null || sModel.BankKey == undefined || sModel.BankKey == "") {
                    toastr.warning('Please input bank key!', 'Employee Self Services');
                    return isValidate = false;
                }

                if (sModel.BankName == null || sModel.BankName == undefined || sModel.BankName == "") {
                    toastr.warning('Please input bank name!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.Branch == null || sModel.Branch == undefined || sModel.Branch == "") {
                    toastr.warning('Please input branch!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.LocalAddress == null || sModel.LocalAddress == undefined || sModel.LocalAddress == "") {
                    toastr.warning('Please input address!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.City == null || sModel.City == undefined || sModel.City == "") {
                    toastr.warning('Please input city!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.State == null || sModel.State == undefined || sModel.State == "") {
                    toastr.warning('Please select State!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.PostalCode == null || sModel.PostalCode == undefined || sModel.PostalCode == "") {
                    toastr.warning('Please select Postal code!', 'Employee Self Services');
                    return isValidate = false;
                }
                if (sModel.Comments == null || sModel.Comments == undefined || sModel.Comments == "") {
                    toastr.warning('Please input comment!', 'Employee Self Services');
                    return isValidate = false;
                }
                if ($scope.sDataObject.Country == "IN") {
                    if (vm.disabledBankKeyVerifiedFlag == false) {
                        toastr.warning('Please Verify Bank Key!', 'Employee Self Services');
                        return isValidate = false;
                    }
                }
                return isValidate;
            }

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetAllCounties();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
            // end line

            vm.VerifyORValidateBankKeyAPI = function (BankKey) {
                debugger;
                if ($scope.sDataObject.Country == null || $scope.sDataObject.Country == undefined || $scope.sDataObject.Country == "") {
                    $scope.sDataObject.BankKey = "";
                    toastr.warning('Please select country!', 'Employee Self Services');
                }
                else {
                    if ($scope.sDataObject.BankKey) {
                        if ($scope.sDataObject.Country == "IN") {

                            api_service.GetBankKeyVerificationApi(BankKey).success(function (result) {                               
                                if (result.sData) {                                    
                                    if (result.sData == 'Not Found') {
                                        toastr.warning(result.sData, 'Employee Self Services');
                                        vm.disabledBankKeyFlag = false;
                                        vm.disabledBankKeyVerifiedFlag = false;
                                        $("#vBankKey").removeClass('verified');
                                    }
                                    else {

                                        if (result.sData.BANK) {
                                            $scope.sDataObject.BankName = result.sData.BANK;
                                        }
                                        if (result.sData.BRANCH) {
                                            $scope.sDataObject.Branch = result.sData.BRANCH;
                                        }
                                        if (result.sData.ADDRESS) {
                                            $scope.sDataObject.LocalAddress = result.sData.ADDRESS;
                                        }
                                        if (result.sData.CITY) {
                                            $scope.sDataObject.City = result.sData.CITY;
                                        }
                                        if (result.sData.STATE) {
                                            var selecteditem = vm.StateCodeList.find(function (item) {
                                                return item.name === result.sData.STATE;
                                            });
                                            $scope.sDataObject.State = selecteditem.code;
                                        }
                                        vm.disabledBankKeyVerifiedFlag = true;
                                        vm.disabledBankKeyFlag = true;
                                        $("#vBankKey").addClass('verified');
                                        vm.disabledBankNameFlag = true;
                                        vm.disabledBranchFlag = true;
                                        vm.disabledLocalAddressFlag = true;
                                        vm.disabledCityFlag = true;

                                    }
                                }
                                else {
                                    toastr.warning('Error in Bank Key Validation', 'Employee Self Services');
                                }
                            });
                        }
                        else {
                            vm.disabledBankNameFlag = false;
                            vm.disabledBranchFlag = false;
                            vm.disabledLocalAddressFlag = false;
                            vm.disabledCityFlag = false;                            
                        }
                    }
                    else {
                        toastr.warning('Please Enter Bank Key!', 'Employee Self Services');
                    }
                }                
            }
            vm.EnableBankKey = function () {
                $scope.sDataObject.BankKey = '';
                $scope.sDataObject.BankName = '';
                $scope.sDataObject.Branch = '';
                $scope.sDataObject.LocalAddress = '';
                $scope.sDataObject.City = '';
                $scope.sDataObject.State = '';               
                $("#vBankKey").removeClass('verified');
                vm.disabledBankKeyFlag = false;
            }           
        }
    ]);
})();