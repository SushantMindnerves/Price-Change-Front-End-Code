(function () {
    
    angular.module('app').controller('ADMINAMBD', ['$scope', '$uibModal', '$filter', '$state', 'MBDDeclarationService', '$window', '$timeout',
        function ($scope, $uibModal, $filter, $state, api_service, $window, $timeout) {
            var mbd = this;
            mbd.MBDDataInfo = [];
            mbd.MBDCompDataInfo = [];
            mbd.GetMBDDATA = function () {
                api_service.GetMBDDATA('ADMIN', $window.sessionStorage.getItem('DomainId').replace('.', '')).success(function (data) {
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

            mbd.ExpertToExcelData = function () {
                var data = api_service.ExpertToExcelData();
                $timeout(function () { location.href = data; }, 100);
            };

            //Load Form Data
            if (typeof (Storage) !== "undefined") {
                mbd.GetMBDDATA();
            }

        }])

})();
