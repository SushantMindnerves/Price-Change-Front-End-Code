(function () {
    angular.module('app').controller('PriceChangeController', [
        '$scope', '$uibModal', '$filter', '$state', 'PriceChangeService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var PC = this;
            var ObjectArray = {};
            ObjectArray.TYPE = "";
            ObjectArray.CurrentUserId = "";
            ObjectArray.CurrentUserEmailId = "";
            ObjectArray.CompanyCode = "";
            ObjectArray.ChangeInPriceVendorRequested = "";
            ObjectArray.ChangeInPriceBuyerRecommended = "";
            ObjectArray.MaterialName = "";
            ObjectArray.UserName = "";
            ObjectArray.PurchaseName = "";
            ObjectArray.Plant = "";
            ObjectArray.PlantName = "";
            ObjectArray.VendorName = "";
            ObjectArray.FinalVerifierDomainId = "";
            ObjectArray.FinalVerifierName = "";
            ObjectArray.FinalVerifierEmail = "";
            ObjectArray.IsPCFOPSelected = false;
            $scope.sDataObject = ObjectArray;

            $scope.PriceHistorylst = [];
            $scope.PriceChangeLst = [];

            var objGrpSearchArray = {};
            objGrpSearchArray.VendorCode = "";
            objGrpSearchArray.VendorName = "";
            $scope.grpSearch = objGrpSearchArray;

            var objEmpSearchArray = {};
            objEmpSearchArray.DomainId = "";
            objEmpSearchArray.FirstName = "";
            objEmpSearchArray.LastName = "";
            objEmpSearchArray.Email = "";
            $scope.EmpSearch = objEmpSearchArray;

            $scope.OMSPlantList = [];

            $scope.FileUploadDetails = [];
            var objFileUpload = {};
            objFileUpload.desc = "";
            objFileUpload.keyword = "";
            $scope.FileUploadDtl = objFileUpload;

            $scope.sDataObject.UserName = $window.sessionStorage.getItem("UserName");
            $scope.sDataObject.CurrentUserId = $window.sessionStorage.getItem("DomainId");
            $scope.sDataObject.CurrentUserEmailId = $window.sessionStorage.getItem("Email");

            $("#divNecelle").css("display", "none");
            $("#divPanel").css("display", "none");
            $("#divAddRequestFor").css("display", "none");
            $("#divCostBreakUp").css("display", "none");

            var Total = 0;
            var TotalTemp = 0;

            //Select Price Chage Type Event
            PC.HideShowPriceChangeType = function (SelectType) {
                //Check User Authentication based on selected Type
                api_service.CheckUserAuthentication($window.sessionStorage.getItem("DomainId"), SelectType).success(function (res) {
                    if (res == 1) {
                        $("#divNecelle").css("display", "block");
                        $("#divPanel").css("display", "none");
                        $("#divPriceChangeType").css("display", "none");
                        $("#divLineAddApproval").css("display", "block");
                        $("#divAddApproval").css("display", "block");
                        $("#divLineVertical").css("display", "none");
                        $("#divSelectedVertical").css("display", "none");
                        if (SelectType == "Nacelle") {
                            $scope.sDataObject.TYPE = "Nacelle";

                        }
                        else if (SelectType == "Panel") {
                            $scope.sDataObject.TYPE = "Panel";
                        }
                        else if (SelectType == "OMS") {
                            $scope.sDataObject.TYPE = "OMS";

                            $("#dividvertical").css("display", "none");
                            $("#divAddApproval").css("display", "none");
                        }
                        else if (SelectType == "Transformer") {
                            $scope.sDataObject.TYPE = "Transformer";
                        }
                        else if (SelectType == "Tower") {
                            $scope.sDataObject.TYPE = "Tower";
                            $("#divTowerSOBHeader").css("display", "none");
                            $("#divTowerSOBData").css("display", "none");
                            $("#divTowerPlannedQtyHeader").css("display", "none");
                            $("#divTowerPlannedQtyData").css("display", "none");
                        }
                        else if (SelectType == "Blade") {
                            $scope.sDataObject.TYPE = "Blade";
                        }
                        else if (SelectType == "Generator") {
                            $scope.sDataObject.TYPE = "Generator";
                        }
                        else if (SelectType == "WRD") {
                            $scope.sDataObject.TYPE = "WRD";
                            $("#divTowerSOBHeader").css("display", "none");
                            $("#divTowerSOBData").css("display", "none");
                            $("#divTowerPlannedQtyHeader").css("display", "none");
                            $("#divTowerPlannedQtyData").css("display", "none");
                        }
                    }
                    else {
                        toastr.warning('You are not authosrised for ' + SelectType, 'Price Change Services');
                    }
                });
            }


            function parseLocalDate(input) {
                if (!input) return null;
                // input is either a string "YYYY-MM-DD" or a Date (depending on browser)
                if (input instanceof Date) return new Date(input.getFullYear(), input.getMonth(), input.getDate());

                // expected string format from type="date": YYYY-MM-DD
                const parts = String(input).split('-');
                if (parts.length !== 3) return null;
                const y = parseInt(parts[0], 10);
                const m = parseInt(parts[1], 10) - 1; // month is 0-based
                const d = parseInt(parts[2], 10);
                return new Date(y, m, d); // local date (00:00 local time)
            }

            /** Add N days to a Date, returns a new Date */
            function addDays(date, days) {
                if (!date) return null;
                const out = new Date(date.getTime());
                out.setDate(out.getDate() + days);
                return out;
            }

            PC.onValidFromChange = function (which) {
                if (which === 'start') {
                    const from = parseLocalDate($scope.sDataObject.ValidFromStart);
                    $scope.sDataObject.ValidToStart = from ? addDays(from, 365) : null;
                } else if (which === 'end') {
                    const from = parseLocalDate($scope.sDataObject.ValidFromEnd);
                    $scope.sDataObject.ValidToEnd = from ? addDays(from, 365) : null;
                }
            };

            //Get Purchase Organisation DDL List
            PC.GetPurchaseOrganisation = function () {
                api_service.GetPurchaseOrganisation().success(function (res) {
                    if (res.length > 0) {
                        PC.PurchaseOrgTypes = res;
                    }
                    else {
                        toastr.warning('Purchase organisation list not found.', 'Price Change Services');
                    }
                });

            }

            //Get Company Name & Plant Details depend on PurchaseOrganisation
            PC.OnChangePurchseOrg = function (PurchaseOrg) {
                api_service.GetCompanyName(PurchaseOrg).success(function (res) {

                    //console.log(res);
                    PC.lblCompany = res[0].CompName + "(" + res[0].CompanyCode + ")";
                    $scope.sDataObject.CompanyCode = res[0].CompanyCode;
                    api_service.GetPlantDetails(res[0].CompanyCode, $scope.sDataObject.TYPE).success(function (res) {
                        if (res.length > 0) {
                            PC.PlantTypes = res;

                        }
                        else {
                            toastr.warning('Plant details list not found.', 'Price Change Services');
                        }
                    });
                });
            }

            //SHow Hide Search Vendor 
            PC.SearchVendor = function () {
                PC.VenDetailsGroups = [];
                $scope.grpSearch.VendorCode = "";
                $scope.grpSearch.VendorName = "";
                $("#SearchVendorModal").modal('show');
            }

            PC.resetVendorModal = function () {
                PC.VenDetailsGroups = [];
                $scope.grpSearch = {};

            }

            //Select Request For Event
            PC.RequestForClick = function (SelectType) {
                $("#divAddRequestFor").css("display", "block");
                $("#divCostBreakUp").css("display", "block");
                if (SelectType == "PriceIncrease") {
                    $scope.sDataObject.rbRequestFor = "PriceIncrease";

                }
                else if (SelectType == "PriceDecrease") {
                    $scope.sDataObject.rbRequestFor = "PriceDecrease";
                }
                else if (SelectType == "PriceExtensions") {
                    $scope.sDataObject.rbRequestFor = "PriceExtensions";
                }
            }

            //Get Vendor Details
            PC.searchVendorModal = function () {
                api_service.getVendorDetails($scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.grpSearch.VendorCode, $scope.grpSearch.VendorName).success(function (res) {
                    PC.VenDetailsGroups = res;

                });
            }

            //Get Material Details from Vendor Code
            PC.GetSelectedVendor = function (sValue) {
                $scope.sDataObject.VendorCode = sValue.VendorCode;
                PC.Vendor = sValue.VendorName;
                $scope.sDataObject.VendorName = sValue.VendorName;

                api_service.getMaterialDetails($scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.sDataObject.VendorCode).success(function (res) {
                    if (res.length > 0) {
                        PC.MaterialCodeTypes = res;
                        $scope.sDataObject.MaterialName = res[0].MaterialName;
                    }
                    else {
                        toastr.warning('Material details list not found.', 'Price Change Services');
                    }
                });
                $("#SearchVendorModal").modal('hide');
            }


            //Get all price details depend on Material Code and other
            PC.OnChangeMaterialCode = function (MaterialCode) {

                $scope.sDataObject.MaterialCode = MaterialCode;
                api_service.GetAllPriceInfo(MaterialCode, $scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.sDataObject.VendorCode, $scope.sDataObject.CompanyCode).success(function (res) {

                    console.log("1stResult", res, $scope.sDataObject.TYPE)
                    PC.isPriceHistoryPresent = true;
                    $scope.sDataObject.MaterialName = $("#ddlMaterial option:selected").html();
                    $scope.sDataObject.Description = res.Description;
                    $scope.sDataObject.UOM = res.UOM;
                    $scope.sDataObject.Currency = res.Currency;
                    $scope.sDataObject.BPCurrent = Number(res.CurBasicPrice).toFixed(2);
                    $scope.sDataObject.PQCurrent = res.CurQTY;
                    $scope.sDataObject.PTCurrent = res.CurPaymentTerm;
                    $scope.sDataObject.FTCurrent = res.CurFreightTerm;
                    $scope.sDataObject.ExchangeRate = res.ExchangeRate;
                    $scope.sDataObject.LYPurchasseQnty = res.LYPurchasseQnty;
                    $scope.sDataObject.BPForMaterial = Number(res.CurBasicPrice).toFixed(2);
                    if (res.PriceHistoryList != null &&
                        res.PriceHistoryList != undefined &&
                        res.PriceHistoryList.length > 0) {
                        $scope.PriceHistorylst = res.PriceHistoryList;
                    }


                    if (res.PriceChangeList != null && res.PriceChangeList != undefined && res.PriceChangeList.length > 0) {

                        if ($scope.sDataObject.TYPE == "OMS") {
                            $scope.OMSPlantList = [];
                            for (var i = 0; res.PriceChangeList.length > i; i++) {
                                /*                              if (res.PriceChangeList[i].PlantOtherPlant.includes("44") || res.PriceChangeList[i].PlantOtherPlant.includes("24")) {*/
                                var sData = res.PriceChangeList[i];
                                sData.IsPCFOPSelected = true;
                                $scope.OMSPlantList.push(sData);
                                // }
                            }
                            $scope.PriceChangeLst = $scope.OMSPlantList;
                        }
                        else {
                             $scope.PriceChangeLst = res.PriceChangeList;
                        }
                    }

                    console.log('PriceChangeLst', $scope.PriceChangeLst)

                    $scope.sDataObject.PQVendorRequested = 1;
                    $scope.sDataObject.PQBuyerRecommended = 1;

                    //$scope.sDataObject.ValidToStart = new Date("2025-12-31");
                    //$scope.sDataObject.ValidToEnd = new Date("2025-12-31");
                    $scope.sDataObject.ValidToStart = new Date();
                    $scope.sDataObject.ValidToEnd = new Date();
                    $scope.sDataObject.ValidToStart.setDate($scope.sDataObject.ValidToEnd.getDate() + 365);
                    $scope.sDataObject.ValidToEnd.setDate($scope.sDataObject.ValidToEnd.getDate() + 365);
                });

                //New
                if ($scope.sDataObject.TYPE == "OMS") {
                    setTimeout(function () {
                        api_service.GetPOList_MaterialWise(MaterialCode, $scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.sDataObject.VendorCode).success(function (res) {
                            PC.PoList = [];
                            document.getElementById("PONumber_New").style.display = "block";
                            $scope.sDataObject.SelectedPOValues = "";
                            PC.PoList = res;

                            //Unselect all
                            angular.forEach($scope.PC.PoList, function (item) {
                                $scope.sDataObject.selectedPurchaseOrgs[item.POName] = false;
                            });
                            $scope.selectAll = false;
                            $scope.unselectAll = false;
                            //close

                        });
                    }, 1000);
                }

                //End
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

            //Calculate Cost Breakup
            //Current Price Total
            PC.CalculateTotalCurrentPrice = function (sValue) {
                var a = 0;
                var b = 0;
                var c = 0;
                var d = 0;
                var e = 0;

                if (sValue.CPRawMaterialCost == undefined) {
                    a = 0;
                }
                else {
                    a = sValue.CPRawMaterialCost;
                }

                if (sValue.CPManufacturingCost == undefined) {
                    b = 0;
                }
                else {
                    b = sValue.CPManufacturingCost;
                }

                if (sValue.CPLogisticsCost == undefined) {
                    c = 0;
                }
                else {
                    c = sValue.CPLogisticsCost;
                }

                if (sValue.CPPackagingCost == undefined) {
                    d = 0;
                }
                else {
                    d = sValue.CPPackagingCost;
                }

                if (sValue.CPOverhead == undefined) {
                    e = 0;
                }
                else {
                    e = sValue.CPOverhead;
                }

                $scope.sDataObject.CPTotal = (Number(a) + Number(b) + Number(c) + Number(d) + Number(e))
            }

            //New Price
            PC.CalculateTotalNewPrice = function (sValue) {
                var a1 = 0;
                var b1 = 0;
                var c1 = 0;
                var d2 = 0;
                var e1 = 0;

                if (sValue.NRPRawMaterialCost == undefined) {
                    a1 = 0;
                }
                else {
                    a1 = sValue.NRPRawMaterialCost;
                }

                if (sValue.NRPManufacturingCost == undefined) {
                    b1 = 0;
                }
                else {
                    b1 = sValue.NRPManufacturingCost;
                }

                if (sValue.NRPLogisticsCost == undefined) {
                    c1 = 0;
                }
                else {
                    c1 = sValue.NRPLogisticsCost;
                }

                if (sValue.NRPPackagingCost == undefined) {
                    d1 = 0;
                }
                else {
                    d1 = sValue.NRPPackagingCost;
                }

                if (sValue.NRPOverhead == undefined) {
                    e1 = 0;
                }
                else {
                    e1 = sValue.NRPOverhead;
                }

                $scope.sDataObject.NRPTotal = (Number(a1) + Number(b1) + Number(c1) + Number(d1) + Number(e1))
            }

            PC.AddMaterial = [];
            //Add & Show Material Details
            PC.SaveMaterial = function () {
                if (PC.MaterialValid()) {
                    PC.isAddMaterialPresent = true;
                    if (PC.AddMaterial.length < 30) {
                        if (PC.AddMaterial.length != 0) {
                            for (var i = 0; PC.AddMaterial.length > i; i++) {
                                // for (var i = PC.AddMaterial.length - 1; i >= 0; i++) {
                                if (PC.AddMaterial[i].MaterialCode == $scope.sDataObject.MaterialCode) {
                                    //Remove TotalAnnualImpactPrice
                                    PC.DeleteTotalAnnualImpactPrice(PC.AddMaterial[i]);
                                    PC.AddMaterial.splice(i, 1);
                                }
                            }
                        }
                        var addMaterialObj = {};
                        api_service.getMaterialDetails($scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.sDataObject.VendorCode).success(function (res) {
                            if (res.length > 0) {
                                PC.MaterialCodeTypes = res;
                                $scope.sDataObject.MaterialName = res[0].MaterialName;
                            }
                            else {
                                toastr.warning('Material details list not found.', 'Price Change Services');
                            }
                        });

                        addMaterialObj.PurchageOrgName = $("#ddlPurchaseOrgType option:selected").html();
                        addMaterialObj.PlantName = $("#ddlPlant option:selected").html();
                        addMaterialObj.VendorName = $scope.sDataObject.VendorCode + '(' + $scope.sDataObject.VendorName + ')';
                        addMaterialObj.MaterialName = $("#ddlMaterial option:selected").html();

                        //LeftSide
                        addMaterialObj.MaterialCode = $scope.sDataObject.MaterialCode;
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
                        addMaterialObj.SelectedPOValues = $scope.sDataObject.SelectedPOValues; //New Po Add

                        PC.AddMaterial.push(addMaterialObj);
                        PC.CalCulateTotalAnnualImpactPrice();
                        PC.AddPCFOPlant();// Add Price Change For Other Plant

                        PC.ClearMaterial_MaterialWise();
                    }
                    else {
                        toastr.warning("You can not add more than 30 material at a time", "Price Change Request")
                    }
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
                $scope.sDataObject.PPQntyForFnYR = "";
                $scope.sDataObject.BPForMaterial = "";

                //NEw
                $scope.sDataObject.SelectedPOValues = "";
                PC.PoList = [];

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

                //    $scope.sDataObject.ExchangeRate = "";
                //    $scope.sDataObject.AMDueToRecommendedPrice = "";

                //    $scope.sDataObject.COMMODITY = "";
                //    $scope.sDataObject.Commodity_Currency = "";
                //    $scope.sDataObject.Commodity_UOM = "";
                //    $scope.sDataObject.CommodityOldPrice = "";
                //    $scope.sDataObject.CommodityNewPrice = "";
                //    $scope.sDataObject.PercentagePriceChange = "";
            }


            //Open to Close Add Approval Popup
            PC.addApproval = function () {
                $scope.EmpSearch = {};
                PC.EmpData = [];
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
                if(PC.AddApproval.some(item => item.ApproverDomainId === sValue.DomainId)){
                    toastr.warning("Approval is already Present")
                } else {
                    addApprObj.PurchageOrg = "AdditionalApproval";
                    addApprObj.ApproverDomainId = sValue.DomainId;
                    addApprObj.ApproverName = sValue.FirstName;
                    addApprObj.ApproverEmail = sValue.Email;
                    PC.AddApproval.push(addApprObj);
                    $("#SearchEmployeeInformation").modal('hide');
                }
            }

            
            PC.removeApproval = function ($index) {
                PC.AddApproval.splice($index, 1);
            }

            PC.AddFinalVerifier = function (VerticalID) {
                var addApprObj = {};
                addApprObj.ApproverDomainId = $scope.sDataObject.FinalVerifierDomainId;
                addApprObj.ApproverName = $scope.sDataObject.FinalVerifierName;
                addApprObj.ApproverEmail = $scope.sDataObject.FinalVerifierEmail;
                PC.AddApproval.push(addApprObj);
            }

            //Get Vertical DDL List
            PC.GetVertical = function () {
                api_service.GetVertical().success(function (res) {
                    if (res.length > 0) {
                        PC.VerticalTypes = res;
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
                        $scope.sDataObject.FinalVerifierDomainId = res[0].FinalVerifierID;
                        $scope.sDataObject.FinalVerifierName = res[0].FinalVerifierName;
                        $scope.sDataObject.FinalVerifierEmail = res[0].FinalVerifierEmail;

                        PC.FinalVerifierTypes = res;
                    }
                    else {
                        toastr.warning('Plant details list not found.', 'Price Change Services');
                    }

                });
            }

            //Validate required field
            PC.isModelValid = function () {
                PC.validMessage = '';
                var res = $scope.sDataObject;

                if (res.PurchaseOrg == undefined || res.PurchaseOrg == null || res.PurchaseOrg == "") {
                    PC.validMessage = "Purchse organisation is required";
                    return false;
                }
                if (res.Plant == undefined || res.Plant == null || res.Plant == "") {
                    PC.validMessage = "Plant is required";
                    return false;
                }
                if (res.rbRequestFor == undefined || res.rbRequestFor == null || res.rbRequestFor == "") {
                    PC.validMessage = "Request for is required";
                    return false;
                }
                if (res.VendorCode == undefined || res.VendorCode == null || res.VendorCode == "") {
                    PC.validMessage = "Vendor is required";
                    return false;
                }

                if (PC.AddMaterial.length > 0) {

                }
                else {
                    if (PC.MaterialValid()) {
                    }
                    else {
                        toastr.warning(PC.validMsg_Material, "Price Change Request")
                    }
                }

                if (res.TYPE == "OMS") {

                }
                else {
                    if (res.TYPE != "Tower") {
                        if (PC.AddApproval.length > 1) {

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
                        if (PC.AddApproval.length > 0) {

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
                    if (res.FinalVerifierID == undefined || res.FinalVerifierID == null || res.FinalVerifierID == "") {
                        PC.validMessage = "Final Verifier is required";
                        return false;
                    }
                }



                if ($scope.FileUploadDetails.length > 0) {
                }
                else {
                    PC.validMessage = "Attachment is required";
                    return false;
                }



                //Price validation depend on Increase/Decrease Vendor Requested
                var demPrice = res.BPVendorRequested;
                var presPrice = res.BPCurrent;
                var demPerQuantity = res.PQVendorRequested;
                var presPerQuantity = res.PQCurrent;

                var demPriceCal = Number(demPrice) / Number(demPerQuantity);
                var presPriceCal = Number(presPrice) / Number(presPerQuantity);

                if (isNaN(demPrice)) {
                    toastr.warning('Price should be numeric.', 'Price Change Services');
                    return false;
                }
                if (isNaN(presPrice)) {
                    toastr.warning('Price should be numeric.', 'Price Change Services');
                    return false;
                }
                if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) <= Number(presPriceCal)) {
                            toastr.warning('Vendor Requested Price should be Greater than Current price.', 'Price Change Services');
                            return false;
                        }
                    }
                }
                else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) >= Number(presPriceCal)) {
                            toastr.warning('Vendor Requested Price should be less than Current price.', 'Price Change Services');
                            return false;
                        }
                    }
                }
                else {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) != Number(presPriceCal)) {
                            toastr.warning('Vendor Requested Price should be Greater than Current price.', 'Price Change Services');
                            return false;
                        }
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
                    toastr.warning('Price should be numeric.', 'Price Change Services');
                    return false;
                }
                if (isNaN(presPrice)) {
                    toastr.warning('Price should be numeric.', 'Price Change Services');
                    return false;
                }
                if ($scope.sDataObject.rbRequestFor == "PriceIncrease") {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) <= Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be Greater than Current price.', 'Price Change Services');
                            return false;
                        }
                    }
                }
                else if ($scope.sDataObject.rbRequestFor == "PriceDecrease") {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) >= Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be less than Current price.', 'Price Change Services');
                            return false;
                        }
                    }
                }
                else {
                    if (PC.AddMaterial.length < 0) {
                        if (Number(demPriceCal) != Number(presPriceCal)) {
                            toastr.warning('Buyer Requested Price should be Greater than Current price.', 'Price Change Services');
                            return false;
                        }
                    }
                }



                //var demPrice = res.BPForMaterial;

                //if (demPrice != "") {
                if (isNaN(res.BPForMaterial)) {
                    PC.validMessage = "Budgeted Price should be numeric.')";
                    return false;
                }


                if (PC.AddMaterial.length > 0) {

                }
                else {
                    if (res.TYPE != "Tower") {
                        if (res.TYPE != "OMS") {
                            if (res.QntyPerTurbine == undefined || res.QntyPerTurbine == null || res.QntyPerTurbine == "") {
                                PC.validMessage = "Quantity Per Turbine is required";
                                return false;
                            }
                            if (Number(res.QntyPerTurbine) < 1) {
                                PC.validMessage = "Quantity Per Turbine should be greater than Zero (0)";
                                return false;
                            }
                        }
                        if (res.PPQntyForFnYR == undefined || res.PPQntyForFnYR == null || res.PPQntyForFnYR == "") {
                            PC.validMessage = "Planned Purchase Quantity For The Financial Year is required";
                            return false;
                        }
                        if (Number(res.PPQntyForFnYR) < 1) {
                            PC.validMessage = "Planned Purchase Quantity For The Financial Year should be greater than Zero (0)";
                            return false;
                        }

                        //New
                        if (res.RBApplicable == "undefined" || res.RBApplicable == null || res.RBApplicable == "" || res.RBApplicable == "0") {
                            PC.validMsg_Material = "Please Select Applicable for Open PO";
                            return false;
                        }
                        if (res.RBApplicable == "1") {
                            if (res.ApplicableForOpenPODesc == undefined || res.ApplicableForOpenPODesc == null || res.ApplicableForOpenPODesc == "") {
                                PC.validMsg_Material = "Remark for open PO is required";
                                return false;
                            }
                        }
                    }
                }
                if (PC.validMessage == '') {
                    return true;
                }



            }
            PC.MaterialValid = function () {
                PC.validMsg_Material = '';
                var res = $scope.sDataObject;
                if (res.MaterialCode == undefined || res.MaterialCode == null || res.MaterialCode == "") {
                    PC.validMsg_Material = "Material is required";
                    return false;
                }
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
                if (res.BPForMaterial == undefined || res.BPForMaterial == null || res.BPForMaterial == "") {
                    PC.validMsg_Material = "Budgeted Price For Material is required";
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

                if (res.TYPE != "Tower" && res.TYPE != "WRD") {
                    console.log('codeexcuted', res.TYPE)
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


                if ($scope.sDataObject.RBApplicable == "undefined" || $scope.sDataObject.RBApplicable == null || $scope.sDataObject.RBApplicable == "" || $scope.sDataObject.RBApplicable == "0") {
                    PC.validMsg_Material = "Please Select Applicable for Open PO";
                    return false;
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

            PC.AddPriceChangeOtherPlant = [];
            PC.AddPCFOPlant = function () {
                // Update same material
                if (PC.AddPriceChangeOtherPlant.length != 0) {
                    for (var i = 0; PC.AddPriceChangeOtherPlant.length > i; i++) {
                        if (PC.AddPriceChangeOtherPlant[i].PCFOPMaterial == $scope.sDataObject.MaterialCode) {
                            PC.AddPriceChangeOtherPlant.splice(i, 1);
                        }
                    }
                }

                if ($scope.PriceChangeLst.length != 0) {
                    for (var i = 0; $scope.PriceChangeLst.length > i; i++) {
                        if ($scope.PriceChangeLst[i].IsPCFOPSelected) {
                            var addPCFOPObj = {};
                            addPCFOPObj.PCFOPMaterial = $scope.sDataObject.MaterialCode;
                            addPCFOPObj.PCFOPPlant = $scope.PriceChangeLst[i].PlantOtherPlant; 
                            addPCFOPObj.PCFOPPurchaseOrg = $scope.PriceChangeLst[i].PurchaseORGOtherPlant;
                            addPCFOPObj.PlantQuantity = $scope.PriceChangeLst[i].PlantQuant;
                            PC.AddPriceChangeOtherPlant.push(addPCFOPObj);
                        }
                    }
                }
            }

            //Submit Price Change
            PC.SubmitPrice = function () {
                var TotalPrice = 0;
                if (PC.isModelValid()) {
                    PC.Approvals = [];
                    PC.PriceChangeForOtherPlant = [];

                    $scope.sDataObject.UserName = $window.sessionStorage.getItem("UserName");
                    $scope.sDataObject.CurrentUserId = $window.sessionStorage.getItem("DomainId");
                    $scope.sDataObject.CurrentUserEmailId = $window.sessionStorage.getItem("Email");


                    $scope.sDataObject.PriceChangeForOtherPlant = PC.AddPriceChangeOtherPlant;  //Add Other Plant Details
                    $scope.sDataObject.lstFileUploadDetails_PC = $scope.FileUploadDetails;      //Add File Details
                    $scope.sDataObject.PriceHistoryList = $scope.PriceHistorylst;               //Add Price History Detail
                    if (PC.AddMaterial.length > 0) {                                            //Add Multiple Materials  
                        $scope.sDataObject.MaterialDetails = PC.AddMaterial;
                    }
                    else {
                        PC.SaveMaterial();                                                      //Add Single Material
                        $scope.sDataObject.MaterialDetails = PC.AddMaterial;
                    }

                    if ($scope.sDataObject.TYPE == "OMS") {
                        var addApprObj_OMS = {};
                        for (var i = 0; i < $scope.sDataObject.MaterialDetails.length; i++) {
                            TotalPrice += parseFloat($scope.sDataObject.MaterialDetails[i].BPBuyerRecommended * $scope.sDataObject.MaterialDetails[i].PPQntyForFnYR);
                        }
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

                                api_service.SubmitPriceDetails($scope.sDataObject).success(function (res) {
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
                                toastr.warning("Price Change Request not submitted ,try again")
                            }

                        });

                    }
                    else {
                        PC.AddFinalVerifier($scope.sDataObject.VerticalID);                         //Add Final Verifier
                        $scope.sDataObject.Approvals = PC.AddApproval;                              //Add Approvers

                        api_service.SubmitPriceDetails($scope.sDataObject).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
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

            //Get Payment Term
            PC.GetPaymentTerms = function () {
                var temcode = "";
                api_service.GetPaymentTerms(temcode).success(function (res) {
                    if (res.length > 0) {
                        PC.PTVendorRequestedTypes = res;
                        PC.PTBuyerRecommendedTypes = res;
                    }
                    else {
                        toastr.warning('Payment term list not found.', 'Price Change Services');
                    }
                });
            }

            //Get Freight Term
            PC.GetFreightTerms = function () {
                api_service.GetFreightTerms().success(function (res) {
                    if (res.length > 0) {
                        PC.FTVendorRequestedTypes = res;
                        PC.FTBuyerRecommendedTypes = res;
                    }
                    else {
                        toastr.warning('Freight term list not found.', 'Price Change Services');
                    }
                });
            }

            //Calculate % change in price Vendor Requested
            PC.onChangePQVendorRequested = function (BPVendorRequested, BPCurrent, PQVendorRequested, PQCurrent) {
                console.log('22-07-2025', BPVendorRequested, BPCurrent, PQVendorRequested, PQCurrent)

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
                    $scope.sDataObject.AMDueToRecommendedPrice = 0;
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

            //Calculate Annual Impact
            PC.onChangePPQntyForFnYR = function (BPCurrent, BPVendorRequested, BPBuyerRecommended, PQCurrent, PQVendorRequested, PQBuyerRecommended, PPQntyForFnYR, ExchangeRate) {
                var demPrice = BPVendorRequested; // Vendor requested basic price
                if (isNaN(demPrice)) {
                    toastr.warning('Req. price should be numeric.', 'Price Change Services');
                }

                var recPrice = BPBuyerRecommended; // Buyer Requsted basic price
                if (isNaN(recPrice)) {
                    toastr.warning('Rec. price should be numeric.', 'Price Change Services');
                }

                var presPrice = BPCurrent; // Current Basic price
                if (isNaN(presPrice)) {
                    toastr.warning('Present price should be numeric.', 'Price Change Services');
                }

                var quantity = PPQntyForFnYR;	//Planned Purchase Quantity for the financial year
                if (quantity == "") { quantity = "0"; }
                if (isNaN(quantity)) {
                    toastr.warning('Planned Purchase Quantity should be numeric.', 'Price Change Services');
                }

                var exchangeRateVal = ExchangeRate; // ExchangeRate

                if (isNaN(exchangeRateVal)) {
                    toastr.warning('Exchange Rate should be numeric', 'Price Change Services');
                }

                var buyerQuantity = PQBuyerRecommended;
                var vendorQuantity = PQVendorRequested;
                var currentQuantity = PQCurrent;

                var impact = ((Number(demPrice) / vendorQuantity) - (Number(presPrice) / currentQuantity));
                impact = impact * Number(exchangeRateVal);

                impact = impact * Number(quantity);
                impact = impact.toFixed(2);

                impact = ((Number(recPrice) / buyerQuantity) - (Number(presPrice) / currentQuantity));

                impact = impact * Number(exchangeRateVal);

                impact = impact * Number(quantity);
                impact = impact.toFixed(2);
                //sbm.util.setValue('annImpactRecPrice', impact); //Set Value in - Annual Impact due to Recommended Price

                //document.getElementById('annImpactRecPriceText').innerHTML = addCommas(impact);
                $scope.sDataObject.AMDueToRecommendedPrice = impact;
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
                    $scope.sDataObject.COGSContribution = Number(percentCogs).toFixed(2);
                }



            }

            //ShowUpdate Material Details
            PC.ShowUpdateMaterialDetails = function (index) {
                if (PC.AddMaterial[index] != null && PC.AddMaterial[index] != undefined) {
                    //RequestFor
                    $scope.sDataObject.MaterialCode = PC.AddMaterial[index].MaterialCode;
                    $scope.sDataObject.MaterialName = PC.AddMaterial[index].MaterialName;
                    $scope.sDataObject.Description = PC.AddMaterial[index].Description;
                    $scope.sDataObject.UOM = PC.AddMaterial[index].UOM;
                    $scope.sDataObject.Currency = PC.AddMaterial[index].Currency;
                    $scope.sDataObject.ReasonPriceChange = PC.AddMaterial[index].ReasonPriceChange;

                    //BP
                    $scope.sDataObject.BPCurrent = PC.AddMaterial[index].BPCurrent;
                    $scope.sDataObject.BPVendorRequested = PC.AddMaterial[index].BPVendorRequested;
                    $scope.sDataObject.BPBuyerRecommended = PC.AddMaterial[index].BPBuyerRecommended;

                    //PQ
                    $scope.sDataObject.PQCurrent = PC.AddMaterial[index].PQCurrent;
                    $scope.sDataObject.PQVendorRequested = PC.AddMaterial[index].PQVendorRequested;
                    $scope.sDataObject.PQBuyerRecommended = PC.AddMaterial[index].PQBuyerRecommended;

                    //PT
                    $scope.sDataObject.PTCurrent = PC.AddMaterial[index].PTCurrent;
                    $scope.sDataObject.PTVendorRequested = PC.AddMaterial[index].PTVendorRequested;
                    $scope.sDataObject.PTBuyerRecommended = PC.AddMaterial[index].PTBuyerRecommended;

                    //FT
                    $scope.sDataObject.FTCurrent = PC.AddMaterial[index].FTCurrent;
                    $scope.sDataObject.FTVendorRequested = PC.AddMaterial[index].FTVendorRequested;
                    $scope.sDataObject.FTBuyerRecommended = PC.AddMaterial[index].FTBuyerRecommended;

                    $scope.sDataObject.ValidFromStart = PC.AddMaterial[index].ValidFromStart;
                    $scope.sDataObject.ValidFromEnd = PC.AddMaterial[index].ValidFromEnd;
                    $scope.sDataObject.ValidToStart = PC.AddMaterial[index].ValidToStart;
                    $scope.sDataObject.ValidToEnd = PC.AddMaterial[index].ValidToEnd;

                    $scope.sDataObject.ChangeInPrice = PC.AddMaterial[index].ChangeInPrice;
                    $scope.sDataObject.RBApplicable = PC.AddMaterial[index].RBApplicable;
                    $scope.sDataObject.ApplicableForOpenPODesc = PC.AddMaterial[index].ApplicableForOpenPODesc;
                    $scope.sDataObject.BudgetSOB = PC.AddMaterial[index].BudgetSOB;
                    $scope.sDataObject.PlannedSOB = PC.AddMaterial[index].PlannedSOB;
                    $scope.sDataObject.Model = PC.AddMaterial[index].Model;
                    $scope.sDataObject.QntyPerTurbine = PC.AddMaterial[index].QntyPerTurbine;
                    $scope.sDataObject.COGS = PC.AddMaterial[index].COGS;
                    $scope.sDataObject.COGSContribution = PC.AddMaterial[index].COGSContribution;

                    $scope.sDataObject.LYPurchasseQnty = PC.AddMaterial[index].LYPurchasseQnty;
                    $scope.sDataObject.BPForMaterial = PC.AddMaterial[index].BPForMaterial;

                    $scope.sDataObject.PPQntyForFnYR = PC.AddMaterial[index].PPQntyForFnYR;
                    $scope.sDataObject.ExchangeRate = PC.AddMaterial[index].ExchangeRate;
                    $scope.sDataObject.AMDueToRecommendedPrice = PC.AddMaterial[index].AMDueToRecommendedPrice;

                    $scope.sDataObject.COMMODITY = PC.AddMaterial[index].COMMODITY;
                    $scope.sDataObject.Commodity_Currency = PC.AddMaterial[index].Commodity_Currency;
                    $scope.sDataObject.Commodity_UOM = PC.AddMaterial[index].Commodity_UOM;

                    $scope.sDataObject.CommodityOldPrice = PC.AddMaterial[index].CommodityOldPrice;
                    $scope.sDataObject.CommodityNewPrice = PC.AddMaterial[index].CommodityNewPrice;
                    $scope.sDataObject.PercentagePriceChange = PC.AddMaterial[index].PercentagePriceChange;

                    //Set Other Plant Details
                    api_service.GetAllPriceInfo($scope.sDataObject.MaterialCode, $scope.sDataObject.PurchaseOrg, $scope.sDataObject.Plant, $scope.sDataObject.VendorCode, $scope.sDataObject.CompanyCode).success(function (res) {
                        if (res.PriceChangeList != null && res.PriceChangeList != undefined && res.PriceChangeList.length > 0) {
                            $scope.PriceChangeLst = res.PriceChangeList;

                            //Set checkbox for selected list
                            for (var i = 0; PC.AddPriceChangeOtherPlant.length > i; i++) {
                                for (var j = 0; $scope.PriceChangeLst.length > j; j++) {
                                    if (PC.AddPriceChangeOtherPlant[i].PCFOPMaterial == $scope.sDataObject.MaterialCode && PC.AddPriceChangeOtherPlant[i].PCFOPPlant == $scope.PriceChangeLst[j].PlantOtherPlant && PC.AddPriceChangeOtherPlant[i].PCFOPPurchaseOrg == $scope.PriceChangeLst[j].PurchaseORGOtherPlant) {
                                        $scope.PriceChangeLst[j].IsPCFOPSelected = true;
                                    }
                                }
                            }
                        }
                    });
                }
                else {
                    toastr.warning('Material Details not exist against this request.', 'Price Change Services');
                }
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

            PC.UploadFile = function (FileUploadDtl) {
                if ($scope.files != undefined) {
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
                                ObjectArray_FileUpload.Description = FileUploadDtl.Description;
                                ObjectArray_FileUpload.keyword = FileUploadDtl.keyword;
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

            //Close File Upload
            PC.redirectToInstance = function () {
                $state.go('Instance/index');
            }

            //BasicPriceForMaterialCheck
            PC.onChangeBPForMaterial = function (BPForMaterial) {
                if (isNaN(BPForMaterial)) {
                    toastr.warning('Budgeted Price should be numeric.', 'Price Change Services');
                }
            }

            //Redirect to main page
            PC.RedirectType = function () {
                location.reload();
            }

            //Remove material
            PC.removeMaterial = function ($index) {
                PC.DeleteTotalAnnualImpactPrice(PC.AddMaterial[$index]);
                PC.removeOtherPlantdetbails($index);
                PC.AddMaterial.splice($index, 1);
                PC.ResetMaterial();
            }

            PC.DeleteTotalAnnualImpactPrice = function (AddMaterial) {
                if ($scope.sDataObject.TotalAnnualImpactPrice == 0 || $scope.sDataObject.TotalAnnualImpactPrice == undefined) {
                    Total = 0;
                }
                else {
                    Total = $scope.sDataObject.TotalAnnualImpactPrice;
                }
                $scope.sDataObject.TotalAnnualImpactPrice = (Number(Total) - Number(AddMaterial.AMDueToRecommendedPrice)).toFixed(2);
            }
            //Remove other plant details
            PC.removeOtherPlantdetbails = function (index) {

                var MaterialCode = PC.AddMaterial[index].MaterialCode;

                if (PC.AddPriceChangeOtherPlant.length != 0) {
                    for (var i = 0; PC.AddPriceChangeOtherPlant.length > i; i++) {
                        if (PC.AddPriceChangeOtherPlant[i].PCFOPMaterial == MaterialCode) {
                            PC.AddPriceChangeOtherPlant.splice(i, 1);
                        }
                    }
                }
            }

            //ResetMaterial
            PC.ResetMaterial = function () {
                //LeftSide
                $scope.sDataObject.MaterialCode = "";
                $scope.sDataObject.Description = "";
                $scope.sDataObject.UOM = "";
                $scope.sDataObject.Currency = "";

                $scope.sDataObject.BPCurrent = "";
                $scope.sDataObject.BPVendorRequested = "";
                $scope.sDataObject.BPBuyerRecommended = "";

                $scope.sDataObject.PQCurrent = "";
                $scope.sDataObject.PQVendorRequested = "";
                $scope.sDataObject.PQBuyerRecommended = "";

                $scope.sDataObject.PTCurrent = "";
                $scope.sDataObject.PTVendorRequested = "";
                $scope.sDataObject.PTBuyerRecommended = "";

                $scope.sDataObject.FTCurrent = "";
                $scope.sDataObject.FTVendorRequested = "";
                $scope.sDataObject.FTBuyerRecommended = "";

                $scope.sDataObject.ValidFromStart = "";
                $scope.sDataObject.ValidFromEnd = "";
                //$scope.sDataObject.ValidToStart = new Date("2025-12-31");
                //$scope.sDataObject.ValidToEnd = new Date("2025-12-31");
                $scope.sDataObject.ValidToStart.setDate($scope.sDataObject.ValidToEnd.getDate() + 365);
                $scope.sDataObject.ValidToEnd.setDate($scope.sDataObject.ValidToEnd.getDate() + 365);
                $scope.sDataObject.ChangeInPriceVendorRequested = "";
                $scope.sDataObject.ChangeInPriceBuyerRecommended = "";

                $scope.sDataObject.RBApplicable = "";
                $scope.sDataObject.ApplicableForOpenPODesc = "";

                $scope.sDataObject.BudgetSOB = "";
                $scope.sDataObject.PlannedSOB = "";
                $scope.sDataObject.Model = "";
                $scope.sDataObject.QntyPerTurbine = "";
                $scope.sDataObject.COGS = "";
                $scope.sDataObject.COGSContribution = "";
                //RightSide
                $scope.sDataObject.ReasonPriceChange = "";
                $scope.sDataObject.LYPurchasseQnty = "";
                $scope.sDataObject.BPForMaterial = "";
                $scope.sDataObject.PPQntyForFnYR = "";
                $scope.sDataObject.ExchangeRate = "";
                $scope.sDataObject.AMDueToRecommendedPrice = "";

                $scope.sDataObject.COMMODITY = "";
                $scope.sDataObject.Commodity_Currency = "";
                $scope.sDataObject.Commodity_UOM = "";
                $scope.sDataObject.CommodityOldPrice = "";
                $scope.sDataObject.CommodityNewPrice = "";
                $scope.sDataObject.PercentagePriceChange = "";
            }
            //Select All
            PC.SelectedAllRows = function () {
                if ($scope.PriceChangeLst.IsSelectedAll != undefined &&
                    $scope.PriceChangeLst.IsSelectedAll != null) {
                    if ($scope.sDataObject.TYPE == "OMS") {
                        for (var j = 0; $scope.PriceChangeLst.length > j; j++) {
                            $scope.PriceChangeLst[j].IsPCFOPSelected = true;
                        }
                    }
                    else {
                        for (var j = 0; $scope.PriceChangeLst.length > j; j++) {
                            $scope.PriceChangeLst[j].IsPCFOPSelected = $scope.PriceChangeLst.IsSelectedAll;
                        }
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
            if (typeof (Storage) !== "undefined") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    PC.GetPurchaseOrganisation();
                    PC.GetVertical();
                    PC.GetPaymentTerms();
                    PC.GetFreightTerms();
                }
            }
        }

    ]);
})();