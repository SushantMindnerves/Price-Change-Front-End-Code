(function () {
    angular.module('app').controller('ExpRemSearchCtlr', ['$scope', '$filter', 'ExpenseReimbursementService', '$state', '$rootScope', '$timeout', function ($scope, $filter, api_service, $state, $rootScope, $timeout) {
        var vm = this;
        vm.PendingWith = "";
        vm.InitiateFromDate = "";
        vm.InitiateToDate = "";
        vm.instanceId = "";
        vm.employeeCode = "";
        vm.StatusId = "";
        vm.StatusTypes = [
            { id: '0', name: 'All' },
            { id: '2', name: 'Pending' },
            { id: '5', name: 'Completed' },
            { id: '3', name: 'Send Back' },
            { id: '4', name: 'Rejected' }
        ];
        
        vm.fromDateMessage = "";
        vm.toDateMessage = "";
        console.log("$scope.StatusTypes", $scope.StatusTypes);
        //vm.isAppliedFromOpen = false;
        //vm.isAppliedTillOpen = false;
        //vm.isAcceptedFromOpen = false;
        //vm.isAcceptedTillOpen = false;
        vm.InstanceInfo = [];

        var myDate = new Date();

        //vm.InitiateFromDate = new Date(myDate.getFullYear(), 3, 1);
        //vm.InitiateToDate = new Date(myDate.getFullYear() + 1, 2, 31);

        $("#instanceId").focus();
        vm.getAppliedDate = function () {
            vm.InitiateFromDate = getDateProperFormat(applFromDate);
            vm.InitiateToDate = getDateProperFormat(applFromDate);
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
                }
                if (intmonth >= 10) {
                    month = intmonth;
                }
                year = billDate.getFullYear();
                formatedDate = year + "/" + month + "/" + day;
            }
            return formatedDate;
        }

        vm.resetReport = function () {
            //vm.appliedFrom = new Date(myDate.getFullYear(), 3, 1);
            //vm.appliedTill = new Date(myDate.getFullYear() + 1, 2, 31);
            vm.InitiateFromDate = "";
            vm.InitiateToDate = "";
            vm.instanceId = "";
            vm.employeeCode = "";
            vm.InstanceInfo = [];
            vm.PendingWith = "";
            $("#instanceId").focus();
        }

        vm.exportToExcel = function () {
           
            var PendingWith = "";
            var RequestId = "";
            var StatusId = vm.StatusId;
            var EmpCode = "";
            var InitiateFromDate = "";
            var InitiateToDate = "";
           
            //new start
            if (vm.InitiateFromDate != null && vm.InitiateFromDate != "" && vm.InitiateToDate != null && vm.InitiateToDate != "") {

            }
            else if (vm.InitiateFromDate != null && vm.InitiateFromDate != "" && (vm.InitiateToDate == null || vm.InitiateToDate == "")) {
                toastr.warning("Select applied to date", "Employee Self Services");
                return false;
            }
            else if ((vm.InitiateFromDate == null || vm.InitiateFromDate == "") && vm.InitiateToDate != null && vm.InitiateToDate != "") {
                toastr.warning("Select applied from date", "Employee Self Services");
                return false;
            }
            else {

                var _reqid = (vm.instanceId == null || vm.instanceId == '') ? false : true;
                var _init = (vm.employeeCode == null || vm.employeeCode == '') ? false : true;
                var _pendw = (vm.PendingWith == null || vm.PendingWith == '') ? false : true;
                if (_reqid == false && _init == false && _pendw == false) {
                    toastr.warning("Please input the Request Id or Instance Id or Employee Code if you are not selecting applied date", "Employee Self Services");
                    return false;
                }
            }
            //new end
            
            if (vm.instanceId == null || vm.instanceId == undefined || vm.instanceId == 0 || vm.instanceId == "") {
                RequestId = "";
            }
            else {
                RequestId = vm.instanceId
            }
          
            if (vm.employeeCode == null || vm.employeeCode == undefined || vm.employeeCode == 0 || vm.employeeCode == "") {
                EmpCode = "";
            }
            else {
                EmpCode = vm.employeeCode
            }

           
            if (vm.InitiateFromDate == null || vm.InitiateFromDate == undefined || vm.InitiateFromDate == 0 || vm.InitiateFromDate == "") {
                InitiateFromDate = "";
               // toastr.error("Please select From Date", 'SEZ');
               // return;
            }
            else {
                InitiateFromDate = vm.getDateProperFormat(vm.InitiateFromDate);
            }

            
            if (vm.InitiateToDate == null || vm.InitiateToDate == undefined || vm.InitiateToDate == 0 || vm.InitiateToDate == "") {
                InitiateToDate = "";
                //toastr.error("Please select To Date", 'SEZ');
                //return;
            }
            else {
                InitiateToDate = vm.getDateProperFormat(vm.InitiateToDate);
            }

            if (vm.PendingWith == null || vm.PendingWith == undefined || vm.PendingWith == 0 || vm.PendingWith == "") {
                PendingWith = "";
            }
            else {
                PendingWith = vm.PendingWith
            }

            var data = api_service.getExportToExcelURL(RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith);
            $timeout(function () { location.href = data; }, 100);
        }

        vm.exportToPDF = function () {
            var PendingWith = "";
            var EmpCode = "";
            var RequestId = "";
            var StatusId = vm.StatusId;
            var InitiateFromDate = "";
            var InitiateToDate = "";

            //new start
            if (vm.InitiateFromDate != null && vm.InitiateFromDate != "" && ObjInput.InitiateToDate != null && ObjInput.InitiateToDate != "") {

            }
            else if (vm.InitiateFromDate != null && vm.InitiateFromDate != "" && (vm.InitiateToDate == null || vm.InitiateToDate == "")) {
                toastr.warning("Select applied to date", "Employee Self Services");
                return false;
            }
            else if ((vm.InitiateFromDate == null || vm.InitiateFromDate == "") && vm.InitiateToDate != null && vm.InitiateToDate != "") {
                toastr.warning("Select applied from date", "Employee Self Services");
                return false;
            }
            else {

                var _reqid = (vm.instanceId == null || vm.instanceId == '') ? false : true;
                var _init = (vm.employeeCode == null || vm.employeeCode == '') ? false : true;
                var _pendw = (vm.PendingWith == null || vm.PendingWith == '') ? false : true;
                if (_reqid == false && _init == false && _pendw == false) {
                    toastr.warning("Please input the Request Id or Instance Id or Employee Code if you are not selecting applied date", "Employee Self Services");
                    return false;
                }

            }
            //new end

            if (vm.instanceId == null || vm.instanceId == undefined || vm.instanceId == 0 || vm.instanceId == "") {
                RequestId = "";
            }
            else {
                RequestId = vm.instanceId
            }
                      
            if (vm.employeeCode == null || vm.employeeCode == undefined || vm.employeeCode == 0 || vm.employeeCode == "") {
                EmpCode = "";
            }
            else {
                EmpCode = vm.employeeCode
            }
                      
            if (vm.InitiateFromDate == null || vm.InitiateFromDate == undefined || vm.InitiateFromDate == 0 || vm.InitiateFromDate == "") {
                InitiateFromDate = "";
                //toastr.error("Please select From Date", 'SEZ');
                //return;
            }
            else {
                InitiateFromDate = vm.getDateProperFormat(vm.InitiateFromDate);
            }

                      
            if (vm.InitiateToDate == null || vm.InitiateToDate == undefined || vm.InitiateToDate == 0 || vm.InitiateToDate == "") {
                InitiateToDate = "";
               // toastr.error("Please select To Date", 'SEZ');
                //return;
            }
            else {
                //InitiateToDate = vm.InitiateToDate
                InitiateToDate = vm.getDateProperFormat(vm.InitiateToDate);
            }

            if (vm.PendingWith == null || vm.PendingWith == undefined || vm.PendingWith == 0 || vm.PendingWith == "") {
                PendingWith = "";
            }
            else {
                PendingWith = vm.PendingWith
            }

            var data = api_service.getExportToPDFURL(RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith);
            $timeout(function () { location.href = data; }, 100);
        }

        $scope.postDatePickerData = {
            format: 'dd/MMM/yyyy',
            dueDate: { open: true },
            startDate: { open: false },
            extendDueDate: { open: false },
            //minDate: { minDate: new Date(myDate.getFullYear(), 03, 01) },
            //maxDate: { maxDate: new Date(myDate.getFullYear() + 1, 02, 31) }

            minDate: { minDate: new Date(myDate.getFullYear() -2, 00, 01) },
            maxDate: { maxDate: new Date(myDate) }
        }

        $scope.openDatePicker = function (calendarType, $event) {

            $event.preventDefault();
            $event.stopPropagation();

            //vm.isAppliedFromOpen = false;
            //vm.isAppliedTillOpen = false;
            //vm.isAcceptedFromOpen = false;
            //vm.isAcceptedTillOpen = false;
            vm.IsInitiateFromDateOpen = false;
            vm.IsInitiateFromToOpen = false;

            if (calendarType == 'InitiateFromDate') {
                vm.IsInitiateFromDateOpen = true;
            }
            else if (calendarType == 'InitiateToDate') {
                vm.IsInitiateToDateOpen = true;
            }
        };

        //vm.GetInputparam = function () {
        //    var ObjInput = [];
        //    if (vm.instanceId == undefined || vm.instanceId == null || vm.instanceId == "")
        //        ObjInput.RequestId = 0
        //    else
        //        ObjInput.RequestId = vm.instanceId;
        //    ObjInput.AppliedFrom = vm.getDateProperFormat(vm.appliedFrom);
        //    ObjInput.AppliedTill = vm.getDateProperFormat(vm.appliedTill);
        //    if (vm.employeeCode == undefined || vm.employeeCode == null || vm.employeeCode == "")
        //        ObjInput.Empcode = 0
        //    else
        //        ObjInput.EmpCode = vm.employeeCode;
        //    ObjInput.AcceptedFrom = vm.getDateProperFormat(vm.acceptedFrom);
        //    ObjInput.AcceptedTill = vm.getDateProperFormat(vm.acceptedTill);
        //    ObjInput.CompanyCode = vm.companyCode;
        //    if (vm.companyCode == undefined || vm.companyCode == null || vm.companyCode == "")
        //        ObjInput.CompanyCode = "";
        //    return ObjInput;
        //}

        vm.submitReport = function () {
            $('#tableToExport').DataTable().destroy();
            vm.InstanceInfo = {};
            var InitiateToDate = "";
            var InitiateFromDate = "";
            var RequestId = "";
            var EmpCode = "";
            var StatusId = vm.StatusId;
            var PendingWith = "";
            //new start
            if (vm.InitiateFromDate && vm.InitiateToDate) {

            }
            else if (vm.InitiateFromDate != null && vm.InitiateFromDate != "" && (vm.InitiateToDate == null || vm.InitiateToDate == "")) {
                toastr.warning("Select applied to date", "Employee Self Services");
                return false;
            }
            else if ((vm.InitiateFromDate == null || vm.InitiateFromDate == "") && vm.InitiateToDate != null && vm.InitiateToDate != "") {
                toastr.warning("Select applied from date", "Employee Self Services");
                return false;
            }
            else {
            
                var _reqid = (vm.instanceId == null || vm.instanceId== '') ? false : true;
                var _init = (vm.employeeCode == null || vm.employeeCode == '') ? false : true;
                var _pendw = (vm.PendingWith == null || vm.PendingWith == '') ? false : true;
                if (_reqid == false && _init == false && _pendw == false) {
                    toastr.warning("Please input the Request Id or Instance Id or Employee Code if you are not selecting applied date", "Employee Self Services");
                    return false;
                }

            }
            //new end
                                          
         
            if (vm.instanceId == null || vm.instanceId == undefined || vm.instanceId == 0 || vm.instanceId == "") {
                RequestId = "";
            }
            else {
                RequestId = vm.instanceId
            }

           
            if (vm.employeeCode == null || vm.employeeCode == undefined || vm.employeeCode == 0 || vm.employeeCode == "") {
                EmpCode = "";
            }
            else {
                EmpCode = vm.employeeCode
            }

          
            if (vm.InitiateFromDate == null || vm.InitiateFromDate == undefined || vm.InitiateFromDate == 0 || vm.InitiateFromDate == "") {
                 InitiateFromDate = "";
               // toastr.error("Please select From Date", 'SEZ');
               // return;
            }
            else {
                InitiateFromDate = vm.getDateProperFormat(vm.InitiateFromDate);
            }

         
            if (vm.InitiateToDate == null || vm.InitiateToDate == undefined || vm.InitiateToDate == 0 || vm.InitiateToDate == "") {
                InitiateToDate = "";
                //toastr.error("Please select To Date", 'SEZ');
                //return;
            }
            else {
                //InitiateToDate = vm.InitiateToDate
                InitiateToDate = vm.getDateProperFormat(vm.InitiateToDate);
            }

            if (vm.PendingWith == null || vm.PendingWith == undefined || vm.PendingWith == 0 || vm.PendingWith == "") {
                PendingWith = "";
            }
            else {
                PendingWith = vm.PendingWith
            }

            console.log(StatusId);
            console.log(RequestId);
            console.log(EmpCode);
            console.log(InitiateFromDate);
            console.log(InitiateToDate);

            api_service.getExpenseReports(RequestId, EmpCode, InitiateFromDate, InitiateToDate, StatusId, PendingWith).success(function (data) {
                console.log(data);
                vm.InstanceInfo = data;
                //angular.forEach(data, function (f) {
                //    //var objArray = {};
                //    //objArray.SrNo = f['SrNo'];
                //    //objArray.RequestId = f['Request Id'];
                //    //objArray.RequestDate = f['Request Date'];
                //    //objArray.AcceptedDate = f['Request Accepted Date'];
                //    //objArray.EmployeeCode = f['Employee Code'];
                //    //objArray.CompanyCode = f['Company Code'];
                //    //objArray.TelClaimedAmt = f['Telephone Reimbursement Claim'];
                //    //objArray.PostTelClaimAmt = f['80% Telephone Reimbursement Claim'];
                //    //objArray.FuelClaimedAmt = f['Fuel Reimbursement Claim'];
                //    //objArray.DriverClaimedAmt = f['Driver Reimbursement Claim'];
                //    //objArray.LTAClaimedAmt = f['LTA Reimbursement Claim'];
                //    //objArray.Status = f['Status'];
                //    //objArray.TotalRemClaim = f['Total Reimbursement Claim'];
                //    //vm.InstanceInfo.push(objArray);
                //});

                angular.element(document).ready(function () {
                    dTable = $('#tableToExport').DataTable();
                });
            });
        }
    }
    ]);
})();