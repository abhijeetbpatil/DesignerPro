$(function() {
    "use strict";
    skinChanger();
    CustomScrollbar();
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

 
// canvas.on('mouse:wheel', function(opt) {
//     var delta = opt.e.deltaY;
//     console.log('delta '+ delta);
//     var zoom = canvas.getZoom();
//     zoom *= 0.999 ** delta;
//     if (zoom > 10) zoom = 10;
//     if (zoom < 0.01) zoom = 0.01; 
//     canvas.zoomToPoint({ x: Cw / 2, y: Ch/2 }, zoom);
//     opt.e.preventDefault();
//     opt.e.stopPropagation();
//     //$('.version-info').text(zoom);
// });

// $("#canvas-size-resize").on('change', function(){
//     var value = $(this).val();
//     // // var selectedObject = canvas.getActiveObject();    
//     // // selectedObject.width = selectedObject.width * value;
//     // // selectedObject.height = selectedObject.height * value;
//     // // canvas.renderAll();
//     var zoom = canvas.getZoom();
//     zoom *= value/100;
//     if (zoom > 20) zoom = 20;
//     if (zoom < 0.01) zoom = 0.01;
//     canvas.zoomToPoint({ x: Cw / 2, y: Ch/2 }, zoom);
//     canvas.renderAll();
// });

// $('#upload-images').change(function() {    
//     for (var i = 0; i < $(this)[0].files.length; i++) {
//         $("#images-catlog ul.list-unstyled.menu").append('<li><img src="'+window.URL.createObjectURL(this.files[i])+'" /></li>');
//     }
// });

var $fileInput = $('#upload-images');
var $droparea = $('.file-drop-area');

// highlight drag area
$fileInput.on('dragenter focus click', function() {
  $droparea.addClass('is-active');
});

// back to normal state
$fileInput.on('dragleave blur drop', function() {
  $droparea.removeClass('is-active');
});

// change inner text
$fileInput.on('change', function() {
    var html = "";
    for (var i = 0; i < $(this)[0].files.length; i++) {
       html += '<li class="relative"><img src="'+window.URL.createObjectURL(this.files[i])+'" /> <span class="img-remove" id="close' + i + '" onclick="remove('+ i +')" >&times;</span> </li>' ;
    }
    $("#images-catlog ul.upload-image-preview").append(html);

    $("#images-catlog ul.upload-image-preview li img").on('click',function() {
        addImage($(this)[0].src, 1, 1);
    });
});

function remove(id){    
    $("#close"+ id).closest("li").remove();
}

$(".boxs-close").on('click', function(){
    var element = $(this);
    var cards = element.parents('.card');
    cards.addClass('closed').fadeOut();
});

$('.theme-light-dark .t-dark').on('click', function() {
    $('body').toggleClass('menu_dark');
});

$(".menu-sm").on('click',function() {
    $("body").toggleClass("menu_sm");
});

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

$(".minileftbar .image-add-btn, #images-catlog .catlog-close").on('click',function() {
    $("#images-catlog").toggleClass("open stretchRight").siblings().removeClass('open stretchRight');
    if ($("#images-catlog").hasClass('open')) {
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

$("#upload-image").on('change', function (e) {			
    var reader = new FileReader();
    reader.onload = function (event) { 
        var imgObj = new Image();
        imgObj.src = event.target.result;
        imgObj.onload = function () {			
            var image = new fabric.Image(imgObj);
            image.set({
                originX:'left',
                originY:'top'
            });
            canvas.add(image);
            canvas.renderAll();			 
        }			
    }
    reader.readAsDataURL(e.target.files[0]);
});

$("#canvas-drawing-mode").on('click',function() {

    if(getFreeDrawingMode())
    {
        setFreeDrawingMode(false);
        $(this).text('Enter Drawing Mode');
    }
    else
    {
        setFreeDrawingMode(true);
        $(this).text('Cancel Drawing Mode');  
    }

})


// $('.overlay').on('click',function() {
//     $('.open.stretchRight').removeClass('open stretchRight');
//     $(this).fadeOut();
// });
   
// $(".btn_overlay").on('click',function(){
//     $(".overlay_menu").fadeToggle(200);
//     $(this).toggleClass('btn-open').toggleClass('btn-close');
// });

// $('.overlay_menu .btn').on('click', function(){
//     $(".overlay_menu").fadeToggle(200);   
//     $(".overlay_menu button.btn").toggleClass('btn-open').toggleClass('btn-close');
//     open = false;
// });

// $('.form-control').on("focus", function() {
//     $(this).parent('.input-group').addClass("input-group-focus");
// }).on("blur", function() {
//     $(this).parent(".input-group").removeClass("input-group-focus");
// });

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
            addImage($(this)[0].src, 1, 1);
        });
    }); 
}

$("#shadow-color").on('change', function () {
    shadowify();
})

$("#shadow-blur").on('change', function () {
    shadowify();
})

$("#shadow-offset-x").on('change', function () {
    shadowify();
})

$("#shadow-offset-y").on('change', function () {
    shadowify();
})

$("#play3ddesign").on('click', function(){
    objectVisualizer.autoRotateStart();
});

$("#pause3ddesign").on('click', function(){
    objectVisualizer.autoRotateStop();
});

$("#change3DObjectColor li").on('click', function(){
    var value = $(this).attr('data-color');
    objectVisualizer.colorChange(value);
});

 

function toggel3DView() {

    if($(".action-panel").hasClass('displaynone'))
    {
        $(".action-panel").removeClass('displaynone');
        $(".3d-action-panel").addClass('displaynone');
    }
    else
    {
        $(".action-panel").addClass('displaynone');
        $(".3d-action-panel").removeClass('displaynone');
    }
}


function savetoPNG() {
    var link = document.createElement("a");
    link.href = rasterize(3);
      link.download = "helloWorld.png";
     link.click();
}

function savetoSVG() {
    var link = document.createElement("a");
    link.href = canvas.toDataURL({format: 'png', multiplier: 3});
      link.download = "helloWorld.png";
     link.click();
}



//https://unpkg.com/browse/hotkeys-js@3.8.7/dist/hotkeys.js
hotkeys('right,left,up,down,ctrl+right,ctrl+left,ctrl+up,ctrl+down,del,esc,tab,backspace,space,insert,home,end', function (event, handler){
    switch (handler.key) {
      case 'right': moveRight(5);
        break;
      case 'left': moveLeft(5);
        break;
      case 'up': moveTop(5);
        break;
      case 'down': moveBottom(5);
        break;
      case 'ctrl+right': moveRight(1);
        break;
      case 'ctrl+left': moveLeft(1);
        break;
      case 'ctrl+up': moveTop(1);
        break;
      case 'ctrl+down': moveBottom(1);
        break;
      case 'del': removeSelected();
        break;     
      case 'esc': deSelect();
        break; 
      case 'tab': ;
        break;    
      case 'backspace': ;
        break; 
      case 'space': ;
        break; 
      case 'insert': ;
        break; 
      case 'home': ;
        break; 
      case 'end': ;
        break; 
      default: ;
    }
  });