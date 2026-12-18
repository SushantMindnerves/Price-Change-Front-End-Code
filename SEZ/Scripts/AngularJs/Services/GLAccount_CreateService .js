(function () {
    angular.module('app').service("GLAccount_CreateService", ["$http", 'config', function ($http, config) {
        this.getComapnies = function (_comp) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'Common/Company',
                params: _comp,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //get gl account List
        this.getGLAccount = function (_GLAccount) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/GLAccountList',
                params: _GLAccount,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //get gl account List-Charts Of 2000
        this.getChartsOfAccList_2000 = function (_GLAccount) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/GetGLAccount_ChartsOfAcc_2000',
                params: _GLAccount,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        //get selected account details
        this.getGLAccountSelectedDetail = function (sValue_GLAccount) {
            
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/GLAccountDetails?CompanyCode=' + sValue_GLAccount.CompanyCode + '&GLAccount=' + sValue_GLAccount.GLAccount,
                //url: config.apiUrl + 'GLAccount/GLAccountDetails?CompanyCode=' + sValue_GLAccount.CompanyCode + '&GLAccount=' + sValue_GLAccount.GLAccount + '&ChartsOfAccount=' + sValue_GLAccount.ChartsOfAccount,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;  
        }
        //get SAPI FI account details
        this.getGLAccountSAPIFIDetail = function (sValue_GLAccount) {
            console.log(sValue_GLAccount)
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/GLAccountDetails?CompanyCode=' + "" + '&GLAccount=' + sValue_GLAccount.ReferenceGLAccount,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        //get financial stament version
        this.FinancialStmtVersion = function (_FSV) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/FinancialStatementVersion',
                params: _FSV,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //get financial stament versionNode
        this.FinancialStmtVersionNode = function (_FSVNode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/FinancialStatementVersionNode',
                params: _FSVNode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.SubmitGLAccountRequest = function (_GLAccRequestModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'GLAccount/CreateGLAccountRequest',
                data: JSON.stringify(_GLAccRequestModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        this.SubmitGLAccountApprovedRequest = function (_GLAccRequestModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + 'GLAccount/ApprovedGLAccountRequest',
                data: JSON.stringify(_GLAccRequestModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        //Get GL Account Request Details
        this.Get_GLAccountDeatils = function (RequestId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/GetGLAccountDetails?RequestId=' + RequestId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //get Functional Area
        this.FunctionalAreaDetails = function (_FunctionalArea) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/FunctionalAreaDetails',
                params: _FunctionalArea,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        //getAccount Group
        this.GetAccountGroup = function (AccountGroup) {
            
            var result = $http({
                method: "GET",
                url: config.apiUrl + 'GLAccount/AccountGroup_Get?AccountGroup=' + AccountGroup,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
    }]);
})();