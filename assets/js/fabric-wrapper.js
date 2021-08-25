/************** Global Variables *************/

// create a wrapper around native canvas element (with id="pro-canvas")
var canvas = new fabric.Canvas('pro-canvas');
var defalutText = 'DesignPro';
var freeDrawingMode = 'Pencil';
var product_guided_img = "";

/************** Global Variables *************/


//Change default bound box
function changeBoundBox() {
    fabric.Object.prototype.transparentCorners = false;
    fabric.Object.prototype.cornerColor = 'blue';
    fabric.Object.prototype.cornerSize = 8;
    fabric.Object.prototype.cornerStyle = 'circle';
}

function bindProductSelection() {
    $("#product-catlog li img").on('click', function () {        
        setCanvasForSelectedProduct($(this)[0].src,1,1);
    })
}

function setCanvasForSelectedProduct(image, minScale, maxScale) {
    fabric.Image.fromURL(image, function (image) {
        image.set({
            id: 'product-guided-image',
            left: canvas.width / 2,
            top: canvas.height / 2,
            originX: 'center',
            originY: 'center',
            selectable: false,
            evented: false,
            // backgroundColor:'red',        
        })
            .scale(DesignProUtility.getRandomNumber(minScale, maxScale))
            .setCoords();        
        canvas.add(image);
        //product_guided_img = canvas.item(0);
    });
}

function changeColor() {
    $("ul.color-preview li").on('click', function () {
        product_guided_img.set("backgroundColor", $(this).attr('data-color')).setCoords(); 
        canvas.renderAll();
    })
}

function applyColorChange() {
    setActiveProperty("fill", $("#color-selector").val());
}

function fontColorChange() {
    setActiveProperty("fill", $("#font-color-selector").val());
}

function fontBgColorChange() {
    setActiveProperty("backgroundColor", $("#font-bg-color-selector").val());
}

function fontBorderColorChange() {
    setActiveProperty("stroke", $("#font-border-color-selector").val());
    setActiveProperty("strokeWidth", 2);
}

function placedesign() {
    addImage('design-artifacts/t-shirt-designs/title-8.png', 0.45, 0.45);
}

function getActiveStyle(styleName, object) {
    object = object || canvas.getActiveObject();
    if (!object) return '';

    return (object.getSelectionStyles && object.isEditing)
        ? (object.getSelectionStyles()[styleName] || '')
        : (object[styleName] || '');
}

function setActiveStyle(styleName, value, object) {
    object = object || canvas.getActiveObject();
    if (!object) return;

    if (object.setSelectionStyles && object.isEditing) {
        var style = {};
        style[styleName] = value;
        object.setSelectionStyles(style);
        object.setCoords();
    }
    else {
        object.set(styleName, value);
    }
    object.setCoords();
    canvas.requestRenderAll();
}

function getActiveProperty(name) {
    var object = canvas.getActiveObject();
    if (!object) return '';

    return object[name] || '';
}

function setActiveProperty(name, value) {
    var object = canvas.getActiveObject();
    if (!object) return;
    object.set(name, value).setCoords();
    canvas.renderAll();
}

function getOpacity() {
    return getActiveStyle('opacity') * 100;
}

function setOpacity(value) {
    setActiveStyle('opacity', parseInt(value, 10) / 100);
}

function changeOpacity() {
    var sliderValue = $("#object-opacity").val();
    setOpacity(sliderValue);
    $("#opacity-display").text(sliderValue);
}

function getFill() {
    return getActiveStyle('fill');
}

function setFill(value) {
    setActiveStyle('fill', value);
}

function isBold() {
    return getActiveStyle('fontWeight') === 'bold';
}

function toggleBold() {
    setActiveStyle('fontWeight',
        getActiveStyle('fontWeight') === 'bold' ? '' : 'bold');
}

function isItalic() {
    return getActiveStyle('fontStyle') === 'italic';
}

function toggleItalic() {
    setActiveStyle('fontStyle',
        getActiveStyle('fontStyle') === 'italic' ? '' : 'italic');
}

function isUnderline() {
    return getActiveStyle('textDecoration').indexOf('underline') > -1 || getActiveStyle('underline');
}

function toggleUnderline() {
    //var value = $scope.isUnderline()
    var value = isUnderline()
        ? getActiveStyle('textDecoration').replace('underline', '')
        : (getActiveStyle('textDecoration') + ' underline');

    setActiveStyle('textDecoration', value);
    setActiveStyle('underline', !getActiveStyle('underline'));
}

function isLinethrough() {
    return getActiveStyle('textDecoration').indexOf('line-through') > -1 || getActiveStyle('linethrough');
}

function toggleLinethrough() {
    //var value = $scope.isLinethrough()
    var value = isLinethrough()
        ? getActiveStyle('textDecoration').replace('line-through', '')
        : (getActiveStyle('textDecoration') + ' line-through');

    setActiveStyle('textDecoration', value);
    setActiveStyle('linethrough', !getActiveStyle('linethrough'));
}

function isOverline() {
    return getActiveStyle('textDecoration').indexOf('overline') > -1 || getActiveStyle('overline');
}

function toggleOverline() {
    //var value = $scope.isOverline()
    var value = isOverline()
        ? getActiveStyle('textDecoration').replace('overline', '')
        : (getActiveStyle('textDecoration') + ' overline');

    setActiveStyle('textDecoration', value);
    setActiveStyle('overline', !getActiveStyle('overline'));
}

function getText() {
    return getActiveProperty('text');
}

function setText(value) {
    setActiveProperty('text', value);
}

function getSplitByGrapheme() {
    return getActiveProperty('splitByGrapheme');
}

function setSplitByGrapheme(value) {
    setActiveProperty('splitByGrapheme', value);
}

function getTextAlign() {
    return capitalize(getActiveProperty('textAlign'));
}

function setTextAlign(value) {
    setActiveProperty('textAlign', value.toLowerCase());
}

function getFontFamily() {
    return getActiveProperty('fontFamily').toLowerCase();
}

function setFontFamily(value) {
    setActiveProperty('fontFamily', value.toLowerCase());
}

function getBgColor() {
    return getActiveProperty('backgroundColor');
}

function setBgColor(value) {
    setActiveProperty('backgroundColor', value);
}

function getTextBgColor() {
    return getActiveProperty('textBackgroundColor');
}

function setTextBgColor(value) {
    setActiveProperty('textBackgroundColor', value);
}

function verticalMirror() {
    setActiveStyle('flipX', getActiveStyle('flipX') === 'true' ? '' : 'true');
}

function horizontalMirror(value) {
    setActiveStyle('flipY', getActiveStyle('flipY') === 'true' ? '' : 'true');
}

function getLockScalingFlip() {
    return getActiveProperty('lockScalingFlip');
}

function setLockScalingFlip(value) {
    setActiveProperty('lockScalingFlip', value);
}

function getHorizontalLock() {
    return getActiveProperty('lockMovementX');
}

function setHorizontalLock(value) {
    setActiveProperty('lockMovementX', value);
}

function getVerticalLock() {
    return getActiveProperty('lockMovementY');
}

function setVerticalLock(value) {
    setActiveProperty('lockMovementY', value);
}

function getScaleLockX() {
    return getActiveProperty('lockScalingX');
}

function setScaleLockX(value) {
    setActiveProperty('lockScalingX', value);
}

function getScaleLockY() {
    return getActiveProperty('lockScalingY');
}

function setScaleLockY(value) {
    setActiveProperty('lockScalingY', value);
}

function getRotationLock() {
    return getActiveProperty('lockRotation');
}

function setRotationLock(value) {
    setActiveProperty('lockRotation', value);
}

function getOriginX() {
    return getActiveProperty('originX') + '';
}

function setOriginX(value) {
    var num = parseFloat(value);
    setActiveProperty('originX', isNaN(num) ? value : num);
}

function setCenteredRotation(value) {
    setActiveProperty('centeredRotation', value);
}

function getCenteredRotation(value) {
    return getActiveProperty('centeredRotation');
}

function getOriginY() {
    return getActiveProperty('originY') + '';
}

function setOriginY(value) {
    var num = parseFloat(value);
    setActiveProperty('originY', isNaN(num) ? value : num);
}

function getObjectCaching() {
    return getActiveProperty('objectCaching');
}

function setObjectCaching(value) {
    return setActiveProperty('objectCaching', value);
}

function getNoScaleCache() {
    return getActiveProperty('noScaleCache');
}

function setNoScaleCache(value) {
    return setActiveProperty('noScaleCache', value);
}

function getStrokeUniform() {
    return getActiveProperty('strokeUniform');
}

function setStrokeUniform(value) {
    return setActiveProperty('strokeUniform', value);
}

function getTransparentCorners() {
    return getActiveProperty('transparentCorners');
}

function setTransparentCorners(value) {
    return setActiveProperty('transparentCorners', value);
}

function getHasBorders() {
    return getActiveProperty('hasBorders');
}

function setHasBorders(value) {
    return setActiveProperty('hasBorders', value);
}

function getHasControls() {
    return getActiveProperty('hasControls');
}

function setHasControls(value) {
    return setActiveProperty('hasControls', value);
}

function sendBackwards() {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
        canvas.sendBackwards(activeObject);
    }
}

function sendToBack() {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
        canvas.sendToBack(activeObject);
    }
}

function setNonSelectable() {
    canvas.getActiveObject().selectable = Boolean(10 < 9);
}

function togglelockMovement() {

    if (getActiveStyle('hasControls')) {
        setActiveStyle('lockMovementX', true);
        setActiveStyle('lockMovementY', true);
        setActiveStyle('hasControls', false);
        setActiveStyle('hasBorders', false);
    }
    else {
        setActiveStyle('lockMovementX', false);
        setActiveStyle('lockMovementY', false);
        setActiveStyle('hasControls', true);
        setActiveStyle('hasBorders', true);
    }

}

function bringForward() {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
        canvas.bringForward(activeObject);
    }
}

function bringToFront() {
    var activeObject = canvas.getActiveObject();
    if (activeObject) {
        canvas.bringToFront(activeObject);
    }
}

function getStroke() {
    return getActiveStyle('stroke');
}

function setStroke(value) {
    setActiveStyle('stroke', value);
}

function getStrokeWidth() {
    return getActiveStyle('strokeWidth');
}

function setStrokeWidth(value) {
    setActiveStyle('strokeWidth', parseInt(value, 10));
}

function getFontSize() {
    return getActiveStyle('fontSize');
}

function setFontSize(value) {
    setActiveStyle('fontSize', parseInt(value, 10));
}

function getLineHeight() {
    return getActiveStyle('lineHeight');
}

function setLineHeight(value) {
    setActiveStyle('lineHeight', parseFloat(value, 10));
}

function getCharSpacing() {
    return getActiveStyle('charSpacing');
}

function setCharSpacing(value) {
    setActiveStyle('charSpacing', value);
}

function getBold() {
    return getActiveStyle('fontWeight');
}

function setBold(value) {
    setActiveStyle('fontWeight', value ? 'bold' : '');
}

function setPatternStyle(value) {
    var obj = canvas.getActiveObject();
    if (obj && obj.fill instanceof fabric.Pattern) {
        obj.fill.repeat = value;
        obj.dirty = true;
        canvas.requestRenderAll();
    }
}

function hasPattern() {
    return getActiveStyle('fill') instanceof fabric.Pattern;
}

function getPatternRepeat() {
    //if ($scope.hasPattern()) {
    if (hasPattern()) {
        return getActiveStyle('fill').repeat;
    }
}

function addPatternImage(img) {

    var imgPath = $(img)[0].src;

    if(canvas.getActiveObject())
    {
        //setPatternImage(imgPath);
    }
    else
    {
        addImage(imgPath, 1, 1);
    }
}

function setPatternImage(imgPath) {
    fabric.Image.fromURL(imgPath, function (img) {
        // setActiveProperty('fill', new fabric.Pattern({
        //     source: img,
        //     repeat: 'repeat'
        // }));

        // var patternSourceCanvas = new fabric.StaticCanvas();
        // patternSourceCanvas.add(img);
        // patternSourceCanvas.setBackgroundColor('transpert', patternSourceCanvas.renderAll.bind(patternSourceCanvas));
        // var pattern = new fabric.Pattern({
        //     source: function () {
        //         return patternSourceCanvas.getElement();
        //     },
        //     repeat: 'repeat'
        // })
        // setActiveProperty('fill', pattern);
        
    })
}

function addResizeFilter() {
    setActiveStyle('resizeFilter', new fabric.Image.filters.Resize());
    canvas.requestRenderAll();
}

function addInvertFilter() {
    setActiveStyle('filters', [new fabric.Image.filters.Invert()]);
    var obj = canvas.getActiveObject();
    obj.applyFilters && obj.applyFilters();
}

function addContrastFilter() {
    setActiveStyle('filters', [new fabric.Image.filters.Contrast({ contrast: 0.7 })]);
    var obj = canvas.getActiveObject();
    obj.applyFilters && obj.applyFilters();
}

function getCanvasBgColor() {
    return canvas.backgroundColor;
}

function setCanvasBgColor(value) {
    canvas.backgroundColor = value;
    canvas.renderAll();
}

function setSubScript() {
    var obj = canvas.getActiveObject();
    obj.setSubScript();
}

function setSuperScript() {
    var obj = canvas.getActiveObject();
    obj.setSuperScript();
}

function zoomIn() {
    var zoomLevel = canvas.getZoom() * 1.1;
    canvas.setZoom(zoomLevel);
    canvas.setWidth(canvas.width * zoomLevel);
    canvas.setHeight(canvas.height * zoomLevel);
}

function zoomOut() {
    var zoomLevel = canvas.getZoom() * 0.9;
    canvas.setZoom(zoomLevel);
    canvas.setWidth(canvas.width * zoomLevel);
    canvas.setHeight(canvas.height * zoomLevel);
}

function zoomRest() {
    var zoomLevel = canvas.getZoom() * 0.9;
    canvas.setZoom(zoomLevel);
    canvas.setWidth(canvas.width * zoomLevel);
    canvas.setHeight(canvas.height * zoomLevel);
}

function groupObjects() {

    if (!canvas.getActiveObject()) {
        return;
    }
    if (canvas.getActiveObject().type !== 'activeSelection') {
        return;
    }
    canvas.getActiveObject().toGroup();
    canvas.requestRenderAll();

}

function unGroupObjects() {

    if (!canvas.getActiveObject()) {
        return;
    }
    if (canvas.getActiveObject().type !== 'group') {
        return;
    }
    canvas.getActiveObject().toActiveSelection();
    canvas.requestRenderAll();
}


function getFreeDrawingMode() {
    return canvas.isDrawingMode;
}

function setFreeDrawingMode(value) {
    canvas.isDrawingMode = value;
}

function getDrawingMode() {
    return freeDrawingMode;
}

function setDrawingMode(type) {

    freeDrawingMode = type;

    if (type === 'hline') {
        canvas.freeDrawingBrush = vLinePatternBrush();
    }
    else if (type === 'vline') {
        canvas.freeDrawingBrush = hLinePatternBrush();
    }
    else if (type === 'square') {
        canvas.freeDrawingBrush = squarePatternBrush();
    }
    else if (type === 'diamond') {
        canvas.freeDrawingBrush = diamondPatternBrush();
    }
    else if (type === 'texture') {
        canvas.freeDrawingBrush = texturePatternBrush();
    }
    else {
        canvas.freeDrawingBrush = new fabric[type + 'Brush'](canvas);
    }

}

function getDrawingLineWidth() {
    if (canvas.freeDrawingBrush) {
        return canvas.freeDrawingBrush.width;
    }
};

function setDrawingLineWidth(value) {
    if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.width = parseInt(value, 10) || 1;
    }
}

function getDrawingLineColor() {
    if (canvas.freeDrawingBrush) {
        return canvas.freeDrawingBrush.color;
    }
}

function setDrawingLineColor(value) {
    if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.color = value;
    }
}

function getDrawingLineShadowWidth() {
    if (canvas.freeDrawingBrush && canvas.freeDrawingBrush.shadow) {
        return canvas.freeDrawingBrush.shadow.blur || 1;
    }
    else {
        return 0
    }
}

function setDrawingLineShadowWidth(value) {
    if (canvas.freeDrawingBrush) {
        var blur = parseInt(value, 10) || 1;
        if (blur > 0) {
            canvas.freeDrawingBrush.shadow = new fabric.Shadow({ blur: blur, offsetX: 10, offsetY: 10 });
        }
        else {
            canvas.freeDrawingBrush.shadow = null;
        }
    }
}

function changeAngle(value) {
    var angleValue = $("#object-angle").val();
    if (value == 1) {
        setActiveProperty("angle", angleValue);
    }
    else {
        setActiveProperty("angle", (-1 * angleValue));
    }
}

function Copy() {
    canvas.getActiveObject().clone(function (cloned) {
        _clipboard = cloned;
    });
}

function Paste() {
    // clone again, so you can do multiple copies.
    _clipboard.clone(function (clonedObj) {
        canvas.discardActiveObject();
        clonedObj.set({
            left: clonedObj.left + 10,
            top: clonedObj.top + 10,
            evented: true,
        });
        if (clonedObj.type === 'activeSelection') {
            // active selection needs a reference to the canvas.
            clonedObj.canvas = canvas;
            clonedObj.forEachObject(function (obj) {
                canvas.add(obj);
            });
            // this should solve the unselectability
            clonedObj.setCoords();
        } else {
            canvas.add(clonedObj);
        }
        _clipboard.top += 10;
        _clipboard.left += 10;
        canvas.setActiveObject(clonedObj);
        canvas.requestRenderAll();
    });
}

function Clone() {

    canvas.getActiveObject().clone(function (cloned) {
        _clipboard = cloned;
    });

    _clipboard.clone(function (clonedObj) {
        canvas.discardActiveObject();
        clonedObj.set({
            left: clonedObj.left + 10,
            top: clonedObj.top + 10,
            evented: true,
        });
        if (clonedObj.type === 'activeSelection') {
            // active selection needs a reference to the canvas.
            clonedObj.canvas = canvas;
            clonedObj.forEachObject(function (obj) {
                canvas.add(obj);
            });
            // this should solve the unselectability
            clonedObj.setCoords();
        } else {
            canvas.add(clonedObj);
        }
        _clipboard.top += 10;
        _clipboard.left += 10;
        canvas.setActiveObject(clonedObj);
        canvas.requestRenderAll();
    });

}

function formater() {


    /*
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
    */

    // if(_clipboard)
    // {
    //     _clipboard.clone(function (clonedObj) { 
    //         if (clonedObj.type === 'activeSelection') {
    //             // active selection needs a reference to the canvas.
    //             clonedObj.canvas = canvas;
    //             clonedObj.forEachObject(function (obj) {
    //                 canvas.add(obj);
    //             });
    //             // this should solve the unselectability
    //             clonedObj.setCoords();
    //         } else {
    //             canvas.add(clonedObj);
    //         }
    //         _clipboard.top += 10;
    //         _clipboard.left += 10;
    //         canvas.setActiveObject(clonedObj);
    //         canvas.requestRenderAll();
    //     });
    // }
    // else
    // {
    //     canvas.getActiveObject().clone(function (cloned) {
    //         _clipboard = cloned;
    //     });
    // }

}

function addText() {

    var text = 'Lorem ipsum dolor sit amet,\nconsectetur adipisicing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna aliqua.\n' +
        'Ut enim ad minim veniam,\nquis nostrud exercitation ullamco\nlaboris nisi ut aliquip ex ea commodo consequat.';

    var textSample = new fabric.Text(defalutText.slice(0, DesignProUtility.getRandomInt(0, text.length)), {
        left: DesignProUtility.getRandomInt(350, 400),
        top: DesignProUtility.getRandomInt(350, 400),
        fontFamily: 'Calibri',
        // angle: DesignProUtility.getRandomInt(0, 0),
        fill: '#' + DesignProUtility.getRandomColor(),
        scaleX: 0.5,
        scaleY: 0.5,
        fontWeight: '',
        originX: 'left',
        hasRotatingPoint: true,
        centerTransform: true,
        editable: true
    });

    canvas.add(textSample);
}

function addTextbox() {
    var text = 'Lorem ipsum dolor sit amet,\nconsectetur adipisicing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna aliqua.\n' +
        'Ut enim ad minim veniam,\nquis nostrud exercitation ullamco\nlaboris nisi ut aliquip ex ea commodo consequat.';

    var textSample = new fabric.Textbox(defalutText.slice(0, DesignProUtility.getRandomInt(0, text.length)), {
        fontSize: 20,
        left: DesignProUtility.getRandomInt(350, 400),
        top: DesignProUtility.getRandomInt(350, 400),
        fontFamily: 'Calibri',
        // angle: DesignProUtility.getRandomInt(0, 0),
        fill: '#' + DesignProUtility.getRandomColor(),
        fontWeight: '',
        originX: 'left',
        width: 300,
        hasRotatingPoint: true,
        centerTransform: true,
        editable: true
    });

    canvas.add(textSample);
}

function addImage(image, minScale, maxScale) {
    fabric.Image.fromURL(image, function (image) {
        image.set({
            left: canvas.width / 2,
            top: canvas.height / 2,
            originX: 'center',
            originY: 'center'
        })
            .scale(DesignProUtility.getRandomNumber(minScale, maxScale))
            .setCoords();
        canvas.add(image);
    });
}

function addCanvasBackgroundImage(image, minScale, maxScale) {
    canvas.setBackgroundImage(image, canvas.renderAll.bind(canvas), {
        scaleX: 1,
        scaleY: 1,
        left: canvas.width / 2,
        top: canvas.height / 2,
        originX: 'center',
        originY: 'center'
    });
}

function patternify() {
    var obj = canvas.getActiveObject();

    if (!obj) return;

    if (obj.fill instanceof fabric.Pattern) {
        obj.set('fill', null);
    }
    else {
        obj.set('fill', pattern);
    }
    canvas.renderAll();
}

function clip(inverted) {
    var obj = canvas.getActiveObject();
    if (!obj) return;

    if (obj.clipPath && obj.clipPath.inverted === inverted) {
        obj.clipPath = null;
    }
    else {
        obj.clipPath = new fabric.Ellipse({
            top: -obj.height / 2,
            left: -obj.width / 2,
            rx: obj.width / 2,
            ry: obj.height / 2,
            inverted: inverted
        });
    }
    obj.dirty = true;
    canvas.renderAll();
}

function shadowify() {
    var obj = canvas.getActiveObject();
    if (!obj) return;

    if (obj.shadow) {
        obj.shadow = null;
    }
    else {
        obj.set('shadow', new fabric.Shadow({
            color: 'rgba(0,0,0,0.3)',
            blur: 10,
            offsetX: 10,
            offsetY: 10
        }));
    }
    canvas.renderAll();
}

function gradientify() {
    var obj = canvas.getActiveObject();
    if (!obj) return;
    obj.set('fill', new fabric.Gradient({
        type: 'linear',
        gradientUnits: 'pixels',
        coords: {
            x1: 0,
            y1: 0,
            x2: (getRandomInt(0, 1) ? 0 : obj.width),
            y2: (getRandomInt(0, 1) ? 0 : obj.height),
        },
        colorStops: [
            { offset: 0, color: '#' + getRandomColor() },
            { offset: 1, color: '#' + getRandomColor() }
        ]
    }));
    canvas.renderAll();
}

function confirmClear() {
    if (confirm('Are you sure?')) {
        canvas.clear();
    }
}

function startNewDesign() {
    if (canvas.getObjects().length > 0) {
        confirm('Are you sure?')
        canvas.clear(); 
        DesignProUtility.showNotificationInfo("","Canvas Cleared!");
    }
    else
    {
        canvas.clear();
        DesignProUtility.showNotificationInfo("info","New Design Started ");
    }
}

function getSelected() {
    return canvas.getActiveObject();
}

function removeSelected() {
    var activeObjects = canvas.getActiveObjects();
    canvas.discardActiveObject()
    if (activeObjects.length) {
        canvas.remove.apply(canvas, activeObjects);
    }
}

function BindDefaultEvent() {
    canvas
        .on('object:selected', canvas.renderAll())
        .on('path:created', canvas.renderAll())
        .on('selection:cleared', canvas.renderAll());
}