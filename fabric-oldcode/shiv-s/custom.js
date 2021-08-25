
var SHIVSWAROOP = {


    PushTextonCanvas: function (langauge) {

        var selectedOptions = $("#search-names option:selected");
        var selectedText = "";

        if (selectedOptions.length > 0) {
            if (langauge === 'marathi') {
                $("#font-family option[default='Marathi']").prop('selected', true);
            }
            else {
                $("#font-family option[default='English']").prop('selected', true);
            }

            $.each(selectedOptions, function (key, value) {

                if (langauge === 'marathi') {
                    selectedText = $(value).attr('dataM');
                }
                else {
                    selectedText = $(value).attr('dataE');
                }				
                var textData1 = new fabric.Text(selectedText, {                   
                    fontFamily: 'helvetica',
                    fill: '#000',
                    originX: 'left',
                    originY:'top',
                    fontSize: 160
                });
                textData1.fontFamily = $("#font-family").val().toLowerCase();
                $("#text").css('font-family', $("#font-family").val().toLowerCase());
			  	
                canvas.add(textData1);
                $('#search-names').val('').trigger("chosen:updated");
            });
        }
        else {
            alert('Please select name');
        }

    },

    DrawBlankPlate: function () {

        var rect1 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 3.6,
            width: 400, //490-368
            height: 160, //162-122
            originX: "center",
            originY: "center"

        });

        var rect2 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 1.6,
            width: 390, //475-357
            height: 150, //147-111
            originX: "center",
            originY: "center"
        });
		
		var textName = new fabric.Text('{edñdén / ', {
            fontFamily: 'SHREE-DEV-0700',
            angle: -90,        
            fill: '#000000',
			fontSize:14,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:176,
			top:70
        });
		
		
		var textNumber = new fabric.Text('0231-2620843', {
            fontFamily: 'Calibri',
            angle: -90,        
            fill: '#000000',
			fontSize:10,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:179,
			top:10
        });

        var group = new fabric.Group([rect1, rect2, textName, textNumber], {
			originX: "left",
            originY: "top"
        });

        canvas.add(group);


    },

    DrawBlankPlateRounded: function () {
		
		
		var rect1 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 3.6,
            width: 400, //490-368
            height: 160, //162-122
            originX: "center",
            originY: "center",
			rx: 10,
            ry: 10

        });

        var rect2 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 1.6,
            width: 390, //475-357
            height: 150, //147-111
            originX: "center",
            originY: "center",
			rx: 7,
            ry: 7
        });        

       var textName = new fabric.Text('{edñdén / ', {
            fontFamily: 'SHREE-DEV-0700',
            angle: -90,        
            fill: '#000000',
			fontSize:14,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:176,
			top:70
        });
		
		
		var textNumber = new fabric.Text('0231-2620843', {
            fontFamily: 'Calibri',
            angle: -90,        
            fill: '#000000',
			fontSize:10,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:179,
			top:10
        });

        var group = new fabric.Group([rect1, rect2, textName, textNumber], {
			originX: "left",
            originY: "top"
        });

        canvas.add(group);


    },

    DrawBlankPlateDashed: function () {
		
		
		 var rect1 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 3.6,
            width: 400, //490-368
            height: 160, //162-122
            originX: "center",
            originY: "center"

        });

        var rect2 = new fabric.Rect({
            stroke: '#000',
            fill: '#FFFFFF',
            strokeWidth: 1.6,
            width: 390, //475-357
            height: 150, //147-111
            originX: "center",
            originY: "center",
			strokeDashArray: [10, 5] 
        });

        var textName = new fabric.Text('{edñdén / ', {
            fontFamily: 'SHREE-DEV-0700',
            angle: -90,        
            fill: '#000000',
			fontSize:14,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:176,
			top:70
        });
		
		
		var textNumber = new fabric.Text('0231-2620843', {
            fontFamily: 'Calibri',
            angle: -90,        
            fill: '#000000',
			fontSize:10,           
            fontWeight: 'bold',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top",
			left:179,
			top:10
        });

        var group = new fabric.Group([rect1, rect2, textName, textNumber], {
			originX: "left",
            originY: "top"
        });

        canvas.add(group);


    },

    DrawPlate: function (number) {

        switch (parseInt(number, 10)) {
            case 1:
                {
                    var group = canvas.getActiveObject();
                    group.set({ hasBorders: false });
                    var clone1 = fabric.util.object.clone(group);
                    clone1.set({
                        hasBorders: false,
                        top: 2
                    });
                    canvas.add(clone1);

                    canvas.remove(group)
                    canvas.deactivateAll().renderAll();
                    break;
                }
            case 2:
                {
                    var group = canvas.getActiveObject();
                    group.set({ hasBorders: false });
                    var clone1 = fabric.util.object.clone(group);
                    clone1.set({
                        hasBorders: false,
                        top: 2
                    });
                    canvas.add(clone1);

                    var clone2 = fabric.util.object.clone(group);
                    clone2.set({
                        hasBorders: false,
                        top: 177
                    });
                    canvas.add(clone2);

                    canvas.remove(group)
                    canvas.deactivateAll().renderAll();
                    break;
                }
            case 3:
                {
                    var group = canvas.getActiveObject();
                    group.set({ hasBorders: false });
                    var clone1 = fabric.util.object.clone(group);
                    clone1.set({
                        hasBorders: false,
                        top: 2
                    });
                    canvas.add(clone1);

                    var clone2 = fabric.util.object.clone(group);
                    clone2.set({
                        hasBorders: false,
                        top: 177
                    });
                    canvas.add(clone2);

                    var clone3 = fabric.util.object.clone(group);
                    clone3.set({
                        hasBorders: false,
                        top: 352
                    });
                    canvas.add(clone3);

                    canvas.remove(group)
                    canvas.deactivateAll().renderAll();
                    break;
                }
            case 4:
                {
                    var group = canvas.getActiveObject();
                    group.set({ hasBorders: false });
                    var clone1 = fabric.util.object.clone(group);
                    clone1.set({
                        hasBorders: false,
                        top: 2
                    });
                    canvas.add(clone1);

                    var clone2 = fabric.util.object.clone(group);
                    clone2.set({
                        hasBorders: false,
                        top: 177
                    });
                    canvas.add(clone2);

                    var clone3 = fabric.util.object.clone(group);
                    clone3.set({
                        hasBorders: false,
                        top: 352
                    });
                    canvas.add(clone3);
                    var clone4 = fabric.util.object.clone(group);
                    clone4.set({
                        hasBorders: false,
                        top: 527
                    });
                    canvas.add(clone4);

                    canvas.remove(group)
                    canvas.deactivateAll().renderAll();
                    break;
                }
            default:
                {
                    break;
                }
        }

    },

    AddImage: function (filePath) {
        fabric.Image.fromURL(filePath, function (image) {
            image.set({
                left: 120,
                top: 120
            });

            canvas.add(image);
            image.center();
            image.setCoords();
        });
    },

    SetBackgroundImage: function (imagePath) {

        canvas.setBackgroundImage(imagePath, function () {
            canvas.renderAll();
        });

    },

    moveLeft: function (number) {
        canvas.getActiveObject().left = canvas.getActiveObject().left + number;
    },

    moveRight: function (number) {
        canvas.getActiveObject().left = canvas.getActiveObject().left - number;
    },

    moveTop: function (number) {
        canvas.getActiveObject().top = canvas.getActiveObject().top - number;
    },

    moveBottom: function (number) {
        canvas.getActiveObject().top = canvas.getActiveObject().top + number;
    },

    fndelete: function () {
        if (canvas.getActiveGroup()) {
            canvas.getActiveGroup().forEachObject(function (o) { canvas.remove(o) });
            canvas.discardActiveGroup().renderAll();

        } else {
            canvas.remove(canvas.getActiveObject());
        }
    },

    applyPreset: function (object) {

        if (canvas.getActiveObject().type === 'text') {
            selectedObject = canvas.getActiveObject();
            selectedObject.setFill($(object).attr('data-color'));
            //selectedObject.stroke = $(object).attr('data-border');
            //selectedObject.borderScaleFactor = 1;
            //selectedObject.strokeWidth = 2;
            canvas.renderAll();
        }

    },

    resizeCanvas: function (size) {

        switch (size) {
            //A4 - Portrait  
            case 1:
                {
                    canvas.setHeight(700);
                    canvas.setWidth(500);
                    canvas.renderAll();
					$("#canvasdocumentsize").val("1");
                    break;
                }
                //A4 - Landscape
            case 2:
                {
                    canvas.setHeight(500);
                    canvas.setWidth(700);
                    canvas.renderAll();
                    break;
                }
                //A3 - Landscape
            case 3:
                {
                    canvas.setHeight(700);
                    canvas.setWidth(1000);
                    canvas.renderAll();
					$("#canvasdocumentsize").val("2");
                    break;
                }
                //A3 - 
            case 4:Portrait
                {
                    canvas.setHeight(1000);
                    canvas.setWidth(700);
                    canvas.renderAll();
					
                    break;
                }
                // 1 Plate
            case 5:
                {
                    canvas.setHeight(172);
                    canvas.setWidth(500);
                    canvas.renderAll();
                    break;
                }
                // 2 Plate
            case 6:
                {
                    canvas.setHeight(344);
                    canvas.setWidth(500);
                    canvas.renderAll();
                    break;
                }
                // 3 Plate
            case 7:
                {
                    canvas.setHeight(516);
                    canvas.setWidth(500);
                    canvas.renderAll();
                    break;
                }
                // 4 Plate
            case 8:
                {
                    canvas.setHeight(690);
                    canvas.setWidth(500);
                    canvas.renderAll();
                    break;
                }
            default:
                {
                    canvas.setHeight(100);
                    canvas.setWidth(700);
                    canvas.renderAll();
                    break;
                }
        }
    },
	
	OpacityControl: function(opacityValue){
		
		var activeObject = canvas.getActiveObject(),
			activeGroup = canvas.getActiveGroup();
		
			if (activeObject || activeGroup) 
			{
				(activeObject || activeGroup).setOpacity(parseInt(opacityValue, 10) / 100);
				canvas.renderAll();
			}		
	},
	
	resizeCanvasforSave:function(size){
		ResizeCanvasBox(size);
		
	},
	
	loadPattern: function(url) {
		fabric.util.loadImage(url, function(img) {
		  canvas.getActiveObject().fill = new fabric.Pattern({
			source: img,
			repeat: 'repeat'
		  });
		  canvas.renderAll();
		});
    },
	
	makeMirrorObject: function(){			
		var cloneObject = fabric.util.object.clone(canvas.getActiveObject());                   
		cloneObject.set({
			angle: '-180',
			flipY: true	,
			originX: "center",	
			originY: "center"				
        });
        canvas.add(cloneObject);					
		canvas.renderAll();
	},
	
	changeFont: function(object){
		
		 if (canvas.getActiveObject().type === 'text') {
            selectedObject = canvas.getActiveObject();			
			selectedObject.set("fontFamily",$(object).val());
            canvas.renderAll();
			console.log($(object).val());
			//<option value="SHREE-DEV-0700">SHREE 2</option>
        }
	},	

    //http://fabricjs.com/test/svg_export/stroke.html
    //strokeDashArray: [5, 5]   

    /**********************************************************/

    BindSearchInformation: function (selectCtrl) {

        $.ajax({
            type: 'POST',
            url: 'DataOperations.php',
            dataType: 'text',
            async: false,
            data: {
                operation: 'R'
            },
            success: function (data) {
                $('#' + selectCtrl).empty().append('<option value="0" datae="" datam=""></option>');
                var data = jQuery.parseJSON(data);
				//data = SHIVSWAROOP.sortByKey(data,'english');
                var htmlOptions = "";				
                $.each(data.name, function (key, value) {					
					htmlOptions += '<option value="' + value.id + '" dataE="' + value.english + '" dataM="' + value.marathi + '" >' + value.english + '</option>';
                });				
                $("#" + selectCtrl).append(htmlOptions);
                $("#" + selectCtrl).trigger("chosen:updated");
                $("#entrycount").val(data.name.length);
            },
            error: function (XMLHttpRequest, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    },
	
	sortByKey: function(array, key) {
		return array.sort(function(a, b) {
			var x = a[key]; var y = b[key];
			return ((x < y) ? -1 : ((x > y) ? 1 : 0));
		});
	},

    AddDataEntry: function (englishCtrl, marathiCtrl, searchlistCtrl, infoCtrl) {

        $("#" + infoCtrl).show();
        if ($("#" + englishCtrl).val() != "" && $("#" + marathiCtrl).val() != "") {
            $.ajax({
                type: 'POST',
                url: 'DataOperations.php',
                dataType: 'text',
                async: false,
                data: {
                    operation: 'C',
                    english: $("#" + englishCtrl).val(),
                    marathi: $("#" + marathiCtrl).val()
                },
                success: function (data) {
                    SHIVSWAROOP.BindSearchInformation(searchlistCtrl);
                    $("#" + infoCtrl).html('Successfully saved.').show();
                    $("#" + englishCtrl).val('');
                    $("#" + marathiCtrl).val('');
                },
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    $("#" + infoCtrl).html('Unable to add entry.').show();
                    alert(errorThrown);
                }
            });
        }
        else {
            $("#info").html('Entry fields are required.');
        }
    },

    UpdateDataEntry: function (englishCtrl, marathiCtrl, searchlistCtrl, infoCtrl, entryValue) {

        $("#" + infoCtrl).show();
        if ($("#" + englishCtrl).val() != "" && $("#" + marathiCtrl).val() != "") {
            $.ajax({
                type: 'POST',
                url: 'DataOperations.php',
                dataType: 'text',
                async: false,
                data: {
                    operation: 'U',
                    id: entryValue,
                    english: $("#" + englishCtrl).val(),
                    marathi: $("#" + marathiCtrl).val()
                },
                success: function (data) {
                    SHIVSWAROOP.BindSearchInformation(searchlistCtrl);
                    $("#" + infoCtrl).html('Successfully saved.').show();
                    $("#" + englishCtrl).val('');
                    $("#" + marathiCtrl).val('');
                },
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    $("#" + infoCtrl).html('Unable to add entry.').show();
                    alert(errorThrown);
                }
            });
        }
        else {
            $("#info").html('Entry fields are required.');
        }
    },
	
	CreateColorPalet: function () {

        $(".color").spectrum({
            color: "#000",
            showInput: true,
            className: "full-spectrum",
            showInitial: true,
            showPalette: true,
            showSelectionPalette: true,
            maxPaletteSize: 10,
            preferredFormat: "hex",
            localStorageKey: "spectrum.demo",
            move: function (color) {

            },
            show: function () {

            },
            beforeShow: function () {

            },
            hide: function () {

            },
            change: function () {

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

    ToolBoxMoveable: function () {

        $(".left-panel").draggable();

        var el = $('.follow-scroll');
        var elpos_original = el.offset().top;
        var elpos_original_left = el.offset().left;
        $(window).scroll(function () {
            var elpos = el.offset().top;
            var windowpos = $(window).scrollTop();
            var finaldestination = windowpos;
            if (windowpos < elpos_original) {
                finaldestination = elpos_original;
                el.stop().css({ 'top': 10 });
            } else {
                el.stop().animate({ 'top': finaldestination - elpos_original + 150 }, 500);
            }
        });
    },

    SaveImage: function () {

        $.ajax({
            type: 'POST',
            url: 'DataOperations.php',
            dataType: 'text',
            async: false,
            data: {
                dataurl: canvas.toDataURL('png')
            },
            success: function (data) {
                if (data != "") {
                    $("#save-image").attr("src", "downloadImage.php?fileLocation=" + data.split('|')[0] + "&filename=" + data.split('|')[1]);
                }
            },
            error: function (XMLHttpRequest, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    },

    populateImages: function (folderPath, destinationCtrl, fncallback) {

        $.ajax({
            type: 'POST',
            url: 'DataOperations.php',
            dataType: 'text',
            async: false,
            data: {
                folderPath: folderPath
            },
            success: function (data) {
                var htmlLi = "";
                $.each(jQuery.parseJSON(data), function (key, object) {
                    if (!(key == 0 || key == 1)) {

                        htmlLi += '<li><img src="' + folderPath + object + '" /></li>'
                    }
                });
                $("#" + destinationCtrl).append(htmlLi);
                return fncallback();
            },
            error: function (XMLHttpRequest, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    },
	
	getListofFolders: function (folderPath, destinationCtrl) {

        $.ajax({
            type: 'POST',
            url: 'DataOperations.php',
            dataType: 'text',
            async: false,
            data: {
                folderPath: folderPath
            },
            success: function (data) {
                var htmlLi = "";
                $.each(jQuery.parseJSON(data), function (key, object) {
                    if (!(key == 0 || key == 1)) {

                        htmlLi += '<li data=' + folderPath + object + '>' + object  +  '</li>'
                    }
                });
                $("#" + destinationCtrl).append(htmlLi);
                //return fncallback();
            },
            error: function (XMLHttpRequest, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    },

    BindAddImageClick: function () {

        $("#image-list li img").on('click', function () {
            SHIVSWAROOP.AddImage($(this).attr('src').replace('t-',''));
        })

    },
	
	BindUploadAddImageClick: function () {        
		
		$("#uploaded-image-list li img").on('click', function () {
            SHIVSWAROOP.AddImage($(this).attr('src').replace('t-',''));
        })

    },

    BindBackgroundImageClick: function () {

        $("#bg-image-list li img").on('click', function () {
            canvasBackground = $(this).attr('src').replace('t-','');
			iscanvasBackground = true;
			$("#canvas-background").html("ON");
            SHIVSWAROOP.SetBackgroundImage($(this).attr('src').replace('t-',''));
        })
    },
	
	BindPatternImageClick: function () {
        $("#patterns-image-list li img").on('click', function () {
           SHIVSWAROOP.loadPattern($(this).attr('src').replace('t-',''));
        })
    },    

    ShowDialogBox: function (divElement) {
        $.blockUI({ message: $('#' + divElement) });
    },

    HideDialogBox: function () {
        $.unblockUI();
    },

    cloneStyle: function () {

		var activeObject = canvas.getActiveObject();		
		
		if (activeObject) 
		{
			
		}

    }    
}

//http://jsfiddle.net/NHs8t/ - Curve Text
