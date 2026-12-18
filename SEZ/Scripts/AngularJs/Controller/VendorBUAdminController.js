(function () {
    angular.module('app').controller('VendorBUAdminController', [
        '$scope', '$uibModal', '$filter', '$state', 'VendorBUService', '$window', '$stateParams',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $stateParams) {
            var vm = this;

            var SArray = {};
            SArray.sDataRequestId = "";
            SArray.sDataTransferFrom = ""; 
            SArray.sDataTransferTo = "";       
            $scope.sDataS = SArray;
            vm.IsTransferValidate = function () {
                vm.validMessage = '';
                var res = $scope.sDataS;
                var ress = $scope.sDataObject;
                if (res.sDataRequestId == undefined || res.sDataRequestId == null || res.sDataRequestId == "") {
                    vm.validMessage = "Request Id is required";
                    return false;
                }
                if (res.sDataTransferFrom == undefined || res.sDataTransferFrom == null || res.sDataTransferFrom == "") {
                    vm.validMessage = "Transfer From is required";
                    return false;
                }
                if (res.sDataTransferTo == undefined || res.sDataTransferTo == null || res.sDataTransferTo == "") {
                    vm.validMessage = "Transfer To is required";
                    return false;
                }
                if (vm.validMessage == '') {
                    return true;
                }
            }
            vm.SubmitRequest = function () {
                if (vm.IsTransferValidate()) {             
                var _VBUModel = $scope.sDataS;
                _VBUModel.RequestId = $scope.sDataS.sDataRequestId;
                _VBUModel.TranferFrom = $scope.sDataS.sDataTransferFrom;
                _VBUModel.TranferTo = $scope.sDataS.sDataTransferTo;

                api_service.TransferVBURequest(_VBUModel).success(function (data)
                {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        $scope.sDataS.sDataRequestId = "";
                        $scope.sDataS.sDataTransferFrom = "";
                        $scope.sDataS.sDataTransferTo = "";

                        toastr.success('Request has been Transfered successfully.', 'Employee Self Services');
                    }
                    else {
                        toastr.error('Error Occure during the Request creation, Please try again.', 'Employee Self Services');
                    }
                })
                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services");
                }
            }                  
        }
    ]);
})();