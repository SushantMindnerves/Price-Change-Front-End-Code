(function () {
    
    angular.module('app').controller('MBDUSER', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', 'UserInfoService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, UserInfoService, $window) {
            var mbd = this;
            mbd.MBDUSERDataInfo = [];
            mbd.MBDUserDetails = {};
            mbd.RoleData = [];
            mbd.StateData = [];
            mbd.GetMBDUSERDATA = function () {
                api_service.GetMBDUSERDATA().success(function (data) {
                    mbd.MBDUSERDataInfo = data;
                    angular.element(document).ready(function () {
                        dTable = $('#tblUSERMASTER')
                        dTable.DataTable();
                    });

                })
            };

            mbd.GetMBDMASTERDATA = function () {
                api_service.GetMBDMASTERDATA().success(function (data) {
                    
                    mbd.RoleData = data._rolelist;
                    mbd.StateData = data._statelist;
                })
            };

            mbd.addNEWUSER = function () {
                mbd.GetMBDMASTERDATA();
                $('#UMModal').modal({ backdrop: 'static', keyboard: false })
                $('#UMModal').modal('show');
            };

            mbd.EditUser = function (mbduserID) {
                api_service.EditUser(mbduserID).success(function (data) {
                    console.log(data);
                    $('#UMModal').modal({ backdrop: 'static', keyboard: false })
                    $('#UMModal').modal('show');
                    $scope.sValueObject.userID = data.mbduserID;
                    $scope.sValueObject.Domainid = data.mbduserDomainId;
                    $scope.sValueObject.userDomainid = data.mbduserDomainId;
                    $scope.sValueObject.Username = data.mbduserfullName;
                    $scope.sValueObject.emailid = data.mbduserEmailID;
                    $scope.sValueObject.mbdroleID = data.mbduserRoleName;
                    $scope.sValueObject.StateCode = data.mbduserStateName;
                    if ($scope.sValueObject.mbdroleID == "1" || $scope.sValueObject.mbdroleID == "2" || $scope.sValueObject.mbdroleID == "3" || $scope.sValueObject.mbdroleID == "4" || $scope.sValueObject.mbdroleID == "10" || $scope.sValueObject.mbdroleID == "16" || $scope.sValueObject.mbdroleID == "17") {
                        $scope.sValueObject.statelistvisible = true;
                    }
                    else {
                        $scope.sValueObject.statelistvisible = false;
                    }
                    
                })
            };

            mbd.EditUserInActive = function (mbduserID)
            {
                api_service.MBDUSERINACTIVE(mbduserID).success(function (data) {
                    mbd.GetMBDUSERDATA();
                })
            }

            mbd.EditUserActive = function (mbduserID) {
                api_service.MBDUSERACTIVE(mbduserID).success(function (data) {
                    mbd.GetMBDUSERDATA();
                })
            }

            mbd.SubmitUSERDATA = function () {
                debugger;
                if(mbd.validateUser())
                {
                    var _MBDUserModel = mbd.MBDUserDetails;
                    _MBDUserModel.mbduserID = $scope.sValueObject.userID == undefined ? "0" : $scope.sValueObject.userID;
                    _MBDUserModel.mbduserDomainId = $scope.sValueObject.userDomainid == undefined ? "" : $scope.sValueObject.userDomainid;
                    _MBDUserModel.mbduserfullName = $scope.sValueObject.Username == undefined ? "" : $scope.sValueObject.Username;
                    _MBDUserModel.mbduserEmailID = $scope.sValueObject.emailid == undefined ? "" : $scope.sValueObject.emailid;
                    _MBDUserModel.mbduserRoleName = $scope.sValueObject.mbdroleID == undefined ? "" : $scope.sValueObject.mbdroleID;
                    if ($scope.sValueObject.mbdroleID == "1" || $scope.sValueObject.mbdroleID == "2" || $scope.sValueObject.mbdroleID == "3" || $scope.sValueObject.mbdroleID == "4" || $scope.sValueObject.mbdroleID == "10" || $scope.sValueObject.mbdroleID == "16" || $scope.sValueObject.mbdroleID == "17") {
                        _MBDUserModel.mbduserStateName = $scope.sValueObject.StateCode == undefined ? "" : $scope.sValueObject.StateCode;
                    }
                    else {
                        _MBDUserModel.mbduserStateName = "";
                    }

                    api_service.submitUserData(_MBDUserModel).success(function (data) {
                        if (data.statusCode == '200') {
                            mbd.ClearUserdata();
                            mbd.GetMBDUSERDATA();
                            $state.go('OMS/MBDUSERINFO');
                            toastr.success('Submitted Successfuly', 'MBD');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };
            mbd.ClearUserdata = function () {
                $scope.sValueObject.userID ="0";
                $scope.sValueObject.Domainid = "";
    $scope.sValueObject.userDomainid ="";
    $scope.sValueObject.Username ="";
    $scope.sValueObject.emailid ="";
    $scope.sValueObject.mbdroleID ="";
    $scope.sValueObject.StateCode = "";
    $('#UMModal').modal('hide');
            };

            mbd.ClosePoPup = function () {
                $scope.sValueObject.userID = "0";
                $scope.sValueObject.Domainid = "";
                $scope.sValueObject.userDomainid = "";
                $scope.sValueObject.Username = "";
                $scope.sValueObject.emailid = "";
                $scope.sValueObject.mbdroleID = "";
                $scope.sValueObject.StateCode = "";
                $('#UMModal').modal('hide');
            };

            mbd.validateUser=function()
            {
                if ($scope.sValueObject.userDomainid == null || $scope.sValueObject.userDomainid == "undefined" || $scope.sValueObject.userDomainid == "") {
                    return false;
                    toastr.warning('Enter valid User', 'MBD');
                }
                
                if ($scope.sValueObject.emailid == null && $scope.sValueObject.emailid == "undefined") {
                    return false;
                    toastr.warning('Enter valid User', 'MBD');
                }
                if ($scope.sValueObject.mbdroleID == null && $scope.sValueObject.mbdroleID == "undefined") {
                    return false;
                    toastr.warning('Please select valid role', 'MBD');
                }

                if ($scope.sValueObject.mbdroleID == "1" || $scope.sValueObject.mbdroleID == "2" || $scope.sValueObject.mbdroleID == "3" || $scope.sValueObject.mbdroleID == "4" || $scope.sValueObject.mbdroleID == "10" || $scope.sValueObject.mbdroleID == "16" || $scope.sValueObject.mbdroleID == "17") {
                    if ($scope.sValueObject.StateCode == null && $scope.sValueObject.StateCode == "undefined") {
                        return false;
                        toastr.warning('Please select State Name', 'MBD');
                    }
                }
                return true;
            }
            mbd.GetUSERADDATA = function () {

                if ($scope.sValueObject.Domainid != null && $scope.sValueObject.Domainid != "undefined") {
                    var sResult = UserInfoService.GetUser($scope.sValueObject.Domainid, "inhouse@12345");
                    console.log(sResult);
                    sResult.then(function (response) {

                        if (response != null && response.status == 200 && response.statusText == "OK") {

                            var DomainId = response.data.Domain;
                            var Email = response.data.Email;
                            var EmpCode = response.data.EmpId;
                            var UserName = response.data.UserName;
                            $scope.sValueObject.userDomainid = response.data.Domain;
                            $scope.sValueObject.Username = response.data.UserName;
                            $scope.sValueObject.emailid = response.data.Email;
                        }
                        else {
                            toastr.warning('Invalid UserId or Password', 'SEZ');
                        }
                    }, function (error) {
                        toastr.warning("Invalid UserId or Password", 'SEZ');
                    });
                }

            };

            mbd.GetrolewiseStateList = function (roleID) {
                if (roleID == "1" || roleID == "2" || roleID == "3" || roleID == "4" || roleID == "10" || roleID == "16" || roleID == "17")
                {
                   $scope.sValueObject.statelistvisible = true;
                }
                else
                {
                    $scope.sValueObject.statelistvisible = false;
                }

            };
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                mbd.GetMBDUSERDATA();
            }
        }])

})();
