(function () {

    angular.module('app').controller('BankKeyApprovalCtrl', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'BankKeyService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;
            $scope.RequestId = $stateParams.portfolioId;
            vm.WorkFlowHistory = [];
            vm.AttachedDocs = [];
            $scope.getBankKeyApprovalDetails = function () {
                console.log($scope.RequestId);
                api_service.getBankDetails($scope.RequestId).success(function (data) {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        var ObjectArray = {};
                        ObjectArray.BankKeyId = data.BankKeyId;
                        ObjectArray.BankKey = data.BankKey;
                        ObjectArray.Country = data.Country;
                        ObjectArray.BankName = data.BankName;
                        ObjectArray.Branch = data.Branch;
                        ObjectArray.LocalAddress = data.LocalAddress;
                        ObjectArray.City = data.City;
                        ObjectArray.State = data.State;
                        ObjectArray.PostalCode = data.PostalCode;
                        ObjectArray.SwiftCode = data.SwiftCode;
                        ObjectArray.Comments = "";
                        api_service.getCountriesList(data.Country).success(function (response) {
                            if (response.length > 0) {
                                ObjectArray.CountryName = response[0].CountryName + '(' + data.Country + ')';
                            }
                        })
                        vm.inputState = {
                            CountryCode: data.Country,
                            StateCode: data.State
                        }
                        api_service.getAllStates(vm.inputState).success(function (sres) {
                            if (sres.length > 0) {
                                ObjectArray.StateName = sres[0].StateName + '(' + data.State + ')';
                            }
                        })

                        $scope.sDataObject = ObjectArray;
                    }
                    else {
                        toastr.warning('Bank key details not found.', 'Employee Self Services');
                    }
                })

                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        console.log(reshistry);
                        vm.WorkFlowHistory = reshistry;
                    }
                });

                api_service.GetAttachmentDocs($scope.RequestId).success(function (resAttch) {
                    if (resAttch.length > 0) {
                        vm.AttachedDocs = resAttch;
                    }
                })
            };

            vm.ApproveBankKey = function () {
                var _BankKeyModel = $scope.sDataObject;
                _BankKeyModel.RequestId = $scope.RequestId;
                _BankKeyModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                _BankKeyModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                _BankKeyModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _BankKeyModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                console.log(_BankKeyModel);
                if (vm.ValidateMe(_BankKeyModel)) {
                    api_service.ApprovedBankKey(_BankKeyModel).success(function (response) {
                        if (response != null && response != undefined && response.IsSuccess == "success") {
                            toastr.success('Bank key generate successfully for Request Id ' + response.RequestId, 'Employee Self Services');
                            $state.go('Task/index');
                            //vm.closeCurrentTab();
                        }
                    })
                }
            }

            vm.RejectBankKey = function () {
                var _BankKeyModel = $scope.sDataObject;
                _BankKeyModel.RequestId = $scope.RequestId;
                _BankKeyModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                _BankKeyModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
                _BankKeyModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _BankKeyModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                console.log(_BankKeyModel);

                if (vm.ValidateMe(_BankKeyModel)) {
                    console.log("reject");
                    api_service.RejectBankKey(_BankKeyModel).success(function (res) {
                        if (res != null && res != undefined && res.IsSuccess == "success") {
                            toastr.warning('Bank key rejected for Request Id' + res.RequestId, 'Employee Self Services');
                            vm.closeCurrentTab();
                        }
                    });
                }
            }

            vm.DownloadAttach = function (attachId) {
                api_service.DownloadAttach(attachId);
            }

            vm.ValidateMe = function (sModel) {

                var isValidate = true;

                if (sModel.Comments == null || sModel.Comments == undefined || sModel.Comments == "") {
                    toastr.warning('Please input Remarks!', 'Employee Self Services');
                    return isValidate = false;
                }
                return isValidate;
            }

            vm.closeCurrentTab = function () {
                $window.close();
            }
        }
    ]);
})();