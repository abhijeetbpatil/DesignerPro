function pad(str, length) {
    while (str.length < length) {
      str = '0' + str;
    }
    return str;
}

var DesignProUtility = {

    //store value in session storage for after refresh use
    setSessionItem: function (key, data) {
        window.sessionStorage.setItem(key, data);
    },

    //get value form session storage
    getSessionItem: function (key) {
        return window.sessionStorage.getItem(key);
    },

    //remove from session storage
    removeSessionItem: function (key) {
        window.sessionStorage.removeItem(key);
    },

    //clear session storage
    clearSessionItem: function () {
        window.sessionStorage.clear();
    },

    //browser command to copy
    copyToClipBoard: function () {
        document.execCommand("copy");
        document.body.removeChild(copyLinkTextArea);
    },

    capitalize: function (string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    },

    getRandomNumber: function (min, max) {
        return Math.random() * (max - min) + min;
    },

    getRandomLeftTop : function (min, max) {
        return {
            left: fabric.util.getRandomInt(min, max),
            top: fabric.util.getRandomInt(min, max)
        };
    },

    getRandomInt: function(min, max) {
       return fabric.util.getRandomInt(min, max);
    },
 
    getRandomColor: function() {
        return (
          pad(fabric.util.getRandomInt(0, 255).toString(16), 2) +
          pad(fabric.util.getRandomInt(0, 255).toString(16), 2) +
          pad(fabric.util.getRandomInt(0, 255).toString(16), 2)
        );
    },
       

    //get list of images
    getImages: function (path) {
        var folder = path;       
        return $.ajax({
            url: folder,
            type: 'GET'          
        });       
    },

    CreateColorPalet: function () {

        $(".color-selector").spectrum({
            color: "#000",            
            showInput: true,
            showInitial: true,
            allowEmpty: true,
            showAlpha: true,
            showPalette: true,
            className: "full-spectrum",            
            showSelectionPalette: true,
            maxPaletteSize: 10,
            preferredFormat: "hex",
            localStorageKey: "spectrum.color",
            allowEmpty: true,
            hideAfterPaletteSelect: true,
            move: function (color) {

            },
            show: function () {

            },
            beforeShow: function () {

            },
            hide: function () {

            },
            change: function () {
                //applyColorChange();
            },
            palette: [["rgb(0, 0, 0)", "rgb(67, 67, 67)", "rgb(102, 102, 102)",
                                "rgb(204, 204, 204)", "rgb(217, 217, 217)", "rgb(255, 255, 255)", "rgba(0, 255, 240, 0)"],
                                ["rgb(152, 0, 0)", "rgb(255, 0, 0)", "rgb(255, 153, 0)", "rgb(255, 255, 0)", "rgb(0, 255, 0)",
                                "rgb(0, 255, 255)", "rgb(74, 134, 232)", "rgb(0, 0, 255)", "rgb(153, 0, 255)", "rgb(255, 0, 255)", "rgb(76, 17, 48)"],
                                ["rgb(230, 184, 175)", "rgb(244, 204, 204)", "rgb(252, 229, 205)", "rgb(255, 242, 204)", "rgb(217, 234, 211)",
                                "rgb(208, 224, 227)", "rgb(201, 218, 248)", "rgb(207, 226, 243)", "rgb(217, 210, 233)", "rgb(234, 209, 220)",
                                "rgb(221, 126, 107)", "rgb(234, 153, 153)", "rgb(249, 203, 156)", "rgb(255, 229, 153)", "rgb(182, 215, 168)",
                                "rgb(162, 196, 201)", "rgb(164, 194, 244)", "rgb(159, 197, 232)", "rgb(180, 167, 214)", "rgb(213, 166, 189)",
                                "rgb(204, 65, 37)", "rgb(224, 102, 102)", "rgb(246, 178, 107)", "rgb(255, 217, 102)", "rgb(147, 196, 125)",
                                "rgb(118, 165, 175)", "rgb(109, 158, 235)", "rgb(111, 168, 220)", "rgb(142, 124, 195)", "rgb(194, 123, 160)",
                                "rgb(166, 28, 0)", "rgb(204, 0, 0)", "rgb(230, 145, 56)", "rgb(241, 194, 50)", "rgb(106, 168, 79)",
                                "rgb(69, 129, 142)", "rgb(60, 120, 216)", "rgb(61, 133, 198)", "rgb(103, 78, 167)", "rgb(166, 77, 121)",
                                "rgb(91, 15, 0)", "rgb(102, 0, 0)", "rgb(120, 63, 4)", "rgb(127, 96, 0)", "rgb(39, 78, 19)",
                                "rgb(12, 52, 61)", "rgb(28, 69, 135)", "rgb(7, 55, 99)", "rgb(32, 18, 77)"]
                             ]
        });
    },

    showNotificationInfo: function(type,message) {

        var messageType = '';
        var allowDismiss = true;
        var placementFrom = 'top';
        var placementAlign = 'right';
        var animateEnter = ''; //'animated fadeInDown';
        var animateExit = ''; //'animated fadeOutUp';

        if(type == 'error') {
            messageType = 'bg-red';
        }
        else if(type == 'success') {
            messageType = 'bg-green';
        }
        else if(type == 'warning') {
            messageType = 'bg-orange';
        }
        else if(type == 'info') {
            messageType = 'bg-blue';
        }
        else
        {
            messageType = 'bg-black';
        }
         
        $.notify({
            message: message
        },
        {
            type: messageType,
            allow_dismiss: allowDismiss,
            newest_on_top: true,
            offset: {
                x : 50,
                y: 10
            },
			spacing: 10,
			delay: 1000,
			timer: 1000,
            placement: {
                from: placementFrom,
                align: placementAlign
            },
            animate: {
                enter: animateEnter,
                exit: animateExit
            },
            template: '<div data-notify="container" class="bootstrap-notify-container alert alert-dismissible {0} ' + (allowDismiss ? "" : "") + '" role="alert">' +
            '<button type="button" aria-hidden="true" class="close" data-notify="dismiss">×</button>' +
            '<span data-notify="icon"></span> ' +
            '<span data-notify="title">{1}</span> ' +
            '<span data-notify="message">{2}</span>' +
            '<div class="progress" data-notify="progressbar">' +
            '<div class="progress-bar progress-bar-{0}" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div>' +
            '</div>' +
            '<a href="{3}" target="{4}" data-notify="url"></a>' +
            '</div>'             
        });
    }

};
