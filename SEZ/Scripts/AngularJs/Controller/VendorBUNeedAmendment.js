(function () {
    angular.module('app').controller('VendorBUNeedAmendment', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'VendorBUService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {            
            $scope.RequestId = $stateParams.portfolioId;
            var vm = this;
            var ObjectArray = {};
            ObjectArray.ActionBy = $window.sessionStorage.getItem("DomainId");
            ObjectArray.VendorCode = "";
            ObjectArray.PanNo = "";
            ObjectArray.GSTN = "";
            ObjectArray.CompanyCode = "";
            ObjectArray.ReasonOne = "";
            ObjectArray.ReasonTwo = "";
            ObjectArray.ReasonThree = "";
            ObjectArray.ReasonFour = "";
            ObjectArray.ReasonFive = "";
            ObjectArray.Comments = "";
            $scope.sDataObject = ObjectArray;

            vm.AllCompanyCode = [{ coid: '1000', name: '1000' }, { coid: '1700', name: '1700' }, { coid: '2200', name: '2200' }, { coid: '3000', name: '3000' }];

            var SearchArray = {};
            SearchArray.Category = "";
            SearchArray.VendorCode = "";
            SearchArray.PanNo = "";
            SearchArray.GSTN = "";
            SearchArray.CompanyCode = "";

            $scope.sDataSearch = SearchArray;
            var SelectArray = {};
            SelectArray.All = false;
            SelectArray.Pay = false;
            $scope.sDataSelect = SelectArray;

            var ReasonsArray = {};
            ReasonsArray.One = false;
            ReasonsArray.Two = false;
            ReasonsArray.Three = false;
            ReasonsArray.Four = false;
            ReasonsArray.Five = false;
            ReasonsArray.VId = 0;
            $scope.sDataReasons = ReasonsArray;

            $scope.lstVBUDet = [];
            $scope.lstVBUFiDet = [];
            $scope.lstVBUPODet = [];
            $scope.lstVen = [];
            $scope.lstPan = [];
            $scope.lstGstn = [];
            $scope.searchcountmsg = "Search";
            var totalsearchcount = 0;
            var returnsearchcount = 0;

            vm.OpenuploadFileModel = function (fileCtlName) {
                vm.FileFor = fileCtlName;
                $("#fileUpload").val('');
                $("#FileUploadModel").modal('show');
            }
            $scope.VmFiles = [];
            vm.FileDetails = [];
            vm.UploadFile = function () {
                if (vm.FileDetails.length == 0) {
                    if ($scope.files != undefined) {
                        if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                        {
                            var temp = {};
                            temp[vm.FileFor] = $scope.files[0];
                            $scope.VmFiles.push(temp);
                            var addFileObj = {};
                            addFileObj.FileName = $scope.files[0].name;
                            addFileObj.FileFor = vm.FileFor;
                            vm.FileDetails.push(addFileObj);
                            console.log($scope.VmFiles);
                            //vm.resetFile();
                        }
                        else {
                            toastr.error('File Size Should Be Less Than 5 MB', 'Employee Self Services');
                        }
                    }
                    else {
                        toastr.error('Please Select Document', 'Employee Self Services');
                    }
                }
                else {
                    toastr.error('Attachment Already Exists..!!', 'Employee Self Services');
                }
            }

            vm.resetFile = function () {
                $("#fileUpload").val('');
            }

            vm.removeUploadFile = function ($index) {
                vm.FileDetails.splice($index, 1);
                $scope.VmFiles.splice($index, 1);
            }
            vm.DownloadAttach = function (attachId) {
                api_service.DownloadAttach(attachId);
            }
            $scope.FileFilter = function (type) {
                return function (item) {
                    return item.AttchDocName.includes(type);
                }
            };
            vm.isModelValid = function () {
                vm.validMessage = '';
                var res = $scope.sDataObject;
                var ress = $scope.sDataSearch;
                var resr = $scope.sDataReasons;
                if (ress.Category == undefined || ress.Category == null || ress.Category == "") {
                    vm.validMessage = "Category is required";
                    return false;
                }
                if (res.CreatedBy == undefined || res.CreatedBy == null || res.CreatedBy == "") {
                    vm.validMessage = "Domain Id is required";
                    return false;
                }
                if ($scope.sDataObject.VerticalId == 0) {
                    vm.validMessage = "Vertical is required";
                    return false;
                }
                if ($scope.sDataObject.VerticalId == 9 && $scope.sDataObject.SubVertical == 0) {
                    vm.validMessage = "Sub Vertical is required";
                    return false;
                }
               
                if ($scope.lstVBUDet == undefined || $scope.lstVBUDet == null || $scope.lstVBUDet == "") {
                    vm.validMessage = "please search details for block or unblock";
                    return false;
                }
                if ($scope.lstVBUDet.length > 0) {
                    var checkdata = false;
                    for (var i = 0; i <= $scope.lstVBUDet.length - 1; i++) {
                        var checkd = $scope.lstVBUDet[i].IsSelected;
                        if (checkd == true) {
                            checkdata = checkd;
                        }
                    }
                    if (checkdata == false) {
                        vm.validMessage = "please select vendors for block or unblock";
                        return false;
                    }
                }
                if ($scope.lstVBUDet.length >= 25) {
                    vm.validMessage = "please add only max 25 vendors for block or unblock";
                    return false;
                }
                if ($scope.Approvers == undefined || $scope.Approvers == null || $scope.Approvers == "") {
                    vm.validMessage = "Approvers not available please select Vertical or Subvertical";
                    return false;
                }
                //if ($scope.lstVBUPODet.length == 0) {
                //    vm.validMessage = "Purchase Org not available";
                //    return false;
                //}
                if (res.Comments == undefined || res.Comments == null || res.Comments == "") {
                    vm.validMessage = "comment is required";
                    return false;
                }
               
                var reasonvalid = false;
                if (resr.One == true) {
                    reasonvalid = true;
                }
                else if (resr.Two == true) {
                    reasonvalid = true;
                }
                else if (resr.Three == true) {
                    reasonvalid = true;
                }
                else if (resr.Four == true) {
                    reasonvalid = true;
                }
                else if (resr.Five == true) {
                    reasonvalid = true;
                }
                if (reasonvalid == false) {
                    vm.validMessage = "Please select any one Reason";
                    return false;
                }

                if (vm.validMessage == '') {
                    return true;
                }
            }

            vm.SubmitRequest = function () {
                check = confirm("Are you sure to Resubmit this Request?")
                if (check) {
                    if (vm.isModelValid()) {
                        var _VBUModel = $scope.sDataObject;
                        _VBUModel.RequestCatergory = $scope.sDataSearch.Category;
                        _VBUModel.Vertical = $scope.sDataObject.VerticalId;
                        _VBUModel.SubVertical = $scope.sDataObject.SubVerticalId;
                        _VBUModel.ActionBy = $scope.sDataObject.ActionBy;
                        _VBUModel.ReasonO = $scope.sDataReasons.One;
                        _VBUModel.ReasonT = $scope.sDataReasons.Two;
                        _VBUModel.ReasonTh = $scope.sDataReasons.Three;
                        _VBUModel.ReasonF = $scope.sDataReasons.Four;
                        _VBUModel.ReasonFi = $scope.sDataReasons.Five;
                        _VBUModel.VendorCode = $scope.sDataSearch.VendorCode;
                        _VBUModel.PanNo = $scope.sDataSearch.PanNo;
                        _VBUModel.GSTN = $scope.sDataSearch.GSTN;
                        _VBUModel.CompanyCode = $scope.sDataSearch.CompanyCode;
                        _VBUModel.ReasonOne = $scope.sDataReasons.One;
                        _VBUModel.ReasonTwo = $scope.sDataReasons.Two;
                        _VBUModel.ReasonThree = $scope.sDataReasons.Three;
                        _VBUModel.ReasonFour = $scope.sDataReasons.Four;
                        _VBUModel.ReasonFive = $scope.sDataReasons.Five;
                        _VBUModel.Comments = $scope.sDataObject.Comments;
                        _VBUModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                        _VBUModel.CurrentUserEmail = $window.sessionStorage.getItem("Email");

                        _VBUModel.lstVendorBUDetails = $scope.lstVBUDet;
                        _VBUModel.lstVendorBUApproversDetails = $scope.Approvers;
                        _VBUModel.lstVendorBUPurOrgCodeDetails = $scope.lstVBUPODet;
                        api_service.NeedAmendmentRequest(_VBUModel).success(function (data) {
                            console.log(_VBUModel)
                            console.log(data)

                            if (data != null && data != undefined && data.IsSuccess == "success") {
                                if (!(data.RequestId == null || data.RequestId == undefined)) {
                                    var fd = new FormData();
                                    fd.append("RequestId", data.RequestId);
                                    fd.append("DomainId", $window.sessionStorage.getItem("DomainId"));
                                    angular.forEach($scope.VmFiles, function (item) {
                                        angular.forEach(item, function (x, y) {
                                            fd.append(y, x);
                                        });
                                    });
                                    api_service.UploadDocuments(fd).success(function (data) {
                                        console.log(data);
                                        if (data.IsSuccess == "success") {
                                            vm.redirectToInstance();
                                            toastr.success('Request has been done successfully.', 'Employee Self Services');
                                            $scope.sDataObject = {};
                                            $scope.lstVBUDet = [];
                                            $scope.Approvers = [];
                                            vm.ClearData();
                                        } else {
                                            toastr.error('Error occuured during file uploading.', 'Employee Self Services');
                                        }
                                    });
                                }

                                //toastr.success('Request has been done successfully.', 'Employee Self Services');
                                //$scope.sDataObject = {};
                                //$scope.lstVBUDet = [];
                                //$scope.Approvers = [];
                                //vm.ClearData();
                            }
                            else {
                                toastr.error('Error Occure during the Request creation, Please try again.', 'Employee Self Services');
                            }
                        });
                    } else {
                        toastr.warning(vm.validMessage, "Employee Self Services")
                    }
                }
            }
            vm.ClearData = function () {

                $scope.sDataObject.ActionBy = $window.sessionStorage.getItem("DomainId");
                $scope.sDataObject.VendorCode = "";
                $scope.sDataObject.PanNo = "";
                $scope.sDataObject.GSTN = "";
                $scope.sDataObject.CompanyCode = "";
                $scope.sDataObject.ReasonOne = "";
                $scope.sDataObject.ReasonTwo = "";
                $scope.sDataObject.ReasonThree = "";
                $scope.sDataObject.ReasonFour = "";
                $scope.sDataObject.ReasonFive = "";
                $scope.sDataObject.Comments = "";
                $scope.sDataSearch.VendorCode = "";
                $scope.sDataSearch.PanNo = "";
                $scope.sDataSearch.GSTN = "";
                $scope.sDataSearch.CompanyCode = "";
                $scope.lstVBUDet = [];
                $scope.lstVBUFiDet = [];
            }
            vm.redirectToInstance = function () {
                $state.go('Instance/index');
            }
            vm.IsSearchValidate = function () {
                vm.validMessage = '';
                var res = $scope.sDataSearch;
                var ress = $scope.sDataObject;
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
                var lblVPG = '';
                var reasonid = 0;                

                if (vm.IsSearchValidate()) {

                    var resr = $scope.sDataReasons;
                    if (resr.One == true) {
                        reasonid = 1;
                    }
                    else if (resr.Two == true) {
                        reasonid = 2;
                    }
                    else if (resr.Three == true) {
                        reasonid = 3;
                    }
                    else if (resr.Four == true) {
                        reasonid = 4;
                    }
                    else if (resr.Five == true) {
                        reasonid = 5;
                    }

                    if ($scope.sDataSearch.VendorCode != "") {
                        $scope.lstVen = ($scope.sDataSearch.VendorCode.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstVen.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstVen[i]
                            };
                            lstVenObj.push(sData);
                        }
                        lblVPG = 'VendorCode';
                        totalsearchcount = $scope.lstVen.length;
                    }

                    if ($scope.sDataSearch.PanNo != "") {
                        $scope.lstPan = ($scope.sDataSearch.PanNo.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstPan.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstPan[i]
                            };
                            lstPanObj.push(sData);
                        }
                        lblVPG = 'PanNo';
                        totalsearchcount = $scope.lstPan.length;
                    }

                    if ($scope.sDataSearch.GSTN != "") {
                        $scope.lstGstn = ($scope.sDataSearch.GSTN.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstGstn.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstGstn[i]
                            };
                            lstGstObj.push(sData);
                        }
                        lblVPG = 'GSTN';
                        totalsearchcount = $scope.lstGstn.length;
                    }

                    console.log("lstVenObj 1:-", lstVenObj);

                    var _VBUModelSearch = $scope.sDataSearch;
                    _VBUModelSearch.Category = $scope.sDataSearch.Category;
                    _VBUModelSearch.CompanyCode = $scope.sDataSearch.CompanyCode;
                    _VBUModelSearch.lblVPG = lblVPG + '-' + reasonid;

                    console.log("lblVPG", _VBUModelSearch.lblVPG);

                    _VBUModelSearch.lstVendorBUVen = lstVenObj;
                    _VBUModelSearch.lstVendorBUPan = lstPanObj;
                    _VBUModelSearch.lstVendorBUGst = lstGstObj;
                    console.log("aa", _VBUModelSearch);

                    if ($scope.sDataSearch.Category == 'Unblock') {

                        api_service.getAllVendorDetailsByReason(_VBUModelSearch).success(function (data) {
                            console.log("existvendors", data);
                            if (data.length > 0) {
                                if (lblVPG == 'VendorCode') {
                                    _VBUModelSearch.lstVendorBUVen = data;
                                }
                                else if (lblVPG == 'PanNo') {
                                    _VBUModelSearch.lstVendorBUPan = data;
                                }
                                else if (lblVPG == 'GSTN') {
                                    _VBUModelSearch.lstVendorBUGst = data;
                                }
                                api_service.getAllVendorDetails(_VBUModelSearch).success(function (data) {
                                    //if (data.length > 0) {
                                    $scope.lstVBUDet = data.lstVendorBUDetails;
                                    $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                                    $scope.lstVBUPODet = data.lstVendorBUPurOrgCodeDetails;
                                    returnsearchcount = $scope.lstVBUDet.length;
                                    $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                                    //}
                                    //else {
                                    //    toastr.warning('data not found.', 'Employee Self Services');
                                    //}
                                })
                            }
                            else {
                                toastr.warning('data not found.', 'Employee Self Services');
                                $scope.lstVBUDet = [];
                                $scope.lstVBUFiDet = [];
                                $scope.lstVBUPODet = [];
                                $scope.searchcountmsg = "Total Search 0 out of " + totalsearchcount;
                                //api_service.getAllVendorDetails(_VBUModelSearch).success(function (data) {
                                //    //if (data.length > 0) {
                                //    $scope.lstVBUDet = data.lstVendorBUDetails;
                                //    $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                                //    $scope.lstVBUPODet = data.lstVendorBUPurOrgCodeDetails;
                                //    //}
                                //    //else {
                                //    //    toastr.warning('data not found.', 'Employee Self Services');
                                //    //}
                                //})
                            }
                        })
                    }
                    else {
                    api_service.getAllVendorDetails(_VBUModelSearch).success(function (data) {
                        //if (data.length > 0) {
                        if (type == 'Search') {
                            $scope.lstVBUDet = data.lstVendorBUDetails;
                            $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                            $scope.lstVBUPODet = data.lstVendorBUPurOrgCodeDetails;
                            returnsearchcount = $scope.lstVBUDet.length;
                            $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                        }
                        else if (type == 'Bind') {
                            $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                            returnsearchcount = $scope.lstVBUDet.length;
                            $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                        }

                        //}
                        //else {
                        //    toastr.warning('data not found.', 'Employee Self Services');
                        //}
                    })
                }


                } else {
                    toastr.warning(vm.validMessage, "Employee Self Services");
                }
            }
            vm.BindSearchVendorDetails = function (type) {
                var lstVenObj = [];
                var lstPanObj = [];
                var lstGstObj = [];
                

                if (vm.IsSearchValidate()) {                   

                    if ($scope.sDataSearch.VendorCode != "") {
                        $scope.lstVen = ($scope.sDataSearch.VendorCode.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstVen.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstVen[i]
                            };
                            lstVenObj.push(sData);
                        }
                        totalsearchcount = $scope.lstVen.length;
                    }

                    if ($scope.sDataSearch.PanNo != "") {
                        $scope.lstPan = ($scope.sDataSearch.PanNo.replace(/\n/g, ",")).split(',');
                        for (var i = 0; i <= $scope.lstPan.length - 1; i++) {
                            var sData = {
                                Name: $scope.lstPan[i]
                            };
                            lstPanObj.push(sData);
                        }
                        totalsearchcount = $scope.lstPan.length;
                    }

                    if ($scope.sDataSearch.GSTN != "") {
                        $scope.lstGstn = ($scope.sDataSearch.GSTN.replace(/\n/g, ",")).split(',');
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
                    _VBUModelSearch.Category = $scope.sDataSearch.Category;
                    _VBUModelSearch.CompanyCode = $scope.sDataSearch.CompanyCode;                                 

                    _VBUModelSearch.lstVendorBUVen = lstVenObj;
                    _VBUModelSearch.lstVendorBUPan = lstPanObj;
                    _VBUModelSearch.lstVendorBUGst = lstGstObj;
                    console.log("aa", _VBUModelSearch);
                   
                        api_service.getAllVendorDetails(_VBUModelSearch).success(function (data) {
                            //if (data.length > 0) {
                            if (type == 'Search') {
                                $scope.lstVBUDet = data.lstVendorBUDetails;
                                $scope.lstVBUFiDet = data.lstVendorBUFiltDetails;
                                $scope.lstVBUPODet = data.lstVendorBUPurOrgCodeDetails;
                                returnsearchcount = $scope.lstVBUDet.length;
                                $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                            }
                            else if (type == 'Bind') {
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
            vm.BindGetApproversDetails = function (sDRs) {
                var classificationType = $scope.sDataSearch.Category;
                if (sDRs == 'One') {
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;
                    $scope.sDataReasons.Five = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Two') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;
                    $scope.sDataReasons.Five = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Three') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Four = false;
                    $scope.sDataReasons.Five = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }

                } else if (sDRs == 'Four') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Five = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Five') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;

                }               
                if (classificationType == 'Unblock' && $scope.sDataReasons.VId != 0) {
                    //if (vm.IsSearchValidate()) {
                    api_service.getAllApproversDetails($scope.sDataReasons).success(function (data) {
                        if (data.length > 0) {
                            $scope.Approvers = data;
                        }
                        else {
                            toastr.warning('data not found.', 'Employee Self Services');
                        }
                    })
                    //} else {
                    //    toastr.warning(vm.validMessage, "Employee Self Services");
                    //}
                }
                else if (classificationType == 'Block' && $scope.sDataReasons.VId != 0) {
                    api_service.getAllApproversDetailsForBlock($scope.sDataReasons).success(function (data) {
                        if (data.length > 0) {

                            $scope.Approvers = data;
                        }
                        else {
                            toastr.warning('data not found.', 'Employee Self Services');
                        }
                    })
                }
            }
            vm.GetApproversDetails = function (sDRs) {
                var classificationType = $scope.sDataSearch.Category;
                if (sDRs == 'One') {
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Two') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Three') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Four = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }

                } else if (sDRs == 'Four') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    if (classificationType == 'Unblock') {
                        $scope.sDataReasons.Five = false;
                    }
                }
                else if (sDRs == 'Five') {
                    $scope.sDataReasons.One = false;
                    $scope.sDataReasons.Two = false;
                    $scope.sDataReasons.Three = false;
                    $scope.sDataReasons.Four = false;

                }
                vm.SearchVendorDetails('Search');
                if (classificationType == 'Unblock' && $scope.sDataReasons.VId != 0) {
                    //if (vm.IsSearchValidate()) {
                    api_service.getAllApproversDetails($scope.sDataReasons).success(function (data) {
                        if (data.length > 0) {
                            $scope.Approvers = data;
                        }
                        else {
                            toastr.warning('data not found.', 'Employee Self Services');
                        }
                    })
                    //} else {
                    //    toastr.warning(vm.validMessage, "Employee Self Services");
                    //}
                }
                else if (classificationType == 'Block' && $scope.sDataReasons.VId != 0) {
                    api_service.getAllApproversDetailsForBlock($scope.sDataReasons).success(function (data) {
                        if (data.length > 0) {

                            $scope.Approvers = data;
                        }
                        else {
                            toastr.warning('data not found.', 'Employee Self Services');
                        }
                    })
                }
            }
            vm.HideShowRequestApproval = function () {
                var classificationType = $scope.sDataSearch.Category;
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

            vm.onChangeVertical = function (VerticalId) {
                if (VerticalId == 9) {
                    $("#subvert").removeClass('hidden');
                }
                else {
                    $("#subvert").addClass('hidden');
                }
                var sDomainId = $window.sessionStorage.getItem("DomainId");
                api_service.GetBUSubVerticals(sDomainId,'NO').success(function (data) {
                    if (data.length > 0) {
                        $scope.SubVertical = data;
                    }                    
                });
                if (VerticalId != 9) {
                    api_service.GetBUApprovarsByVerticals(VerticalId).success(function (data) {
                        if (data.length > 0) {
                            $scope.Approvers = data;
                            $scope.sDataReasons.VId = VerticalId;
                        }
                        else {
                            toastr.warning('Approvers not found.', 'Employee Self Services');
                        }
                    });
                } else {
                    $scope.Approvers = "";
                }
                console.log('Approvers');
                console.log($scope.Approvers);
                $scope.sDataReasons.One = false;
                $scope.sDataReasons.Two = false;
                $scope.sDataReasons.Three = false;
                $scope.sDataReasons.Four = false;
                if ($scope.sDataSearch.Category == 'Unblock') {
                    $scope.sDataReasons.Five = false;
                }
            }
            vm.onChangeSubVertical = function (VerticalId) {
                api_service.GetBUApprovarsByVerticals(VerticalId).success(function (data) {
                    if (data.length > 0) {
                        $scope.Approvers = data;
                        $scope.sDataReasons.VId = VerticalId;
                    }
                    else {
                        $scope.Approvers = "";
                    }
                });
                $scope.sDataReasons.One = false;
                $scope.sDataReasons.Two = false;
                $scope.sDataReasons.Three = false;
                $scope.sDataReasons.Four = false;
                $scope.sDataReasons.Five = false;
            }

            vm.GetBlockUnblockVerticals = function (sDomainId) {
                api_service.GetBUVerticals(sDomainId,'NO').success(function (data) {
                    if (data.length > 0) {
                        $scope.VerticalTypes = data;
                    }
                    else {
                        toastr.warning('You have not access to create Vendor Block or Unblock request.', 'Employee Self Services');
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
            vm.GetRequestInfo = function () {

                api_service.GetVendrorBURequest($scope.RequestId).success(function (data) {
                    console.log(data);
                    if (data.IsSuccess === "success") {
                        $scope.sDataObject.RequestId = $scope.RequestId;
                        $scope.sDataSearch.Category = data.RequestCatergory;
                        $scope.sDataObject.VerticalId = data.Vertical;                       
                        if ($scope.sDataObject.VerticalId == 9) {
                            $("#subvert").removeClass('hidden');
                        }
                        else {
                            $("#subvert").addClass('hidden');
                        }
                        vm.onChangeVertical($scope.sDataObject.VerticalId);
                        $scope.sDataReasons.VId = data.Vertical;
                        $scope.sDataObject.SubVerticalId = data.SubVertical;
                        if ($scope.sDataObject.VerticalId == 9 && $scope.sDataObject.SubVerticalId != 0) {
                            $scope.sDataReasons.VId = data.SubVertical;
                        }
                        
                        $scope.sDataReasons.One = data.ReasonO;
                        $scope.sDataReasons.Two = data.ReasonT;
                        $scope.sDataReasons.Three = data.ReasonTh;
                        $scope.sDataReasons.Four = data.ReasonF;
                        $scope.sDataReasons.Five = data.ReasonFi;

                        var checkreason = "";
                        if ($scope.sDataReasons.One == true) {
                            checkreason = "One";
                        }
                        else if ($scope.sDataReasons.Two == true) {
                            checkreason = "Two";
                        }
                        else if ($scope.sDataReasons.Three == true) {
                            checkreason = "Three";
                        }
                        else if ($scope.sDataReasons.Four == true) {
                            checkreason = "Four";
                        }
                        else if ($scope.sDataReasons.Four == true) {
                            checkreason = "Five";
                        }
                        vm.BindGetApproversDetails(checkreason);

                        $scope.sDataObject.CreatedBy = data.CreatedBy;
                        $scope.sDataSearch.VendorCode = data.VendorCode;
                        $scope.sDataSearch.PanNo = data.PanNo;
                        $scope.sDataSearch.GSTN = data.GSTN;
                        $scope.sDataSearch.CompanyCode = data.CompanyCode;
                        $scope.sDataObject.Comments = "";
                        $scope.sDataObject.StatusId = data.StatusId;                     

                        
                        $scope.lstVBUDet = data.lstVendorBUDetails;
                        $scope.Approvers = data.lstVendorBUApproversDetails;
                        $scope.lstVBUPODet = data.lstVendorBUPurOrgCodeDetails;
                        returnsearchcount = $scope.lstVBUDet.length;
                        $scope.searchcountmsg = "Total Search " + returnsearchcount + " out of " + totalsearchcount;
                        vm.loadDependency();
                    }
                    else {
                        toastr.warning(data.sMessage, 'Employee Self Services');
                    }
                });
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
                vm.BindSearchVendorDetails('Bind');
            }
            // Load Form Data
            if (typeof (Storage) !== "undefined") {
                sDomainId = $window.sessionStorage.getItem("DomainId");
                if (sDomainId != null && sDomainId != undefined) {
                    vm.GetBlockUnblockVerticals(sDomainId);
                    vm.GetBlockUnblockReasons();
                    vm.GetRequestInfo();
                }
                else {
                    console.log("Invalid User Id..!");
                }
            }
            //// end line

            vm.CodePaste = function (Input) {
                if (Input == "VendorCode") {
                    $scope.sDataSearch.PanNo = "";
                    $scope.sDataSearch.GSTN = "";
                    $scope.lstVBUDet = null;
                    $scope.lstVBUFiDet = null;
                    $scope.lstVBUPODet = null;
                }
                else if (Input == "PanNo") {
                    $scope.sDataSearch.VendorCode = "";
                    $scope.sDataSearch.GSTN = "";
                    $scope.lstVBUDet = null;
                    $scope.lstVBUFiDet = null;
                    $scope.lstVBUPODet = null;
                }
                else if (Input == "GSTN") {
                    $scope.sDataSearch.PanNo = "";
                    $scope.sDataSearch.VendorCode = "";
                    $scope.lstVBUDet = null;
                    $scope.lstVBUFiDet = null;
                    $scope.lstVBUPODet = null;
                }
            }
            vm.SelectRowAll = function (sValue) {

                if (sValue != null && sValue != undefined) {
                    if (sValue.BlockForAll != null && sValue.BlockForAll != undefined && sValue.BlockForAll == true) {
                        sValue.IsSelected = true;
                    } else {
                        if (sValue.BlockForPayment == true) {
                            sValue.IsSelected = true;
                        }
                        else {
                            sValue.IsSelected = false;
                        }
                    }
                }
            }
            vm.SelectRowPay = function (sValue) {

                if (sValue != null && sValue != undefined) {
                    if (sValue.BlockForPayment != null && sValue.BlockForPayment != undefined && sValue.BlockForPayment == true) {
                        sValue.IsSelected = true;
                    } else {
                        if (sValue.BlockForAll == true) {
                            sValue.IsSelected = true;
                        }
                        else {
                            sValue.IsSelected = false;
                        }
                    }
                }
            }
            vm.SelectBAll = function (sDataSelect) {
                if (sDataSelect != null && sDataSelect != undefined) {
                    if (sDataSelect.All != null && sDataSelect.All != undefined && sDataSelect.All == true) {
                        angular.forEach($scope.lstVBUDet, function (v) {
                            v.BlockForAll = true;
                            v.IsSelected = true;
                        });
                    }
                    else {
                        angular.forEach($scope.lstVBUDet, function (v) {
                            if (v.BlockForAllO == true) {
                                v.BlockForAll = true;
                            }
                            else {
                                v.BlockForAll = false;
                            }
                            if (sDataSelect.Pay==true) {
                                v.IsSelected = true;
                            }
                            else {
                                v.IsSelected = false;
                            }

                        });
                    }
                }
            }

            vm.SelectBPay = function (sDataSelect) {
                if (sDataSelect != null && sDataSelect != undefined) {
                    if (sDataSelect.Pay != null && sDataSelect.Pay != undefined && sDataSelect.Pay == true) {
                        angular.forEach($scope.lstVBUDet, function (v) {
                            v.BlockForPayment = true;
                            v.IsSelected = true;
                        });
                    }
                    else {
                        angular.forEach($scope.lstVBUDet, function (v) {
                            if (v.BlockForPaymentO == true) {
                                v.BlockForPayment = true;
                            }
                            else {
                                v.BlockForPayment = false;
                            }

                            if (sDataSelect.All == true) {
                                v.IsSelected = true;
                            }
                            else {
                                v.IsSelected = false;
                            }

                        });
                    }
                }
            }
        }

    ]);
})();