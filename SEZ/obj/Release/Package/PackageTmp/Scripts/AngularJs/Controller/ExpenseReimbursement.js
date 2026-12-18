(function () {
    angular.module('app').controller('ExpenseReimbursement', ['$scope', '$uibModal', '$filter', '$state', 'ExpenseReimbursementService', '$window',function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var vm = this;

            //vm.InitiatorDisable = false;
            //vm.requestType = "INIT";
            var myDate = new Date();
            vm.SAPEmployeeDetails = {};
            $scope.VRType = null;
            $scope.Grand_Amount_Total = 0;
            $scope.EmployeeReportingLine = null;

            $scope.IsMobConfirm = false;

            //Conveyance Variables
            $scope.IsShowConveyancePanelFooter = false;
            $scope.ConveyanceReimbursement = [];
            $scope.ConveyanceReimbursement_Amount_Total = 0;
            $scope.FuelReimbursementRate = "";

            //Others Variables
            $scope.IsShowOtherPanelFooter = false;
            $scope.OtherReimbursement = [];
            $scope.OtherReimbursement_Amount_Total = 0;
            //var myDate1 = new Date(2018, 12, 31);
            var SixtyDaysBefore = new Date(myDate.getTime() - (60 * 24 * 60 * 60 * 1000));
            var OneYearBefore = new Date(myDate.getTime() - (365 * 24 * 60 * 60 * 1000));
            var OneDayBefore = new Date(myDate.getTime() - (1 * 24 * 60 * 60 * 1000));


            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

            //console.log("The current month is 1 :-" + monthNames[myDate.getMonth()]);
            //console.log("The current month is 2 :-" + monthNames[ThirtyDaysBefore.getMonth()]);
            //console.log("The current month is 3 :-" + monthNames[SixtyDaysBefore.getMonth()]);

            //$scope.MobileReimbursementMonths.push(monthNames[myDate.getMonth()]);
            //$scope.MobileReimbursementMonths.push(monthNames[ThirtyDaysBefore.getMonth()]);
            //$scope.MobileReimbursementMonths.push(monthNames[SixtyDaysBefore.getMonth()]);


            //var names = ["Mike", "Matt", "Nancy", "Adam", "Jenny", "Nancy", "Carl"];
            //var uniqueNames = [];
            //$.each(names, function (i, el) {
            //    if ($.inArray(el, uniqueNames) === -1) uniqueNames.push(el);
            //});


            //Mobile Variables
            //$scope.MobileReimbursement_Glcode = "";
            $scope.IsShowMobilePanel = false;
            $scope.IsShowConVeyancePanel = true;
            $scope.IsShowOtherPanel = true;
            $scope.IsShowMobilePanelFooter = false;
            $scope.EmployeeMobileExpenseLimit = 0;
            $scope.MobileReimbursement_Amount_Total = 0;
            $scope.MobileReimbursement = [];
            $scope.MobileReimbursementMonths = [];
            $scope.MobileReimbursementYear = [];
            $scope.MobileReimbursementMonths = [{ Id: 'January', Name: 'January' }, { Id: 'February', Name: 'February' }, { Id: 'March', Name: 'March' },
                                                 { Id: 'April', Name: 'April' }, { Id: 'May', Name: 'May' }, { Id: 'June', Name: 'June' },
                                                 { Id: 'July', Name: 'July' }, { Id: 'August', Name: 'August' }, { Id: 'September', Name: 'September' },
                                                 { Id: 'October', Name: 'October' }, { Id: 'November', Name: 'November' }, { Id: 'December', Name: 'December' }];


            $scope.MobileReimbursementYear = [{ Id: '2018', Name: '2018' }, { Id: '2019', Name: '2019' }];
            vm.FuelTypeData = [{ id: 'Petrol', name: 'Petrol' }, { id: 'Diesel', name: 'Diesel' }];
            //console.log("myDate.getTime() :-", myDate.getTime());
            //if (SixtyDaysBefore.getFullYear() == OneDayBefore.getFullYear()) {

            //    $scope.MobileReimbursementYear.push({ Id: OneDayBefore.getFullYear(), Name: OneDayBefore.getFullYear() });

            //    var start = SixtyDaysBefore.getMonth();
            //    console.log("start", start);

            //    var end = OneDayBefore.getMonth();
            //    console.log("end", end);

            //    for (var i = start ; i <= end; i++) {
            //        var sData = {
            //            Id: monthNames[i],
            //            Name: monthNames[i]
            //        };
            //        console.log("sData :-", sData);
            //        $scope.MobileReimbursementMonths.push(sData);
            //    }
            //}
            //else {

            //    var start = SixtyDaysBefore.getMonth();
            //    console.log("start", start);
            //    var end = OneDayBefore.getMonth();
            //    console.log("end", end);
            //    $scope.MobileReimbursementYear.push({ Id: SixtyDaysBefore.getFullYear(), Name: SixtyDaysBefore.getFullYear() });
            //    $scope.MobileReimbursementYear.push({ Id: OneDayBefore.getFullYear(), Name: OneDayBefore.getFullYear() });

            //    for (var i = start ; i <= 11; i++) {
            //        var sData = {
            //            Id: monthNames[i],
            //            Name: monthNames[i]
            //        };
            //        console.log("sData 1:-", sData);
            //        $scope.MobileReimbursementMonths.push(sData);
            //    }


            //    for (var i = 0 ; i <= end; i++) {
            //        var sData = {
            //            Id: monthNames[i],
            //            Name: monthNames[i]
            //        };
            //        console.log("sData 2:-" + i, sData);
            //        $scope.MobileReimbursementMonths.push(sData);
            //    }
            //}

            vm.addRow = function (_tabName) {
                if (_tabName === "MOBR") {
                    var ObjectArray = {};
                    ObjectArray.MobileReimbursementId = "";
                    ObjectArray.RequestId = "";
                    ObjectArray.ComCode = vm.companyCode;
                    ObjectArray.Month = "";
                    //ObjectArray.VehicleReimTypeId = "17";//$scope.MobileReimbursement_Glcode;
                    ObjectArray.sMonth = $scope.MobileReimbursementMonths;
                    ObjectArray.Year = "";
                    ObjectArray.sYear = $scope.MobileReimbursementYear;
                    // ObjectArray.BillDate = new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate());
                    ObjectArray.BillDate = "";
                    ObjectArray.BillNumber = "";
                    ObjectArray.BillAmount = "";
                    ObjectArray.AxceedAmount = 0;
                    ObjectArray.IsRequestForExcess = false;
                    ObjectArray.Remarks = "";
                    ObjectArray.ApprovedAmount = "";
                    ObjectArray.Rent = $scope.MobileReimbursement.Rent;
                    ObjectArray.Usage = $scope.MobileReimbursement.Usage;
                    ObjectArray.MobileNo = $scope.MobileReimbursement.MobileNo;
                    ObjectArray.ServiceProvider = $scope.MobileReimbursement.ServiceProvider;
                    ObjectArray.IsAccepted = false;
                    ObjectArray.IsSelected = false;
                    ObjectArray.IsDateTimeOpen = false;
                    $scope.MobileReimbursement.push(ObjectArray);
                    $scope.MobileReimbursement.IsSelectedAll = false;

                }
                else if (_tabName === "CONR") {
                    var ObjectArray = {};
                    ObjectArray.ConveyanceReimbursementId = "";
                    ObjectArray.RequestId = "";
                    ObjectArray.ComCode = vm.companyCode;
                    //  ObjectArray.JourneyDate = new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate());
                    ObjectArray.JourneyDate = "";
                    ObjectArray.BillNumber = "";
                    ObjectArray.VehicleReimTypeId = "";
                    ObjectArray.VRType = $scope.VRType;
                    ObjectArray.DistanceInKm = "";
                    ObjectArray.FirstDestination = "";
                    ObjectArray.EndDestination = "";
                    ObjectArray.BillAmount = "";
                    ObjectArray.FuelPricePerLitre = "";
                    ObjectArray.Remarks = "";
                    ObjectArray.ApprovedAmount = "";
                    ObjectArray.IsAccepted = false;
                    ObjectArray.IsSelected = false;
                    ObjectArray.IsDateTimeOpen = false;
                    $scope.ConveyanceReimbursement.push(ObjectArray);
                    //vm.calculategrandtotal();
                    $scope.ConveyanceReimbursement.IsSelectedAll = false;
                }
                else if (_tabName === "OTHR") {
                    var ObjectArray = {};
                    ObjectArray.OtherReimbursementId = "";
                    ObjectArray.RequestId = "";
                    ObjectArray.ComCode = vm.companyCode;
                    ObjectArray.VehicleReimTypeId = "";
                    ObjectArray.VRType = $scope.VRType;
                    // ObjectArray.BillDate = new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate());
                    ObjectArray.BillDate = "";
                    ObjectArray.BillNumber = "";
                    ObjectArray.VendorName = "";
                    ObjectArray.BillAmount = "";
                    ObjectArray.Remarks = "";
                    ObjectArray.ApprovedAmount = "";
                    ObjectArray.IsAccepted = false;
                    ObjectArray.IsSelected = false;
                    ObjectArray.IsDateTimeOpen = false;
                    $scope.OtherReimbursement.push(ObjectArray);
                    $scope.OtherReimbursement.IsSelectedAll = false;
                }
            };

            vm.copyRow = function (_tabName) {
                if (_tabName === "MOBR") {
                    var copiedRows = [];
                    angular.forEach($scope.MobileReimbursement, function (v) {
                        if (v.IsSelected == true && v.IsSelected != undefined) {
                            var ObjectArray = {};
                            ObjectArray.MobileReimbursementId = "";
                            ObjectArray.RequestId = v.RequestId;
                            ObjectArray.ComCode = vm.companyCode;
                            ObjectArray.Month = v.Month;
                            ObjectArray.VehicleReimTypeId = v.VehicleReimTypeId;
                            ObjectArray.sMonth = $scope.MobileReimbursementMonths;
                            ObjectArray.Year = v.Year;
                            ObjectArray.sYear = $scope.MobileReimbursementYear;
                            ObjectArray.BillDate = v.BillDate;
                            ObjectArray.BillNumber = v.BillNumber;
                            ObjectArray.BillAmount = v.BillAmount;
                            ObjectArray.AxceedAmount = v.AxceedAmount;
                            ObjectArray.IsRequestForExcess = v.IsRequestForExcess;
                            ObjectArray.Remarks = v.Remarks;
                            ObjectArray.ApprovedAmount = v.ApprovedAmount;
                            ObjectArray.Rent = v.Rent;
                            ObjectArray.Usage = v.Usage;
                            ObjectArray.MobileNo = v.MobileNo;
                            ObjectArray.ServiceProvider = v.ServiceProvider;
                            ObjectArray.IsAccepted = v.IsAccepted;
                            ObjectArray.IsSelected = false;
                            ObjectArray.IsDateTimeOpen = false;
                            copiedRows.push(ObjectArray);
                            //v.IsSelected = false;
                        }
                    });

                    if (copiedRows != null && copiedRows != undefined && copiedRows.length > 0) {
                        angular.forEach(copiedRows, function (v) {
                            $scope.MobileReimbursement.push(v);
                        });
                        $scope.CalculateTotal(null, null, "MOBR");
                    }
                    $scope.MobileReimbursement.IsSelectedAll = false;
                }
                else if (_tabName === "CONR") {
                    var copiedRows = [];
                    angular.forEach($scope.ConveyanceReimbursement, function (v) {
                        if (v.IsSelected == true && v.IsSelected != undefined) {
                            var ObjectArray = {};
                            ObjectArray.ConveyanceReimbursementId = "";
                            ObjectArray.RequestId = v.RequestId;
                            ObjectArray.ComCode = vm.companyCode;
                            ObjectArray.JourneyDate = v.JourneyDate;
                            ObjectArray.BillNumber = v.BillNumber;
                            ObjectArray.VehicleReimTypeId = v.VehicleReimTypeId;
                            ObjectArray.VRType = v.VRType;
                            ObjectArray.DistanceInKm = v.DistanceInKm;
                            ObjectArray.FirstDestination = v.FirstDestination;
                            ObjectArray.EndDestination = v.EndDestination;
                            ObjectArray.BillAmount = v.BillAmount;
                            ObjectArray.FuelPricePerLitre = v.FuelPricePerLitre;
                            ObjectArray.Remarks = v.Remarks;
                            ObjectArray.ApprovedAmount = v.ApprovedAmount;
                            ObjectArray.IsAccepted = v.IsAccepted;
                            ObjectArray.IsSelected = false;
                            ObjectArray.IsDateTimeOpen = false;

                            if (v.VehicleReimTypeId == 1) {
                                ObjectArray.disableBillAmount = true;
                                //ObjectArray.BillNumber = "Not Applicable";
                                ObjectArray.disableBillNumber = true;
                            }
                            else if (v.VehicleReimTypeId == 2) {
                                //cab
                                ObjectArray.disableBillAmount = false;
                                ObjectArray.disableBillNumber = false;
                            }
                            else if (v.VehicleReimTypeId == 3) {
                                //Rickshaw
                                ObjectArray.disableBillAmount = false;
                                //ObjectArray.BillNumber = "Not Applicable";
                                ObjectArray.disableBillNumber = true;
                            }

                            copiedRows.push(ObjectArray);
                            //v.IsSelected = false;
                        }
                    });

                    if (copiedRows != null && copiedRows != undefined && copiedRows.length > 0) {
                        angular.forEach(copiedRows, function (v) {
                            $scope.ConveyanceReimbursement.push(v);
                        });
                        $scope.CalculateTotal(null, null, "CONR");
                    }

                    $scope.ConveyanceReimbursement.IsSelectedAll = false;
                }
                else if (_tabName === "OTHR") {
                    var copiedRows = [];
                    angular.forEach($scope.OtherReimbursement, function (v) {
                        if (v.IsSelected == true && v.IsSelected != undefined) {
                            var ObjectArray = {};
                            ObjectArray.OtherReimbursementId = "";
                            ObjectArray.RequestId = v.RequestId;
                            ObjectArray.ComCode = vm.companyCode;
                            ObjectArray.VehicleReimTypeId = v.VehicleReimTypeId;
                            ObjectArray.VRType = v.VRType;
                            ObjectArray.BillDate = v.BillDate;
                            ObjectArray.BillNumber = v.BillNumber;
                            ObjectArray.VendorName = v.VendorName;
                            ObjectArray.BillAmount = v.BillAmount;
                            ObjectArray.Remarks = v.Remarks;
                            ObjectArray.ApprovedAmount = v.ApprovedAmount;
                            ObjectArray.IsAccepted = v.IsAccepted;
                            ObjectArray.IsSelected = false;
                            ObjectArray.IsDateTimeOpen = false;
                            copiedRows.push(ObjectArray);
                            //v.IsSelected = false;
                        }
                    });

                    if (copiedRows != null && copiedRows != undefined && copiedRows.length > 0) {
                        angular.forEach(copiedRows, function (v) {
                            $scope.OtherReimbursement.push(v);
                        });
                        $scope.CalculateTotal(null, null, "OTHR");
                    }
                    $scope.OtherReimbursement.IsSelectedAll = false;

                }
            };

            vm.removeRow = function (_tabName) {
                if (_tabName === "MOBR") {
                    for (var i = $scope.MobileReimbursement.length - 1; i >= 0; i--) {
                        if ($scope.MobileReimbursement[i].IsSelected != undefined &&
                            $scope.MobileReimbursement[i].IsSelected == true) {
                            $scope.MobileReimbursement.splice(i, 1);
                        }
                    }
                    $scope.CalculateTotal(null, null, "MOBR");
                    $scope.MobileReimbursement.IsSelectedAll = false;
                }
                else if (_tabName === "CONR") {
                    for (var i = $scope.ConveyanceReimbursement.length - 1; i >= 0; i--) {
                        if ($scope.ConveyanceReimbursement[i].IsSelected != undefined &&
                            $scope.ConveyanceReimbursement[i].IsSelected == true) {
                            $scope.ConveyanceReimbursement.splice(i, 1);
                        }
                    }
                    $scope.CalculateTotal(null, null, "CONR");
                    $scope.ConveyanceReimbursement.IsSelectedAll = false;
                }
                else if (_tabName === "OTHR") {
                    for (var i = $scope.OtherReimbursement.length - 1; i >= 0; i--) {
                        if ($scope.OtherReimbursement[i].IsSelected != undefined &&
                            $scope.OtherReimbursement[i].IsSelected == true) {
                            $scope.OtherReimbursement.splice(i, 1);
                        }
                    }
                    $scope.CalculateTotal(null, null, "OTHR");
                    $scope.OtherReimbursement.IsSelectedAll = false;
                }
            };

            vm.SelectedAllRows = function (_tabName) {
                if (_tabName === "MOBR") {
                    if ($scope.MobileReimbursement.IsSelectedAll != undefined &&
                       $scope.MobileReimbursement.IsSelectedAll != null) {
                        angular.forEach($scope.MobileReimbursement, function (v) {
                            v.IsSelected = $scope.MobileReimbursement.IsSelectedAll;
                        });
                    }
                }
                else if (_tabName === "CONR") {
                    if ($scope.ConveyanceReimbursement.IsSelectedAll != undefined &&
                        $scope.ConveyanceReimbursement.IsSelectedAll != null) {
                        angular.forEach($scope.ConveyanceReimbursement, function (v) {
                            v.IsSelected = $scope.ConveyanceReimbursement.IsSelectedAll;
                        });
                    }
                }
                else if (_tabName === "OTHR") {
                    if ($scope.OtherReimbursement.IsSelectedAll != undefined &&
                       $scope.OtherReimbursement.IsSelectedAll != null) {
                        angular.forEach($scope.OtherReimbursement, function (v) {
                            v.IsSelected = $scope.OtherReimbursement.IsSelectedAll;
                        });
                    }
                }
            }
            var EmpGrade;
            vm.ReimTypeChange = function (Type) {
                debugger;
                if (Type.VehicleReimTypeId == "19") {
                    EmpGrade = vm.Grade;
                    if (EmpGrade == "M6" || EmpGrade == "M7" || EmpGrade == "S1" || EmpGrade == "S2" || EmpGrade == "S3"
                        || EmpGrade == "D2" || EmpGrade == "D1") {

                        toastr.warning('You are not eligible for this option', 'SEZ');
                        Type.VehicleReimTypeId = 0;
                    }
                    
                }
            } 



            vm.ValidateDate = function (sValue) {
                console.log("The current month is 1 :-" + monthNames[sValue.BillDate.getMonth()]);
                console.log("testing....", sValue);
                sValue.Month = monthNames[sValue.BillDate.getMonth()];
                sValue.Year = sValue.BillDate.getFullYear();

                //if (sValue.Month == null || sValue.Month == undefined || sValue.Month == "") {
                //    toastr.warning('Please select Month for Mobile Reimbursement.', 'SEZ');
                //    sValue.BillDate = "";
                //    return false;
                //}

                //if (sValue.Year == null || sValue.Year == undefined || sValue.Year == "") {
                //    toastr.warning('Please select Year for Mobile Reimbursement.', 'SEZ');
                //    sValue.BillDate = "";
                //    return false;
                //}

                //console.log("sValue.BillDate :-", sValue.BillDate);
                //console.log("sValue.getMonth() :-", sValue.BillDate.getMonth());
                //console.log("sValue.monthNames :-", monthNames[sValue.BillDate.getMonth()]);
                //var SelectedMonth = monthNames[sValue.BillDate.getMonth()];
                //var SelectedYear = "";

            }

            $scope.OpenDatePicker = function (item, type, $event, alternate) {

                if (type == 'MOBR') {
                    $event.preventDefault();
                    $event.stopPropagation();
                    item.IsDateTimeOpen = true;
                }
                else if (type == 'CONR') {
                    $event.preventDefault();
                    $event.stopPropagation();
                    item.IsDateTimeOpen = true;
                }
                else if (type == 'OTHR') {
                    $event.preventDefault();
                    $event.stopPropagation();
                    item.IsDateTimeOpen = true;
                }
            };

            $scope.postDatePickerDataMob = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(SixtyDaysBefore.getFullYear(), SixtyDaysBefore.getMonth(), SixtyDaysBefore.getDate()) },
                maxDate: { maxDate: new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate()+1) }
            }

            $scope.postDatePickerDataCon = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate()+1) }
            }

            $scope.postDatePickerDataOth = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(OneYearBefore.getFullYear(), OneYearBefore.getMonth(), OneYearBefore.getDate()) },
                maxDate: { maxDate: new Date(OneDayBefore.getFullYear(), OneDayBefore.getMonth(), OneDayBefore.getDate()+1) }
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
                    month = intmonth;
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



            vm.CalculateFuelAmount = function (sValue, _checkKMS) {
                if (sValue != null && sValue != undefined &&
                    sValue.VehicleReimTypeId != null &&
                    sValue.VehicleReimTypeId != "" &&
                    sValue.VehicleReimTypeId != undefined) {

                    if (sValue.VehicleReimTypeId == 1 || sValue.VehicleReimTypeId == 18) {
                        sValue.disableBillAmount = true;
                        sValue.BillNumber = "Not Applicable";
                        sValue.disableBillNumber = true;
                            
                        //angular.forEach($scope.ConveyanceReimbursement, function (v) {
                        //    //v.IsSelected = $scope.ConveyanceReimbursement.IsSelectedAll;
                        //});
                        var _Price = vm.Fuel_Price_Litre_INR_Km;

                        if (_Price != null &&
                            _Price != undefined &&
                            _Price != "" &&
                            _Price != "0" &&
                            _Price != 0) {

                            var isFuelType = false;
                            if (sValue.VehicleReimTypeId == 18 && sValue.FuelType == null && sValue.FuelType == undefined)
                                isFuelType = true;

                            if (sValue.DistanceInKm != null &&
                                sValue.DistanceInKm != undefined &&
                                sValue.DistanceInKm != 0 &&
                                sValue.DistanceInKm != "" &&
                                sValue.DistanceInKm != "0") {

                                var isRateRangeFound = false;
                                
                                angular.forEach($scope.FuelReimbursementRate, function (v) {
                                    
                                    if (_Price >= v.FuelPrice && _Price <= v.FuelPriceUpTo) {
                                        isRateRangeFound = true;
                                        sValue.FuelPricePerLitre = _Price;
                                        if (sValue.VehicleReimTypeId == 1) {
                                            sValue.BillAmount = (parseFloat(v.TwoWheelerRate * sValue.DistanceInKm).toFixed(2))
                                        } else if (sValue.VehicleReimTypeId == 18) {
                                            sValue.BillAmount = (parseFloat(v.FourWheelerRate * sValue.DistanceInKm).toFixed(2))
                                        }
                                    }
                                });

                                if (isRateRangeFound == false) {
                                    vm.Fuel_Price_Litre_INR_Km = 0;
                                    sValue.BillAmount = "";
                                    sValue.DistanceInKm = "";
                                    toastr.warning('Please input valid Fuel Price/Litre!', 'Employee Self Services');
                                }

                                if (isFuelType) {
                                    sValue.BillAmount = "";
                                    sValue.DistanceInKm = "";
                                    toastr.warning('Please select fuel type!', 'Employee Self Services');
                                }

                            }
                            else {
                                // toastr.warning('Please input Distance In Kms!', 'SEZ');
                                if (_checkKMS === "KM") {
                                    toastr.warning('Please input Distance In Kms!', 'Employee Self Services');
                                    sValue.BillAmount = "";
                                    sValue.DistanceInKm = "";
                                }
                            }
                        }
                        else {
                            sValue.BillAmount = "";
                            sValue.DistanceInKm = "";
                            toastr.warning('Please input Fuel Price/Litre!', 'Employee Self Services');
                        }
                    }
                    else if (sValue.VehicleReimTypeId == 2) {
                        //cab
                        sValue.disableBillAmount = false;
                        sValue.disableBillNumber = false;

                        if (sValue.BillNumber === "Not Applicable") {
                            sValue.BillNumber = "";
                        }

                        if (sValue.BillNumber == null || sValue.BillNumber == undefined || sValue.BillNumber == "") {
                            toastr.warning('Please input Bill Number in Conveyance Reimbursement for Vehicle Type Cab', 'Employee Self Services');
                            sValue.VehicleReimTypeId = "";
                        }
                    }
                    else if (sValue.VehicleReimTypeId == 3) {
                        //Rickshaw
                        sValue.disableBillAmount = false;
                        sValue.BillNumber = "Not Applicable";
                        sValue.disableBillNumber = true;
                    }

                    $scope.CalculateTotal(null, sValue, "CONR");
                }
            }


            function ValidateMe() {
                var isValidate = true;
                var iCount = 0;

                angular.forEach($scope.MobileReimbursement, function (v) {
                    iCount = iCount + 1;
                    //if (v.BillAmount != null && v.BillAmount != undefined) {
                    if (isValidate) {
                        if (v.Month == null || v.Month == undefined || v.Month == "") {
                            toastr.warning('Please select Month in Mobile Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.Year == null || v.Year == undefined || v.Year == "") {
                            toastr.warning('Please select Year in Mobile Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillDate == null || v.BillDate == undefined || v.BillDate == "") {
                            toastr.warning('Please select Bill Date in Mobile Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillNumber == null || v.BillNumber == undefined || v.BillNumber == "") {
                            toastr.warning('Please input Bill Number in Mobile Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillAmount == null || v.BillAmount == undefined || v.BillAmount == "" || parseFloat(v.BillAmount) == 0) {
                            toastr.warning('Please input Bill Amount in Mobile Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        // for mobile duplicate bill number with month 
                        if (vm.CheckDuplicatesEntries())
                            return isValidate = false;

                        //if (v.Glcode == null || v.Glcode == undefined || v.Glcode == "" || parseFloat(v.Glcode) == 0) {
                        //    toastr.warning('Please invalid GLCode of Mobile Reimbursement', 'SEZ');
                        //    return isValidate;
                        //}
                    }
                });

                if (!isValidate) {
                    return isValidate;
                }

                var isValidate = true;
                if ($scope.MobileReimbursement != null && $scope.MobileReimbursement != undefined && $scope.MobileReimbursement.length > 0) {
                    var seenDuplicate = false;
                    var isValidate = true;
                    var nObject = [];
                    $scope.MobileReimbursement.map(function (upperItem) {
                        angular.forEach(nObject, function (lowerItem) {
                            if (upperItem.BillNumber != null && upperItem.BillNumber != undefined && upperItem.BillNumber != null && upperItem.BillNumber != undefined) {
                                if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") != 'notapplicable') {
                                    if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") === lowerItem.BillNumber.toLowerCase().replace(/ /g, "")) {
                                        seenDuplicate = true;
                                    }
                                }
                            }
                        });
                        nObject.push(upperItem);
                    });

                    if (!$scope.IsMobConfirm) {
                        if (($scope.MobileReimbursement.filter(function (res) { return res.IsRequestForExcess == true }).length) > 0) {
                            vm.ConfirmMsg = "Do you want to send this request for HOD approval?";
                        } else {
                            vm.ConfirmMsg = "Your amount will be process as per your eligibility without HOD approval. Are you sure to submit the request without HOD approval?";
                        }
                        $('#ConfirmationModal').modal('show');
                        return isValidate = false;
                    }

                    if (seenDuplicate) {
                        toastr.warning("You are not allow to submit with duplicate Bill Number in Mobile Reimbursement", "Warning");
                        return isValidate = false;
                    }
                }

                if (!isValidate) {
                    return isValidate;
                }

                var isValidate = true;
                if ($scope.MobileReimbursement != null && $scope.MobileReimbursement != undefined && $scope.MobileReimbursement.length > 0) {
                    var seenDuplicate = false;
                    var isValidate = true;
                    var nObject = [];
                    $scope.MobileReimbursement.map(function (upperItem) {
                        angular.forEach(nObject, function (lowerItem) {
                            if (upperItem.MobileNo != null && upperItem.MobileNo != undefined && upperItem.MobileNo != null && upperItem.MobileNo != undefined && 
                                upperItem.Month != null && upperItem.Month != undefined && upperItem.Month != null && upperItem.Month != undefined && 
                                upperItem.Year != null && upperItem.Year != undefined && upperItem.Year != null && upperItem.Year != undefined) {
                               
                                if (upperItem.MobileNo.toLowerCase().replace(/ /g, "") === lowerItem.MobileNo.toLowerCase().replace(/ /g, "") && 
                                    upperItem.Month.toLowerCase().replace(/ /g, "") === lowerItem.Month.toLowerCase().replace(/ /g, "") && 
                                    upperItem.Year.toLowerCase().replace(/ /g, "") === lowerItem.Year.toLowerCase().replace(/ /g, "")) {
                                    seenDuplicate = true;
                                }
                            }
                        });
                        nObject.push(upperItem);
                    });

                    if (seenDuplicate) {
                        toastr.warning("You are not allow to submit with duplicate entery with same mobile number, month and year in Mobile Reimbursement", "Warning");
                        return isValidate = false;
                    }
                }

                if (!isValidate) {
                    return isValidate;
                }



                isValidate = true;
                angular.forEach($scope.ConveyanceReimbursement, function (v) {
                    iCount = iCount + 1;
                    if (isValidate) {

                        //v.FuelPricePerLitre = vm.Fuel_Price_Litre_INR_Km;

                        //if (v.FuelPricePerLitre == null || v.FuelPricePerLitre == undefined || v.FuelPricePerLitre == "" || parseFloat(v.FuelPricePerLitre) == 0) {
                        //    toastr.warning('Please input Fuel Price / Litre in Conveyance Reimbursement', 'SEZ');
                        //    return isValidate = false;
                        //}

                        if (v.JourneyDate == null || v.JourneyDate == undefined || v.JourneyDate == "") {
                            toastr.warning('Please select Journey Date in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }


                        if (v.VehicleReimTypeId == 2 && (v.BillNumber == null || v.BillNumber == undefined || v.BillNumber == "")) {
                            toastr.warning('Please input Bill Number in Conveyance Reimbursement for Vehicle Type Cab', 'SEZ');
                            return isValidate = false;
                        }


                        //if (v.BillNumber == null || v.BillNumber == undefined || v.BillNumber == "") {

                        //}

                        if (v.VehicleReimTypeId == null ||
                            v.VehicleReimTypeId == undefined ||
                            v.VehicleReimTypeId == "") {
                            toastr.warning('Please select Vehile Type in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.DistanceInKm == null || v.DistanceInKm == undefined || v.DistanceInKm == "" || parseFloat(v.DistanceInKm) == 0) {
                            toastr.warning('Please input Distance(Kms) in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.FirstDestination == null || v.FirstDestination == undefined || v.FirstDestination == "") {
                            toastr.warning('Please input First Destination in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.EndDestination == null || v.EndDestination == undefined || v.EndDestination == "") {
                            toastr.warning('Please input End Destination in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillAmount == null || v.BillAmount == undefined || v.BillAmount == "" || parseFloat(v.BillAmount) == 0) {
                            toastr.warning('Please input Bill Amount in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        //if (v.Glcode == null || v.Glcode == undefined || v.Glcode == "" || parseFloat(v.Glcode) == 0) {
                        //    toastr.warning('Please invalid GLCode of Conveyance Reimbursement', 'SEZ');
                        //    return isValidate;
                        //}
                    }
                });

                if (!isValidate) {
                    return isValidate;
                }


                if ($scope.ConveyanceReimbursement != null && $scope.ConveyanceReimbursement != undefined && $scope.ConveyanceReimbursement.length > 0) {
                    var seenDuplicate = false;
                    var isValidate = true;
                    var nObject = [];
                    $scope.ConveyanceReimbursement.map(function (upperItem) {
                        angular.forEach(nObject, function (lowerItem) {
                            if (upperItem.BillNumber != null && upperItem.BillNumber != undefined && upperItem.BillNumber != null && upperItem.BillNumber != undefined) {
                                if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") != 'notapplicable') {
                                    if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") === lowerItem.BillNumber.toLowerCase().replace(/ /g, "")) {
                                        seenDuplicate = true;
                                    }
                                }
                            }
                        });
                        nObject.push(upperItem);
                    });

                    if (seenDuplicate) {
                        toastr.warning("You are not allow to submit with duplicate Bill Number in Conveyance Reimbursement", "Warning");
                        return isValidate = false;
                    }
                }

                if (!isValidate) {
                    return isValidate;
                }


                isValidate = true;
                angular.forEach($scope.OtherReimbursement, function (v) {
                    iCount = iCount + 1;
                    if (isValidate) {

                        if (v.VehicleReimTypeId == null ||
                            v.VehicleReimTypeId == undefined ||
                            v.VehicleReimTypeId == "") {
                            toastr.warning('Please select Reimburse Type in Other Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillDate == null || v.BillDate == undefined || v.BillDate == "") {
                            toastr.warning('Please select Bill Date in Other Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillNumber == null || v.BillNumber == undefined || v.BillNumber == "") {
                            toastr.warning('Please input Bill Number in Other Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.VendorName == null || v.VendorName == undefined || v.VendorName == "") {
                            toastr.warning('Please input Vendor Name in Other Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        if (v.BillAmount == null || v.BillAmount == undefined || v.BillAmount == "" || parseFloat(v.BillAmount) == 0) {
                            toastr.warning('Please input Bill Amount in Other Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

                        //if (v.Glcode == null || v.Glcode == undefined || v.Glcode == "" || parseFloat(v.Glcode) == 0) {
                        //    toastr.warning('Please invalid GLCode of Other Reimbursement', 'SEZ');
                        //    return isValidate;
                        //}
                    }
                });

                if (!isValidate) {
                    return isValidate;
                }


                if ($scope.OtherReimbursement != null && $scope.OtherReimbursement != undefined && $scope.OtherReimbursement.length > 0) {
                    var seenDuplicate = false;
                    var isValidate = true;
                    var nObject = [];
                    $scope.OtherReimbursement.map(function (upperItem) {
                        angular.forEach(nObject, function (lowerItem) {
                            if (upperItem.BillNumber != null && upperItem.BillNumber != undefined && upperItem.BillNumber != null && upperItem.BillNumber != undefined) {
                                if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") != 'notapplicable') {
                                    if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") === lowerItem.BillNumber.toLowerCase().replace(/ /g, "")) {
                                        seenDuplicate = true;
                                    }
                                }
                            }
                        });
                        nObject.push(upperItem);
                    });

                    if (seenDuplicate) {
                        toastr.warning("You are not allow to submit with duplicate Bill Number in Other Reimbursement", "Warning");
                        return isValidate = false;
                    }
                }

                if (!isValidate) {
                    return isValidate;
                }


                if (iCount == 0) {
                    toastr.warning('Please fill data for the Reimbursement.', 'SEZ');
                    return isValidate = false;
                }

                if (vm.IsDeclaretionAccepted == null || vm.IsDeclaretionAccepted == undefined || vm.IsDeclaretionAccepted == false) {
                    toastr.warning('Please accept declaration by checking below checkbox to submit Reimbursement.', 'SEZ');
                    return isValidate = false;
                }

                return isValidate;
            }


            vm.CheckDuplicatesEntries = function () {

                if ($scope.MobileReimbursement != null && $scope.MobileReimbursement != undefined && $scope.MobileReimbursement.length > 0) {
                    var seenDuplicate = false;
                    var WarningMsg = "";
                    var nObject = [];
                    $scope.MobileReimbursement.map(function (upperItem) {
                        angular.forEach(nObject, function (lowerItem) {
                            if (upperItem.BillNumber != null && upperItem.BillNumber != undefined && upperItem.BillNumber != null && upperItem.BillNumber != undefined) {
                                if (upperItem.BillNumber.toLowerCase().replace(/ /g, "") === lowerItem.BillNumber.toLowerCase().replace(/ /g, "")) {
                                    seenDuplicate = true;
                                    WarningMsg = "You are not allowed submit with duplicate Bill Number";
                                }
                            }
                            console.log(vm.getDateMonthFormat(upperItem.BillDate));
                            console.log(vm.getDateMonthFormat(lowerItem.BillDate));
                            if(vm.getDateMonthFormat(upperItem.BillDate)==vm.getDateMonthFormat(lowerItem.BillDate))
                            {
                                seenDuplicate = true;
                                WarningMsg = "You are not allowed to submit multiple bills within same month.";
                            }
                        });

                        nObject.push(upperItem);
                    });

                    if (seenDuplicate) {
                        toastr.warning(WarningMsg, "Warning");
                    }
                    return seenDuplicate;
                }
                else {
                    return false;
                }
            }

            vm.SubmitMobRequest = function () {
                $scope.IsMobConfirm = true;
                $('#ConfirmationModal').modal('hide');
                vm.submitReimbursement();
            };

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
                $(".modal-backdrop").css('display', 'none');
            }

        vm.submitReimbursement = function () {
            debugger;
                var _ExpRModel = vm.SAPEmployeeDetails;
                _ExpRModel.RequestId = "";

                _ExpRModel.CurrentUserDomainId = $window.sessionStorage.getItem("DomainId");
                _ExpRModel.CurrentUserName = $window.sessionStorage.getItem("UserName");
                _ExpRModel.CurrentUserEmailId = $window.sessionStorage.getItem("Email");
                _ExpRModel.CurrentUserEmpCode = $window.sessionStorage.getItem("EmpCode");
                _ExpRModel.CurrentUserEmpCode = vm.InitiatorEmpNo;
                _ExpRModel.InitiatorEmpCode = vm.InitiatorEmpNo;
                _ExpRModel.CompanyName = vm.nameofcompanycode;

                if (ValidateMe()) {
                    if ($scope.MobileReimbursement.length != 0) {
                        angular.forEach($scope.MobileReimbursement, function (v) {
                            v.BillDate = $filter('date')(v.BillDate, 'dd-MMM-yyyy');
                        });
                    }
                    if ($scope.ConveyanceReimbursement.length != 0) {
                        angular.forEach($scope.ConveyanceReimbursement, function (v) {
                            v.JourneyDate = $filter('date')(v.JourneyDate, 'dd-MMM-yyyy');
                        });
                    }
                    if ($scope.OtherReimbursement.length != 0) {
                        angular.forEach($scope.OtherReimbursement, function (v) {
                            v.BillDate = $filter('date')(v.BillDate, 'dd-MMM-yyyy');
                        });
                    }

                    _ExpRModel.lstMobileReimbursement = $scope.MobileReimbursement;
                    _ExpRModel.lstConveyanceReimbursement = $scope.ConveyanceReimbursement;
                    _ExpRModel.lstOtherReimbursement = $scope.OtherReimbursement;

                    api_service.SubmitRIMByIni(_ExpRModel).success(function (data) {
                        console.log("data:-", data);
                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            toastr.success('Reimbursement submitted successfully.', 'SEZ');
                            $state.go('Instance/index');
                        }
                        else {
                            //toastr.error('Reimbursement not submitted please try again.', 'SEZ');
                            if (data != null && data != undefined && data.sMessage != null && data.sMessage != undefined) {
                                var message = data.sMessage;
                                toastr.warning(message, 'SEZ');
                            }
                            else {
                                toastr.error('Reimbursement not submitted please try again.', 'SEZ');
                            }
                        }
                    })
                }
            };

            // get SAPEmployee data
            vm.getSAPEmployeeDetails = function (sEmailId) {
                vm.sumbmissionDate = new Date();
                vm.sumbmissionDate = vm.getDateProperFormat(vm.sumbmissionDate);
                vm.input = {
                    InitiaterEmail: sEmailId,
                    DomainId: '',
                    RequestType: 'INIT'
                }

                api_service.GetEmployeeDetails(vm.input).success(function (data) {
                    console.log(data);
                    if (data != null) {
                        vm.SAPEmployeeDetails = data;
                        vm.InitiatorEmpNo = data.EMPLOYEENUMBER;
                        vm.companyCode = data.COMPANYCODE;
                        vm.nameofcompanycode = data.COMPANYNAME;
                        vm.nameoflocation = data.EMPLOCATION;
                        vm.department = data.DEPARTMENT;
                        vm.empName = data.EMPNAME;
                        vm.companyCodeAndName = data.COMPANYCODE + "-" + data.COMPANYNAME;
                        vm.Age = data.Age;
                        vm.Gender = data.GENDER;
                        vm.DomainId = data.DOMAINID;
                        vm.EmailId = angular.lowercase(data.EMAILID);
                        vm.CostCenter = data.COSTCENTER;
                        vm.Grade = data.GRADE;
                        vm.input =
                            {
                                'EmpCode': data.EMPLOYEENUMBER,
                                'SDate': vm.sumbmissionDate,
                                'RequestType': vm.requestType
                            };

                        vm.GetMobileExpenseLimit();
                        vm.GetFuelReimbursementRate();
                        //vm.GetEmployeeReportingLine();
                    }
                    else {
                        toastr.warning('User info not found.', 'SEZ');
                    }
                })
            };

            vm.GetEmployeeReportingLine = function () {
                $scope.EmployeeReportingLine = null;
                if (vm.InitiatorEmpNo != null && vm.InitiatorEmpNo != undefined) {
                    api_service.getEmployeeReportingLine(vm.InitiatorEmpNo).success(function (data) {
                        if (data.length > 0 && data.length > 0) {
                            $scope.EmployeeReportingLine = data;
                        }
                        else {
                            toastr.warning('Employee Reporting Line info not found.', 'SEZ');
                        }
                    })
                }
                else {
                    //invalid initiator info...
                }
            }

            vm.GetVehicleRemisType = function () {
                api_service.getVehicleRemisType().success(function (data) {

                    // $scope.MobileReimbursement_Glcode = "";
                    if (data.length > 0) {
                        $scope.VRType = data;

                        //angular.forEach(data, function (v) {
                        //    if (v.SubType != null && v.SubType != undefined && v.SubType == "MOBR") {
                        //        console.log("v:-", v);
                        //        $scope.MobileReimbursement_Glcode = v.Id;
                        //        console.log("$scope.MobileReimbursement_Glcode:-", $scope.MobileReimbursement_Glcode);
                        //    }
                        //});
                    }
                    else {
                        toastr.warning('Reimbursement Type info not found.', 'SEZ');
                    }
                })
            }


            $scope.CalculateTotal = function ($event, sValue, _TabName) {
                var _total = 0;

                if (_TabName == 'MOBR') {
                    angular.forEach($scope.MobileReimbursement, function (v) {
                        //if (v.BillAmount != null && v.BillAmount != undefined) {
                        if (v.BillAmount) {
                            _total += parseFloat(v.BillAmount);
                            //geting and checking Axceed Amount
                            var RentUsageTotal = ($scope.MobileReimbursement.Rent + $scope.MobileReimbursement.Usage);

                            if (v.BillAmount > RentUsageTotal) {
                                v.AxceedAmount = (v.BillAmount - RentUsageTotal)
                            }
                            else {
                                v.AxceedAmount = 0;
                                v.IsRequestForExcess = false
                            }

                        }
                    });

                    if (_total > 0) { $scope.IsShowMobilePanelFooter = true; } else { $scope.IsShowMobilePanelFooter = false; }
                    $scope.MobileReimbursement_Amount_Total = _total;
                }
                else if (_TabName == 'CONR') {
                    angular.forEach($scope.ConveyanceReimbursement, function (v) {
                        //if (v.BillAmount != null && v.BillAmount != undefined) {
                        if (v.BillAmount) {
                            _total += parseFloat(v.BillAmount);
                        }
                    });
                    $scope.ConveyanceReimbursement_Amount_Total = _total;

                    if (_total > 0) { $scope.IsShowConveyancePanelFooter = true; }
                    else { $scope.IsShowConveyancePanelFooter = false; }
                }
                else if (_TabName == 'OTHR') {
                    angular.forEach($scope.OtherReimbursement, function (v) {
                        //if (v.BillAmount != null && v.BillAmount != undefined) {
                        if (v.BillAmount) {
                            _total += parseFloat(v.BillAmount);
                        }
                    });
                    $scope.OtherReimbursement_Amount_Total = _total;
                    if (_total > 0) { $scope.IsShowOtherPanelFooter = true; } else { $scope.IsShowOtherPanelFooter = false; }
                }

                $scope.Grand_Amount_Total = $scope.MobileReimbursement_Amount_Total +
                                          $scope.ConveyanceReimbursement_Amount_Total +
                                          $scope.OtherReimbursement_Amount_Total;
                return _total;
            }


            vm.GetMobileExpenseLimit = function () {
                if (vm.InitiatorEmpNo != null && vm.InitiatorEmpNo != undefined) {
                    api_service.getMobileExpenseLimit(vm.InitiatorEmpNo).success(function (data) {
                        if (data != null && data != undefined && data.IsSuccess == "success") {
                            $scope.EmployeeMobileExpenseLimit = data;
                            //$scope.IsShowMobilePanel = true;
                            $scope.IsMobPanel = true;
                            $scope.MobileReimbursement.MobileNo = data.MobileNo;
                            $scope.MobileReimbursement.ServiceProvider = data.ServiceProvider;
                            $scope.MobileReimbursement.Rent = data.Rent;
                            $scope.MobileReimbursement.Usage = data.Usage;
                        }
                        else {
                            $scope.EmployeeMobileExpenseLimit = null;
                            $scope.IsShowMobilePanel = false;
                        }
                    });
                }
                else { $scope.EmployeeMobileExpenseLimit = null; $scope.IsShowMobilePanel = false; }
            }

            vm.hideShowRem = function (value) {
                if (value == "MOB") {
                    $scope.IsShowMobilePanel = true;
                    $scope.IsShowConVeyancePanel = false;
                    $scope.IsShowOtherPanel = false;
                    $scope.OtherReimbursement = [];
                    $scope.ConveyanceReimbursement = [];
                }
                else {
                    $scope.IsShowMobilePanel = false;
                    $scope.IsShowConVeyancePanel = true;
                    $scope.IsShowOtherPanel = true;
                }
            }

            vm.GetFuelReimbursementRate = function () {
                api_service.getFuelReimbursementRate().success(function (data) {
                    if (data != null && data != undefined && data.length > 0 && data[0].IsSuccess == "success") {
                        $scope.FuelReimbursementRate = data;
                    }
                    else {
                        $scope.FuelReimbursementRate = null;
                    }
                });
            }

            vm.getDateMonthFormat = function (billDate) {
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                intmonth = billDate.getMonth();
                intmonth += 1;
                if (intmonth < 10) {
                    month = "0" + intmonth;
                } else {
                    month = intmonth;
                }
                year = billDate.getFullYear();

                formatedDate = month + "-" + year;
                return formatedDate;
            }


            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetVehicleRemisType();
                    //getFuelReimbursementRate
                    vm.getSAPEmployeeDetails(sEmailId);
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