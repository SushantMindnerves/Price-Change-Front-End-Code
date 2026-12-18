(function () {
    
    angular.module('app').controller('SCMMBD', ['$scope', '$uibModal', '$filter', '$state', '$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var mbd = this;
            mbd.MBDDeclarationDetails = {};
            var arrayindex = 0;
            var arrayofferindex = 0;
            mbd.CraneRequisitionArray = [];
            mbd.CraneofferArray = [];
            mbd.approvalArray = [];
            mbd.AttachmentArray = [];
            $scope.sDataObject = {};
            $scope.sDataObject.croffervisible = true;
            $scope.sValueObject = {};
            mbd.addNewCROffer = function () {
                $('#CROfferModal').modal({ backdrop: 'static', keyboard: false })
                $('#CROfferModal').modal('show');
            };

            mbd.GetUserrole = function (domainID) {
                api_service.GetUserrole(domainID).success(function (data) {
                    $window.sessionStorage.setItem('userRoleName', data);
                });
            };

            mbd.GetMBDDetails = function (MBDID) {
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
                    $scope.sDataObject.SMBDHComment = data.SMBDHComment;
                    $scope.sDataObject.actionvisible =data.MBDSTATUS == "PENDING WITH STATE SCM TEAM"?false:true;
                    mbd.CraneRequisitionArray = data.CraneRequisition;
                    mbd.approvalArray = data.MBDApproval;
                    mbd.CraneofferArray=data.MBDCraneOffer;
                    $scope.sDataObject.CR = data.RestorationType == "Crane" ? true : false;
                    $scope.sDataObject.AD =(mbd.approvalArray==null || mbd.approvalArray.length == 0) ? false : true;
                    $scope.sDataObject.croffervisible =(mbd.CraneofferArray==null || mbd.CraneofferArray.length == 0) ? true : false;
                    mbd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible = (mbd.AttachmentArray == null || mbd.AttachmentArray.length == 0) ? false : true;

                });
            };
            mbd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };
            mbd.SubmitCROffer = function () {
                if (mbd.validateCraneoffer()) {
                    if (mbd.CraneofferArray == null) {
                        mbd.CraneofferArray = [];
                        mbd.CraneofferArray.push({
                            CROID: (arrayofferindex + 1),
                            Equipment: $scope.sValueObject.Equipment == undefined ? "" : $scope.sValueObject.Equipment,
                            VendorName: $scope.sValueObject.VendorName == undefined ? "" : $scope.sValueObject.VendorName,
                            craneofferCapacity: $scope.sValueObject.craneofferCapacity == undefined ? "" : $scope.sValueObject.craneofferCapacity,
                            CraneSpecifications: $scope.sValueObject.CraneSpecifications == undefined ? "" : $scope.sValueObject.CraneSpecifications,
                            CraneRate: $scope.sValueObject.CraneRate == undefined ? "" : $scope.sValueObject.CraneRate,
                            MobilizationScope: $scope.sValueObject.MobilizationScope == undefined ? "" : $scope.sValueObject.MobilizationScope,
                            MobilizationRate: $scope.sValueObject.MobilizationRate == undefined ? "" : $scope.sValueObject.MobilizationRate,
                            OfferType: $scope.sValueObject.OfferType == undefined ? "" : $scope.sValueObject.OfferType,
                            noofdaysavailable: $scope.sValueObject.noofdaysavailable == undefined ? "" : $scope.sValueObject.noofdaysavailable,
                            craneavailabledate: $scope.sValueObject.craneavailabledate == undefined ? "" : $scope.sValueObject.craneavailabledate,
                            PaymentTerms: $scope.sValueObject.PaymentTerms == undefined ? "" : $scope.sValueObject.PaymentTerms,
                            contactperson: $scope.sValueObject.contactperson == undefined ? "" : $scope.sValueObject.contactperson,
                            CraneofferRemark: $scope.sValueObject.CraneofferRemark == undefined ? "" : $scope.sValueObject.CraneofferRemark
                        });
                        arrayofferindex = arrayofferindex + 1;
                    }
                    else {
                        var isavailable = false;
                        for (var i = 0; i < mbd.CraneofferArray.length; i++) {
                            if (mbd.CraneofferArray[i].CROID == $scope.sValueObject.CROID) {
                                mbd.CraneofferArray[i].Equipment = $scope.sValueObject.Equipment == undefined ? "" : $scope.sValueObject.Equipment,
                                mbd.CraneofferArray[i].VendorName = $scope.sValueObject.VendorName == undefined ? "" : $scope.sValueObject.VendorName,
                                mbd.CraneofferArray[i].craneofferCapacity = $scope.sValueObject.craneofferCapacity == undefined ? "" : $scope.sValueObject.craneofferCapacity,
                                mbd.CraneofferArray[i].CraneSpecifications = $scope.sValueObject.CraneSpecifications == undefined ? "" : $scope.sValueObject.CraneSpecifications,
                                mbd.CraneofferArray[i].CraneRate = $scope.sValueObject.CraneRate == undefined ? "" : $scope.sValueObject.CraneRate,
                                mbd.CraneofferArray[i].MobilizationScope = $scope.sValueObject.MobilizationScope == undefined ? "" : $scope.sValueObject.MobilizationScope,
                                mbd.CraneofferArray[i].MobilizationRate = $scope.sValueObject.MobilizationRate == undefined ? "" : $scope.sValueObject.MobilizationRate,
                                mbd.CraneofferArray[i].OfferType = $scope.sValueObject.OfferType == undefined ? "" : $scope.sValueObject.OfferType,
                                mbd.CraneofferArray[i].noofdaysavailable = $scope.sValueObject.noofdaysavailable == undefined ? "" : $scope.sValueObject.noofdaysavailable,
                                mbd.CraneofferArray[i].craneavailabledate = $scope.sValueObject.craneavailabledate == undefined ? "" : $scope.sValueObject.craneavailabledate,
                                mbd.CraneofferArray[i].PaymentTerms = $scope.sValueObject.PaymentTerms == undefined ? "" : $scope.sValueObject.PaymentTerms,
                                mbd.CraneofferArray[i].contactperson = $scope.sValueObject.contactperson == undefined ? "" : $scope.sValueObject.contactperson,
                                mbd.CraneofferArray[i].CraneofferRemark = $scope.sValueObject.CraneofferRemark == undefined ? "" : $scope.sValueObject.CraneofferRemark
                                isavailable = true;
                                break;
                            }
                        }

                        if (isavailable == false) {
                            mbd.CraneofferArray.push({
                                CROID: (arrayofferindex + 1),
                                Equipment: $scope.sValueObject.Equipment == undefined ? "" : $scope.sValueObject.Equipment,
                                VendorName: $scope.sValueObject.VendorName == undefined ? "" : $scope.sValueObject.VendorName,
                                craneofferCapacity: $scope.sValueObject.craneofferCapacity == undefined ? "" : $scope.sValueObject.craneofferCapacity,
                                CraneSpecifications: $scope.sValueObject.CraneSpecifications == undefined ? "" : $scope.sValueObject.CraneSpecifications,
                                CraneRate: $scope.sValueObject.CraneRate == undefined ? "" : $scope.sValueObject.CraneRate,
                                MobilizationScope: $scope.sValueObject.MobilizationScope == undefined ? "" : $scope.sValueObject.MobilizationScope,
                                MobilizationRate: $scope.sValueObject.MobilizationRate == undefined ? "" : $scope.sValueObject.MobilizationRate,
                                OfferType: $scope.sValueObject.OfferType == undefined ? "" : $scope.sValueObject.OfferType,
                                noofdaysavailable: $scope.sValueObject.noofdaysavailable == undefined ? "" : $scope.sValueObject.noofdaysavailable,
                                craneavailabledate: $scope.sValueObject.craneavailabledate == undefined ? "" : $scope.sValueObject.craneavailabledate,
                                PaymentTerms: $scope.sValueObject.PaymentTerms == undefined ? "" : $scope.sValueObject.PaymentTerms,
                                contactperson: $scope.sValueObject.contactperson == undefined ? "" : $scope.sValueObject.contactperson,
                                CraneofferRemark: $scope.sValueObject.CraneofferRemark == undefined ? "" : $scope.sValueObject.CraneofferRemark
                            });
                            arrayofferindex = arrayofferindex + 1;
                        }
                    }
                    $scope.sDataObject.croffervisible = mbd.CraneofferArray.length == 0 ? true : false;
                    $('#CROfferModal').modal('hide');
                }
            };

            mbd.validateCraneoffer = function () {
                if($scope.sValueObject.Equipment==undefined || $scope.sValueObject.Equipment=="")
                {
                    toastr.warning('Select Valid Equipment Type', 'MBD');
                    return false;
                }
                if ($scope.sValueObject.VendorName == undefined || $scope.sValueObject.VendorName == "") {
                    toastr.warning('Enter Valid Vendor Name', 'MBD');
                    return false;
                }
                if ($scope.sValueObject.MobilizationScope == undefined || $scope.sValueObject.MobilizationScope == "") {
                    toastr.warning('Select Valid Mobilization & Demobilization Scope', 'MBD');
                    return false;
                }
                
                if ($scope.sValueObject.OfferType == undefined || $scope.sValueObject.OfferType == "") {
                    toastr.warning('Select Valid Type ', 'MBD');
                    return false;
                }
                if ($scope.sValueObject.craneavailabledate == undefined || $scope.sValueObject.craneavailabledate == "") {
                    toastr.warning('Select Valid Crane Availability Date ', 'MBD');
                    return false;
                }
                //
                return true;
            };

            mbd.RemoveCROffer = function (e) {
                for (var i = 0; i < mbd.CraneofferArray.length; i++) {
                    if (mbd.CraneofferArray[i].CROID == e) {
                        mbd.CraneofferArray.splice(i, 1);//removes one item from the given index i
                        break;
                    }
                }
                $scope.sDataObject.croffervisible = mbd.CraneofferArray.length == 0 ? true : false;
            }

            mbd.EditCROffer = function (e) {
                for (var i = 0; i < mbd.CraneofferArray.length; i++) {
                    if (mbd.CraneofferArray[i].CROID == e) {
                        $scope.sValueObject.CROID = mbd.CraneofferArray[i].CROID;
                        $scope.sValueObject.Equipment = mbd.CraneofferArray[i].Equipment;
                        $scope.sValueObject.VendorName = mbd.CraneofferArray[i].VendorName;
                        $scope.sValueObject.craneofferCapacity = mbd.CraneofferArray[i].craneofferCapacity;
                        $scope.sValueObject.CraneSpecifications = mbd.CraneofferArray[i].CraneSpecifications;
                        $scope.sValueObject.MobilizationScope = mbd.CraneofferArray[i].MobilizationScope;
                        $scope.sValueObject.MobilizationRate = mbd.CraneofferArray[i].MobilizationRate;
                        $scope.sValueObject.OfferType = mbd.CraneofferArray[i].OfferType;
                        $scope.sValueObject.noofdaysavailable = mbd.CraneofferArray[i].noofdaysavailable;
                        $scope.sValueObject.craneavailabledate = mbd.CraneofferArray[i].craneavailabledate;
                        $scope.sValueObject.PaymentTerms = mbd.CraneofferArray[i].PaymentTerms;
                        $scope.sValueObject.contactperson = mbd.CraneofferArray[i].contactperson;
                        $scope.sValueObject.CraneofferRemark = mbd.CraneofferArray[i].CraneofferRemark;
                        $('#CROfferModal').modal({ backdrop: 'static', keyboard: false })
                        $('#CROfferModal').modal('show');
                        break;
                    }
                }
            }

            mbd.submitOfferMBDApproval = function () {
                if (mbd.submitValidate()) {
                    var _MBDDeclModel = mbd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.createdBy = $window.sessionStorage.getItem('DomainId');
                    _MBDDeclModel.MBDCraneOffer = mbd.CraneofferArray;
                    //_MBDDeclModel.MBDSTATUS = "PENDING WITH STATE SCM TEAM";
                    _MBDDeclModel.MBDSTATUS = "PENDING WITH STATE MBD HEAD";
                    _MBDDeclModel.mailType = "CSCM";
                    console.log(_MBDDeclModel);
                    api_service.submitOfferMBDApproval(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            toastr.success('Submitted Successfuly', 'MBD');
                            $state.go('OMS/SCMMMBDIFNO');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };

            mbd.submitValidate = function () {
                if (mbd.CraneofferArray == null) {
                    toastr.warning('Enter Crane offer Details', 'MBD');
                    return false
                }
                return true;
            }

            mbd.backOfferMBD = function () {
                $state.go('OMS/SCMMMBDIFNO');
            };

            //Load Form Data
            if (typeof (Storage) !== "undefined") {

                $('#txtcraneavailabledate').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sValueObject.craneavailabledate = '';
                        $scope.sValueObject.craneavailabledate = selectedDate;
                    }
                })

                if ($window.sessionStorage.getItem('MBDID') == "0") {
                    $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                }
                else {
                    if ($window.sessionStorage.getItem('MBDID') != $stateParams.MBDID && $stateParams.MBDID != 0) {
                        $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                    }
                }
                mbd.GetMBDDetails($window.sessionStorage.getItem('MBDID'));
                mbd.GetUserrole($window.sessionStorage.getItem('DomainId').replace('.', ''));

            }
        }])
})();