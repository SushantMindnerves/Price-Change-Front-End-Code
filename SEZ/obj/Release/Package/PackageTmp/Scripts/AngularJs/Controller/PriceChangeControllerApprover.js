
(function () {
    angular.module('app').controller('PriceChangeControllerApprover', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'PriceChangeService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var PC = this;
            var ObjectArray = {};
            $scope.RequestId = $stateParams.portfolioId;
            ObjectArray.PCDetailId = "";
            ObjectArray.CompName = "";
            ObjectArray.UserName = "";
            ObjectArray.PurchaseOrgCode = "";
            ObjectArray.PurchaseOrg = "";
            ObjectArray.PlantCode = "";
            ObjectArray.PlantName = "";
            ObjectArray.VendorName = "";
            ObjectArray.ApproverLevel = "";
            ObjectArray.Status = "";
            ObjectArray.UserName = "";
            ObjectArray.CurrentUserId = "";
            ObjectArray.CurrentUserEmailId = "";
            $scope.sDataObject = ObjectArray;
            //Get Price Details
            PC.ShowMaterialDetails = function (MaterialId) {
                $("#divAddRequestFor").css("display", "block");
                //Material Details
                console.log("MaterialId", MaterialId)
                api_service.GetMaterialDetails_MatCodeWise(MaterialId).success(function (data) {
                    if (data != null && data != undefined) {

                        
                        //RequestFor
                        $scope.sDataObject.MaterialName = data.MaterialName;
                        $scope.sDataObject.Description = data.Description;
                        $scope.sDataObject.UOM = data.UOM;
                        $scope.sDataObject.Currency = data.Currency;
                        $scope.sDataObject.ReasonPriceChange = data.ReasonPriceChange;
                        console.log("succeess")
                        //BP
                        $scope.sDataObject.BPCurrent = data.BPCurrent;
                        $scope.sDataObject.BPVendorRequested = data.BPVendorRequested;
                        $scope.sDataObject.BPBuyerRecommended = data.BPBuyerRecommended;

                        //PQ
                        $scope.sDataObject.PQCurrent = data.PQCurrent;
                        $scope.sDataObject.PQVendorRequested = data.PQVendorRequested;
                        $scope.sDataObject.PQBuyerRecommended = data.PQBuyerRecommended;

                        //PT
                        $scope.sDataObject.PTCurrent = data.PTCurrent;
                        $scope.sDataObject.PTVendorRequested = data.PTVendorRequested;
                        $scope.sDataObject.PTBuyerRecommended = data.PTBuyerRecommended;

                        //FT
                        $scope.sDataObject.FTCurrent = data.FTCurrent;
                        $scope.sDataObject.FTVendorRequested = data.FTVendorRequested;
                        $scope.sDataObject.FTBuyerRecommended = data.FTBuyerRecommended;

                        //$scope.sDataObject.ValidFromStart = data.ValidFromStart;
                        //$scope.sDataObject.ValidFromEnd = data.ValidFromEnd;
                        //$scope.sDataObject.ValidToStart = data.ValidToStart;
                        //$scope.sDataObject.ValidToEnd = data.ValidToEnd;

                        $scope.sDataObject.ValidFromStart = new Date(data.ValidFromStart); //data.ValidFromStart;
                        $scope.sDataObject.ValidFromEnd = new Date(data.ValidFromEnd); //data.ValidFromStart;
                        $scope.sDataObject.ValidToStart = new Date(data.ValidToStart); //data.ValidToStart;
                        $scope.sDataObject.ValidToEnd = new Date(data.ValidToEnd); //data.ValidToEnd;

                        //Applicable Radio Button
                        $scope.sDataObject.ChangeInPrice = data.ChangeInPrice;
                        $scope.sDataObject.RBApplicable = data.RBApplicable;
                        $scope.sDataObject.ApplicableForOpenPODesc = data.ApplicableForOpenPODesc;

                      
                        $scope.sDataObject.BudgetSOB = data.BudgetSOB;
                        $scope.sDataObject.PlannedSOB = data.PlannedSOB;
                        $scope.sDataObject.Model = data.Model;
                        $scope.sDataObject.QntyPerTurbine = data.QntyPerTurbine;
                        $scope.sDataObject.COGS = data.COGS;
                        $scope.sDataObject.COGSContribution = data.COGSContribution;

                        $scope.sDataObject.LYPurchasseQnty = data.LYPurchasseQnty;
                        $scope.sDataObject.BPForMaterial = data.BPForMaterial;

                        $scope.sDataObject.PPQntyForFnYR = data.PPQntyForFnYR;
                        $scope.sDataObject.ExchangeRate = data.ExchangeRate;
                        $scope.sDataObject.AMDueToRecommendedPrice = data.AMDueToRecommendedPrice;

                        $scope.sDataObject.COMMODITY = data.COMMODITY;
                        $scope.sDataObject.Commodity_Currency = data.Commodity_Currency;
                        $scope.sDataObject.Commodity_UOM = data.Commodity_UOM;

                        $scope.sDataObject.CommodityOldPrice = data.CommodityOldPrice;
                        $scope.sDataObject.CommodityNewPrice = data.CommodityNewPrice;
                        $scope.sDataObject.PercentagePriceChange = data.PercentagePriceChange;

                        //Set Other Plant Details
                        var MaterialCode = $scope.sDataObject.MaterialName.split("(");
                        MaterialCode = MaterialCode[0];
                        
                        var PurchaseOrgCode = $scope.sDataObject.PurchaseOrgCode;
                        var PlantCode = $scope.sDataObject.PlantCode
                        var VendorCode = $scope.sDataObject.VendorCode
                        var CompanyCode = $scope.sDataObject.CompName.split("(");
                        CompanyCode = CompanyCode[1].replace(")","");

                        api_service.GetAllPriceInfo(MaterialCode, PurchaseOrgCode, PlantCode, VendorCode, CompanyCode).success(function (res) {
                            if (res.PriceChangeList != null && res.PriceChangeList != undefined && res.PriceChangeList.length > 0) {
                                $scope.PriceChangeLst = res.PriceChangeList;
                                PC.isPriceHistoryPresent = true;
                                //Set checkbox for selected list
                                for (var i = 0; $scope.OtherPlantDetails.length > i; i++) {
                                    for (var j = 0; $scope.PriceChangeLst.length > j; j++) {
                                        if ($scope.OtherPlantDetails[i].PCFOPPlant == $scope.PriceChangeLst[j].PlantOtherPlant && $scope.OtherPlantDetails[i].PCFOPPurchaseOrg == $scope.PriceChangeLst[j].PurchaseORGOtherPlant) {
                                            $scope.PriceChangeLst[j].IsPCFOPSelected = true;
                                        }
                                    }
                                }
                            }
                        });

                        //New
                        $scope.sDataObject.SelectedPOValues = data.SelectedPOValues;

                    }
                    else {
                        toastr.warning('Material Details not exist against this request.', 'Price Change Services');
                    }
                });

                //Price History Details
                api_service.PriceHistoryDetails_MatCodeWise(MaterialId).success(function (data) {
                    console.log("PriceHistorydetails", data)
                    if (data != null && data != undefined) {
                        $scope.PriceHistoryDetails = data;
                    }
                })
            }
            //ALTERNATE VENDOR COMPARISON
            $scope.AlternateVendor = [{
                Alt_Vendor: 'NA(NA)',
                Alt_Plant: 'NA(NA)',
                Alt_GRQTY: 'NA',
                Alt_MXPrice: 'NA NA',
                Alt_MinPrice: 'NA NA',
                Alt_AvgPrice: 'NA NA',
                Alt_UOM: 'NA',
                Alt_Material: 'NA(NA)',
            }]
            PC.GetPriceDetails = function () {
                debugger;
                api_service.GetPriceDetails($scope.RequestId).success(function (data) {
                    if (data != null && data != undefined) {
                        console.log("_AppDetails", data)
                        $scope.sDataObject.ApproverLevel = data.ApproverLevel;
                        $("#rb" + data.TYPE + "").prop("checked", true);
                        $scope.sDataObject.CompName = data.CompName + ' (' + data.CompanyCode + ')';
                        $scope.sDataObject.PCDetailId = data.PCDetailId;
                        $scope.sDataObject.UserName = data.UserName;
                        $scope.sDataObject.PurchaseOrg = '('+data.PurchaseOrgCode+') '+ data.PurchaseOrg;
                        $scope.sDataObject.PurchaseOrgCode = data.PurchaseOrgCode;
                        $scope.sDataObject.PlantName = '(' + data.PlantCode + ') ' + data.PlantName;
                        $scope.sDataObject.PlantCode = data.PlantCode;
                        $("#rb" + data.rbRequestFor + "").prop("checked", true);
                        $scope.sDataObject.VendorName = '(' + data.VendorCode + ') '+ data.VendorName;
                        $scope.sDataObject.VendorCode = data.VendorCode;
                        //CostBreakup
                        $scope.sDataObject.CPRawMaterialCost = data.CPRawMaterialCost;
                        $scope.sDataObject.NRPRawMaterialCost = data.NRPRawMaterialCost;

                        $scope.sDataObject.CPManufacturingCost = data.CPManufacturingCost;
                        $scope.sDataObject.NRPManufacturingCost = data.NRPManufacturingCost;

                        $scope.sDataObject.CPLogisticsCost = data.CPLogisticsCost;
                        $scope.sDataObject.NRPLogisticsCost = data.NRPLogisticsCost;

                        $scope.sDataObject.CPPackagingCost = data.CPPackagingCost;
                        $scope.sDataObject.NRPPackagingCost = data.NRPPackagingCost;

                        $scope.sDataObject.CPOverhead = data.CPOverhead;
                        $scope.sDataObject.NRPOverhead = data.NRPOverhead;
                        $scope.sDataObject.TotalAnnualImpactPrice = data.TotalAnnualImpactPrice;
                        if (data.MaterialDetails != null &&
                            data.MaterialDetails != undefined &&
                            data.MaterialDetails.length > 0) {
                            $scope.MaterialList = data.MaterialDetails;
                        }

                        if (data.Approvals != null &&
                            data.Approvals != undefined &&
                            data.Approvals.length > 0) {
                            $scope.AddApproval = data.Approvals;
                        }

                        if (data.lstApprovalHistory_PriceChange != null &&
                            data.lstApprovalHistory_PriceChange != undefined &&
                            data.lstApprovalHistory_PriceChange.length > 0) {
                            $scope.PriceChangeHistory = data.lstApprovalHistory_PriceChange;
                        }
                        if (data.lstFileUploadDetails_PC != null &&
                            data.lstFileUploadDetails_PC != undefined &&
                            data.lstFileUploadDetails_PC.length > 0) {
                            $scope.FileUploadDetails = data.lstFileUploadDetails_PC;
                        }

                        if (data.PriceChangeForOtherPlant != null &&
                            data.PriceChangeForOtherPlant != undefined &&
                            data.PriceChangeForOtherPlant.length > 0) {
                            $scope.OtherPlantDetails = data.PriceChangeForOtherPlant;
                        }
                        if (data.TYPE == "Tower") {
                            $("#divTowerSOBHeader").css("display", "none");
                            $("#divTowerSOBData").css("display", "none");
                            $("#divTowerPlannedQtyHeader").css("display", "none");
                            $("#divTowerPlannedQtyData").css("display", "none");
                        }

                        if (data.TYPE == "OMS") {
                            document.getElementById("PONumber_Approver").style.display = "block";
                        }
                    }
                    else {
                        toastr.warning('Material not exist against this request.', 'Price Change Services');
                    }
                });
            }
            PC.AddApproval = [];
            //Submit Price Change
            PC.UpdatePriceChange = function (MStatus) {
                if ($scope.sDataObject.Remarks != undefined) {
                    PC.Approvals = [];
                    $scope.sDataObject.RequestId = $scope.RequestId;
                    $scope.sDataObject.UserName = $window.sessionStorage.getItem("UserName");
                    $scope.sDataObject.CurrentUserId = $window.sessionStorage.getItem("DomainId");
                    $scope.sDataObject.CurrentUserEmailId = $window.sessionStorage.getItem("Email");
                    $scope.sDataObject.Status = MStatus;
                    $scope.sDataObject.Approvals = $scope.AddApproval;
                    $scope.sDataObject.MaterialDetails = $scope.MaterialList;
                    $scope.sDataObject.lstApprovalHistory_PriceChange = $scope.PriceChangeHistory;
                    $scope.sDataObject.PriceChangeForOtherPlant = $scope.OtherPlantDetails;
                    $scope.sDataObject.lstFileUploadDetails_PC = $scope.FileUploadDetails;
                    api_service.UpdatePriceDetails($scope.sDataObject).success(function (res) {
                        if (res != null && res != undefined && res.IsSuccess == "success") {
                            toastr.success('Price Change request has been done successfully.', 'Price Change Request');
                            PC.redirectToInstance();
                        }
                        else {
                            toastr.warning(res.sMessage, "Price Change Request")
                        }
                    });
                }
                else {
                    toastr.warning("Remark is required");
                }
            }

            PC.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            PC.UploadFilePopUp = function () {
                $("#FileUploadingModal").modal('show');
            }
            PC.GetCurrentStatus_PriceChange = function () {
                api_service.CheckPC_CurrentStaus($scope.RequestId).success(function (res) {
                    debugger;
                    if (res == 13) {
                        $window.location.href = "#/PriceChange/NeedAmendment/"+$scope.RequestId;
                    }
                    else {
                        PC.GetPriceDetails();
                    }
                });
            }

            //Download File
            PC.DownloadFile = function (FileName) {
                FileName = FileName.replace("&", "REPLACEAND");
                FileName = FileName.replace("+", "REPLACEPLUS");
                api_service.DownloadAttachPriceChange(FileName);

            }
            PC.ViewFile = function (FileName) {
                FileName = FileName.replace("&", "REPLACEAND");
                FileName = FileName.replace("+", "REPLACEPLUS");
                api_service.ViewFilePC(FileName);
            }

            PC.UploadFile = function (FileUploadDtl) {
                if ($scope.files != undefined) {
                    console.log("aaaa", $scope.files)
                    if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                    {
                        //Store File in Folder
                        var fd = new FormData();
                        angular.forEach($scope.files, function (file) {
                            fd.append('file', file);
                        });
                        api_service.UploadDocuments_PC(fd, $window.sessionStorage.getItem("DomainId")).success(function (data) {
                            var ObjectArray_FileUpload = {};
                            if (data != null && data != undefined && data.IsSuccess != "error") {
                                ObjectArray_FileUpload.FileName = data.IsSuccess;
                                ObjectArray_FileUpload.size = $scope.files[0].size;
                                if (FileUploadDtl != null && FileUploadDtl != undefined && FileUploadDtl != '') {
                                    ObjectArray_FileUpload.Description = FileUploadDtl.Description;
                                    ObjectArray_FileUpload.keyword = FileUploadDtl.keyword;
                                }
                                else {
                                    ObjectArray_FileUpload.Description = "";
                                    ObjectArray_FileUpload.keyword = "";
                                }
                                
                                ObjectArray_FileUpload.CreatedBy = $window.sessionStorage.getItem("DomainId");
                                $scope.FileUploadDetails.push(ObjectArray_FileUpload);
                                toastr.success('File Uploaded successfully.', 'Price Change Services');
                            }
                            else if (data != null && data != undefined && data.IsSuccess == "error") {
                                toastr.error('File not Attched Please Try Again', 'Price Change Services');
                            }
                            $scope.FileUploadDtl = [];
                            $("input[type='file']").val('');
                            $scope.fileList = [];
                        })
                    }
                    else {
                        toastr.error('File Size Should Be Less Than 5 MB', 'Price Change Services');
                    }
                }
                else {
                    toastr.error('Please Select Document', 'Price Change Services');
                }
            }

            //Page Load Function
            if (typeof (Storage) !== "undefined" &&
                $scope.RequestId != null &&
                $scope.RequestId != undefined &&
                $scope.RequestId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                console.log('sEmailId', sEmailId)
                if (sEmailId != null && sEmailId != undefined) {
                    PC.GetCurrentStatus_PriceChange();
                    //  PC.UploadFileOnPage();
                }
                else {
                    console.log("Invalid User Id..!");
                }
            }
        }

    ]);
})();