(function () {

    angular.module('app').controller('HOFINANCEMBD', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var mbd = this;
            mbd.MBDDataInfo = [];
            mbd.MBDCompDataInfo = [];
            mbd.GetMBDDATA = function () {

                api_service.GetMBDDATA('HOFINANCE', $window.sessionStorage.getItem('DomainId').replace('.', '')).success(function (data) {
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

            mbd.EditHOFINANCEMBD = function (MBDID) {
                $state.go('OMS/HOFINANCEMBDDECL', {
                    MBDID: MBDID
                });
            };


            mbd.ViewMBD = function (MBDID) {
                $state.go('OMS/MBDVIEWINFO', {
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
