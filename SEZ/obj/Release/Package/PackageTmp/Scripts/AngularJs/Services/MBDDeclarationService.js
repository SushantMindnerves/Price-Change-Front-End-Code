(function () {
    angular.module('app').service("MBDDeclarationService", ["$http", 'config', function ($http, config) {

        this.getStateList = function (DomainId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/StateList/' + DomainId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getAeraList = function (stateCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/AreaList/' + stateCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getSiteList = function (areaCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/SiteList/' + areaCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.getFunLocList = function (siteCode) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/FuncationalLocList/' + siteCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        
        this.GetFunLocData = function (functionalLocation) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/FuncationalLocData/' + functionalLocation,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }
        this.submitFormMBDeclaration = function (formData) {
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertMBDDeclaration',
                data: formData,
                headers: {
                    "Content-Type": undefined
                }
            });
            return result;
        }


        this.submitMBDeclaration = function (_MBDDeclModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertMBDDeclaration',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.GetMBDDATA = function (para, DomainId) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDDATA/' + para + '/' + DomainId,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.GetSCMMBDDATA = function (param) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/CRANEMBDDetails/' + param,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };
        

        this.FillMBDDetailsByEdit = function (MBDID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/FillMBDDetailsByEdit/' + MBDID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.GetMBDDetails = function (MBDID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDDetails/' + MBDID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.RemovedFile = function(mbdattachedFileID, MBDID)
        {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDDeclaration/RemoveFile/' + mbdattachedFileID + '/' + MBDID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.submitNeedmoreinfo = function (_MBDDeclModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertNeedmoreinfo',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitHOMBDeclaration = function (_MBDDeclModel) {
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertHOENGMBDDeclaration',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitSMBDHDeclaration = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertSMBDHDeclaration',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        
        this.submitSHMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertMBDApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitSFCMBDApproval = function (_MBDDeclModel) {

            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertSFCMBDApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }


        this.submitHEADENGMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertHEADENGMBDApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        
        this.submitHEADFINANCEMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertHEADFINANCEApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitUserData = function (_MBDDeclModel) {

            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertUserData',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        
        this.submitHEADOPERATIONMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertHEADOPERATIONApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitCEOGOMSMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertCEOGOMSApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }
        

        this.submitHOFINANCEMBDApproval = function (_MBDDeclModel) {

            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertHOFINANCEMBDApproval',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }


        
        this.GetUserrole = function (domainID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/GetUserrole/' + domainID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.submitOfferMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertMBDCraneOffer',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.submitSSCMMBDApproval = function (_MBDDeclModel) {
            
            var result = $http({
                method: "post",
                url: config.apiUrl + '/MBDDeclaration/InsertSSCMMBDCraneOffer',
                data: JSON.stringify(_MBDDeclModel),
                headers: { 'Content-Type': 'application/json' }
            });
            return result;
        }

        this.GetMBDUSERDATA = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDUSERDATA/',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.MBDUSERINACTIVE = function (mbdUserID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDUSERINACTIVE/' + mbdUserID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.EditUser = function (mbduserID)
        {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/EDITMBDUSER/' + mbduserID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.MBDUSERACTIVE = function (mbdUserID) {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDUSERACTIVE/' + mbdUserID,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        
        this.GetMBDMASTERDATA = function () {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/MBDROLEDATA/',
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        };

        this.DownloadFile = function (imputpath) {
            var url = config.apiUrl + '/MBDDeclaration/downloadAttachedMBD/' + imputpath;
            window.open(url, '_self', '');
        }

        this.ExpertToExcelData = function () {
            return config.apiUrl + '/MBDMaster/MBDExportExcel';
        };

        this.GetMaterialDDetails = function (MaterialCodedesc, Matrialtype)
        {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/GetMasterialCode/' + MaterialCodedesc + '/' + Matrialtype,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

        this.FillMaterialInformation=function(MaterialCode)
        {
            var result = $http({
                method: "GET",
                url: config.apiUrl + '/MBDMaster/FillMaterialInformation/' + MaterialCode,
                headers: { 'Content-Type': 'application/json; charset=UTF-8' }
            });
            return result;
        }

    }])
})();