(function () {
    angular.module('app').controller('EmployeeConfirmationCtlr', [
        '$scope', '$uibModal', '$filter', '$state', '$stateParams', 'EmployeeConfirmationService', '$window',
        function ($scope, $uibModal, $filter, $state, $stateParams, EmployeeConfirmationService, $window) {
            var vm = this;
            $scope.FileUploadDetails = [];
            $scope.objEvaluationCriterion = [
                {
                    Criterion: "Grasping Ability: Grasp of Work Related Concepts and Terms",
                    Marks: 0
                },
                {
                    Criterion: "Suzlon Values: knowledge and understanding of Suzlon Values",
                    Marks: 0
                },
                {
                    Criterion: "Teamplayer: Shows a genuine intention to work cooperatively withothers to be a part of the team, to work together as opposed toworkking individually/Competitively",
                    Marks: 0
                },
                {
                    Criterion: "Customer Focus: Dispaly a desire and understanding of the importance to service the customer",
                    Marks: 0
                },
                {
                    Criterion: "Functional Knowledge: Possesses the required functinal/technical knowlwdge to do the job at a high level of accomplishment",
                    Marks: 0
                },
                {
                    Criterion: "Organizing Skills: Is Organized in one's Work",
                    Marks: 0
                },
                {
                    Criterion: "Time Management: Uses time effectively/efficiently",
                    Marks: 0
                },
                {
                    Criterion: "Problem Solving Skills: Has the abillity to visualize, articulate and apply logical thinking",
                    Marks: 0
                },
                {
                    Criterion: "Communication: Has the ability to transmit and receive information clearly & communicate effectively",
                    Marks: 0

                },
                {
                    Criterion: "Discipline",
                    Marks: 0
                }

            ];

            $scope.RequestUserId = $stateParams.portfolioId;

            $scope.EmpBasicInfo = {};
            $scope.EmpOtherInfo = {};
            $scope.IsAccept = false;
            $scope.AdditionalComments = "";
            $scope.Remarks = "";

            $scope.BUHRSignFileName = "";

            $scope.BUHRNAMETextBox = "";
            $scope.BUHREmailId = "";
            $scope.COMPANYNAME = "";
            // EmpBasicInfo.EMPNAME = "";

            var ObjectArray = {};
            ObjectArray.EMPNAME = "";
            ObjectArray.DESIGNATION = "";
            ObjectArray.EMPLOYEENUMBER = "";
            $scope.NextApproverDomainId = "";
            $scope.EmpBasicInfo = ObjectArray;

            //Employee Group
            vm.empGroup = [
                //{ no: '1', name: 'Director'},
                //{ no:'2', name:'Head'},
                { no: '3', name: 'Manager'},
                { no: '4', name: 'Team Lead'},
                { no: '5', name: 'Associate'},
                { no: '6', name: 'Trainee'},
                { no: '7', name: 'Consultant'},
                { no: '8', name: 'Technician'},
                {no:'9',name:'Contract Employee'}
            ];

            $scope.RecoType = '';
            $scope.RecoExtension = '';
            //$scope.EmpGroup = '';
            //$scope.EmpSubGroup = '';

            $scope.GetEmployeeBasicInfo = function () {
                vm.inputte = {
                    RequestId: $scope.RequestUserId,
                }
                vm.GetEmployeeBasicInfo(vm.inputte);
            };
            vm.GetEmployeeBasicInfo = function (inputobj) {
                EmployeeConfirmationService.GetEmployeeDetails(inputobj).success(function (data) {
                    if (data != undefined && data != null) {
                        data.DATEOFJOINING1 = $filter('date')(data.DATEOFJOINING1, "dd-MM-yyyy");
                        data.DueDate1 = $filter('date')(data.DueDate1, "dd-MM-yyyy");
                        $scope.EmpBasicInfo = data;

                        //Trainee-DET-GET
                        if (data.EMPSTATUS == "Trainee-DET/GET") {
                            $("#ExtendDetailsID").css("display", "none");
                        }

                        //Call HrList
                        vm.BindHRList(data)
                    }
                });
            };

            //Submit button
            vm.SubmitEmpConfirmation = function () {
                if (vm.ValidateMe()) {
                    var EmpConfirmationModel = $scope.EmpBasicInfo;
                    EmpConfirmationModel.lstEvaluationCriteria = $scope.objEvaluationCriterion;
                    EmpConfirmationModel.EmpConfId = $scope.EmpConfId;
                    EmpConfirmationModel.RequestId = $scope.RequestUserId;
                    EmpConfirmationModel.TotalAverageMarks = $scope.TotalAverageMarks;
                    EmpConfirmationModel.MarksInGrade = $scope.MarksInGrade;
                    EmpConfirmationModel.RecoType = $scope.RecoType;
                    EmpConfirmationModel.RecoExtension = $scope.RecoExtension;
                    EmpConfirmationModel.IsAccept = $scope.IsAccept;
                    EmpConfirmationModel.AdditionalComments = $scope.AdditionalComments;
                    EmpConfirmationModel.Remarks = $scope.Remarks;
                    EmpConfirmationModel.BUHRNAME = $scope.BUHRNAMETextBox;
                    EmpConfirmationModel.BUHREMAILID = $scope.BUHREmailId;
                   //GroupLogic
                    if ($scope.EmpBasicInfo.EMPSTATUS == "Trainee-DET/GET" && $scope.EmpBasicInfo.GRADE == "M2") {
                        $scope.EmpBasicInfo.EmpGroup = 5;
                        $scope.EmpBasicInfo.EmpSubGroup = "A3";

                    }
                    if ($scope.EmpBasicInfo.EMPSTATUS == "Trainee-DET/GET" && $scope.EmpBasicInfo.GRADE == "M3") {
                        $scope.EmpBasicInfo.EmpGroup = 4;
                        $scope.EmpBasicInfo.EmpSubGroup = "57";
                    }
                    EmpConfirmationModel.CurrentUser = $window.sessionStorage.getItem("DomainId");
                    EmpConfirmationModel.CurrEmpCode = ($window.sessionStorage.getItem("EmpCode") == null || $window.sessionStorage.getItem("EmpCode") == "null" || $window.sessionStorage.getItem("EmpCode") == "") ? 0 : $window.sessionStorage.getItem("EmpCode");
                    EmpConfirmationModel.CurrEmpName = $window.sessionStorage.getItem("UserName");
                    EmpConfirmationModel.CurrEmpEmail = $window.sessionStorage.getItem("Email");
                    if ($scope.EmpConfId != undefined && $scope.RecoType != "3")
                    {
                        EmpConfirmationModel.BUHRSignFileName = $scope.FileUploadDetails[0].FileName;      //Add File Details
                    }
                    EmployeeConfirmationService.SubmitEmpConfirmationDetails(EmpConfirmationModel).success(function (data) {
                        if (data != null && data != undefined && data.IsSuccess == "success")
                        {
                            toastr.success('Employee Details Update successfully.', 'Employee Self Services');
                            vm.redirectToInstance();
                        }
                        else if (data != null && data != undefined && data.IsSuccess == "BUHR Not Maintain")
                        {
                            toastr.warning('BUHR Not Maintain Please Contact To HR Team.', 'Employee Self Services');
                        }
                        else
                        {
                            toastr.error('Error Occure during the Employee Details, Please try again.', 'Employee Self Services');
                        }
                    })
                }
            }
            //close submit button
            //validation start
            vm.ValidateMe = function () {
                var isValidate = true;
                if ( $scope.EmpBasicInfo.BUHRCode == undefined  && $scope.BUHRNAMETextBox == "") {
                    toastr.warning('Please Select BU HR Coordinator', 'Employee Self Services');
                    return isValidate = false;
                }
                //Validation for Evaluation Criteria
                    for (var i = $scope.objEvaluationCriterion.length - 1; i >= 0; i--) {
                        if ($scope.objEvaluationCriterion[i].Marks == 0)
                        {
                            toastr.warning('Please Select Evaluation Criterion', 'Employee Self Services');
                            return isValidate = false;
                        }
                    }
               
                if ($scope.AdditionalComments == null || $scope.AdditionalComments == undefined || $scope.AdditionalComments == "")
                {
                    toastr.warning('Please Enter Additional Comments', 'Employee Self Services');
                    return isValidate = false;
                }
                if ($scope.RecoType == null || $scope.RecoType == undefined || $scope.RecoType == "") {
                    toastr.warning('Please Select Recomnded Extension', 'Employee Self Services');
                    return isValidate = false;
                }
                if ($scope.IsAccept != true) {
                    toastr.warning('Please Select Accept Field', 'Employee Self Services');
                    return isValidate = false;
                }
               
                if ( $scope.EmpConfId != undefined)
                {
                        if ($scope.FileUploadDetails.length == 0 && $scope.RecoType != "3")
                        {
                            toastr.warning('Please Select Signature Document.', 'Employee Self Services');
                            return isValidate = false;
                        }
                   
                    if ($scope.Remarks == null || $scope.Remarks == undefined || $scope.Remarks =="") {
                        toastr.warning('Please Enter Remarks', 'Employee Self Services');
                        return isValidate = false;
                    }
                }
                
                return isValidate;
            }
            vm.redirectToInstance = function () {
                $state.go('Task/index');
            }
            //close validation
            $scope.rdlRecommendedReason = function (type) {
                $scope.RecoType = type;
                if (type === '2') {
                    $scope.IsrdlRecommendedReason_show = true;
                   
                } else {
                    $scope.IsrdlRecommendedReason_show = false;
                }

            }
            $scope.rdlRecExtType = function (Exttype) {
                $scope.RecoExtension = Exttype;
            }

            $scope.CalculateAverageMarks = function (row, Marks) {
                row.Marks = parseInt(Marks);
                $scope.TotalAverageMarks = 0;
                $scope.MarksInGrade = '';
                angular.forEach($scope.objEvaluationCriterion, function (value, key) {

                    $scope.TotalAverageMarks = $scope.TotalAverageMarks + value.Marks;
                });
                $scope.TotalAverageMarks = $scope.TotalAverageMarks / $scope.objEvaluationCriterion.length

                if ($scope.TotalAverageMarks >= 4.5) {
                    $scope.MarksInGrade = 'A';
                } else if ($scope.TotalAverageMarks < 4.5 && $scope.TotalAverageMarks >= 3.5) {
                    $scope.MarksInGrade = 'B';
                } else if ($scope.TotalAverageMarks < 3.5 && $scope.TotalAverageMarks >= 2.5) {
                    $scope.MarksInGrade = 'C';
                } else {
                    $scope.MarksInGrade = 'D';
                }

                
                if ($scope.EmpBasicInfo.EMPSTATUS == "Trainee-DET/GET") {
                    $("#rbbutton1").prop("disabled", true);
                    $("#rbbutton2").prop("disabled", true);
                    $("#rbbutton3").prop("disabled", true);

                    if ($scope.TotalAverageMarks < 2.5) {
                        document.getElementById("rbbutton3").checked = true;
                        $scope.RecoType = "3";
                    }
                    else {
                        document.getElementById("rbbutton1").checked = true;
                        $scope.RecoType = "1";
                    }
                }

            }
            //Bind HR List
            vm.BindHRList = function (IpurGrp) {
                EmployeeConfirmationService.GetHRList(IpurGrp).success(function (res) {
                    if (res.length > 0) {
                        vm.HRList = res;
                    }
                    else {
                        toastr.warning('HR list not found.', 'Employee Self Services');
                    }
                });
            }
            vm.GetEmpConfDeatils = function () {
                EmployeeConfirmationService.Get_EmployeeConfDeatils($scope.RequestUserId).success(function (data) {
                    if (data.lstApprovalHistory != null && data.lstApprovalHistory != undefined) {
                        $scope.EmpConfId = data.EmpConfId;
                        $scope.TotalAverageMarks = data.TotalAverageMarks;
                        $scope.MarksInGrade = data.MarksInGrade;
                        $scope.AdditionalComments = data.AdditionalComments;
                        $scope.IsAccept = data.IsAccept;
                        $scope.RecoType = data.RecoType;
                        $scope.RecoExtension = data.RecoExtension;

                        $scope.BUHRNAMETextBox = data.BUHRNAME;
                        $scope.BUHREmailId = data.BUHREMAILID;

                        if (data.lstEvaluationCriteria != null &&
                            data.lstEvaluationCriteria != undefined &&
                            data.lstEvaluationCriteria.length > 0) {
                            $scope.objEvaluationCriterion = data.lstEvaluationCriteria;
                        }

                        if (data.lstApprovalHistory != null &&
                            data.lstApprovalHistory != undefined &&
                            data.lstApprovalHistory.length > 0) {
                            $scope.ApprovalHistory = data.lstApprovalHistory;
                        }

                        if (data.RecoType == "1") {
                            document.getElementById("rbbutton1").checked = true;
                            $('#idBUHRSign').css('display', 'block')
                        }
                        else if (data.RecoType == "2") {
                            document.getElementById("rbbutton2").checked = true;
                            $scope.IsrdlRecommendedReason_show = true;
                            $('#idBUHRSign').css('display', 'block')
                            if (data.RecoExtension == "Discipline") {
                                document.getElementById("rdlRecommendedReason1").checked = true;
                            }
                            else if (data.RecoExtension == "Performance") {
                                document.getElementById("rdlRecommendedReason2").checked = true;
                            }
                            else if (data.RecoExtension == "Sickness") {
                                document.getElementById("rdlRecommendedReason3").checked = true;
                            }
                            else if (data.RecoExtension == "Long Absence") {
                                document.getElementById("rdlRecommendedReason4").checked = true;
                            }
                        }
                        else if (data.RecoType == "3") {
                            document.getElementById("rbbutton3").checked = true;
                            $('#idBUHRSign').css('display', 'none')
                        }


                        //disabled evaluation criteria
                        setTimeout(function () {
                            for (var i = 0; i < 10; i++) {
                            $("#rdlFirstMark_" + i).prop("disabled", true);
                            $("#rdlSecondMark_" + i).prop("disabled", true);
                            $("#rdlThirdMark_" + i).prop("disabled", true);
                            $("#rdlForthMark_" + i).prop("disabled", true);
                            $("#rdlFifthMark_" + i).prop("disabled", true);
                            }
                        }, 500);


                        //disabled control
                        $("#rbbutton1").prop("disabled", true);
                        $("#rbbutton2").prop("disabled", true);
                        $("#rbbutton3").prop("disabled", true);

                        $("#rdlRecommendedReason1").prop("disabled", true);
                        $("#rdlRecommendedReason2").prop("disabled", true);
                        $("#rdlRecommendedReason3").prop("disabled", true);
                        $("#rdlRecommendedReason4").prop("disabled", true);


                        $("#AdditionalComments").prop("disabled", true);
                        $("#chbIsAccept").prop("disabled", true);

                        //Show approved and close radio btn
                        $("#Approvalhistory").css("display", "block");
                        $("#idremarks").css("display", "block");

                        //BUHR Dispaly
                        $('#buhrtextbox').show();
                        $('#buhrselctbox').hide();


                        ////Trainee-DET-GET
                        if ((data.EMPSTATUS == "Probation") || (data.EMPSTATUS == "Trainee" && data.RecoType == "2") || (data.EMPSTATUS == "Trainee" && data.RecoType == "3") || (data.EMPSTATUS == "Trainee-DET/GET" && data.RecoType == "3"))
                        {
                       
                            $("#EmployeeGroup").css("display", "none");
                        }
                        else
                        {
                            if (data.EMPSTATUS == "Trainee-DET/GET" && data.TotalAverageMarks < 2.5)
                            {
                                $("#EmployeeGroup").css("display", "none");
                            }
                            else
                            {
                                $("#EmployeeGroup").css("display", "block");

                                if (data.EMPSTATUS == "Trainee-DET/GET" && data.EMPGRADE == "M2")
                                {
                                    setTimeout(function () {
                                        $('#empgroup').val('5');
                                    }, 300);

                                    vm.ChangedEmployeeGroup("5");

                                    setTimeout(function () {
                                        $('#Subempgroup').val('A3');
                                    }, 300);

                                    $scope.EmpBasicInfo.EmpGroup = 5;
                                    $scope.EmpBasicInfo.EmpSubGroup = "A3";
                                    document.getElementById("empgroup").disabled  = true;
                                    document.getElementById("Subempgroup").disabled  = true;
                                    
                                }
                                if (data.EMPSTATUS == "Trainee-DET/GET" && data.EMPGRADE == "M3")
                                {
                                    setTimeout(function () {
                                        $('#empgroup').val('4');
                                    }, 300);

                                    vm.ChangedEmployeeGroup("4");

                                    setTimeout(function () {
                                        $('#Subempgroup').val('57');
                                    }, 300);

                                    document.getElementById("empgroup").disabled = true;
                                    document.getElementById("Subempgroup").disabled = true;
                                    $scope.EmpBasicInfo.EmpGroup = 4;
                                    $scope.EmpBasicInfo.EmpSubGroup = "57";
                                }
                                if (data.EMPSTATUS == "Trainee")
                                {
                                    //$('#empgroup').val('4');
                                    //vm.ChangedEmployeeGroup("4");
                                    //setTimeout(function () {
                                    //    $('#Subempgroup').val('57');
                                    //}, 300);
                                    //document.getElementById("empgroup").disabled = true;
                                    //document.getElementById("Subempgroup").disabled = true;
                                    //$scope.EmpGroup = 4;
                                    //$scope.EmpSubGroup = "57";

                                    vm.empGroup = [
                                        { no: '3', name: 'Manager' },
                                        { no: '4', name: 'Team Lead' },
                                        { no: '5', name: 'Associate' },
                                       
                                    ];
                                }
                            }
                        }

                    }
                    else {
                    }
                })
            }

            vm.ChangedEmployeeGroup = function (empGrp)
            {
                if (empGrp == "1")
                {
                    vm.subGroup = [
                        { sno: '5', sname: 'Director' },
                        { sno: '7', sname: 'ExecutiveDirector' },
                    ];
                }
                if (empGrp == "2")
                {
                    vm.subGroup = [
                        { sno: '11', sname: 'CEO' },
                        { sno: '13', sname: 'President' },
                        { sno: '15', sname: 'Sr.VicePresident' },
                        { sno: '17', sname: 'VicePresident' },
                        { sno: '19', sname: 'Asst.VicePresident' },
                        { sno: '21', sname: 'Sr.GeneralManager' },
                        { sno: '23', sname: 'GeneralManager' },
                        { sno: '27', sname: 'BusinessHead' },
                        { sno: 'U7', sname: 'BusinessFunction' },
                    ];
                }
                if (empGrp == "3")
                {
                    vm.subGroup = [
                        { sno: '31', sname: 'Dy.GeneralManager' },
                        { sno: '33', sname: 'Asst.GeneralManager' },
                        { sno: '34', sname: 'Head' },
                        { sno: '35', sname: 'Sr.Manager' },
                        { sno: '37', sname: 'Sr.MedicalOfficer' },
                        { sno: '39', sname: 'Manager' },
                        { sno: '41', sname: 'MedicalOfficer' },
                        { sno: '43', sname: 'Dy.Manager' },
                        { sno: '45', sname: 'Asst.Manager' },
                    ];
                }
                if (empGrp == "4")
                {
                    vm.subGroup = [
                        { sno: '51', sname: 'Sr.Engineer' },
                        { sno: '53', sname: 'Sr.Executive' },
                        { sno: '55', sname: 'Sr.Programmer' },
                        { sno: '57', sname: 'Engineer' },
                        { sno: '59', sname: 'Executive' },
                        { sno: '61', sname: 'Programmer' },
                        { sno: '64', sname: 'Receptionist' },

                    ];
                }
                if (empGrp == "5")
                {
                    vm.subGroup = [
                        { sno: '60', sname: 'Officer' },
                        { sno: 'A3', sname: 'Jr.Engineer' },
                        { sno: 'A5', sname: 'Jr.Executive' },
                        { sno: 'A7', sname: 'Jr.Programmer' },
                        { sno: 'A9', sname: 'SUPERVISOR-COMERCIAL' },
                        { sno: 'B2', sname: 'Sr.Technician' },
                        { sno: 'B3', sname: 'SUPERVISOR-TECHNICAL' },
                        { sno: 'B5', sname: 'Technician' },
                        { sno: 'B7', sname: 'Jr.Techinician' },
                        { sno: 'B9', sname: 'Asst.-Commercial' },
                        { sno: 'C1', sname: 'TeamLeader' },
                        { sno: 'C3', sname: 'Asst-Technical' },
                        { sno: 'C5', sname: 'Jr.Asst-Commercial' },
                        { sno: 'C7', sname: 'Jr.Asst-Technical' },

                    ];
                }
                if (empGrp == "6")
                {
                    vm.subGroup = [
                        { sno: '65', sname: 'TermTrainee' },
                        { sno: '66', sname: 'TermApprentice' },
                        { sno: 'T1', sname: 'ManagementTrainee' },
                        { sno: 'T3', sname: 'STATUTORYTRAINEE' },
                        { sno: 'T5', sname: 'CommercialTrainee' },
                        { sno: 'T7', sname: 'TechnicalTrainee' },
                        { sno: 'T9', sname: 'TraineeJuniorAsst' },
                        { sno: 'TA', sname: 'Gr.TraineeEngineer' },
                        { sno: 'TC', sname: 'Dp.TraineeEngineer' },
                        { sno: 'TE', sname: 'Jr.TechnicalTrainee' },
                    ];
                }
                if (empGrp == "7")
                {
                    vm.subGroup = [
                        { sno: 'X1', sname: 'Consultant(Mngt)' },
                        { sno: 'X3', sname: 'Consultant(Tech)' },

                    ];
                }
                if (empGrp == "8")
                {
                    vm.subGroup = [
                        { sno: '81', sname: 'TeamMember-1' },
                        { sno: '82', sname: 'TeamMember-2' },
                        { sno: '83', sname: 'TeamMember-3' },
                        { sno: '84', sname: 'TeamLeader' },
                        { sno: '85', sname: 'Sr.TeamLeader' },

                    ];
                }
                if (empGrp == "9")
                {
                    vm.subGroup = [
                        { sno: '91', sname: 'External' },
                        { sno: '92', sname: 'Internal' },

                    ];
                }

            }

            //File Upload
            vm.BUHRSignUploadFilePopUp = function () {
                $("#BUHRSignFileUploadingModal").modal('show');
            }
            vm.UploadFile = function (FileUploadDtl)
            {
                if ($scope.FileUploadDetails.length ==0) {
                    if ($scope.files != undefined && $scope.files.length > 0) {
                        var fileName = $scope.files[0].name;
                        var idxDot = fileName.lastIndexOf(".") + 1;
                        var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();
                        if (extFile == "jpg" || extFile == "jpeg" || extFile == "png") {
                            if ($scope.files[0].size < 5000000) // 5 mb for bytes.
                            {
                                //Store File in Folder
                                var fd = new FormData();
                                angular.forEach($scope.files, function (file) {
                                    fd.append('file', file);
                                });
                                EmployeeConfirmationService.UploadDocuments_BUHRSign(fd, $scope.RequestUserId).success(function (data) {
                                    var ObjectArray_FileUpload = {};
                                    if (data != null && data != undefined && data.IsSuccess != "error") {
                                        ObjectArray_FileUpload.FileName = data.IsSuccess;
                                        ObjectArray_FileUpload.size = $scope.files[0].size;

                                        ObjectArray_FileUpload.CreatedBy = $window.sessionStorage.getItem("DomainId");
                                        $scope.FileUploadDetails.push(ObjectArray_FileUpload);
                                        toastr.success('File Uploaded successfully.', 'Employee Confirmation Services');
                                    }
                                    else if (data != null && data != undefined && data.IsSuccess == "error") {
                                        toastr.error('File not Attched Please Try Again', 'Employee Confirmation Services');
                                    }
                                    $scope.FileUploadDtl = [];
                                    $("input[type='file']").val('');
                                    $scope.fileList = [];
                                })
                            }
                            else {
                                toastr.error('File Size Should Be Less Than 5 MB', 'Employee Confirmation Services');
                            }
                        }
                        else {
                            toastr.error('Attachment should be in Jpg/jpeg and png format');
                        }
                    }
                    else {
                        toastr.error('Please Select Document', 'Employee Confirmation Services');
                    }
                }
                else {
                    toastr.error('Please check existing uploaded Document', 'Employee Confirmation Services');
                }
            }

            //Delete File Upload
            vm.RemoveFileUpload = function (sValue_File) {
                //Remove Folder
                EmployeeConfirmationService.RemoveSelectedFile_BUHRSign(sValue_File.FileName).success(function (data) {
                    if (data != null && data != undefined && data.IsSuccess == "success") {
                        toastr.warning('File Deleted Sucessfully.', 'Employee Confirmation Services');
                    }
                });
                //Remove Grid
                for (var i = $scope.FileUploadDetails.length - 1; i >= 0; i--) {
                    if ($scope.FileUploadDetails[i].FileName != undefined &&
                        $scope.FileUploadDetails[i].FileName == sValue_File.FileName) {
                        $scope.FileUploadDetails.splice(i, 1);
                    }
                }
            }
            

            //Download File
            vm.DownloadEmpSignature = function (FileName) {
                EmployeeConfirmationService.DownloadEmpSign(FileName);
            }

            vm.ResetFileUpload = function () {
                $scope.FileUploadDtl = [];
            }
            //close file upload

            //Load Form Data
            if (typeof (Storage) !== "undefined" &&
                $scope.RequestUserId != null &&
                $scope.RequestUserId != undefined &&
                $scope.RequestUserId != "") {
                sEmailId = $window.sessionStorage.getItem("Email");
                if (sEmailId != null && sEmailId != undefined) {
                    vm.GetEmpConfDeatils();
                }
                else {
                    //Re-direct to the logout route if email id not found
                    console.log("Invalid User Id..!");
                }
            }

        }
    ]);
})();