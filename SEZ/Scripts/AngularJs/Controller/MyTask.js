(function () {
    angular.module('app').controller('MyTask', ['$scope', '$uibModal', 'Task', '$filter', '$window', '$state', function ($scope, $uibModal, taskService, $filter, $window, $state) {
            var vm = this;
            $scope.InitiateRequest = 1;
            $scope.HODApproval = "HODApproval";
            $scope.AdditionalHODApproval = "AdditionalHODApproval"
            $scope.FinanceApproval = "FinanceApproval";
            $scope.CFOApproval = "CFOApproval";
            $scope.AdditionalCFOApproval = "AdditionalCFOApproval";
            $scope.ITApproval = "ITApproval";
            $scope.StockDispatch = "CheckStock";
            $scope.PurchaseApproval = "PurchaseApprover";
            $scope.Procurement = "Procurement";
            $scope.InstallStockItem = "InstallStockItem";
            $scope.InstallProcureItem = "InstallProcureItem";
            $scope.ConfirmProcuredItem = "ConfirmProcuredItem";
            $scope.ConfirmCentralStockItems = "ConfirmCentralStockItems";
            $scope.UpdateStock = "UpdateStock";

            $scope.ProcureDispatch = "ProcureDispatch";
            $scope.LocationDispatch = "LocationDispatch";

            $scope.AssetCodeGeneration = "AssetCodeGeneration";
            $scope.InternalOrder = "InternalOrder";
            $scope.POGeneration = "POGeneration";
            $scope.PendingDispatchInstallation = "PendingDispatchInstallation";

            $scope.PlantLevelApproval = "PlantLevelApproval";
            $scope.SSCApproval = "SSCApproval";
            $scope.TaxTeamApproval = "TaxTeamApproval";
            vm.vendorNeedMoreActivity = {
                InitiaterPlantApproverNeedMoreInfo: 'InitiaterPlantApproverNeedMoreInfo',
                InitiaterSSCApproverNeedMoreInfo: 'InitiaterSSCApproverNeedMoreInfo',
                InitiaterTaxTeamApproverNeedMoreInfo: 'InitiaterTaxTeamApproverNeedMoreInfo'
            };
            vm.taskLists = [];
            vm.taskLists1 = [];

            vm.currentDate = $filter('date')(new Date(), 'dd/MM/yyyy');

            vm.mytaskNorecord = false;

            vm.getMyITIndentTask = function () {

                vm.processTaskInput = {
                    DomainId: $window.sessionStorage.getItem("DomainId")
                };

                taskService.getMyTask(vm.processTaskInput).success(function (data) {
                    vm.taskLists = data;
                    vm.taskLists1 = data;
                    if (vm.taskLists.length != 0 && vm.taskLists.length != null) {
                        $scope.mytaskNorecord = false;
                    } else {
                        $scope.mytaskNorecord = true;
                    }
                    angular.element(document).ready(function () {
                        dTable = $('#MyTask')
                        dTable.DataTable();
                    });
                });
            }();

            $scope.taskid = "";
            vm.getTaskByID = function () {
                if ($scope.taskid == "" || $scope.taskid == undefined) {
                    vm.taskLists = vm.taskLists1;
                }
                else {
                    vm.taskLists = vm.taskLists1;
                    $scope.filteredItems = [];
                    $scope.filteredItems = $filter('filter')(vm.taskLists, { RequestId: parseInt($scope.taskid) });
                    console.log($scope.filteredItems);
                    vm.taskLists = $scope.filteredItems;
                }
            }

            vm.redirectToMyTaskInstance = function (obj) {

                console.log("obj.activity");
                console.log(obj.activity);
                if (obj.activity == $scope.HODApproval) {
                    var url = $state.href('ITIndentHODApproval', { instanceID: obj.instance });
                    window.open(url, '_blank');
                }
                else if (obj.activity == $scope.AdditionalHODApproval) {
                    var url = $state.href('ITIndentAdditionalHODApproval', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.FinanceApproval) {
                    var url = $state.href('ITIndentFinanceApproval', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.CFOApproval) {
                    var url = $state.href('ITIndentDeviationApprover', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.AdditionalCFOApproval) {
                    var url = $state.href('ITIndentCFOApprover', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.ITApproval) {
                    var url = $state.href('ITIndentITValidationApproval', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.StockDispatch) {
                    var url = $state.href('ITIndentStock', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.PurchaseApproval) {
                    var url = $state.href('ITIndentPurchase', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.Procurement) {
                    var url = $state.href('ITIndentITProcurement', { instanceID: obj.instance });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.LocationDispatch) {
                    var url = $state.href('ITIndentDispatch', { instanceID: obj.instance, activity: 'LocationDispatch' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.ProcureDispatch) {
                    var url = $state.href('ITIndentDispatch', { instanceID: obj.instance, activity: 'ProcureDispatch' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.InstallStockItem) {
                    var url = $state.href('ITIndentInstallation', { instanceID: obj.instance, activity: 'InstallStockItem' });
                    window.open(url, '_blank');
                }
                else if (obj.activity == $scope.InstallProcureItem) {
                    var url = $state.href('ITIndentInstallation', { instanceID: obj.instance, activity: 'InstallProcureItem' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.ConfirmProcuredItem) {
                    var url = $state.href('ITIndentRequestConfirmation', { instanceID: obj.instance, activity: 'ConfirmProcuredItem' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.ConfirmCentralStockItems) {
                    var url = $state.href('ITIndentRequestConfirmation', { instanceID: obj.instance, activity: 'ConfirmCentralStockItems' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.UpdateStock) {
                    var url = $state.href('ITIndentDispatchPurchase', { instanceID: obj.instance, activity: 'UpdateStock' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.AssetCodeGeneration) {
                    var url = $state.href('ITIndentITProcurement', { instanceID: obj.instance, activity: 'AssetCodeGeneration' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.InternalOrder) {
                    var url = $state.href('ITProcurementInternalOrder', { instanceID: obj.instance, activity: 'InternalOrder' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.POGeneration) {
                    var url = $state.href('ITProcurementPONumber', { instanceID: obj.instance, activity: 'POGeneration' });
                    window.open(url, '_blank');
                } else if (obj.activity == $scope.PendingDispatchInstallation) {
                    var url = $state.href('ITIndentInstallation', { instanceID: obj.instance, activity: 'PendingDispatchInstallation' });
                    window.open(url, '_blank');
                }
                else {
                    console.log("invalid request");
                }
            }
        }
    ]);
})();