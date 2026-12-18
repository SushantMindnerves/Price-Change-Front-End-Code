(function () {
    
    angular.module('app').controller('MBDDeclaration', ['$scope', '$uibModal', '$filter', '$state','$stateParams', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, api_service, $window) {
            var mbd = this;
            mbd.MBDDeclarationDetails = {};
            mbd.AttachmentArray = [];
            $scope.sDataObject = {};
           
            mbd.CraneGroup = [{ id: 'Main Crane', name: 'Main Crane' }, { id: 'Support Crane', name: 'Support Crane' }, { id: 'Puller', name: 'Puller' }, { id: 'Hydra', name: 'Hydra' }, { id: 'Other', name: 'Other' }];
            mbd.CraneType = [{ id: 'Crawler', name: 'Crawler' }, { id: 'Tyre Mounted', name: 'Tyre Mounted' }, { id: 'Other', name: 'Other' }];

            mbd.ClassificationList = [{ value: 'Breakdown', name: 'Breakdown' }, { value: 'Proactive', name: 'Proactive' }, { value: 'CV', name: 'CV' }];
            mbd.ComponentTypeList = [{ value: 'Electrical', name: 'Electrical' }, { value: 'Mechanical', name: 'Mechanical' }, { value: 'Blades', name: 'Blades' }];
            mbd.RestorationList = [{ value: 'Manual', name: 'Manual' }, { value: 'Crane', name: 'Crane' }]


            mbd.GetStateList = function () {
                api_service.getStateList($window.sessionStorage.getItem('DomainId').replace('.','')).success(function (data) {
                    if (data.length > 0) {
                        $scope.State = data;
                    }
                    else {
                        toastr.warning('no record found', 'MBD');
                    }
                })
            }

            mbd.GetAeraList = function (stateCode) {
                api_service.getAeraList(stateCode).success(function (data) {
                    if (data.length > 0) {
                        $scope.AreaList = data;
                    }
                    else {
                        toastr.warning('no record found', 'MBD');
                    }
                })
            }


            mbd.GetSiteList = function (areaCode) {
                api_service.getSiteList(areaCode).success(function (data) {
                    if (data.length > 0) {
                        $scope.SiteList = data;
                    }
                    else {
                        toastr.warning('no record found', 'MBD');
                    }
                })
            };

            mbd.GetFunLocList = function (siteCode) {
                api_service.getFunLocList(siteCode).success(function (data) {
                    if (data.length > 0) {
                        $scope.LocationList = data;
                    }
                    else {
                        toastr.warning('no record found', 'MBD');
                    }
                })
            };

            mbd.GetFunLocData = function (functionalLocation) {
                api_service.GetFunLocData(functionalLocation).success(function (data) {
                    console.log(data);
                    $scope.sDataObject.wtgModel = data.wtgModel;
                    $scope.sDataObject.wtgMake = data.wtgMake;
                    $scope.sDataObject.wtgCapacity = data.wtgCapacity;
                    $scope.sDataObject.wtgCustomerName = data.wtgCustomerName;
                    $scope.sDataObject.wtgTypeofTower = data.wtgTypeofTower;
                    $scope.sDataObject.wtgDOC = data.wtgDOC;
                })
            };


            mbd.GetComponentFail = function (ComponentType) {
                mbd.ComponentFailList = [];
                $scope.sDataObject.ComponentFail = '';
                if (ComponentType == "Electrical")
                {
                    mbd.ComponentFailList = [{ value: 'Generator', name: 'Generator' }];
                }
                else if (ComponentType == "Mechanical") {
                    mbd.ComponentFailList = [  
                                                { value: 'Coupling', name: 'Coupling' },
                                                { value: 'Gearbox', name: 'Gearbox' },
                                                { value: 'Main Bearing', name: 'Main Bearing' },
                                                { value: 'Nacelle', name: 'Nacelle' },
                                                { value: 'Hub & Nose cone', name: 'Hub & Nose cone' },
                                                { value: 'Single Slewring', name: 'Single Slewring' },
                                                { value: 'All Slewrings', name: 'All Slewrings' },
                                                { value: 'Foundation', name: 'Foundation' },
                                                { value: 'Tower', name: 'Tower' },
                                                { value: 'WTG', name: 'WTG' }
                    ];
                }
                else {
                    mbd.ComponentFailList = [{ value: 'One Blade', name: 'One Blade' }, { value: 'Two Blade', name: 'Two Blade' }, { value: 'Three Blade', name: 'Three Blade' }
                    ];
                }
                console.log(mbd.ComponentFailList);
            }

            $scope.files = [];

            mbd.UploadFiles = function (files) {
                $scope.files = files;
            };
           
         
            mbd.submitMBDeclaration = function (buttonType) {
                if (mbd.validateValue()) {
                    var formData = new FormData();
                    if ($scope.files.length > 0)
                    {
                        for (var i = 0; i < $scope.files.length; i++) {
                            formData.append("files[" + i + "]", $scope.files[i]);
                        }
                    }
                    var MBDDeclarationDetails = {
                        buttonType:buttonType,
                        mbd_ID:$scope.sDataObject.MBD_ID,
                        stateCode: $scope.sDataObject.stateCode,
                        areaCode:$scope.sDataObject.areaCode,
                        siteCode:$scope.sDataObject.siteCode,
                        functionalLocation:$scope.sDataObject.functionalLocation,
                        wtgModel: $scope.sDataObject.wtgModel,
                        wtgMake:$scope.sDataObject.wtgMake,
                        wtgCapacity: $scope.sDataObject.wtgCapacity,
                        wtgCustomerName:$scope.sDataObject.wtgCustomerName,
                        wtgTypeofTower:$scope.sDataObject.wtgTypeofTower,
                        wtgDOC:$scope.sDataObject.wtgDOC,
                        dateofbreakdown:$scope.sDataObject.dateofbreakdown == undefined ? "" : $scope.sDataObject.dateofbreakdown,//formatDate($scope.sDataObject.dateofbreakdown);
                        ComponentType:$scope.sDataObject.ComponentType,
                        ComponentFail:$scope.sDataObject.ComponentFail,
                        ClassificationType: $scope.sDataObject.ClassificationType,
                        failureReason:$scope.sDataObject.failureReason,
                        RestorationType: $scope.sDataObject.RestorationType,
                        planneddateofrestart: $scope.sDataObject.planneddateofrestart == undefined ? "" : $scope.sDataObject.planneddateofrestart,//formatDate($scope.sDataObject.planneddateofrestart);
                        actualdateofrestart:$scope.sDataObject.actualdateofrestart == undefined ? "" : $scope.sDataObject.actualdateofrestart,//formatDate($scope.sDataObject.actualdateofrestart);
                        confirmationType:$scope.sDataObject.confirmationType,
                        mbdRemark:$scope.sDataObject.mbdRemark,
                        createdBy:$window.sessionStorage.getItem('DomainId'),

                    //mbd.MBDDeclarationDetails["mbd_ID"] = $scope.sDataObject.MBD_ID;
                    //mbd.MBDDeclarationDetails["stateCode"] = $scope.sDataObject.stateCode;
                    //mbd.MBDDeclarationDetails["areaCode"] = $scope.sDataObject.areaCode;
                    //mbd.MBDDeclarationDetails["siteCode"] = $scope.sDataObject.siteCode;
                    //mbd.MBDDeclarationDetails["functionalLocation"] = $scope.sDataObject.functionalLocation;
                    //mbd.MBDDeclarationDetails["wtgModel"] = $scope.sDataObject.wtgModel;
                    //mbd.MBDDeclarationDetails["wtgMake"] = $scope.sDataObject.wtgMake;
                    //mbd.MBDDeclarationDetails["wtgCapacity"] = $scope.sDataObject.wtgCapacity;
                    //mbd.MBDDeclarationDetails["wtgCustomerName"] = $scope.sDataObject.wtgCustomerName;
                    //mbd.MBDDeclarationDetails["wtgTypeofTower"] = $scope.sDataObject.wtgTypeofTower;
                    //mbd.MBDDeclarationDetails["wtgDOC"] = $scope.sDataObject.wtgDOC;
                    //mbd.MBDDeclarationDetails["dateofbreakdown"] = $scope.sDataObject.dateofbreakdown == undefined ? "" : $scope.sDataObject.dateofbreakdown;//formatDate($scope.sDataObject.dateofbreakdown);
                    //mbd.MBDDeclarationDetails["ComponentType"] = $scope.sDataObject.ComponentType;
                    //mbd.MBDDeclarationDetails["ComponentFail"] = $scope.sDataObject.ComponentFail;
                    //mbd.MBDDeclarationDetails["ClassificationType"] = $scope.sDataObject.ClassificationType;
                    //mbd.MBDDeclarationDetails["failureReason"] = $scope.sDataObject.failureReason;
                    //mbd.MBDDeclarationDetails["RestorationType"] = $scope.sDataObject.RestorationType;
                    //mbd.MBDDeclarationDetails["planneddateofrestart"] = $scope.sDataObject.planneddateofrestart == undefined ? "" : $scope.sDataObject.planneddateofrestart;//formatDate($scope.sDataObject.planneddateofrestart);
                    //mbd.MBDDeclarationDetails["actualdateofrestart"] = $scope.sDataObject.actualdateofrestart == undefined ? "" : $scope.sDataObject.actualdateofrestart;//formatDate($scope.sDataObject.actualdateofrestart);
                    //mbd.MBDDeclarationDetails["confirmationType"] = $scope.sDataObject.confirmationType;
                    //mbd.MBDDeclarationDetails["mbdRemark"] = $scope.sDataObject.mbdRemark;
                    //mbd.MBDDeclarationDetails["createdBy"] = $window.sessionStorage.getItem('DomainId');
                }

                    formData.append("MBDDeclarationDetails", JSON.stringify(MBDDeclarationDetails));

                    api_service.submitFormMBDeclaration(formData).success(function (data) {
                        if (data.statusCode == '200') {
                            toastr.success('MBD Created Successfuly', 'MBD');
                            $state.go('OMS/MBDINFO');
                        }
                        else
                        {
                            toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                        }
                    });


                    //api_service.submitMBDeclaration(_MBDDeclModel).success(function (data) {
                    //    if (data.statusCode == '200') {
                    //        toastr.success('MBD Created Successfuly', 'MBD');
                    //        $state.go('OMS/MBDINFO');
                    //    }
                    //    else
                    //    {
                    //        toastr.warning('Error occured:' + data.failureMessage, 'MBD');
                    //    }
                    //});



                }
            };

            mbd.backMBDeclaration = function () {
                $state.go('OMS/MBDINFO');
            };

            mbd.DownloadFile = function (imputpath) {
                api_service.DownloadFile(imputpath);
            };

            mbd.validateValue = function () {
                if($scope.sDataObject.stateCode==undefined || $scope.sDataObject.stateCode=="")
                {
                    toastr.warning('Select State Name', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.areaCode == undefined || $scope.sDataObject.areaCode == "") {
                    toastr.warning('Select Area Name', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.siteCode == undefined || $scope.sDataObject.siteCode == "") {
                    toastr.warning('Select Site Name', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.functionalLocation == undefined || $scope.sDataObject.functionalLocation == "") {
                    toastr.warning('Select Valid Location', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.wtgCustomerName == undefined || $scope.sDataObject.wtgCustomerName == "") {
                    toastr.warning('Select Valid Location', 'MBD');
                    return false;
                }
                //if ($scope.sDataObject.dateofbreakdown == undefined || $scope.sDataObject.dateofbreakdown == "") {
                //    toastr.warning('Select Valid Date of Breakdown', 'MBD');
                //    return false;
                //}
                if ($scope.sDataObject.ComponentType == undefined || $scope.sDataObject.ComponentType == "") {
                    toastr.warning('Select Valid Component Type', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.ComponentFail == undefined || $scope.sDataObject.ComponentFail == "") {
                    toastr.warning('Select Valid Component Fail Type', 'MBD');
                    return false;
                }
                if ($scope.sDataObject.ClassificationType == undefined || $scope.sDataObject.ClassificationType == "") {
                    toastr.warning('Select Valid Classification Type', 'MBD');
                    return false;
                }
                return true;
            };



            function formatDate(date) {
                var d = new Date(date),
                    month = '' + (d.getMonth() + 1),
                    day = '' + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) month = '0' + month;
                if (day.length < 2) day = '0' + day;

                return [year, month, day].join('-');
            }

            mbd.FillMBDDetailsByEdit = function (MBDID) {
                api_service.FillMBDDetailsByEdit(MBDID).success(function (data) {
                    console.log(data)
                    $scope.sDataObject.MBD_ID = data.mbd_ID;
                    $scope.sDataObject.stateCode = data.stateCode;
                    mbd.GetAeraList(data.stateCode);
                    $scope.sDataObject.areaCode = data.areaCode;
                    mbd.GetSiteList(data.areaCode);
                    $scope.sDataObject.siteCode = data.siteCode;
                    mbd.GetFunLocList(data.siteCode);
                    $scope.sDataObject.functionalLocation = data.functionalLocation;
                    $scope.sDataObject.wtgModel = data.wtgModel;
                    $scope.sDataObject.wtgMake = data.wtgMake;
                    $scope.sDataObject.wtgCapacity = data.wtgCapacity;
                    $scope.sDataObject.wtgCustomerName = data.wtgCustomerName;
                    $scope.sDataObject.wtgTypeofTower = data.wtgTypeofTower;
                    $scope.sDataObject.wtgDOC = data.wtgDOC;
                    $scope.sDataObject.dateofbreakdown = data.dateofbreakdown;
                    $scope.sDataObject.ComponentType = data.ComponentType;
                    mbd.GetComponentFail(data.ComponentType);
                    $scope.sDataObject.ComponentFail = data.ComponentFail;
                    $scope.sDataObject.ClassificationType = data.ClassificationType;
                    $scope.sDataObject.failureReason = data.failureReason;
                    $scope.sDataObject.mbdRemark = data.mbdRemark;
                    mbd.AttachmentArray = data.MBDAttachedfile;
                    $scope.sDataObject.attachmentvisible = data.MBDAttachedfile.length == 0 ? false : true;
                })
            };


            mbd.RemovedFile = function (mbdattachedFileID, MBDID) {
                api_service.RemovedFile(mbdattachedFileID, MBDID).success(function (data) {
                    console.log('File Details', data);
                    if (data != null && data.length > 0) {
                        mbd.AttachmentArray = [];
                        mbd.AttachmentArray = data;
                    }
                });
            };
           
            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                $('#txtdateofbreakdown').datepicker({
                    dateFormat: 'dd/mm/yy',
                    onSelect: function (selectedDate) {
                        // we can write code here 
                        $scope.sDataObject.dateofbreakdown = '';
                        $scope.sDataObject.dateofbreakdown = selectedDate;
                    }
                })
                mbd.GetStateList();


                if ($window.sessionStorage.getItem('MBDID') == "0") {
                    $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                }
                else {
                    if ($window.sessionStorage.getItem('MBDID') != $stateParams.MBDID && $stateParams.MBDID != 0) {
                        $window.sessionStorage.setItem('MBDID', $stateParams.MBDID);
                    }
                }
                if ($window.sessionStorage.getItem('MBDID') != "0") {
                    mbd.FillMBDDetailsByEdit($window.sessionStorage.getItem('MBDID'));
                }
            }
        }])
})();