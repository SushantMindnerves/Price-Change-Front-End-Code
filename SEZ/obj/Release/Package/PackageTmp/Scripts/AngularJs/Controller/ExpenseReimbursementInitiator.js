(function () {

    /*
    angular.module('app').controller('SalaryReimbursementApprover', [
        '$scope', '$uibModal', '$filter', '$stateParams',
        'SalaryReimbursementService', '$window', '$state',
        function ($scope, $uibModal, $filter, $stateParams,
            salaryReimbursementService, $window, $state) {
    */

    angular.module('app').controller('ExpRemIntCtlr', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'ExpenseReimbursementService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;

            $scope.RequestId = $stateParams.InstaceId;
            
            console.log("$scope.RequestId :-", $scope.RequestId);

            //common variables
            $scope.InitiatorEmpCode = ""
            $scope.InitiatorDomainId = ""

            var myDate = new Date();
            vm.SAPEmployeeDetails = {};
            $scope.VRType = null;
            $scope.Grand_Amount_Total = 0;
            $scope.Grand_ApprovedAmount_Total = 0;
            

       //     $scope.EmployeeReportingLine = null;

            //Conveyance Variables
            $scope.IsShowConveyancePanel = false;
            //$scope.IsShowConveyancePanelFooter = false;
            $scope.ConveyanceReimbursement = [];
            $scope.ConveyanceReimbursement_Amount_Total = 0;
            $scope.ConveyanceReimbursement_ApprovedAmount_Total = 0;
            $scope.ConveyanceReimbursement_RejectedAmount_Total = 0;

            //Others Variables
            $scope.IsShowOtherPanel = false;
            //$scope.IsShowOtherPanelFooter = false;
            $scope.OtherReimbursement = [];
            $scope.OtherReimbursement_Amount_Total = 0;
            $scope.OtherReimbursement_ApprovedAmount_Total = 0;
            $scope.OtherReimbursement_RejectedAmount_Total = 0;

            //Mobile Variables
            $scope.IsShowMobilePanel = false;
            //$scope.IsShowMobilePanelFooter = false;
            //$scope.EmployeeMobileExpenseLimit = 0;
            $scope.MobileReimbursement = [];
            $scope.MobileReimbursement_Amount_Total = 0;
            $scope.MobileReimbursement_ApprovedAmount_Total = 0;
            $scope.MobileReimbursement_RejectedAmount_Total = 0;
          
           
            vm.CalculateApprovedTotal = function () {
                // if (_tabName === "MOBR") {
                var _totalM = 0; var _remarkcount = 0;
                
                angular.forEach($scope.MobileReimbursement, function (v) {
                    if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                        if (v.ApprovedAmount != null && v.ApprovedAmount != undefined) {
                            _totalM += parseFloat(v.ApprovedAmount);
                        }
                    }
                    if (v.ApproverRemarks != null && v.ApproverRemarks != undefined && v.ApproverRemarks.length > 0)
                        _remarkcount++;
                });
                $scope.MobileReimbursement_ApprovedAmount_Total = _totalM;
                //  }
                //   else if (_tabName === "CONR") {
                var _totalC = 0; 
                angular.forEach($scope.ConveyanceReimbursement, function (v) {
                    console.log();
                    if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                        if (v.ApprovedAmount != null && v.ApprovedAmount != undefined) {
                            _totalC += parseFloat(v.ApprovedAmount);
                        }
                    }
                    if (v.ApproverRemarks != null && v.ApproverRemarks != undefined && v.ApproverRemarks.length > 0)
                        _remarkcount++;
                });
                $scope.ConveyanceReimbursement_ApprovedAmount_Total = _totalC;
                // }
                // else if (_tabName === "OTHR") {
                var _totalO = 0;
                angular.forEach($scope.OtherReimbursement, function (v) {
                    if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                        if (v.ApprovedAmount != null && v.ApprovedAmount != undefined) {
                            _totalO += parseFloat(v.ApprovedAmount);
                        }
                    }
                    if (v.ApproverRemarks != null && v.ApproverRemarks != undefined && v.ApproverRemarks.length > 0)
                        _remarkcount++;
                });

                $scope.OtherReimbursement_ApprovedAmount_Total = _totalO;

                //  }
                $scope.Grand_ApprovedAmount_Total = $scope.MobileReimbursement_ApprovedAmount_Total +
                $scope.ConveyanceReimbursement_ApprovedAmount_Total + $scope.OtherReimbursement_ApprovedAmount_Total;
                if (_remarkcount > 0) {
                    $scope.OtherReimbursement_RejectedAmount_Total = ($scope.OtherReimbursement_Amount_Total - $scope.OtherReimbursement_ApprovedAmount_Total);
                    $scope.ConveyanceReimbursement_RejectedAmount_Total = ($scope.ConveyanceReimbursement_Amount_Total - $scope.ConveyanceReimbursement_ApprovedAmount_Total);
                    $scope.MobileReimbursement_RejectedAmount_Total = ($scope.MobileReimbursement_Amount_Total - $scope.MobileReimbursement_ApprovedAmount_Total);
                }
            }
            vm.SelectRow = function (sValue) {
                
                if (sValue != null && sValue != undefined) {
                    if (sValue.IsAccepted != null && sValue.IsAccepted != undefined && sValue.IsAccepted == true) {
                        //sValue.IsAccepted = true;
                        sValue.ApprovedAmount = sValue.BillAmount;
                        sValue.ApproverRemarks = "Approved";
                    }
                    else {
                        //sValue.IsAccepted = false;
                        sValue.ApprovedAmount = 0;
                        sValue.ApproverRemarks = "Rejected";
                    }
                }

                vm.CalculateApprovedTotal();
            }

            vm.ApproveAll = function () {
                angular.forEach($scope.MobileReimbursement, function (v) {
                    v.IsAccepted = true;
                    v.ApprovedAmount = v.BillAmount;
                    v.ApproverRemarks = "Approved";
                });

                angular.forEach($scope.ConveyanceReimbursement, function (v) {
                    v.IsAccepted = true;
                    v.ApprovedAmount = v.BillAmount;
                    v.ApproverRemarks = "Approved";
                });

                angular.forEach($scope.OtherReimbursement, function (v) {
                    v.IsAccepted = true;
                    v.ApprovedAmount = v.BillAmount;
                    v.ApproverRemarks = "Approved";
                });
                vm.SelectRow(null);
            }

            vm.RejectAll = function () {

                angular.forEach($scope.MobileReimbursement, function (v) {
                    v.IsAccepted = false;
                    v.ApprovedAmount = 0;
                    v.ApproverRemarks = "Rejected";
                });

                angular.forEach($scope.ConveyanceReimbursement, function (v) {
                    v.IsAccepted = false;
                    v.ApprovedAmount = 0;
                    v.ApproverRemarks = "Rejected";
                });

                angular.forEach($scope.OtherReimbursement, function (v) {
                    v.IsAccepted = false;
                    v.ApprovedAmount = 0;
                    v.ApproverRemarks = "Rejected";
                });

                vm.SelectRow(null);
            }

            function ValidateMe() {

                var isValidate = true;
                var iCount = 0;
                vm.SAPEmployeeDetails.StatusId = "Rejected";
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

                        //if (v.Glcode == null || v.Glcode == undefined || v.Glcode == "" || parseFloat(v.Glcode) == 0) {
                        //    toastr.warning('Please invalid GLCode of Mobile Reimbursement', 'SEZ');
                        //    return isValidate;
                        //}

                        if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                            vm.SAPEmployeeDetails.StatusId = "Accepted";
                        }
                    }
                });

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

                        if (v.BillNumber == null || v.BillNumber == undefined || v.BillNumber == "") {
                            toastr.warning('Please input Bill Number in Conveyance Reimbursement', 'SEZ');
                            return isValidate = false;
                        }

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

                        if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                            vm.SAPEmployeeDetails.StatusId = "Accepted";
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

                        if (v.IsAccepted != null && v.IsAccepted != undefined && v.IsAccepted == true) {
                            vm.SAPEmployeeDetails.StatusId = "Accepted";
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

                if (iCount == 0) {
                    toastr.warning('Please fill data for the Reimbursement.', 'SEZ');
                    return isValidate = false;
                }

                //if (vm.IsDeclaretionAccepted == null || vm.IsDeclaretionAccepted == undefined || vm.IsDeclaretionAccepted == false) {
                //    toastr.warning('Please accept declaration by checking below checkbox to submit Reimbursement.', 'SEZ');
                //    return isValidate = false;
                //}

                return isValidate;
            }

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
                $(".modal-backdrop").css('display', 'none');
            }

           
           

            //get SAPEmployee data
            vm.getSAPEmployeeDetails = function () {
                
                if ($scope.InitiatorEmpCode != null && $scope.InitiatorEmpCode != undefined && $scope.InitiatorEmpCode != "" &&
                    $scope.InitiatorDomainId != null && $scope.InitiatorDomainId != undefined && $scope.InitiatorDomainId != "") {

                    // vm.sumbmissionDate = new Date();
                    // vm.sumbmissionDate = vm.getDateProperFormat(vm.sumbmissionDate);
                    vm.input = {
                        InitiaterEmail: '',
                        DomainId: $scope.InitiatorDomainId,
                        RequestType: 'INIT'
                    }

                    api_service.GetEmployeeDetails(vm.input).success(function (data) {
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
                            vm.input =
                                {
                                    'EmpCode': data.EMPLOYEENUMBER,
                                    'SDate': vm.sumbmissionDate,
                                    'RequestType': vm.requestType
                                };
                            $scope.CalculateBillTotal();
                            vm.CalculateApprovedTotal();
                        }
                        else {
                            toastr.warning('User info not found.', 'SEZ');
                        }
                    })
                }
            };

            $scope.CalculateBillTotal = function () {
                var _totalM = 0;
                angular.forEach($scope.MobileReimbursement, function (v) {
                    //if (v.BillAmount != null && v.BillAmount != undefined) {
                    if (v.BillAmount) {
                        _totalM += parseFloat(v.BillAmount);
                    }
                });
                $scope.MobileReimbursement_Amount_Total = _totalM;
                //$scope.MobileReimbursement_RejectedAmount_Total = _totalM;

                var _totalC = 0;
                angular.forEach($scope.ConveyanceReimbursement, function (v) {
                    //if (v.BillAmount != null && v.BillAmount != undefined) {
                    if (v.BillAmount) {
                        _totalC += parseFloat(v.BillAmount);
                    }
                });
                $scope.ConveyanceReimbursement_Amount_Total = _totalC;
                //$scope.ConveyanceReimbursement_RejectedAmount_Total = _totalC;

                var _totalO = 0;
                angular.forEach($scope.OtherReimbursement, function (v) {
                    //if (v.BillAmount != null && v.BillAmount != undefined) {
                    if (v.BillAmount) {
                        _totalO += parseFloat(v.BillAmount);
                    }
                });
                $scope.OtherReimbursement_Amount_Total = _totalO;
                //$scope.OtherReimbursement_RejectedAmount_Total = _totalO;

                $scope.Grand_Amount_Total = $scope.MobileReimbursement_Amount_Total +
                                          $scope.ConveyanceReimbursement_Amount_Total +
                                          $scope.OtherReimbursement_Amount_Total;
            }

            vm.GetReimbursementRequestDeatils = function () {
                api_service.getReimbursementRequestDeatils($scope.RequestId).success(function (data) {
                    debugger;
                    $scope.StatusId = null;
                    console.log("GetReimbursementRequestDeatils :-", data);
                    if (data != null &&
                        data != undefined &&
                        data.InitiatorEmpCode != null &&
                        data.InitiatorEmpCode != undefined &&
                        data.InitiatorEmpCode != "") {

                        if (data.lstConveyanceReimbursement != null &&
                            data.lstConveyanceReimbursement != undefined &&
                            data.lstConveyanceReimbursement.length > 0 &&
                            data.lstConveyanceReimbursement[0].IsSuccess == "success") {

                            $scope.ConveyanceReimbursement = data.lstConveyanceReimbursement;
                            $scope.InitiatorEmpCode = data.InitiatorEmpCode;
                            $scope.InitiatorDomainId = data.InitiatorDomainId;
                            vm.sumbmissionDate = data.CreatedOn;
                            $scope.IsShowConveyancePanel = true;
                            $scope.StatusId = data.lstConveyanceReimbursement[0].StatusId
                        }


                        if (data.lstOtherReimbursement != null &&
                            data.lstOtherReimbursement != undefined &&
                            data.lstOtherReimbursement.length > 0 &&
                            data.lstOtherReimbursement[0].IsSuccess == "success") {

                            $scope.OtherReimbursement = data.lstOtherReimbursement;
                            $scope.InitiatorEmpCode = data.InitiatorEmpCode;
                            $scope.InitiatorDomainId = data.InitiatorDomainId;
                            vm.sumbmissionDate = data.CreatedOn;
                            $scope.IsShowOtherPanel = true;
                            $scope.StatusId = data.lstOtherReimbursement[0].StatusId
                        }

                        if (data.lstMobileReimbursement != null &&
                           data.lstMobileReimbursement != undefined &&
                           data.lstMobileReimbursement.length > 0 &&
                           data.lstMobileReimbursement[0].IsSuccess == "success") {

                            $scope.MobileReimbursement = data.lstMobileReimbursement;
                            $scope.InitiatorEmpCode = data.InitiatorEmpCode;
                            $scope.InitiatorDomainId = data.InitiatorDomainId;
                            $scope.MobileReimbursement.ServiceProvider = data.lstMobileReimbursement[0].ServiceProvider;
                            $scope.MobileReimbursement.MobileNo = data.lstMobileReimbursement[0].MobileNo;
                            $scope.MobileReimbursement.Rent = data.lstMobileReimbursement[0].Rent;
                            $scope.MobileReimbursement.Usage = data.lstMobileReimbursement[0].Usage;
                            vm.sumbmissionDate = data.CreatedOn;
                            $scope.IsShowMobilePanel = true;
                            $scope.StatusId = data.lstMobileReimbursement[0].StatusId
                        }

                        vm.getSAPEmployeeDetails();

                    }
                    else {
                        console.log("Reimbursement not exist against this request");
                    }
                })
            }
            //

            //pdf download start
            vm.exportToPDF = function () {
                var RequestId = $scope.RequestId;
                var data = api_service.getExportToPDFDownload(RequestId);

                console.log("data:-", data);
                //$timeout(function () {
                    location.href = data;
                //}, 100);
            }
            //pdf download end 

            //Load Form Data

            if (typeof (Storage) !== "undefined" &&
              $scope.RequestId != null &&
              $scope.RequestId != undefined &&
              $scope.RequestId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetReimbursementRequestDeatils();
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