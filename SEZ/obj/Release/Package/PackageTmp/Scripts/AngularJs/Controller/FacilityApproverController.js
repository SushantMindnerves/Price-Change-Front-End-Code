(function () {
    angular.module('app').controller('FacilityIndentApprCtrl', [
        '$scope', '$uibModal', '$filter', '$state', 'FacilityIndentService', '$window', '$stateParams',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $stateParams) {
            var vm = this;
            $scope.RequestId = $stateParams.portfolioId;
            console.log('Approval : ' + $scope.RequestId);
            vm.BasicFacility = ["Email ID", "Internet", "Service Desk ID", "Domain ID", "Local Dialing", "Extension Dialing"];
            vm.OptinalFacility = ["STD Dialing", "ISD Dialing", "Lync", "PSTN Audio Conference", "SharePoint Access", "VPN", "Internet access change"];
            vm.checkedBasicFacilty = [];
            vm.checkedOptionalFacilty = [];
            vm.Approvals = [];
            vm.isAddApprPresent = false;
            vm.AdditinalApproval = [];
            vm.internetAccessChange = false;
            var ObjectArray = {};
            ObjectArray.IsSelf = true;
            ObjectArray.FirstName = '';
            ObjectArray.LastName = '';
            ObjectArray.MiddleName = '';
            ObjectArray.EmailId = '';
            ObjectArray.EmpCode = '';
            ObjectArray.RequestId = $scope.RequestId;
            ObjectArray.BehalfContact = '';
            ObjectArray.Department = '';
            ObjectArray.Designation = '';
            ObjectArray.Company = '';
            ObjectArray.BehalfManger = '';
            ObjectArray.BehalfMangerEmail = '';
            ObjectArray.Location = '';
            ObjectArray.FtpInfo = '';
            ObjectArray.BasicFacility = '';
            ObjectArray.OptionalFacility = '';
            ObjectArray.IsPermanent = true;
            ObjectArray.ActionBy = $window.sessionStorage.getItem("DomainId");
            ObjectArray.CurrentUser = $window.sessionStorage.getItem("UserName");
            ObjectArray.CurrentUserEmail = $window.sessionStorage.getItem("Email");
            ObjectArray.open = false;
            $scope.sDataObject = ObjectArray;

            vm.RequestDetails = function () {
                api_service.GetFacilityRequest($scope.RequestId).success(function (data) {
                    console.log(data);
                    if (data.IsSuccess === "success") {
                        if ($scope.RequestId == data.ActionBy) {
                            $scope.NeedAmendment = true;
                        } else {
                            $(".approval").addClass("panel-readonly");
                            $(".btn-calendar").addClass("panel-readonly");
                        }

                        $scope.sDataObject.IsSelf = data.IsSelf;
                        $scope.sDataObject.SelfContact = data.SelfContact;
                        $scope.sDataObject.BehalfContact = data.BehalfContact;
                        $scope.sDataObject.BasicFacility = data.BasicFacility;
                        $scope.sDataObject.OptionalFacility = data.OptionalFacility;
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
                        vm.RequesterId = data.ActionBy;

                        if (vm.checkedOptionalFacilty.indexOf("Internet access change") === -1) {
                            vm.internetAccessChange = false;
                        } else {
                            vm.internetAccessChange = true;
                        }

                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
            }

            
            vm.loadDependency = function () {
                vm.input = {
                    EmpCode: '',
                    InitiaterEmail: '',
                    DomainId: vm.RequesterId
                }
                api_service.GetEmployeeDetails(vm.input).success(function (data) {
                    $scope.sDataObject.SelfFirstName = data.EMPNAME.substr(0, data.EMPNAME.lastIndexOf(" ") + 1);
                    $scope.sDataObject.SelfLastName = data.EMPNAME.substr(data.EMPNAME.lastIndexOf(" ") + 1, data.EMPNAME.length);
                    $scope.sDataObject.SelfEmpCode = data.EMPLOYEENUMBER;
                    $scope.sDataObject.SelfDept = data.DEPARTMENT;
                    $scope.sDataObject.SelfContact = data.MOBILENO;
                    $scope.sDataObject.SelfEmail = data.EMAILID;
                    $scope.sDataObject.SelfDesignation = data.DESIGNATION + ' (' + data.GRADE + ')';
                    $scope.sDataObject.SelfCompany = data.COMPANYNAME + ' (' + data.COMPANYCODE + ')';
                    $scope.sDataObject.SelfLocation = data.EMPLOCATION;
                    vm.Rinput = {
                        EmpCode: data.REPORTINGMANAGER,
                        InitiaterEmail: '',
                        DomainId: ''
                    }
                    api_service.GetEmployeeDetails(vm.Rinput).success(function (res) {
                        $scope.sDataObject.SelfReportingManager = res.EMPNAME + ' (' + res.DOMAINID + ')';
                    });
                });
                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        vm.WorkFlowHistory = reshistry;
                    }
                });
            }

            vm.IsModalValid = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "Comments is required";
                    return false;
                }
                return true;
            }

            vm.ApproveFacilityRequest = function () {
                
                if (vm.IsModalValid()) {
                    api_service.ApproveFacilityIndent($scope.sDataObject).success(function (res) {
                        console.log(res);
                        if (res.IsSuccess === "success") {
                            vm.redirectToTask();
                            toastr.success(res.sMessage, "Employee Self Services");
                        } else {
                            toastr.error(res.sMessage, "Employee Self Services");
                        }
                    });
                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services")
                }
            }

            vm.RejectFacilityRequest = function () {
                if (vm.IsModalValid()) {
                    api_service.RejectFacilityIndent($scope.sDataObject).success(function (res) {
                        if (res.IsSuccess === "success") {
                            vm.redirectToTask();
                            toastr.success(res.sMessage, "Employee Self Services");
                        } else {
                            toastr.error(res.sMessage, "Employee Self Services");
                        }
                    });
                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services")
                }
            }

            vm.redirectToTask = function () {
                $state.go('Task/index');
            }

            vm.closeCurrentTab = function () {
                $window.close();
            }

            //Export to Excel

            vm.ExporttoExcel_FiDetails = function ()
            {
                var EmailId;
                var RaisedType;
                var RequestId;
                RaisedType = $scope.sDataObject.IsSelf;
                RequestId = $scope.sDataObject.RequestId;
                console.log("test", $scope.sDataObject.IsSelf)
                if (RaisedType == true) {
                    EmailId = $scope.sDataObject.SelfEmail;

                }
                else
                {
                    EmailId = $scope.sDataObject.EmailId;
                }
                var data = api_service.getFiDetails_ExportToExcel(EmailId, RaisedType, RequestId);
                setTimeout(function () { location.href = data; }, 100);

            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.RequestDetails();
                    debugger;
                    if (sEmailId == "helpdesk@suzlon.com")
                    {
                        document.getElementById("btnExportToExcel").style.visibility = "visible";
                    }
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