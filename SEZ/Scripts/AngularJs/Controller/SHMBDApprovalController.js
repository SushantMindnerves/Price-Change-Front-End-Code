(function () {
    
    angular.module('app').controller('SHMBD', ['$scope', '$uibModal', '$filter', '$state', '$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var mbd = this;
            mbd.MBDDeclarationDetails = {};
            var arrayindex = 0;
            mbd.CraneRequisitionArray = [];
            mbd.approvalArray = [];
            mbd.AttachmentArray = [];
            mbd.estimateapprovalArray = [];

            var AnnexureFirstindex = 0;
            var AnnexureSecondindex = 0;
            mbd.AnnexureFirstArray = [];
            mbd.AnnexureSecondArray = [];
            mbd.AnnexureRemoveArray = [];
            $scope.mAnnexureObject = {};


            $scope.sDataObject = {};
            $scope.mValueObject = {};
            mbd.MaterialArray = [];

            mbd.WarrantyTypeList = [{ id: 'Under Warranty', name: 'Under Warranty' }, { id: 'Out of Warranty', name: 'Out of Warranty' }];
            mbd.StructureMovementTypeList = [{ id: 'Within State', name: 'Within State' }, { id: 'Outside State', name: 'Outside State' }];

            mbd.GetUserrole = function (domainID) {
                api_service.GetUserrole(domainID).success(function (data) {
                    $window.sessionStorage.setItem('userRoleName',data);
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
                    $scope.sDataObject.AnyotherCost = data.AnyotherCost;
                    $scope.sDataObject.TotalCost = data.TotalCost;
                    $scope.sDataObject.insuranceType = data.insuranceType;

                    mbd.MaterialArray = data.MaterialList;
                    mbd.approvalArray = data.MBDApproval;
                    mbd.estimateapprovalArray = data.MBDEstimateApproval;

                    mbd.AnnexureFirstArray = data.AnnexureFirstList;
                    mbd.AnnexureSecondArray = data.AnnexureSecondList;

                    $scope.sDataObject.CR = data.RestorationType == "Crane" ? true : false;
                   
                    $scope.sDataObject.AD = (mbd.approvalArray == null || mbd.approvalArray.length == 0) ? false : true;
                    $scope.sDataObject.MBDPONO = data.MBDPONO;

                    mbd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible = (mbd.AttachmentArray == null || mbd.AttachmentArray.length == 0) ? false : true;


                    if (data.RestorationType == "Crane" && data.MBDPONO != "") {
                        $scope.sDataObject.MBDEstimateVisible = true;
                    }
                    else if (data.RestorationType == "Crane" && data.MBDPONO == "") {
                        $scope.sDataObject.MBDEstimateVisible = false;
                    }
                    else if (data.RestorationType == "Manual") {
                        $scope.sDataObject.MBDEstimateVisible = true;
                    }
                    else {
                        $scope.sDataObject.MBDEstimateVisible = false;
                    }

                    
                });
            };

            mbd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };

            mbd.submitSHMBDApproval = function () {
                if (mbd.validteValue()) {
                    var _MBDDeclModel = mbd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.approvalStatus = "Approved" //$scope.sDataObject.approvalStatus;

                    //For MBD Estimate Start
                    _MBDDeclModel.CustomerContractvalidDate = $scope.sDataObject.CustomerContractvalidDate == undefined ? "" : $scope.sDataObject.CustomerContractvalidDate;
                    _MBDDeclModel.Amountoutstanding = $scope.sDataObject.Amountoutstanding == undefined ? "0" : $scope.sDataObject.Amountoutstanding;
                    _MBDDeclModel.DateofIncident = $scope.sDataObject.DateofIncident == undefined ? "" : $scope.sDataObject.DateofIncident;
                    _MBDDeclModel.WarrantyType = $scope.sDataObject.WarrantyType == undefined ? "" : $scope.sDataObject.WarrantyType;
                    _MBDDeclModel.DateofRestoration = $scope.sDataObject.DateofRestoration == undefined ? "" : $scope.sDataObject.DateofRestoration;
                    _MBDDeclModel.IsComponentReplaced = $scope.sDataObject.IsComponentReplaced == undefined ? "" : $scope.sDataObject.IsComponentReplaced;
                    _MBDDeclModel.StructureMovement = $scope.sDataObject.StructureMovement == undefined ? "" : $scope.sDataObject.StructureMovement;
                    _MBDDeclModel.Timeofstructurereachingsite = $scope.sDataObject.Timeofstructurereachingsite == undefined ? "" : $scope.sDataObject.Timeofstructurereachingsite
                    _MBDDeclModel.Reasonofreplacement = $scope.sDataObject.Reasonofreplacement == undefined ? "" : $scope.sDataObject.Reasonofreplacement;
                    _MBDDeclModel.IscomponentAvailable = $scope.sDataObject.IscomponentAvailable == undefined ? "" : $scope.sDataObject.IscomponentAvailable;
                    _MBDDeclModel.NoofdaysreachingComponent = $scope.sDataObject.NoofdaysreachingComponent == undefined ? "" : $scope.sDataObject.NoofdaysreachingComponent;
                    _MBDDeclModel.DatecomponentReach = $scope.sDataObject.DatecomponentReach == undefined ? "" : $scope.sDataObject.DatecomponentReach;
                    _MBDDeclModel.issueofROWapproachRoad = $scope.sDataObject.issueofROWapproachRoad == undefined ? "" : $scope.sDataObject.issueofROWapproachRoad;
                    _MBDDeclModel.recoverablefromInsurance = $scope.sDataObject.recoverablefromInsurance == undefined ? "" : $scope.sDataObject.recoverablefromInsurance;
                    //For MBD Estimate End


                    _MBDDeclModel.approvalComment = $scope.sDataObject.SHMBDComment == undefined ? "" : $scope.sDataObject.SHMBDComment;
                    _MBDDeclModel.approvalDomainID = $window.sessionStorage.getItem('DomainId');
                    _MBDDeclModel.approvalName = $window.sessionStorage.getItem('UserName');
                    _MBDDeclModel.ApprovalActionTaken = $window.sessionStorage.getItem('userRoleName');

                    _MBDDeclModel.CostofComponent = $scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent;
                    _MBDDeclModel.CostofcraneCraneless = $scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless;
                    _MBDDeclModel.AnyotherCost = $scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost;
                    _MBDDeclModel.TotalCost = $scope.sDataObject.TotalCost == undefined ? "0" : $scope.sDataObject.TotalCost;
                    _MBDDeclModel.MaterialList = mbd.MaterialArray;

                    _MBDDeclModel.AnnexureFirstList = mbd.AnnexureFirstArray;
                    _MBDDeclModel.AnnexureSecondList = mbd.AnnexureSecondArray;
                    _MBDDeclModel.AnnexureRemoveList = mbd.AnnexureRemoveArray;

                    if ($window.sessionStorage.getItem('userRoleName') == "STATE HEAD") {

                        if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO != "") {
                            // _MBDDeclModel.MBDSTATUS = "PENDING WITH HEAD ENGINEERING";
                            _MBDDeclModel.MBDSTATUS = "PENDING WITH HO FINANCE TEAM";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For MBD Estimet";
                            _MBDDeclModel.mailType = "SHEST";
                        }
                        else if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO == "") {
                            _MBDDeclModel.MBDSTATUS = "PENDING WITH HEAD OPERATIONS TEAM";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For Crane";
                            _MBDDeclModel.mailType = "SH";
                        }
                        else if ($scope.sDataObject.RestorationType == "Manual") {
                            // _MBDDeclModel.MBDSTATUS = "PENDING WITH HEAD ENGINEERING";
                            _MBDDeclModel.MBDSTATUS = "PENDING WITH HO FINANCE TEAM";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For MBD Estimet";
                            _MBDDeclModel.mailType = "SHEST";
                        }
                        
                      //  _MBDDeclModel.MBDSTATUS = "PENDING WITH HEAD OPERATIONS TEAM";
                       // _MBDDeclModel.MBDESTIMETSTATUS = "PENDING WITH HEAD ENGINEERING";
                        


                    }
                    else {
                        _MBDDeclModel.MBDSTATUS = "PENDING WITH CENTRAL SCM TEAM";
                        _MBDDeclModel.mailType = "HO"; 
                    }


                    api_service.submitSHMBDApproval(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            if ($window.sessionStorage.getItem('userRoleName') == "STATE HEAD") {
                                $state.go('OMS/SHMBDIFNO');
                            }
                            else {
                                $state.go('OMS/HEADOPERATIONMBDINFO');
                            }
                            toastr.success('Submitted Successfuly', 'MBD');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };
            
            mbd.submitSHMBDApprovalRejected = function () {
                if (mbd.validteValue()) {
                    var _MBDDeclModel = mbd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.approvalStatus = "Rejected" //$scope.sDataObject.approvalStatus;

                    //For MBD Estimate Start
                    _MBDDeclModel.CustomerContractvalidDate = $scope.sDataObject.CustomerContractvalidDate == undefined ? "" : $scope.sDataObject.CustomerContractvalidDate;
                    _MBDDeclModel.Amountoutstanding = $scope.sDataObject.Amountoutstanding == undefined ? "0" : $scope.sDataObject.Amountoutstanding;
                    _MBDDeclModel.DateofIncident = $scope.sDataObject.DateofIncident == undefined ? "" : $scope.sDataObject.DateofIncident;
                    _MBDDeclModel.WarrantyType = $scope.sDataObject.WarrantyType == undefined ? "" : $scope.sDataObject.WarrantyType;
                    _MBDDeclModel.DateofRestoration = $scope.sDataObject.DateofRestoration == undefined ? "" : $scope.sDataObject.DateofRestoration;
                    _MBDDeclModel.IsComponentReplaced = $scope.sDataObject.IsComponentReplaced == undefined ? "" : $scope.sDataObject.IsComponentReplaced;
                    _MBDDeclModel.StructureMovement = $scope.sDataObject.StructureMovement == undefined ? "" : $scope.sDataObject.StructureMovement;
                    _MBDDeclModel.Timeofstructurereachingsite = $scope.sDataObject.Timeofstructurereachingsite == undefined ? "" : $scope.sDataObject.Timeofstructurereachingsite
                    _MBDDeclModel.Reasonofreplacement = $scope.sDataObject.Reasonofreplacement == undefined ? "" : $scope.sDataObject.Reasonofreplacement;
                    _MBDDeclModel.IscomponentAvailable = $scope.sDataObject.IscomponentAvailable == undefined ? "" : $scope.sDataObject.IscomponentAvailable;
                    _MBDDeclModel.NoofdaysreachingComponent = $scope.sDataObject.NoofdaysreachingComponent == undefined ? "" : $scope.sDataObject.NoofdaysreachingComponent;
                    _MBDDeclModel.DatecomponentReach = $scope.sDataObject.DatecomponentReach == undefined ? "" : $scope.sDataObject.DatecomponentReach;
                    _MBDDeclModel.issueofROWapproachRoad = $scope.sDataObject.issueofROWapproachRoad == undefined ? "" : $scope.sDataObject.issueofROWapproachRoad;
                    _MBDDeclModel.recoverablefromInsurance = $scope.sDataObject.recoverablefromInsurance == undefined ? "" : $scope.sDataObject.recoverablefromInsurance;
                    //For MBD Estimate End

                    _MBDDeclModel.approvalComment = $scope.sDataObject.SHMBDComment == undefined ? "" : $scope.sDataObject.SHMBDComment;
                    _MBDDeclModel.approvalDomainID = $window.sessionStorage.getItem('DomainId');
                    _MBDDeclModel.approvalName = $window.sessionStorage.getItem('UserName');
                    _MBDDeclModel.ApprovalActionTaken = $window.sessionStorage.getItem('userRoleName');

                    _MBDDeclModel.CostofComponent = $scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent;
                    _MBDDeclModel.CostofcraneCraneless = $scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless;
                    
                    _MBDDeclModel.AnyotherCost = $scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost;
                    _MBDDeclModel.TotalCost = $scope.sDataObject.TotalCost == undefined ? "0" : $scope.sDataObject.TotalCost;

                    _MBDDeclModel.MaterialList = mbd.MaterialArray;

                    _MBDDeclModel.AnnexureFirstList = mbd.AnnexureFirstArray;
                    _MBDDeclModel.AnnexureSecondList = mbd.AnnexureSecondArray;
                    _MBDDeclModel.AnnexureRemoveList = mbd.AnnexureRemoveArray;

                    if ($window.sessionStorage.getItem('userRoleName') == "STATE HEAD") {
                     //   _MBDDeclModel.MBDSTATUS = "MBD DECLARED";

                        if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO != "") {
                            _MBDDeclModel.MBDSTATUS = "MBD DECLARED";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For MBD Estimet";
                            _MBDDeclModel.mailType = "SHEST";
                        }
                        else if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO == "") {
                            _MBDDeclModel.MBDSTATUS = "MBD DECLARED";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For Crane";
                            _MBDDeclModel.mailType = "SH";
                        }
                        else if ($scope.sDataObject.RestorationType == "Manual") {
                            _MBDDeclModel.MBDSTATUS = "MBD DECLARED";
                            _MBDDeclModel.MBDESTIMETSTATUS = "For MBD Estimet";
                            _MBDDeclModel.mailType = "SHEST";
                        }

                    }
                    else {
                        _MBDDeclModel.MBDSTATUS = "MBD DECLARED";
                        _MBDDeclModel.mailType = "HO";
                    }

                    api_service.submitSHMBDApproval(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            if ($window.sessionStorage.getItem('userRoleName') == "STATE HEAD") {
                                $state.go('OMS/SHMBDIFNO');
                            }
                            else {
                                $state.go('OMS/HEADOPERATIONMBDINFO');
                            }
                            toastr.success('Submitted Successfuly', 'MBD');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };

            mbd.backSHMBDApproval = function () {
                if ($window.sessionStorage.getItem('userRoleName') == "STATE HEAD") {
                    $state.go('OMS/SHMBDIFNO');
                }
                else {
                    $state.go('OMS/HEADOPERATIONMBDINFO');
                }
            };

            mbd.validteValue=function()
            {
                if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO != "") {
                    if (mbd.MaterialArray == null || mbd.MaterialArray.length == 0) {
                        toastr.warning('Enter Material Details', 'MBD');
                        return false;
                    }
                }

                if ($scope.sDataObject.RestorationType == "Manual") {
                    if (mbd.MaterialArray == null || mbd.MaterialArray.length == 0) {
                        toastr.warning('Enter Material Details', 'MBD');
                        return false;
                    }
                }

                return true;
            }

            mbd.CancelEditMaterial = function () {
                $('#Editmaterial').modal('hide');
            }

            mbd.MaterialTotalCoast = function () {
                var totalCostValue = 0;
                for (var i = 0; i < mbd.MaterialArray.length; i++) {
                    totalCostValue = totalCostValue + parseFloat(mbd.MaterialArray[i].MTotalCost);
                }
                
                $scope.sDataObject.CostofComponent = parseFloat(totalCostValue).toFixed(2);
                mbd.CalculateTotalAmount();
            }

            mbd.EditM = function (MID) {
                for (var i = 0; i < mbd.MaterialArray.length; i++) {
                    if (mbd.MaterialArray[i].MID == MID) {
                        $scope.mValueObject.MID = mbd.MaterialArray[i].MID;
                        $scope.mValueObject.materialCode = mbd.MaterialArray[i].MaterialCode;
                        $scope.mValueObject.materialName = mbd.MaterialArray[i].MaterialDesc;
                        $scope.mValueObject.UOM = mbd.MaterialArray[i].UOM;
                        $scope.mValueObject.MaterialNewRepaired = mbd.MaterialArray[i].MNewRepaired;
                        $scope.mValueObject.materialQty = mbd.MaterialArray[i].MQty;
                        $scope.mValueObject.materialCost = mbd.MaterialArray[i].MCost;
                        $('#Editmaterial').modal({ backdrop: 'static', keyboard: false })
                        $('#Editmaterial').modal('show');
                        break;
                    }
                }
            }

            mbd.SubmitEditMaterial = function () {
                if (mbd.validateEditMaterial()) {
                    
                    for (var i = 0; i < mbd.MaterialArray.length; i++) {
                        if (mbd.MaterialArray[i].MID == $scope.mValueObject.MID) {
                            mbd.MaterialArray[i].MQty = $scope.mValueObject.materialQty == undefined ? "0" : $scope.mValueObject.materialQty,
                            mbd.MaterialArray[i].MCost = $scope.mValueObject.materialCost == undefined ? "0" : $scope.mValueObject.materialCost,
                            mbd.MaterialArray[i].MTotalCost = (parseFloat($scope.mValueObject.materialCost) * parseFloat($scope.mValueObject.materialQty)).toFixed(2)
                            $('#Editmaterial').modal('hide');
                            break;
                        }
                    }
                    mbd.MaterialTotalCoast();
                }
            };

            mbd.validateEditMaterial = function () {
                if ($scope.mValueObject.materialQty == '' || $scope.mValueObject.materialQty == "0" || $scope.mValueObject.materialQty == undefined) {
                    toastr.warning('Enter Valid Qty', 'MBD');
                    return false;
                }
                if ($scope.mValueObject.materialCost == '' || $scope.mValueObject.materialCost == "0" || $scope.mValueObject.materialCost == undefined) {
                    toastr.warning('Enter Valid Material Cost', 'MBD');
                    return false;
                }
                return true;
            };

            //Annexure Information
            mbd.addAnnexure = function (inputparam) {
                $('#AddAnnexure').modal({ backdrop: 'static', keyboard: false })
                $('#AddAnnexure').modal('show');
                $scope.mAnnexureObject.AType = inputparam;
                $scope.mAnnexureObject.SubmitType = "New";
            };

            mbd.CancelAnnexure = function () {
                $scope.mAnnexureObject = {};
                $('#AddAnnexure').modal('hide');
            };

            mbd.SubmitAnnexure = function () {
                if (mbd.validateAnnexure()) {
                    if ($scope.mAnnexureObject.AType == "AnnexureI") {
                        if ($scope.mAnnexureObject.SubmitType == "New") {
                            if (mbd.AnnexureFirstArray == null || mbd.AnnexureFirstArray.length == 0) {
                                mbd.AnnexureFirstArray = [];
                                mbd.AnnexureFirstArray.push({
                                    AID: (AnnexureFirstindex + 1),
                                    AnnexureID: "0",
                                    ItemDescription: $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    AQty: $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    ARate: $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    AAmount: parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    AType: $scope.mAnnexureObject.AType == undefined ? "" : $scope.mAnnexureObject.AType,
                                    AVendorCode: $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                    AVendorName: $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName,
                                    AFRemark: $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                });
                                AnnexureFirstindex = AnnexureFirstindex + 1;
                            }
                            else {
                                mbd.AnnexureFirstArray.push({
                                    AID: (AnnexureFirstindex + 1),
                                    AnnexureID: "0",
                                    ItemDescription: $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    AQty: $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    ARate: $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    AAmount: parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    AType: $scope.mAnnexureObject.AType == undefined ? "" : $scope.mAnnexureObject.AType,
                                    AVendorCode: $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                    AVendorName: $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName,
                                    AFRemark: $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                });
                                AnnexureFirstindex = AnnexureFirstindex + 1;
                            }
                        }
                        else {

                            for (var i = 0; i < mbd.AnnexureFirstArray.length; i++) {
                                if (mbd.AnnexureFirstArray[i].AID == $scope.mAnnexureObject.AID) {
                                    mbd.AnnexureFirstArray[i].ItemDescription = $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    mbd.AnnexureFirstArray[i].AQty = $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    mbd.AnnexureFirstArray[i].ARate = $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    mbd.AnnexureFirstArray[i].AAmount = parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    mbd.AnnexureFirstArray[i].AFRemark = $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                      mbd.AnnexureFirstArray[i].AVendorCode = $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                      mbd.AnnexureFirstArray[i].AVendorName = $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName
                                    break;
                                }
                            }

                        }
                        mbd.AnnexureFirstCoast();
                        mbd.CancelAnnexure();
                    }
                    else {
                        if ($scope.mAnnexureObject.SubmitType == "New") {
                            if (mbd.AnnexureSecondArray == null || mbd.AnnexureSecondArray.length == 0) {
                                mbd.AnnexureSecondArray = [];
                                mbd.AnnexureSecondArray.push({
                                    AID: (AnnexureSecondindex + 1),
                                    AnnexureID: "0",
                                    ItemDescription: $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    AQty: $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    ARate: $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    AAmount: parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    AType: $scope.mAnnexureObject.AType == undefined ? "" : $scope.mAnnexureObject.AType,
                                    AVendorCode: $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                    AVendorName: $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName,
                                    AFRemark: $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                });
                                AnnexureSecondindex = AnnexureSecondindex + 1;
                            }
                            else {
                                mbd.AnnexureSecondArray.push({
                                    AID: (AnnexureSecondindex + 1),
                                    AnnexureID: "0",
                                    ItemDescription: $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    AQty: $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    ARate: $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    AAmount: parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    AType: $scope.mAnnexureObject.AType == undefined ? "" : $scope.mAnnexureObject.AType,
                                    AVendorCode: $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                    AVendorName: $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName,
                                    AFRemark: $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                });
                                AnnexureSecondindex = AnnexureSecondindex + 1;
                            }
                        }
                        else {

                            for (var i = 0; i < mbd.AnnexureSecondArray.length; i++) {
                                if (mbd.AnnexureSecondArray[i].AID == $scope.mAnnexureObject.AID) {
                                    mbd.AnnexureSecondArray[i].ItemDescription = $scope.mAnnexureObject.itemDesc == undefined ? "" : $scope.mAnnexureObject.itemDesc,
                                    mbd.AnnexureSecondArray[i].AQty = $scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity,
                                    mbd.AnnexureSecondArray[i].ARate = $scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate,
                                    mbd.AnnexureSecondArray[i].AAmount = parseFloat((($scope.mAnnexureObject.Rate == undefined ? "0" : $scope.mAnnexureObject.Rate) * ($scope.mAnnexureObject.Quantity == undefined ? "0" : $scope.mAnnexureObject.Quantity))).toFixed(2),
                                    mbd.AnnexureSecondArray[i].AFRemark = $scope.mAnnexureObject.ARemark == undefined ? "" : $scope.mAnnexureObject.ARemark,
                                     mbd.AnnexureSecondArray[i].AVendorCode = $scope.mAnnexureObject.AVendorCode == undefined ? "" : $scope.mAnnexureObject.AVendorCode,
                                     mbd.AnnexureSecondArray[i].AVendorName = $scope.mAnnexureObject.AVendorName == undefined ? "" : $scope.mAnnexureObject.AVendorName
                                    break;
                                }
                            }

                        }

                        mbd.AnnexureSecondCoast();
                        mbd.CancelAnnexure();
                    }
                };

            };

            mbd.validateAnnexure = function () {

                if ($scope.mAnnexureObject.itemDesc == undefined || $scope.mAnnexureObject.itemDesc == "") {
                    toastr.warning('Enter Item Description', 'MBD');
                    return false;
                }

                if ($scope.mAnnexureObject.Quantity == undefined || $scope.mAnnexureObject.Quantity == "" || $scope.mAnnexureObject.Quantity == "0") {
                    toastr.warning('Enter Quantity', 'MBD');
                    return false;
                }

                if ($scope.mAnnexureObject.Rate == undefined || $scope.mAnnexureObject.Rate == "" || $scope.mAnnexureObject.Rate == "0") {
                    toastr.warning('Enter Rate', 'MBD');
                    return false;
                }
                return true;
            }

            mbd.EditAF = function (AID) {
                for (var i = 0; i < mbd.AnnexureFirstArray.length; i++) {
                    if (mbd.AnnexureFirstArray[i].AID == AID) {
                        $scope.mAnnexureObject.AID = mbd.AnnexureFirstArray[i].AID;
                        $scope.mAnnexureObject.itemDesc = mbd.AnnexureFirstArray[i].ItemDescription;
                        $scope.mAnnexureObject.Quantity = mbd.AnnexureFirstArray[i].AQty;
                        $scope.mAnnexureObject.Rate = mbd.AnnexureFirstArray[i].ARate;
                        $scope.mAnnexureObject.ARemark = mbd.AnnexureFirstArray[i].AFRemark;
                        $scope.mAnnexureObject.AVendorCode = mbd.AnnexureFirstArray[i].AVendorCode;
                        $scope.mAnnexureObject.AVendorName = mbd.AnnexureFirstArray[i].AVendorName;
                        $scope.mAnnexureObject.SubmitType = "Edit";
                        $scope.mAnnexureObject.AType = "AnnexureI";
                        $('#AddAnnexure').modal({ backdrop: 'static', keyboard: false })
                        $('#AddAnnexure').modal('show');
                        break;
                    }
                }
            }

            mbd.RemoveAF = function (AID) {
                for (var i = 0; i < mbd.AnnexureFirstArray.length; i++) {
                    if (mbd.AnnexureFirstArray[i].AID == AID) {

                        if (mbd.AnnexureFirstArray[i].AnnexureID > 0) {
                            mbd.AnnexureRemoveArray.push({ AnnexureID: mbd.AnnexureFirstArray[i].AnnexureID })
                        }

                        mbd.AnnexureFirstArray.splice(i, 1);
                        break;
                    }
                }
                mbd.AnnexureFirstCoast();
            };

            mbd.EditAS = function (AID) {
                for (var i = 0; i < mbd.AnnexureSecondArray.length; i++) {
                    if (mbd.AnnexureSecondArray[i].AID == AID) {
                        $scope.mAnnexureObject.AID = mbd.AnnexureSecondArray[i].AID;
                        $scope.mAnnexureObject.itemDesc = mbd.AnnexureSecondArray[i].ItemDescription;
                        $scope.mAnnexureObject.Quantity = mbd.AnnexureSecondArray[i].AQty;
                        $scope.mAnnexureObject.Rate = mbd.AnnexureSecondArray[i].ARate;
                        $scope.mAnnexureObject.ARemark = mbd.AnnexureSecondArray[i].AFRemark;
                        $scope.mAnnexureObject.AVendorCode = mbd.AnnexureSecondArray[i].AVendorCode;
                        $scope.mAnnexureObject.AVendorName = mbd.AnnexureSecondArray[i].AVendorName;
                        $scope.mAnnexureObject.SubmitType = "Edit";
                        $scope.mAnnexureObject.AType = "AnnexureII";
                        $('#AddAnnexure').modal({ backdrop: 'static', keyboard: false })
                        $('#AddAnnexure').modal('show');
                        break;
                    }
                }
            }

            mbd.RemoveAS = function (AID) {
                for (var i = 0; i < mbd.AnnexureSecondArray.length; i++) {
                    if (mbd.AnnexureSecondArray[i].AID == AID) {

                        if (mbd.AnnexureSecondArray[i].AnnexureID > 0) {
                            mbd.AnnexureRemoveArray.push({ AnnexureID: mbd.AnnexureSecondArray[i].AnnexureID })
                        }

                        mbd.AnnexureSecondArray.splice(i, 1);
                        break;
                    }
                }
                mbd.AnnexureSecondCoast();
            };

            mbd.AnnexureFirstCoast = function () {
                var totalAFCostValue = 0;
                for (var i = 0; i < mbd.AnnexureFirstArray.length; i++) {
                    totalAFCostValue = totalAFCostValue + parseFloat(mbd.AnnexureFirstArray[i].AAmount);
                }

                $scope.sDataObject.CostofcraneCraneless = parseFloat(totalAFCostValue).toFixed(2);
                mbd.CalculateTotalAmount();
            };

            mbd.AnnexureSecondCoast = function () {
                var totalASCostValue = 0;
                for (var i = 0; i < mbd.AnnexureSecondArray.length; i++) {
                    totalASCostValue = totalASCostValue + parseFloat(mbd.AnnexureSecondArray[i].AAmount);
                }

                $scope.sDataObject.AnyotherCost = parseFloat(totalASCostValue).toFixed(2);
                mbd.CalculateTotalAmount();
            };

            mbd.CalculateTotalAmount = function () {
                var totalValue = 0;
                totalValue = parseFloat(parseFloat($scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent) + parseFloat($scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless) + parseFloat($scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost));
                $scope.sDataObject.TotalCost = totalValue.toFixed(2)
            }

            //


            //Load Form Data
            if (typeof (Storage) !== "undefined") {

                $('#txtCustomerContractvalidDate').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.CustomerContractvalidDate = '';
                        $scope.sDataObject.CustomerContractvalidDate = selectedDate;
                    }
                })

                $('#txtDateofIncident').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.DateofIncident = '';
                        $scope.sDataObject.DateofIncident = selectedDate;
                    }
                })

                $('#txtDateofRestoration').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.DateofRestoration = '';
                        $scope.sDataObject.DateofRestoration = selectedDate;
                    }
                })

                $('#txtDatecomponentReach').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.DatecomponentReach = '';
                        $scope.sDataObject.DatecomponentReach = selectedDate;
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