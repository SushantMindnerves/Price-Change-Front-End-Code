//Configuration for Angular UI routing.
angular.module('app').config([
    '$stateProvider', '$urlRouterProvider',
    function ($stateProvider, $urlRouterProvider) {
        console.log("$stateProvider");
        $urlRouterProvider.otherwise('/');        
        $stateProvider
            //.state('Dashboard', {
            //    url: '/',
            //    templateUrl: '/Dashboard/index',
            //    menu: 'Home'
            //})
        .state('Task/index', {
            url: '/Task/index',
            templateUrl: '/Task/index'
        })
        .state('Instance/index', {
            url: '/Instance/index',
            templateUrl: '/Instance/Index'
        })
        .state('Salary/Reimbursement', {
            url: '/Salary/Reimbursement/index',
            templateUrl: '/Salary/Reimbursement/index',
        })
        .state('Salary/Reimbursement/report', {
            url: '/Salary/Reimbursement/Search',
            templateUrl: '/Salary/Reimbursement/Search',
        })
        .state('SalaryReimbursement', {
            url: '/Salary/ApprovalReimbursement/:portfolioId',
            templateUrl: '/Salary/Reimbursement/approval',
        })
        .state('Salary/Reimbursement/access', {
            url: '/Salary/Reimbursement/portalaccess',
            templateUrl: '/Salary/Reimbursement/portalaccess',
        })
        .state('instance/SalaryReimbursement', {
            url: '/Salary/InitiatorReimbursement/:InstaceId',
            templateUrl: '/Salary/Reimbursement/Initiator',
        })
        .state('Expense/Reimbursement', {
            url: '/Expense/Reimbursement/index',
            templateUrl: '/Expense/Reimbursement/index',
        })
        .state('ExpenseReimbursement', {
            url: '/Expense/ApprovalReimbursement/:portfolioId',
            templateUrl: '/Expense/Reimbursement/approval',
        })
         .state('instance/ExpenseReimbursement', {
             url: '/Expense/InitiatorReimbursement/:InstaceId',
             templateUrl: '/Expense/Reimbursement/Initiator',
         })
         .state('MobileExpenseExpenseLimit', {
             url: '/Expense/Reimbursement/MobileExpenseLimit',
             templateUrl: '/Expense/Reimbursement/MobileExpenseLimit',
         })
        .state('Expense/Reimbursement/report', {
             url: '/Expense/Reimbursement/Search',
             templateUrl: '/Expense/Reimbursement/Search',
            })
        .state('Expense/Reimbursement/reportOther', {
                url: '/Expense/Reimbursement/SearchOtherExpense',
                templateUrl: '/Expense/Reimbursement/SearchOtherExpense',
         })
        .state('Finance/BankKey', {
            url: '/Finance/BankKey/Index',
            templateUrl: '/Finance/BankKey/Index',
        })
        .state('BankKey', {
            url: '/Finance/BankKey/:portfolioId',
            templateUrl: '/Finance/BankKey/approval',
        })
        .state('instance/BankKey', {
            url: '/Finance/InitiatorBankKey/:InstaceId',
            templateUrl: '/Finance/BankKey/Initiator',
        })
        .state('Finance/VendorMaster', {
            url: '/Finance/VendorMaster/Index',
            templateUrl: '/Finance/VendorMaster/Index',
        })
        .state('Finance/VendorMaster/Report', {
            url: '/Finance/VendorMaster/Report',
            templateUrl: '/Finance/VendorMaster/Report',
        })
        .state('VendorMasterCreation', {
            url: '/Finance/InitiatorVendorMaster/:portfolioId',
            templateUrl: '/Finance/VendorMaster/approval',
        })
        .state('instance/VendorMasterCreation', {
            url: '/Finance/VendorMaster/:InstaceId',
            templateUrl: '/Finance/VendorMaster/Index',
        })
        .state('Admin/index', {
            url: '/Admin/index',
            templateUrl: '/Admin/index'
        })
        .state('IT/FacilityIndent', {
            url: '/IT/FacilityIndent/Index',
            templateUrl: '/IT/FacilityIndent/Index'
        })
        .state('IT/FacilityIndent/Report', {
            url: '/IT/FacilityIndent/Report',
            templateUrl: '/IT/FacilityIndent/Report'
        })
        .state('instance/FacilityIndentForm', {
            url: '/IT/FacilityIndent/:InstaceId',
            templateUrl: '/IT/FacilityIndent/Index',
        })
        .state('FacilityIndentForm', {
            url: '/IT/FacilityIndent/:portfolioId/Approval',
            templateUrl: '/IT/FacilityIndent/approval',
        })
        
            //Create
        .state('Finance/AppExpense', {
            url: '/Finance/AppExpense/Index',
            templateUrl: '/Finance/AppExpense/Index',
            })

           //approver
            .state('ApprovalExpenses', {
                url: '/Expense/ApprovalExpenses/:portfolioId',
                templateUrl: '/Finance/AppExpense/approval',
            })

            //initiator
            .state('instance/ApprovalExpenses', {
                url: '/Finance/InitiatorApprovalExpenses/:InstaceId',
                templateUrl: '/Finance/AppExpense/Initiator',
            })

            //Report_appExp
            .state('Report/AppExpense', {
                url: '/AppExpense/AppExp_Report',
                templateUrl: '/Finance/AppExpense/AppExp_Report',
            })

            //GL Account
            //Create
            .state('Finance/GLAccount', {
                url: '/Finance/GLAccount/Create',
                templateUrl: '/Finance/GLAccount/Create',
            })

            //Approval
            .state('GLAccount', {
                url: '/GLAccount/GLAccount/:portfolioId',
                templateUrl: '/Finance/GLAccount/Approval',
            })

        //Emp Confirmation
            .state('HR/EmployeeConfirmation', {
                url: '/HR/EmployeeConfirmation/Index',
                templateUrl: '/HR/EmployeeConfirmation/Index',
            })
            .state('EmployeeConfirmation', {
                url: '/HR/EmployeeConfirmation/:portfolioId',
                templateUrl: '/HR/EmployeeConfirmation/Index',
            })

            //Initiator
            .state('instance/EmployeeConfirmation', {
                url: '/HR/Initiator/:InstaceId',
                templateUrl: '/HR/EmployeeConfirmation/Initiator',
            })

            //Report_EmpConf
            .state('Report/EmpConf', {
                url: '/EmployeeConfirmation/EmpConf_Report',
                templateUrl: '/HR/EmployeeConfirmation/EmpConf_Report',
            })

       // ship IT
            .state('SCM/ShipIT', {
                url: '/SCM/ShipIT/index',
                templateUrl: '/SCM/ShipIT/index',
            })

        // OMS
        .state('OMS/MBDINFO', {
            url: '/OMS/MBDDeclaration/MBDINFO',
            templateUrl: '/OMS/MBDDeclaration/MBDINFO',
        })

        .state('OMS/MBDDeclaration', {
            url: '/OMS/MBDDeclaration/MBDDeclaration',
            params: {
                MBDID: '0'
            },
           templateUrl: '/OMS/MBDDeclaration/MBDDeclaration',
        })

         .state('OMS/HOMBDIFNO', {
             url: '/OMS/HOMBDDeclaration/HOMBDIFNO',
             templateUrl: '/OMS/HOMBDDeclaration/HOMBDIFNO',
         })

              .state('OMS/HOMMBDIFNO', {
                  url: '/OMS/HOMBDDeclaration/HOMMBDIFNO',
                  templateUrl: '/OMS/HOMBDDeclaration/HOMMBDIFNO',
              })

        .state('OMS/HOMBDDeclarationInfo', {
            url: '/OMS/HOMBDDeclaration/HOMBDDeclarationInfo',
            params: {
                MBDID: '0'
            },
            templateUrl: '/OMS/HOMBDDeclaration/HOMBDDeclarationInfo',
        })

         .state('OMS/SMBDIFNO', {
             url: '/OMS/SMBDDeclaration/Index',
             templateUrl: '/OMS/SMBDDeclaration/Index',
         })

        .state('OMS/SMBDDeclarationInfo', {
            url: '/OMS/SMBDDeclaration/STATEMBDApproval',
            params: {
                MBDID: '0'
            },
            templateUrl: '/OMS/SMBDDeclaration/STATEMBDApproval',
        })

           .state('OMS/SHMBDIFNO', {
               url: '/OMS/SHMBDDeclaration/Index',
               templateUrl: '/OMS/SHMBDDeclaration/Index',
           })
        
        .state('OMS/SHMBDDeclarationInfo', {
            url: '/OMS/SHMBDDeclaration/SHMBDDecl',
            params: {
                MBDID: '0'
            },
            templateUrl: '/OMS/SHMBDDeclaration/SHMBDDecl',
        })

              .state('OMS/HEADOPERATIONMBDINFO', {
                  url: '/OMS/HEADOPERATIONMBD/Index',
                  templateUrl: '/OMS/HEADOPERATIONMBD/Index',
              })

            .state('OMS/HEADOPERATIONMBDDECL', {
                url: '/OMS/HEADOPERATIONMBD/HEADOPERATIONMBDDECL',
                params: {
                    MBDID: '0'
                },
                templateUrl: '/OMS/HEADOPERATIONMBD/HEADOPERATIONMBDDECL',
            })


          .state('OMS/SCMMMBDIFNO', {
              url: '/OMS/SCMMBDDeclaration/Index',
              templateUrl: '/OMS/SCMMBDDeclaration/Index',
          })

         .state('OMS/SCMMBDDeclaration', {
             url: '/OMS/SCMMBDDeclaration/SCMMBDDecl',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/SCMMBDDeclaration/SCMMBDDecl',
         })
        
         .state('OMS/SSCMMMBDIFNO', {
             url: '/OMS/SSCMMBDDeclaration/Index',
             templateUrl: '/OMS/SSCMMBDDeclaration/Index',
         })

         .state('OMS/SSCMMBDDeclaration', {
             url: '/OMS/SSCMMBDDeclaration/SSCMMBDDecl',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/SSCMMBDDeclaration/SSCMMBDDecl',
         })

            .state('OMS/MBDUSERINFO', {
                url: '/OMS/MBDUser/Index',
                templateUrl: '/OMS/MBDUser/Index',
            })

             .state('OMS/USERMBDINFO', {
                 url: '/OMS/MBDUser/UserMBD',
                 templateUrl: '/OMS/MBDUser/UserMBD',
             })

         .state('OMS/MBDVIEWINFO', {
             url: '/OMS/MBDVIEW/Index',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/MBDVIEW/Index',
         })

        .state('OMS/HEADENGMBDINFO', {
            url: '/OMS/HEADENGMBDAPPROVAL/HEADENGMBDINFO',
            templateUrl: '/OMS/HEADENGMBDAPPROVAL/HEADENGMBDINFO',
        })

         .state('OMS/HEADENGMBDDECLARATION', {
             url: '/OMS/HEADENGMBDAPPROVAL/HEADENGMBDDECLARATION',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/HEADENGMBDAPPROVAL/HEADENGMBDDECLARATION',
         })

        //

         .state('OMS/HEADFINANCEMBDINFO', {
             url: '/OMS/HEADFINANCEMBD/Index',
             templateUrl: '/OMS/HEADFINANCEMBD/Index',
         })

         .state('OMS/HEADFINANCEMBDDECLARATION', {
             url: '/OMS/HEADFINANCEMBD/HEADFINANCEMBDDECL',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/HEADFINANCEMBD/HEADFINANCEMBDDECL',
         })

         .state('OMS/CEOGOMSMBDINFO', {
             url: '/OMS/CEOGOMSMBD/Index',
             templateUrl: '/OMS/CEOGOMSMBD/Index',
         })

         .state('OMS/CEOGOMSMBDDECLARATION', {
             url: '/OMS/CEOGOMSMBD/CEOGOMSMBDDECL',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/CEOGOMSMBD/CEOGOMSMBDDECL',
         })

          .state('OMS/HOBMBDIFNO', {
              url: '/OMS/HOMBDDeclaration/HOBMBDIFNO',
              templateUrl: '/OMS/HOMBDDeclaration/HOBMBDIFNO',
          })

         .state('OMS/HOBLADEMBDDECLARATION', {
             url: '/OMS/HOMBDDeclaration/HOBLADEMBDDeclaration',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/HOMBDDeclaration/HOBLADEMBDDeclaration',
         })

        .state('OMS/HOFINANCEMBDINFO', {
            url: '/OMS/HOFINANCE/HOFINANCEMBDINFO',
            templateUrl: '/OMS/HOFINANCE/HOFINANCEMBDINFO',
        })

         .state('OMS/HOFINANCEMBDDECL', {
             url: '/OMS/HOFINANCE/HOFINANCEMBDDECLARATION',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/HOFINANCE/HOFINANCEMBDDECLARATION',
         })

        .state('OMS/SFCMBDINFO', {
            url: '/OMS/SFCMBD/SFCMBDINFO',
            templateUrl: '/OMS/SFCMBD/SFCMBDINFO',
        })

         .state('OMS/SFCMBDDECL', {
             url: '/OMS/SFCMBD/SFCMBDDECL',
             params: {
                 MBDID: '0'
             },
             templateUrl: '/OMS/SFCMBD/SFCMBDDECL',
         })


         //.state('OMS/MBDDeclaration', {
         //    url: '/OMS/MBDDeclaration/MBDDeclaration/:MBDID',
         //    templateUrl: function (params) { return '/OMS/MBDDeclaration/MBDDeclaration?MBDID=' + params.MBDID },
         //})

            //Price Change - Index
            .state('SCM/PriceChange', {
                url: '/SCM/PriceChange/Index',
                templateUrl: '/SCM/PriceChange/Index',
            })

            //Price Change - Initiator
            .state('instance/PriceChange', {
                url: '/SCM/InitiatorPriceChange/:InstaceId',
                templateUrl: '/SCM/PriceChange/Initiator',
            })

            //Price Change - Approval
            .state('PriceChange', {
                url: '/PriceChange/Approval/:portfolioId',
                templateUrl: '/SCM/PriceChange/Approval',
            })

            //Price Change - Report
            .state('Report/PriceChange', {
                url: '/PriceChange/PriceChangeReport',
                templateUrl: '/SCM/PriceChange/PriceChangeReport',
            })

            ////Need Amendment
            .state('Amedment/PriceChange', {
                url: '/PriceChange/NeedAmendment/:portfolioId',
                templateUrl: '/SCM/PriceChange/NeedAmendment',
            })

            //Vendor BU
            //Create
            .state('Finance/VendorBlock', {
                url: '/Finance/VendorBlock/Index',
                templateUrl: '/Finance/VendorBlock/Index',
            })

            //Vendor BU
            //approver       
            .state('VendorBlock', {
                url: '/VendorBlock/approval/:portfolioId',
                templateUrl: '/Finance/VendorBlock/approval',
            })
            .state('instance/VendorBlock', {
                url: '/Finance/InitiatorVendorBlock/:InstaceId',
                templateUrl: '/Finance/VendorBlock/Initiator',
            })
            ////NeedCorrection
            .state('NeedCorrection/VendorBlock', {
                url: '/VendorBlock/NeedCorrection/:portfolioId',
                templateUrl: '/Finance/VendorBlock/NeedCorrection',
            })           
            
            //VBUReport
            .state('VendorBlockReport/VendorBlock', {
                url: '/Finance/VendorBlock/VendorBlockReport',
                templateUrl: '/Finance/VendorBlock/VendorBlockReport',
            })

            .state('Finance/ValidateData', {
                url: '/Finance/ValidateData/Index',
                templateUrl: '/Finance/ValidateData/Index',
            })
            

    }
]);