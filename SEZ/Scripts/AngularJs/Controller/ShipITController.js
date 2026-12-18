(function () {
    angular.module('app').controller('ShipITCtlr', [
        '$scope', '$uibModal', '$filter', '$state', 'ShipITService', '$window','VendorMasterService',
    function ($scope, $uibModal, $filter, $state, api_service, $window, $api_approver_service) {

        var SI = this;
        $scope.ApprovalDetails = [];
        $scope.FileUploadDetails = [];
        $scope.MaterialDetails = [];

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

        SI.SearchSupplier = function () {
            $scope.supplierSearch = {};
            SI.SupplierDetails = [];
                $("#SupplierSearchModal").modal('show');
            }
        SI.RequestClick = function (RequestType) {
            if (RequestType == "1")
            {
                $('#ShipmentDetails').show();
                $('#ApprovalDetails').show();
                $('#RemarkandFileDetails').show();
                $('#SubmitDetails').show();
                ObjectArray.RequestType = "Create Transport Request";
            }
           else if (RequestType == "2") {
                $('#ShipmentDetails').hide();
                $('#ApprovalDetails').show();
                $('#RemarkandFileDetails').show();
                $('#SubmitDetails').show();
                ObjectArray.RequestType = "Create Clearance Reuest";
            }
        }
        
        
            SI.searchSupplierModal = function () {
                api_service.getsearchSupplierList($scope.supplierSearch).success(function (res) {
                    SI.SupplierDetails = res;
                });
        }
        SI.GetSelectedSupplier = function (sValue) {
            $scope.sDataObject.SupplierCode = sValue.Code ;
            $scope.sDataObject.SupplierName = sValue.Name ;
            $("#SupplierSearchModal").modal('hide');
        }

            SI.resetSuppliermodal = function () {
                console.log("close");
                $scope.supplierSearch = {};
            }

        SI.SearchDeliveryPlant = function () {
            $scope.DeliveryPlantrSearch = {};
            SI.DeliveryPlantDetails = [];
                $("#DeliveryPlantSearchModal").modal('show');
            }

        SI.searchDeliveryPlantModal = function () {
            api_service.getsearchDeliveryPlantList($scope.DeliveryPlantrSearch).success(function (res) {
                SI.DeliveryPlantDetails = res;
            });
        }
        SI.GetSelectedDeliveryPlant = function (sValue) {
            $scope.sDataObject.DeliveryPlant = sValue.Code + '(' + sValue.Name+')' ;
            $scope.sDataObject.DeliveryPlantAddress = sValue.Address;
            $("#DeliveryPlantSearchModal").modal('hide');
        }

            SI.resetPlantmodal = function () {
                $scope.plantSearch = {};
            }

        SI.SearchMaterialItem = function () {
            $scope.MaterialSearch = {};
            SI.MaterialDetails = [];
                $("#MaterialSearchModal").modal('show');
            }

            SI.searchMaterialModal = function () {
                api_service.getsearchmaterialdetails($scope.MaterialSearch).success(function (res) {
                    console.log("MaterialPlant", res)
                    SI.MaterialDetails = res;
                });
            }

            SI.resetMaterialmodal = function () {
                $scope.MaterialSearch = {};
            }
        SI.GetSelectedMaterial = function (sValue) {
            var ObjectArray_MaterialAdd = {};
            //ObjectArray_MaterialAdd.Category = "";
            ObjectArray_MaterialAdd.MaterialCode = sValue.MaterialCode;
            ObjectArray_MaterialAdd.MaterialDesc = sValue.MaterialDesc;
            ObjectArray_MaterialAdd.POUnit = sValue.POUnit;
            ObjectArray_MaterialAdd.POQTY = sValue.POQTY;
            ObjectArray_MaterialAdd.LCNo = "";
            ObjectArray_MaterialAdd.LCDate = "";
            ObjectArray_MaterialAdd.Dimension = "";
            ObjectArray_MaterialAdd.NoOfPackage = "";
            ObjectArray_MaterialAdd.NatureOfGood = "";
            ObjectArray_MaterialAdd.PODate = sValue.PODate;
            ObjectArray_MaterialAdd.Availability = "";
            $scope.MaterialDetails.push(ObjectArray_MaterialAdd);
            $("#MaterialSearchModal").modal('hide');

            
            ////bind UOM and Material Price
            //api_service.GetUOMAndMaterialPrice(sValue.MaterialCode, $scope.sDataObject.Plant).success(function (data) {
            //    ObjectArray_ActivitySearch.UOM = data[0].UOM;
            //    ObjectArray_ActivitySearch.MaterialPrice = data[0].MaterialPrice;
            //})
        }
            SI.addApproval = function () {
                $scope.EmpSearch = {};
                SI.EmpData = [];
                $("#SearchEmployeeInformation").modal('show');
            }

            SI.searchEmployeeDetails = function () {
                $api_approver_service.getEmployeeDetails($scope.EmpSearch).success(function (res) {
                    SI.EmpData = res;
                });
            }

            SI.resetEmpModal = function () {
                $scope.EmpSearch = {};
        }
        SI.GetSelectedEmployee = function (sValue) {
            var ObjectArray_ActivitySearch = {};
            ObjectArray_ActivitySearch.ApproverLevel ="";
            ObjectArray_ActivitySearch.ApproverName = sValue.FirstName;
            ObjectArray_ActivitySearch.ApproverEmail = sValue.Email;
            ObjectArray_ActivitySearch.DomainId = sValue.DomainId;
            $scope.ApprovalDetails.push(ObjectArray_ActivitySearch);
            $("#SearchEmployeeInformation").modal('hide');
        }
        SI.RemoveApproverDetails = function (DeletedIndex) {
            for (var i = $scope.ApprovalDetails.length; i >= 0; i--) {
                if (i == DeletedIndex) {
                    $scope.ApprovalDetails.splice(i, 1);
                }
            }

        }
        //File Upload
        SI.UploadFilePopUp = function () {
            $("#FileUploadingModal").modal('show');
        }
        SI.UploadFile = function (FileUploadDtl) {
            if ($scope.files != undefined) {
                if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                {
                    //Store File in Folder
                    var fd = new FormData();
                    angular.forEach($scope.files, function (file) {
                        fd.append('file', file);
                    });
                    api_service.UploadDocuments_ShipIT(fd, $window.sessionStorage.getItem("DomainId")).success(function (data) {
                        var ObjectArray_FileUpload = {};
                        if (data != null && data != undefined && data.IsSuccess != "error") {
                            ObjectArray_FileUpload.FileName = data.IsSuccess;
                            ObjectArray_FileUpload.size = $scope.files[0].size;
                            if (FileUploadDtl != undefined) {
                                ObjectArray_FileUpload.Description = FileUploadDtl.Description;
                                ObjectArray_FileUpload.keyword = FileUploadDtl.keyword;
                            }
                            ObjectArray_FileUpload.CreatedBy = $window.sessionStorage.getItem("DomainId");
                            $scope.FileUploadDetails.push(ObjectArray_FileUpload);
                            toastr.success('File Uploaded successfully.', 'Employee Self Services');
                        }
                        else if (data != null && data != undefined && data.IsSuccess == "error") {
                            toastr.error('File not Attched Please Try Again', 'Employee Self Services');
                        }
                        $scope.FileUploadDtl = [];
                        $("input[type='file']").val('');
                        $scope.fileList = [];
                    })
                }
                else {
                    toastr.error('File Size Should Be Less Than 5 MB', 'Employee Self Services');
                }
            }
            else {
                toastr.error('Please Select Document', 'Employee Self Services');
            }
        }

        //Delete File Upload
        SI.RemoveFileUpload = function (sValue_File) {
            //Remove Folder
            api_service.RemoveSelectedFile(sValue_File.FileName).success(function (data) {
                if (data != null && data != undefined && data.IsSuccess == "success") {
                    toastr.warning('File Deleted Sucessfully.', 'Employee Self Services');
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

        //AE.ResetFileUpload = function () {
        //    $scope.FileUploadDtl = [];
        //}
        SI.getDateProperFormat = function (sDate) {
            var day = "";
            var intmonth = 0;
            var month = "";
            var year = "";
            var formatedDate = "";

            if (sDate != undefined && sDate != "") {
                day = sDate.getDate();
                intmonth = sDate.getMonth();
                intmonth += 1;
                month = intmonth;
                if (intmonth < 10) {
                    month = "0" + intmonth;
                }
                if (day < 10) {
                    day = "0" + day;
                }
                year = sDate.getFullYear();

                formatedDate = day + "/" + month + "/" + year;
            }
            return formatedDate;
        }

        SI.SubmitShipIT = function () {
            var _ShipITModel = $scope.sDataObject;
            _ShipITModel.lstMaterialDetail = $scope.MaterialDetails;
            _ShipITModel.lstApprovalDetails = $scope.ApprovalDetails;
            _ShipITModel.lstFileUploadDetails = $scope.FileUploadDetails;
            _ShipITModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
            _ShipITModel.CurrEmpCode = $window.sessionStorage.getItem("EmpCode");
            _ShipITModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
            _ShipITModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
            ////Date Conversion
            //_ShipITModel.ExpectedStartDate = $filter('date')($scope.sDataObject.ExpectedStartDate, 'dd-MMM-yyyy');

            if (SI.ValidateMe(_ShipITModel)) {
                api_service.SubmitShipITDetails(_ShipITModel).success(function (data) {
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
            if (sModel.SupplierCode == null || sModel.SupplierCode == undefined || sModel.SupplierCode == "") {
                toastr.warning('Please Select SupplierCode', 'Employee Self Services');
                return isValidate = false;
            }
            
            if (sModel.Phone == null || sModel.Phone == undefined || sModel.Phone == "") {
                toastr.warning('Please Enter Supplier Phone', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.EmailId == null || sModel.EmailId == undefined || sModel.EmailId == "") {
                toastr.warning('Please Enter Supplier Email Id', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.FaxId == null || sModel.FaxId == undefined || sModel.FaxId == "") {
                toastr.warning('Please Enter Supplier Fax Id', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.SupplierAddress == null || sModel.SupplierAddress == undefined || sModel.SupplierAddress == "") {
                toastr.warning('Please Enter Supplier Address', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.DeliveryPlant == null || sModel.DeliveryPlant == undefined || sModel.DeliveryPlant == "") {
                toastr.warning('Please Select DeliveryPlant', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.ModeOfShipment == null || sModel.ModeOfShipment == undefined || sModel.ModeOfShipment == "") {
                toastr.warning('Please Select ModeOfShipment', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.CargoReadyDate == null || sModel.CargoReadyDate == undefined || sModel.CargoReadyDate == "") {
                toastr.warning('Please Select CargoReadyDate', 'Employee Self Services');
                return isValidate = false;
            }

            if (sModel.ShipmentTerm == null || sModel.ShipmentTerm == undefined || sModel.ShipmentTerm == "") {
                toastr.warning('Please Select Shipment Term', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.GrossWeight == null || sModel.GrossWeight == undefined || sModel.GrossWeight == "") {
                toastr.warning('Please Enter Gross Weight', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.GrossWeight1 == null || sModel.GrossWeight1 == undefined || sModel.GrossWeight1 == "") {
                toastr.warning('Please Select GrossWeight', 'Employee Self Services');
                return isValidate = false;
            }
            if (sModel.RequestorRemark == null || sModel.RequestorRemark == undefined || sModel.RequestorRemark == "") {
                toastr.warning('Please Enter Requestor Remark', 'Employee Self Services');
                return isValidate = false;
            }

            if ($scope.ApprovalDetails.length > 0) {


            }
            else
            {
                toastr.warning('Please Add Approver Details', 'Employee Self Services');
                return isValidate = false;
            }

            //Validation for Activity Details
            //if ($scope.ConveyanceActivity.length > 0) {
            //    for (var i = $scope.ConveyanceActivity.length - 1; i >= 0; i--) {
            //        if ($scope.ConveyanceActivity[i].MaterialDesc == undefined || $scope.ConveyanceActivity[i].MaterialDesc == null || $scope.ConveyanceActivity[i].MaterialDesc == "") {
            //            toastr.warning('Please Enter Material Description', 'Employee Self Services');
            //            return isValidate = false;
            //        }
            //        if ($scope.ConveyanceActivity[i].UOM == undefined || $scope.ConveyanceActivity[i].UOM == null || $scope.ConveyanceActivity[i].UOM == "") {
            //            toastr.warning('Please Enter UOM', 'Employee Self Services');
            //            return isValidate = false;
            //        }

            //        if (($scope.ConveyanceActivity[i].MaterialPrice == undefined) || ($scope.ConveyanceActivity[i].MaterialPrice == null) || ($scope.ConveyanceActivity[i].MaterialPrice == "") && ($scope.ConveyanceActivity[i].MaterialPrice != "0")) {
            //            toastr.warning('Please Enter Material Price', 'Employee Self Services');
            //            return isValidate = false;
            //        }

            //        if ($scope.ConveyanceActivity[i].RequestedQty == undefined || $scope.ConveyanceActivity[i].RequestedQty == null || $scope.ConveyanceActivity[i].RequestedQty == "") {
            //            toastr.warning('Please Enter Requested Qty', 'Employee Self Services');
            //            return isValidate = false;
            //        }
            //        if ($scope.ConveyanceActivity[i].OtherLogistics == undefined || $scope.ConveyanceActivity[i].OtherLogistics == null || $scope.ConveyanceActivity[i].OtherLogistics == "") {
            //            toastr.warning('Please Enter Tax(if applicable) and other Logistics for Activity Details', 'Employee Self Services');
            //            return isValidate = false;
            //        }
            //        if ($scope.ConveyanceActivity[i].Remarks == undefined || $scope.ConveyanceActivity[i].Remarks == null || $scope.ConveyanceActivity[i].Remarks == "") {
            //            toastr.warning('Please Enter Activity Remarks', 'Employee Self Services');
            //            return isValidate = false;
            //        }
            //    }
            //}
            //else {
            //    toastr.warning('Please Add Activity Details', 'Employee Self Services');
            //    return isValidate = false;
            //}
            
           
            return isValidate;
        }
        //Load Form Data
        if (typeof (Storage) !== "undefined") {
            sEmailId = $window.sessionStorage.getItem("Email");
            if (sEmailId != null && sEmailId != undefined) {
                //Set Date
                SI.Date1 = new Date();
                $scope.sDataObject.CurrentDate = SI.getDateProperFormat(SI.Date1);
                $scope.sDataObject.RequestorName = $window.sessionStorage.getItem("UserName") + '(' + $window.sessionStorage.getItem("DomainId")+')';
                
            }
            else {
                //Re-direct to the logout route if email id not found
                console.log("Invalid User Id..!");
            }
        }
        }
    ]);
})();