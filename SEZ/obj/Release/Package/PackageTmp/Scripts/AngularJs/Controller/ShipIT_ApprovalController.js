(function () {
    angular.module('app').controller('ShipIT_ApprovalCtlr', [
        '$scope', '$uibModal', '$filter', '$state','$stateParams', 'ShipITService', '$window','VendorMasterService',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window, $api_approver_service) {

        var SI = this;
        $scope.RequestId = $stateParams.portfolioId;
        $scope.ApprovalDetails = [];
        $scope.FileUploadDetails = [];
            $scope.MaterialDetails = [];
            $scope.ApprovalHistory = [];

        var ObjectArray = {};
        ObjectArray.RequestType = "";
        //ShipmentDetails
        ObjectArray.SupplierCode = "";
        ObjectArray.SupplierName = "";
        ObjectArray.Phone = "";
        ObjectArray.EmailId = "";
        ObjectArray.FaxId = "";
        ObjectArray.SupplierAddress = "";
        //DeliveryPlant
        ObjectArray.DeliveryPlant = "";
        ObjectArray.DeliveryPlantAddress = "";
        ObjectArray.ModeOfShipment = "";
        ObjectArray.CargoReadyDate = "";
        ObjectArray.ShipmentTerm = "";
        ObjectArray.GrossWeight = "";
        ObjectArray.GrossWeight1 = "";
        ObjectArray.Increaseincost = "";
        ObjectArray.RequestorRemark = "";
        ObjectArray.ApproverLevel = "";
        $scope.sDataObject = ObjectArray;

        var objsupplierSearchArray = {};
        objsupplierSearchArray.Code = "";
        objsupplierSearchArray.Name = "";
        $scope.supplierSearch = objsupplierSearchArray;

        var objDeliveryPlantSearchArray = {};
        objDeliveryPlantSearchArray.Code = "";
        objDeliveryPlantSearchArray.Name = "";
        $scope.DeliveryPlantrSearch = objDeliveryPlantSearchArray;

        var objMaterialSearchArray = {};
        objMaterialSearchArray.Code = "";
        objMaterialSearchArray.Name = "";
        $scope.MaterialSearch = objMaterialSearchArray;

            $scope.GetIntialInformation = function () {
                SI.GetModeOfShipment();
                SI.GetGrossWeight();

                //setTimeout(function () {
                //    SI.GetGrossWeight();
                //}, 100);

                // setTimeout(function () {
                //    SI.GetShipmentTerm();
                //}, 200);
            }

            SI.GetModeOfShipment = function () {
                api_service.GetModeOfShipment().success(function (data) {
                    console.log("mode of shipment", data);
                    if (data != undefined && data != null) {
                        $scope.ModeOfShipmentList = data;
                    }
                    SI.GetShipmentTerm();
                });
            };
            SI.GetShipmentTerm = function () {
                api_service.GetShipmentTerm().success(function (data) {
                    console.log("shipment term", data);
                    if (data != undefined && data != null) {
                        $scope.ShipmentTermList = data;
                    }
                    SI.GetGrossWeight();
                });
            };
            SI.GetGrossWeight = function () {
                api_service.GetGrossWeight().success(function (data) {
                    console.log("gross weight", data);
                    if (data != undefined && data != null) {
                       
                        
                        $scope.GrossWeightList = data;
                    }
                });
            };
            SI.CheckCurrentLengthRemark = function (sValue) {
                var TextLength = sValue.length;
                $scope.sDataObject.RemarkLength = TextLength;
            }
       
            SI.UploadFilePopUp = function () {
                $("#FileUploadingModal").modal('show');
            }

            SI.ApprovedShipIT = function (Status) {
                debugger;
            var _ShipITModel = $scope.sDataObject;
            _ShipITModel.lstMaterialDetail = $scope.MaterialDetails;
            _ShipITModel.lstApprovalDetails = $scope.ApprovalDetails;
                _ShipITModel.lstFileUploadDetails = $scope.FileUploadDetails;
                _ShipITModel.RequestId = $scope.RequestId;
            _ShipITModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
            _ShipITModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
            _ShipITModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                _ShipITModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                _ShipITModel.Status = Status;

            if (SI.ValidateMe(_ShipITModel)) {
                api_service.ApprovedShipITDetails(_ShipITModel).success(function (data) {
                    console.log(data)
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        $scope.sDataObject = {};
                        $scope.ApprovalDetails = [];
                        $scope.FileUploadDetails = [];
                        $scope.MaterialDetails = [];

                        toastr.success('Ship IT creation has been done successfully.', 'Employee Self Services');
                    }
                    else {
                        toastr.error('Error Occure during the creation Ship IT, Please try again.', 'Employee Self Services');
                    }
                })
            }
        }
        SI.ValidateMe = function (sModel) {
            var isValidate = true;
            if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                return isValidate = false;
            }

            return isValidate;
        }
        SI.GetShipITDetails  = function () {
            api_service.Get_ShipITApprovalDeatils($scope.RequestId).success(function (data) {
                if (data != null && data != undefined) {
                    console.log("data1", data)

                    ObjectArray.CurrentDate = data.CreatedOn;
                    ObjectArray.RequestorName = data.CreatedBy;
                    //Request Type
                    if (data.RequestType == "Create Transport Request") {
                        $('#ShipmentDetails').show();
                        $('#ApprovalDetails').show();
                        $('#RemarkandFileDetails').show();
                        $('#SubmitDetails').show();
                        document.getElementById("rdShipmentRequestType1").checked = true;

                    }
                    else if (data.RequestType == "Create Clearance Reuest") {
                        $('#ShipmentDetails').hide();
                        $('#ApprovalDetails').show();
                        $('#RemarkandFileDetails').show();
                        $('#SubmitDetails').show();

                        document.getElementById("rdShipmentRequestType2").checked = true;
                    }
                    
                    //ShipmentDetails
                    ObjectArray.SupplierCode = data.SupplierCode;
                    ObjectArray.SupplierName = data.SupplierName;
                    ObjectArray.Phone = data.Phone;
                    ObjectArray.EmailId = data.EmailId;
                    ObjectArray.FaxId = data.FaxId;
                    ObjectArray.SupplierAddress = data.SupplierAddress;
                    //DeliveryPlant
                    ObjectArray.DeliveryPlant = data.DeliveryPlant;
                    ObjectArray.DeliveryPlantAddress = data.DeliveryPlantAddress;
                    ObjectArray.ModeOfShipment = data.ModeOfShipment;
                    //ObjectArray.CargoReadyDate = data.CargoReadyDate;
                    ObjectArray.ShipmentTerm = data.ShipmentTerm;
                    ObjectArray.GrossWeight = data.GrossWeight;
                    ObjectArray.GrossWeight1 = data.GrossWeight1;
                    ObjectArray.Increaseincost = data.Increaseincost;
                    ObjectArray.ApproverLevel = data.ApproverLevel;
                    ObjectArray.ApproverRole = data.lstShipIt_ApprovalHistory[0].ApproverRole;
                    console.log("ssssssss",ObjectArray.ApproverRole)
                    
                    if (data.lstMaterialDetail != null &&
                        data.lstMaterialDetail != undefined &&
                        data.lstMaterialDetail.length > 0) {
                        $scope.MaterialDetails = data.lstMaterialDetail;
                    }

                    if (data.lstApprovalDetails != null &&
                        data.lstApprovalDetails != undefined &&
                        data.lstApprovalDetails.length > 0) {
                        $scope.ApprovalDetails = data.lstApprovalDetails;
                    }

                    if (data.lstShipIt_ApprovalHistory != null &&
                        data.lstShipIt_ApprovalHistory != undefined &&
                        data.lstShipIt_ApprovalHistory.length > 0) {
                        $scope.ApprovalHistory = data.lstShipIt_ApprovalHistory;
                    }
                    if (data.lstFileUploadDetails != null &&
                        data.lstFileUploadDetails != undefined &&
                        data.lstFileUploadDetails.length > 0) {
                        $scope.FileUploadDetails = data.lstFileUploadDetails;
                    }

                    
                    
                }
                else {
                    console.log("Ship IT not exist against this request");
                }
            })
        }
        //Load Form Data
        if (typeof (Storage) !== "undefined") {
            sEmailId = $window.sessionStorage.getItem("Email");
            if (sEmailId != null && sEmailId != undefined) {
                SI.GetShipITDetails();
            }
            else {
                //Re-direct to the logout route if email id not found
                console.log("Invalid User Id..!");
            }
        }
        }
    ]);
})();