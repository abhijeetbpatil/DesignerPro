//https://mrdoob.github.io/omggif-example/

var objectVisualizer = function () {

	var mainOption = {
		mainView: 'main-view',		 
		colorElement: 'color_option',
		objColor: '#000000',
		meshPath: 'mug.json',
		shininess: 3000,
		canvasId : '3d-action-canvas'
	}
	var octx = {};
	var canvas = document.getElementById(mainOption.canvasId);
	var userRotation = new THREE.Vector3();
	var userZoom = new THREE.Vector3();
	var lastMousePosition;
	var renderer;
	var scene;
	var camera;
	var animMesh;
	var objColor = mainOption.objColor;
	var texName = mainOption.texName;
	var autoRotateActivity;

	function clamp(val, min, max) {
		return Math.min(Math.max(val, min ? min : 0), max ? max : 1);
	};

	function lerp(va, vb, vv) {
		return va + ((vb - va) * vv);
	}
	
	function colorChange(colorValue) {
		objColor = colorValue ? colorValue : mainOption.objColor;
		if (animMesh) animMesh.rebuildTexture();
	}

	function initGraph() {
		canvas = document.getElementById(mainOption.canvasId);
		renderer = new THREE.WebGLRenderer({
			antialias: true,
			canvas: canvas
		});
		renderer.setClearColor(0xdddddd, 1);
		scene = new THREE.Scene();
		camera = new THREE.PerspectiveCamera(
			35, // Field of view
			800 / 600, // Aspect ratio
			0.1, // Near plane
			10000 // Far plane
		);
		camera.position.set(0, 0, 10);
		camera.lookAt(scene.position);
		userZoom.z = camera.position.z;
		var lightIntensity = 0.5;
		var lightDist = 100;
		var lightColor = 0xFFFFFF;
		var light = new THREE.PointLight(lightColor, lightIntensity);
		light.position.set(-lightDist * 2.0, 0, lightDist);
		scene.add(light);
		light = new THREE.PointLight(lightColor, lightIntensity);
		light.position.set(lightDist * 2.0, lightDist * 0.25, lightDist);
		scene.add(light);
		var light = new THREE.AmbientLight(); // soft white light
		light.color.setRGB(1.0 * lightIntensity, 1.0 * lightIntensity, 1.0 * lightIntensity);
		scene.add(light);
		var geometry = new THREE.BoxGeometry(90, 90, 90);
		var material = new THREE.MeshLambertMaterial({
			color: 0,
			side: THREE.DoubleSide
		});
		var skycube = new THREE.Mesh(geometry, material);
		scene.add(skycube);
	}

	function addEventListeners() {

		canvas.addEventListener("webglcontextlost", function (event) {
			console.log("Lost GL context..");
			event.preventDefault();
			if (animRequestID) {
				cancelRequestAnimation(animRequestID);
				delete animRequestID;
			}
		}, false);

		canvas.addEventListener("webglcontextrestored", function (event) {
			console.log("GL context restored..");
			initApp();
		}, false);

		var mouseDown = false;

		canvas.addEventListener('mousedown', function (evt) {
			mouseDown = true;
		});

		canvas.addEventListener('mouseup', function (evt) {
			mouseDown = false;
		});

		canvas.addEventListener('mousemove', function (evt) {
			if (!lastMousePosition) lastMousePosition = new THREE.Vector2(evt.clientX, evt.clientY);
			if (mouseDown) {
				userRotation.y = clamp(userRotation.y + (evt.clientX - lastMousePosition.x) * 0.01, -Math.PI * 5, Math.PI * 5);
				userRotation.x = clamp(userRotation.x + (evt.clientY - lastMousePosition.y) * 0.01, -Math.PI * 0.5, Math.PI * 0.5);
			}
			lastMousePosition.set(evt.clientX, evt.clientY);
		});

		window.addEventListener('mousewheel', function (evt) {
			userZoom.z = clamp(userZoom.z + evt.wheelDelta * -0.01, 3, 15);
		});

		var obj = canvas;
		var lastTouch;
		obj.addEventListener('touchmove', function (event) {
			if (event.targetTouches.length == 1) {
				var touch = event.targetTouches[0];
				if (!lastTouch) lastTouch = new THREE.Vector2(touch.pageX, touch.pageY);
				userRotation.y = clamp(userRotation.y + (touch.pageX - lastTouch.x) * 0.01, -Math.PI * 5, Math.PI * 5);
				userRotation.x = clamp(userRotation.x + (touch.pageY - lastTouch.y) * 0.01, -Math.PI * 0.5, Math.PI * 0.5);
				lastTouch.set(touch.pageX, touch.pageY);
				event.preventDefault();
			}
		}, false);

	}

	function loadObject(options) {
		var loader = new THREE.JSONLoader();		 
		loader.load(options.meshPath, function (geometry) {
			var texture = THREE.ImageUtils.loadTexture(options.texPath, THREE.UVMapping, function () {
				texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
				var material = new THREE.MeshPhongMaterial({
					color: options.color,
					shininess: options.shininess,
					side: THREE.DoubleSide,
				});
				var cdim = 2048;
				var canvas = document.createElement('canvas');
				canvas.width = canvas.height = cdim;
				var compositeTexture = new THREE.Texture(canvas);
				compositeTexture.wrapS = compositeTexture.wrapT = THREE.RepeatWrapping;
				function rebuildTexture() {
					var ctx = canvas.getContext('2d');
					ctx.globalCompositeOperation = 'source-over';
					var fcolor = objColor;
					ctx.fillStyle = fcolor;
					ctx.fillRect(0, 0, cdim, cdim);
					ctx.globalCompositeOperation = "normal";
					var img = texture.image;
					var iwid = img.width;
					var ihite = img.height;
					var max = Math.max(iwid, ihite);
					var scl = (cdim / max) * 0.9;
					iwid *= scl;
					ihite *= scl;
					ctx.drawImage(img, (iwid * 0.05), (ihite * 0.78), iwid, ihite);
					compositeTexture.needsUpdate = true;
					material.map = compositeTexture;
					material.needsUpdate = true;
				}

				rebuildTexture(material, canvas);
				var mesh = new THREE.Mesh(geometry, material);
				mesh.rebuildTexture = rebuildTexture;
				animMesh = mesh;
				scene.add(mesh);
			});
		});
	}

	var lerpyness = 0.1;
	var animRequestID;

	function renderFrame() {
		animRequestID = window.requestAnimationFrame(renderFrame);
		var width = document.getElementById(mainOption.mainView).clientWidth;
		var height = document.getElementById(mainOption.mainView).clientHeight;
		renderer.setSize(width, height);
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
		camera.position.lerp(userZoom, lerpyness);
		if (animMesh) {
			animMesh.rotation.x = lerp(animMesh.rotation.x, userRotation.x, lerpyness);
			animMesh.rotation.y = lerp(animMesh.rotation.y, userRotation.y, lerpyness);
		}
		renderer.render(scene, camera);
	}

	addEventListeners();

	function initApp(type,design) {
		initGraph();
		loadObject({                   
			meshPath: type, //'mug.json',
			color: 0xFFFFFFFF,
			shininess: 600,
			texPath: design //"design-1.jpg"
		});
		renderFrame();              
	}

	function autoRotateStart() {
		autoRotateActivity = setInterval(function () {
			userRotation.y += 0.1;
		}, 100);
	}

	function autoRotateStop() {
		clearInterval(autoRotateActivity);
	}

	/*
	function generateGIF( element, renderFunction, duration = 1, fps = 30 ) {

		const frames = duration * fps;

		const canvas = document.createElement( 'canvas' );
		canvas.width = element.width;
		canvas.height = element.height;

		const context = canvas.getContext( '2d' );

		const buffer = new Uint8Array( canvas.width * canvas.height * frames * 5 );
		const pixels = new Uint8Array( canvas.width * canvas.height );
		const writer = new GifWriter( buffer, canvas.width, canvas.height, { loop: 0 } );

		let current = 0;

		return new Promise( async function addFrame( resolve ) {

			renderFunction( current / frames );

			context.drawImage( element, 0, 0 );

			const data = context.getImageData( 0, 0, canvas.width, canvas.height ).data;

			const palette = [];

			for ( var j = 0, k = 0, jl = data.length; j < jl; j += 4, k ++ ) {

				const r = Math.floor( data[ j + 0 ] * 0.1 ) * 10;
				const g = Math.floor( data[ j + 1 ] * 0.1 ) * 10;
				const b = Math.floor( data[ j + 2 ] * 0.1 ) * 10;
				const color = r << 16 | g << 8 | b << 0;

				const index = palette.indexOf( color );

				if ( index === -1 ) {

					pixels[ k ] = palette.length;
					palette.push( color );

				} else {

					pixels[ k ] = index;

				}

			}

			// Force palette to be power of 2

			let powof2 = 1;
			while ( powof2 < palette.length ) powof2 <<= 1;
			palette.length = powof2;


			const delay = 100 / fps; // Delay in hundredths of a sec (100 = 1s)
			const options = { palette: new Uint32Array( palette ), delay: delay };
			writer.addFrame( 0, 0, canvas.width, canvas.height, pixels, options );

			current ++;

			progress.value = current / frames;

			if ( current < frames ) {

				await setTimeout( addFrame, 0, resolve );

			} else {

				resolve( buffer.subarray( 0, writer.end() ) );

			}

		});

	}

	const canvasthreview = document.getElementById( '3d-action-canvas' );
	const button = document.getElementById( 'save3d' );
	const progress = document.getElementById( 'progress' );

	button.addEventListener( 'click', async function () {

		button.style.display = 'none';
		progress.style.display = '';

		// Generate

		const buffer = await generateGIF( canvas, render, 4, 30 );

		button.style.display = '';
		progress.style.display = 'none';

		// Download

		const blob = new Blob( [ buffer ], { type: 'image/gif' } );

		const link = document.createElement( 'a' );
		link.href = URL.createObjectURL( blob );
		link.download = 'animation.gif';
		link.dispatchEvent( new MouseEvent( 'click' ) );

	} );

	function render( progress ) {

		// progress goes from 0 to 1
		renderer.render( scene, camera );

	}

	function animation( time ) {
		if ( progress.style.display === 'none' ) {
			// Only render when not generating
			render( ( time / 5000 ) % 1 );
		}
		requestAnimationFrame( animation );
	}
	*/


	return {
        initApp: initApp,
		autoRotateStart:autoRotateStart,
		autoRotateStop:autoRotateStop,
		colorChange:colorChange,
		initGraph:initGraph,
		//exportGif:exportGif
    };

}();