(function () {
    
    angular.module('app').controller('MySCMMBD', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', '$window',
        function ($scope, $uibModal, $filter, $state, api_service, $window) {
            var mbd = this;
            mbd.MBDDataInfo = [];
            mbd.MBDCompDataInfo = [];
            mbd.GetSCMMBDDATA = function () {
                api_service.GetSCMMBDDATA('CSCM').success(function (data) {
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
           
            mbd.ViewSCMCRANEDMBD = function (MBDID) {
                $state.go('OMS/SCMMBDDeclaration', {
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
                mbd.GetSCMMBDDATA();
            }

        }])

})();
