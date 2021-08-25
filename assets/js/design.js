$(function() {
    "use strict";
    skinChanger();
    CustomScrollbar();    
    CustomPageJS();
});

//Skin changer
function skinChanger() {
    $('.right-sidebar .choose-skin li').on('click', function() {
        var $body = $('body');
        var $this = $(this);
        var existTheme = $('.right-sidebar .choose-skin li.active').data('theme');
        $('.right-sidebar .choose-skin li').removeClass('active');
        $body.removeClass('theme-' + existTheme);
        $this.addClass('active');
        $body.addClass('theme-' + $this.data('theme'));
    });
}

// All Custom Scrollbar JS
function CustomScrollbar() {
    
    $('.right_menu .slim_scroll').slimscroll({
        height: 'calc(100vh - 50px)',
        color: 'rgba(0,0,0,0.6)',
        position: 'right',
        size: '5px',
        alwaysVisible: false,
        borderRadius: '3px',
        railBorderRadius: '0'
    });

    $('.cwidget-scroll').slimscroll({
        height: '306px',
        color: 'rgba(0,0,0,0.4)',
        size: '5px',
        alwaysVisible: false,
        borderRadius: '3px',
        railBorderRadius: '2px'
    });
    
    $('.right-sidebar .slim_scroll').slimscroll({
        height: 'calc(100vh - 100px)',
        color: 'rgba(0,0,0,0.4)',
        size: '5px',
        alwaysVisible: false,
        borderRadius: '3px',
        railBorderRadius: '0'
    });
   
}


function CustomPageJS() {
     
    $(".boxs-close").on('click', function(){
        var element = $(this);
        var cards = element.parents('.card');
        cards.addClass('closed').fadeOut();
    });

    // Theme Light and Dark  ============
    $('.theme-light-dark .t-dark').on('click', function() {
        $('body').toggleClass('menu_dark');
    });

    $(".menu-sm").on('click',function() {
        $("body").toggleClass("menu_sm");
    });

    // Right bar open close  ============
    // $(".minileftbar .notifications").on('click',function() {
    //     $(".right_menu .notif-menu").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
    //     if ($(".right_menu .notif-menu").hasClass('open')) {
    //         $('.overlay').fadeIn();
    //     } else {
    //         $('.overlay').fadeOut();
    //     }
    // });

    // $(".minileftbar .task").on('click',function() {
    //     $(".right_menu .task-menu").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
    //     if ($(".right_menu .task-menu").hasClass('open')) {
    //         $('.overlay').fadeIn();
    //     } else {
    //         $('.overlay').fadeOut();
    //     }
    // });

    $(".minileftbar .menuapp-btn, #product-catlog .catlog-close").on('click',function() {
        $("#product-catlog").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
        if ($("#product-catlog").hasClass('open')) {
            $('.overlay').fadeIn();
        } else {
            $('.overlay').fadeOut();
        }
    });

    $(".minileftbar .pattern-btn, #pattern-catlog .catlog-close").on('click',function() {
        $("#pattern-catlog").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
        if ($("#pattern-catlog").hasClass('open')) {
            $('.overlay').fadeIn();
        } else {
            $('.overlay').fadeOut();
        }
    });

    $(".minileftbar .shape-btn, #shape-catlog .catlog-close").on('click',function() {
        $("#shape-catlog").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
        if ($("#shape-catlog").hasClass('open')) {
            $('.overlay').fadeIn();
        } else {
            $('.overlay').fadeOut();
        }
    });

    $(".minileftbar .js-right-sidebar").on('click',function() {
        $(".right_menu #rightsidebar").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
        if ($(".right_menu #rightsidebar").hasClass('open')) {
            $('.overlay').fadeIn();
        } else {
            $('.overlay').fadeOut();
        }
    });
    
    $('.minileftbar .bars').on('click',function() {
        $('.right_menu .sidebar').toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
        if ($('.right_menu .sidebar').hasClass('open stretchRight')) {
            $('.overlay').fadeIn();
        } else {
            $('.overlay').fadeOut();
        }
    });

    $('.overlay').on('click',function() {
        $('.open.stretchRight').removeClass('open stretchRight');
        $(this).fadeOut();
    });

    // Search with sortcut menu ===    
    $(".btn_overlay").on('click',function(){
        $(".overlay_menu").fadeToggle(200);
        $(this).toggleClass('btn-open').toggleClass('btn-close');
    });
    
    $('.overlay_menu .btn').on('click', function(){
        $(".overlay_menu").fadeToggle(200);   
        $(".overlay_menu button.btn").toggleClass('btn-open').toggleClass('btn-close');
        open = false;
    });

    $('.form-control').on("focus", function() {
        $(this).parent('.input-group').addClass("input-group-focus");
    }).on("blur", function() {
        $(this).parent(".input-group").removeClass("input-group-focus");
    });
}


$('#zoom-in').on('click', function(){
    zoomIn();
});

$('#zoom-out').on('click', function(){
    zoomOut();
});

function loadPatternImages(path) {
    DesignProUtility.getImages(path).done(function(data) {
        var html = "";
        $(data).find("a").attr("href", function (i, val) {
            if (val.match(/.(jpe?g|png|svg|gif)$/)) {
                html += '<li><img src="' + path + val + '"></li>';
            }
        });
        $("#pattern-catlog ul.menu").append(html);

        $("#pattern-catlog ul.menu li img").on('click',function() {
            addPatternImage(this);
        });
    }); 
}

function loadShapeImages(path) {
    DesignProUtility.getImages(path).done(function(data) {
        var html = "";
        $(data).find("a").attr("href", function (i, val) {
            if (val.match(/.(jpe?g|png|svg|gif)$/)) {
                html += '<li><img src="' + path + val + '" ></li>';
            }
        });
        $("#shape-catlog ul.menu").append(html);

        $("#shape-catlog ul.menu li img").on('click',function() {
            addShapeImage(this);
        });
    }); 
}

//.menu_sm .sidebar .list li:hover .ml-menu
// $("#leftsidebar ul.list li.menu-toggle").on('click',function(){ 
//     var flag = $(this).hasClass("open");
//     $("#leftsidebar ul.list li.menu-toggle").removeClass('open');
//     if(!flag) {
//         $(this).addClass('close');
//     }
// });

function addShapeImage(obj){
    addImage($(obj)[0].src, 1, 1);
}

function save() {
    this.href = canvas.toDataURL({
        format: 'png',
        quality: 0.8
    });
    this.download = 'canvas.png'
}


// var dropzone = new Dropzone('#demo-upload', {
//     previewTemplate: document.querySelector('#preview-template').innerHTML,
//     parallelUploads: 2,
//     thumbnailHeight: 120,
//     thumbnailWidth: 120,
//     maxFilesize: 3,
//     filesizeBase: 1000,
//     thumbnail: function(file, dataUrl) {
//       if (file.previewElement) {
//         file.previewElement.classList.remove("dz-file-preview");
//         var images = file.previewElement.querySelectorAll("[data-dz-thumbnail]");
//         for (var i = 0; i < images.length; i++) {
//           var thumbnailElement = images[i];
//           thumbnailElement.alt = file.name;
//           thumbnailElement.src = dataUrl;
//         }
//         setTimeout(function() { file.previewElement.classList.add("dz-image-preview"); }, 1);
//       }
//     }
  
//   });