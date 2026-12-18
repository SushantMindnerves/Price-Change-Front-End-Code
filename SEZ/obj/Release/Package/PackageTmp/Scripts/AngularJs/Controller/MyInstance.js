(function () {
    angular.module('app').controller('MyInstance', [
            '$scope', '$uibModal', '$filter', 'LoggedUserDetails', '$window', '$state', function ($scope, $uibModal, $filter, LoggedUserDetails, $window, $state) {
                var vm = this;
                vm.ITinstanceLists = [];
                vm.ITinstanceLists1 = [];
                vm.mytaskNorecord = false;

                vm.getMyAllInstances = function () {
                    vm.processTaskInput = {
                        DomainId: $window.sessionStorage.getItem("DomainId")
                    };
                    LoggedUserDetails.getMyInstance(vm.processTaskInput).success(function (data) {
                        vm.ITinstanceLists = data;
                        vm.ITinstanceLists1 = data;
                        angular.element(document).ready(function () {
                            dTable = $('#MyInstance')
                            dTable.DataTable();
                        });
                    });
                }();

                $scope.instanceID = "";
                vm.getInstanceByID = function () {
                    if ($scope.instanceID == "" || $scope.instanceID == undefined) {
                        vm.ITinstanceLists = vm.ITinstanceLists1;
                    }
                    else {
                        vm.ITinstanceLists = vm.ITinstanceLists1;
                        $scope.filteredItems = [];
                        if ($scope.instanceID != null) {
                            $scope.filteredItems = $filter('filter')(vm.ITinstanceLists, { RequestId: parseInt($scope.instanceID) });
                        }
                        vm.ITinstanceLists = $scope.filteredItems;
                    }
                }
            }
    ]);
})();