(function () {
    angular.module('app').controller('MobileExpenseLimitMasterCtr', [
        '$scope', '$uibModal', '$filter', '$state', 'ExpenseReimbursementService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var vm = this;
            var myDate = new Date();
            var ObjectArray = {};
            ObjectArray.EmpCode = "";
            ObjectArray.EmpName = "";
            ObjectArray.Grade = "";
            ObjectArray.MobileNo = "";
            ObjectArray.ServiceProvider = "";
            ObjectArray.Rent = 0;
            ObjectArray.Usage = 0;
            ObjectArray.ValidFrom = myDate;
            ObjectArray.ValidTo = myDate;
            ObjectArray.IsDateTimeOpenValidFrom = false;
            ObjectArray.IsDateTimeOpenValidTo = false;
            $scope.sDataObject = ObjectArray;

            
            var OneYearBefore = new Date(myDate.getTime() - (365 * 24 * 60 * 60 * 1000));
            var ThirtyYearAfter = new Date(myDate.getTime() + ((365*30) * 24 * 60 * 60 * 1000));
            var SixtyDaysBefore = new Date(myDate.getTime() - (60 * 24 * 60 * 60 * 1000));
            
            var OneDayBefore = new Date(myDate.getTime() - (1 * 24 * 60 * 60 * 1000));


            $scope.OpenDatePicker = function (item, type, $event, alternate) {
                console.log("item..", item);
                if (type == 'ValidFrom') {
                    $event.preventDefault();
                    $event.stopPropagation();
                    item.IsDateTimeOpenValidFrom = true;
                }
                else if (type == 'ValidTo') {
                    $event.preventDefault();
                    $event.stopPropagation();
                    item.IsDateTimeOpenValidTo = true;
                }
            };

            $scope.postDatePickerValidFrom = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date(ThirtyYearAfter.getFullYear(), ThirtyYearAfter.getMonth(), ThirtyYearAfter.getDate()) }
            }

            $scope.postDatePickerValidUpTo = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date(ThirtyYearAfter.getFullYear(), ThirtyYearAfter.getMonth(), ThirtyYearAfter.getDate()) }
            }



            vm.getDateProperFormat = function (sDate) {
                var day = "";
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                if (sDate != undefined && sDate != "") {
                    day = sDate.getDate();
                    intmonth = sDate.getMonth();
                    intmonth += 1;
                    if (intmonth < 10) {
                        month = "0" + intmonth;
                    }
                    if (day < 10) {
                        day = "0" + day;
                    }
                    year = sDate.getFullYear();

                    formatedDate = day + "/" + month + "/" + year;
                }
                return formatedDate;
            }

            function ValidateMe(sModel) {

                var isValidate = true;

                if (sModel.EmpCode == null || sModel.EmpCode == undefined || sModel.EmpCode == "") {
                    toastr.warning('Please input Emp. code!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.EmpName == null || sModel.EmpName == undefined || sModel.EmpName == "") {
                    toastr.warning('Please input Emp. name!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.Grade == null || sModel.Grade == undefined || sModel.Grade == "") {
                    toastr.warning('Please input Emp. grade!', 'SEZ');
                    return isValidate = false;
                }


                if (sModel.MobileNo == null || sModel.MobileNo == undefined || sModel.MobileNo == "") {
                    toastr.warning('Please input mobile No.!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.ServiceProvider == null || sModel.ServiceProvider == undefined || sModel.ServiceProvider == "") {
                    toastr.warning('Please input mobile service provider company.!', 'SEZ');
                    return isValidate = false;
                }


                if (sModel.Rent == null || sModel.Rent == undefined || sModel.Rent == "") {
                    toastr.warning('Please input Rent!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.Usage == null || sModel.Usage == undefined || sModel.Usage == "") {
                    toastr.warning('Please input Usage!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.ValidFrom == null || sModel.ValidFrom == undefined || sModel.ValidFrom == "") {
                    toastr.warning('Please input valid from date.!', 'SEZ');
                    return isValidate = false;
                }


                if (sModel.ValidTo == null || sModel.ValidTo == undefined || sModel.ValidTo == "") {
                    toastr.warning('Please input valid up to date.!', 'SEZ');
                    return isValidate = false;
                }

                if (sModel.IsActive == null || sModel.IsActive == undefined || sModel.IsActive == "") {
                    toastr.warning('Please select Status.!', 'SEZ');
                    return isValidate = false;
                }

                return isValidate;
            }

            vm.ResetPopup = function () {
                $scope.sDataObject = ObjectArray;
            }

            vm.submitData = function () {
                var _ExpRModel = $scope.sDataObject;
                _ExpRModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                if (ValidateMe(_ExpRModel)) {
                    api_service.submitMobileExpenseLimit(_ExpRModel).success(function (data) {
                        console.log("data:-", data);
                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            vm.GetMobileExpenseLimitAllEmployee();
                            toastr.success('Emp details are configure successfully.', 'SEZ');
                            $scope.sDataObject = ObjectArray;
                            console.log("ObjectArray", ObjectArray);
                            console.log("$scope.sDataObject", $scope.sDataObject);
                            $('#EditModal').modal('toggle');
                        }
                        else {
                            toastr.error('Emp details are not configure, Please try again.', 'SEZ');
                        }
                    })
                }
            };


            vm.EnableDisableData = function (sValue) {

                var _ExpRModel = angular.copy(sValue);
                var sMessage = "";
                _ExpRModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                if (ValidateMe(_ExpRModel)) {
                    
                    if (sValue.IsActive == 1) {
                        _ExpRModel.IsActive = 0;
                        sMessage = 'Record In-Active successfully';
                    }
                    else {
                        _ExpRModel.IsActive = 1;
                        sMessage = 'Record Active successfully';
                    }
                    
                    api_service.submitMobileExpenseLimit(_ExpRModel).success(function (data) {
                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            vm.GetMobileExpenseLimitAllEmployee();
                            toastr.success(sMessage, 'SEZ');
                        }
                        else {
                            toastr.error('Record not update! Please try again.', 'SEZ');
                        }
                    })
                }
            };

            $scope.EditRecord = function (sValue) {
                var sValueCopy = angular.copy(sValue);
                sValueCopy.IsDateTimeOpenValidFrom = false;
                sValueCopy.IsDateTimeOpenValidTo = false;
                $scope.sDataObject = sValueCopy;
            };


            vm.GetMobileExpenseLimitAllEmployee = function () {
                api_service.getMobileExpenseLimitAllEmployee().success(function (data) {
                    if (data != null && data != undefined && data.length > 0 && data[0].sMessage === "success") {
                        $scope.EmployeeMobileExpenseLimit = data;
                    }
                    else {
                        $scope.EmployeeMobileExpenseLimit = null;
                    }
                });
            }

            $scope.complete = function (SearchText) {
                $scope._AutoCompleteArray = [];
                if (SearchText != null && SearchText != undefined && SearchText != "") {
                    var token = "Bearer " + $scope.Master_access_token;
                    var sResult = api_service.getSearchUser(SearchText);
                    sResult.then(function (sTable) {
                        console.log("data:-", sTable);
                        angular.forEach(sTable.data, function (value, index) {
                            if (value.email != null && value.email != undefined && value.domainId != null && value.domainId != undefined) {
                                var ObjectArray = {
                                    Id: 0,
                                    DomainID: value.domainId,
                                    Name: value.fullNameValue,
                                    EmailID: value.email,
                                    RoleId: 0,
                                    UserRole: "",
                                    EmpCode: value.employeeNumber,
                                    IsActive: ""
                                }
                                $scope._AutoCompleteArray.push(ObjectArray);
                            }
                        });
                    }, function () {
                        //toastr.warning('Master data not found!', 'C2C Excellence')
                    });
                }
            }

            $scope.SelectUser = function (values) {
                $scope.UserObject = values;

                console.log("$scope.UserObject", $scope.UserObject);
                $scope._AutoCompleteArray = null;

                //$scope.sDataObject.EmpName 


                //ObjectArray.EmpCode = "";
                //ObjectArray.EmpName = "";
                //ObjectArray.Grade = "";
                //ObjectArray.MobileNo = "";
                //ObjectArray.ServiceProvider = "";
                //ObjectArray.Rent = 0;
                //ObjectArray.Usage = 0;
                //ObjectArray.ValidFrom = myDate;
                //ObjectArray.ValidTo = myDate;
                //ObjectArray.IsDateTimeOpenValidFrom = false;
                //ObjectArray.IsDateTimeOpenValidTo = false;
                //$scope.sDataObject = ObjectArray;




            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetMobileExpenseLimitAllEmployee();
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