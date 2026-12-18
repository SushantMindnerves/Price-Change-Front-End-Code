(function () {
    angular.module('app').controller('PriceChangeNeedAmendment', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'PriceChangeService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var PC = this;
            var ObjectArray = {};
            $scope.RequestId = $stateParams.portfolioId;;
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
            ObjectArray.PCDetailId = "";
            ObjectArray.PCMaterialID = "";
            //ObjectArray.VerticalID = "";

            $scope.sDataObject = ObjectArray;
            //Get Price Details
            PC.ShowMaterialDetails = function (MaterialId) {
                $("#divAddRequestFor").css("display", "block");
                //Material Details
                api_service.GetMaterialDetails_MatCodeWise(MaterialId).success(function (data) {
                    if (data != null && data != undefined) {
                        console.log("test11", data)
                        //RequestFor
                        $scope.PCMaterialID = data.MaterialId;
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
                        //$scope.sDataObject.TYPE = data.TYPE;

                        //$scope.sDataObject.ValidFromStart = data.ValidFromStart;
                        //$scope.sDataObject.ValidFromEnd = data.ValidFromEnd;
                        //$scope.sDataObject.ValidFromStart = new Date(data.ValidFromStart);
                        //$scope.sDataObject.ValidFromEnd = new Date(data.ValidFromStart);
                        ////$scope.sDataObject.ValidToEnd = data.ValidToEnd;

                        //$scope.sDataObject.ValidToStart = new Date(data.ValidToStart);
                        //$scope.sDataObject.ValidToEnd = new Date(data.ValidToEnd);

                        $scope.sDataObject.ValidFromStart = new Date(data.ValidFromStart); //data.ValidFromStart;
                        $scope.sDataObject.ValidFromEnd = new Date(data.ValidFromEnd); //data.ValidFromStart;
                        $scope.sDataObject.ValidToStart = new Date(data.ValidToStart); //data.ValidToStart;
                        $scope.sDataObject.ValidToEnd = new Date(data.ValidToEnd); //data.ValidToEnd;

                        $scope.sDataObject.ChangeInPrice = data.ChangeInPrice;

                        //Applicable dropdown 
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

                        //New
                        if ($scope.sDataObject.TYPE == "OMS") {
                            document.getElementById("PONumber_NeedAmendment").style.display = "block";
                            $scope.sDataObject.SelectedPOValues = data.SelectedPOValues;

                            //Material
                            var MaterialData = data.MaterialName;
                            var inputString_Mat = MaterialData;
                            var MaterialArray = inputString_Mat.split("(");

                            //PO
                            var POData = $scope.sDataObject.PurchaseOrg;
                            var inputString_PO = POData;
                            var POArray = inputString_PO.split(")");
                            var POArrayFinal = POArray[0].replace("(", "");

                            //Plant
                            var PlantData = $scope.sDataObject.PlantName;
                            var inputString_Plant = PlantData;
                            var PlantArray = inputString_Plant.split(")");
                            //var PlantArrayFinal = PlantArray[0].replace("(", "");

                            //Vendor
                            var VendortData = $scope.sDataObject.VendorName;
                            var inputString_Vendor = VendortData;
                            var VendorArray = inputString_Vendor.split(")");


                            //Bind PO
                            //setTimeout(function () {
                            api_service.GetPOList_MaterialWise(MaterialArray[0], POArrayFinal, PlantArray[0].replace("(", ""), VendorArray[0].replace("(", "")).success(function (res) {
                                PC.PoList = [];
                                document.getElementById("PONumber_NeedAmendment").style.display = "block";
                                PC.PoList = res;

                                //Unselect all
                                angular.forEach($scope.PC.PoList, function (item) {
                                    $scope.sDataObject.selectedPurchaseOrgs[item.POName] = false;
                                });
                                $scope.selectAll = false;
                                $scope.unselectAll = false;
                                //close

                            });
                            //}, 1000);
                        }
                        //Close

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
                        $scope.sDataObject.rbRequestFor = data.rbRequestFor;
                        $("#rb" + data.rbRequestFor + "").prop("checked", true);
                        $scope.sDataObject.VendorName = '(' + data.VendorCode + ') ' + data.VendorName;
                        $scope.sDataObject.PCDetailId = data.PCDetailId;

                        //CostBreakup
                        $scope.sDataObject.PCCostBreakupId = data.PCCostBreakupId;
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
                        PC.GetVertical(data.lstFileUploadDetails_PC[0].VerticalID);
                        PC.OnChangeVertical(data.lstFileUploadDetails_PC[0].VerticalID);
                        //$scope.sDataObject.VerifierID = data.lstFileUploadDetails_PC[0].VerifierID;
                        $scope.sDataObject.TYPE = data.TYPE;



                        console.log("ddddd", data.MaterialDetails)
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
                        if (data.lstFileUploadDetails_PC != null &&
                            data.lstFileUploadDetails_PC != undefined &&
                            data.lstFileUploadDetails_PC.length > 0) {
                            $scope.FileUploadDetails = data.lstFileUploadDetails_PC;
                        }

                        if (data.lstApprovalHistory_PriceChange != null &&
                            data.lstApprovalHistory_PriceChange != undefined &&
                            data.lstApprovalHistory_PriceChange.length > 0) {
                            $scope.PriceChangeHistory = data.lstApprovalHistory_PriceChange;
                        }
                        if (data.TYPE == "Tower") {
                            $scope.sDataObject.TYPE = "Tower";
                            $("#divTowerSOBHeader").css("display", "none");
                            $("#divTowerSOBData").css("display", "none");
                            $("#divTowerPlannedQtyHeader").css("display", "none");
                            $("#divTowerPlannedQtyData").css("display", "none");
                        }
                        if (data.TYPE == "OMS") {
                            $("#dividvertical").css("display", "none");
                        }

                    }
                    else {
                        toastr.warning('Material not exist against this request.', 'Price Change Services');
                    }
                });
            }
            PC.AddApproval = [];
            //Submit Price Change
            //Submit Price Change
            PC.AddMaterial = [];

            PC.SubmitNeedAmendmentPrice = function () {
                var TotalPrice = 0;
                if (PC.isModelValid()) {
                    PC.Approvals = [];


                    $scope.sDataObject.PCMaterialID = $scope.PCMaterialID;
                    $scope.sDataObject.RequestId = $scope.RequestId;
                    $scope.sDataObject.UserName = $window.sessionStorage.getItem("UserName");
                    $scope.sDataObject.CurrentUserId = $window.sessionStorage.getItem("DomainId");
                    $scope.sDataObject.CurrentUserEmailId = $window.sessionStorage.getItem("Email");


                    $scope.sDataObject.lstFileUploadDetails_PC = $scope.FileUploadDetails;

                    console.log("MaterialList", $scope.MaterialList)


                    $scope.sDataObject.PriceHistoryList = $scope.PriceHistorylst;
                    if ($scope.sDataObject.TYPE == "OMS") {
                        var Update_Sum = 0;
                        var All_Sum = 0;
                        var Update_Ids = [];
                        if (PC.AddMaterial.length > 0) {
                            for (var i = 0; PC.AddMaterial.length > i; i++) {
                                Update_Ids.push(PC.AddMaterial[i].MaterialId);
                                console.log("Update_Ids", Update_Ids);
                                Update_Sum += parseFloat(PC.AddMaterial[i].BPBuyerRecommended * PC.AddMaterial[i].PPQntyForFnYR);
                            }
                        }


                        for (var i = 0; $scope.MaterialList.length > i; i++) {
                            var _id = $scope.MaterialList[i].MaterialId;
                            console.log("_id", _id);
                            if (Update_Ids != null && Update_Ids.length > 0) {
                                if (!Update_Ids.includes(_id)) {

                                    console.log("$scope.MaterialList[i].BPBuyerRecommended:- ", $scope.MaterialList[i].BPBuyerRecommended);
                                    All_Sum += parseFloat($scope.MaterialList[i].BPBuyerRecommended * $scope.MaterialList[i].PPQntyForFnYR);
                                }

                            }
                            else {
                                All_Sum += parseFloat($scope.MaterialList[i].BPBuyerRecommended * $scope.MaterialList[i].PPQntyForFnYR);
                            }

                            TotalPrice = Update_Sum + All_Sum;
                        }

                        $scope.sDataObject.MaterialDetails = PC.AddMaterial;


                        var addApprObj_OMS = {};

                        api_service.GetApprovalList_OMSDept(TotalPrice).success(function (res) {
                            if (res != null && res.length > 0) {
                                for (var i = 0; i < res.length; i++) {
                                    addApprObj_OMS.PurchageOrg = "OMSApprove";
                                    addApprObj_OMS.ApproverDomainId = res[i].DomainId;
                                    addApprObj_OMS.ApproverName = res[i].ApproverName;
                                    addApprObj_OMS.ApproverEmail = res[i].Email;
                                    PC.AddApproval.push(addApprObj_OMS);
                                    addApprObj_OMS = {};
                                }
                                $scope.sDataObject.Approvals = PC.AddApproval;     //Add Approvers

                                api_service.NeedAmend_SubmitPriceDetails($scope.sDataObject).success(function (res) {
                                    if (res != null && res != undefined && res.IsSuccess == "success") {
                                        PC.redirectToInstance();
                                        toastr.success('Price Change request has been done successfully.', 'Price Change Request');
                                        PC.redirectToInstance();
                                    }
                                    else {

                                        toastr.warning(res.sMessage, "Price Change Request")
                                    }
                                });
                            }
                            else {
                                toastr.warning("Price Change Request not submitted ,try again")
                            }

                        });
                    }
                    else {
                        if (PC.AddMaterial.length > 0) {
                            $scope.sDataObject.MaterialDetails = PC.AddMaterial;
                        }
                        else {
                            //PC.savematerial();
                            //$scope.sDataObject.MaterialDetails = PC.AddMaterial;
                        }

                        PC.AddFinalVerifier($scope.sDataObject.VerticalID);  //Add Final Verifier
                        $scope.sDataObject.Approvals = $scope.AddApproval;   //Add Approver

                        api_service.NeedAmend_SubmitPriceDetails($scope.sDataObject).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                PC.redirectToInstance();
                                toastr.success('Price Change request has been done successfully.', 'Price Change Request');
                                PC.redirectToInstance();
                            }
                            else {

                                toastr.warning(res.sMessage, "Price Change Request")
                            }
                        });
                    }

                }
                else {
                    toastr.warning(PC.validMessage, "Price Change Request")
                }
            }

            PC.AddFinalVerifier = function (VerticalID) {
                var addApprObj = {};
                addApprObj.ApproverDomainId = $scope.sDataObject.VerifierID;
                addApprObj.ApproverName = $scope.sDataObject.FinalVerifierName;
                addApprObj.ApproverEmail = $scope.sDataObject.FinalVerifierEmail;
                // PC.AddApproval.push(addApprObj);
                $scope.AddApproval.push(addApprObj);
            }

            PC.redirectToInstance = function () {
                $state.go('Instance/index');
            }

            //File Upload
            PC.UploadFilePopUp = function () {
                $("#FileUploadingModal").modal('show');
            }
            $scope.fileList = [];
            $scope.curFile;
            $scope.ImageProperty = {
                file: ''
            }

            $scope.setFile = function (element) {
                $scope.fileList = [];
                // get the files
                var files = element.files;
                for (var i = 0; i < files.length; i++) {
                    $scope.ImageProperty.file = files[i];
                    $scope.fileList.push($scope.ImageProperty);
                    $scope.ImageProperty = {};
                    $scope.$apply();
                }
            }


            //Download File
            PC.DownloadFile = function (FileName) {
                FileName = FileName.replace("&", "REPLACEAND");
                api_service.DownloadAttachPriceChange(FileName);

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

            //Delete File Upload
            PC.RemoveFileUpload = function (sValue_File) {
                //Remove Folder
                api_service.RemoveSelectedFile(sValue_File.FileName).success(function (data) {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        toastr.warning('File Deleted Sucessfully.', 'Price Change Services');
                    }
                });
                //Remove Grid
                for (var i = $scope.FileUploadDetails.length - 1; i >= 0; i--) {
                    if ($scope.FileUploadDetails[i].FileName != undefined &&
                        $scope.FileUploadDetails[i].FileName == sValue_File.FileName) {
                        $scope.FileUploadDetails.splice(i, 1);
                    }
                }
            }

            PC.ResetFileUpload = function () {
                $scope.FileUploadDtl = [];
            }
            //Download File
            PC.Download_File = function (FileName) {
                api_service.DownloadAttach_AppExp(FileName);

            }
            //Close File Upload
            //Add & Show Material Details
            PC.UpdateMaterial = function () {
                if (PC.MaterialValid()) {
                    PC.isAddMaterialPresent = true;
                    if (PC.AddMaterial.length != 0) {
                        for (var i = 0; PC.AddMaterial.length > i; i++) {
                            if (PC.AddMaterial[i].MaterialCode == $scope.sDataObject.MaterialCode) {
                                PC.AddMaterial.splice(PC.AddMaterial.indexOf(PC.AddMaterial[i].MaterialCode), 1);
                            }
                        }
                    }

                    var addMaterialObj = {};

                    //LeftSide
                    addMaterialObj.MaterialId = $scope.PCMaterialID;
                    addMaterialObj.MaterialCode = $scope.sDataObject.MaterialCode;
                    addMaterialObj.MaterialName = $scope.sDataObject.MaterialName;
                    addMaterialObj.Description = $scope.sDataObject.Description;
                    addMaterialObj.UOM = $scope.sDataObject.UOM;
                    addMaterialObj.Currency = $scope.sDataObject.Currency;

                    addMaterialObj.BPCurrent = $scope.sDataObject.BPCurrent;
                    addMaterialObj.BPVendorRequested = $scope.sDataObject.BPVendorRequested;
                    addMaterialObj.BPBuyerRecommended = $scope.sDataObject.BPBuyerRecommended;

                    addMaterialObj.PQCurrent = $scope.sDataObject.PQCurrent;
                    addMaterialObj.PQVendorRequested = $scope.sDataObject.PQVendorRequested;
                    addMaterialObj.PQBuyerRecommended = $scope.sDataObject.PQBuyerRecommended;

                    addMaterialObj.PTCurrent = $scope.sDataObject.PTCurrent;
                    addMaterialObj.PTVendorRequested = $scope.sDataObject.PTVendorRequested;
                    addMaterialObj.PTBuyerRecommended = $scope.sDataObject.PTBuyerRecommended;

                    addMaterialObj.FTCurrent = $scope.sDataObject.FTCurrent;
                    addMaterialObj.FTVendorRequested = $scope.sDataObject.FTVendorRequested;
                    addMaterialObj.FTBuyerRecommended = $scope.sDataObject.FTBuyerRecommended;

                    addMaterialObj.ValidFromStart = $scope.sDataObject.ValidFromStart;
                    addMaterialObj.ValidFromEnd = $scope.sDataObject.ValidFromEnd;
                    addMaterialObj.ValidToStart = $scope.sDataObject.ValidToStart;
                    addMaterialObj.ValidToEnd = $scope.sDataObject.ValidToEnd;
                    addMaterialObj.ChangeInPrice = $scope.sDataObject.ChangeInPriceBuyerRecommended;

                    addMaterialObj.RBApplicable = $scope.sDataObject.RBApplicable;
                    addMaterialObj.ApplicableForOpenPODesc = $scope.sDataObject.ApplicableForOpenPODesc;

                    addMaterialObj.BudgetSOB = $scope.sDataObject.BudgetSOB;
                    addMaterialObj.PlannedSOB = $scope.sDataObject.PlannedSOB;
                    addMaterialObj.Model = $scope.sDataObject.Model;
                    addMaterialObj.QntyPerTurbine = $scope.sDataObject.QntyPerTurbine;
                    addMaterialObj.COGS = $scope.sDataObject.COGS;
                    addMaterialObj.COGSContribution = $scope.sDataObject.COGSContribution;


                    //RightSide
                    addMaterialObj.ReasonPriceChange = $scope.sDataObject.ReasonPriceChange;
                    addMaterialObj.LYPurchasseQnty = $scope.sDataObject.LYPurchasseQnty;
                    addMaterialObj.BPForMaterial = $scope.sDataObject.BPForMaterial;
                    addMaterialObj.PPQntyForFnYR = $scope.sDataObject.PPQntyForFnYR;
                    addMaterialObj.ExchangeRate = $scope.sDataObject.ExchangeRate;
                    addMaterialObj.AMDueToRecommendedPrice = $scope.sDataObject.AMDueToRecommendedPrice;

                    addMaterialObj.COMMODITY = $scope.sDataObject.COMMODITY;
                    addMaterialObj.Commodity_Currency = $scope.sDataObject.Commodity_Currency;
                    addMaterialObj.Commodity_UOM = $scope.sDataObject.Commodity_UOM;
                    addMaterialObj.CommodityOldPrice = $scope.sDataObject.CommodityOldPrice;
                    addMaterialObj.CommodityNewPrice = $scope.sDataObject.CommodityNewPrice;
                    addMaterialObj.PercentagePriceChange = $scope.sDataObject.PercentagePriceChange;

                    //new
                    addMaterialObj.SelectedPOValues = $scope.sDataObject.SelectedPOValues;

                    PC.AddMaterial.push(addMaterialObj);
                    PC.CalCulateTotalAnnualImpactPrice();
                    PC.ClearMaterial_MaterialWise();
                    $("#divAddRequestFor").css("display", "none");
                    toastr.success('Material Details Update successfully.', 'Price Change Request');
                }
                else {
                    toastr.warning(PC.validMsg_Material, "Price Change Request")
                }
            }
            //Calculate TotalAnnualImpactPrice
            PC.CalCulateTotalAnnualImpactPrice = function () {
                if ($scope.sDataObject.TotalAnnualImpactPrice == 0 || $scope.sDataObject.TotalAnnualImpactPrice == undefined) {
                    Total = 0;
                }
                else {
                    Total = $scope.sDataObject.TotalAnnualImpactPrice;
                }

                $scope.sDataObject.TotalAnnualImpactPrice = (Number(Total) + Number($scope.sDataObject.AMDueToRecommendedPrice)).toFixed(2);
            }

            // Clear All Material
            PC.ClearMaterial_MaterialWise = function () {
                //LeftSide
                $scope.sDataObject.MaterialCode = "";
                $scope.sDataObject.BPCurrent = "";
                $scope.sDataObject.BPVendorRequested = "";
                $scope.sDataObject.BPBuyerRecommended = "";
                $scope.sDataObject.QntyPerTurbine = "";
                $scope.sDataObject.Description = "";

                //$scope.sDataObject.UOM = "";
                //$scope.sDataObject.Currency = "";

                //    $scope.sDataObject.PQCurrent = "";
                //    $scope.sDataObject.PQVendorRequested = "";
                //    $scope.sDataObject.PQBuyerRecommended = "";

                //    $scope.sDataObject.PTCurrent = "";
                //    $scope.sDataObject.PTVendorRequested = "";
                //    $scope.sDataObject.PTBuyerRecommended = "";

                //    $scope.sDataObject.FTCurrent = "";
                //    $scope.sDataObject.FTVendorRequested = "";
                //    $scope.sDataObject.FTBuyerRecommended = "";

                //    $scope.sDataObject.ValidFromStart = "";
                //    $scope.sDataObject.ValidFromEnd = "";
                //    $scope.sDataObject.ValidToStart = new Date("9999-12-31");
                //    $scope.sDataObject.ValidToEnd = new Date("9999-12-31");
                //    $scope.sDataObject.ChangeInPriceVendorRequested = "";
                //    $scope.sDataObject.ChangeInPriceBuyerRecommended = "";

                //    $scope.sDataObject.RBApplicable = "";
                //    $scope.sDataObject.ApplicableForOpenPODesc = "";

                //    $scope.sDataObject.BudgetSOB = "";
                //    $scope.sDataObject.PlannedSOB = "";
                //    $scope.sDataObject.Model = "";

                //    $scope.sDataObject.COGS = "";
                //    $scope.sDataObject.COGSContribution = "";
                //    //RightSide
                //    $scope.sDataObject.ReasonPriceChange = "";
                //    $scope.sDataObject.LYPurchasseQnty = "";
                //    $scope.sDataObject.BPForMaterial = "";
                //    $scope.sDataObject.PPQntyForFnYR = "";
                //    $scope.sDataObject.ExchangeRate = "";
                //    $scope.sDataObject.AMDueToRecommendedPrice = "";

                //    $scope.sDataObject.COMMODITY = "";
                //    $scope.sDataObject.Commodity_Currency = "";
                //    $scope.sDataObject.Commodity_UOM = "";
                //    $scope.sDataObject.CommodityOldPrice = "";
                //    $scope.sDataObject.CommodityNewPrice = "";
                //    $scope.sDataObject.PercentagePriceChange = "";
            }
            PC.MaterialValid = function () {
                PC.validMsg_Material = '';
                var res = $scope.sDataObject;
                //if (res.MaterialCode == undefined || res.MaterialCode == null || res.MaterialCode == "") {
                //    PC.validMsg_Material = "Material is required";
                //    return false;
                //}
                if (res.ReasonPriceChange == undefined || res.ReasonPriceChange == null || res.ReasonPriceChange == "") {
                    PC.validMsg_Material = "Reason for price change is required";
                    return false;
                }
                if (res.BPVendorRequested == undefined || res.BPVendorRequested == null || res.BPVendorRequested == "") {
                    PC.validMsg_Material = "Basic price for Vendor Requested is required";
                    return false;
                }
                if (res.BPBuyerRecommended == undefined || res.BPBuyerRecommended == null || res.BPBuyerRecommended == "") {
                    PC.validMsg_Material = "Basic price for Buyer Recommended is required";
                    return false;
                }

                if (res.ValidFromStart == undefined || res.ValidFromStart == null || res.ValidFromStart == "" && res.ValidFromEnd == undefined || res.ValidFromEnd == null || res.ValidFromEnd == "") {
                    PC.validMsg_Material = "Valid From date is required";
                    return false;
                }
                if (res.ValidToStart == undefined || res.ValidToStart == null || res.ValidToStart == "" && res.ValidToEnd == undefined || res.ValidToEnd == null || res.ValidToEnd == "") {
                    PC.validMsg_Material = "Valid To date is required";
                    return false;
                }

                if ($scope.sDataObject.TYPE != "Tower") {
                    if (res.BudgetSOB == undefined || res.BudgetSOB == null || res.BudgetSOB == "") {
                        PC.validMsg_Material = "Budget SOB is required";
                        return false;
                    }
                    if (res.PlannedSOB == undefined || res.PlannedSOB == null || res.PlannedSOB == "") {
                        PC.validMsg_Material = "Planned SOB is required";
                        return false;
                    }
                    if (res.Model == undefined || res.Model == null || res.Model == "") {
                        PC.validMsg_Material = "Model is required";
                        return false;
                    }
                    if (res.TYPE != "OMS") {
                        if (res.COGS == undefined || res.COGS == null || res.COGS == "") {
                            PC.validMsg_Material = "COGS is required";
                            return false;
                        }

                        if (res.QntyPerTurbine == undefined || res.QntyPerTurbine == null || res.QntyPerTurbine == "") {
                            PC.validMsg_Material = "Quantity Per Turbine is required";
                            return false;
                        }
                        if (Number(res.QntyPerTurbine) < 1) {
                            PC.validMsg_Material = "Quantity Per Turbine should be greater than Zero (0)";
                            return false;
                        }
                    }
                    if (res.PPQntyForFnYR == undefined || res.PPQntyForFnYR == null || res.PPQntyForFnYR == "") {
                        PC.validMsg_Material = "Planned Purchase Quantity For The Financial Year is required";
                        return false;
                    }
                    if (Number(res.PPQntyForFnYR) < 1) {
                        PC.validMsg_Material = "Planned Purchase Quantity For The Financial Year should be greater than Zero (0)";
                        return false;
                    }
                }

                if ($scope.sDataObject.RBApplicable == "1") {
                    if (res.ApplicableForOpenPODesc == undefined || res.ApplicableForOpenPODesc == null || res.ApplicableForOpenPODesc == "") {
                        PC.validMsg_Material = "Remark for open PO is required";
                        return false;
                    }
                }

                //Price validation depend on Increase/Decrease Vendor Requested
                var demPrice = res.BPVendorRequested;
                var presPrice = res.BPCurrent;
                var demPerQuantity = res.PQVendorRequested;
                var presPerQuantity = res.PQCurrent;

                var demPriceCal = Number(demPrice) / Number(demPerQuantity);
                var presPriceCal = Number(presPrice) / Number(presPerQuantity);

                if (isNaN(demPrice)) {
                    PC.validMsg_Material = "Price should be numeric.";
                    return false;
                }
                if (isNaN(presPrice)) {
                    PC.validMsg_Material = "Price should be numeric.";
                    return false;
                }
                if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                    if (Number(demPriceCal) <= Number(presPriceCal)) {
                        PC.validMsg_Material = "Vendor Requested Price should be Greater than Current price.";
                        return false;
                    }
                }
                else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                    if (Number(demPriceCal) >= Number(presPriceCal)) {
                        PC.validMsg_Material = "Vendor Requested Price should be less than Current price.";
                        return false;
                    }
                }
                else {
                    if (Number(demPriceCal) != Number(presPriceCal)) {
                        PC.validMsg_Material = "Vendor Requested Price should be Greater than Current price.";
                        return false;
                    }
                }

                //Price validation depend on Increase/Decrease Buyer Recommended
                var demPrice = res.BPBuyerRecommended;
                var presPrice = res.BPCurrent;
                var demPerQuantity = res.PQBuyerRecommended;
                var presPerQuantity = res.PQCurrent;

                var demPriceCal = Number(demPrice) / Number(demPerQuantity);
                var presPriceCal = Number(presPrice) / Number(presPerQuantity);


                if (isNaN(demPrice)) {
                    PC.validMsg_Material = "Price should be numeric.";
                    return false;
                }
                if (isNaN(presPrice)) {
                    PC.validMsg_Material = "Price should be numeric.";
                    return false;
                }
                if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                    if (Number(demPriceCal) <= Number(presPriceCal)) {
                        PC.validMsg_Material = "Buyer Requested Price should be Greater than Current price.";
                        return false;
                    }
                }
                else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                    if (Number(demPriceCal) >= Number(presPriceCal)) {
                        PC.validMsg_Material = "Buyer Requested Price should be less than Current price.";
                        return false;
                    }
                }
                else {
                    if (Number(demPriceCal) != Number(presPriceCal)) {
                        PC.validMsg_Material = "Buyer Requested Price should be Greater than Current price.";
                        return false;
                    }
                }
                if (isNaN(res.BPForMaterial)) {
                    PC.validMsg_Material = "Budgeted Price should be numeric.')";
                    return false;
                }
                if (PC.validMsg_Material == '') {
                    return true;
                }
            }
            //Validate required field
            PC.isModelValid = function () {
                PC.validMessage = '';
                var res = $scope.sDataObject;
                // console.log($scope.sDataObject.TYPE)

                //if (res.PurchaseOrg == undefined || res.PurchaseOrg == null || res.PurchaseOrg == "") {
                //    PC.validMessage = "Purchse organisation is required";
                //    return false;
                //}
                //if (res.Plant == undefined || res.Plant == null || res.Plant == "") {
                //    PC.validMessage = "Plant is required";
                //    return false;
                //}
                //if (res.rbRequestFor == undefined || res.rbRequestFor == null || res.rbRequestFor == "") {
                //    PC.validMessage = "Request for is required";
                //    return false;
                //}
                //if (res.VendorCode == undefined || res.VendorCode == null || res.VendorCode == "") {
                //    PC.validMessage = "Vendor is required";
                //    return false;
                //}


                //if (PC.AddMaterial.length > 0) {

                //}
                //else {
                //    if (PC.MaterialValid()) {
                //    }
                //    else {
                //        toastr.warning(PC.validMsg_Material, "Price Change Request")
                //    }
                //}

                if (res.TYPE == "OMS") {

                }
                else {

                    if (res.TYPE != "Tower") {
                        if ($scope.AddApproval.length > 1) {

                        }
                        else {
                            //if ($scope.sDataObject.TYPE != "Generator") {
                            PC.validMessage = "Please add minimum 3 approval details";
                            return false;
                            //}
                        }

                        if (res.Remarks == undefined || res.Remarks == null || res.Remarks == "") {
                            PC.validMessage = "Remarks is required";
                            return false;
                        }
                    }
                    else {
                        if ($scope.AddApproval.length > 0) {

                        }
                        else {
                            PC.validMessage = "Please add minimum 2 approval details";
                            return false;
                        }
                    }

                    if (res.VerticalID == undefined || res.VerticalID == null || res.VerticalID == "") {
                        PC.validMessage = "Vertical is required";
                        return false;
                    }
                    if (res.VerifierID == undefined || res.VerifierID == null || res.VerifierID == "") {
                        PC.validMessage = "Final Verifier is required";
                        return false;
                    }
                }



                //if ($scope.sDataObject.TYPE != "Tower") {
                //    if (res.QntyPerTurbine == undefined || res.QntyPerTurbine == null || res.QntyPerTurbine == "") {
                //        PC.validMessage = "Quantity Per Turbine is required";
                //        return false;
                //    }

                //    if (Number(res.QntyPerTurbine) < 1) {
                //        PC.validMessage = "Quantity Per Turbine should be greater than Zero (0)";
                //        return false;
                //    }
                //    if (res.PPQntyForFnYR == undefined || res.PPQntyForFnYR == null || res.PPQntyForFnYR == "") {
                //        PC.validMessage = "Planned Purchase Quantity For The Financial Year is required";
                //        return false;
                //    }
                //    if (Number(res.PPQntyForFnYR) < 1) {
                //        PC.validMessage = "Planned Purchase Quantity For The Financial Year should be greater than Zero (0)";
                //        return false;
                //    }
                //}


                if (PC.validMessage == '') {
                    return true;
                }
            }
            //Open to Close Add Approval Popup
            PC.EmpData = [];
            PC.addApprovalOpenPopUp = function () {
                $scope.EmpSearch = {};
                $("#SearchEmployeeInformation").modal('show');
            }
            PC.searchEmployeeDetails = function () {
                api_service.getEmployeeDetails($scope.EmpSearch).success(function (res) {
                    PC.EmpData = res;
                });
            }
            PC.resetEmpModal = function () {
                $scope.EmpSearch = {};
            }
            PC.AddApproval = [];
            PC.GetSelectedEmployee = function (sValue) {
                PC.isAddApprPresent = true;
                var addApprObj = {};
                addApprObj.PurchageOrg = "AdditionalApproval";
                addApprObj.ApproverDomainId = sValue.DomainId;
                addApprObj.ApproverName = sValue.FirstName;
                addApprObj.ApproverEmail = sValue.Email;
                $scope.AddApproval.push(addApprObj);
                // PC.EmpData.push(addApprObj);
                $("#SearchEmployeeInformation").modal('hide');
            }
            PC.removeApproval = function ($index) {
                $scope.AddApproval.splice($index, 1);
            }

            //Get Vertical DDL List
            PC.GetVertical = function (SelectedVarticalID) {
                api_service.GetVertical().success(function (res) {
                    if (res.length > 0) {
                        PC.VerticalTypes = res;
                        $scope.sDataObject.VerticalID = parseInt(SelectedVarticalID);
                    }
                    else {
                        toastr.warning('Vertical list not found.', 'Price Change Services');
                    }
                });
            }

            //Get Final Verifier using Vertical
            PC.OnChangeVertical = function (VerticalID) {
                api_service.GetFinalVerifier(VerticalID).success(function (res) {
                    if (res.length > 0) {
                        PC.FinalVerifierTypes = res;
                        $scope.sDataObject.VerifierID = res[0].FinalVerifierID;
                        $scope.sDataObject.FinalVerifierName = res[0].FinalVerifierName;
                        $scope.sDataObject.FinalVerifierEmail = res[0].FinalVerifierEmail;
                    }
                    else {
                        //  toastr.warning('Plant details list not found.', 'Price Change Services');
                    }

                });
            }

            //Calculate Contribution to COGS
            PC.onChangeCOGS = function (BPCurrent, COGS, ExchangeRate, QntyPerTurbine, BPBuyerRecommended) {
                var BasicPriceVal = BPCurrent;
                var cogsVal = COGS;



                if (isNaN(ExchangeRate))  // Exchange Rate
                {
                    toastr.warning('Exchange Rate should be numeric.', 'Price Change Services');
                }
                if (isNaN(QntyPerTurbine)) //QuanityPerTurbine
                {
                    toastr.warning('QuanityPerTurbine should be numeric.', 'Price Change Services');
                }
                if (isNaN(BPBuyerRecommended)) {
                    toastr.warning('Buyer Recommended Price should be numeric.', 'Price Change Services');
                }

                //Annual Impact Rate
                if (BasicPriceVal == '' || QntyPerTurbine == '' || ExchangeRate == '' || BPBuyerRecommended == '') {
                    $scope.sDataObject.AMDueToRecommendedPrice = '';
                }
                else {
                    $scope.sDataObject.AMDueToRecommendedPrice = (Number((BPBuyerRecommended) - Number(BasicPriceVal)) * Number(QntyPerTurbine) * Number(ExchangeRate)).toFixed(2);
                }

                if (cogsVal == '' || cogsVal == undefined) {
                    cogsVal = 0;
                }
                if (isNaN(cogsVal)) {
                    toastr.warning('COGS should be numeric.', 'Price Change Services');
                }

                // exchange rate input box
                var percentCogs = Number(BasicPriceVal) * Number(QntyPerTurbine) * Number(ExchangeRate) / Number(cogsVal);

                //alert(percentCogs+"percentCogs");
                percentCogs = percentCogs * 100;
                //alert("before toFixed"+percentCogs);
                percentCogs = Number(percentCogs).toFixed(4);
                if (BasicPriceVal == '' || QntyPerTurbine == '' || cogsVal == '') {
                    $scope.sDataObject.COGSContribution = '';
                }
                else {
                    $scope.sDataObject.COGSContribution = percentCogs;
                }



            }

            //Calculate % change in price Vendor Requested
            PC.onChangePQVendorRequested = function (BPVendorRequested, BPCurrent, PQVendorRequested, PQCurrent) {

                var arr = String(BPCurrent).split(".");

                //var demPrice= VENDOR REQUESTED  Basic price 
                //var presPrice=Current Price
                //var demPerQuantity=     VENDOR REQUESTED Per quantity
                //var presPerQuantity= Current Quantity

                var demPrice = BPVendorRequested;
                var presPrice = BPCurrent;
                var demPerQuantity = PQVendorRequested;
                var presPerQuantity = PQCurrent;

                var demPriceCal = Number(demPrice) / Number(demPerQuantity);
                var presPriceCal = Number(presPrice) / Number(presPerQuantity);


                if (demPrice != "" && presPrice != "") {
                    if (isNaN(demPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }
                    if (isNaN(presPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }
                    if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                        if (Number(demPriceCal) <= Number(presPriceCal)) {
                            //toastr.warning('As this is Price Increase request.\n Vendor Requested Price should be Greater than Current price.', 'Price Change Services');
                            toastr.warning('Vendor Requested Price should be Greater than Current price.', 'Price Change Services');
                        }
                    }
                    else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                        if (Number(demPriceCal) >= Number(presPriceCal)) {
                            toastr.warning('Vendor Requested Price should be less than Current price.', 'Price Change Services');
                        }

                    }
                    else {
                        if (Number(demPriceCal) != Number(presPriceCal)) {
                            toastr.warning('Vendor Requested Price should be Greater than Current price.', 'Price Change Services');
                        }

                    }
                    var per = ((Number(demPriceCal) - Number(presPriceCal)) / Number(presPriceCal)) * 100;
                    per = per.toFixed(2);

                    $scope.sDataObject.ChangeInPriceVendorRequested = per;
                }

                if ($scope.sDataObject.TYPE == "Tower") {
                    $scope.sDataObject.AMDueToRecommendedPrice = 0;
                }
            }

            //Calculate % change in price Buyer Recommended
            PC.onChangePQBuyerRecommended = function (BPBuyerRecommended, BPCurrent, PQBuyerRecommended, PQCurrent, ExchangeRate, QntyPerTurbine) {

                var demPrice = BPBuyerRecommended;
                var presPrice = BPCurrent;
                var demPerQuantity = PQBuyerRecommended;
                var presPerQuantity = PQCurrent;

                var demPriceCal = Number(demPrice) / Number(demPerQuantity);
                var presPriceCal = Number(presPrice) / Number(presPerQuantity);

                //Annual Impact Rate
                if (BPCurrent == '' || QntyPerTurbine == '' || ExchangeRate == '' || BPBuyerRecommended == '') {
                    $scope.sDataObject.AMDueToRecommendedPrice = '';
                }
                else {
                    $scope.sDataObject.AMDueToRecommendedPrice = (Number((BPBuyerRecommended) - Number(BPCurrent)) * Number(QntyPerTurbine) * Number(ExchangeRate)).toFixed(2);
                }


                if (demPrice != "" && presPrice != "") {
                    if (isNaN(demPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }
                    if (isNaN(presPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }
                    if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                        if (Number(demPriceCal) <= Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be Greater than Current price.', 'Price Change Services');
                        }
                    }

                    else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                        if (Number(demPriceCal) >= Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be less than Current price.', 'Price Change Services');
                        }
                    }
                    else {
                        if (Number(demPriceCal) != Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be Greater than Current price.', 'Price Change Services');
                        }
                    }
                    var per = ((Number(demPriceCal) - Number(presPriceCal)) / Number(presPriceCal)) * 100;
                    per = per.toFixed(2);

                    $scope.sDataObject.ChangeInPriceBuyerRecommended = per;
                }

                if ($scope.sDataObject.TYPE == "Tower") {
                    $scope.sDataObject.AMDueToRecommendedPrice = 0;
                }
            }

            //Calculate % Price Change
            PC.onChangeCommodityNewPrice = function (CommodityOldPrice, CommodityNewPrice) {
                var demPrice = CommodityOldPrice; //Commodity Price base for Old price reference 
                var presPrice = CommodityNewPrice; //Commodity Price base for new price reference 

                if (demPrice != "" && presPrice != "") {
                    if (isNaN(demPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }
                    if (isNaN(presPrice)) {
                        toastr.warning('Price should be numeric.', 'Price Change Services');
                    }

                    if (presPrice != 0 && demPrice != 0) {
                        var per = ((Number(presPrice) - Number(demPrice)) / Number(presPrice)) * 100;
                        per = per.toFixed(2);
                        $scope.sDataObject.PercentagePriceChange = per;
                    }
                    else {
                        $scope.sDataObject.PercentagePriceChange = 0;
                    }
                }
            }
            //New PO
            $scope.sDataObject = {
                selectedPurchaseOrgs: {}
            };
            PC.OnChangePurchseOrg1 = function (selectedItem) {
                var SelectedPO = getSelectedValues();
                $scope.sDataObject.SelectedPOValues = SelectedPO;
            };

            function getSelectedValues() {
                var selectedValues = [];
                for (var POName in $scope.sDataObject.selectedPurchaseOrgs) {
                    if ($scope.sDataObject.selectedPurchaseOrgs[POName]) {
                        var selectedItem = $scope.PC.PoList.find(function (item) {
                            return item.POName === POName;
                        });
                        if (selectedItem) {
                            selectedValues.push(selectedItem.POName);
                        }
                    }
                }
                return selectedValues.join(', ');
            }
            $scope.selectAll = false;
            $scope.unselectAll = false;

            $scope.toggleSelectAll = function () {
                if ($scope.selectAll) {
                    angular.forEach($scope.PC.PoList, function (item) {
                        $scope.sDataObject.selectedPurchaseOrgs[item.POName] = true;
                    });
                    $scope.unselectAll = false;
                } else {
                    angular.forEach($scope.PC.PoList, function (item) {
                        $scope.sDataObject.selectedPurchaseOrgs[item.POName] = false;
                    });
                }
                var SelectedPO = getSelectedValues();
                $scope.sDataObject.SelectedPOValues = SelectedPO;
            };

            $scope.toggleUnselectAll = function () {
                if ($scope.unselectAll) {
                    angular.forEach($scope.PC.PoList, function (item) {
                        $scope.sDataObject.selectedPurchaseOrgs[item.POName] = false;
                    });
                    $scope.selectAll = false;
                } else {
                    angular.forEach($scope.PC.PoList, function (item) {
                        $scope.sDataObject.selectedPurchaseOrgs[item.POName] = true;
                    });
                }
                var SelectedPO = getSelectedValues();
                $scope.sDataObject.SelectedPOValues = SelectedPO;
            };
            //End

            //Page Load Function
            if (typeof (Storage) !== "undefined" &&
                $scope.RequestId != null &&
                $scope.RequestId != undefined &&
                $scope.RequestId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    PC.GetPriceDetails();

                }
                else {
                    console.log("Invalid User Id..!");
                }
            }
        }

    ]);
})();