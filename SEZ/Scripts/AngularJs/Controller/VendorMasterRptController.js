(function () {
    angular.module('app').controller('VendorMasterRptCntl', [
        '$scope', '$uibModal', '$filter', '$state', 'VendorMasterService', '$window', '$q', '$timeout', function ($scope, $uibModal, $filter, $state, api_service, $window, $q, $timeout) {
            var vm = this;
            var myDate = new Date();
            $scope.StatusTypes = [
                //{ id: '0', name: 'All' },
                { id: '2', name: 'Pending' },
                { id: '5', name: 'Completed' },
                { id: '3', name: 'Send Back' },
                { id: '4', name: 'Rejected' }
            ];
                    

            $scope.ActivityType = [{ TypeId: 'AdditionalApproval', TypeName: 'Additional Approval' }, { TypeId: 'VerticalPurchase', TypeName: 'Vertical Purchase' }, { TypeId: 'Quality', TypeName: 'Quality Team' }, { TypeId: 'MEApproval', TypeName: 'ME Team' }, { TypeId: 'Finance', TypeName: 'Finance Team' }, { TypeId: 'CentralPurchase', TypeName: 'Central Purchase Team' }, { TypeId: 'SharedServiceGroup1', TypeName: 'F&A SSC - DT' }, { TypeId: 'SharedServiceGroup2', TypeName: 'F&A SSC - C&B' }, { TypeId: 'SharedServiceGroup3', TypeName: 'F&A SSC - C&B(ManualCreation)' }];
            var objCompSearchArray = {};
            objCompSearchArray.CompCode = "";
            objCompSearchArray.CompName = "";
            objCompSearchArray.Currency = "";
            $scope.CompSearch = objCompSearchArray;
            vm.IsData = false;
            var ObjectArray = {};
            ObjectArray.RequestId = "";
            ObjectArray.VendorName = "";
            ObjectArray.InitiatedBy = "";
            ObjectArray.StatusId = "";
            ObjectArray.ActivityName = "";
            ObjectArray.CompanyCode = "";
            ObjectArray.VerticalId = "";
            ObjectArray.appliedFrom = "";
            ObjectArray.appliedTill = "";
            $scope.sDataObject = ObjectArray;

            vm.GetAllCompanies = function () {
                api_service.getComapnies($scope.CompSearch).success(function (res) {
                    vm.CompaniesType = res;
                });
            }

            vm.GetVerticals = function () {
                api_service.GetVerticals().success(function (data) {
                    if (data.length > 0) {
                        $scope.VerticalTypes = data;
                    }
                    else {
                        toastr.warning('Vertical list not found.', 'Employee Self Services');
                    }
                });
            }

            vm.exportToExcel = function () {
                var ObjInput = $scope.sDataObject;
                console.log(ObjInput);

                if (ObjInput.appliedFrom != null && ObjInput.appliedFrom != "" && ObjInput.appliedTill != null && ObjInput.appliedTill != "") {

                }
                else if (ObjInput.appliedFrom != null && ObjInput.appliedFrom != "" && (ObjInput.appliedTill == null || ObjInput.appliedTill == "")) {
                    toastr.warning("Select applied to date", "Employee Self Services");
                    return false;
                }
                else if ((ObjInput.appliedFrom == null || ObjInput.appliedFrom == "") && ObjInput.appliedTill != null && ObjInput.appliedTill != "") {
                    toastr.warning("Select applied from date", "Employee Self Services");
                    return false;
                }
                else {

                    var _reqid = (ObjInput.RequestId == null || ObjInput.RequestId == '') ? false : true;
                    var _init = (ObjInput.InitiatedBy == null || ObjInput.InitiatedBy == '') ? false : true;
                    var _vdn = (ObjInput.VendorName == null || ObjInput.VendorName == '') ? false : true;

                    if (_reqid == false && _init == false && _vdn == false) {
                        toastr.warning("Please input the Request Id or Initiator Or Vendor Name if you are not selecting applied date", "Employee Self Services");
                        return false;
                    }

                }

                ObjInput.AppliedFrom = vm.getDateProperFormat(ObjInput.appliedFrom);
                ObjInput.AppliedTill = vm.getDateProperFormat(ObjInput.appliedTill);

                var data = api_service.GetExportToExcelURL(ObjInput);
                $timeout(function () { location.href = data; }, 100);
            }

            vm.exportToPDF = function () {
                var ObjInput = $scope.sDataObject;
                var data = api_service.GetExportToPDFURL(ObjInput);
                $timeout(function () { location.href = data; }, 100);
            }

            vm.resetReport = function () {
                var ObjectArray = {};
                ObjectArray.RequestId = "";
                ObjectArray.VendorName = "";
                ObjectArray.InitiatedBy = "";
                ObjectArray.StatusId = "";
                ObjectArray.ActivityName = "";
                ObjectArray.CompanyCode = "";
                ObjectArray.VerticalId = "";
                ObjectArray.appliedFrom = "";
                ObjectArray.appliedTill = "";
                $scope.sDataObject = ObjectArray;
            }

            $scope.postDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                //minDate: { minDate: new Date(myDate.getFullYear(), 03, 01) },
                //maxDate: { maxDate: new Date(myDate.getFullYear() + 1, 02, 31) }

                minDate: { minDate: new Date(myDate.getFullYear() - 2, 00, 01) },
                maxDate: { maxDate: new Date(myDate) }
            }

            vm.changeAppliedFrom = function (item) {
                item.appliedTill = '';
                $scope.AppliedToDatePickerData.minDate = item.appliedFrom;
                //$scope.AppliedToDatePickerData.maxDate = vm.addDays(item.appliedFrom, 90);
            }

            $scope.AppliedToDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false }
            }

            vm.addDays = function (date, days) {
                var result = new Date(date);
                result.setDate(result.getDate() + days);
                return result;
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
                    if ($scope.sDataObject.appliedFrom == '')
                    {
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

            vm.submitReport = function () {
                var ObjInput = $scope.sDataObject;
                console.log(ObjInput);

                if (ObjInput.appliedFrom != null && ObjInput.appliedFrom != "" && ObjInput.appliedTill != null && ObjInput.appliedTill != "") {

                }
                else if (ObjInput.appliedFrom != null && ObjInput.appliedFrom != "" && (ObjInput.appliedTill == null || ObjInput.appliedTill == "")) {
                    toastr.warning("Select applied to date", "Employee Self Services");
                    return false;
                }
                else if ((ObjInput.appliedFrom == null || ObjInput.appliedFrom == "" ) && ObjInput.appliedTill != null && ObjInput.appliedTill != "")
                {
                    toastr.warning("Select applied from date", "Employee Self Services");
                    return false;
                }
                else {

                    var _reqid = (ObjInput.RequestId == null || ObjInput.RequestId == '') ? false : true;
                    var _init = (ObjInput.InitiatedBy == null || ObjInput.InitiatedBy == '') ? false : true;
                    var _vdn = (ObjInput.VendorName == null || ObjInput.VendorName == '') ? false : true;

                    if (_reqid == false && _init == false && _vdn == false)
                    {
                        toastr.warning("Please input the Request Id or Initiator Or Vendor Name if you are not selecting applied date", "Employee Self Services");
                        return false;
                    }

                }

                ObjInput.AppliedFrom = vm.getDateProperFormat(ObjInput.appliedFrom);
                ObjInput.AppliedTill = vm.getDateProperFormat(ObjInput.appliedTill);
                $('#tableToExport').DataTable().destroy();
                vm.InstanceInfo = [];
                api_service.GetReport(ObjInput).success(function (data) {
                    console.log(data);
                    if (data.length > 0) {
                        vm.IsData = true;
                    }
                    angular.forEach(data, function (f) {
                        var objArray = {};
                        objArray.IncidenceId = f['Incidence ID'];
                        objArray.InitiatedDate = f['Initiated Date'];
                        objArray.AcceptedDate = f['Completion Date'];
                        objArray.InitiatedBy = f['Initiated By'];
                        objArray.IncidenceStatus = f['Incidence Status'];
                        objArray.PendingWith = f['Pending with'];
                        objArray.Company = f['Company'];
                        objArray.Plant = f['Plant'];
                        objArray.Vertical = f['Vertical'];
                        objArray.VendorType = f['Vendor Type'];
                        objArray.VendorName = f['Vendor Name'];
                        objArray.ProposedNature = f['Proposed Nature'];
                        objArray.SAPStatus = f['SAP Status'];
                        objArray.VendorCreationDetails = f['Vendor Creation details'];
                        objArray.VerticalPurchase = f['Vertical Purchase'];
                        objArray.QualityApproval = f['Quality Approval'];
                        objArray.MEApproval = f['ME Approval'];
                        objArray.FinanaceApproval = f['Finanace Approval'];
                        objArray.CentralPurchaseApproval = f['Central Purchase Approval'];
                        objArray.FASSC01 = f['F&A SSC- C&B'];
                        objArray.FASSC02 = f['F&A SSC- C&B 1'];
                        objArray.FASSC03 = f['F&A SSC- DT'];
                        objArray.RequestClosure = f['Request Closure'];
                        vm.InstanceInfo.push(objArray);
                    });
                    angular.element(document).ready(function () {
                        dTable = $('#tableToExport').DataTable();
                    });
                });

            }

            
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetAllCompanies();
                    vm.GetVerticals();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
            // end line
        }]);
})();