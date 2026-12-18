(function () {

    angular.module('app').controller('BankKeyInitiatorCtrl', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'BankKeyService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;
            $scope.RequestId = $stateParams.InstaceId;
            vm.WorkFlowHistory = [];
            vm.AttachedDocs = [];
            vm.GetBankKeyInformation = function () {
                console.log($scope.RequestId);
                api_service.getBankDetails($scope.RequestId).success(function (data) {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        var ObjectArray = {};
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
                })

                api_service.GetAttachmentDocs($scope.RequestId).success(function (resAttch) {
                    if (resAttch.length > 0) {
                        vm.AttachedDocs = resAttch;
                    }
                })
            };

            vm.DownloadAttach = function (attachId) {
                api_service.DownloadAttach(attachId);
            }

            vm.closeCurrentTab = function () {
                $window.close();
            }
        }
    ]);
})();