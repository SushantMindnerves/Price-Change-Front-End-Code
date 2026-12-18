(function () {
    angular.module('app').controller('SalaryReimbursmentInitiator', [
        '$scope', '$uibModal', '$filter', '$stateParams', 'SalaryReimbursementService', '$window', '$state', function ($scope, $uibModal, $filter, $stateParams, salaryReimbursementService, $window, $state) {
            var vm = this;
            $scope.RequestUserId = $stateParams.InstaceId;

            vm.isValidInput = false;
            vm.isRjectionDisable = false;
            $scope.selectApprovalItem = false;

            $scope.isRjectionDisable = 0;

            vm.validMessage = "";

            vm.SalaryReimbursementC = {};
            vm.SalaryReimbursementC.SalaryReimbursementClaim = [];

            vm.MedicalDetails = [];
            vm.FuelDetails = [];
            vm.TelephoneDetails = [];
            vm.TravelDetails = [];
            vm.DriverlDetails = [];
            vm.ltaRelationDetails = [];
            vm.OtherTravelDetails = [];

            var subTotal = 0;
            var telesubtotal = 0;
            var fuelsubtotal = 0;
            var ltasubtotal = 0;
            $scope.userdays = [];

            vm.ltaRelationDetails = [];

            // sap data for approver            
            vm.sapMedicalMonthlyData = {};
            vm.sapTelephoneMonthlyData = {};
            vm.sapFuelMonthlyData = {};
            vm.sapDriverMonthlyData = {};
            vm.sapTravelMonthlyData = {};

            vm.medicalChar = "M";
            vm.telephoneChar = "T";
            vm.fuelChar = "A";
            vm.driverChar = "B";
            vm.travelChar = "L";

            $scope.onKeyUp = function ($event, appAmount, obj) {
                vm.calculategrandtotal();
                vm.enableRemarks(obj);
            };

            vm.enableRemarks = function (obj) {
                if (obj.ApprovedAmount != undefined && obj.ApprovedAmount != '') {
                    if (obj.ApprovedAmount < obj.billAmt) {
                        obj.docsReceived = true;
                        obj.remarks = '';
                    }
                }
            }

            vm.checkExistance = function (value) {
                if (vm.validMessage.indexOf(value) == -1) {
                    return false;
                }
                return true;
            }
            //Check For Valid Approved Amount
            vm.isApprovedAmountValid = function () {
                vm.validMessage = "";
                angular.forEach(vm.MedicalDetails, function (v) {
                    if (v.ApprovedAmount == null || v.ApprovedAmount == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Medical Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Medical")) {
                                vm.validMessage = vm.validMessage + ", Medical Reimbursement";
                            }
                        }
                    } else if (parseFloat(v.ApprovedAmount) > parseFloat(v.BillAmount)) {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Medical Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Medical")) {
                                vm.validMessage = vm.validMessage + ", Medical Reimbursement";
                            }
                        }
                    }

                    if (v.Remarks == null || v.Remarks == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Medical Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Medical")) {
                                vm.validMessage = vm.validMessage + ", Medical Reimbursement";
                            }
                        }
                    }
                });

                angular.forEach(vm.TelephoneDetails, function (v) {
                    if (v.ApprovedAmount == null || v.ApprovedAmount == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Telephone Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Telephone")) {
                                vm.validMessage = vm.validMessage + ", Telephone Reimbursement";
                            }
                        }
                    } else if (parseFloat(v.ApprovedAmount) > parseFloat(v.BillAmount)) {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Telephone Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Telephone")) {
                                vm.validMessage = vm.validMessage + ", Telephone Reimbursement";
                            }
                        }
                    }

                    if (v.Remarks == null || v.Remarks == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Telephone Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Telephone")) {
                                vm.validMessage = vm.validMessage + ", Telephone Reimbursement";
                            }
                        }
                    }
                });
                angular.forEach(vm.FuelDetails, function (v) {
                    if (v.ApprovedAmount == null || v.ApprovedAmount == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Fuel Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Fuel")) {
                                vm.validMessage = vm.validMessage + ", Fuel Reimbursement";
                            }
                        }
                    } else if (parseFloat(v.ApprovedAmount) > parseFloat(v.BillAmount)) {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Fuel Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Fuel")) {
                                vm.validMessage = vm.validMessage + ", Fuel Reimbursement";
                            }
                        }
                    }

                    if (v.Remarks == null || v.Remarks == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Fuel Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Fuel")) {
                                vm.validMessage = vm.validMessage + ", Fuel Reimbursement";
                            }
                        }
                    }
                });
                angular.forEach(vm.TravelDetails, function (v) {
                    if (v.ApprovedAmount == null || v.ApprovedAmount == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "LTA Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("LTA")) {
                                vm.validMessage = vm.validMessage + ", LTA Reimbursement";
                            }
                        }
                    } else if (parseFloat(v.ApprovedAmount) > parseFloat(v.BillAmount)) {
                        if (vm.validMessage == "") {
                            vm.validMessage = "LTA Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("LTA")) {
                                vm.validMessage = vm.validMessage + ", LTA Reimbursement";
                            }
                        }
                    }

                    if (v.Remarks == null || v.Remarks == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "LTA Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("LTA")) {
                                vm.validMessage = vm.validMessage + ", LTA Reimbursement";
                            }
                        }
                    }
                });
                angular.forEach(vm.DriverlDetails, function (v) {
                    if (v.ApprovedAmount == null || v.ApprovedAmount == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Driver Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Driver")) {
                                vm.validMessage = vm.validMessage + ", Driver Reimbursement";
                            }
                        }
                    } else if (parseFloat(v.ApprovedAmount) > parseFloat(v.BillAmount)) {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Driver Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Driver")) {
                                vm.validMessage = vm.validMessage + ", Driver Reimbursement";
                            }
                        }
                    }

                    if (v.Remarks == null || v.Remarks == '') {
                        if (vm.validMessage == "") {
                            vm.validMessage = "Driver Reimbursement";
                        }
                        else {
                            if (!vm.checkExistance("Driver")) {
                                vm.validMessage = vm.validMessage + ", Driver Reimbursement";
                            }
                        }
                    }
                });
                if (vm.validMessage != "") {
                    return false;
                }
                return true;
            }

            vm.closeValidModal = function () {
                $("#ValidationModal").css("display", "none");
            }

            //report object declaration
            vm.submitApprover = function () {
                
                if (vm.isApprovedAmountValid()) {
                    vm.SalaryReimburdsementC = {};
                    vm.SalaryReimburdsementC.CommonBills = [];

                    angular.forEach(vm.MedicalDetails, function (v) {
                        if (v.docsReceived == null || v.docsReceived == false) {
                            v.docsReceived = 1;
                        } else {
                            v.docsReceived = 0;
                        }
                        vm.SalaryReimburdsementC.CommonBills.push(v);
                    });

                    angular.forEach(vm.TelephoneDetails, function (v) {
                        if (v.docsReceived == null || v.docsReceived == false) {
                            v.docsReceived = 0;
                        } else {
                            v.docsReceived = 1;
                        }
                        vm.SalaryReimburdsementC.CommonBills.push(v);
                    });
                    angular.forEach(vm.FuelDetails, function (v) {
                        if (v.docsReceived == null || v.docsReceived == false) {
                            v.docsReceived = 0;
                        } else {
                            v.docsReceived = 1;
                        }
                        vm.SalaryReimburdsementC.CommonBills.push(v);
                    });
                    angular.forEach(vm.TravelDetails, function (v) {
                        if (v.docsReceived == null || v.docsReceived == false) {
                            v.docsReceived = 0;
                        } else {
                            v.docsReceived = 1;
                        }
                        vm.SalaryReimburdsementC.CommonBills.push(v);
                    });
                    angular.forEach(vm.DriverlDetails, function (v) {
                        if (v.docsReceived == null || v.docsReceived == false) {
                            v.docsReceived = 0;
                        } else {
                            v.docsReceived = 1;
                        }
                        vm.SalaryReimburdsementC.CommonBills.push(v);
                    });
                    vm.SalaryReimburdsementC.PrevApproval = $scope.InitiatorDomain;
                    vm.SalaryReimburdsementC.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    vm.SalaryReimburdsementC.RequestId = $scope.RequestUserId;
                    salaryReimbursementService.ApprovedClaim(vm.SalaryReimburdsementC).success(function (data) {
                        $state.go('Task/index');
                        toastr.warning('Your Task is successfully completed! <br/> Closed Task Id is ' + data, 'SEZ');
                    })
                }
                else {
                    $("#ValidationModal").css("display", "block");
                }
            }

            vm.clearData = function (obj, index) {
                $scope.MedBillinfo.BilDate = "";
                $scope.MedBillinfo.BillNumber = "";
                $scope.MedBillinfo.DoctorName = "";
                $scope.MedBillinfo.Detials = "";
                $scope.MedBillinfo.BillAmount = "";
                $scope.validationmessageforapage = false;
            };

            vm.calculategrandtotal = function () {

                $scope.medicalBillInitiatortotal = 0;
                $scope.teleBillInitiatortotal = 0;
                $scope.fuelBillInitiatortotal = 0;
                $scope.driverBillInitiatortotal = 0;
                $scope.ltaBillInitiatortotal = 0;
                $scope.medicalBillApprovaltotal = 0;
                $scope.teleBillApprovaltotal = 0;
                $scope.fuelBillApprovaltotal = 0;
                $scope.driverBillApprovaltotal = 0;
                $scope.ltaBillApprovaltotal = 0;
                $scope.approvergrandtotal = 0;

                if (vm.MedicalDetails != null) {
                    angular.forEach(vm.MedicalDetails, function (v) {
                        if (v.approvedAmount != undefined && v.approvedAmount != "") {
                            $scope.medicalBillApprovertotal += parseFloat(v.approvedAmount);
                        }
                    });
                }
                if (vm.TelephoneDetails != null) {
                    angular.forEach(vm.TelephoneDetails, function (v) {
                        if (v.ApprovedAmount != undefined && v.ApprovedAmount != "") {
                            $scope.teleBillInitiatortotal += parseFloat(v.BillAmount);
                            $scope.teleBillApprovaltotal += parseFloat(v.ApprovedAmount);
                        }
                    });
                }
                if (vm.FuelDetails != null) {
                    angular.forEach(vm.FuelDetails, function (v) {
                        if (v.ApprovedAmount != undefined && v.ApprovedAmount != "") {
                            $scope.fuelBillInitiatortotal += parseFloat(v.BillAmount);
                            $scope.fuelBillApprovaltotal += parseFloat(v.ApprovedAmount);
                        }
                    });
                }
                if (vm.TravelDetails != null) {
                    angular.forEach(vm.TravelDetails, function (v) {
                        if (v.ApprovedAmount != undefined && v.ApprovedAmount != "") {
                            $scope.ltaBillInitiatortotal += parseFloat(v.ApprovedAmount);
                            $scope.ltaBillApprovaltotal += parseFloat(v.ApprovedAmount);
                        }
                    });
                }
                if (vm.DriverlDetails != null) {
                    angular.forEach(vm.DriverlDetails, function (v) {
                        if (v.ApprovedAmount != undefined && v.ApprovedAmount != "") {
                            $scope.driverBillInitiatortotal += parseFloat(v.ApprovedAmount);
                        }
                    });
                }
                $scope.approvergrandtotal = parseFloat($scope.medicalBillApprovertotal) + parseFloat($scope.teleBillInitiatortotal) + parseFloat($scope.fuelBillInitiatortotal) + parseFloat($scope.ltaBillInitiatortotal) + parseFloat($scope.driverBillInitiatortotal);
            }

            // get salary data
            $scope.getSalaryReimbursementInitiator = function () {

                $scope.medicalBillApprovertotal = 0;
                $scope.teleBillInitiatortotal = 0;
                $scope.fuelBillInitiatortotal = 0;
                $scope.driverBillInitiatortotal = 0;
                $scope.ltaBillInitiatortotal = 0;
                $scope.OtherltaBillInitiatortotal = 0;
                $scope.isdocreceived = 0;
                $scope.requestedGrandTotal = 0;

                $scope.reqmedicalBilltotal = 0;
                $scope.reqteleBilltotal = 0;
                $scope.reqfuelBilltotal = 0;
                $scope.reqdriverBilltotal = 0;
                $scope.reqltaBilltotal = 0;
                $scope.InitiatorDomain = '';
                $scope.input = { RequestId: $scope.RequestUserId };
                salaryReimbursementService.getRequestById($scope.input).success(function (data) {
                    vm.SalaryReimbursementC = data;
                    
                    if (data != null) {
                        vm.ltaRelationDetails = data.TravelMemberDetails;
                        vm.initiatorDate = $filter("date")(data.CreatedOn, 'dd-MMM-yyyy');
                        $scope.InitiatorDomain = data.CurrentUser;
                        if (vm.SalaryReimbursementC.TravelReimburse.length > 0) {
                            vm.LTATravelStartDate = $filter("date")(vm.SalaryReimbursementC.TravelReimburse[0].FromDate, 'dd-MMM-yyyy');
                            vm.LTATravelEndDate = $filter("date")(vm.SalaryReimbursementC.TravelReimburse[vm.SalaryReimbursementC.TravelReimburse.length-1].ToDate, 'dd-MMM-yyyy');
                        }
                            
                        vm.inputte = {
                            InitiaterEmail: null,
                            DomainId: data.InitiatorUser,
                            RequestType: 'Initiator'
                        }
                        angular.forEach(vm.SalaryReimbursementC.CommonBills, function (v) {
                            if (v.ReimburseType == vm.medicalChar) {
                                $scope.medicalBillApprovertotal += parseFloat(v.ApprovedAmount);
                                $scope.reqmedicalBilltotal += parseFloat(v.BillAmount);
                                v.isMedSelected = false;
                                v.docsReceived = true;
                                //$scope.isdocreceived = 1;

                                vm.MedicalDetails.push(v);
                            }
                            if (v.ReimburseType == vm.telephoneChar) {
                                $scope.teleBillInitiatortotal += parseFloat(v.ApprovedAmount);
                                $scope.reqteleBilltotal += parseFloat(v.BillAmount);
                                //$scope.isdocreceived = 1;
                                v.isMedSelected = true;
                                v.docsReceived = false;
                                vm.TelephoneDetails.push(v);

                            }
                            if (v.ReimburseType == vm.fuelChar) {
                                $scope.fuelBillInitiatortotal += parseFloat(v.ApprovedAmount);
                                $scope.reqfuelBilltotal += parseFloat(v.BillAmount);
                                v.isMedSelected = true;
                                v.docsReceived = false;
                                vm.FuelDetails.push(v);
                                //$scope.isdocreceived = 1;
                            }
                            if (v.ReimburseType == vm.driverChar) {
                                $scope.driverBillInitiatortotal += parseFloat(v.ApprovedAmount);
                                $scope.reqdriverBilltotal += parseFloat(v.BillAmount);
                                v.isMedSelected = true;
                                v.docsReceived = false;
                                vm.DriverlDetails.push(v);
                                //$scope.isdocreceived = 1;
                            }

                            subTotal += parseFloat(v.ApprovedAmount);
                            $scope.requestedGrandTotal += parseFloat(v.BillAmount);

                        });
                        angular.forEach(vm.SalaryReimbursementC.TravelReimburse, function (v) {
                                $scope.ltaBillApprovaltotal += parseFloat(v.ApprovedAmount);
                                $scope.ltaBillInitiatortotal += parseFloat(v.BillAmount);
                                v.isMedSelected = true;
                                v.docsReceived = false;
                                vm.TravelDetails.push(v);

                            subTotal += parseFloat(v.ApprovedAmount);
                            $scope.requestedGrandTotal += parseFloat(v.BillAmount);

                        });
                        angular.forEach(vm.SalaryReimbursementC.OtherLTA, function (v) {
                            $scope.OtherltaBillInitiatortotal += parseFloat(v.BillAmount);
                            v.isMedSelected = true;
                            v.docsReceived = false;
                            vm.OtherTravelDetails.push(v);

                            if (v.IsApproved) {
                                subTotal += parseFloat(v.BillAmount);
                            }
                            
                            $scope.requestedGrandTotal += parseFloat(v.BillAmount);
                        });
                        $scope.approvergrandtotal = subTotal;

                        vm.getSAPEmployeeApproverDetails(vm.inputte);
                    } else {
                        $state.go('Task/index');
                    }
                });
            };

            // get SAPEmployee data
            vm.getSAPEmployeeApproverDetails = function (inputobj) {
                salaryReimbursementService.GetEmployeeDetails(inputobj).success(function (data) {
                    if (data != undefined && data != null) {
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
                        vm.input =
                            {
                                'EmpCode': data.EMPLOYEENUMBER,
                                'SDate': vm.convertStringToDate(vm.initiatorDate)
                            }
                        vm.getSAPMonthlyReport(vm.input);
                    }
                });
            };

            vm.convertStringToDate = function (stringValue) {
                var dsplit = stringValue.split("/");
                d = new Date(dsplit[2], dsplit[1] - 1, dsplit[0]);
                return d;
            }

            vm.getSAPMonthlyReport = function (inpuid) {
                salaryReimbursementService.getSAPMonthlyReport(inpuid).success(function (data) {
                    vm.LTAPeriodFrom = data.LTAFromDate;
                    vm.LTAPeriodTo = data.LTAToDate;
                    vm.LTAApplyCount = data.LTAApplyCount;
                    angular.forEach(data.MontlyRemInfo, function (v) {
                        
                        if (v.REIMBURSE_TYP == vm.medicalChar) {
                            vm.sapMedicalMonthlyData = {
                                'eligible': v.eligible,
                                'dec_amt': v.deC_AMT,
                                'cumulative_declared': v.cumulativE_DECLARED,
                                'reim_claimed_till_date': v.reiM_CLAIMED_TILL_DATE,
                                'bills_amount_till_date': v.billS_AMOUNT_TILL_DATE,
                                'bal_dec_till_pre': v.baL_DEC_TILL_PRE,
                                'excess_bills_amt_till_pre': v.excesS_BILLS_AMT_TILL_PRE,
                                'reimburse_typ': v.REIMBURSE_TYP,
                                'reim_month': v.reiM_MONTH,
                                'fy_year': v.fY_YEAR
                            }
                        }
                        if (v.REIMBURSE_TYP == vm.telephoneChar) {
                            // $scope.teleDecAmount = v.deC_AMT;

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
                        if (v.REIMBURSE_TYP == vm.fuelChar) {
                            // $scope.fuelDecAmount = v.deC_AMT;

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
                        if (v.REIMBURSE_TYP == vm.driverChar) {

                            // $scope.driverDecAmount = v.deC_AMT;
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

                        if (v.REIMBURSE_TYP == vm.travelChar) {
                            // $scope.driverDecAmount = v.deC_AMT;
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


                })
            };
            // validate approved amount          
            vm.ApprovedAmtvalidate = function (Initaitoramount, approvedmount) {

                if (approvedmount != null && approvedmount != "") {
                    if (parseFloat(approvedmount) > parseFloat(Initaitoramount)) {
                        return 'inputvalidate';
                    }
                    else {
                        return 'inputTrevalidate';
                    }
                }
                else {
                    return 'inputvalidate';
                }
            };
            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            vm.closecurrentTab = function () {
                $window.close();
            }

            vm.billsReceivedCheck = function (obj, modelVal, typeID) {
                if (typeID == 1) {
                    angular.forEach(vm.MedicalDetails, function (v) {
                        if (v.ReimbuseId == obj.ReimbuseId) {
                            if (modelVal) {
                                $scope.isRjectionDisable = 0;
                                obj.Remarks = "No Rejection";
                                obj.ApprovedAmount = obj.BillAmount;
                            } else {
                                $scope.isRjectionDisable = obj.ReimbuseId;
                                obj.Remarks = "Bills not received";
                                obj.ApprovedAmount = "0.00";
                            }
                        }
                    });
                }

                if (typeID == 2) {
                    angular.forEach(vm.TelephoneDetails, function (v) {
                        if (v.ReimbuseId == obj.ReimbuseId) {
                            if (modelVal) {
                                $scope.isRjectionDisable = 0;
                                obj.Remarks = "No Rejection";
                                obj.ApprovedAmount = obj.BillAmount;
                            } else {
                                $scope.isRjectionDisable = obj.ReimbuseId;
                                obj.Remarks = "Bills not received";
                                obj.ApprovedAmount = "0.00";
                            }
                        }
                    });

                }
                if (typeID == 3) {
                    angular.forEach(vm.FuelDetails, function (v) {
                        if (v.commonBillId == obj.commonBillId) {
                            if (modelVal) {
                                $scope.isRjectionDisable = 0;
                                obj.Remarks = "No Rejection";
                                obj.ApprovedAmount = obj.BillAmount;
                            } else {
                                $scope.isRjectionDisable = obj.commonBillId;
                                obj.Remarks = "Bills not received";
                                obj.ApprovedAmount = "0.00";
                            }
                        }
                    });

                }
                if (typeID == 4) {
                    angular.forEach(vm.DriverlDetails, function (v) {
                        if (v.commonBillId == obj.commonBillId) {
                            if (modelVal) {
                                $scope.isRjectionDisable = 0;
                                obj.remarks = "No Rejection";
                                obj.ApprovedAmount = obj.BillAmount;
                            } else {
                                $scope.isRjectionDisable = obj.commonBillId;
                                obj.remarks = "Bills not received";
                                obj.ApprovedAmount = "0.00";
                            }
                        }
                    });

                }
                if (typeID == 5) {
                    angular.forEach(vm.TravelDetails, function (v) {
                        if (v.commonBillId == obj.commonBillId) {
                            if (modelVal) {
                                $scope.isRjectionDisable = 0;
                                obj.Remarks = "No Rejection";
                                obj.ApprovedAmount = obj.BillAmount;
                            } else {
                                $scope.isRjectionDisable = obj.commonBillId;
                                obj.Remarks = "Bills not received";
                                obj.ApprovedAmount = "0.00";
                            }
                        }
                    });

                }
                vm.calculategrandtotal();
            };
            // select all
            vm.selectApprovalItems = function (id) {

                if (id == 1) {
                    if ($scope.selectApprovalMedItem) {
                        $scope.selectApprovalMedItem = true;
                    } else {
                        $scope.selectApprovalMedItem = false;
                    }
                    if (vm.MedicalDetails != null) {
                        angular.forEach(vm.MedicalDetails, function (item) {
                            item.isMedSelected = $scope.selectApprovalMedItem;
                        });
                    }
                }
                if (id == 2) {
                    if ($scope.selectApprovalTeleItem) {
                        $scope.selectApprovalTeleItem = true;
                    } else {
                        $scope.selectApprovalTeleItem = false;
                    }
                    if (vm.TelephoneDetails != null) {
                        angular.forEach(vm.TelephoneDetails, function (item) {
                            item.isMedSelected = $scope.selectApprovalTeleItem;
                        });
                    }
                }
                if (id == 3) {
                    if ($scope.selectApprovalFuelItem) {
                        $scope.selectApprovalFuelItem = true;
                    } else {
                        $scope.selectApprovalFuelItem = false;
                    }
                    if (vm.FuelDetails != null) {
                        angular.forEach(vm.FuelDetails, function (item) {
                            item.isMedSelected = $scope.selectApprovalFuelItem;
                        });
                    }
                }
                if (id == 4) {
                    if ($scope.selectApprovalDriverItem) {
                        $scope.selectApprovalDriverItem = true;
                    } else {
                        $scope.selectApprovalDriverItem = false;
                    }
                    if (vm.DriverlDetails != null) {
                        angular.forEach(vm.DriverlDetails, function (item) {
                            item.isMedSelected = $scope.selectApprovalDriverItem;
                        });
                    }
                }
                if (id == 5) {
                    if ($scope.selectApprovalTravelItem) {
                        $scope.selectApprovalTravelItem = true;
                    } else {
                        $scope.selectApprovalTravelItem = false;
                    }
                    if (vm.TravelDetails != null) {
                        angular.forEach(vm.TravelDetails, function (item) {
                            item.isMedSelected = $scope.selectApprovalTravelItem;
                        });
                    }
                }
            }
            vm.rejectAllItems = function (typeID) {
                if (typeID == 1) {
                    angular.forEach(vm.MedicalDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = false;
                        v.remarks = "Bills not received";
                        v.ApprovedAmount = "0.00";
                        //}
                    });
                }
                if (typeID == 2) {
                    angular.forEach(vm.TelephoneDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = false;
                        v.remarks = "Bills not received";
                        v.ApprovedAmount = "0.00";
                        //}
                    });
                }
                if (typeID == 3) {
                    angular.forEach(vm.FuelDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = false;
                        v.remarks = "Bills not received";
                        v.ApprovedAmount = "0.00";
                        //}
                    });
                }
                if (typeID == 4) {
                    angular.forEach(vm.DriverlDetails, function (v) {
                        // if (v.isMedSelected) {
                        v.docsReceived = false;
                        v.remarks = "Bills not received";
                        v.ApprovedAmount = "0.00";
                        //}
                    });
                }
                if (typeID == 5) {
                    angular.forEach(vm.TravelDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = false;
                        v.remarks = "Bills not received";
                        v.ApprovedAmount = "0.00";
                        // }
                    });
                }
                vm.calculategrandtotal();
            };

            vm.approveAllItems = function (typeID) {
                if (typeID == 1) {
                    angular.forEach(vm.MedicalDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = true;
                        v.remarks = "No Rejection";
                        v.ApprovedAmount = v.billAmt;
                        // }
                    });
                }

                if (typeID == 2) {
                    angular.forEach(vm.TelephoneDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = true;
                        v.remarks = "No Rejection";
                        v.ApprovedAmount = v.billAmt;
                        //}
                    });
                }
                if (typeID == 3) {
                    angular.forEach(vm.FuelDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = true;
                        v.remarks = "No Rejection";
                        v.ApprovedAmount = v.billAmt;
                        //}
                    });
                }
                if (typeID == 4) {
                    angular.forEach(vm.DriverlDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = true;
                        v.remarks = "No Rejection";
                        v.ApprovedAmount = v.billAmt;
                        //}
                    });
                }
                if (typeID == 5) {
                    angular.forEach(vm.TravelDetails, function (v) {
                        //if (v.isMedSelected) {
                        v.docsReceived = true;
                        v.remarks = "No Rejection";
                        v.ApprovedAmount = v.billAmt;
                        //}
                    });
                }
                vm.calculategrandtotal();
            };
            // end line
        }
    ]);
})();