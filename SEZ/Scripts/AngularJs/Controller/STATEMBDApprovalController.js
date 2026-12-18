(function () {
    
    angular.module('app').controller('STATEMBD', ['$scope', '$uibModal', '$filter', '$state', '$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var mbd = this;
            var arrayindex = 0;
            var marrayindex = 0;
            mbd.CraneRequisitionArray = [];
            mbd.CraneofferArray = [];
            mbd.MaterialArray = [];
            mbd.approvalArray = [];

            var AnnexureFirstindex = 0;
            var AnnexureSecondindex = 0;
            mbd.AnnexureFirstArray = [];
            mbd.AnnexureSecondArray = []; 
            mbd.AnnexureRemoveArray = [];
            $scope.mAnnexureObject = {};

            mbd.AttachmentArray = [];
            mbd.MBDDeclarationDetails = {};
            $scope.sDataObject = {};
            $scope.sValueObject = {};
            $scope.mValueObject = {};
       
            mbd.CraneGroup = [{ id: 'Main Crane', name: 'Main Crane' }, { id: 'Support Crane', name: 'Support Crane' }, { id: 'Puller', name: 'Puller' }, { id: 'Hydra', name: 'Hydra' }, { id: 'Other', name: 'Other' }];
            mbd.CraneType = [{ id: 'Crawler', name: 'Crawler' }, { id: 'Tyre Mounted', name: 'Tyre Mounted' }, { id: 'Other', name: 'Other' }];
            mbd.WarrantyTypeList = [{ id: 'Under Warranty', name: 'Under Warranty' }, { id: 'Out of Warranty', name: 'Out of Warranty' }];
            mbd.StructureMovementTypeList = [{ id: 'Within State', name: 'Within State' }, { id: 'Outside State', name: 'Outside State' }];
            $scope.Matrialtype = '';
            mbd.addNewCR = function () {
                $('#CRModal').modal({ backdrop: 'static', keyboard: false })
                $('#CRModal').modal('show');
                $scope.sValueObject = {};
            }

            mbd.addMaterial=function()
            {
                $('#divPopup').modal({ backdrop: 'static', keyboard: false })
                $('#divPopup').modal('show');
            }

          

            mbd.onclickcheckboxMaterial = function (e) {
                console.log('checkid', e);
                if (e == "ChkM0") {
                    $("#ChkM1").prop("checked", false);
                    $scope.Matrialtype = "MaterialCode";
                }
                else if (e== "ChkM1") {
                    $("#ChkM0").prop("checked", false);
                    $scope.Matrialtype = "MaterialDESC";
                }
            };

            $scope.SelectedCountry = function (selected) {
                if (selected) {
                    $scope.SelectedCountry = selected.originalObject;
                }
            }

            mbd.autoCompletematerial = function () {
               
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
                    $scope.sDataObject.MBDSTATUS = data.MBDSTATUS;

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

                    arrayindex = mbd.CraneRequisitionArray.length;
                    mbd.CraneRequisitionArray = data.CraneRequisition;
                    mbd.approvalArray = data.MBDApproval;
                    mbd.CraneofferArray = data.MBDCraneOffer;
                    mbd.MaterialArray = data.MaterialList;

                    mbd.AnnexureFirstArray = data.AnnexureFirstList;
                    mbd.AnnexureSecondArray = data.AnnexureSecondList;
                     
                    $scope.sDataObject.CR = data.RestorationType == "Crane" ? true : false;
                    $scope.sDataObject.AD = (mbd.approvalArray == null || mbd.approvalArray.length == 0) ? false : true;
                    $scope.sDataObject.COD = (mbd.CraneofferArray == null || mbd.CraneofferArray.length == 0) ? false : true;
                    mbd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible = (mbd.AttachmentArray == null || mbd.AttachmentArray.length == 0) ? false : true;

                    $scope.sDataObject.MBDPONO = data.MBDPONO;
                    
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
                   
                    $scope.sDataObject.actionvisible = (mbd.CraneofferArray == null || mbd.CraneofferArray.length == 0) ? false : true;
                    

                    if (data.MBDSTATUS == 'PENDING WITH STATE MBD HEAD' || data.MBDSTATUS == 'MBD REQUEST HAS BEEN APPROVED BY CEO-GOMS') //for closed MBD 
                    {
                        $scope.sDataObject.plannedactualdate = true;
                        $scope.sDataObject.actionlink = false;
                        $scope.sDataObject.buttonaction = true;
                        $scope.sDataObject.buttonsaveaction = false;
                        //$scope.sDataObject.AD = true;
                        //$scope.sDataObject.COD = true;
                    }
                    else if (data.MBDSTATUS == 'MBD DECLARED')
                    {
                        $scope.sDataObject.plannedactualdate = false;
                        $scope.sDataObject.actionlink = true;
                        $scope.sDataObject.buttonaction = true;
                        $scope.sDataObject.buttonsaveaction = true;
                        //$scope.sDataObject.AD = false;
                        //$scope.sDataObject.COD = false;
                    }
                    else if (data.MBDSTATUS == 'COMPLETED') {
                        $scope.sDataObject.plannedactualdate = true;
                        $scope.sDataObject.actionlink = false;
                        $scope.sDataObject.buttonaction = false;
                        $scope.sDataObject.buttonsaveaction = false;
                        //$scope.sDataObject.AD = true;
                        //$scope.sDataObject.COD = true;
                    }
                });
            };

            mbd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };

            mbd.submitSMBDHDeclaration = function (buttontype) {
                if (mbd.validateValue()) {
                    var _MBDDeclModel = mbd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.planneddateofrestart = $scope.sDataObject.planneddateofrestart == undefined ? "" : $scope.sDataObject.planneddateofrestart;
                    _MBDDeclModel.actualdateofrestart = $scope.sDataObject.actualdateofrestart == undefined ? "" : $scope.sDataObject.actualdateofrestart;
                    _MBDDeclModel.SMBDHComment = $scope.sDataObject.SMBDHComment == undefined ? "" : $scope.sDataObject.SMBDHComment;
                    //MBD ESTimet
                    _MBDDeclModel.CustomerContractvalidDate = $scope.sDataObject.CustomerContractvalidDate == undefined ? "" : $scope.sDataObject.CustomerContractvalidDate;
                    _MBDDeclModel.Amountoutstanding = $scope.sDataObject.Amountoutstanding == undefined ? "0" : $scope.sDataObject.Amountoutstanding;
                    _MBDDeclModel.DateofIncident = $scope.sDataObject.DateofIncident == undefined ? "" : $scope.sDataObject.DateofIncident;
                    _MBDDeclModel.WarrantyType = $scope.sDataObject.WarrantyType == undefined ? "" : $scope.sDataObject.WarrantyType;
                    _MBDDeclModel.DateofRestoration = $scope.sDataObject.DateofRestoration == undefined ? "" : $scope.sDataObject.DateofRestoration;
                    _MBDDeclModel.IsComponentReplaced = $scope.sDataObject.IsComponentReplaced == undefined ? "" : $scope.sDataObject.IsComponentReplaced;
                    _MBDDeclModel.StructureMovement = $scope.sDataObject.StructureMovement == undefined ? "" : $scope.sDataObject.StructureMovement;
                    _MBDDeclModel.Timeofstructurereachingsite = $scope.sDataObject.Timeofstructurereachingsite == undefined ? "" : $scope.sDataObject.Timeofstructurereachingsite;
                    _MBDDeclModel.Reasonofreplacement = $scope.sDataObject.Reasonofreplacement == undefined ? "" : $scope.sDataObject.Reasonofreplacement;
                    _MBDDeclModel.IscomponentAvailable = $scope.sDataObject.IscomponentAvailable == undefined ? "" : $scope.sDataObject.IscomponentAvailable;
                    _MBDDeclModel.NoofdaysreachingComponent = $scope.sDataObject.NoofdaysreachingComponent == undefined ? "" : $scope.sDataObject.NoofdaysreachingComponent;
                    _MBDDeclModel.DatecomponentReach = $scope.sDataObject.DatecomponentReach == undefined ? "" : $scope.sDataObject.DatecomponentReach;
                    _MBDDeclModel.issueofROWapproachRoad = $scope.sDataObject.issueofROWapproachRoad == undefined ? "" : $scope.sDataObject.issueofROWapproachRoad;
                    _MBDDeclModel.recoverablefromInsurance = $scope.sDataObject.recoverablefromInsurance == undefined ? "" : $scope.sDataObject.recoverablefromInsurance;
                    _MBDDeclModel.CostofComponent = $scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent;
                    _MBDDeclModel.CostofcraneCraneless = $scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless;
                    _MBDDeclModel.VendorCode = "";
                    _MBDDeclModel.VendorName = "";
                    _MBDDeclModel.AnyotherCost = $scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost;
                    _MBDDeclModel.TotalCost = $scope.sDataObject.TotalCost == undefined ? "0" : $scope.sDataObject.TotalCost;


                    if ($scope.sDataObject.MBDSTATUS == 'MBD REQUEST HAS BEEN APPROVED BY CEO-GOMS' && ($scope.sDataObject.actualdateofrestart == undefined || $scope.sDataObject.actualdateofrestart == ""))
                    {
                        _MBDDeclModel.MBDSTATUS = 'MBD REQUEST HAS BEEN APPROVED BY CEO-GOMS';
                        _MBDDeclModel.mailType = "SMBDH";
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'MBD REQUEST HAS BEEN APPROVED BY CEO-GOMS' && ($scope.sDataObject.actualdateofrestart != undefined || $scope.sDataObject.actualdateofrestart != "")) {
                        _MBDDeclModel.MBDSTATUS = 'COMPLETED';
                        _MBDDeclModel.mailType = "SMBDHCOMP";
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'MBD DECLARED' && $scope.sDataObject.RestorationType == "Crane" && (mbd.CraneRequisitionArray != null || mbd.CraneRequisitionArray.length > 0) && (mbd.CraneofferArray == null || mbd.CraneofferArray.length==0))
                    {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH STATE HEAD TEAM';
                        _MBDDeclModel.mailType = "SMBDHCR"; // for crane requisition approval
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'MBD DECLARED' && $scope.sDataObject.RestorationType == "Crane" && (mbd.CraneRequisitionArray != null || mbd.CraneRequisitionArray.length > 0) && ((mbd.CraneofferArray != null || mbd.CraneofferArray.length > 0) && (mbd.CraneofferArray[0].PONO != undefined || mbd.CraneofferArray[0].PONO!=""))) {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                        _MBDDeclModel.mailType = "SMBDHEV"; // for cost estimation verify
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'PENDING WITH STATE MBD HEAD' && $scope.sDataObject.RestorationType == "Crane" && (mbd.CraneRequisitionArray != null || mbd.CraneRequisitionArray.length > 0) && (mbd.CraneofferArray == null || mbd.CraneofferArray.length == 0)) {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH STATE HEAD TEAM';
                        _MBDDeclModel.mailType = "SMBDHCR"; // for crane requisition approval
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'PENDING WITH STATE MBD HEAD' && $scope.sDataObject.RestorationType == "Crane" && (mbd.CraneRequisitionArray != null || mbd.CraneRequisitionArray.length > 0) && ((mbd.CraneofferArray != null || mbd.CraneofferArray.length > 0) && (mbd.CraneofferArray[0].PONO != undefined || mbd.CraneofferArray[0].PONO != ""))) {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                        _MBDDeclModel.mailType = "SMBDHEV"; // for cost estimation verify
                    }
                    else if($scope.sDataObject.MBDSTATUS == 'MBD DECLARED' && $scope.sDataObject.RestorationType == "Manual")
                    {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                        _MBDDeclModel.mailType = "SMBDHEV"; // for cost estimation verify
                    }
                    else if ($scope.sDataObject.MBDSTATUS == 'PENDING WITH STATE MBD HEAD' && $scope.sDataObject.RestorationType == "Manual") {
                        _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                        _MBDDeclModel.mailType = "SMBDHEV"; // for cost estimation verify
                    }


                    //else if ($scope.sDataObject.MBDSTATUS == 'MBD DECLARED') {
                    //    //_MBDDeclModel.MBDSTATUS ='PENDING WITH STATE HEAD TEAM';
                    //    _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                    //}
                    //else if ($scope.sDataObject.MBDSTATUS == 'PENDING WITH STATE MBD HEAD') {
                    //    //_MBDDeclModel.MBDSTATUS = 'PENDING WITH STATE HEAD TEAM';
                    //    _MBDDeclModel.MBDSTATUS = 'PENDING WITH SFC TEAM';
                    //}
                    //_MBDDeclModel.MBDSTATUS = $scope.sDataObject.MBDSTATUS == 'PENDING WITH STATE MBD HEAD' ? "COMPLETED" : "PENDING WITH STATE HEAD TEAM";

                    
                    _MBDDeclModel.buttonType = buttontype;
                    _MBDDeclModel.CraneRequisition = mbd.CraneRequisitionArray;
                    _MBDDeclModel.MBDCraneOffer = mbd.CraneofferArray;
                    _MBDDeclModel.MaterialList = mbd.MaterialArray;

                    _MBDDeclModel.AnnexureFirstList = mbd.AnnexureFirstArray;
                    _MBDDeclModel.AnnexureSecondList = mbd.AnnexureSecondArray;
                    _MBDDeclModel.AnnexureRemoveList = mbd.AnnexureRemoveArray;


                    api_service.submitSMBDHDeclaration(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            toastr.success('Submitted Successfuly', 'MBD');
                            $state.go('OMS/SMBDIFNO');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
                }
            };

            mbd.saveSMBDHDeclaration = function (buttontype) {
                
                    var _MBDDeclModel = mbd.MBDDeclarationDetails;
                    _MBDDeclModel.mbd_ID = $scope.sDataObject.MBD_ID;
                    _MBDDeclModel.planneddateofrestart = $scope.sDataObject.planneddateofrestart == undefined ? "" : $scope.sDataObject.planneddateofrestart;
                    _MBDDeclModel.actualdateofrestart = $scope.sDataObject.actualdateofrestart == undefined ? "" : $scope.sDataObject.actualdateofrestart;
                    _MBDDeclModel.SMBDHComment = $scope.sDataObject.SMBDHComment == undefined ? "" : $scope.sDataObject.SMBDHComment;
                    //MBD ESTimet
                    _MBDDeclModel.CustomerContractvalidDate = $scope.sDataObject.CustomerContractvalidDate == undefined ? "" : $scope.sDataObject.CustomerContractvalidDate;
                    _MBDDeclModel.Amountoutstanding = $scope.sDataObject.Amountoutstanding == undefined ? "0" : $scope.sDataObject.Amountoutstanding;
                    _MBDDeclModel.DateofIncident = $scope.sDataObject.DateofIncident == undefined ? "" : $scope.sDataObject.DateofIncident;
                    _MBDDeclModel.WarrantyType = $scope.sDataObject.WarrantyType == undefined ? "" : $scope.sDataObject.WarrantyType;
                    _MBDDeclModel.DateofRestoration = $scope.sDataObject.DateofRestoration == undefined ? "" : $scope.sDataObject.DateofRestoration;
                    _MBDDeclModel.IsComponentReplaced = $scope.sDataObject.IsComponentReplaced == undefined ? "" : $scope.sDataObject.IsComponentReplaced;
                    _MBDDeclModel.StructureMovement = $scope.sDataObject.StructureMovement == undefined ? "" : $scope.sDataObject.StructureMovement;
                    _MBDDeclModel.Timeofstructurereachingsite = $scope.sDataObject.Timeofstructurereachingsite == undefined ? "" : $scope.sDataObject.Timeofstructurereachingsite;
                    _MBDDeclModel.Reasonofreplacement = $scope.sDataObject.Reasonofreplacement == undefined ? "" : $scope.sDataObject.Reasonofreplacement;
                    _MBDDeclModel.IscomponentAvailable = $scope.sDataObject.IscomponentAvailable == undefined ? "" : $scope.sDataObject.IscomponentAvailable;
                    _MBDDeclModel.NoofdaysreachingComponent = $scope.sDataObject.NoofdaysreachingComponent == undefined ? "" : $scope.sDataObject.NoofdaysreachingComponent;
                    _MBDDeclModel.DatecomponentReach = $scope.sDataObject.DatecomponentReach == undefined ? "" : $scope.sDataObject.DatecomponentReach;
                    _MBDDeclModel.issueofROWapproachRoad = $scope.sDataObject.issueofROWapproachRoad == undefined ? "" : $scope.sDataObject.issueofROWapproachRoad;
                    _MBDDeclModel.recoverablefromInsurance = $scope.sDataObject.recoverablefromInsurance == undefined ? "" : $scope.sDataObject.recoverablefromInsurance;
                    _MBDDeclModel.CostofComponent = $scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent;
                    _MBDDeclModel.CostofcraneCraneless = $scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless;
                    _MBDDeclModel.VendorCode ="";
                    _MBDDeclModel.VendorName ="";
                    _MBDDeclModel.AnyotherCost = $scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost;
                    _MBDDeclModel.TotalCost = $scope.sDataObject.TotalCost == undefined ? "0" : $scope.sDataObject.TotalCost;
                    _MBDDeclModel.MBDSTATUS = $scope.sDataObject.MBDSTATUS;
                    _MBDDeclModel.mailType = "SMBDH";
                    _MBDDeclModel.buttonType = buttontype;
                    _MBDDeclModel.CraneRequisition = mbd.CraneRequisitionArray;
                    _MBDDeclModel.MaterialList = mbd.MaterialArray;

                    _MBDDeclModel.AnnexureFirstList = mbd.AnnexureFirstArray;
                    _MBDDeclModel.AnnexureSecondList = mbd.AnnexureSecondArray;
                    _MBDDeclModel.AnnexureRemoveList = mbd.AnnexureRemoveArray;

                    api_service.submitSMBDHDeclaration(_MBDDeclModel).success(function (data) {
                        if (data.statusCode == '200') {
                            toastr.success('Save Successfuly', 'MBD');
                            $state.go('OMS/SMBDIFNO');
                        }
                        else {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });
            };

            mbd.backSMBDHDeclaration = function () {
                $state.go('OMS/SMBDIFNO');
            }

            mbd.validateValue = function () {
                
                if ($scope.sDataObject.MBDSTATUS == 'MBD REQUEST HAS BEEN APPROVED BY CEO-GOMS') //for closed MBD 
                {
                    if ($scope.sDataObject.planneddateofrestart == undefined || $scope.sDataObject.planneddateofrestart == "")
                    {
                        toastr.warning('Select Planned date of restart', 'MBD');
                        return false;
                    }
                    if ($scope.sDataObject.actualdateofrestart == undefined || $scope.sDataObject.actualdateofrestart == "") {
                        toastr.warning('Select Actual Date of restart', 'MBD');
                        return false;
                    }
                }
                else if ($scope.sDataObject.MBDSTATUS == 'MBD DECLARED' && $scope.sDataObject.RestorationType == "Crane") {
                    if (mbd.CraneRequisitionArray == null || mbd.CraneRequisitionArray.length==0)
                    {
                        toastr.warning('Enter Crane Requisition Details', 'MBD');
                        return false;
                    }
                }
                else if ($scope.sDataObject.MBDSTATUS == 'MBD DECLARED' && $scope.sDataObject.RestorationType == "Manual") {
                    if (mbd.MaterialArray == null || mbd.MaterialArray.length == 0)
                    {
                        toastr.warning('Enter Material Details', 'MBD');
                        return false;
                    }
                }
                else if ($scope.sDataObject.RestorationType == "Crane" && $scope.sDataObject.MBDPONO != "") {
                    if (mbd.MaterialArray == null || mbd.MaterialArray.length == 0) {
                        toastr.warning('Enter Material Details', 'MBD');
                        return false;
                    }
                }
                else if ($scope.sDataObject.MBDSTATUS == 'COMPLETED') {
                    return true;
                }

                if (mbd.CraneofferArray != null && mbd.CraneofferArray.length > 0) {
                    if ($scope.sDataObject.RestorationType == "Crane" && mbd.CraneofferArray.length > 0 && (mbd.CraneofferArray[0].PONO == undefined || mbd.CraneofferArray[0].PONO == "")) {
                        toastr.warning('Enter Valid Crane offer PO Number', 'MBD');
                        return false;
                    }
                }
                return true;
            }
            
            mbd.SubmitCR = function () {
                
                if (mbd.validateCRValue()) {
                    if (mbd.CraneRequisitionArray == null || mbd.CraneRequisitionArray.length==0) {
                        mbd.CraneRequisitionArray = [];
                        mbd.CraneRequisitionArray.push({
                            CRID: (arrayindex + 1),
                            Crane: $scope.sValueObject.Crane == undefined ? "" : $scope.sValueObject.Crane,
                            CraneType: $scope.sValueObject.CraneType == undefined ? "" : $scope.sValueObject.CraneType,
                            CraneCapacity: $scope.sValueObject.CraneCapacity == undefined ? "" : $scope.sValueObject.CraneCapacity,
                            Maxweight: $scope.sValueObject.Maxweight == undefined ? "" : $scope.sValueObject.Maxweight,
                            MaxHeight: $scope.sValueObject.MaxHeight == undefined ? "" : $scope.sValueObject.MaxHeight,
                            BoomLength: $scope.sValueObject.BoomLength == undefined ? "" : $scope.sValueObject.BoomLength,
                            RequiredDay: $scope.sValueObject.RequiredDay == undefined ? "" : $scope.sValueObject.RequiredDay,
                            MaxRadius: $scope.sValueObject.MaxRadius == undefined ? "" : $scope.sValueObject.MaxRadius,
                            JobDetails: $scope.sValueObject.JobDetails == undefined ? "" : $scope.sValueObject.JobDetails,
                            CraneRemark: $scope.sValueObject.CraneRemark == undefined ? "" : $scope.sValueObject.CraneRemark
                        });
                        arrayindex = arrayindex + 1;
                    }
                    else {
                        var isavailable = false;
                        for (var i = 0; i < mbd.CraneRequisitionArray.length; i++) {
                            if (mbd.CraneRequisitionArray[i].CRID == $scope.sValueObject.CRID) {
                                mbd.CraneRequisitionArray[i].Crane = $scope.sValueObject.Crane == undefined ? "" : $scope.sValueObject.Crane,
                                mbd.CraneRequisitionArray[i].CraneType = $scope.sValueObject.CraneType == undefined ? "" : $scope.sValueObject.CraneType,
                                mbd.CraneRequisitionArray[i].CraneCapacity = $scope.sValueObject.CraneCapacity == undefined ? "" : $scope.sValueObject.CraneCapacity,
                                mbd.CraneRequisitionArray[i].Maxweight = $scope.sValueObject.Maxweight == undefined ? "" : $scope.sValueObject.Maxweight,
                                mbd.CraneRequisitionArray[i].MaxHeight = $scope.sValueObject.MaxHeight == undefined ? "" : $scope.sValueObject.MaxHeight,
                                mbd.CraneRequisitionArray[i].BoomLength = $scope.sValueObject.BoomLength == undefined ? "" : $scope.sValueObject.BoomLength,
                                mbd.CraneRequisitionArray[i].RequiredDay = $scope.sValueObject.RequiredDay == undefined ? "" : $scope.sValueObject.RequiredDay,
                                mbd.CraneRequisitionArray[i].MaxRadius = $scope.sValueObject.MaxRadius == undefined ? "" : $scope.sValueObject.MaxRadius,
                                mbd.CraneRequisitionArray[i].JobDetails = $scope.sValueObject.JobDetails == undefined ? "" : $scope.sValueObject.JobDetails,
                                mbd.CraneRequisitionArray[i].CraneRemark = $scope.sValueObject.CraneRemark == undefined ? "" : $scope.sValueObject.CraneRemark
                                isavailable = true;
                                break;
                            }
                        }

                        if (isavailable == false) {
                            mbd.CraneRequisitionArray.push({
                                CRID: (arrayindex + 1),
                                Crane: $scope.sValueObject.Crane == undefined ? "" : $scope.sValueObject.Crane,
                                CraneType: $scope.sValueObject.CraneType == undefined ? "" : $scope.sValueObject.CraneType,
                                CraneCapacity: $scope.sValueObject.CraneCapacity == undefined ? "" : $scope.sValueObject.CraneCapacity,
                                Maxweight: $scope.sValueObject.Maxweight == undefined ? "" : $scope.sValueObject.Maxweight,
                                MaxHeight: $scope.sValueObject.MaxHeight == undefined ? "" : $scope.sValueObject.MaxHeight,
                                BoomLength: $scope.sValueObject.BoomLength == undefined ? "" : $scope.sValueObject.BoomLength,
                                RequiredDay: $scope.sValueObject.RequiredDay == undefined ? "" : $scope.sValueObject.RequiredDay,
                                MaxRadius: $scope.sValueObject.MaxRadius == undefined ? "" : $scope.sValueObject.MaxRadius,
                                JobDetails: $scope.sValueObject.JobDetails == undefined ? "" : $scope.sValueObject.JobDetails,
                                CraneRemark: $scope.sValueObject.CraneRemark == undefined ? "" : $scope.sValueObject.CraneRemark
                            });
                            arrayindex = arrayindex + 1;
                        }
                    }
                    $scope.sValueObject = {};
                    //  mbd.clearCRObject();
                    $('#CRModal').modal('hide');
                }
            }

            mbd.validateCRValue = function () {
                if ($scope.sValueObject.Crane == undefined || $scope.sValueObject.Crane == "") {
                    toastr.warning('Select Crane', 'MBD');
                    return false;
                }
                if ($scope.sValueObject.CraneType == undefined || $scope.sValueObject.CraneType == "") {
                    toastr.warning('Select Crane Type', 'MBD');
                    return false;
                }
                return true;
            }

            mbd.clearCRObject = function () {
                //$scope.sValueObject.CRID = 0;
                //$scope.sValueObject.Crane = "";
                //$scope.sValueObject.CraneType = "";
                //$scope.sValueObject.CraneCapacity = "";
                //$scope.sValueObject.Maxweight = "";
                //$scope.sValueObject.MaxHeight = "";
                //$scope.sValueObject.BoomLength = "";
                //$scope.sValueObject.RequiredDay = "";
                //$scope.sValueObject.MaxRadius = "";
                //$scope.sValueObject.JobDetails = "";
                //$scope.sValueObject.CraneRemark = "";
                //$('#CRModal').modal('hide');
                $scope.sValueObject = {};
            }

            mbd.RemoveCR = function (e) {
                for (var i = 0; i < mbd.CraneRequisitionArray.length; i++) {
                    if (mbd.CraneRequisitionArray[i].CRID == e) {
                        mbd.CraneRequisitionArray.splice(i, 1);//removes one item from the given index i
                        break;
                    }
                }
            }

            mbd.EditCR = function (e)
            {
                for (var i = 0; i < mbd.CraneRequisitionArray.length; i++) {
                    if (mbd.CraneRequisitionArray[i].CRID == e) {
                        $scope.sValueObject.CRID = mbd.CraneRequisitionArray[i].CRID;
                        $scope.sValueObject.Crane = mbd.CraneRequisitionArray[i].Crane;
                        $scope.sValueObject.CraneType = mbd.CraneRequisitionArray[i].CraneType;
                        $scope.sValueObject.CraneCapacity = mbd.CraneRequisitionArray[i].CraneCapacity;
                        $scope.sValueObject.Maxweight = mbd.CraneRequisitionArray[i].Maxweight;
                        $scope.sValueObject.MaxHeight = mbd.CraneRequisitionArray[i].MaxHeight;
                        $scope.sValueObject.BoomLength = mbd.CraneRequisitionArray[i].BoomLength;
                        $scope.sValueObject.RequiredDay = mbd.CraneRequisitionArray[i].RequiredDay;
                        $scope.sValueObject.MaxRadius = mbd.CraneRequisitionArray[i].MaxRadius;
                        $scope.sValueObject.JobDetails = mbd.CraneRequisitionArray[i].JobDetails;
                        $scope.sValueObject.CraneRemark = mbd.CraneRequisitionArray[i].CraneRemark;
                        $('#CRModal').modal({ backdrop: 'static', keyboard: false })
                        $('#CRModal').modal('show');
                        break;
                    }
                }
            }

            this.SubmitSearchMatrial = function () {
                var seachparm = $("#txtMaterialCode").val();
                if ($("#ChkM0")[0].checked == true) {
                    $scope.Matrialtype = "MaterialCode";
                }
                else {
                    $scope.Matrialtype = "MaterialDESC";
                }
                api_service.GetMaterialDDetails(seachparm, $scope.Matrialtype).success(function (data) {

                    if (data != null && data.length > 0)
                    {
                        $('#lblrecord').text(data.length + " Record found");
                        $("#lblrecord").css('color', 'green');
                    }
                    else {
                        $('#lblrecord').text("material detail not found");
                        $("#lblrecord").css('color', 'red');
                    }


                    $("#txtMaterialCode").autocomplete({
                        source: function (request, response) {
                                response($.map(data, function (item) {
                                    return item;
                                }))
                        },
                        select: function (e, i) {
                            console.log('MaterialCode', i.item.val);
                            $("#hfMaterialCode").val(i.item.val);
                            $("#txtNMaterialCode").val('');
                            $("#txtNMQTY").val('0');
                            $("#txtNMCOST").val('0');
                            $("#ddlNnewrepaired").val('New');
                            $("#txtNUOM").val('');
                            mbd.FillMaterialInformation();
                        },
                        minLength: 0,
                    }).focus(function () {
                        $(this).autocomplete("search");
                    });
                })
            };

            //$("#txtMaterialCode").autocomplete({
            //    source: function (request, response) {
                    
            //        if (request.term.length > 1) {
            //            if ($("#ChkM0")[0].checked == true)
            //            {
            //                $scope.Matrialtype = "MaterialCode";
            //            }
            //            else
            //            {
            //                $scope.Matrialtype = "MaterialDESC";
            //            }

            //            api_service.GetMaterialDDetails(request.term, $scope.Matrialtype).success(function (data) {
            //                response($.map(data, function (item) {
            //                    return item;
            //                }))
            //            })
            //        }
            //        else {
            //            //$("#txtMaterialQty").val('0');
            //            //$("#txtMaterialUnit").val('');
            //        }
            //    },
            //    select: function (e, i) {
            //        console.log('MaterialCode', i.item.val);
            //        $("#hfMaterialCode").val(i.item.val);
            //        $("#txtNMaterialCode").val('');
            //        $("#txtNMQTY").val('0');
            //        $("#txtNMCOST").val('0');
            //        $("#ddlNnewrepaired").val('New');
            //        $("#txtNUOM").val('');
            //        mbd.FillMaterialInformation();
            //    },
            //    minLength: 0,
            //}).focus(function () {
            //    $(this).autocomplete("search");
            //});

            mbd.CancelNMatrial = function () {
                $("#txtMaterialCode").val('');
                $("#hfMaterialCode").val('');
                $("#txtNMaterialCode").val('');
                $("#txtNMQTY").val('0');
                $("#txtNMCOST").val('0');
                $scope.mValueObject = {};
                $("#ddlNnewrepaired").val('New');
                $("#txtNUOM").val('');
                $('#lblrecord').text(" ");
                $("#lblrecord").css('color', 'black');
                $('#txtMaterialCode').autocomplete({ source :null});
                $('#divPopup').modal('hide');
            };

            mbd.CancelEditMaterial=function()
            {
                $scope.mValueObject = {};
                $('#Editmaterial').modal('hide');
            }

            mbd.SubmitNMatrial = function () {
                if (mbd.validatematerial()) {
                    if (mbd.MaterialArray == null || mbd.MaterialArray.length == 0) {
                        mbd.MaterialArray = [];
                        mbd.MaterialArray.push({
                            MID: (marrayindex + 1),
                            MaterialCode: $("#txtNMaterialCode").val() == undefined ? "" : $("#txtNMaterialCode").val(),
                            MaterialDesc: $("#txtMaterialCode").val() == undefined ? "" : $("#txtMaterialCode").val(),
                            UOM: $("#txtNUOM").val() == undefined ? "" : $("#txtNUOM").val(),
                            MNewRepaired: $("#ddlNnewrepaired").val() == undefined ? "" : $("#ddlNnewrepaired").val(),
                            MQty: $("#txtNMQTY").val() == undefined ? "0" : $("#txtNMQTY").val(),
                            MCost: $("#txtNMCOST").val() == undefined ? "0" : $("#txtNMCOST").val(),
                            MTotalCost: parseFloat((($("#txtNMCOST").val() == undefined ? "0" : $("#txtNMCOST").val()) * ($("#txtNMQTY").val() == undefined ? "0" : $("#txtNMQTY").val()))).toFixed(2),
                        });
                        marrayindex = marrayindex + 1;
                    }
                    else {
                        mbd.MaterialArray.push({
                            MID: (marrayindex + 1),
                            MaterialCode: $("#txtNMaterialCode").val() == undefined ? "" : $("#txtNMaterialCode").val(),
                            MaterialDesc: $("#txtMaterialCode").val() == undefined ? "" : $("#txtMaterialCode").val(),
                            UOM: $("#txtNUOM").val() == undefined ? "" : $("#txtNUOM").val(),
                            MNewRepaired: $("#ddlNnewrepaired").val() == undefined ? "" : $("#ddlNnewrepaired").val(),
                            MQty: $("#txtNMQTY").val() == undefined ? "0" : $("#txtNMQTY").val(),
                            MCost: $("#txtNMCOST").val() == undefined ? "0" : $("#txtNMCOST").val(),
                            MTotalCost: parseFloat((($("#txtNMCOST").val() == undefined ? "0" : $("#txtNMCOST").val()) * ($("#txtNMQTY").val() == undefined ? "0" : $("#txtNMQTY").val()))).toFixed(2),
                        });
                        marrayindex = marrayindex + 1;
                    }

                    $("#txtMaterialCode").val('');
                    $("#hfMaterialCode").val('');
                    $("#txtNMaterialCode").val('');
                    $("#txtNMQTY").val('0');
                    $("#txtNMCOST").val('0');
                    $scope.mValueObject = {};
                    $("#ddlNnewrepaired").val('New');
                    $('#txtMaterialCode').autocomplete({ source: null });
                    $("#txtNUOM").val('');
                    $('#lblrecord').text(" ");
                    $("#lblrecord").css('color', 'black');
                    $('#divPopup').modal('hide');

                    mbd.MaterialTotalCoast();
                }
            };

            mbd.validatematerial = function () {
                if ($("#txtNMaterialCode").val() == '' || $("#txtNMaterialCode").val() == undefined) {
                    toastr.warning('Select Valid Material Details', 'MBD');
                    return false;
                }
                if($("#txtNMQTY").val()=='' || $("#txtNMQTY").val()=="0")
                {
                    toastr.warning('Enter Valid Qty', 'MBD');
                    return false;
                }
                if ($("#txtNMCOST").val() == '' || $("#txtNMCOST").val() == "0") {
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
                    else
                    {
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

            mbd.EditAF = function (AID)
            {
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

            mbd.CalculateTotalAmount=function()
            {
                var totalValue = 0;
                totalValue = parseFloat(parseFloat($scope.sDataObject.CostofComponent == undefined ? "0" : $scope.sDataObject.CostofComponent) + parseFloat($scope.sDataObject.CostofcraneCraneless == undefined ? "0" : $scope.sDataObject.CostofcraneCraneless) + parseFloat($scope.sDataObject.AnyotherCost == undefined ? "0" : $scope.sDataObject.AnyotherCost));
                $scope.sDataObject.TotalCost = totalValue.toFixed(2)
            }

            mbd.RemoveM = function (e) {
                for (var i = 0; i < mbd.MaterialArray.length; i++) {
                    if (mbd.MaterialArray[i].MID == e) {
                        mbd.MaterialArray.splice(i, 1);//removes one item from the given index i
                        break;
                    }
                }
            };

            mbd.MaterialTotalCoast=function()
            {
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
                if ($scope.mValueObject.materialQty == '' || $scope.mValueObject.materialQty == "0" || $scope.mValueObject.materialQty==undefined) {
                    toastr.warning('Enter Valid Qty', 'MBD');
                    return false;
                }
                if ($scope.mValueObject.materialCost == '' || $scope.mValueObject.materialCost == "0" || $scope.mValueObject.materialCost == undefined) {
                    toastr.warning('Enter Valid Material Cost', 'MBD');
                    return false;
                }
                return true;
            };
            
            mbd.FillMaterialInformation = function () {
                console.log($("#hfMaterialCode").val());
                api_service.FillMaterialInformation($("#hfMaterialCode").val().replace('/', '').replace('-', '')).success(function (data) {
                    $("#txtNMaterialCode").val(data.materialCode);
                    $("#txtNMQTY").val('0');
                    $("#txtNMCOST").val(data.materialCost);
                    $("#ddlNnewrepaired").val('New');
                    $("#txtNUOM").val(data.materialUOM);
                });
            };

            //Start Crane offer Edit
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

            mbd.SubmitCROffer = function () {
                if (mbd.submitPOValidate()) {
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
                            CraneofferRemark: $scope.sValueObject.CraneRemark == undefined ? "" : $scope.sValueObject.CraneofferRemark
                        });
                        arrayofferindex = arrayofferindex + 1;
                    }
                    else {
                        var isavailable = false;
                        for (var i = 0; i < mbd.CraneofferArray.length; i++) {
                            if (mbd.CraneofferArray[i].CROID == $scope.sValueObject.CROID) {
                                mbd.CraneofferArray[i].PONO = $scope.sValueObject.PONO == undefined ? "" : $scope.sValueObject.PONO;
                                mbd.CraneofferArray[i].CommentsSSCM = $scope.sValueObject.CommentsSSCM == undefined ? "" : $scope.sValueObject.CommentsSSCM;
                                isavailable = true;
                                if ($scope.sDataObject.RestorationType == "Crane" && ($scope.sValueObject.PONO != undefined || $scope.sValueObject.PONO != "") && mbd.CraneofferArray.length > 0) {
                                    $scope.sDataObject.MBDEstimateVisible = true;
                                }
                                else
                                {
                                    $scope.sDataObject.MBDEstimateVisible = false;
                                }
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
                                CraneofferRemark: $scope.sValueObject.CraneRemark == undefined ? "" : $scope.sValueObject.CraneofferRemark
                            });
                            arrayofferindex = arrayofferindex + 1;
                        }
                    }
                    console.log(mbd.CraneofferArray);
                    $scope.sDataObject.croffervisible = mbd.CraneofferArray.length == 0 ? true : false;
                    $('#CROfferModal').modal('hide');
                }
            };

            mbd.submitPOValidate = function () {
                if ($scope.sValueObject.PONO == undefined || $scope.sValueObject.PONO == "") {
                    toastr.warning('Enter valid PONO', 'MBD');
                    return false;
                }
                return true;
            };

            //End Crane offer Edit

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                $('#txtplanneddataofrestart').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.planneddateofrestart = '';
                        $scope.sDataObject.planneddateofrestart = selectedDate;
                    }
                })

                $('#txtactualdateofrestart').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.actualdateofrestart = '';
                        $scope.sDataObject.actualdateofrestart = selectedDate;
                    }
                })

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
                    if ($window.sessionStorage.getItem('MBDID') != $stateParams.MBDID && $stateParams.MBDID!=0) {
                        $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                    }
                }
                mbd.GetMBDDetails($window.sessionStorage.getItem('MBDID'));
            }


   

        }])
})();