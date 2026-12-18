/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
$(function () {
    $("body").click(function (e) {
        if (e.target.id == "sidebar-menu" || $(e.target).parents("#sidebar-menu").size()) {
            //alert("Inside div");
        } else {
            //alert("Outside div");
            //  $(".menu_section ul li ul").slideUp();

            var isVisible = $('ul.child_menu').is(':visible');
            if (isVisible) {
                $('.menu_section ul li').find('ul:visible:last').css('display', 'none');
            }

        }
    });
})

/* Sidebar Menu active class */
$(function () {
    var url = window.location;
    $('#sidebar-menu a[href="' + url + '"]').parent('li').addClass('current-page');
    $('#sidebar-menu a').filter(function () {
        return this.href == url;
    }).parent('li').addClass('current-page').parent('ul').slideDown().parent().addClass('active');
});

/** ******  /left menu  *********************** **/
/** ******  right_col height flexible  *********************** **/
$(".right_col").css("min-height", $(window).height());
$(window).resize(function () {
    $(".right_col").css("min-height", $(window).height());
});
/** ******  /right_col height flexible  *********************** **/
