(function () {
    angular.module('app').controller('SalaryReimbursement', [
        '$scope', '$uibModal', '$filter', '$state', 'SalaryReimbursementService', '$window', '$q', function ($scope, $uibModal, $filter, $state, salaryReimbursementService, $window, $q) {
            var vm = this;

            vm.InitiatorDisable = false;
            vm.requestType = "INIT";
            $scope.maxlength = 10;
            vm.duplicateReimTypes = "";

            $scope.medicalBilltotal = 0;
            $scope.teleBilltotal = 0;
            $scope.fuelBilltotal = 0;
            $scope.driverBilltotal = 0;
            $scope.ltaBilltotal = 0;
            $scope.OtherltaBilltotal = 0;
            $scope.grandtotal = 0;

            // temp array
            $scope.MedBillinfo = {};
            $scope.TelephoneBillinfoData = {};
            $scope.fuelBillData = {};
            $scope.driverBill = {};
            $scope.ltaBill = {};
            $scope.ltafamily = {};
            // as per new model 
            $scope.SalaryReimbursementC = {};
            $scope.SalaryReimbursementC.CommonBills = [];
            $scope.SalaryReimbursementC.TravelMemberDetails = [];
            $scope.SalaryReimbursementC.TravelReimburse = [];
            $scope.SalaryReimbursementC.OtherLTA = [];
            // Temp array
            $scope.CommonBillsMed = [];
            $scope.CommonBillsTel = [];
            $scope.CommonBillsFuel = [];
            $scope.CommonBillsDriver = [];
            $scope.CommonBillsTravel = [];
            $scope.CommonBillsLTAOther = [];

            $scope.CommonBillsLtaFamily = [];
            $scope.isRecordAddedMedical = true;
            $scope.isRecordAddedTele = true;
            $scope.isRecordAddedFuel = true;
            $scope.isRecordAddedDriver = true;
            $scope.isRecordAddedTravelling = true;
            $scope.isRecordAddedPlaces = true;
            $scope.isRecordOtherLTA = true;
            // sap related object
            vm.SAPEmployeeDetails = {};

            //report object declaration
            vm.sapMedicalMonthlyData = {};
            vm.sapTelephoneMonthlyData = {};
            vm.sapFuelMonthlyData = {};
            vm.sapDriverMonthlyData = {};
            vm.sapTravelMonthlyData = {};

            vm.medicalChar = "M";
            vm.telephoneChar = "T";
            vm.fuelChar = "A";
            vm.travelChar = "L";
            vm.driverChar = "B";

            vm.telephoneTypeData = [];
            vm.fuelTypeData = [];
            vm.modeTypeData = [];
            vm.classTypeData = [];

            vm.validMessage = '';

            vm.showMedical = false;
            vm.showTelephone = false;
            vm.showFuel = false;
            vm.showDriver = false;
            vm.showLTA = false;
            vm.IsTravelling = true;
            vm.showMessage = false;
            vm.otherRem = true;
            vm.LTARem = false;

            var myDate = new Date();
            var year = myDate.getFullYear();
            if (myDate.getMonth() < 3) {
                year = year - 1;
            }

            $scope.open = function ($event, dt) {
                $event.preventDefault();
                $event.stopPropagation();
                dt.MedicalDetails.BillDate.isopen = true;
            };

            vm.telephoneTypeData = [{ id: 'Broadband', name: 'Broadband' }, { id: 'Landline', name: 'Landline' }, { id: 'Mobile(only postpaid)', name: 'Mobile(only postpaid)' }]

            vm.fuelTypeData = [{ id: 'Fuel', name: 'Fuel' }, { id: 'Insurance', name: 'Insurance' }, { id: 'Maintenance', name: 'Maintenance' }];

            vm.modeTypeData = [{ id: 'Air', name: 'Air' }, { id: 'Railway', name: 'Railway' }, { id: 'Bus', name: 'Bus' }, { id: 'Cab', name: 'Cab' }];

            vm.LTAOtherTypeData = [{ id: 'Debit Card', name: 'Debit Card' }, { id: 'Credit Card', name: 'Credit Card' }, { id: 'UPI', name: 'UPI' }, { id: 'Internet Banking', name: 'Internet Banking' }];

            vm.classTypeData = [];

            vm.getClassType = function (travelmode) {
                var obj={};
                var classtype = [];
                var DocInfo="Tickets"
                if (travelmode == "Air") {
                    classtype = [{ id: 'Economy', name: 'Economy' }, { id: 'Bussiness', name: 'Bussiness' }];
                    DocInfo = "Boarding pass and tickets"
                }
                if (travelmode == "Railway")
                    classtype = [{ id: 'II AC', name: 'II AC' }, { id: 'III AC', name: 'III AC' }, { id: 'ACC', name: 'ACC' }, { id: 'Sleeper', name: 'Sleeper' }];
                if (travelmode == "Bus")
                    classtype = [{ id: 'AC', name: 'AC' }, { id: 'Non-AC', name: 'Non-AC' }];
                if (travelmode == "Cab") {
                    classtype = [{ id: 'AC', name: 'AC' }, { id: 'Non-AC', name: 'Non-AC' }];
                    DocInfo = "Tickets, payment receipt & toll parking"
                }
                obj.DocComment = DocInfo;
                obj.TravelMode = classtype;
                return obj;
            }

            vm.changeTravelMode = function (evt, obj, index) {
                var counter = -1;
                if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                    angular.forEach($scope.CommonBillsTravel, function (l) {
                        counter += 1;
                        if (counter == index) {
                            l.TravelClass = null;
                            var objInfo = vm.getClassType(obj.TravelMode)
                            vm.classTypeData[index] = objInfo.TravelMode;
                            l.DocDetails = objInfo.DocComment;
                        }
                    });
                }
            }

            vm.changeTravelClass = function (evt, obj, index) {
                if (obj.TravelClass == "Bussiness")
                    toastr.info("Travel with Business Class is not allowed for claiming the amount as tax exempt.", "Information-Sez");
            }

            $scope.postDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(year, 02, 16) },
                maxDate: { maxDate: new Date() }
            }

            $scope.LTApostDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(year, 00, 01) },
                maxDate: { maxDate: new Date() }
            }

            $scope.OtherLTApostDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(year, 09, 12) },
                maxDate: { maxDate: new Date(year+1,02,31) }
            }

            $scope.openDatePicker = function (item, $event, alternate) {

                $event.preventDefault();
                $event.stopPropagation();
                item.open = true;
                item.ISopen = false;
                item.ToDateFlag = false;

            };
            $scope.openDatePickerLtaTodate = function (item, $event, alternate) {
                $event.preventDefault();
                $event.stopPropagation();
                item.open = false;
                item.ToDateFlag = true;

            };

            $scope.openTripendDatePicker = function (item, $event, alternate) {
                $event.preventDefault();
                $event.stopPropagation();
                item.open = false;
                item.ISopen = true;
            }

            vm.checkDuplicateBill = function (commonBillObject, ReimbursementType) {
                var isDuplicate = false;
                var outerCounter = -1;
                var innerCounter = -1;
                angular.forEach(commonBillObject, function (m) {
                    outerCounter += 1;
                    innerCounter = -1;
                    angular.forEach(commonBillObject, function (c) {
                        innerCounter += 1;
                        if (!isDuplicate) {
                            if (outerCounter != innerCounter) {
                                if (ReimbursementType == "Medical") {
                                    if (m.BillDate.toDateString() == c.BillDate.toDateString() && m.BillNumber == c.BillNumber) {
                                        isDuplicate = true;
                                    }
                                }
                                if (ReimbursementType == "Telephone") {
                                    //if (vm.getDateMonthFormat(m.BillDate) == vm.getDateMonthFormat(c.BillDate) && m.SubType == c.SubType) {
                                    //    vm.duplicateTelReimTypes = "Telephone bill is already available for the month " + $filter('date')(m.BillDate, 'MMM-yyyy') + " and subtype " + m.SubType;
                                    //    isDuplicate = true;
                                    //} else if (vm.getDateMonthFormat(m.BillDate) == vm.getDateMonthFormat(c.BillDate)) {
                                    //    if (m.SubType == "Landline" && c.SubType == "Mobile(only postpaid)") {
                                    //        vm.duplicateTelReimTypes = "You can only apply ether mobile or telephone for the month " + $filter('date')(m.BillDate, 'MMM-yyyy');
                                    //        isDuplicate = true;
                                    //    }
                                    //} else {
                                    //    vm.duplicateTelReimTypes = null;
                                    //}
                                    if (m.BillDate.toDateString() == c.BillDate.toDateString() && m.BillNumber == c.BillNumber) {
                                        isDuplicate = true;
                                    }
                                }
                                if (ReimbursementType == "Fuel") {
                                    if (m.BillDate.toDateString() == c.BillDate.toDateString() && m.BillNumber == c.BillNumber) // && m.SubType == c.SubType removed sepearate lock on Fuel Type
                                    {
                                        isDuplicate = true;
                                    }
                                }
                                if (ReimbursementType == "Driver") {
                                    if (m.BillDate.toDateString() == c.BillDate.toDateString() && m.BillNumber == c.BillNumber) {
                                        isDuplicate = true;
                                    }
                                }
                            }
                        }
                    });
                });
                if (isDuplicate) {
                    return true;
                }
                return false;
            }

            vm.checkExistance = function (value) {
                if (vm.validMessage.indexOf(value) == -1) {
                    return false;
                }
                return true;
            }

            vm.IsDuplicateBillExists = function () {
                var isMedicalBillDuplicate = false;
                var isTelephoneBillDuplicate = false;
                var isFuelBillDuplicate = false;
                var isDriverBillDuplicate = false;
                vm.duplicateReimTypes = "";
                if ($scope.CommonBillsMed != undefined && $scope.CommonBillsMed != null && $scope.CommonBillsMed.length > 0) {
                    isMedicalBillDuplicate = vm.checkDuplicateBill($scope.CommonBillsMed, "Medical");
                }
                if ($scope.CommonBillsTel != undefined && $scope.CommonBillsTel != null && $scope.CommonBillsTel.length > 0) {
                    isTelephoneBillDuplicate = vm.checkDuplicateBill($scope.CommonBillsTel, "Telephone");
                }
                if ($scope.CommonBillsFuel != undefined && $scope.CommonBillsFuel != null && $scope.CommonBillsFuel.length > 0) {
                    isFuelBillDuplicate = vm.checkDuplicateBill($scope.CommonBillsFuel, "Fuel");
                }
                if ($scope.CommonBillsDriver != undefined && $scope.CommonBillsDriver != null && $scope.CommonBillsDriver.length > 0) {
                    isDriverBillDuplicate = vm.checkDuplicateBill($scope.CommonBillsDriver, "Driver");
                }

                if (isMedicalBillDuplicate || isTelephoneBillDuplicate || isFuelBillDuplicate || isDriverBillDuplicate) {
                    if (isMedicalBillDuplicate) {
                        if (vm.duplicateReimTypes == "") {
                            vm.duplicateReimTypes = "Medical Reimbursement";
                        }
                        else {
                            vm.duplicateReimTypes = vm.duplicateReimTypes + ", Medical Reimbursement";
                        }
                    }
                    if (isTelephoneBillDuplicate) {
                        if (vm.duplicateReimTypes == "") {
                            vm.duplicateReimTypes = "Telephone Reimbursement";
                        }
                        else {
                            vm.duplicateReimTypes = vm.duplicateReimTypes + ", Telephone Reimbursement";
                        }
                    }
                    if (isFuelBillDuplicate) {
                        if (vm.duplicateReimTypes == "") {
                            vm.duplicateReimTypes = "Fuel Reimbursement";
                        }
                        else {
                            vm.duplicateReimTypes = vm.duplicateReimTypes + ", Fuel Reimbursement";
                        }
                    }
                    if (isDriverBillDuplicate) {
                        if (vm.duplicateReimTypes == "") {
                            vm.duplicateReimTypes = "Driver Reimbursement";
                        }
                        else {
                            vm.duplicateReimTypes = vm.duplicateReimTypes + ", Driver Reimbursement";
                        }
                    }
                    return true;
                }

                return false;


            }

            vm.isModelValid = function () {
                vm.validMessage = '';
                if (($scope.CommonBillsMed == undefined || $scope.CommonBillsMed == null || $scope.CommonBillsMed.length == 0) &&
                    ($scope.CommonBillsTel == undefined || $scope.CommonBillsTel == null || $scope.CommonBillsTel.length == 0) &&
                    ($scope.CommonBillsFuel == undefined || $scope.CommonBillsFuel == null || $scope.CommonBillsFuel.length == 0) &&
                    ($scope.CommonBillsDriver == undefined || $scope.CommonBillsDriver == null || $scope.CommonBillsDriver.length == 0) &&
                    ($scope.CommonBillsTravel == undefined || $scope.CommonBillsTravel == null || $scope.CommonBillsTravel.length == 0) && 
                    ($scope.CommonBillsLTAOther == undefined || $scope.CommonBillsLTAOther==null || $scope.CommonBillsLTAOther.length==0))  {
                    vm.validMessage = 'Medical, Telephone, Fuel, Driver, LTA'
                }
                if ($scope.CommonBillsMed != undefined && $scope.CommonBillsMed != null && $scope.CommonBillsMed.length > 0) {
                    angular.forEach($scope.CommonBillsMed, function (m) {
                        if ((m.BillDate == undefined || m.BillDate == null || m.BillDate == "") ||
                            (m.BillNumber == undefined || m.BillNumber == null || m.BillNumber == "") ||
                            (m.VendorName == undefined || m.VendorName == null || m.VendorName == "") ||
                            (m.SubType == undefined || m.SubType == null || m.SubType == "") ||
                            (m.BillAmount == undefined || m.BillAmount == null || m.BillAmount == "")) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'Medical'
                            }
                            else {
                                if (!vm.checkExistance('Medical')) {
                                    vm.validMessage = vm.validMessage + ', Medical'
                                }
                            }
                        }
                    });
                }
                if ($scope.CommonBillsTel != undefined && $scope.CommonBillsTel != null && $scope.CommonBillsTel.length > 0) {
                    angular.forEach($scope.CommonBillsTel, function (t) {
                        if ((t.BillDate == undefined || t.BillDate == null || t.BillDate == "") ||
                           (t.BillNumber == undefined || t.BillNumber == null || t.BillNumber == "") ||
                           (t.VendorName == undefined || t.VendorName == null || t.VendorName == "") ||
                           (t.TelephoneNo == undefined || t.TelephoneNo == null || t.TelephoneNo == "") ||
                           (t.SubType == undefined || t.SubType == null || t.SubType == "") ||
                            (t.BillAmount == undefined || t.BillAmount == null)) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'Telephone'
                            }
                            else {
                                if (!vm.checkExistance('Telephone')) {
                                    vm.validMessage = vm.validMessage + ', Telephone'
                                }
                            }
                        }
                    });
                }
                if ($scope.CommonBillsFuel != undefined && $scope.CommonBillsFuel != null && $scope.CommonBillsFuel.length > 0) {
                    angular.forEach($scope.CommonBillsFuel, function (f) {
                        if ((f.BillDate == undefined || f.BillDate == null || f.BillDate == "") ||
                            (f.BillNumber == undefined || f.BillNumber == null || f.BillNumber == "") ||
                            (f.VendorName == undefined || f.VendorName == null || f.VendorName == "") ||
                            (f.VehicleNo == undefined || f.VehicleNo == null || f.VehicleNo == "") ||
                            (f.SubType == undefined || f.SubType == null || f.SubType == "") ||
                            (f.BillAmount == undefined || f.BillAmount == null || f.BillAmount == "")) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'Fuel'
                            }
                            else {
                                if (!vm.checkExistance('Fuel')) {
                                    vm.validMessage = vm.validMessage + ', Fuel'
                                }
                            }
                        }
                    });
                }
                if ($scope.CommonBillsDriver != undefined && $scope.CommonBillsDriver != null && $scope.CommonBillsDriver.length > 0) {
                    angular.forEach($scope.CommonBillsDriver, function (d) {
                        if ((d.BillDate == undefined || d.BillDate == null || d.BillDate == "") ||
                            (d.BillNumber == undefined || d.BillNumber == null || d.BillNumber == "") ||
                            (d.VendorName == undefined || d.VendorName == null || d.VendorName == "") ||
                            (d.BillAmount == undefined || d.BillAmount == null || d.BillAmount == "")) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'Driver'
                            }
                            else {
                                if (!vm.checkExistance('Driver')) {
                                    vm.validMessage = vm.validMessage + ', Driver'
                                }
                            }
                        }
                    });
                }

                if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                    var travelmember = vm.checkFamilyMemberCheckOrNot($scope.CommonBillsLtaFamily)
                    angular.forEach($scope.CommonBillsTravel, function (l) {
                        if ((l.PlaceFrom == undefined || l.PlaceFrom == null || l.PlaceFrom == "") ||
                            (l.PlaceTo == undefined || l.PlaceTo == null || l.PlaceTo == "") ||
                            (l.TravelMode == undefined || l.TravelMode == null || l.TravelMode == "") ||
                            (l.TravelClass == undefined || l.TravelClass == null || l.TravelClass == "") ||
                            (l.FromDate == undefined || l.FromDate == null || l.FromDate == "") ||
                            (l.ToDate == undefined || l.ToDate == null || l.ToDate == "") ||
                            (l.TripStartDate == undefined || l.TripStartDate == null || l.TripStartDate == "") ||
                            (l.TripEndDate == undefined || l.TripEndDate == null || l.TripEndDate == "") ||
                            (l.DocDetails == undefined || l.DocDetails == null || l.DocDetails == "") ||
                            (l.BillAmount == undefined || l.BillAmount == null || l.BillAmount == "")) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'LTA - Information'
                            }
                            else {
                                if (!vm.checkExistance('LTA - Information')) {
                                    vm.validMessage = vm.validMessage + ', LTA - Information'
                                }
                            }
                        }else if(travelmember.length == 0){
                            vm.validMessage = 'LTA - Dependent'
                        }
                    });
                }

                if ($scope.CommonBillsLTAOther != undefined && $scope.CommonBillsLTAOther != null && $scope.CommonBillsLTAOther.length > 0) {
                    var travelmember = vm.checkFamilyMemberCheckOrNot($scope.CommonBillsLtaFamily)
                    angular.forEach($scope.CommonBillsLTAOther, function (l) {
                        if ((l.InvoiceNo == undefined || l.InvoiceNo == null || l.InvoiceNo == "") ||
                            (l.InvoiceDate == undefined || l.InvoiceDate == null || l.InvoiceDate == "") ||
                            (l.VendorName == undefined || l.VendorName == null || l.VendorName == "") ||
                            (l.BaseAmount == undefined || l.BaseAmount == null || l.BaseAmount == "") ||
                            (l.GstAmount == undefined || l.GstAmount == null || l.GstAmount == "") ||
                            (l.PaymentMode == undefined || l.PaymentMode == null || l.PaymentMode == "") ||
                            (l.BillAmount == undefined || l.BillAmount == null || l.BillAmount == "")) {
                            if (vm.validMessage == '') {
                                vm.validMessage = 'Other than travelling - Information'
                            }
                            else {
                                if (!vm.checkExistance('Other than travelling - Information')) {
                                    vm.validMessage = vm.validMessage + ', Other than travelling - Information'
                                }
                            }
                        } else if (travelmember.length == 0) {
                            vm.validMessage = 'Other than travelling - Dependent'
                        }
                    });
                }

                if (vm.validMessage == '') {
                    return true;
                }
                else {
                    return false;
                }
            }
            vm.addLtaFamily = function () {
                $scope.isRecordAddedTravelling = false;
                var ObjectArray = {};
                ObjectArray.isSelected = true;
                ObjectArray.MemberName = '';
                ObjectArray.Relation = '';
                ObjectArray.Age = '';
                ObjectArray.Gender = '';
                $scope.CommonBillsLtaFamily.push(ObjectArray);
            }

            vm.addRow = function (isValid) {
                $scope.isRecordAddedMedical = false;
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.ReimburseType = vm.medicalChar;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.BillNumber = $scope.MedBillinfo.BillNumber;
                ObjectArray.BillDate = $scope.MedBillinfo.BillDate;
                ObjectArray.BillAmount = $scope.MedBillinfo.BillAmount;
                ObjectArray.DecAmount = vm.medDecAmt;
                ObjectArray.TelephoneNo = null;
                ObjectArray.VehicleNo = null;
                ObjectArray.VendorName = $scope.MedBillinfo.VendorName;
                ObjectArray.SubType = $scope.MedBillinfo.SubType;
                ObjectArray.ApprovedAmount = null;
                ObjectArray.Remarks = null;
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.isDelete = false;
                $scope.CommonBillsMed.push(ObjectArray);

                vm.calculategrandtotal();
            };

            vm.removeMedicalInfo = function (flagVal) {

                $scope.temp = [];
                if (flagVal == 1) {
                    angular.forEach($scope.CommonBillsMed, function (v) {

                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsMed = $scope.temp;

                    if ($scope.CommonBillsMed.length == 0) {
                        $scope.isRecordAddedMedical = true;
                        $scope.selectMedicalAll = false;
                    }
                }
                if (flagVal == 2) {

                    angular.forEach($scope.CommonBillsTel, function (v) {

                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsTel = $scope.temp;

                    if ($scope.CommonBillsTel.length == 0) {
                        $scope.isRecordAddedTele = true;
                        $scope.selecTeleAll = false;
                    }
                }
                if (flagVal == 3) {

                    angular.forEach($scope.CommonBillsFuel, function (v) {

                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsFuel = $scope.temp;

                    if ($scope.CommonBillsFuel.length == 0) {
                        $scope.isRecordAddedFuel = true;
                        $scope.selecFuelAll = false;
                    }
                }
                if (flagVal == 4) {

                    angular.forEach($scope.CommonBillsDriver, function (v) {

                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsDriver = $scope.temp;

                    if ($scope.CommonBillsDriver.length == 0) {
                        $scope.isRecordAddedDriver = true;
                        $scope.selecDriverAll = false;
                    }
                }
                if (flagVal == 5) {

                    angular.forEach($scope.CommonBillsTravel, function (v) {
                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsTravel = $scope.temp;

                    if ($scope.CommonBillsTravel.length == 0) {
                        $scope.isRecordAddedPlaces = true;
                        $scope.selecTravelAll = false;
                    }
                }
                if (flagVal == 6) {

                    angular.forEach($scope.CommonBillsLtaFamily, function (v) {
                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsLtaFamily = $scope.temp;

                    if ($scope.CommonBillsLtaFamily.length == 0) {
                        $scope.isRecordAddedTravelling = true;
                        $scope.selecTravelFamilyAll = false;
                    }
                }
                if (flagVal == 7) {

                    angular.forEach($scope.CommonBillsLTAOther, function (v) {
                        if (!v.isDelete) {
                            $scope.temp.push(v);
                        }
                    });
                    $scope.CommonBillsLTAOther = $scope.temp;

                    if ($scope.CommonBillsLTAOther.length == 0) {
                        $scope.isRecordAddedTravelling = true;
                        $scope.selecOtherTravelAll = false;
                    }
                }
                vm.calculategrandtotal();
            }

            vm.addTelephoneBill = function (isvalid) {
                $scope.isRecordAddedTele = false;
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.ReimburseType = vm.telephoneChar;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.BillNumber = $scope.TelephoneBillinfoData.BillNumber;
                ObjectArray.BillDate = $scope.TelephoneBillinfoData.BillDate;
                ObjectArray.BillAmount = $scope.TelephoneBillinfoData.BillAmount;
                ObjectArray.DecAmount = vm.teleDecAmt;
                ObjectArray.CumulativeDeclared = vm.teleCumulative;
                ObjectArray.TelephoneNo = $scope.TelephoneBillinfoData.TelephoneNo;
                ObjectArray.VehicleNo = null;
                ObjectArray.VendorName = $scope.TelephoneBillinfoData.VendorName;
                ObjectArray.SubType = $scope.TelephoneBillinfoData.SubType;
                ObjectArray.ApprovedAmount = null;
                ObjectArray.Remarks = null;
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.isDelete = false;
                $scope.CommonBillsTel.push(ObjectArray);

                $scope.TelephoneBillinfoData.BillDate = '';
                $scope.TelephoneBillinfoData.BillNumber = '';
                $scope.TelephoneBillinfoData.VendorName = '';
                $scope.TelephoneBillinfoData.TelephoneNo = '';
                $scope.TelephoneBillinfoData.SubType = '';
                $scope.TelephoneBillinfoData.BillAmount = '';
                vm.calculategrandtotal();
            };

            vm.fuelBillData = function (isvalid) {
                $scope.isRecordAddedFuel = false;
                //$scope.fuelinfo = {};
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.ReimburseType = vm.fuelChar;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.BillNumber = $scope.fuelBillData.BillNumber;
                ObjectArray.BillDate = $scope.fuelBillData.BillDate;
                ObjectArray.BillAmount = $scope.fuelBillData.BillAmount;
                ObjectArray.DecAmount = vm.fuelDecAmt;
                ObjectArray.CumulativeDeclared = vm.FuelCumulative;
                ObjectArray.TelephoneNo = null;
                ObjectArray.VehicleNo = $scope.fuelBillData.VehicleNo;
                ObjectArray.VendorName = $scope.fuelBillData.VendorName;
                ObjectArray.SubType = $scope.fuelBillData.SubType;
                ObjectArray.ApprovedAmount = null;
                ObjectArray.Remarks = null;
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.isDelete = false;
                $scope.CommonBillsFuel.push(ObjectArray);

                $scope.fuelBillData.BillDate = '';
                $scope.fuelBillData.VendorName = '';
                $scope.fuelBillData.VehicleNo = '';
                $scope.fuelBillData.SubType = '';
                $scope.fuelBillData.BillAmount = '';
                vm.calculategrandtotal();
            }

            vm.driverbilldataDetails = function () {
                $scope.isRecordAddedDriver = false;

                //$scope.driverinfo = {};
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.ReimburseType = vm.driverChar;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.BillNumber = $scope.driverBill.BillNumber;
                ObjectArray.BillDate = $scope.driverBill.BillDate;
                ObjectArray.BillAmount = $scope.driverBill.BillAmount;
                ObjectArray.DecAmount = vm.driverDecAmt;
                ObjectArray.CumulativeDeclared = vm.DiverCumulative;
                ObjectArray.TelephoneNo = null;
                ObjectArray.VehicleNo = null;
                ObjectArray.VendorName = $scope.driverBill.VendorName;
                ObjectArray.SubType = null;
                ObjectArray.ApprovedAmount = null;
                ObjectArray.Remarks = null;
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.isDelete = false;
                $scope.CommonBillsDriver.push(ObjectArray);

                $scope.driverBill.BilDate = '';
                $scope.driverBill.BillNumber = '';
                $scope.driverBill.VendorName = '';
                $scope.driverBill.BillAmount = '';

                vm.calculategrandtotal();

            }

            vm.checkFamilyMemberCheckOrNot = function (familydetails) {
                $scope.tempfamily = [];
                angular.forEach(familydetails, function (v) {
                    if (v.isSelected) {
                        $scope.tempfamily.push(v);
                    }
                });
                return $scope.tempfamily;
            }

            vm.ltaBillData = function (isValid) {
                if ($scope.tripstartdateval == undefined || $scope.tripstartdateval == "" || $scope.tripenddateval == undefined || $scope.tripenddateval == "") {
                    toastr.warning('Please select the trip start date and trip end date.', 'SEZ - Warning');
                    return false;
                }

                $scope.isRecordAddedPlaces = false;

                //$scope.travelinfo = {};
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.BillAmount = $scope.ltaBill.BillAmount;
                ObjectArray.DecAmount = vm.travelDecAmt;
                ObjectArray.CumulativeDeclared = vm.TravelCumulative;
                ObjectArray.DocDetails = $scope.ltaBill.DocDetails;
                ObjectArray.FromDate = $scope.ltaBill.FromDate;
                ObjectArray.ToDate = $scope.ltaBill.ToDate;
                ObjectArray.PlaceFrom = $scope.ltaBill.PlaceFrom;
                ObjectArray.PlaceTo = $scope.ltaBill.PlaceTo;
                ObjectArray.TravelClass = $scope.ltaBill.ClassofTravel;
                ObjectArray.TravelMode = $scope.ltaBill.ModeofTravel;
                ObjectArray.TripStartDate = $scope.tripstartdateval,
                ObjectArray.TripEndDate = $scope.tripenddateval,
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.ToDateFlag = false;
                $scope.CommonBillsTravel.push(ObjectArray);

                $scope.ltaBill.From = '';
                $scope.ltaBill.PlacesVisited = '';
                $scope.ltaBill.ModeofTravel = '';
                $scope.ltaBill.ClassofTravel = '';
                $scope.ltaBill.FromDate = '';
                $scope.ltaBill.ToDate = '';
                $scope.ltaBill.BillAmount = '';
                $scope.ltaBill.DocumentDetails = '';
                vm.calculategrandtotal();

            }

            vm.addLTAOtherBill = function (isvalid) {
                $scope.isRecordOtherLTA = false;
                var ObjectArray = {};
                ObjectArray.ReimbuseId = 0;
                ObjectArray.EmpNo = vm.InitiatorEmpNo;
                ObjectArray.CompanyCode = vm.companyCodeAndName;
                ObjectArray.DecAmount = vm.travelDecAmt;
                ObjectArray.CumulativeDeclared = vm.TravelCumulative;
                ObjectArray.InvoiceNo = '';
                ObjectArray.InvoiceDate = '';
                ObjectArray.VednorName = '';
                ObjectArray.BaseAmount = '';
                ObjectArray.GstAmount = '';
                ObjectArray.TotalInvAmt = '';
                ObjectArray.GstPercentage = '';
                ObjectArray.PaymentMode = '';
                ObjectArray.BillAmount = '';
                ObjectArray.CreatedBy = vm.DomainId;
                ObjectArray.ModifiedBy = vm.DomainId;
                ObjectArray.open = false;
                ObjectArray.ToDateFlag = false;
                $scope.CommonBillsLTAOther.push(ObjectArray);
                vm.calculategrandtotal();
            };

            vm.copySelectedRows = function (flagVal) {

                $scope.newTempList = [];
                if (flagVal == 1) {
                    $scope.selectMedicalAll = false;
                    angular.forEach($scope.CommonBillsMed, function (v) {
                        if (v.isDelete == true && v.isDelete != undefined) {
                            $scope.newTempList.push(v);
                        }
                    });

                    for (i = 0; i < $scope.newTempList.length; i++) {
                        var ObjectArray = {};
                        ObjectArray.ReimbuseId = 0;
                        ObjectArray.ReimburseType = vm.medicalChar;
                        ObjectArray.EmpNo = vm.InitiatorEmpNo;
                        ObjectArray.CompanyCode = vm.companyCodeAndName;
                        ObjectArray.BillNumber = $scope.newTempList[i].BillNumber;
                        ObjectArray.BillDate = $scope.newTempList[i].BillDate;
                        ObjectArray.BillAmount = $scope.newTempList[i].BillAmount;
                        ObjectArray.DecAmount = vm.medDecAmt;
                        ObjectArray.TelephoneNo = null;
                        ObjectArray.VehicleNo = null;
                        ObjectArray.VendorName = $scope.newTempList[i].VendorName;
                        ObjectArray.SubType = $scope.newTempList[i].SubType;
                        ObjectArray.ApprovedAmount = null;
                        ObjectArray.Remarks = false;
                        ObjectArray.CreatedBy = vm.DomainId;
                        ObjectArray.ModifiedBy = vm.DomainId;
                        ObjectArray.open = false;
                        ObjectArray.isDelete = false;
                        $scope.CommonBillsMed.push(ObjectArray);
                    }
                }
                if (flagVal == 2) {
                    $scope.selecTeleAll = false;
                    angular.forEach($scope.CommonBillsTel, function (v) {
                        
                        if (v.isDelete == true && v.isDelete != undefined) {
                            $scope.newTempList.push(v);
                        }
                    });

                    for (i = 0; i < $scope.newTempList.length; i++) {
                        var ObjectArray = {};
                        ObjectArray.ReimbuseId=0,
                        ObjectArray.ReimburseType=vm.telephoneChar,
                        ObjectArray.EmpNo = vm.InitiatorEmpNo,
                        ObjectArray.CompanyCode = vm.companyCodeAndName;
                        ObjectArray.BillNumber = $scope.newTempList[i].BillNumber,
                        ObjectArray.BillDate = $scope.newTempList[i].BillDate,
                        ObjectArray.BillAmount = $scope.newTempList[i].BillAmount,
                        ObjectArray.DecAmount = vm.teleDecAmt,
                        ObjectArray.TelephoneNo = $scope.newTempList[i].TelephoneNo,
                        ObjectArray.VehicleNo = null,
                        ObjectArray.VendorName = $scope.newTempList[i].VendorName,
                        ObjectArray.SubType = $scope.newTempList[i].SubType,
                        ObjectArray.ApprovedAmount = null,
                        ObjectArray.Remarks = null,
                        ObjectArray.CreatedBy = vm.DomainId,
                        ObjectArray.ModifiedBy = vm.DomainId,
                        ObjectArray.open = false,
                        ObjectArray.isDelete = false
                        $scope.CommonBillsTel.push(ObjectArray);
                    }
                }
                if (flagVal == 3) {
                    $scope.selecFuelAll = false;
                    angular.forEach($scope.CommonBillsFuel, function (v) {

                        if (v.isDelete == true && v.isDelete != undefined) {
                            $scope.newTempList.push(v);
                        }
                    });

                    for (i = 0; i < $scope.newTempList.length; i++) {
                        var ObjectArray = {};
                        ObjectArray.ReimbuseId = 0,
                        ObjectArray.ReimburseType = vm.fuelChar,
                        ObjectArray.EmpNo = vm.InitiatorEmpNo,
                        ObjectArray.CompanyCode = vm.companyCodeAndName;
                        ObjectArray.BillNumber = $scope.newTempList[i].BillNumber,
                        ObjectArray.BillDate = $scope.newTempList[i].BillDate,
                        ObjectArray.BillAmount = $scope.newTempList[i].BillAmount,
                        ObjectArray.DecAmount = vm.fuelDecAmt,
                        ObjectArray.TelephoneNo = null,
                        ObjectArray.VehicleNo = $scope.newTempList[i].VehicleNo,
                        ObjectArray.VendorName = $scope.newTempList[i].VendorName,
                        ObjectArray.SubType = $scope.newTempList[i].SubType,
                        ObjectArray.ApprovedAmount = null,
                        ObjectArray.Remarks = null,
                        ObjectArray.CreatedBy = vm.DomainId,
                        ObjectArray.ModifiedBy = vm.DomainId,
                        ObjectArray.open = false,
                        ObjectArray.isDelete = false
                        $scope.CommonBillsFuel.push(ObjectArray);
                    }
                }
                if (flagVal == 4) {
                    $scope.selecDriverAll = false;
                    angular.forEach($scope.CommonBillsDriver, function (v) {

                        if (v.isDelete == true && v.isDelete != undefined) {
                            $scope.newTempList.push(v);
                        }
                    });

                    for (i = 0; i < $scope.newTempList.length; i++) {
                        var ObjectArray = {};
                        ObjectArray.ReimbuseId = 0,
                        ObjectArray.ReimburseType = vm.driverChar,
                        ObjectArray.EmpNo = vm.InitiatorEmpNo,
                        ObjectArray.CompanyCode = vm.companyCodeAndName;
                        ObjectArray.BillNumber = $scope.newTempList[i].BillNumber,
                        ObjectArray.BillDate = $scope.newTempList[i].BillDate,
                        ObjectArray.BillAmount = $scope.newTempList[i].BillAmount,
                        ObjectArray.DecAmount = vm.driverDecAmt,
                        ObjectArray.TelephoneNo = null,
                        ObjectArray.VehicleNo = null,
                        ObjectArray.VendorName = $scope.newTempList[i].VendorName,
                        ObjectArray.SubType = null,
                        ObjectArray.ApprovedAmount = null,
                        ObjectArray.Remarks = null,
                        ObjectArray.CreatedBy = vm.DomainId,
                        ObjectArray.ModifiedBy = vm.DomainId,
                        ObjectArray.open = false,
                        ObjectArray.isDelete = false
                        $scope.CommonBillsDriver.push(ObjectArray);
                    }
                }
                if (flagVal == 5) {
                    $scope.selecTravelAll = false;
                    angular.forEach($scope.CommonBillsTravel, function (v) {

                        if (v.isDelete == true && v.isDelete != undefined) {
                            $scope.newTempList.push(v);
                        }
                    });

                    for (i = 0; i < $scope.newTempList.length; i++) {
                        vm.classTypeData[$scope.CommonBillsTravel.length] = vm.getClassType($scope.newTempList[i].TravelMode);
                        var ObjectArray = {};
                        ObjectArray.ReimbuseId = 0;
                        ObjectArray.EmpNo = vm.InitiatorEmpNo;
                        ObjectArray.CompanyCode = vm.companyCodeAndName;
                        ObjectArray.BillAmount = $scope.newTempList[i].BillAmount;
                        ObjectArray.DocDetails = $scope.newTempList[i].DocDetails;
                        ObjectArray.FromDate = $scope.newTempList[i].FromDate;
                        ObjectArray.ToDate = $scope.newTempList[i].ToDate;
                        ObjectArray.PlaceFrom = $scope.newTempList[i].PlaceFrom;
                        ObjectArray.PlaceTo = $scope.newTempList[i].PlaceTo;
                        ObjectArray.TravelMode = $scope.newTempList[i].TravelMode;
                        ObjectArray.TravelClass = $scope.newTempList[i].TravelClass;
                        ObjectArray.TripStartDate = $scope.tripstartdateval;
                        ObjectArray.TripEndDate = $scope.tripenddateval;
                        ObjectArray.DecAmount = vm.travelDecAmt;
                        ObjectArray.CreatedBy = vm.DomainId;
                        ObjectArray.ModifiedBy = vm.DomainId;
                        ObjectArray.isDelete = false;
                        $scope.CommonBillsTravel.push(ObjectArray);
                    }
                }
                vm.calculategrandtotal();
            };

            vm.calculategrandtotal = function () {
                $scope.medicalBilltotal = 0;
                $scope.teleBilltotal = 0;
                $scope.fuelBilltotal = 0;
                $scope.driverBilltotal = 0;
                $scope.ltaBilltotal = 0;
                $scope.OtherltaBilltotal = 0;
                if ($scope.CommonBillsMed != null) {
                    for (var i = 0; i < $scope.CommonBillsMed.length; i++) {
                        var tempAmountval = $scope.CommonBillsMed[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.medicalBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }

                if ($scope.CommonBillsTel != undefined &&
                    $scope.CommonBillsTel != null) {

                    for (var i = 0; i < $scope.CommonBillsTel.length; i++) {
                        var tempAmountval = $scope.CommonBillsTel[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.teleBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }


                if ($scope.CommonBillsFuel != null &&
                   $scope.CommonBillsFuel != undefined) {
                    for (var i = 0; i < $scope.CommonBillsFuel.length; i++) {
                        var tempAmountval = $scope.CommonBillsFuel[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.fuelBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }

                if ($scope.CommonBillsDriver != null &&
                   $scope.CommonBillsDriver != undefined) {
                    for (var i = 0; i < $scope.CommonBillsDriver.length; i++) {
                        var tempAmountval = $scope.CommonBillsDriver[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.driverBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }
                if ($scope.CommonBillsTravel != null &&
                   $scope.CommonBillsTravel != undefined) {
                    for (var i = 0; i < $scope.CommonBillsTravel.length; i++) {
                        var tempAmountval = $scope.CommonBillsTravel[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.ltaBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }
                if ($scope.CommonBillsLTAOther != null && $scope.CommonBillsLTAOther != undefined) {
                    for (var i = 0; i < $scope.CommonBillsLTAOther.length; i++) {
                        var tempAmountval = $scope.CommonBillsLTAOther[i];
                        if (tempAmountval.BillAmount != null && tempAmountval.BillAmount != undefined && tempAmountval.BillAmount != "") {
                            $scope.OtherltaBilltotal += parseFloat(tempAmountval.BillAmount);
                        }
                    }
                }

                $scope.grandtotal = parseFloat($scope.medicalBilltotal) + parseFloat($scope.teleBilltotal) + parseFloat($scope.fuelBilltotal) + parseFloat($scope.driverBilltotal) + parseFloat($scope.ltaBilltotal) + parseFloat($scope.OtherltaBilltotal);

            }

            vm.remove = function () {
                $scope.newDataList = [];
                angular.forEach($scope.BillinfoData, function (v) {

                    if (!v.isDelete) {
                        $scope.newDataList.push(v);
                    }
                });
                $scope.BillinfoData = $scope.newDataList;
            };
            $scope.flag = "";

            vm.validateFields = function () {
                $scope.flag = true;
                if ($scope.MedBillinfo.BilDate == undefined || $scope.MedBillinfo.BilDate == '') {
                    $scope.flag = false;
                }

                if ($scope.MedBillinfo.BillNumber == undefined || $scope.MedBillinfo.BillNumber == '') {

                    $scope.flag = false;
                }
                if ($scope.MedBillinfo.Detials == undefined || $scope.MedBillinfo.Detials == '') {

                    $scope.flag = false;
                }
                if ($scope.MedBillinfo.DoctorName == undefined || $scope.MedBillinfo.DoctorName == '') {

                    $scope.flag = false;
                }
                if ($scope.MedBillinfo.BillAmount == undefined || $scope.MedBillinfo.BillAmount == '') {

                    $scope.flag = false;
                }
                return $scope.flag;
            };

            // submit claim
            vm.submitSalaryReimbursement = function () {
                if (vm.isModelValid()) {
                    if (!vm.IsDuplicateBillExists()) {
                        var IsDuplicateDBRecord = false;
                        //if ($scope.CommonBillsTel != undefined && $scope.CommonBillsTel != null && $scope.CommonBillsTel.length > 0) {
                        //    angular.forEach($scope.CommonBillsTel, function (m) {
                        //        vm.input = {
                        //            'BillDate': vm.getDateProperFormat(m.BillDate),
                        //            'Empcode': vm.InitiatorEmpNo,
                        //            'SubType': m.SubType
                        //        };
                        //        vm.CheckDuplicateOnDb(vm.input).then(function (result) {
                        //            if (result) {
                        //                IsDuplicateDBRecord = true;
                        //                vm.duplicateTelReimTypes = "Telephone bill is already available for the month " + $filter('date')(m.BillDate, 'MMM-yyyy') + " and subtype " + m.SubType;
                        //                $("#DuplicateRecordModal").css("display", "block");
                        //            } else
                        //                $("#ConfirmationModal").modal('show');
                        //        });
                        //    });
                        //} else
                        //    $("#ConfirmationModal").modal('show');
                        $("#ConfirmationModal").modal('show');
                    }
                    else {
                        if (vm.duplicateTelReimTypes != undefined && vm.duplicateTelReimTypes != null)
                            $("#DuplicateRecordModal").css("display", "block");
                        else
                            $("#DuplicateBillModal").css("display", "block");
                    }
                }
                else {
                    toastr.warning('All fields are mandatory. please fill details in following Reimbursement Type <br/>' + vm.validMessage, 'SEZ - Warning');
                }
            };

            vm.SubmitRequest = function () {
                $("#ConfirmationModal").modal('hide');
                var travelMember = vm.checkFamilyMemberCheckOrNot($scope.CommonBillsLtaFamily);
                if ($scope.CommonBillsMed.length != 0) {
                    angular.forEach($scope.CommonBillsMed, function (v) {
                        v.BillDate = vm.getDateProperFormat(v.BillDate);
                        $scope.SalaryReimbursementC.CommonBills.push(v);
                    });
                }
                if ($scope.CommonBillsTel.length != 0) {
                    angular.forEach($scope.CommonBillsTel, function (v) {
                        v.BillDate = vm.getDateProperFormat(v.BillDate);
                        $scope.SalaryReimbursementC.CommonBills.push(v);
                    });
                }
                if ($scope.CommonBillsFuel.length != 0) {
                    angular.forEach($scope.CommonBillsFuel, function (v) {
                        v.BillDate = vm.getDateProperFormat(v.BillDate);
                        $scope.SalaryReimbursementC.CommonBills.push(v);
                    });
                }
                if ($scope.CommonBillsDriver.length != 0) {
                    angular.forEach($scope.CommonBillsDriver, function (v) {
                        v.BillDate = vm.getDateProperFormat(v.BillDate);
                        $scope.SalaryReimbursementC.CommonBills.push(v);
                    });
                }
                if (travelMember.length != 0) {
                    angular.forEach(travelMember, function (v) {
                        $scope.SalaryReimbursementC.TravelMemberDetails.push(v);
                    });
                }
                if ($scope.CommonBillsTravel.length != 0) {
                    angular.forEach($scope.CommonBillsTravel, function (v) {
                        v.FromDate = vm.getDateProperFormat(v.FromDate);
                        v.ToDate = vm.getDateProperFormat(v.ToDate);
                        v.TripStartDate = vm.getDateProperFormat(v.TripStartDate);
                        v.TripEndDate = vm.getDateProperFormat(v.TripEndDate);
                        $scope.SalaryReimbursementC.TravelReimburse.push(v);
                    });
                }
                if ($scope.CommonBillsLTAOther.length != 0) {
                    angular.forEach($scope.CommonBillsLTAOther, function (v) {
                        v.InvoiceDate = vm.getDateProperFormat(v.InvoiceDate);
                        $scope.SalaryReimbursementC.OtherLTA.push(v);
                    });
                }

                $scope.SalaryReimbursementC.CurrentUser = vm.DomainId;
                $scope.SalaryReimbursementC.UserInfo = vm.SAPEmployeeDetails;
                
                salaryReimbursementService.createSubmitClaim($scope.SalaryReimbursementC).success(function (data) {
                    if (data.IsSuccess == "success") {
                        vm.InitiatorDisable = true;
                        vm.instanceid = data.RequestId;
                        vm.redirectToInstance();
                        toastr.warning('Salary Reimbursement ' + vm.instanceid + ' has been successfully created.<br/> Take a printout of the PDF from email and Submit with Original Bills', 'Employee self services');
                    } else {
                        toastr.error('Error during creation '+ data.sMessage ,'Employee self services');
                    }
                })
            }

            vm.closeValidation = function () {
                $("#ValidationModal").css("display", "none");
            }

            vm.closeDuplicateModal = function () {
                $("#DuplicateBillModal").css("display", "none");
                $("#DuplicateRecordModal").css("display", "none");
            }

            vm.hideShowLTA = function (value) {
                if (value == "LTAR") {
                    if (vm.LTAApplyCount >= 2) {
                        toastr.warning('You have already taken LTA for period ' + $filter('date')(vm.LTAPeriodFrom, 'MMM-yyyy') + ' to ' + $filter('date')(vm.LTAPeriodTo, 'MMM-yyyy'), 'SEZ - Warning');
                        vm.otherRem = false;
                    } else if (vm.CurrentFYCount >= 1) {
                        toastr.warning('You have already taken LTA for Current Financial Year', 'SEZ - Warning');
                        vm.otherRem = false;
                    } else {
                        vm.LTARem = true; vm.otherRem = false;
                    }
                    $scope.CommonBillsTel = [];
                    $scope.CommonBillsFuel = [];
                    $scope.CommonBillsDriver = [];
                } else {
                    vm.otherRem = true; vm.LTARem = false;
                    $scope.CommonBillsTravel = [];
                }
            }

            vm.hideShowLTAType = function (value) {
                if (value == "Trvl") {
                    vm.CommonBillsLTAOther = [];
                    vm.IsTravelling = true;
                } else {
                    $scope.CommonBillsTravel = [];
                    vm.IsTravelling = false;
                }
            }

            // get SAPEmployee data
            vm.getSAPEmployeeDetails = function () {
                vm.sumbmissionDate = new Date();
                vm.sumbmissionDate  = $filter("date")(vm.sumbmissionDate, 'dd-MMM-yyyy');
                vm.input = {
                    InitiaterEmail: $window.sessionStorage.getItem("Email"),
                    DomainId: '', 
                    RequestType: 'INIT'
                }

                salaryReimbursementService.GetEmployeeDetails(vm.input).success(function (data) {
                        if (data != null) {
                            vm.SAPEmployeeDetails = data;
                            vm.InitiatorEmpNo = data.EMPLOYEENUMBER;
                            vm.CompanyCode = data.COMPANYCODE;
                            vm.nameofcompanycode = data.COMPANYNAME;
                            vm.nameoflocation = data.EMPLOCATION;
                            vm.department = data.DEPARTMENT;
                            vm.empName = data.EMPNAME;
                            vm.companyCodeAndName = data.COMPANYCODE + "-" + data.COMPANYNAME.split(' ').map(function (item) { return item[0] }).join('');
                            vm.Age = data.Age;
                            vm.Gender = data.GENDER;
                            vm.DomainId = data.DOMAINID;
                            vm.input =
                                {
                                    'EmpCode': data.EMPLOYEENUMBER,
                                    'SDate': vm.sumbmissionDate,
                                    'RequestType': vm.requestType
                                };
                            vm.getSAPMonthlyReport(vm.input);
                        }
                        else {
                            vm.showMessage = true;
                            toastr.warning('User info not found.', 'SEZ');
                        }
                    })
            };

            vm.CheckDuplicateOnDb = function (objRow) {
                var checkValidate = $q.defer();
                salaryReimbursementService.chechDuplicateOverDb(objRow).success(function (data) {
                    console.log(data);
                    checkValidate.resolve(data);
                }).error(function (data, status) {
                    checkValidate.reject(data);
                })
                return checkValidate.promise;
            }

            // get SAPMonthlyReport data
            vm.getSAPMonthlyReport = function (objInput) {
                salaryReimbursementService.getSAPMonthlyReport(objInput).success(function (data) {
                        var currentMonth = 0;
                        var month = myDate.getMonth();
                        currentMonth = month + 1;
                        vm.LTAPeriodFrom = data.LTAFromDate;
                        vm.LTAPeriodTo = data.LTAToDate;
                        vm.LTAApplyCount = data.LTAApplyCount;
                        vm.CurrentFYCount = data.CurrentFYCount;
                        data.FamilyMember.unshift({
                            'MemberName': vm.empName,
                            'Relation': 'Self',
                            'Age': vm.Age,
                            'Gender': vm.Gender,
                            'isSelected': true
                        });
                        $scope.CommonBillsLtaFamily = data.FamilyMember;
                        angular.forEach(data.MontlyRemInfo, function (v) {
                            if (v.REIMBURSE_TYP == vm.medicalChar && v.REIM_MONTH == currentMonth) {
                                if (v.DEC_AMT == undefined || v.DEC_AMT == '' || v.DEC_AMT == '0.00' || v.DEC_AMT == '0' || v.DEC_AMT == null) {
                                    vm.showMedical = false;
                                }
                                else {
                                    vm.showMedical = true;
                                }
                                vm.medDecAmt = v.DEC_AMT;
                                vm.sapMedicalMonthlyData = {
                                    'eligible': v.ELIGIBLE,
                                    'dec_amt': v.DEC_AMT,
                                    'cumulative_declared': v.CUMULATIVE_DECLARED,
                                    'reim_claimed_till_date': v.REIM_CLAIMED_TILL_DATE,
                                    'bills_amount_till_date': v.BILLS_AMOUNT_TILL_DATE,
                                    'bal_dec_till_pre': v.BAL_DEC_TILL_PRE,
                                    'excess_bills_amt_till_pre': v.EXCESS_BILLS_AMT_TILL_PRE,
                                    'reimburse_typ': v.REIMBURSE_TYP,
                                    'reim_month': v.REIM_MONTH,
                                    'fy_year': v.FY_YEAR,
                                }
                            }
                            if (v.REIMBURSE_TYP == vm.telephoneChar && v.REIM_MONTH == currentMonth) {
                                if (v.DEC_AMT == undefined || v.DEC_AMT == '' || v.DEC_AMT == '0.00' || v.DEC_AMT == '0' || v.DEC_AMT == null) {
                                    vm.showTelephone = false;
                                }
                                else {
                                    vm.showTelephone = true;
                                }
                                vm.teleDecAmt = v.DEC_AMT;
                                if (v.BAL_DEC_TILL_PRE > 0)
                                    vm.teleCumulative = v.BAL_DEC_TILL_PRE;
                                else
                                    vm.teleCumulative = v.CUMULATIVE_DECLARED;

                                vm.sapTelephoneMonthlyData = {
                                    'eligible': v.ELIGIBLE,
                                    'dec_amt': v.DEC_AMT,
                                    'cumulative_declared': v.CUMULATIVE_DECLARED,
                                    'reim_claimed_till_date': v.REIM_CLAIMED_TILL_DATE,
                                    'bills_amount_till_date': v.BILLS_AMOUNT_TILL_DATE,
                                    'bal_dec_till_pre': v.BAL_DEC_TILL_PRE,
                                    'excess_bills_amt_till_pre': v.EXCESS_BILLS_AMT_TILL_PRE,
                                    'reimburse_typ': v.REIMBURSE_TYP,
                                    'reim_month': v.REIM_MONTH,
                                    'fy_year': v.FY_YEAR
                                }
                            }
                            if (v.REIMBURSE_TYP == vm.fuelChar && v.REIM_MONTH == currentMonth) {
                                if (v.DEC_AMT == undefined || v.DEC_AMT == '' || v.DEC_AMT == '0.00' || v.DEC_AMT == '0' || v.DEC_AMT == null) {
                                    vm.showFuel = false;
                                }
                                else {
                                    vm.showFuel = true;
                                }

                                vm.fuelDecAmt = v.DEC_AMT;
                                if (v.BAL_DEC_TILL_PRE > 0)
                                    vm.FuelCumulative = v.BAL_DEC_TILL_PRE;
                                else
                                    vm.FuelCumulative = v.CUMULATIVE_DECLARED;

                                vm.sapFuelMonthlyData = {
                                    'eligible': v.ELIGIBLE,
                                    'dec_amt': v.DEC_AMT,
                                    'cumulative_declared': v.CUMULATIVE_DECLARED,
                                    'reim_claimed_till_date': v.REIM_CLAIMED_TILL_DATE,
                                    'bills_amount_till_date': v.BILLS_AMOUNT_TILL_DATE,
                                    'bal_dec_till_pre': v.BAL_DEC_TILL_PRE,
                                    'excess_bills_amt_till_pre': v.EXCESS_BILLS_AMT_TILL_PRE,
                                    'reimburse_typ': v.REIMBURSE_TYP,
                                    'reim_month': v.REIM_MONTH,
                                    'fy_year': v.FY_YEAR
                                }
                            }

                            if (v.REIMBURSE_TYP == vm.driverChar && v.REIM_MONTH == currentMonth) {
                                if (v.DEC_AMT == undefined || v.DEC_AMT == '' || v.DEC_AMT == '0.00' || v.DEC_AMT == '0' || v.DEC_AMT == null) {
                                    vm.showDriver = false;
                                }
                                else {
                                    vm.showDriver = true;
                                }

                                vm.driverDecAmt = v.DEC_AMT;
                                if (v.BAL_DEC_TILL_PRE > 0)
                                    vm.DiverCumulative = v.BAL_DEC_TILL_PRE;
                                else
                                    vm.DiverCumulative = v.CUMULATIVE_DECLARED;

                                vm.sapDriverMonthlyData = {
                                    'eligible': v.ELIGIBLE,
                                    'dec_amt': v.DEC_AMT,
                                    'cumulative_declared': v.CUMULATIVE_DECLARED,
                                    'reim_claimed_till_date': v.REIM_CLAIMED_TILL_DATE,
                                    'bills_amount_till_date': v.BILLS_AMOUNT_TILL_DATE,
                                    'bal_dec_till_pre': v.BAL_DEC_TILL_PRE,
                                    'excess_bills_amt_till_pre': v.EXCESS_BILLS_AMT_TILL_PRE,
                                    'reimburse_typ': v.REIMBURSE_TYP,
                                    'reim_month': v.REIM_MONTH,
                                    'fy_year': v.FY_YEAR
                                }
                            }

                            if (v.REIMBURSE_TYP == vm.travelChar && v.REIM_MONTH == 0) {
                                if (v.DEC_AMT == undefined || v.DEC_AMT == '' || v.DEC_AMT == '0.00' || v.DEC_AMT == '0' || v.DEC_AMT == null) {
                                    vm.showLTA = false;
                                }
                                else {
                                    vm.showLTA = true;
                                }

                                vm.travelDecAmt = v.DEC_AMT;
                                if (v.BAL_DEC_TILL_PRE > 0)
                                    vm.TravelCumulative = v.BAL_DEC_TILL_PRE;
                                else
                                    vm.TravelCumulative = v.CUMULATIVE_DECLARED;

                                vm.sapTravelMonthlyData = {
                                    'eligible': v.ELIGIBLE,
                                    'dec_amt': v.DEC_AMT,
                                    'cumulative_declared': v.CUMULATIVE_DECLARED,
                                    'reim_claimed_till_date': v.REIM_CLAIMED_TILL_DATE,
                                    'bills_amount_till_date': v.BILLS_AMOUNT_TILL_DATE,
                                    'bal_dec_till_pre': v.BAL_DEC_TILL_PRE,
                                    'excess_bills_amt_till_pre': v.EXCESS_BILLS_AMT_TILL_PRE,
                                    'reimburse_typ': v.REIMBURSE_TYP,
                                    'reim_month': v.REIM_MONTH,
                                    'fy_year': v.FY_YEAR
                                }
                            }

                        });
                        if (vm.showMedical || vm.showTelephone || vm.showFuel || vm.showDriver || vm.showLTA) {
                            vm.showMessage = false;
                            vm.hideShowLTA('OR')
                        }
                        else {
                            vm.showMessage = true;
                        }
                    })
            };

            vm.CalculateAmountAndGst = function (ltaOthBill) {
                if (ltaOthBill.BaseAmount.length > 0 && ltaOthBill.GstAmount.length > 0) {
                    ltaOthBill.TotalInvAmt = parseFloat(ltaOthBill.BaseAmount) + parseFloat(ltaOthBill.GstAmount);
                    ltaOthBill.GstPercentage = ((parseFloat(ltaOthBill.GstAmount) / parseFloat(ltaOthBill.BaseAmount)) * 100).toFixed(2);
                    ltaOthBill.BillAmount = parseFloat(ltaOthBill.TotalInvAmt / 3).toFixed(2);
                    vm.calculategrandtotal();
                }
            }
            

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
                //$(".modal-backdrop").css('display', 'none');
            }

            vm.getSAPEmployeeDetails();

            vm.fndatepicker = function () {
                setTimeout(function () {
                    $('.txtTelephoneCal').each(function () {
                        $(this).datepicker();
                    });
                }, 10000);
            }

            vm.selectMedicalAll = function (flag) {
                // for medical
                if (flag == 1) {
                    if ($scope.selectMedicalAll) {
                        $scope.selectMedicalAll = true;
                    } else {
                        $scope.selectMedicalAll = false;
                    }
                    if ($scope.CommonBillsMed != null) {
                        angular.forEach($scope.CommonBillsMed, function (item) {
                            item.isDelete = $scope.selectMedicalAll;
                        });
                    }
                }
                // for telephone
                if (flag == 2) {
                    if ($scope.selecTeleAll) {
                        $scope.selecTeleAll = true;
                    } else {
                        $scope.selecTeleAll = false;
                    }
                    if ($scope.CommonBillsTel != null) {
                        angular.forEach($scope.CommonBillsTel, function (item) {
                            item.isDelete = $scope.selecTeleAll;
                        });
                    }
                }
                // for fuel
                if (flag == 3) {
                    if ($scope.selecFuelAll) {
                        $scope.selecFuelAll = true;
                    } else {
                        $scope.selecFuelAll = false;
                    }
                    if ($scope.CommonBillsFuel != null) {
                        angular.forEach($scope.CommonBillsFuel, function (item) {
                            item.isDelete = $scope.selecFuelAll;
                        });
                    }
                }
                // for driver
                if (flag == 4) {
                    if ($scope.selecDriverAll) {
                        $scope.selecDriverAll = true;
                    } else {
                        $scope.selecDriverAll = false;
                    }
                    if ($scope.CommonBillsDriver != null) {
                        angular.forEach($scope.CommonBillsDriver, function (item) {
                            item.isDelete = $scope.selecDriverAll;
                        });
                    }
                }
                // for travel
                if (flag == 5) {
                    if ($scope.selecTravelAll) {
                        $scope.selecTravelAll = true;
                    } else {
                        $scope.selecTravelAll = false;
                    }
                    if ($scope.CommonBillsTravel != null) {
                        angular.forEach($scope.CommonBillsTravel, function (item) {
                            item.isDelete = $scope.selecTravelAll;
                        });
                    }
                }
                // for lta family
                if (flag == 6) {
                    if ($scope.selecTravelFamilyAll) {
                        $scope.selecTravelFamilyAll = true;
                    } else {
                        $scope.selecTravelFamilyAll = false;
                    }
                    if ($scope.CommonBillsLtaFamily != null) {
                        angular.forEach($scope.CommonBillsLtaFamily, function (item) {
                            item.isDelete = $scope.selecTravelFamilyAll;
                        });
                    }
                }

                if (flag == 7) {
                    if ($scope.selecOtherTravelAll) {
                        $scope.selecOtherTravelAll = true;
                    } else {
                        $scope.selecOtherTravelAll = false;
                    }
                    if ($scope.CommonBillsLTAOther != null) {
                        angular.forEach($scope.CommonBillsLTAOther, function (item) {
                            item.isDelete = $scope.selecOtherTravelAll;
                        });
                    }
                }
            }

            vm.tripStartDateChange = function (evt) {
                var isValidStartDate = true;
                if ($scope.tripenddateval != undefined && $scope.tripenddateval != null && $scope.tripenddateval != "") {
                    if ($scope.tripstartdateval > $scope.tripenddateval) {
                        $scope.tripstartdateval = undefined;
                        isValidStartDate = false;
                    }
                }

                if (isValidStartDate) {
                    if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                        angular.forEach($scope.CommonBillsTravel, function (l) {
                            l.TripStartDate = evt.tripstartdateval;
                        });
                    }
                }
                else {
                    toastr.warning('Trip Start Date should not be greater than Trip End Date.', 'SEZ');
                }
            }

            vm.tripEndDateChange = function (endEvt) {
                var isValidEndDate = true;
                if ($scope.tripstartdateval != undefined && $scope.tripstartdateval != null && $scope.tripstartdateval != "") {
                    if ($scope.tripenddateval < $scope.tripstartdateval) {
                        $scope.tripenddateval = undefined;
                        isValidEndDate = false;
                    }
                }

                if (isValidEndDate) {
                    if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                        angular.forEach($scope.CommonBillsTravel, function (l) {
                            l.TripEndDate = endEvt.tripenddateval;
                        });
                    }
                }
                else {
                    toastr.warning('Trip End Date should not be less than Trip Start Date.', 'SEZ');
                }
            }

            $scope.onKeyUp = function ($event, appAmount) {
                vm.calculategrandtotal();
            };

            vm.fromStartDateChange = function (evt, obj, index) {
                var isValidFromDate = true;
                var counter = -1;
                if (obj.ToDate != undefined && obj.ToDate != null && obj.ToDate != '') {
                    if (obj.FromDate > obj.ToDate) {
                        toastr.warning('From Date should not be greater than To Date.', 'SEZ');
                        isValidFromDate = false;
                    }
                }
                if ($scope.tripstartdateval > obj.FromDate) {
                    toastr.warning('From date should not less than trip start date', 'SEZ');
                    isValidFromDate = false;
                }
                if ($scope.tripenddateval < obj.FromDate) {
                    toastr.warning('From Date should not greater than trip End date', 'SEZ');
                    isValidFromDate = false;
                }
                if (!isValidFromDate) {
                    if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                        angular.forEach($scope.CommonBillsTravel, function (l) {
                            counter += 1;
                            if (counter == index) {
                                l.FromDate = undefined;
                            }
                        });
                    }
                }
            }

            vm.toDateChange = function (endEvt, obj, index) {
                var isValidEndDate = true;
                var counter = -1;
                if (obj.FromDate != undefined && obj.FromDate != null && obj.FromDate != '') {
                    if (obj.ToDate < obj.FromDate) {
                        toastr.warning('To Date should not be less than From Date.', 'SEZ');
                        isValidEndDate = false;
                    }
                }
                if ($scope.tripstartdateval > obj.ToDate) {
                    toastr.warning('To Date should not less than trip start date', 'SEZ');
                    isValidEndDate = false;
                }
                if ($scope.tripenddateval < obj.ToDate) {
                    toastr.warning('To Date should not greater than trip End date', 'SEZ');
                    isValidEndDate = false;
                }
                if (!isValidEndDate) {
                    if ($scope.CommonBillsTravel != undefined && $scope.CommonBillsTravel != null && $scope.CommonBillsTravel.length > 0) {
                        angular.forEach($scope.CommonBillsTravel, function (l) {
                            counter += 1;
                            if (counter == index) {
                                l.ToDate = undefined;
                            }
                        });
                    }
                }
            }

            $scope.postLTADatePickerData = {
                format: 'dd/MM/yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date(myDate.getFullYear(), 02, 16) },
                maxDate: { maxDate: new Date() }
            }

            vm.getDateProperFormat = function (billDate) {
                var day = "";
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                day = billDate.getDate();
                intmonth = billDate.getMonth();
                intmonth += 1;
                month = intmonth;
                if (intmonth < 10) {
                    month = "0" + intmonth;
                }
                year = billDate.getFullYear();

                formatedDate = year + "/" + month + "/" + day;
                return formatedDate;
            }

            vm.getDateMonthFormat = function(billDate) {
                var intmonth = 0;
                var month = "";
                var year = "";
                var formatedDate = "";

                intmonth = billDate.getMonth();
                intmonth += 1;
                if (intmonth < 10) {
                    month = "0" + intmonth;
                }
                year = billDate.getFullYear();

                formatedDate = month + "-" + year;
                return formatedDate;
            }
        }
    ]);

})();