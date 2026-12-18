(function () {

    angular.module('app').controller('VendorBUApprover', [
        '$scope', '$uibModal', '$filter', '$stateParams', '$state', 'VendorBUService', '$window',
        function ($scope, $uibModal, $filter, $stateParams, $state, api_service, $window) {
            var vm = this;         
            $scope.RequestId = $stateParams.portfolioId;
            var ObjectArray = {};
            ObjectArray.RequestId = $stateParams.portfolioId;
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

            var SearchArray = {};
            SearchArray.Category = "";
            SearchArray.VendorCode = "";
            SearchArray.PanNo = "";
            SearchArray.GSTN = "";
            SearchArray.CompanyCode = "";
            $scope.sDataSearch = SearchArray;

            $scope.lstVBUDet = [];
            $scope.lstVBUFiDet = [];
            console.log("$scope.RequestId :-", $scope.RequestId);
            $scope.lstVen = [];
            $scope.lstPan = [];
            $scope.lstGstn = [];
            $scope.searchcountmsg = "";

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
            vm.redirectToTask = function () {
                $state.go('Task/index');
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
                vm.SearchVendorDetails('Bind');
            }
            vm.IsSearchValidate = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;                
                if (res.Category == undefined || res.Category == null || res.Category == "") {
                    vm.validMessage = "Request Category is required";
                    return false;
                }
                if (vm.validMessage == '') {
                    return true;
                }
            }
            vm.SearchVendorDetails = function (type) {
                var lstVenObj = [];
                var lstPanObj = [];
                var lstGstObj = [];
                var totalsearchcount = 0;
                var returnsearchcount = 0;

                if (vm.IsSearchValidate()) {
                    if ($scope.sDataObject.VendorCode != "") {
                        $scope.lstVen = ($scope.sDataObject.VendorCode.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstVen.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstVen[i]
                            };
                            lstVenObj.push(sData);
                        }
                        totalsearchcount = $scope.lstVen.length;
                    }

                    if ($scope.sDataObject.PanNo != "") {
                        $scope.lstPan = ($scope.sDataObject.PanNo.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstPan.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstPan[i]
                            };
                            lstPanObj.push(sData);
                        }
                        totalsearchcount = $scope.lstPan.length;
                    }

                    if ($scope.sDataObject.GSTN != "") {
                        $scope.lstGstn = ($scope.sDataObject.GSTN.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstGstn.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstGstn[i]
                            };
                            lstGstObj.push(sData);
                        }
                        totalsearchcount = $scope.lstGstn.length;
                    }

                    console.log("lstVenObj 1:-", lstVenObj);

                    var _VBUModelSearch = $scope.sDataSearch;
                    _VBUModelSearch.Category = $scope.sDataObject.Category;
                    _VBUModelSearch.CompanyCode = $scope.sDataObject.CompanyCode;
                    _VBUModelSearch.lstVendorBUVen = lstVenObj;
                    _VBUModelSearch.lstVendorBUPan = lstPanObj;
                    _VBUModelSearch.lstVendorBUGst = lstGstObj;
                    console.log("aa", _VBUModelSearch);
                    api_service.getAllVendorDetails(_VBUModelSearch).success(function (data) {
                        //if (data.length > 0) {
                         if (type == 'Bind') {
                             $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                             returnsearchcount = $scope.lstVBUDet.length;
                             $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                        }

                        //}
                        //else {
                        //    toastr.warning('data not found.', 'Employee Self Services');
                        //}
                    })
                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services");
                }
            }
            vm.GetBlockUnblockReasons = function () {                
                api_service.GetBUReasons().success(function (data) {                    
;                    if (data.length > 0) {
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
               
                    api_service.GetBUVerticals(sDomainId,'YES').success(function (data) {
                        if (data.length > 0) {
                            $scope.VerticalTypes = data;
                        }                        
                    });
              
                api_service.GetBUSubVerticals(sDomainId,'YES').success(function (data) {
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
            $scope.FileFilter = function (type) {
                return function (item) {
                    return item.AttchDocName.includes(type);
                }
            };
            vm.DownloadAttach = function (attachId) {
                api_service.DownloadAttach(attachId);
            }
            vm.UpdateVender = function () {
                check = confirm("Are you sure to Approve this Request?")
                if (check) {
                    if (vm.isModelValid()) {
                        var _VBUModel = $scope.sDataObject;
                        _VBUModel.RequestCatergory = $scope.sDataObject.Category;
                        _VBUModel.Vertical = $scope.sDataObject.VerticalId;
                        _VBUModel.SubVertical = $scope.sDataObject.SubVertical;
                        _VBUModel.CreatedBy = $scope.sDataObject.CreatedBy;
                        _VBUModel.ReasonO = $scope.sDataObject.One;
                        _VBUModel.ReasonT = $scope.sDataObject.Two;
                        _VBUModel.ReasonTh = $scope.sDataObject.Three;
                        _VBUModel.ReasonF = $scope.sDataObject.Four;
                        _VBUModel.VendorCode = $scope.sDataObject.VendorCode;
                        _VBUModel.PanNo = $scope.sDataObject.PanNo;
                        _VBUModel.GSTN = $scope.sDataObject.GSTN;
                        _VBUModel.CompanyCode = $scope.sDataObject.CompanyCode;
                        _VBUModel.Comments = $scope.sDataObject.Comments;
                        _VBUModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                        _VBUModel.CurrentUserEmail = $window.sessionStorage.getItem("Email");
                        _VBUModel.ActionBy = $window.sessionStorage.getItem("DomainId");

                        console.log(_VBUModel);
                        api_service.UpdateVenderBU(_VBUModel).success(function (res) {
                            console.log("res", res);
                            if (res != null && res != undefined && res.IsSuccess == "success") {

                                toastr.success(res.sMessage, 'Employee Self Services');
                                vm.redirectToTask();
                            }
                            else {

                                if (res != null && res != undefined &&
                                    (res.IsSuccess == "fail" || res.IsSuccess == "error") &&
                                    res.sMessage != null && res.sMessage != undefined) {
                                    toastr.error('Request has been failed. ' + res.sMessage, 'Employee Self Services');
                                }
                                else {
                                    toastr.error('Request has been failed !', 'Employee Self Services');
                                }
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }
            vm.RejectVender = function () {
                check = confirm("Are you sure to Reject this Request?")
                if (check) {
                    var _VBUModel = $scope.sDataObject;
                    _VBUModel.RequestCatergory = $scope.sDataObject.Category;
                    _VBUModel.Vertical = $scope.sDataObject.VerticalId;
                    _VBUModel.SubVertical = $scope.sDataObject.SubVertical;
                    _VBUModel.CreatedBy = $scope.sDataObject.CreatedBy;
                    _VBUModel.ReasonO = $scope.sDataObject.One;
                    _VBUModel.ReasonT = $scope.sDataObject.Two;
                    _VBUModel.ReasonTh = $scope.sDataObject.Three;
                    _VBUModel.ReasonF = $scope.sDataObject.Four;
                    _VBUModel.ReasonFi = $scope.sDataObject.Five;
                    _VBUModel.VendorCode = $scope.sDataObject.VendorCode;
                    _VBUModel.PanNo = $scope.sDataObject.PanNo;
                    _VBUModel.GSTN = $scope.sDataObject.GSTN;
                    _VBUModel.CompanyCode = $scope.sDataObject.CompanyCode;
                    _VBUModel.Comments = $scope.sDataObject.Comments;
                    _VBUModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    _VBUModel.CurrentUserEmail = $window.sessionStorage.getItem("Email");
                    _VBUModel.ActionBy = $window.sessionStorage.getItem("DomainId");
                    if (vm.isModelValid()) {
                        console.log(_VBUModel);
                        api_service.RejectVender(_VBUModel).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                vm.redirectToTask();
                                toastr.success('request has been rejected.', 'Employee Self Services');
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }
            vm.SentBack = function () {
                check = confirm("Are you sure to Sent Back this Request for corrction?")
                if (check) {
                    var _VBUModel = $scope.sDataObject;
                    _VBUModel.RequestCatergory = $scope.sDataObject.Category;
                    _VBUModel.Vertical = $scope.sDataObject.VerticalId;
                    _VBUModel.SubVertical = $scope.sDataObject.SubVertical;
                    _VBUModel.CreatedBy = $scope.sDataObject.CreatedBy;
                    _VBUModel.ReasonO = $scope.sDataObject.One;
                    _VBUModel.ReasonT = $scope.sDataObject.Two;
                    _VBUModel.ReasonTh = $scope.sDataObject.Three;
                    _VBUModel.ReasonF = $scope.sDataObject.Four;
                    _VBUModel.ReasonFi = $scope.sDataObject.Five;
                    _VBUModel.VendorCode = $scope.sDataObject.VendorCode;
                    _VBUModel.PanNo = $scope.sDataObject.PanNo;
                    _VBUModel.GSTN = $scope.sDataObject.GSTN;
                    _VBUModel.CompanyCode = $scope.sDataObject.CompanyCode;
                    _VBUModel.Comments = $scope.sDataObject.Comments;
                    _VBUModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    _VBUModel.CurrentUserEmail = $window.sessionStorage.getItem("Email");
                    _VBUModel.ActionBy = $window.sessionStorage.getItem("DomainId");
                    if (vm.isModelValid()) {
                        console.log(_VBUModel);
                        api_service.SentBack(_VBUModel).success(function (res) {
                            if (res != null && res != undefined && res.IsSuccess == "success") {
                                vm.redirectToTask();
                                toastr.success('request has been sent back to initiator.', 'Employee Self Services');
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                sDomainId = $window.sessionStorage.getItem("DomainId");
                if (sDomainId != null && sDomainId != undefined) {
                    api_service.CheckVBU_CurrentStaus($scope.RequestId).success(function (res) {                   
                        if (res == 3) {
                            $window.location.href = "#/VendorBlock/NeedCorrection/" + $scope.RequestId;
                        }
                        else {
                            vm.Verticals();
                            vm.GetBlockUnblockReasons();                            
                            vm.GetRequestInfo();
                        }
                    });                                    
                }
                else {
                    
                    console.log("Invalid User Id..!");
                }
            }
            // end line
           
        }
    ]);

})();