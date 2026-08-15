/**
 * Created by eruiz on 11/11/2015
 */
(function() {
    'use strict';

    angular.module('oTask')
        .config(config);

    function config($stateProvider, $urlRouterProvider) {
        
        $urlRouterProvider.otherwise('/taskView');
        $stateProvider
            .state('taskView', {
                url: '/taskView',
                templateUrl: 'views/task-view/taskView.html',
                controller: 'TaskViewController as vm'
            })
            .state('placeholder', {
                url: '/placeholder',
                templateUrl: 'views/task-view/placeholder.html'
            })
             .state('login', {
                url: '/login',
                redirectTo: 'placeholder',
                templateUrl: 'views/task-view/login.html'
            })
             .state('signup', {
                url: '/signup',
                redirectTo: 'placeholder',
                templateUrl: 'views/task-view/signup'
            })
    }
})();
