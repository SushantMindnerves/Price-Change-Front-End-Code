(function () {
    angular.module('app').controller('VIEWMBD', ['$scope', '$uibModal', '$filter', '$state', '$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var mbd = this;
            mbd.MBDDeclarationDetails = {};
            var arrayindex = 0;
            mbd.CraneRequisitionArray = [];
            mbd.CraneofferArray = [];
            mbd.approvalArray = [];
            mbd.estimateapprovalArray = [];
            $scope.sDataObject = {};
            $scope.mValueObject = {};
            mbd.MaterialArray = [];
            mbd.AttachmentArray = [];

            var AnnexureFirstindex = 0;
            var AnnexureSecondindex = 0;
            mbd.AnnexureFirstArray = [];
            mbd.AnnexureSecondArray = [];

            mbd.GetUserrole = function (domainID) {
                api_service.GetUserrole(domainID).success(function (data) {
                    $window.sessionStorage.setItem('userRoleName', data);
                });
            };

            mbd.GetMBDDetails = function (MBDID) {
                api_service.GetMBDDetails(MBDID).success(function (data) {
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
                    $scope.sDataObject.actualdateofrestart = data.actualdateofrestart;
                    $scope.sDataObject.planneddateofrestart = data.planneddateofrestart;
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
                    mbd.CraneRequisitionArray = data.CraneRequisition;
                    mbd.CraneofferArray = data.MBDCraneOffer;

                    $scope.sDataObject.CustomerContractvalidDate = data.CustomerContractvalidDate;
                    $scope.sDataObject.Amountoutstanding = data.Amountoutstanding;
                    $scope.sDataObject.DateofIncident = data.DateofIncident;
                    $scope.sDataObject.WarrantyType = data.WarrantyType;
                    $scope.sDataObject.DateofRestoration = data.DateofRestoration;
                    $scope.sDataObject.IsComponentReplaced = data.IsComponentReplaced;
                    $scope.sDataObject.StructureMovement = data.StructureMovement;
                    $scope.sDataObject.Timeofstructurereachingsite = data.Timeofstructurereachingsite;
                    $scope.sDataObject.Reasonofreplacement = data.Reasonofreplacement;
                    $scope.sDataObject.IscomponentAvailable = data.IscomponentAvailable;
                    $scope.sDataObject.NoofdaysreachingComponent = data.NoofdaysreachingComponent;
                    $scope.sDataObject.DatecomponentReach = data.DatecomponentReach;
                    $scope.sDataObject.issueofROWapproachRoad = data.issueofROWapproachRoad;
                    $scope.sDataObject.recoverablefromInsurance = data.recoverablefromInsurance;
                    $scope.sDataObject.CostofComponent = data.CostofComponent;
                    $scope.sDataObject.CostofcraneCraneless = data.CostofcraneCraneless;
                    $scope.sDataObject.VendorCode = data.VendorCode;
                    $scope.sDataObject.VendorName = data.VendorName;
                    $scope.sDataObject.AnyotherCost = data.AnyotherCost;
                    $scope.sDataObject.insuranceType = data.insuranceType;
                    $scope.sDataObject.TotalCost = data.TotalCost;

                    mbd.MaterialArray = data.MaterialList;
                    mbd.approvalArray = data.MBDApproval;
                    mbd.estimateapprovalArray = data.MBDEstimateApproval;

                    mbd.AnnexureFirstArray = data.AnnexureFirstList;
                    mbd.AnnexureSecondArray = data.AnnexureSecondList;

                    $scope.sDataObject.CR = data.RestorationType == "Crane" ? true : false;
                    $scope.sDataObject.AD = (mbd.approvalArray == null || mbd.approvalArray.length == 0) ? false : true;
                    $scope.sDataObject.COD = (mbd.CraneofferArray == null || mbd.CraneofferArray.length == 0) ? false : true;

                    mbd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible =(mbd.AttachmentArray==null || mbd.AttachmentArray.length == 0) ? false : true;


                });
            };

            mbd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };

            mbd.backpage = function () {
                if ($window.sessionStorage.getItem("userRoleName") == "STATE OE HEAD") {
                    $state.go('OMS/MBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HO ELECTRICAL ENGINEERING") {
                    $state.go('OMS/HOMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HO MECHANICAL ENGINEERING") {
                    $state.go('OMS/HOMMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HO BLADE ENGINEERING") {
                    $state.go('OMS/HOBMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "STATE MBD HEAD") {
                    $state.go('OMS/SMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "STATE FINANCE CONTROL") {
                    $state.go('OMS/SFCMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "STATE HEAD") {
                    $state.go('OMS/SHMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HEAD OPERATIONS") {
                    $state.go('OMS/HEADOPERATIONMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "CENTRAL SCM") {
                    $state.go('OMS/SCMMMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "STATE SCM") {
                    $state.go('OMS/SSCMMMBDIFNO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "MBD ADMIN") {
                    $state.go('OMS/USERMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HO ENGINEERING HEAD") {

                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HO FINACNE") {
                    $state.go('OMS/HOFINANCEMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HEAD ENGINEERING") {
                    $state.go('OMS/HEADENGMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "HEAD FINANCE") {
                    $state.go('OMS/HEADFINANCEMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "CEO-GOMS") {
                    $state.go('OMS/CEOGOMSMBDINFO');
                }
                else if ($window.sessionStorage.getItem("userRoleName") == "MBD VIEW") {
                    $state.go('OMS/MBDVIEW');
                }
                else {

                }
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
                mbd.GetMBDDetails($window.sessionStorage.getItem('MBDID'));
                mbd.GetUserrole($window.sessionStorage.getItem('DomainId').replace('.', ''));

            }
        }])
})();

