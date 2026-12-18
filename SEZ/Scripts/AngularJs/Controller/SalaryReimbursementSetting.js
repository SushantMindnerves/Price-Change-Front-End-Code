(function () {
    angular.module('app').controller('SalaryReimbursementSetting', ['$scope', '$filter', 'SalaryReimbursementService', '$state', '$rootScope', '$timeout', function ($scope, $filter, SalaryReimbursementService, $state, $rootScope, $timeout) {
        console.log("Setting");
        var vm = this;

        vm.getIsPortelAccess = function () {
            SalaryReimbursementService.GetReimbuseStatus().success(function (data) {
                vm.IsPortalAccess = data;
            });
        }

        vm.changePortalStatus = function () {
            SalaryReimbursementService.ChangeReimburseStatus(vm.IsPortalAccess).success(function (data) {
                vm.IsPortalAccess = data;
                if (data)
                    toastr.success("Portal is accessible for all users.", "Success - SEZ");
                else
                    toastr.success("Portal has been restricted for all users.", "Success - SEZ");
            });
        }
    }
    ]);
})();