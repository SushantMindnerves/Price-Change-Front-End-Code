(function () {
    angular.module('app').controller('PriceChangeControllerInitiator', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'PriceChangeService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var PC = this;
            var ObjectArray = {};
            $scope.RequestId = $stateParams.InstaceId;
            ObjectArray.CompName = "";
            ObjectArray.UserName = "";
            ObjectArray.PurchaseOrg = "";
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
                api_service.GetMaterialDetails_MatCodeWise(MaterialId).success(function (data) {
                    if (data != null && data != undefined) {
                        //RequestFor
                        $scope.sDataObject.MaterialName = data.MaterialName;
                        $scope.sDataObject.Description = data.Description;
                        $scope.sDataObject.UOM = data.UOM;
                        $scope.sDataObject.Currency = data.Currency;
                        $scope.sDataObject.ReasonPriceChange = data.ReasonPriceChange;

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

                        $scope.sDataObject.ValidFromStart = data.ValidFromStart;
                        $scope.sDataObject.ValidFromEnd = data.ValidFromEnd;
                        $scope.sDataObject.ValidToStart = data.ValidToStart;
                        $scope.sDataObject.ValidToEnd = data.ValidToEnd;

                        $scope.sDataObject.ChangeInPrice = data.ChangeInPrice;
                        $scope.sDataObject.ApplicableForOpenPODesc = data.Applicable_For_Open_PO_Desc;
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

                        //New
                        $scope.sDataObject.SelectedPOValues = data.SelectedPOValues;

                    }
                    else {
                        toastr.warning('Material Details not exist against this request.', 'Price Change Services');
                    }
                });

                //Price History Details
                api_service.PriceHistoryDetails_MatCodeWise(aa).success(function (data) {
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
             
                api_service.GetPriceDetails($scope.RequestId).success(function (data) {
                    if (data != null && data != undefined) {
                        $scope.sDataObject.ApproverLevel = data.ApproverLevel;
                        $("#rb" + data.TYPE + "").prop("checked", true);
                        $scope.sDataObject.CompName = data.CompName + ' (' + data.CompanyCode + ')';
                        $scope.sDataObject.UserName = data.UserName;
                        $scope.sDataObject.PurchaseOrg = '(' + data.PurchaseOrgCode + ') ' + data.PurchaseOrg;
                        $scope.sDataObject.PlantName = '(' + data.PlantCode + ') ' + data.PlantName;
                        $("#rb" + data.rbRequestFor + "").prop("checked", true);
                        $scope.sDataObject.VendorName = '(' + data.VendorCode + ') ' + data.VendorName;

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
                        if (data.TYPE == "Tower") {
                            $("#divTowerSOBHeader").css("display", "none");
                            $("#divTowerSOBData").css("display", "none");
                            $("#divTowerPlannedQtyHeader").css("display", "none");
                            $("#divTowerPlannedQtyData").css("display", "none");
                        }
                        if (data.TYPE == "OMS") {
                            document.getElementById("PONumber_Initiator").style.display = "block";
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
                //if (PC.isModelValid()) {

                PC.Approvals = [];
                $scope.sDataObject.RequestId = $scope.RequestId;
                $scope.sDataObject.UserName = $window.sessionStorage.getItem("UserName");
                $scope.sDataObject.CurrentUserId = $window.sessionStorage.getItem("DomainId");
                $scope.sDataObject.CurrentUserEmailId = $window.sessionStorage.getItem("Email");
                $scope.sDataObject.Status = MStatus;
                $scope.sDataObject.Approvals = $scope.AddApproval;
                $scope.sDataObject.MaterialDetails = $scope.MaterialList;
                $scope.sDataObject.lstApprovalHistory_PriceChange = $scope.PriceChangeHistory;
                api_service.UpdatePriceDetails($scope.sDataObject).success(function (res) {
                    if (res != null && res != undefined && res.IsSuccess == "success") {
                        toastr.success('Price Change request has been done successfully.', 'Price Change Request');
                        PC.redirectToInstance();
                    }
                    else {
                        toastr.warning(res.sMessage, "Price Change Request")
                    }
                });
                //}
                //else {
                //    toastr.warning(PC.validMessage, "Price Change Request")
                //}
            }

            PC.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            PC.UploadFilePopUp = function () {
                $("#FileUploadingModal").modal('show');
            }
            //Page Load Function
            if (typeof ($window.sessionStorage) !== "undefined" &&
                $scope.RequestId != null &&
                $scope.RequestId != undefined &&
                $scope.RequestId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    debugger;

                    //$window.location.href = "#/PriceChange/NeedAmendment/483";

                    PC.GetPriceDetails();
                }
                else {
                    console.log("Invalid User Id..!");
                }
            }
        }

    ]);
})();