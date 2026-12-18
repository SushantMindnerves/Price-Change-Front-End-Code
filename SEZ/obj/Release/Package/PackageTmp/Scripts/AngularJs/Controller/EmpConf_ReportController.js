(function () {
    angular.module('app').controller('EmpConf_ReportController', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'EmployeeConfirmationService', '$window', '$timeout',
        function ($scope, $uibModal, $filter, $state, $stateParams, EmployeeConfirmationService, $window) {
            var EC_Rep = this;

            var ObjectArray = {};
            ObjectArray.RequestId = null;
            ObjectArray.ReporMangerEmail = null;
            ObjectArray.BUHREmail = null;
            ObjectArray.DueDateOfConfirmation = null;
            ObjectArray.Status = null;
            ObjectArray.StartDate = null;
            ObjectArray.ToDate = null;
            ObjectArray.EmployeeNumber = null;
            $scope.sDataObject = ObjectArray;
           
            EC_Rep.SearchEmpConDetails = function (RequestId)
            {
                $('#RequestListtbl').DataTable().destroy();
                EC_Rep.EmpConReqDetails = {};
                if (RequestId.EmployeeNumber != null)
                {
                    RequestId.EmployeeNumber = RequestId.EmployeeNumber.replace(/\n/g, ",");
                }
                EmployeeConfirmationService.getEmpCon_ReportDetails(RequestId).success(function (res)
                {
                    if (res.length > 0)
                    {
                        $("#idReqDetailsEmpConf").css("display", "block");
                        EC_Rep.EmpConReqDetails = res;
                        
                        //Paging No and Entries Showing
                        angular.element(document).ready(function () {
                            dTable = $('#RequestListtbl')
                            dTable.DataTable();
                        });
                       
                    }
                    else
                    {
                        $("#idReqDetailsEmpConf").css("display", "none");
                        toastr.error('No Record Found.', 'Employee Self Services');
                    }
                });
            }
            EC_Rep.Reset = function () {
                $scope.sDataObject = {};
            }
            EC_Rep.PDFDetails = function () {
                $("#btnpdf").css("display", "none");
                $("#btnexcel").css("display", "none");
                $("#exportoptid").css("display", "none");

                document.title =  "Employee Confirmation Report";
                var printContents = document.getElementById('idReqDetailsEmpConf').innerHTML;
                var originalContents = document.body.innerHTML;
                document.body.innerHTML = printContents;
                window.print();
                document.body.innerHTML = originalContents;
                window.location.reload(true);
            }
            EC_Rep.ExporttoExcel = function () {
                var tab_text = "<table border='2px'><tr bgcolor='#87AFC6'>";
                var textRange; var j = 0;
                tab = document.getElementById('RequestListtbl'); // id of table

                for (j = 0; j < tab.rows.length; j++) {
                    tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";
                }

                tab_text = tab_text + "</table>";
                tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
                tab_text = tab_text.replace(/<img[^>]*>/gi, ""); // remove if u want images in your table
                tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

                var ua = window.navigator.userAgent;
                var msie = ua.indexOf("MSIE ");

                var CurrentDateTime1 = EC_Rep.GetCurrentDateTime();

                download("EmployeeConfReport_ " + CurrentDateTime1 + ".xls", tab_text);  
               
            }

            function download(filename, text) {
                var pom = document.createElement('a');
                pom.setAttribute('href', 'data:text/xls;charset=utf-8,' + encodeURIComponent(text));
                pom.setAttribute('download', filename);

                if (document.createEvent) {
                    var event = document.createEvent('MouseEvents');
                    event.initEvent('click', true, true);
                    pom.dispatchEvent(event);
                }
                else {
                    pom.click();
                }
            }

            EC_Rep.GetCurrentDateTime = function () {
                var today = new Date();
                var date = today.getDate() + '-' + (today.getMonth() + 1) + '-' + today.getFullYear();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                var dateTime = date + ' _' + time;
                return dateTime;
            }

            EC_Rep.onclickDownloadPDFLetter = function (FileName) {
                if (FileName != "No Available") {

                    EmployeeConfirmationService.DownloadPDFLetter(FileName);
                }
                else
                {
                    toastr.warning('Letter not Generated.', 'Employee Self Services');
                }
            }

            //Load Form Data
            if (typeof (Storage) !== "undefined" &&
                $scope.RequestUserId != null &&
                $scope.RequestUserId != undefined &&
                $scope.RequestUserId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }

        }
    ]);
})();