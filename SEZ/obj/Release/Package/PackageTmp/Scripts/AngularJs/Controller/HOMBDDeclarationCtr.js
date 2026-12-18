(function () {
    
    angular.module('app').controller('HOMBD', ['$scope', '$uibModal', '$filter', '$state','$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var hombd = this;
            hombd.MBDDeclarationDetails = {};
            $scope.sDataObject = {};
            hombd.AttachmentArray = [];
            hombd.RestorationList = [{ value: 'Manual', name: 'Manual' }, { value: 'Crane', name: 'Crane' }]

            hombd.GetMBDDetails = function (MBDID) {
                api_service.GetMBDDetails(MBDID).success(function (data) {
                    console.log(data);
                    $scope.sDataObject.MBD_ID = data.mbd_ID;
                    $scope.sDataObject.stateName = data.stateName;
                    $scope.sDataObject.areaName = data.areaName;
                    $scope.sDataObject.siteName = data.siteName;
                    $scope.sDataObject.functionalLocation = data.functionalLocation;
                    $scope.sDataObject.wtgModel = data.wtgModel;
                    $scope.sDataObject.wtgMake = data.wtgMake;
                    $scope.sDataObject.wtgCapacity = data.wtgCapacity;
                    $scope.sDataObject.wtgCustomerName = data.wtgCustomerName;
                    $scope.sDataObject.wtgTypeofTower = data.wtgTypeofTower;
                    $scope.sDataObject.wtgDOC = data.wtgDOC;
                    $scope.sDataObject.dateofbreakdown = data.dateofbreakdown;
                    $scope.sDataObject.ComponentType = data.ComponentType;
                    $scope.sDataObject.ComponentFail = data.ComponentFail;
                    $scope.sDataObject.ClassificationType = data.ClassificationType;
                    $scope.sDataObject.failureReason = data.failureReason;
                    $scope.sDataObject.mbdRemark = data.mbdRemark;
                    $scope.sDataObject.RestorationType = data.RestorationType;
                    $scope.sDataObject.confirmationType = data.confirmationType;
                    $scope.sDataObject.Major_A_Confirmation_Date = data.Major_A_Confirmation_Date;
                    $scope.sDataObject.HOENGComment = data.HOENGComment;
                    hombd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible = (hombd.AttachmentArray == null || hombd.AttachmentArray.length == 0) ? false : true;

                });
            };
            hombd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };

            hombd.backHOMBD = function () {
                if ($window.sessionStorage.getItem('userRoleName') == "HO ELECTRICAL ENGINEERING") {
                    $state.go('OMS/HOMBDIFNO');
                }
                else {
                    $state.go('OMS/HOMMBDIFNO');
                }
            };

            hombd.submitHOMBDeclaration = function () {
                if (hombd.validateValue()) {
                    var _MBDDeclModel = hombd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.RestorationType = $scope.sDataObject.RestorationType;
                    _MBDDeclModel.confirmationType = $scope.sDataObject.confirmationType;
                    _MBDDeclModel.HOENGComment = $scope.sDataObject.HOENGComment;
                    _MBDDeclModel.MBDSTATUS = "MBD DECLARED";
                    _MBDDeclModel.mailType = $window.sessionStorage.getItem('userRoleName') == "HO ELECTRICAL ENGINEERING" ? "HOEE" : "HOME";
                    api_service.submitHOMBDeclaration(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            toastr.success('Submitted Successfuly', 'MBD');
                            if ($window.sessionStorage.getItem('userRoleName') == "HO ELECTRICAL ENGINEERING") {
                                $state.go('OMS/HOMBDIFNO');
                            }
                            else {
                                $state.go('OMS/HOMMBDIFNO');
                            }
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };

            hombd.submitNeedmoreinfo = function () {
                var _MBDDeclModel = hombd.MBDDeclarationDetails;
                _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                _MBDDeclModel.MBDSTATUS = "PENDING WITH SOE HEAD FOR MORE INFORMATION";
                _MBDDeclModel.mailType = $window.sessionStorage.getItem('userRoleName') == "HO ELECTRICAL ENGINEERING" ? "HOEE" : "HOME";
                api_service.submitNeedmoreinfo(_MBDDeclModel).success(function (data) {
                    if (data.statusCode == '200') {
                        toastr.success('Submitted Successfuly', 'MBD');
                        if ($window.sessionStorage.getItem('userRoleName') == "HO ELECTRICAL ENGINEERING") {
                            $state.go('OMS/HOMBDIFNO');
                        }
                        else {
                            $state.go('OMS/HOMMBDIFNO');
                        }
                    }
                    else {
                        toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                    }
                });
            };



            hombd.GetUserrole = function (domainID) {
                api_service.GetUserrole(domainID).success(function (data) {
                    $window.sessionStorage.setItem('userRoleName', data);
                });
            };

            hombd.validateValue = function () {
                if($scope.sDataObject.RestorationType==undefined || $scope.sDataObject.RestorationType=="")
                {
                    toastr.warning('Select Valid Restoration Method', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.confirmationType == undefined || $scope.sDataObject.confirmationType == "") {
                    toastr.warning('Select Valid Major A confirmation', 'MBD');
                    return false;
                }
                return true;
            };


            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                if ($window.sessionStorage.getItem('MBDID') == "0") {
                    $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                }
                else {
                    if ($window.sessionStorage.getItem('MBDID') != $stateParams.MBDID && $stateParams.MBDID != 0) {
                        $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                    }
                }
                hombd.GetMBDDetails($window.sessionStorage.getItem('MBDID'));
                hombd.GetUserrole($window.sessionStorage.getItem('DomainId').replace('.', ''));
            }
        }])
})();