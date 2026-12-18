(function () {

    angular.module('app').controller('VendorBUInstance', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'VendorBUService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;         
            $scope.RequestId = $stateParams.InstaceId;
            var ObjectArray = {};
            ObjectArray.RequestId = $stateParams.InstaceId;
            ObjectArray.Category = "";
            ObjectArray.VerticalId = 0;            
            ObjectArray.SubVerticalId = 0;
            ObjectArray.One = false;
            ObjectArray.Two = false;
            ObjectArray.Three = false;
            ObjectArray.Four = false;
            ObjectArray.Five = false;
            ObjectArray.CreatedBy = "";
            ObjectArray.ActionBy = "";
            ObjectArray.VendorCode = "";
            ObjectArray.PanNo = "";
            ObjectArray.GSTN = "";
            ObjectArray.CompanyCode = "";
            ObjectArray.Comments = "";
            ObjectArray.StatusId = "";
            ObjectArray.ReasonOne = "";
            ObjectArray.ReasonTwo = "";
            ObjectArray.ReasonThree = "";
            ObjectArray.ReasonFour = "";
            ObjectArray.ReasonFive = "";
            $scope.sDataObject = ObjectArray;          
            $scope.lstVBUDet = [];
            console.log("$scope.RequestId :-", $scope.RequestId);

            vm.HideShowRequestApproval = function () {
                var classificationType = $scope.sDataObject.Category;
                if (classificationType == 'Unblock') {
                    $('.RequestApprHS').removeClass('d-none');
                    $('.blocksection').addClass('d-none');
                    $('.unblocksection').removeClass('d-none');
                    //$("#resondiv").removeClass('hidden');
                }
                else {
                    $('.RequestApprHS').addClass('d-none');
                    $('.blocksection').removeClass('d-none');
                    $('.unblocksection').addClass('d-none');
                    //$("#resondiv").addClass('hidden');
                }
            }
            vm.GetRequestInfo = function () {

                api_service.GetVendrorBURequest($scope.RequestId).success(function (data) {
                    console.log(data);
                    if (data.IsSuccess === "success") {
                        $scope.sDataObject.RequestId = $scope.RequestId; 
                        $scope.sDataObject.Category = data.RequestCatergory;                       
                        $scope.sDataObject.VerticalId = data.Vertical;
                        if ($scope.sDataObject.VerticalId == 9) {
                            $("#subvert").removeClass('hidden');
                        }
                        else {
                            $("#subvert").addClass('hidden');
                        }
                        $scope.sDataObject.SubVerticalId = data.SubVertical;
                        $scope.sDataObject.One = data.ReasonO;
                        $scope.sDataObject.Two = data.ReasonT;
                        $scope.sDataObject.Three = data.ReasonTh;                       
                        $scope.sDataObject.Four = data.ReasonF;
                        $scope.sDataObject.Five = data.ReasonFi;
                        $scope.sDataObject.CreatedBy = data.CreatedBy;
                        $scope.sDataObject.VendorCode = data.VendorCode;
                        $scope.sDataObject.PanNo = data.PanNo;
                        $scope.sDataObject.GSTN = data.GSTN;
                        $scope.sDataObject.CompanyCode = data.CompanyCode;
                        $scope.sDataObject.Comments = "";                                                                 
                        $scope.sDataObject.StatusId = data.StatusId; 
                        //$scope.sDataObject.ReasonOne = "";
                        //$scope.sDataObject.ReasonTwo = "";
                        //$scope.sDataObject.ReasonThree = "";
                        //$scope.sDataObject.ReasonFour = "";                        
                        $scope.lstVBUDet = data.lstVendorBUDetails;
                        
                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
            }
            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            vm.loadDependency = function () {
                api_service.GetWorkFlowHistory($scope.RequestId).success(function (reshistry) {
                    if (reshistry.length > 0) {
                        $scope.WorkFlowHistory = reshistry;
                    }
                });
                api_service.GetAttachmentDocs($scope.RequestId).success(function (resAttch) {
                    if (resAttch.length > 0) {
                        console.log(resAttch);
                        vm.AttachedDocs = resAttch;
                    }
                });
            }
            vm.GetBlockUnblockReasons = function () {
                api_service.GetBUReasons().success(function (data) {
                    if (data.length > 0) {
                        $scope.sDataObject.ReasonOne = data[0].Reason;
                        $scope.sDataObject.ReasonTwo = data[1].Reason;
                        $scope.sDataObject.ReasonThree = data[2].Reason;
                        $scope.sDataObject.ReasonFour = data[3].Reason;
                        $scope.sDataObject.ReasonFive = data[4].Reason;
                    }
                    else {
                        toastr.warning('Vertical list not found.', 'Employee Self Services');
                    }
                });
            }  
            vm.Verticals = function () {
                var sDomainId = $window.sessionStorage.getItem("DomainId");
               
                api_service.GetBUVerticals(sDomainId, 'YES').success(function (data) {
                        if (data.length > 0) {
                            $scope.VerticalTypes = data;
                        }                        
                    });
              
                api_service.GetBUSubVerticals(sDomainId, 'YES').success(function (data) {
                    if (data.length > 0) {
                        $scope.SubVertical = data;
                    }                   
                });
            }
            vm.isModelValid = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;
                if (res.CreatedBy == undefined || res.CreatedBy == null || res.CreatedBy == "") {
                    vm.validMessage = "Domain Id is required";
                    return false;
                }
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "comment is required";
                    return false;
                }

                if (vm.validMessage == '') {
                    return true;
                }
            }        
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sDomainId = $window.sessionStorage.getItem("DomainId");
                if (sDomainId != null && sDomainId != undefined) {
                    //vm.GetVerticals();
                    vm.Verticals();
                    vm.GetBlockUnblockReasons();
                    vm.GetRequestInfo();
                    //vm.getAllCurrencies();
                    //vm.GetAllCounties();
                    //vm.GetPaymentTerms();
                    //vm.ITRFillingStaus();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }
            // end line
           
        }
    ]);

})();