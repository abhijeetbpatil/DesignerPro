(function (global) {

    "use strict";

    function pad(str, length) {
        while (str.length < length) {
            str = '0' + str;
        }
        return str;
    };

    var getRandomInt = fabric.util.getRandomInt;
    function getRandomColor() {

        //return '000000';
        return (
        pad(getRandomInt(0, 255).toString(16), 2) +
        pad(getRandomInt(0, 255).toString(16), 2) +
        pad(getRandomInt(0, 255).toString(16), 2)
        );
    }

    fabric.Object.prototype.padding = 2;
    fabric.Object.prototype.transparentCorners = false;
    fabric.Object.prototype.centeredScaling = true;
    fabric.Object.prototype.centerTransform = true;

    fabric.BaseBrush.prototype.strokeLineCap = 'square';
   
    /*fabric.Object.prototype.originX = 'left';
    fabric.Object.prototype.originY = 'top';*/

    function getRandomNum(min, max) {
        return Math.random() * (max - min) + min;
    }

    if (/(iPhone|iPod|iPad)/i.test(navigator.userAgent)) {
        fabric.Object.prototype.cornersize = 30;
    }

    var canvas = global.canvas = new fabric.Canvas('canvas');

    document.getElementById('commands').onclick = function (ev) {
        ev = ev || window.event;

        var element = ev.target || ev.srcElement;
        if (element.nodeName.toLowerCase() === 'strong') {
            element = element.parentNode;
        }

        var className = element.className,
        offset = 50,
        left = fabric.util.getRandomInt(0 + offset, 700 - offset),
        top = fabric.util.getRandomInt(0 + offset, 500 - offset),
        angle = 0,
        //angle = fabric.util.getRandomInt(-20, 40),
        width = fabric.util.getRandomInt(30, 50),
        opacity = 1; //(function (min, max) { return Math.random() * (max - min) + min; })(0.5, 1);

        if ($(element).hasClass('rect')) {
            var rectObj = canvas.add(new fabric.Rect({
                stroke: '#' + getRandomColor(),
                fill: '#' + getRandomColor(),
                strokeWidth: 5,
                width: $('#canvas').width() * 0.70,
                height: $('#canvas').height() * 0.70,
                originX:'left',
				originY:'top'
            }));
        }
        if ($(element).hasClass('circle')) {
            var circle = canvas.add(new fabric.Circle({
                stroke: '#' + getRandomColor(),
                fill: '#' + getRandomColor(),
                strokeWidth: 5,
                radius: $('#canvas').height() * 0.25,
				 originX:'left',
				originY:'top'
            }));

        }
        if ($(element).hasClass('triangle')) {
            canvas.add(new fabric.Triangle({
                fill: '#' + getRandomColor(),
                width: $('#canvas').width() * 0.70,
                height: $('#canvas').height() * 0.70,
                opacity: 0.8,
				 originX:'left',
				originY:'top'
            }));
        }
        if ($(element).hasClass('line')) {
            canvas.add(new fabric.Line([50, 100, 200, 200], {
                stroke: '#' + getRandomColor(),
                strokeWidth: 10,                
				originX:'left',
				originY:'top'
            }));
        }
        if ($(element).hasClass('polygon')) {
            canvas.add(new fabric.Polygon([
                { x: 185, y: 0 },
                { x: 250, y: 100 },
                { x: 385, y: 170 },
                { x: 0, y: 245}], {
                    fill: '#' + getRandomColor(),
					originX:'left',
					originY:'top'
                }));
        }

        if ($(element).hasClass('image')) {

        }
		
		if ($(element).hasClass('heart')) {
			
			
			var path = new fabric.Path("M248.078,5.883c-36.691-14.739-77.771-0.839-98.517,31.125C128.817,5.044,87.735-8.856,51.043,5.883 C9.354,22.632-10.863,70.009,5.887,111.696c16.06,39.98,143.314,139.607,143.314,139.607l0.359,0.28l0.36-0.28 c0,0,127.251-99.627,143.314-139.607C309.986,70.009,289.768,22.632,248.078,5.883z");
			var scale = 300 / path.width;
			path.set({ originX:'center' , originY: 'center', scaleX: scale, scaleY: scale , fill:'#' + getRandomColor() });
			
			canvas.add(path);
			canvas.renderAll();
		}



        //http://jsfiddle.net/tkfGs/ for more group cloning
        if ($(element).hasClass('clone-me')) {
            copy();
            paste();
        }

        canvas.calcOffset();
        updateComplexity();
    };




    var copiedObject;
    var copiedObjects = new Array();

    function copy() {
        if (canvas.getActiveGroup()) {
            for (var i in canvas.getActiveGroup().objects) {
                var object = fabric.util.object.clone(canvas.getActiveGroup().objects[i]);
                object.set("top", object.top + 100);
                object.set("left", object.left + 100);
                copiedObjects[i] = object;
            }
        }
        else if (canvas.getActiveObject()) {
            var object = fabric.util.object.clone(canvas.getActiveObject());
            object.set("top", object.top + 100);
            object.set("left", object.left + 100);
            copiedObject = object;
            copiedObjects = new Array();
        }
    }

    function paste() {
        if (copiedObjects.length > 0) {
            for (var i in copiedObjects) {
                canvas.add(copiedObjects[i]);
            }
        }
        else if (copiedObject) {
            canvas.add(copiedObject);
        }
        canvas.renderAll();
    }


    function updateComplexity() {
        setTimeout(function () {
            document.getElementById('complexity').childNodes[1].innerHTML = ' ' + canvas.complexity();
        }, 100);
    }

   /* document.getElementById('rasterize').onclick = function () {

        canvas.deactivateAll().renderAll();

        if (!fabric.Canvas.supports('toDataURL')) {
            alert('This browser doesn\'t provide means to serialize canvas to an image');
        }
        else {
            //zoom(1,3);
            SHIVSWAROOP.SaveImage();
        }
    };*/

    document.getElementById('rasterize-svg').onclick = function () {
        window.open('data:image/svg+xml;utf8,' + encodeURIComponent(canvas.toSVG()));
    };

    document.getElementById('rasterize-json').onclick = function () {
        alert(JSON.stringify(canvas));
    };

    var removeSelectedEl = document.getElementById('remove-selected');
    removeSelectedEl.onclick = function () {

        if (canvas.getActiveGroup()) {
            canvas.getActiveGroup().forEachObject(function (o) { canvas.remove(o) });
            canvas.discardActiveGroup().renderAll();

        } else {
            canvas.remove(canvas.getActiveObject());
        }
    };

    var supportsInputOfType = function (type) {
        return function () {
            var el = document.createElement('input');
            try {
                el.type = type;
            }
            catch (err) { }
            return el.type === type;
        };
    };

    var supportsSlider = supportsInputOfType('range'),
        supportsColorpicker = supportsInputOfType('text');

    if (supportsSlider()) {
        (function () {
            var controls = document.getElementById('controls');

            var sliderLabel = document.createElement('label');
            sliderLabel.htmlFor = 'opacity';
            sliderLabel.innerHTML = 'Opacity: ';

            var slider = document.createElement('input');

            try { slider.type = 'range'; } catch (err) { }

            slider.id = 'opacity';
            slider.value = 100;

            controls.appendChild(sliderLabel);
            controls.appendChild(slider);

            canvas.calcOffset();

            slider.onchange = function () {
                var activeObject = canvas.getActiveObject(),
            activeGroup = canvas.getActiveGroup();

                if (activeObject || activeGroup) {
                    (activeObject || activeGroup).setOpacity(parseInt(this.value, 10) / 100);
                    canvas.renderAll();
                }
            };
        })();
    }

    if (supportsColorpicker()) {
        (function () {
            var controls = document.getElementById('controls');

            var label = document.createElement('label');
            label.htmlFor = 'color';
            label.innerHTML = '<img src="IconImages/40.png" />';
            label.style.marginLeft = '10px';

            var colorpicker = document.createElement('input');
            colorpicker.type = 'text';
            colorpicker.id = 'color';
            colorpicker.className = 'color';

            controls.appendChild(label);
            controls.appendChild(colorpicker);
            canvas.calcOffset();

            colorpicker.onchange = function () {
                var activeObject = canvas.getActiveObject(),
            activeGroup = canvas.getActiveGroup();

                if (activeObject || activeGroup) {
                    (activeObject || activeGroup).setFill($("#color option:selected").attr('data-color'));
                    canvas.renderAll();
                }
            };
        })();
    }

    var lockHorizontallyEl = document.getElementById('lock-horizontally');
    lockHorizontallyEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.lockMovementX = !activeObject.lockMovementX;
            lockHorizontallyEl.innerHTML = activeObject.lockMovementX
        ? '<img src="IconImages/9.png" />' //'<i class="icon-right"></i>  <i class="icon-lock-open"></i> <i class="icon-left"></i>' //'Unlock horizontal movement'
        : '<img src="IconImages/9.1.png" />'; //'<i class="icon-right"></i>  <i class="icon-lock"></i> <i class="icon-left"></i>'; //'Lock horizontal movement';
        }
    };

    var lockVerticallyEl = document.getElementById('lock-vertically');
    lockVerticallyEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.lockMovementY = !activeObject.lockMovementY;
            lockVerticallyEl.innerHTML = activeObject.lockMovementY
        ? '<img src="IconImages/10.png" />' //'Unlock vertical movement'
        : '<img src="IconImages/10.1.png" />'; //'Lock vertical movement';
        }
    };

    var lockScalingXEl = document.getElementById('lock-scaling-x');
    lockScalingXEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.lockScalingX = !activeObject.lockScalingX;
            lockScalingXEl.innerHTML = activeObject.lockScalingX
        ? 'Unlock horizontal scaling'
        : 'Lock horizontal scaling';
        }
    };

    var lockScalingYEl = document.getElementById('lock-scaling-y');
    lockScalingYEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.lockScalingY = !activeObject.lockScalingY;
            lockScalingYEl.innerHTML = activeObject.lockScalingY
        ? 'Unlock vertical scaling'
        : 'Lock vertical scaling';
        }
    };

    var lockRotationEl = document.getElementById('lock-rotation');
    lockRotationEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            activeObject.lockRotation = !activeObject.lockRotation;
            lockRotationEl.innerHTML = activeObject.lockRotation
        ? '<img src="IconImages/11.png" />' //'Unlock rotation'
        : '<img src="IconImages/11.1.png" />'; //'Lock rotation';
        }
    };

   /* var sendBackwardsEl = document.getElementById('send-backwards');
    sendBackwardsEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.sendBackwards(activeObject);
        }
    };

    var sendToBackEl = document.getElementById('send-to-back');
    sendToBackEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.sendToBack(activeObject);
        }
    };

    var bringForwardEl = document.getElementById('bring-forward');
    bringForwardEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.bringForward(activeObject);
        }
    };

    var bringToFrontEl = document.getElementById('bring-to-front');
    bringToFrontEl.onclick = function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.bringToFront(activeObject);
        }
    };*/
	
	$("#send-backwards").on('click',function(){
		
		var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.sendBackwards(activeObject);
        }
	})

	$("#bring-forward").on('click',function(){
		
		var activeObject = canvas.getActiveObject();
        if (activeObject) {
            canvas.bringForward(activeObject);
        }
	})


    $(".clear-canvas").on('click', function () {
        if (confirm('Are you sure?')) {
            canvas.clear();
            canvas.setBackgroundImage('', function () {
                canvas.renderAll();
            });
        }
    })



    var gradientifyBtn = document.getElementById('gradientify'),
    //shadowifyBtn = document.getElementById('shadowify'),
      clipBtn = document.getElementById('clip');

    var activeObjectButtons = [
    lockHorizontallyEl,
    lockVerticallyEl,
    lockScalingXEl,
    lockScalingYEl,
    lockRotationEl,
    //removeSelectedEl,
    gradientifyBtn,
    //shadowifyBtn,
    clipBtn,
    //sendBackwardsEl,
    //sendToBackEl,
    //bringForwardEl,
    //bringToFrontEl
  ];

    var opacityEl = document.getElementById('opacity');
    if (opacityEl) {
        activeObjectButtons.push(opacityEl);
    }
    var colorEl = document.getElementById('color');
    if (colorEl) {
        activeObjectButtons.push(colorEl);
    }

    for (var i = activeObjectButtons.length; i--; ) {
        activeObjectButtons[i].disabled = true;
    }

    canvas.on('object:selected', onObjectSelected);
    canvas.on('group:selected', onObjectSelected);

    function onObjectSelected(e) {
        var selectedObject = e.target;

        for (var i = activeObjectButtons.length; i--; ) {
            activeObjectButtons[i].disabled = false;
        }

        lockHorizontallyEl.innerHTML = (selectedObject.lockMovementX ? '<img src="IconImages/9.png" />' : '<img src="IconImages/9.1.png" />');
        lockVerticallyEl.innerHTML = (selectedObject.lockMovementY ? '<img src="IconImages/10.png" />' : '<img src="IconImages/10.1.png" />');
        lockScalingXEl.innerHTML = (selectedObject.lockScalingX ? 'Unlock horizontal scaling' : 'Lock horizontal scaling');
        lockScalingYEl.innerHTML = (selectedObject.lockScalingY ? 'Unlock vertical scaling' : 'Lock vertical scaling');
        lockRotationEl.innerHTML = (selectedObject.lockRotation ? '<img src="IconImages/11.png" />' : '<img src="IconImages/11.1.png" />');

        var colorEl = document.getElementById('color');
        colorEl && (colorEl.value = selectedObject.getFill());

        var opacityEl = document.getElementById('opacity');
        opacityEl && (opacityEl.value = parseInt(selectedObject.getOpacity() * 100, 10));

        if (selectedObject.type === 'text') {
            //$('#text-wrapper').show();
            $('#text-wrapper textarea').val(selectedObject.getText());

            cmdBoldBtn.className = cmdUnderlineBtn.className = cmdLinethroughBtn.className = cmdOverlineBtn.className = cmdItalicBtn.className = cmdShadowBtn.className = 'btn';

            cmdBoldBtn.className = selectedObject.fontWeight === 'bold' ? cmdBoldBtn.className + ' selected' : cmdBoldBtn.className;
            cmdUnderlineBtn.className = selectedObject.textDecoration === 'underline' ? cmdUnderlineBtn.className + ' selected' : cmdUnderlineBtn.className;
            cmdLinethroughBtn.className = selectedObject.textDecoration === 'line-through' ? cmdLinethroughBtn.className + ' selected' : cmdLinethroughBtn.className;
            cmdOverlineBtn.className = selectedObject.textDecoration === 'overline' ? cmdOverlineBtn.className + ' selected' : cmdOverlineBtn.className;
            cmdItalicBtn.className = selectedObject.fontStyle === 'italic' ? cmdItalicBtn.className + ' selected' : cmdItalicBtn.className;
            cmdShadowBtn.className = selectedObject.textShadow ? cmdShadowBtn.className + ' selected' : cmdShadowBtn.className;

            fontFamilySwitch.value = selectedObject.get('fontFamily').toLowerCase();
            //textAlignSwitch.value = fabric.util.string.capitalize(selectedObject.get('textAlign'));
            bgColorField.value = selectedObject.get('backgroundColor');
            bgLineColorField.value = selectedObject.get('textBackgroundColor');
            textFontSizeField.value = selectedObject.get('fontSize');
            strokeColorField.value = selectedObject.get('stroke');
            strokeWidthField.value = selectedObject.get('strokeWidth');
            textLineHeightField.value = selectedObject.get('lineHeight');

            $("#text-size").val(selectedObject.get('fontSize'));
        }
        else {
            //$('#text-wrapper').hide();
        }

        //$('#controls').show();
    }

    canvas.on('selection:cleared', function (e) {
        for (var i = activeObjectButtons.length; i--; ) {
            activeObjectButtons[i].disabled = true;
        }
        //$('#controls').hide();
        //$('#text-wrapper').hide();
    });

    var drawingModeEl = document.getElementById('drawing-mode'),
      drawingOptionsEl = document.getElementById('drawing-mode-options'),
      drawingColorEl = document.getElementById('drawing-color'),
      drawingLineWidthEl = document.getElementById('drawing-line-width'),
      drawingShadowWidth = document.getElementById('drawing-shadow-width');

    drawingModeEl.onclick = function () {
        canvas.isDrawingMode = !canvas.isDrawingMode;
        if (canvas.isDrawingMode) {
            drawingModeEl.innerHTML = 'Cancel Drawing';
            drawingOptionsEl.style.display = '';
        }
        else {
            drawingModeEl.innerHTML = 'Enter Drawing';
            drawingOptionsEl.style.display = 'none';
        }
    };

    canvas.on('path:created', function () {
        updateComplexity();
    });

    if (fabric.PatternBrush) {
        var vLinePatternBrush = new fabric.PatternBrush(canvas);
        vLinePatternBrush.getPatternSrc = function () {

            var patternCanvas = fabric.document.createElement('canvas');
            patternCanvas.width = patternCanvas.height = 10;
            var ctx = patternCanvas.getContext('2d');

            ctx.strokeStyle = this.color;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(0, 5);
            ctx.lineTo(10, 5);
            ctx.closePath();
            ctx.stroke();

            return patternCanvas;
        };

        var hLinePatternBrush = new fabric.PatternBrush(canvas);
        hLinePatternBrush.getPatternSrc = function () {

            var patternCanvas = fabric.document.createElement('canvas');
            patternCanvas.width = patternCanvas.height = 10;
            var ctx = patternCanvas.getContext('2d');

            ctx.strokeStyle = this.color;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(5, 0);
            ctx.lineTo(5, 10);
            ctx.closePath();
            ctx.stroke();

            return patternCanvas;
        };

        var squarePatternBrush = new fabric.PatternBrush(canvas);
        squarePatternBrush.getPatternSrc = function () {

            var squareWidth = 10, squareDistance = 2;

            var patternCanvas = fabric.document.createElement('canvas');
            patternCanvas.width = patternCanvas.height = squareWidth + squareDistance;
            var ctx = patternCanvas.getContext('2d');

            ctx.fillStyle = this.color;
            ctx.fillRect(0, 0, squareWidth, squareWidth);

            return patternCanvas;
        };

        var diamondPatternBrush = new fabric.PatternBrush(canvas);
        diamondPatternBrush.getPatternSrc = function () {

            var squareWidth = 10, squareDistance = 5;
            var patternCanvas = fabric.document.createElement('canvas');
            var rect = new fabric.Rect({
                width: squareWidth,
                height: squareWidth,
                angle: 45,
                fill: this.color
            });

            var canvasWidth = rect.getBoundingRectWidth();

            patternCanvas.width = patternCanvas.height = canvasWidth + squareDistance;
            rect.set({ left: canvasWidth / 2, top: canvasWidth / 2 });

            var ctx = patternCanvas.getContext('2d');
            rect.render(ctx);

            return patternCanvas;
        };

        var img = new Image();
        img.src = '';

        var texturePatternBrush = new fabric.PatternBrush(canvas);
        texturePatternBrush.source = img;
    }

    $('#drawing-mode-selector').on('change', function () {

        if (this.value === 'hline') {
            canvas.freeDrawingBrush = vLinePatternBrush;
        }
        else if (this.value === 'vline') {
            canvas.freeDrawingBrush = hLinePatternBrush;
        }
        else if (this.value === 'square') {
            canvas.freeDrawingBrush = squarePatternBrush;
        }
        else if (this.value === 'diamond') {
            canvas.freeDrawingBrush = diamondPatternBrush;
        }
        else if (this.value === 'texture') {
            canvas.freeDrawingBrush = texturePatternBrush;
        }
        else {
            canvas.freeDrawingBrush = new fabric[this.value + 'Brush'](canvas);
        }
        if (canvas.freeDrawingBrush) {
            canvas.freeDrawingBrush.color = drawingColorEl.value;
            canvas.freeDrawingBrush.width = parseInt(drawingLineWidthEl.value, 10) || 1;
            canvas.freeDrawingBrush.shadowBlur = parseInt(drawingShadowWidth.value, 10) || 0;
        }
    });

    drawingColorEl.onchange = function () {
        canvas.freeDrawingBrush.color = drawingColorEl.value;
    };
    drawingLineWidthEl.onchange = function () {
        canvas.freeDrawingBrush.width = parseInt(drawingLineWidthEl.value, 10) || 1;
    };
    drawingShadowWidth.onchange = function () {
        canvas.freeDrawingBrush.shadowBlur = parseInt(drawingShadowWidth.value, 10) || 0;
    };

    if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.color = drawingColorEl.value;
        canvas.freeDrawingBrush.width = parseInt(drawingLineWidthEl.value, 10) || 1;
        canvas.freeDrawingBrush.shadowBlur = 0;
    }

    document.getElementById('canvas-background-picker').onchange = function () {
        //canvas.backgroundColor = this.value;
        canvas.backgroundImage = '../images/glyphicons.png';
        canvas.renderAll();
    };

    var text = 'Shiv Swaroop';

    document.getElementById('add-text').onclick = function () {
        //var textSample = new fabric.Text(text.slice(0, getRandomInt(0, text.length)), {
        var textSample = new fabric.Text(text, {
            fontFamily: 'helvetica',
            angle: 0,
            //angle: getRandomInt(-10, 10),
            fill: '#' + getRandomColor(),
            scaleX: 0.5,
            scaleY: 0.5,
            fontWeight: '',
            hasRotatingPoint: true,
            originX: "left",
            originY: "top"
        });

        canvas.add(textSample);
    };

    document.onkeyup = function (e) {
        canvas.renderAll();
    };

    setTimeout(function () {
        canvas.calcOffset();
    }, 100);

    if (document.location.search.indexOf('guidelines') > -1) {
        initCenteringGuidelines(canvas);
        initAligningGuidelines(canvas);
    }

    gradientifyBtn.onclick = function () {
        var obj = canvas.getActiveObject();
        if (obj) {
            obj.setGradient('fill', {
                x1: 0,
                y1: 0,
                x2: (getRandomInt(0, 1) ? 0 : obj.width),
                y2: (getRandomInt(0, 1) ? 0 : obj.height),
                colorStops: {
                    0: '#' + getRandomColor(),
                    1: '#' + getRandomColor()
                }
            });
            canvas.renderAll();
        }
    };

    //shadowifyBtn.onclick = function () {
    //        var obj = canvas.getActiveObject();
    //        if (!obj) return;
    //
    //        if (obj.shadow) {
    //            obj.shadow = null;
    //        }
    //        else {
    //            obj.setShadow({
    //                color: 'rgba(0,0,0,0.3)',
    //                blur: 10,
    //                offsetX: 10,
    //                offsetY: 10
    //            });
    //        }
    //        canvas.renderAll();
    //   };


    $("#shadowify").on('click', function () {		
		 $("#shadow-control").show();
		 shadowObject();
    })

    $("#shadow-control a.close").on('click', function () {
        $("#shadow-control").hide();
    })

    $("#shadow-control a.remove-shadow").on('click', function () {
        var activeObject = canvas.getActiveObject();

        if (activeObject.type === 'text')
            activeObject.textShadow = null;
        else
            activeObject.shadow = null;

        canvas.renderAll();
    });

    $("#shadow-color").on('change', function () {
        shadowObject();
    })

    $("#shadow-blur").on('change', function () {
        shadowObject();
    })

    $("#shadow-offset-x").on('change', function () {
        shadowObject();
    })

    $("#shadow-offset-y").on('change', function () {
        shadowObject();
    })

    function shadowObject() {

        var activeObject = canvas.getActiveObject();

        if (activeObject) {
            if (activeObject.type === 'text') {

                activeObject.textShadow = null;
                var shadowCSS = $("#shadow-color").val() + ' ' + $("#shadow-offset-x").val() + ' ' + $("#shadow-offset-y").val() + ' ' + $("#shadow-blur").val();
                activeObject.textShadow = !activeObject.textShadow ? shadowCSS : '';

            }
            else {
                if (activeObject.shadow) {
                    activeObject.shadow = null;
                }
                else {
                    activeObject.setShadow({
                        color: $("#shadow-color").val(),
                        blur: $("#shadow-blur").val(),
                        offsetX: $("#shadow-offset-x").val(),
                        offsetY: $("#shadow-offset-y").val()
                    });
                }
            }

            canvas.renderAll();
        }
    }


    clipBtn.onclick = function () {
        var obj = canvas.getActiveObject();
        if (!obj) return;

        if (obj.clipTo) {
            obj.clipTo = null;
        }
        else {
            var radius = obj.width < obj.height ? (obj.width / 2) : (obj.height / 2);
            obj.clipTo = function (ctx) {
                ctx.arc(0, 0, radius, 0, Math.PI * 2, true);
            };
        }
        canvas.renderAll();
    };

    var textEl = document.getElementById('text');
    if (textEl) {
        textEl.onfocus = function () {
            var activeObject = canvas.getActiveObject();

            if (activeObject && activeObject.type === 'text') {
                this.value = activeObject.text;
            }
        };
        textEl.onkeyup = function (e) {
            var activeObject = canvas.getActiveObject();
            if (activeObject) {
                if (!this.value) {
                    canvas.discardActiveObject();
                }
                else {
                    activeObject.setText(this.value);
                }
                canvas.renderAll();
            }
        };
    }

    var cmdUnderlineBtn = document.getElementById('text-cmd-underline'),
      cmdLinethroughBtn = document.getElementById('text-cmd-linethrough'),
      cmdOverlineBtn = document.getElementById('text-cmd-overline');

    if (cmdUnderlineBtn) {
        activeObjectButtons.push(cmdUnderlineBtn);
        cmdUnderlineBtn.disabled = true;
        cmdUnderlineBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.textDecoration = (activeObject.textDecoration == 'underline' ? '' : 'underline');
                if (activeObject.textDecoration === 'underline') {
                    this.className += ' selected';
                    cmdLinethroughBtn.className = cmdOverlineBtn.className = 'btn';
                }
                else {
                    this.className = 'btn';
                }
                canvas.renderAll();
            }
        };
    }

    if (cmdLinethroughBtn) {
        activeObjectButtons.push(cmdLinethroughBtn);
        cmdLinethroughBtn.disabled = true;
        cmdLinethroughBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.textDecoration = (activeObject.textDecoration == 'line-through' ? '' : 'line-through');
                if (activeObject.textDecoration === 'line-through') {
                    this.className += ' selected';
                    cmdUnderlineBtn.className = cmdOverlineBtn.className = 'btn';
                }
                else {
                    this.className = 'btn';
                }
                canvas.renderAll();
            }
        };
    }

    if (cmdOverlineBtn) {
        activeObjectButtons.push(cmdOverlineBtn);
        cmdOverlineBtn.disabled = true;
        cmdOverlineBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.textDecoration = (activeObject.textDecoration == 'overline' ? '' : 'overline');
                if (activeObject.textDecoration === 'overline') {
                    this.className += ' selected';
                    cmdUnderlineBtn.className = cmdLinethroughBtn.className = 'btn';
                }
                else {
                    this.className = 'btn';
                }
                canvas.renderAll();
            }
        };
    }

    var cmdBoldBtn = document.getElementById('text-cmd-bold');
    if (cmdBoldBtn) {
        activeObjectButtons.push(cmdBoldBtn);
        cmdBoldBtn.disabled = true;
        cmdBoldBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.fontWeight = (activeObject.fontWeight == 'bold' ? '' : 'bold');
                this.className = activeObject.fontWeight ? this.className + ' selected' : this.className.replace(' selected', '');
                canvas.renderAll();
            }
        };
    }

    var cmdItalicBtn = document.getElementById('text-cmd-italic');
    if (cmdItalicBtn) {
        activeObjectButtons.push(cmdItalicBtn);
        cmdItalicBtn.disabled = true;
        cmdItalicBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.fontStyle = (activeObject.fontStyle == 'italic' ? '' : 'italic');
                this.className = activeObject.fontStyle ? this.className + ' selected' : this.className.replace(' selected', '');
                canvas.renderAll();
            }
        };
    }

    var cmdShadowBtn = document.getElementById('text-cmd-shadow');
    if (cmdShadowBtn) {
        activeObjectButtons.push(cmdShadowBtn);
        cmdShadowBtn.disabled = true;
        cmdShadowBtn.onclick = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.textShadow = !activeObject.textShadow ? 'rgba(0,0,0,1) 10px 10px 20px' : '';
                this.className = activeObject.textShadow ? this.className + ' selected' : this.className.replace(' selected', '');
                canvas.renderAll();
            }
        };
    }

    $("#text-left").on('click', function () {
        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            var value = this.value.toLowerCase();
            activeObject.textAlign = $("#text-left").attr('value');
            canvas._adjustPosition && canvas._adjustPosition(activeObject, value === 'justify' ? 'left' : value);
            canvas.renderAll();
        }
    })

    $("#text-center").on('click', function () {

        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            var value = this.value.toLowerCase();
            activeObject.textAlign = $("#text-center").attr('value');
            canvas._adjustPosition && canvas._adjustPosition(activeObject, value === 'justify' ? 'left' : value);
            canvas.renderAll();
        }
    })

    $("#text-justify").on('click', function () {

        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            var value = this.value.toLowerCase();
            activeObject.textAlign = $("#text-justify").attr('value');
            canvas._adjustPosition && canvas._adjustPosition(activeObject, value === 'justify' ? 'left' : value);
            canvas.renderAll();
        }
    })

    $("#text-right").on('click', function () {

        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            var value = this.value.toLowerCase();
            activeObject.textAlign = $("#text-right").attr('value');
            canvas._adjustPosition && canvas._adjustPosition(activeObject, value === 'justify' ? 'left' : value);
            canvas.renderAll();
        }
    })

    var fontFamilySwitch = document.getElementById('font-family');
    if (fontFamilySwitch) {
        activeObjectButtons.push(fontFamilySwitch);
        fontFamilySwitch.disabled = true;
        fontFamilySwitch.onchange = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.fontFamily = this.value.toLowerCase();
                $("#text").css('font-family', this.value.toLowerCase());
                canvas.renderAll();
            }
        };
    }

    var bgColorField = document.getElementById('text-bg-color');
    if (bgColorField) {
        bgColorField.onchange = function () {
            var activeObject = canvas.getActiveObject();
            //if (activeObject && activeObject.type === 'text') {
            if (this.value == "#00fff0") {
                activeObject.setFill('transparent');
            }
            else {
                activeObject.setFill(this.value);
            }
            canvas.renderAll();
            //}
        };
    }

    var bgLineColorField = document.getElementById('text-lines-bg-color');
    if (bgLineColorField) {
        bgLineColorField.onchange = function () {
            var activeObject = canvas.getActiveObject();

            if (activeObject && activeObject.type === 'text') {

                if (this.value == "#00fff0") {
                    activeObject.textBackgroundColor = 'transparent';
                }
                else {
                    activeObject.textBackgroundColor = this.value;
                }

                canvas.renderAll();
            }
        };
    }

    var textFontSizeField = document.getElementById('text-font-size');
    if (textFontSizeField) {
        textFontSizeField.onchange = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.setFontSize(parseInt(this.value, 10));
                canvas.renderAll();
            }
        };
    }

    var strokeColorField = document.getElementById('text-stroke-color');
    if (strokeColorField) {
        strokeColorField.onchange = function () {
            var activeObject = canvas.getActiveObject();
            if (this.value == "#00fff0") {
                activeObject.stroke = 'transparent';
            }
            else {
                activeObject.stroke = this.value;
            }
            canvas.renderAll();
        };
    }

    var strokeWidthField = document.getElementById('text-stroke-width');
    if (strokeWidthField) {
        strokeWidthField.onchange = function () {
            var activeObject = canvas.getActiveObject();
            //if (activeObject && activeObject.type === 'text') {
            activeObject.strokeWidth = parseInt(this.value, 10);
            canvas.renderAll();
            // }
        };
    }

    var textLineHeightField = document.getElementById('text-line-height');
    if (textLineHeightField) {
        textLineHeightField.onchange = function () {
            var activeObject = canvas.getActiveObject();
            if (activeObject && activeObject.type === 'text') {
                activeObject.setLineHeight(parseInt(this.value, 10));
                canvas.renderAll();
            }
        };
    }

    /* 
    document.getElementById('load-svg').onclick = function() {
    var svg = document.getElementById('svg-console').value;
    fabric.loadSVGFromString(svg, function(objects, options) {
    var obj = fabric.util.groupSVGElements(objects, options);
    canvas.add(obj).centerObject(obj).renderAll();
    obj.setCoords();
    });
    };

    document.getElementById('load-svg-without-grouping').onclick = function() {
    var svg = document.getElementById('svg-console').value;
    fabric.loadSVGFromString(svg, function(objects) {
    canvas.add.apply(canvas, objects);
    canvas.renderAll();
    });
    };

    [ ].forEach.call(document.getElementsByClassName('origin-x'), function (el) {
    el.onclick = function () {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
    activeObject.set('originX', this.value).setCoords();
    canvas.renderAll();
    }
    };
    });

    [ ].forEach.call(document.getElementsByClassName('origin-y'), function (el) {
    el.onclick = function () {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
    activeObject.set('originY', this.value).setCoords();
    canvas.renderAll();
    }
    };
    });

    if (typeof Cufon !== 'undefined' && Cufon.fonts.delicious) {
    Cufon.fonts.delicious.offsetLeft = 75;
    Cufon.fonts.delicious.offsetTop = 25;
    }

    canvas.getElement().parentNode.onmousewheel = function(e) {
    var delta = e.wheelDelta / 100;
    canvas.setScale(canvas._scale + delta);
    canvas.forEachObject(function(o){ o.setCoords() });
    canvas.renderAll();
    return false;
    };
    */


    var current;
    var list = [];
    var state = [];
    var index = 0;
    var index2 = 0;
    var action = false;
    var refresh = true;
    state[0] = JSON.stringify(canvas.toDatalessJSON());

    canvas.on("object:added", function (e) {

        if (action === true) {

            var object = e.target;
            state[index] = JSON.stringify(canvas.toDatalessJSON());
            refresh = true;
            action = false;
            canvas.renderAll();
        }
    });

    function undo() {

        if (index < 0) {
            index = 0;
            canvas.loadFromJSON(state[index]);
            canvas.renderAll();
            return;
        }

        canvas.loadFromJSON(state[index]);
        canvas.renderAll();
        action = false;
    }

    function redo() {
        action = false;
        if (index >= state.length - 1) {
            canvas.loadFromJSON(state[index]);
            canvas.renderAll();
            return;
        }

        canvas.loadFromJSON(state[index]);
        canvas.renderAll();

    }

	var canvasScale = 1;
    var SCALE_FACTOR = 1.2;
	
    function customZoomIn(canvasScale, SCALE_FACTOR) {

        canvasScale = canvasScale * SCALE_FACTOR;
        canvas.setHeight(canvas.getHeight() * SCALE_FACTOR);
        canvas.setWidth(canvas.getWidth() * SCALE_FACTOR);

        var objects = canvas.getObjects();
        for (var i in objects) {
            var scaleX = objects[i].scaleX;
            var scaleY = objects[i].scaleY;
            var left = objects[i].left;
            var top = objects[i].top;

            var tempScaleX = scaleX * SCALE_FACTOR;
            var tempScaleY = scaleY * SCALE_FACTOR;
            var tempLeft = left * SCALE_FACTOR;
            var tempTop = top * SCALE_FACTOR;

            objects[i].scaleX = tempScaleX;
            objects[i].scaleY = tempScaleY;
            objects[i].left = tempLeft;
            objects[i].top = tempTop;

            objects[i].setCoords();
        }
        canvas.renderAll();
    }

 	function customZoomOut(canvasScale, SCALE_FACTOR) {

        canvasScale = canvasScale / SCALE_FACTOR;
        canvas.setHeight(canvas.getHeight() * (1 / SCALE_FACTOR));
        canvas.setWidth(canvas.getWidth() * (1 / SCALE_FACTOR));

        var objects = canvas.getObjects();
        for (var i in objects) {
            var scaleX = objects[i].scaleX;
            var scaleY = objects[i].scaleY;
            var left = objects[i].left;
            var top = objects[i].top;

            var tempScaleX = scaleX * (1 / SCALE_FACTOR);
            var tempScaleY = scaleY * (1 / SCALE_FACTOR);
            var tempLeft = left * (1 / SCALE_FACTOR);
            var tempTop = top * (1 / SCALE_FACTOR);

            objects[i].scaleX = tempScaleX;
            objects[i].scaleY = tempScaleY;
            objects[i].left = tempLeft;
            objects[i].top = tempTop;

            objects[i].setCoords();
        }

        canvas.renderAll();
    }


	function ResizeCanvasBox(size){	
		
		var resizedata = size;
		var defaultCanvasSize = parseInt($("#canvasdocumentsize").val(),10);		
				
		if(defaultCanvasSize == 1)
		{
			//A4 Size => A4-Portrait
			if(resizedata == 1)
			{
				resizedata = 1;
			}
			//A4 Size => A3-Portrait
			else if(resizedata == 2)
			{
				resizedata = 2;
			}
			else
			{
				resizedata = 0;
			}			
		}
		else if(defaultCanvasSize == 2)
		{
			//A3 Size => A4-Landscape  
			if(resizedata == 1)
			{
				resizedata = 3;
			}
			//A3 Size => A3-Landscape  
			else if(resizedata == 2)
			{
				resizedata = 4;
			}
			else
			{
				resizedata = 0;
			}
		}
		
		switch (resizedata) {
					//A4 Size => A4-Portrait       
				case 1:
					{
						customZoomIn(1,3.5);
						$("#canvas-resize-factor").val(3.5);
						break;
					}
					//A4 Size => A3-Portrait
				case 2:
					{
						customZoomIn(1,4.5);
						$("#canvas-resize-factor").val(4.5);
						break;
					}
					//A3 Size => A4-Landscape  
				case 3:
					{
						customZoomIn(1,3.0);
						$("#canvas-resize-factor").val(3.0);
						break;
					}
					//A3 Size => A3-Landscape  
				case 4:
					{
						customZoomIn(1,4.5);
						$("#canvas-resize-factor").val(4.5);
						break;
					}
			 default:
					{
						var resizeFactor = $("#canvas-resize-factor").val();
						customZoomOut(1,parseFloat(resizeFactor));
						break;
					}
			}
	
	}
    /*var copiedObject;
    var copiedObjects = new Array();*/
    

    function zoomIn() {

        canvasScale = canvasScale * SCALE_FACTOR;
        canvas.setHeight(canvas.getHeight() * SCALE_FACTOR);
        canvas.setWidth(canvas.getWidth() * SCALE_FACTOR);

        var objects = canvas.getObjects();
        for (var i in objects) {
            var scaleX = objects[i].scaleX;
            var scaleY = objects[i].scaleY;
            var left = objects[i].left;
            var top = objects[i].top;

            var tempScaleX = scaleX * SCALE_FACTOR;
            var tempScaleY = scaleY * SCALE_FACTOR;
            var tempLeft = left * SCALE_FACTOR;
            var tempTop = top * SCALE_FACTOR;

            objects[i].scaleX = tempScaleX;
            objects[i].scaleY = tempScaleY;
            objects[i].left = tempLeft;
            objects[i].top = tempTop;

            objects[i].setCoords();
        }
        canvas.renderAll();
    }

    function zoomOut() {

        canvasScale = canvasScale / SCALE_FACTOR;
        canvas.setHeight(canvas.getHeight() * (1 / SCALE_FACTOR));
        canvas.setWidth(canvas.getWidth() * (1 / SCALE_FACTOR));

        var objects = canvas.getObjects();
        for (var i in objects) {
            var scaleX = objects[i].scaleX;
            var scaleY = objects[i].scaleY;
            var left = objects[i].left;
            var top = objects[i].top;

            var tempScaleX = scaleX * (1 / SCALE_FACTOR);
            var tempScaleY = scaleY * (1 / SCALE_FACTOR);
            var tempLeft = left * (1 / SCALE_FACTOR);
            var tempTop = top * (1 / SCALE_FACTOR);

            objects[i].scaleX = tempScaleX;
            objects[i].scaleY = tempScaleY;
            objects[i].left = tempLeft;
            objects[i].top = tempTop;

            objects[i].setCoords();
        }

        canvas.renderAll();
    }

    function resetZoom() {

        canvas.setHeight(canvas.getHeight() * (1 / canvasScale));
        canvas.setWidth(canvas.getWidth() * (1 / canvasScale));

        var objects = canvas.getObjects();
        for (var i in objects) {
            var scaleX = objects[i].scaleX;
            var scaleY = objects[i].scaleY;
            var left = objects[i].left;
            var top = objects[i].top;

            var tempScaleX = scaleX * (1 / canvasScale);
            var tempScaleY = scaleY * (1 / canvasScale);
            var tempLeft = left * (1 / canvasScale);
            var tempTop = top * (1 / canvasScale);

            objects[i].scaleX = tempScaleX;
            objects[i].scaleY = tempScaleY;
            objects[i].left = tempLeft;
            objects[i].top = tempTop;

            objects[i].setCoords();
        }
        canvas.renderAll();
        canvasScale = 1;
    }

    function UpdateFontSize(value) {

        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            activeObject.fontSize = activeObject.fontSize + value;
        }
        $("#text-size").val(activeObject.fontSize);
        canvas.renderAll();
    }


    $("#btnZoomIn").click(function () {
        zoomIn();
		//customZoomIn(1,3.5);
    });

    $("#btnZoomOut").click(function () {
        zoomOut();
		//customZoomOut(1,3.5);
    });

    $("#btnResetZoom").click(function () {
        resetZoom();
    });


    canvas.on("object:modified", function (e) {
        var object = e.target;
        state[++index] = JSON.stringify(canvas.toDatalessJSON());
        action = false;
    });

    $('#redo-action').click(function () {
        index--;
        undo();
    });

    $('#undo-action').click(function () {
        index++;
        redo();
    });


    $("#add-to-group").on('click', function () {

        var selectedObjects = [];
        var cloneObjects = [];

		if(canvas.getActiveGroup())
		{
		  canvas.getActiveGroup().forEachObject(function (o) { selectedObjects.push(o); });
		  for (i in selectedObjects) {
            var clone = fabric.util.object.clone(selectedObjects[i]);
            clone.set({
                hasBorders: false				
            });
            cloneObjects.push(clone);
            canvas.remove(selectedObjects[i]);
          }
		  canvas.discardActiveGroup().renderAll();
  		  cloneObjects.reverse();
		  var group = new fabric.Group(cloneObjects);
		  group.originX = "left";
		  group.originY = "top";
		  canvas.add(group);
		  canvas.renderAll();		  
		}
		else
		{	
			$.each(canvas.getObjects(),function(key,object){
				selectedObjects.push(object);
			})
			selectedObjects.reverse();
			for (i in selectedObjects) {
            var clone = fabric.util.object.clone(selectedObjects[i]);
            clone.set({
                hasBorders: false				
            });
            cloneObjects.push(clone);
            canvas.remove(selectedObjects[i]);
          }
		  canvas.discardActiveGroup().renderAll();
		  cloneObjects.reverse();
		  var group = new fabric.Group(cloneObjects);
		  group.originX = "center";
		  group.originY = "center";
		  canvas.add(group);
		  canvas.renderAll();
		}

        
    })

    $("#un-group-elemets").on('click', function () {

        var selectedObjects = [];
        var cloneObjects = [];

        var group = canvas.getActiveObject();
        var items = group._objects;
        group._restoreObjectsState();
        canvas.remove(group);
        for (var i = 0; i < items.length; i++) {			
            canvas.add(items[i]);			
        }
        canvas.renderAll();
    })

    $("#text-size").on('change', function () {

        var activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === 'text') {
            activeObject.fontSize = parseInt($("#text-size").val(), 10);
        }
        $("#text-size").val(activeObject.fontSize);
        canvas.renderAll();


    })
	
	
	$("#angle-size").on('change', function () {		
	   canvas.getActiveObject().setAngle($(this).val());
	   canvas.renderAll();			 
	})
	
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
	})	
	
	$(".save-data").on('click',function(){
		canvas.deactivateAll().renderAll();				
		ResizeCanvasBox($(this).attr('data-key'));
		SHIVSWAROOP.SaveImage();
		ResizeCanvasBox(0);
	})

	var cloneinfo = [];
		
	
	$(".get-set-styles").on("click",function(){
		
		var activeObject = canvas.getActiveObject();

		if($(this).attr('data-key')==1){
			cloneinfo = [];								
			if(activeObject) 
			{
				cloneinfo.push(activeObject.fontFamily);
				cloneinfo.push(activeObject.fontSize);
				cloneinfo.push(activeObject.fontStyle);
				cloneinfo.push(activeObject.fontWeight);
				cloneinfo.push(activeObject.stroke);
				cloneinfo.push(activeObject.strokeWidth);
				cloneinfo.push(activeObject.textShadow);
				cloneinfo.push(activeObject.textAlign);
				cloneinfo.push(activeObject.textBackgroundColor);
				cloneinfo.push(activeObject.textDecoration);
				cloneinfo.push(canvas.getActiveObject().scaleX);	
				cloneinfo.push(canvas.getActiveObject().scaleY);
				cloneinfo.push(canvas.getActiveObject().angle);
				cloneinfo.push(canvas.getActiveObject().fill);
			}		
		}		
		else
		{
			activeObject.fontFamily = cloneinfo[0];
			activeObject.fontSize = cloneinfo[1];
			activeObject.fontStyle  = cloneinfo[2];
			activeObject.fontWeight = cloneinfo[3];
			activeObject.stroke = cloneinfo[4];
			activeObject.strokeWidth = cloneinfo[5];
			activeObject.textShadow = cloneinfo[6];
			activeObject.textAlign = cloneinfo[7];
			activeObject.textBackgroundColor = cloneinfo[8];
			activeObject.textDecoration = cloneinfo[9];
			activeObject.scaleX  = cloneinfo[10];
			activeObject.scaleY = cloneinfo[11];	
			activeObject.angle = cloneinfo[12];		
			activeObject.fill = cloneinfo[13];	
			canvas.renderAll();
		}
	})
	
   	
    jQuery(document).bind('keypress', 'right', function (evt) { SHIVSWAROOP.moveLeft(5); return false; });
    jQuery(document).bind('keypress', 'left', function (evt) { SHIVSWAROOP.moveRight(5); return false; });
    jQuery(document).bind('keypress', 'up', function (evt) { SHIVSWAROOP.moveTop(5); return false; });
    jQuery(document).bind('keypress', 'down', function (evt) { SHIVSWAROOP.moveBottom(5); return false; });

    jQuery(document).bind('keypress', 'ctrl+right', function (evt) { SHIVSWAROOP.moveLeft(1); return false; });
    jQuery(document).bind('keypress', 'ctrl+left', function (evt) { SHIVSWAROOP.moveRight(1); return false; });
    jQuery(document).bind('keypress', 'ctrl+up', function (evt) { SHIVSWAROOP.moveTop(1); return false; });
    jQuery(document).bind('keypress', 'ctrl+down', function (evt) { SHIVSWAROOP.moveBottom(1); return false; });

    jQuery(document).bind('keypress', 'del', function (evt) { SHIVSWAROOP.fndelete(); return false; });
    jQuery(document).bind('keypress', 'Ctrl+c', function (evt) { copy(); return false; });
    jQuery(document).bind('keypress', 'Ctrl+v', function (evt) { paste(); return false; });

})(this);
