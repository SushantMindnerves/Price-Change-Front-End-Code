(function () {
    
    angular.module('app').controller('MySMBD', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var mbd = this;
            mbd.MBDDataInfo = [];
            mbd.MBDCompDataInfo = [];
            mbd.GetMBDDATA = function () {
                api_service.GetMBDDATA('SMBD', $window.sessionStorage.getItem('DomainId').replace('.', '')).success(function (data) {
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

            mbd.ViewSTATEMBD = function (MBDID) {
                $state.go('OMS/SMBDDeclarationInfo', {
                    MBDID: MBDID
                });
            };

            mbd.ViewMBD = function (MBDID) {
                $state.go('OMS/MBDVIEWINFO', {
                    MBDID: MBDID
                });
            };

            mbd.ViewSTATEHEADMBD = function (MBDID) {
                $window.sessionStorage.setItem('MBDID', "0");
                $state.go('OMS/SHMBDDeclarationInfo', {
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
