(function () {
    'use strict';

    var app = angular.module('app', [
        'ngAnimate',
        'ngSanitize',
        'ui.router',
        'ui.bootstrap',
        'ui.jq',
        'angucomplete-alt'
    ]);
    
    app.constant('config', {
        apiUrl: 'http://localhost:50530/api/',
        //apiUrl: 'https://apps.suzlon.com/SavvionMigration/api/',
        //apiUrl: 'https://uat-mob.suzlon.com/sez/api/',
        loginUrl: 'https://mob.suzlon.com/wsad/api/',
        //loginUrl: 'https://uat-mob.suzlon.com/wsad/api/',
        //loginUrl: 'http://localhost:60152/api/',
        tokenUrl: 'auth/ad',
        baseUrl: '/',
        //baseUrl: '/Sez/',
        enableDebug: true,
        SessionStorageExpireTime: 1 // in Minutes
    });

})();


