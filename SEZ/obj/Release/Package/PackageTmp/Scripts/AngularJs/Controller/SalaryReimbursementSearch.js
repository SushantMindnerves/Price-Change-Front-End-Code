(function () {
    angular.module('app').controller('SalaryReimbursementSearch', ['$scope', '$filter', 'SalaryReimbursementService', '$state', '$rootScope', '$timeout', function ($scope, $filter, SalaryReimbursementService, $state, $rootScope, $timeout) {
            var vm = this;
            vm.appliedFrom = "";
            vm.appliedTill = "";
            vm.acceptedFrom = "";
            vm.acceptedTill = "";
            vm.instanceId = "";
            vm.employeeCode = "";
            vm.companyCode = "";

            vm.fromDateMessage = "";
            vm.toDateMessage = "";

            vm.isAppliedFromOpen = false;
            vm.isAppliedTillOpen = false;
            vm.isAcceptedFromOpen = false;
            vm.isAcceptedTillOpen = false;
            vm.InstanceInfo = [];

            var myDate = new Date();

            vm.appliedFrom = new Date(myDate.getFullYear(), 3, 1);
            vm.appliedTill = new Date(myDate.getFullYear() + 1, 2, 31);

            $("#instanceId").focus();
            vm.getAppliedDate = function () {
                vm.appliedFrom = getDateProperFormat(applFromDate);
                vm.appliedTill = getDateProperFormat(applFromDate);
            }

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

            vm.resetReport = function () {
                vm.appliedFrom = new Date(myDate.getFullYear(), 3, 1);
                vm.appliedTill = new Date(myDate.getFullYear() + 1, 2, 31);
                vm.acceptedFrom = "";
                vm.acceptedTill = "";
                vm.instanceId = "";
                vm.employeeCode = "";
                vm.companyCode = "";
                vm.InstanceInfo = [];
                $("#instanceId").focus();
            }

            vm.exportToExcel = function () {
                
                var ObjInput = vm.GetInputparam();
                var data = SalaryReimbursementService.GetExportToExcelURL(ObjInput);
                $timeout(function () { location.href = data; }, 100);
            }
            
            vm.exportToPDF = function () {
                var ObjInput = vm.GetInputparam();
                var data = SalaryReimbursementService.GetExportToPDFURL(ObjInput);
                $timeout(function () { location.href = data; }, 100);
            }

            $scope.postDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false }
                //minDate: { minDate: new Date(myDate.getFullYear(), 03, 01) },
                //maxDate: { maxDate: new Date(myDate.getFullYear() + 1, 02, 31) }
            }

            $scope.openDatePicker = function (calendarType, $event) {

                $event.preventDefault();
                $event.stopPropagation();

                vm.isAppliedFromOpen = false;
                vm.isAppliedTillOpen = false;
                vm.isAcceptedFromOpen = false;
                vm.isAcceptedTillOpen = false;

                if (calendarType == 'AppliedFrom') {
                    vm.isAppliedFromOpen = true;
                }
                else if (calendarType == 'AppliedTill') {
                    vm.isAppliedTillOpen = true;
                }
                else if (calendarType == 'AcceptedFrom') {
                    vm.isAcceptedFromOpen = true;
                }
                else if (calendarType == 'AcceptedTill') {
                    vm.isAcceptedTillOpen = true;
                }
            };

            vm.GetInputparam = function () {
                var ObjInput = [];
                if (vm.instanceId == undefined || vm.instanceId == null || vm.instanceId == "")
                    ObjInput.RequestId = 0
                else
                    ObjInput.RequestId = vm.instanceId;
                ObjInput.AppliedFrom = vm.getDateProperFormat(vm.appliedFrom);
                ObjInput.AppliedTill = vm.getDateProperFormat(vm.appliedTill);
                if (vm.employeeCode == undefined || vm.employeeCode == null || vm.employeeCode == "")
                    ObjInput.Empcode = 0
                else
                    ObjInput.EmpCode = vm.employeeCode;
                ObjInput.AcceptedFrom = vm.getDateProperFormat(vm.acceptedFrom);
                ObjInput.AcceptedTill = vm.getDateProperFormat(vm.acceptedTill);
                ObjInput.CompanyCode = vm.companyCode;
                if (vm.companyCode == undefined || vm.companyCode == null || vm.companyCode == "")
                    ObjInput.CompanyCode = "";
                return ObjInput;
            }

            vm.submitReport = function () {
                $('#tableToExport').DataTable().destroy();
                vm.InstanceInfo = [];
                var ObjInput = vm.GetInputparam();
                SalaryReimbursementService.GetReimbuseReport(ObjInput).success(function (data) {
                    console.log(data);
                    angular.forEach(data, function (f) {
                        var objArray = {};
                        objArray.SrNo = f['SrNo'];
                        objArray.RequestId = f['Request Id'];
                        objArray.RequestDate = f['Request Date'];
                        objArray.AcceptedDate = f['Request Accepted Date'];
                        objArray.EmployeeCode = f['Employee Code'];
                        objArray.CompanyCode = f['Company Code'];
                        objArray.TelClaimedAmt = f['Telephone Reimbursement Claim'];
                        objArray.PostTelClaimAmt = f['80% Telephone Reimbursement Claim'];
                        objArray.FuelClaimedAmt = f['Fuel Reimbursement Claim'];
                        objArray.DriverClaimedAmt = f['Driver Reimbursement Claim'];
                        objArray.LTAClaimedAmt = f['LTA Reimbursement Claim'];
                        objArray.Status = f['Status'];
                        objArray.TotalRemClaim = f['Total Reimbursement Claim'];
                        vm.InstanceInfo.push(objArray);
                    });
                    angular.element(document).ready(function () {
                        dTable = $('#tableToExport').DataTable();
                    });
                });
            }
        }
    ]);
})();