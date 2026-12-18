(function () {
    angular.module('app').controller('FacilityIndentReportCtrl', [
        '$scope', '$uibModal', '$filter', '$state', 'FacilityIndentService', '$window', '$stateParams', '$timeout',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $stateParams, $timeout) {
            var vm = this;
            var myDate = new Date();
            var OneYearBefore = new Date(myDate.getTime() - (365 * 24 * 60 * 60 * 1000));

            vm.IsData = false;
            var ObjectArray = {};
            ObjectArray.appliedFrom = "";
            ObjectArray.appliedTill = "";
            $scope.sDataObject = ObjectArray;

            $scope.postDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date()}
            }

            $scope.AppliedToDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date() }
            }

            vm.toDateChange = function (obj) {
                if (obj.appliedFrom != undefined && obj.appliedFrom != null && obj.appliedFrom != '') {
                    $scope.AppliedToDatePickerData.minDate.minDate = new Date(obj.appliedFrom);
                    if (obj.appliedTill < obj.appliedFrom) {
                        toastr.warning('Applied till Date should not be less than applied From Date.', 'Employee Self Services');
                        obj.appliedTill = "";
                    }
                }
            }

            vm.resetReport = function () {
                var ObjectArray = {};
                ObjectArray.appliedFrom = "";
                ObjectArray.appliedTill = "";
                $scope.sDataObject = ObjectArray;
            }

            vm.submitReport = function () {
                var ObjInput = $scope.sDataObject;
                if (!(ObjInput.appliedFrom == "" && ObjInput.appliedTill == "")) {
                    console.log(ObjInput);
                    var ObjInput = $scope.sDataObject;
                    ObjInput.AppliedFrom = vm.getDateProperFormat(ObjInput.appliedFrom);
                    ObjInput.AppliedTill = vm.getDateProperFormat(ObjInput.appliedTill);
                    var data = api_service.GetExportToExcelURL(ObjInput);
                    $timeout(function () { location.href = data; }, 100);
                } else {
                    toastr.warning("Select applied from and applied to date", "Employee Self Services");
                }
            }

            $scope.openDatePicker = function (calendarType, $event) {
                $event.preventDefault();
                $event.stopPropagation();

                vm.isAppliedFromOpen = false;
                vm.isAppliedTillOpen = false;

                if (calendarType == 'AppliedFrom') {
                    vm.isAppliedFromOpen = true;
                }
                else if (calendarType == 'AppliedTill') {
                    if ($scope.sDataObject.appliedFrom == '') {
                        toastr.warning("Select applied date first", "Employee Self Services");
                    } else {
                        vm.isAppliedTillOpen = true;
                    }
                }
            };

            vm.getDateProperFormat = function (billDate) {
                var day = "";
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                if (billDate != undefined && billDate != "") {
                    day = billDate.getDate();
                    intmonth = billDate.getMonth();
                    intmonth += 1;
                    if (intmonth < 10) {
                        month = "0" + intmonth;
                    }
                    if (day < 10) {
                        day = "0" + day;
                        month = intmonth;
                    }
                    year = billDate.getFullYear();

                    formatedDate = year + "/" + month + "/" + day;
                }
                return formatedDate;
            }
        }
    ]);
})();