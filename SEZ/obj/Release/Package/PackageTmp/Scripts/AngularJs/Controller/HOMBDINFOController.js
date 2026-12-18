(function () {
    
    angular.module('app').controller('MyHOMBD', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var mbd = this;
            mbd.MBDDataInfo = [];
            mbd.MBDCompDataInfo = [];
            mbd.GetMBDDATA = function () {
                api_service.GetMBDDATA('HOE',$window.sessionStorage.getItem('DomainId').replace('.', '')).success(function (data) {
                    mbd.MBDDataInfo = data.mbdPending;
                    mbd.MBDCompDataInfo = data.mbdComplated;
                    angular.element(document).ready(function () {
                        dTable = $('#tblMBD')
                        dTable.DataTable();
                        dTable = $('#tblMBDCompleted')
                        dTable.DataTable();
                    });

                })
            };

            mbd.ViewMBD = function (MBDID) {
                $state.go('OMS/MBDVIEWINFO', {
                    MBDID: MBDID
                });
            };

            mbd.ViewHOMBD = function (MBDID) {
                $state.go('OMS/HOMBDDeclarationInfo', {
                    MBDID: MBDID
                });
            };

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                mbd.GetMBDDATA();
                //angular.element(document).ready(function () {
                //    dTable = $('#tblMBD')
                //    dTable.DataTable();
                //});
            }


        }])

})();
