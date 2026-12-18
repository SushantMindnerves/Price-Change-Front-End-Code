(function () {
    angular.module('app').controller('ManageStagingCtrl', [
        '$scope', '$uibModal', '$filter', '$state', 'AdministratorService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var vm = this;

            vm.ReloadContries = function () {
                api_service.ReloadContries().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadState = function () {
                api_service.ReloadStates().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadCompanies = function () {
                api_service.ReloadCompanies().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadVendorAccGrp = function () {
                api_service.ReloadAccountGroups().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadPurchaseOrg = function () {
                api_service.ReloadPurchaseOrg().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadPlants = function () {
                api_service.ReloadPlants().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadVendorSchema = function () {
                api_service.ReloadVendorSchema().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadPaymentTerms = function () {
                api_service.ReloadPaymentTerm().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            vm.ReloadCurrency = function () {
                api_service.ReloadCurrency().success(function (res) {
                    if (res.IsSuccess == "success") {
                        toastr.success(res.sMessage, "Employee Self Services")
                    } else {
                        toastr.error(res.sMessage, "Employee Self Services");
                    }
                });
            }

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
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