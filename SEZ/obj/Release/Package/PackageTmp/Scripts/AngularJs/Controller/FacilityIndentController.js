(function () {
    angular.module('app').controller('FacilityIndentCtrl', [
        '$scope', '$uibModal', '$filter', '$state', 'FacilityIndentService', '$window', '$stateParams',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $stateParams) {
            var vm = this;
            $scope.RequestId = $stateParams.InstaceId;
            $scope.initiator = false;
            if ($scope.RequestId != undefined && $scope.RequestId != "" && $scope.RequestId != null) {
                $scope.initiator = true;
            }

            vm.MinGradeForBasicFac = ["M7","S1","S2","S3","S4","D0","E1","E2","E3","E4"];
            vm.MinGradeForOptionalFac = ["S3","S4","D0","E1","E2","E3","E4"];
            vm.BasicFacility = ["Email ID", "Internet", "Service Desk ID", "Domain ID", "Local Dialing", "Extension Dialing"];
            vm.OptinalFacility = ["STD Dialing", "ISD Dialing", "Lync", "PSTN Audio Conference", "SharePoint Access", "VPN", "Internet access change"];
            vm.checkedBasicFacilty = [];
            vm.checkedOptionalFacilty = [];
            vm.Approvals = [];
            vm.isAddApprPresent = false;
            vm.AdditinalApproval = [];
            vm.FinalApproval = [];
            vm.internetAccessChange = false;
            var ObjectArray = {};
            ObjectArray.IsSelf = true;
            ObjectArray.FirstName = '';
            ObjectArray.LastName = '';
            ObjectArray.MiddleName = '';
            ObjectArray.Email = '';
            ObjectArray.EmpCode = '';
            ObjectArray.BehalfContact = '';
            ObjectArray.Department = '';
            ObjectArray.Grade = '';
            ObjectArray.Designation = '';
            ObjectArray.Company = '';
            ObjectArray.BehalfManger = '';
            ObjectArray.Location = '';
            ObjectArray.FtpInfo = '';
            ObjectArray.BasicFacility = '';
            ObjectArray.OptionalFacility = '';
            ObjectArray.IsPermanent = true;
            ObjectArray.ActionBy = $window.sessionStorage.getItem("DomainId");
            ObjectArray.CurrentUser = $window.sessionStorage.getItem("UserName");
            ObjectArray.CurrentUserEmail = $window.sessionStorage.getItem("Email");
            ObjectArray.open = false;
            vm.GetLoggedEmpInfo = function (email) {
                vm.input = {
                    EmpCode: '',
                    InitiaterEmail: email,
                    DomainId: ''
                }

                api_service.GetEmployeeDetails(vm.input).success(function (data) {
                    vm.InititorGrade = data.GRADE;
                    ObjectArray.SelfFirstName = data.EMPNAME.substr(0, data.EMPNAME.lastIndexOf(" ") + 1);
                    ObjectArray.SelfLastName = data.EMPNAME.substr(data.EMPNAME.lastIndexOf(" ") + 1, data.EMPNAME.length);
                    ObjectArray.SelfEmpCode = data.EMPLOYEENUMBER;
                    ObjectArray.SelfDept = data.DEPARTMENT;
                    ObjectArray.SelfContact = data.MOBILENO;
                    ObjectArray.SelfEmail = data.EMAILID;
                    ObjectArray.SelfDesignation = data.DESIGNATION + ' (' + data.GRADE + ')';
                    ObjectArray.SelfCompany = data.COMPANYNAME + ' (' + data.COMPANYCODE + ')';
                    ObjectArray.SelfLocation = data.EMPLOCATION;
                    vm.Rinput = {
                        EmpCode: data.REPORTINGMANAGER,
                        InitiaterEmail: '',
                        DomainId: ''
                    }
                    api_service.GetEmployeeDetails(vm.Rinput).success(function (res) {
                        ObjectArray.SelfReportingManager = res.EMPNAME + ' (' + res.DOMAINID + ')';
                        vm.RptMgrGrade = res.GRADE;
                        vm.RptMgrEmail = res.EMAILID;
                        vm.RptMgrDomain= res.DOMAINID;
                        vm.RptMgrName = res.EMPNAME;
                    });
                });
            }
            $scope.sDataObject = ObjectArray;

            vm.IsVpnDeviation = false;

            var addApprObj = {};
            addApprObj.ApproverId = "38037";
            addApprObj.ApproverName = "Vilas Uttamrao Bhave";
            addApprObj.ApproverEmail = "VILAS.BHAVE@SUZLON.COM";
            addApprObj.Grade = "M7"; 
            vm.AdditinalApproval.push(addApprObj);

            var addApprObj = {};
            addApprObj.ApproverId = "Helpdesk";
            addApprObj.ApproverName = "";
            addApprObj.ApproverEmail = "";
            addApprObj.Grade = "";
            vm.FinalApproval.push(addApprObj);

            if ($scope.initiator) {
                api_service.GetFacilityRequest($scope.RequestId).success(function (data) {
                    if (data.IsSuccess === "success") {
                        console.log(data);
                        $scope.sDataObject.IsSelf = data.IsSelf;
                        $scope.sDataObject.SelfContact = data.SelfContact;
                        $scope.sDataObject.BehalfContact = data.BehalfContact;
                        vm.checkedBasicFacilty = data.BasicFacility.split(',');
                        vm.checkedOptionalFacilty = data.OptionalFacility.split(',');
                        $scope.sDataObject.FtpInfo = data.FtpInfo;
                        $scope.sDataObject.FirstName = data.FirstName;
                        $scope.sDataObject.MiddleName = data.MiddleName;
                        $scope.sDataObject.LastName = data.LastName;
                        $scope.sDataObject.EmpCode = data.EmpCode;
                        $scope.sDataObject.EmailId = data.EmailId;
                        $scope.sDataObject.Department = data.Department;
                        $scope.sDataObject.Designation = data.Designation;
                        $scope.sDataObject.Grade = data.Grade;
                        $scope.sDataObject.BehalfManger = data.BehalfManger;
                        $scope.sDataObject.BehalfMangerEmail = data.BehalfMangerEmail;
                        $scope.sDataObject.Location = data.Location;
                        $scope.sDataObject.Company = data.Company;
                        $scope.sDataObject.STDDialing = data.StdDialing;
                        $scope.sDataObject.ISDDialing = data.IsdDialing;
                        $scope.sDataObject.Lync = data.Lync;
                        $scope.sDataObject.PSTNAudioConference = data.PstnAudioConference;
                        $scope.sDataObject.SharePointAccess = data.SharepointAccess;
                        $scope.sDataObject.VPN = data.Vpn;
                        $scope.sDataObject.Internetaccesschange = data.InternetAccessChange;
                        $scope.sDataObject.IsPermanent = data.IsPermanent;
                        $scope.sDataObject.EndDate = data.EndDate;
                        console.log($scope.sDataObject);
                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
            }

            vm.loadDependency = function () {
                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        vm.WorkFlowHistory = reshistry;
                    }
                });
            }

            vm.removeApproval = function ($index) {
                vm.Approvals.splice($index, 1);
            }

            $scope.openDatePicker = function (item, $event, alternate) {
                $event.preventDefault();
                $event.stopPropagation();
                item.open = true;
                item.ISopen = false;
                item.ToDateFlag = false;
            };

            $scope.postDatePickerData = {
                format: 'dd-MMM-yyyy',
                dueDate: { open: true },
                startDate: { open: false },
                extendDueDate: { open: false },
                minDate: { minDate: new Date() }
            }

            vm.toggleBasicCheck = function (item) {
                if (vm.checkedBasicFacilty.indexOf(item) === -1) {
                    vm.checkedBasicFacilty.push(item);
                } else {
                    vm.checkedBasicFacilty.splice(vm.checkedBasicFacilty.indexOf(item), 1);
                }
                $scope.sDataObject.BasicFacility = vm.checkedBasicFacilty.toString();
            }

            vm.toggleOptinalCheck = function (item) {
                console.log(item);
                if (vm.checkedOptionalFacilty.indexOf(item) === -1) {
                    vm.checkedOptionalFacilty.push(item);
                    if (item === "VPN" || item === "Internet access change") {
                        vm.IsVpnDeviation = true;
                        toastr.info("Request raised for VPN/Internet Access Change shall be forwarded to network & security head - Abhijeet Adhav for approval", "Employee self services");
                    }
                    if (item === "Internet access change") {
                        vm.internetAccessChange = true;
                    }
                } else {
                    vm.checkedOptionalFacilty.splice(vm.checkedOptionalFacilty.indexOf(item), 1);
                    if (vm.checkedOptionalFacilty.indexOf("VPN") === -1 && vm.checkedOptionalFacilty.indexOf("Internet access change") === -1) {
                        vm.IsVpnDeviation = false;
                    }
                    if (item === "Internet access change") {
                        vm.internetAccessChange = false;
                        $scope.sDataObject.IsPermanent = true;
                        $scope.sDataObject.EndDate = '';
                    }
                }
                $scope.sDataObject.OptionalFacility = vm.checkedOptionalFacilty.toString();
            }

            vm.addApproval = function () {
                $scope.EmpSearch = {};
                vm.EmpData = [];
                $("#SearchEmployeeInformation").modal('show');
            }

            vm.searchEmployeeDetails = function () {
                api_service.getEmployeeDetails($scope.EmpSearch).success(function (res) {
                    vm.EmpData = res;
                });
            }

            vm.resetEmpModal = function () {
                $scope.EmpSearch = {};
            }

            vm.GetSelectedEmployee = function (sValue) {
                console.log(sValue);
                vm.isAddApprPresent = true;
                var addApprObj = {};
                addApprObj.ApproverId = sValue.DomainId;
                addApprObj.ApproverName = sValue.FirstName;
                addApprObj.ApproverEmail = sValue.Email;
                addApprObj.Grade = sValue.EmpGrade;
                if ($scope.sDataObject.OptionalFacility != "") {
                    if (vm.MinGradeForOptionalFac.indexOf(sValue.EmpGrade) === -1) {
                        toastr.warning("please select approver who grade is above S3","Employee self services");
                        return false;
                    }
                    else {
                        vm.Approvals.push(addApprObj);
                    }
                }
                
                $("#SearchEmployeeInformation").modal('hide');
            }

            vm.GetselectapprCount = function() {
                return vm.Approvals.filter(x => x.Grade == "S3" || x.Grade == "S4" || x.Grade == "D0" || x.Grade == "E1" || x.Grade == "E2" || x.Grade == "E3" || x.Grade == "E4").length;
            }

            vm.IsModalValid = function () {
                debugger;
                vm.validMessage = '';
                var res = $scope.sDataObject;
                
                if (res.ActionBy == undefined || res.ActionBy == null || res.ActionBy == "") {
                    vm.validMessage = "Domain Id is required";
                    return false;
                }

                if (res.OptionalFacility == "" && res.BasicFacility == "") {
                    vm.validMessage = "Check at least one facility from basic or optional facility";
                    return false;
                }
                
                if (res.BasicFacility != "") {
                    if (vm.Approvals.length === 0 && vm.MinGradeForBasicFac.indexOf(vm.InititorGrade) === -1 && vm.MinGradeForBasicFac.indexOf(vm.RptMgrGrade) === -1) {
                        vm.validMessage = "Please add a approval";
                        return false;
                    } else if (vm.MinGradeForBasicFac.indexOf(vm.InititorGrade) === -1 && vm.MinGradeForBasicFac.indexOf(vm.RptMgrGrade) !== -1) {
                        var addApprObj = {};
                        addApprObj.ApproverId = vm.RptMgrDomain;
                        addApprObj.ApproverName = vm.RptMgrName;
                        addApprObj.ApproverEmail = vm.RptMgrEmail;
                        addApprObj.Grade = vm.RptMgrGrade;
                        if (vm.Approvals.filter(x=>x.ApproverId==vm.RptMgrDomain).length == 0){
                            vm.isAddApprPresent = true;
                            vm.Approvals.push(addApprObj);
                        }
                    }
                }

                if (res.OptionalFacility != "") {
                    if (vm.GetselectapprCount() === 0 && vm.MinGradeForOptionalFac.indexOf(vm.InititorGrade) === -1 && vm.MinGradeForOptionalFac.indexOf(vm.RptMgrGrade) === -1) {
                        vm.validMessage = "Please add a approval";
                        return false;
                    } else if (vm.MinGradeForOptionalFac.indexOf(vm.InititorGrade) === -1 && vm.MinGradeForOptionalFac.indexOf(vm.RptMgrGrade) !== -1) {
                        var addApprObj = {};
                        addApprObj.ApproverId = vm.RptMgrDomain;
                        addApprObj.ApproverName = vm.RptMgrName;
                        addApprObj.ApproverEmail = vm.RptMgrEmail;
                        addApprObj.Grade = vm.RptMgrGrade;
                        if (vm.Approvals.filter(x=>x.ApproverId == vm.RptMgrDomain).length == 0) {
                            vm.isAddApprPresent = true;
                            vm.Approvals.push(addApprObj);
                        }
                        //if (vm.Approvals.length > 0) {
                        //    angular.forEach(vm.Approvals, function (item) {
                        //        if (!(vm.RptMgrDomain == item.ApproverId)) {
                        //            vm.isAddApprPresent = true;
                        //            vm.Approvals.push(addApprObj);
                        //        }
                        //    });
                        //} else {
                        //    vm.isAddApprPresent = true;
                        //    vm.Approvals.push(addApprObj);
                        //}
                    }
                }

                if (!res.IsSelf) {
                    if (res.FirstName == undefined || res.FirstName == null || res.FirstName == "") {
                        vm.validMessage = "First name is required";
                        return false;
                    }

                    if (res.EmailId == undefined || res.EmailId == null || res.EmailId == "") {
                        vm.validMessage = "Email Id is required";
                        return false;
                    }
                    if (res.LastName == undefined || res.LastName == null || res.LastName == "") {
                        vm.validMessage = "Last name is required";
                        return false;
                    }
                    if (res.BehalfContact == undefined || res.BehalfContact == null || res.BehalfContact == "") {
                        vm.validMessage = "Behalf contacts number is required";
                        return false;
                    }
                    if (res.Department == undefined || res.Department == null || res.Department == "") {
                        vm.validMessage = "Department is required";
                        return false;
                    }
                    if (res.Grade == undefined || res.Grade == null  || res.Grade == "") {
                        vm.validMessage = "Grade is required";
                        return false;
                    }
                    if (res.BehalfManger == undefined || res.BehalfManger == null || res.BehalfManger == "") {
                        vm.validMessage = "Behalf Manager is required";
                        return false;
                    }
                    if (res.Company == undefined || res.Company == null || res.Company == "") {
                        vm.validMessage = "Company is required";
                        return false;
                    }
                    if (res.Location == undefined || res.Location == null || res.Location == "") {
                        vm.validMessage = "Location is required";
                        return false;
                    }
                }
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "Comments is required";
                    return false;
                }
                return true;
            }

            vm.CreateFacilityRequest = function () {
                debugger;
                if (vm.IsModalValid()) {
                    console.log(vm.AdditinalApproval);
                    if (vm.IsVpnDeviation) {
                        $scope.sDataObject.approvals = vm.Approvals.concat(vm.AdditinalApproval).concat(vm.FinalApproval);
                    } else {
                        $scope.sDataObject.approvals = vm.Approvals.concat(vm.FinalApproval);
                    }
                    api_service.CreateFacilityIndent($scope.sDataObject).success(function (res) {
                        console.log(res);
                        if (res.IsSuccess === "success") {
                            vm.redirectToInstance();
                            toastr.success(res.sMessage, "Employee Self Services");
                        } else {
                            toastr.error(res.sMessage, "Employee Self Services");
                        }
                    });
                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services")
                }
            }

            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }

            vm.closeCurrentTab = function () {
                if ($scope.initiator) {
                    $window.close();
                } else {
                    $state.go('Instance/index');
                }
            }
            //Bind Department
            vm.GetDepartment = function () {
                api_service.getDepartment().success(function (res) {
                    vm.DepartmentList = res;
                });
            }
            //Bind Grade
            vm.GetGrade = function () {
                api_service.getGrade().success(function (res) {
                    vm.GradeList = res;
                });
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetLoggedEmpInfo(sEmailId);
                    vm.GetDepartment();
                    vm.GetGrade();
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