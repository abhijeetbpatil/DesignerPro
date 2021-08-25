/************** Global Variables *************/

var googleMapDarkTheme = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  {
    elementType: "labels.text.stroke",
    stylers: [{ color: "#1b1b1b" }, { weight: 2 }],
  },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "administrative",
    elementType: "labels.text.fill",
    stylers: [{ color: "#606060" }],
  },
  {
    featureType: "administrative.land_parcel",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#181818" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road",
    elementType: "geometry.fill",
    stylers: [{ color: "#343434" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#7f7e7b" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#373737" }],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#3c3c3c" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road.highway.controlled_access",
    elementType: "geometry",
    stylers: [{ color: "#4e4e4e" }],
  },
  {
    featureType: "road.highway.controlled_access",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road.local",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "transit",
    elementType: "labels.text.fill",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#000000" }],
  },
  {
    featureType: "water",
    elementType: "geometry.fill",
    stylers: [{ color: "#1a1714" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#3d3d3d" }],
  },
];
var UserPreference = {
  CountryCode: "",
  Vehicle: {
    ProductCode: "",
    ModelName: "",
    BasePrice: "",
    TotalPrice: "",
    Exterior: { Code: "K2", Description: "", Price: 0 },
    Wheel: { Code: "214", Description: "", Price: 0 },
    Brake: { Code: "230", Description: "", Price: 0 },
    Rotor: { Code: "224", Description: "", Price: 0 },
    Interior: { Code: "5K", Description: "", Price: 0 },
    Trim: { Code: "427", Description: "", Price: 0 },
    Headliner: { Code: "481_BLACK", Description: "", Price: 0 },
    Packages: [{ Code: "", Description: "", Price: 0 }],
    DestinationPrice: 0,
    OptionsNAccessories: [],
  },
  CustomerProfile: {
    countryName: "",
    FirstName: "",
    LastName: "",
    Phone: "",
    Zip: "",
    Email: "",
    PerferredContactType: "",
    NearestRetailer: {},
    OrderId: "",
  },
  CurrentActiveTab: "1",
};
var navigationItems = [
  "Model",
  "Exterior-Paint",
  "Exterior-Trim",
  "WBC-Wheels",
  "WBC-Rotor",
  "WBC-Calipers",
  "Interior-Leather",
  "Interior-Trim",
  "Packages-DriverAssistance",
  "Packages-Winter",
  "Packages-InternetRadio",
  "Packages-CarbonFiber",
  "Save",
];
var ajaxDefault = {};
var ajaxResult = {};

var deviceType = "";
var interiorColorCodes =
  "1M,3M,2G,3G,2Y,3Y,4M,5K,6K,7K,8K,4N,6Y,0K,2B,1R,9K,2W";
var wheelColorCodes = "212,214,216,217,218,219,21A,21B,21C";
var brakeColorCodes = "230,231,232,233,234,235,236";
var rotorColorCodes = "222,224,241";
var trimColorCodes = "427,428,42B";
var headlinerColorCodes = "481_BLACK";

var availableInteriorColorCodes = interiorColorCodes;
var availableheadlinerCodes = headlinerColorCodes;
var availabletrimCodes = trimColorCodes;
var availablerotorCodes = rotorColorCodes;

var vehicleColorInformationData = {};
var activeTabIndex = 1;
var clientid = "";
var retailersList = [];
var googleMap;
var locationMarker;
var defaultLocation = { lat: 37.7875445, lng: -122.44492709999997 };
var userLocation;

var SelectedOptionsNAccessories = [];
var SelectedPackageCodes = [];
var SelectedPackageDescriptions = [];

var SelectedExteriorPackageCodes = [];
var SelectedExteriorPackageDescriptions = [];

var copyLinkTextArea;

var optionsAccessoriesTotalPrice = 0;
var navigationIndex = 1;

var carViewAngle = 0;
var interiorViewAngle = 0;

var selectedCarRestrictions = {};
var carRestrictions = {};

var activeTab = "Exterior-Paint";

/*********************************************/

//api call to get the vehicle information based on the exterior color
function getVehicleColorInformation(colorValue, isNavigationRequire) {
  //hide prices for CANADA
  hidePriceForCanada();

  if (
    UserPreference.CountryCode == "US" &&
    UserPreference.Vehicle.ProductCode == "J977K1"
  ) {
    $(".save-lowcost-info").hide();
  }

  try {
    UserPreference.Vehicle.Exterior.Code = colorValue;
    showProcessIndicator("#exterior-section.main-section");
    var baseurl =
      "config1" +
      "?excolor=" +
      colorValue +
      "&whcolor=" +
      wheelColorCodes +
      "&brcolor=" +
      brakeColorCodes +
      "&rotcolor=" +
      rotorColorCodes +
      "&incolor=" +
      interiorColorCodes +
      "&jwellcolor=" +
      trimColorCodes +
      "&headlinercolor=" +
      headlinerColorCodes +
      "&pcode=" +
      UserPreference.Vehicle.ProductCode +
      "&country=" +
      UserPreference.CountryCode +
      "&device=" +
      deviceType;

    var cacheKey = (deviceType + colorValue).replace(/\W/g, "").toLowerCase();

    if (ajaxResult[cacheKey]) {
      vehicleColorInformationData = ajaxResult[cacheKey];
      setExteriorVehicleData(vehicleColorInformationData.ExtWhlBrkCombination);
      hideProcessIndicator("#exterior-section.main-section");
    } else {
      $.ajax({
        type: "GET",
        url: baseurl,
        async: true,
        success: function (response) {
          vehicleColorInformationData = JSON.parse(response);
          ajaxResult[cacheKey] = JSON.parse(response);
          setExteriorVehicleData(
            vehicleColorInformationData.ExtWhlBrkCombination,
            isNavigationRequire
          );
          hideProcessIndicator("#exterior-section.main-section");
        },
        error: function (error) {
          hideProcessIndicator("#exterior-section.main-section");
          console.log(
            "Error in getVehicleColorInformation api call : " + error.message
          );
        },
      });
    }
  } catch (error) {
    hideProcessIndicator("#exterior-section.main-section");
    console.log("Error in getVehicleColorInformation : " + error.message);
  }
}

//Set erterior Tab Data
function setExteriorVehicleData(data, isNavigationRequire) {
  try {
    if (!data) {
      data = vehicleColorInformationData.ExtWhlBrkCombination;
    }

    //Set active class for selected exterior color
    $(".exterior-color-list li").removeClass("active");
    $.each($(".exterior-color-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Exterior.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Exterior.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Exterior.Description = $(value).data("value");
        UserPreference.Vehicle.Exterior.Price = $(value).data("price");
        calculateCustomPrice("Exterior-Paint");
      }
    });

    if (isModel.REVERO()) {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code;
    } else {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code +
        "_" +
        UserPreference.Vehicle.Rotor.Code;
    }

    var selectedObject = {};

    //load the mapping images
    $.each(data, function (key, exteriorObject) {
      $.each(exteriorObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = exteriorObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindExteriorInfoLD(selectedObject, isNavigationRequire);
    } else {
      bindExteriorInfoSD(selectedObject, isNavigationRequire);
    }

    getRestrictionsByExterior(UserPreference.Vehicle.Exterior.Code);
    $('li[data-sapcode="X1"]').addClass("not-availible coming-soon");
    $('li[data-sapcode="X2"]').addClass("not-availible coming-soon");
  } catch (error) {
    console.log("Error in setExteriorVehicleData : " + error.message);
  }
}

//bind exterior data for Small device
function bindExteriorInfoSD(data, isNavigationRequire) {
  try {
    $("#m-exterior-color-list").show();
    $("#m-exterior-trim-list").hide();
    /*$("#m-exterior-CFPackage").hide();*/
    $("#m-exterior-blackout-section").hide();
    $("#m-exterior-blackout-section-2").hide();

    //get the current active car angle
    carViewAngle = $(
      "#m-exterior-color-list .carousel-indicators li.active"
    ).attr("data-carviewangle");

    //check for if undefind or zero
    carViewAngle = carViewAngle || 0;

    //clear html to load new carousel images
    $("#m-exterior-color-list ul.carousel-indicators").html("");
    $("#m-exterior-color-list div.carousel-inner").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
    }

    //load the indicators
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-exterior-color-list .carousel-indicators").append(
          $("<li>")
            .attr("data-carviewangle", indicatorCount)
            .attr("data-target", "#m-exterior-color-list")
            .attr("data-slide-to", indicatorCount)
        );
        indicatorCount++;
      }
    });

    //load the carousel images
    var slideCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-exterior-color-list .carousel-inner").append(
          $("<div>")
            .attr("data-carviewangle", slideCount)
            .attr("class", "carousel-item")
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "fluid mx-auto d-block carousel-img")
            )
        );

        slideCount++;
      }
    });

    var activeIndictorItem = $("#m-exterior-color-list .carousel-indicators li")
      .eq(carViewAngle)
      .addClass("active");
    var activecarouselItem = $(
      "#m-exterior-color-list .carousel-inner .carousel-item"
    )
      .eq(carViewAngle)
      .addClass("active");

    if (isNavigationRequire) {
      showTab(activeTabIndex);
    }
  } catch (error) {
    console.log("Error in bindExteriorSD : " + error.message);
  }
}

//bind exterior data for Large device
function bindExteriorInfoLD(data, isNavigationRequire) {
  try {
    //setting default view as last tile
    carViewAngle = 0;

    //clear html to load new images
    $("#exterior-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence

    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
    }

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#exterior-thumbnail-list ul").append(
          $("<li>")
            .attr("data-carviewangle", count)
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "media animated fadeIn")
                .attr("data-object-fit", "cover")
            )
        );
        count++;
      }
    });

    var activeItem = $("#exterior-thumbnail-list ul li")
      .eq(carViewAngle)
      .addClass("active");
    /*$("#exterior-full-img").addClass('media animated fadeIn').attr('data-object-fit','cover').attr('src', $(activeItem).find('img').attr('src'));     */
    $("#exterior-full-img")
      .addClass("media ")
      .attr("data-object-fit", "cover")
      .attr("src", $(activeItem).find("img").attr("src"));

    $("#exterior-thumbnail-list ul li").bind("click", function () {
      var selectedListItem = $(this);
      $("#exterior-full-img").removeClass("animated fadeIn");
      $("#exterior-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      carViewAngle = $(selectedListItem).data("carviewangle");
      setTimeout(function () {
        $("#exterior-full-img")
          .addClass("")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);
      if (isBrowser.IE) {
        objectFitPolyfill();
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }

    if (isNavigationRequire) {
      showTab(activeTabIndex);
    }
  } catch (error) {
    console.log("Error in bindExteriorLD : " + error.message);
  }
}

//Set erterior Trim Tab Data
function setExteriorTrimVehicleData(data, isNavigationRequire) {
  try {
    if (!data) {
      data = vehicleColorInformationData.ExtWhlBrkCombination;
    }

    //Set active class for selected exterior trim color
    $(".exterior-trim-list li").removeClass("active");
    $.each($(".exterior-trim-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.ExteriorTrim.Code) != -1
      ) {
        if (deviceType == "desktop") {
          //Switch the section
          if ($(this).data("sapcode") == "7BX") {
            $("#exterior-trim-section").show();
            $("#exterior-blackout-section").hide();
          } else if ($(this).data("sapcode") == "7B0") {
            $("#exterior-trim-section").hide();
            $("#exterior-blackout-section").show();
          } else {
            //no action require
          }
        } else {
          if ($(this).data("sapcode") == "7BX") {
            $("#m-exterior-color-list").hide();
            $("#m-exterior-blackout-section").hide();
            $("#m-exterior-blackout-section-2").hide();
            /*$("#m-exterior-CFPackage").hide();*/
            $("#m-exterior-trim-list").show();
          } else if ($(this).data("sapcode") == "7B0") {
            $("#m-exterior-color-list").hide();
            $("#m-exterior-trim-list").hide();
            /*$("#m-exterior-CFPackage").hide();*/
            $("#m-exterior-blackout-section").show();
            $("#m-exterior-blackout-section-2").show();
          } else {
            //no action require
          }
        }

        $(value).addClass("active");
        UserPreference.Vehicle.ExteriorTrim.Code = $(value).data("sapcode");
        UserPreference.Vehicle.ExteriorTrim.Description = $(value).data(
          "value"
        );
        UserPreference.Vehicle.ExteriorTrim.Price = $(value).data("price");
        calculateCustomPrice("Exterior-Trim");
      }
    });

    if (isModel.REVERO()) {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code;
    } else {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code +
        "_" +
        UserPreference.Vehicle.Rotor.Code;
    }

    var selectedObject = {};

    //load the mapping images
    $.each(data, function (key, exteriorObject) {
      $.each(exteriorObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = exteriorObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindExteriorTrimInfoLD(selectedObject, isNavigationRequire);
    } else {
      bindExteriorTrimInfoSD(selectedObject, isNavigationRequire);
    }

    getRestrictionsByExterior(UserPreference.Vehicle.Exterior.Code);
  } catch (error) {
    console.log("Error in setExteriorVehicleData : " + error.message);
  }
}

//bind exterior data for Small device
function bindExteriorTrimInfoSD(data, isNavigationRequire) {
  try {
    //get the current active car angle
    carViewAngle = $(
      "#m-exterior-trim-list .carousel-indicators li.active"
    ).attr("data-carviewangle");

    //check for if undefind or zero
    carViewAngle = carViewAngle || 0;

    //clear html to load new carousel images
    $("#m-exterior-trim-list ul.carousel-indicators").html("");
    $("#m-exterior-trim-list div.carousel-inner").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
    }

    //load the indicators
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-exterior-trim-list .carousel-indicators").append(
          $("<li>")
            .attr("data-carviewangle", indicatorCount)
            .attr("data-target", "#m-exterior-trim-list")
            .attr("data-slide-to", indicatorCount)
        );
        indicatorCount++;
      }
    });

    //load the carousel images
    var slideCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-exterior-trim-list .carousel-inner").append(
          $("<div>")
            .attr("data-carviewangle", slideCount)
            .attr("class", "carousel-item")
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "fluid mx-auto d-block carousel-img")
            )
        );

        slideCount++;
      }
    });

    var activeIndictorItem = $("#m-exterior-trim-list .carousel-indicators li")
      .eq(carViewAngle)
      .addClass("active");
    var activecarouselItem = $(
      "#m-exterior-trim-list .carousel-inner .carousel-item"
    )
      .eq(carViewAngle)
      .addClass("active");

    if (isNavigationRequire) {
      showTab(activeTabIndex);
    }
  } catch (error) {
    console.log("Error in bindExteriorTrimInfoSD : " + error.message);
  }
}

//bind exterior data for Large device
function bindExteriorTrimInfoLD(data, isNavigationRequire) {
  try {
    //setting default view as last tile
    carViewAngle = 0;

    //clear html to load new images
    $("#exterior-trim-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence

    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
    }

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#exterior-trim-thumbnail-list ul").append(
          $("<li>")
            .attr("data-carviewangle", count)
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "media animated fadeIn")
                .attr("data-object-fit", "cover")
            )
        );
        count++;
      }
    });

    var activeItem = $("#exterior-trim-thumbnail-list ul li")
      .eq(carViewAngle)
      .addClass("active");
    /*$("#exterior-trim-full-img").addClass('media animated fadeIn').attr('data-object-fit','cover').attr('src', $(activeItem).find('img').attr('src'));     */
    $("#exterior-trim-full-img")
      .addClass("media ")
      .attr("data-object-fit", "cover")
      .attr("src", $(activeItem).find("img").attr("src"));

    $("#exterior-trim-thumbnail-list ul li").bind("click", function () {
      var selectedListItem = $(this);
      $("#exterior-trim-full-img").removeClass("animated fadeIn");
      $("#exterior-trim-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      carViewAngle = $(selectedListItem).data("carviewangle");
      setTimeout(function () {
        $("#exterior-trim-full-img")
          .addClass("")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);
      if (isBrowser.IE) {
        objectFitPolyfill();
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }

    // if(isNavigationRequire)
    // {
    //     showTab(activeTabIndex);
    // }
  } catch (error) {
    console.log("Error in bindExteriorLD : " + error.message);
  }
}

//Set erterior CF Package Tab Data
function setExteriorCFPackageData(data, isNavigationRequire) {
  try {
    if (deviceType != "desktop") {
      $("#m-exterior-color-list").hide();
      $("#m-exterior-trim-list").hide();
      $("#m-exterior-blackout-section").hide();
      $("#m-exterior-blackout-section-2").hide();
      /*$("#m-exterior-CFPackage").show();*/
    }
    calculateCustomPrice("Exterior-CFPackage");
    $("input.EXT-CF-PACKAGE-SELECT").bind("click", function () {
      closeSummaryOnOptionClick();
      var packageOptions = [];
      if (deviceType == "desktop") {
        packageOptions = $(".desktop-content input.EXT-PACKAGE");
      } else {
        packageOptions = $(".mobile-content input.EXT-PACKAGE");
      }

      if ($(this).hasClass("SELECT-EXT-PACKAGE") && $(this).is(":checked")) {
        $.each(packageOptions, function (key, value) {
          $(value).prop("checked", true);
        });
      } else if (
        $(this).hasClass("SELECT-EXT-PACKAGE") &&
        !$(this).is(":checked")
      ) {
        $.each(packageOptions, function (key, value) {
          $(value).prop("checked", false);
        });
      } else if ($(this).hasClass("EXT-PACKAGE")) {
        checkCascadeSelect();
      }
      listExteriorPackages();
      setSelectedExteriorPackagesDetails();
      calculateCustomPrice("Exterior-CFPackage");
    });
  } catch (error) {
    console.log("Error in setExteriorCFPackageData : " + error.message);
  }
}

function checkCascadeSelect() {
  try {
    var checkFlag = true;
    var packageOptions = [];

    if (deviceType == "desktop") {
      packageOptions = $(".desktop-content input.EXT-PACKAGE");
    } else {
      packageOptions = $(".mobile-content input.EXT-PACKAGE");
    }

    $.each(packageOptions, function (key, value) {
      if (!$(value).is(":checked")) {
        checkFlag = false;
      }
    });

    if (checkFlag) {
      if (deviceType == "desktop") {
        $(".desktop-content .EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE").prop(
          "checked",
          true
        );
      } else {
        $(".mobile-content .EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE").prop(
          "checked",
          true
        );
      }
    } else {
      if (deviceType == "desktop") {
        $(".desktop-content .EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE").prop(
          "checked",
          false
        );
      } else {
        $(".mobile-content .EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE").prop(
          "checked",
          false
        );
      }
    }
  } catch (error) {
    console.log("Error in checkCascadeSelect : " + error.message);
  }
}

function listExteriorPackages() {
  try {
    UserPreference.Vehicle.ExteriorPackageOptions = [];

    var selectPackage;
    var extraOption;
    var packageOptions;

    if (deviceType == "desktop") {
      selectPackage = $(
        ".desktop-content input.EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE"
      );
      extraOption = $(
        ".desktop-content input.EXT-CF-PACKAGE-SELECT.EXTRA-OPTION"
      );
      packageOptions = $(".desktop-content input.EXT-CF-PACKAGE-SELECT");
    } else {
      selectPackage = $(
        ".mobile-content input.EXT-CF-PACKAGE-SELECT.SELECT-EXT-PACKAGE"
      );
      extraOption = $(
        ".mobile-content input.EXT-CF-PACKAGE-SELECT.EXTRA-OPTION"
      );
      packageOptions = $(".mobile-content input.EXT-CF-PACKAGE-SELECT");
    }

    if ($(selectPackage).is(":checked")) {
      UserPreference.Vehicle.ExteriorPackageOptions.push({
        Code: $(selectPackage).data("packageid"),
        Description: $(selectPackage).data("packagename"),
        Price: $(selectPackage).data("price"),
      });

      if ($(extraOption).is(":checked")) {
        UserPreference.Vehicle.ExteriorPackageOptions.push({
          Code: $(extraOption).data("packageid"),
          Description: $(extraOption).data("packagename"),
          Price: $(extraOption).data("price"),
        });
      }
    } else {
      $.each(packageOptions, function (key, value) {
        if ($(value).is(":checked")) {
          UserPreference.Vehicle.ExteriorPackageOptions.push({
            Code: $(value).data("packageid"),
            Description: $(value).data("packagename"),
            Price: $(value).data("price"),
          });
        }
      });
    }
  } catch (error) {
    console.log("Error in listExteriorPackages : " + error.message);
  }
}

function setSelectedExteriorPackagesDetails() {
  try {
    SelectedExteriorPackageCodes = [];
    SelectedExteriorPackageDescriptions = [];

    $.each(UserPreference.Vehicle.ExteriorPackageOptions, function (
      index,
      value
    ) {
      SelectedExteriorPackageCodes.push(value.Code);
      SelectedExteriorPackageDescriptions.push(value.Description);
    });
  } catch (error) {
    console.log(
      "Error in setSelectedExteriorPackagesDetails : " + error.message
    );
  }
}

function getTotalPriceExteriorPackages() {
  try {
    var totalPrice = 0;
    $.each(UserPreference.Vehicle.ExteriorPackageOptions, function (
      key,
      value
    ) {
      totalPrice = totalPrice + value.Price;
    });
    return totalPrice;
  } catch (error) {
    console.log("Error in getTotalPriceExteriorPackages : " + error.message);
  }
}

//Set wheel Tab Data
function setVehicleWheelData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Wheel.Code = code;
    } else {
      code = UserPreference.Vehicle.Wheel.Code;
    }

    //Set active class for selected wheel
    $(".karma-wheel-list li").removeClass("active");
    $.each($(".karma-wheel-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Wheel.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Wheel.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Wheel.Description = $(value).data("value");
        UserPreference.Vehicle.Wheel.Price = $(value).data("price");
        calculateCustomPrice("WBC-Wheels");
      }
    });

    if (isModel.REVERO()) {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code;
    } else {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code +
        "_" +
        UserPreference.Vehicle.Rotor.Code;
    }

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.ExtWhlBrkCombination, function (
      key,
      wheelsObject
    ) {
      $.each(wheelsObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = wheelsObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindWheelInfoLD(selectedObject);
    } else {
      bindWheelInfoSD(selectedObject);
    }
  } catch (error) {
    console.log("Error in setVehicleWheelData : " + error.message);
  }
}

//bind wheel data for Small device
function bindWheelInfoSD(data) {
  try {
    $("#m-breaks-wheels-carousel").show();
    $("#m-breaks-rotor-carousel").hide();
    $("#m-breaks-calipers-carousel").hide();

    //get the current active car angle
    carViewAngle = $(
      "#m-breaks-wheels-carousel .carousel-indicators li.active"
    ).attr("data-carviewangle");

    //clear html to load new carousel images
    $("#m-breaks-wheels-carousel ul.carousel-indicators").html("");
    $("#m-breaks-wheels-carousel div.carousel-inner").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
      //setting default view as last tile
      carViewAngle = 3;
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    //load the indicators
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-wheels-carousel .carousel-indicators").append(
          $("<li>")
            .attr("data-carviewangle", indicatorCount)
            .attr("data-target", "#m-breaks-wheels-carousel")
            .attr("data-slide-to", indicatorCount)
        );

        indicatorCount++;
      }
    });

    //load the carousel images
    var slideCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-wheels-carousel .carousel-inner").append(
          $("<div>")
            .attr("data-carviewangle", slideCount)
            .attr("class", "carousel-item")
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "d-block mx-auto carousel-img")
            )
        );

        slideCount++;
      }
    });

    var activeIndictorItem = $(
      "#m-breaks-wheels-carousel .carousel-indicators li"
    )
      .eq(carViewAngle)
      .addClass("active");
    var activecarouselItem = $(
      "#m-breaks-wheels-carousel .carousel-inner .carousel-item"
    )
      .eq(carViewAngle)
      .addClass("active");
  } catch (error) {
    console.log("Error in bindWheelInfoSD : " + error.message);
  }
}

//bind wheel data for Large device
function bindWheelInfoLD(data) {
  try {
    //clear html to load new images
    $("#exterior-wheel-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
      //setting default view as last tile
      carViewAngle = 3;
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#exterior-wheel-thumbnail-list ul").append(
          $("<li>")
            .attr("data-carviewangle", count)
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "media")
                .attr("data-object-fit", "cover")
            )
        );
        count++;
      }
    });

    var activeItem = $("#exterior-wheel-thumbnail-list ul li")
      .eq(carViewAngle)
      .addClass("active");
    $("#exterior-wheel-full-img")
      .addClass("class", "media")
      .attr("data-object-fit", "cover")
      .attr("src", $(activeItem).find("img").attr("src"));

    //bind event to change full image
    $("#exterior-wheel-thumbnail-list ul li").bind("click", function () {
      var selectedListItem = $(this);
      $("#exterior-wheel-full-img").removeClass("animated fadeIn");
      $("#exterior-wheel-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      carViewAngle = $(this).data("carviewangle");
      setTimeout(function () {
        $("#exterior-wheel-full-img")
          .addClass("")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);

      if (isBrowser.IE) {
        objectFitPolyfill();
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }
  } catch (error) {
    console.log("Error in bindWheelInfoLD : " + error.message);
  }
}

//Set brakes Tab Data
function setVehicleBrakesData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Brake.Code = code;
    } else {
      code = UserPreference.Vehicle.Brake.Code;
    }

    //Set active class for selected brake
    $(".break-list li").removeClass("active");
    $.each($(".break-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Brake.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Brake.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Brake.Description = $(value).data("value");
        UserPreference.Vehicle.Brake.Price = $(value).data("price");
        calculateCustomPrice("WBC-Calipers");
      }
    });

    if (isModel.REVERO()) {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code;
    } else {
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code +
        "_" +
        UserPreference.Vehicle.Rotor.Code;
    }

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.ExtWhlBrkCombination, function (
      key,
      brakesObject
    ) {
      $.each(brakesObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = brakesObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindBrakeInfoLD(selectedObject);
    } else {
      bindBrakeInfoSD(selectedObject);
    }
  } catch (error) {
    console.log("Error in setVehicleBrakesData : " + error.message);
  }
}

//bind brake data for Small device
function bindBrakeInfoSD(data) {
  try {
    $("#m-breaks-wheels-carousel").hide();
    $("#m-breaks-rotor-carousel").hide();
    $("#m-breaks-calipers-carousel").show();

    //get the current active car angle
    carViewAngle = $(
      "#m-breaks-calipers-carousel .carousel-indicators li.active"
    ).attr("data-carviewangle");

    //clear html to load new carousel images
    $("#m-breaks-calipers-carousel ul.carousel-indicators").html("");
    $("#m-breaks-calipers-carousel div.carousel-inner").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
      //setting default view as last tile
      carViewAngle = 3;
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    //load the indicators
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-calipers-carousel .carousel-indicators").append(
          $("<li>")
            .attr("data-carviewangle", indicatorCount)
            .attr("data-target", "#m-breaks-calipers-carousel")
            .attr("data-slide-to", indicatorCount)
            .attr("class", "fluid d-block  carousel-img")
        );
        indicatorCount++;
      }
    });

    //load the carousel images
    var slideCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-calipers-carousel .carousel-inner").append(
          $("<div>")
            .attr("data-carviewangle", slideCount)
            .attr("class", "carousel-item")
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "fluid d-block mx-auto carousel-img")
            )
        );

        slideCount++;
      }
    });

    var activeIndictorItem = $(
      "#m-breaks-calipers-carousel .carousel-indicators li"
    )
      .eq(carViewAngle)
      .addClass("active");
    var activecarouselItem = $(
      "#m-breaks-calipers-carousel .carousel-inner .carousel-item"
    )
      .eq(carViewAngle)
      .addClass("active");
  } catch (error) {
    console.log("Error in bindBrakeInfoSD : " + error.message);
  }
}

//bind brake data for Large device
function bindBrakeInfoLD(data) {
  try {
    //clear html to load new images
    $("#exterior-wheel-break-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
      //setting default view as last tile
      carViewAngle = 3;
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#exterior-wheel-break-thumbnail-list ul").append(
          $("<li>")
            .attr("data-carviewangle", count)
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "media")
                .attr("data-object-fit", "cover")
            )
        );
        count++;
      }
    });

    var activeItem = $("#exterior-wheel-break-thumbnail-list ul li")
      .eq(carViewAngle)
      .addClass("active");
    $("#exterior-wheel-break-full-img")
      .addClass("class", "media")
      .attr("data-object-fit", "cover")
      .attr("src", $(activeItem).find("img").attr("src"));

    //bind event to change full image
    $("#exterior-wheel-break-thumbnail-list ul li").bind("click", function () {
      var selectedListItem = $(this);
      $("#exterior-wheel-break-full-img").removeClass("animated fadeIn");
      $("#exterior-wheel-break-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      carViewAngle = $(this).data("carviewangle");
      setTimeout(function () {
        $("#exterior-wheel-break-full-img")
          .addClass("")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);

      if (isBrowser.IE) {
        objectFitPolyfill();
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }
  } catch (error) {
    console.log("Error in bindBrakeInfoLD : " + error.message);
  }
}

//Set rotor Tab Data
function setVehicleRotorData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Rotor.Code = code;
    } else {
      code = UserPreference.Vehicle.Rotor.Code;
    }

    //Set active class for selected brake
    $(".rotor-list li").removeClass("active");
    $.each($(".rotor-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Rotor.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Rotor.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Rotor.Description = $(value).data("value");
        UserPreference.Vehicle.Rotor.Price = $(value).data("price");
        calculateCustomPrice("WBC-Rotor");
      }
    });

    var searchKey =
      UserPreference.Vehicle.Exterior.Code +
      "_" +
      UserPreference.Vehicle.Wheel.Code +
      "_" +
      UserPreference.Vehicle.Brake.Code +
      "_" +
      UserPreference.Vehicle.Rotor.Code;

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.ExtWhlBrkCombination, function (
      key,
      brakesObject
    ) {
      $.each(brakesObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = brakesObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindRotorInfoLD(selectedObject);
    } else {
      bindRotorInfoSD(selectedObject);
    }

    //apply rotor
    //applyRotorRestrictions(UserPreference.Vehicle.Brake.Code)
  } catch (error) {
    console.log("Error in setVehicleRotorData : " + error.message);
  }
}

//bind brake data for Small device
function bindRotorInfoSD(data) {
  try {
    $("#m-breaks-wheels-carousel").hide();
    $("#m-breaks-rotor-carousel").show();
    $("#m-breaks-calipers-carousel").hide();

    //get the current active car angle
    carViewAngle = $(
      "#m-breaks-rotor-carousel .carousel-indicators li.active"
    ).attr("data-carviewangle");

    //clear html to load new carousel images
    $("#m-breaks-rotor-carousel ul.carousel-indicators").html("");
    $("#m-breaks-rotor-carousel div.carousel-inner").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    //load the indicators
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-rotor-carousel .carousel-indicators").append(
          $("<li>")
            .attr("data-carviewangle", indicatorCount)
            .attr("data-target", "#m-breaks-rotor-carousel")
            .attr("data-slide-to", indicatorCount)
            .attr("class", "fluid d-block  carousel-img")
        );
        indicatorCount++;
      }
    });

    //load the carousel images
    var slideCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#m-breaks-rotor-carousel .carousel-inner").append(
          $("<div>")
            .attr("data-carviewangle", slideCount)
            .attr("class", "carousel-item")
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "fluid d-block mx-auto carousel-img")
            )
        );

        slideCount++;
      }
    });

    var activeIndictorItem = $(
      "#m-breaks-rotor-carousel .carousel-indicators li"
    )
      .eq(carViewAngle)
      .addClass("active");
    var activecarouselItem = $(
      "#m-breaks-rotor-carousel .carousel-inner .carousel-item"
    )
      .eq(carViewAngle)
      .addClass("active");
  } catch (error) {
    console.log("Error in bindRotorInfoSD : " + error.message);
  }
}

//bind brake data for Large device
function bindRotorInfoLD(data) {
  try {
    //clear html to load new images
    $("#exterior-wheel-rotor-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence
    if (isModel.REVERO()) {
      data = getReverseSortedObject(data);
    } else {
      data = getSortedObject(data);
      //setting default view as last tile
      carViewAngle = 1;
    }

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        $("#exterior-wheel-rotor-thumbnail-list ul").append(
          $("<li>")
            .attr("data-carviewangle", count)
            .append(
              $("<img>")
                .attr("src", value)
                .attr("class", "media")
                .attr("data-object-fit", "cover")
            )
        );
        count++;
      }
    });

    var activeItem = $("#exterior-wheel-rotor-thumbnail-list ul li")
      .eq(carViewAngle)
      .addClass("active");
    $("#exterior-wheel-rotor-full-img")
      .addClass("class", "media")
      .attr("data-object-fit", "cover")
      .attr("src", $(activeItem).find("img").attr("src"));

    //bind event to change full image
    $("#exterior-wheel-rotor-thumbnail-list ul li").bind("click", function () {
      var selectedListItem = $(this);
      $("#exterior-wheel-rotor-full-img").removeClass("animated fadeIn");
      $("#exterior-wheel-rotor-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      carViewAngle = $(this).data("carviewangle");
      setTimeout(function () {
        $("#exterior-wheel-rotor-full-img")
          .addClass("")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);

      if (isBrowser.IE) {
        objectFitPolyfill();
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }
  } catch (error) {
    console.log("Error in bindBrakeInfoLD : " + error.message);
  }
}

//set interior Tab Data
function setVehicleInteriorData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Interior.Code = code;
    } else {
      code = UserPreference.Vehicle.Interior.Code;
    }

    if (UserPreference.Vehicle.ProductCode == "LNAMGTXK120") {
      if (UserPreference.Vehicle.Trim.Code == "427") {
        $('li[data-sapcode="1R"]').addClass("not-availible");
        $('li[data-sapcode="2B"]').addClass("not-availible");
        $('li[data-sapcode="2W"]').addClass("not-availible");
        attachTooltipforInt("Leather");
      } else {
        $('li[data-sapcode="1R"]').removeClass("not-availible");
        $('li[data-sapcode="2B"]').removeClass("not-availible");
        $('li[data-sapcode="2W"]').removeClass("not-availible");
        $('li[data-sapcode="1R"]').tooltip("dispose");
        $('li[data-sapcode="2B"]').tooltip("dispose");
        $('li[data-sapcode="2W"]').tooltip("dispose");
      }
    }

    //Set active class for selected interior
    $(".interior-list li").removeClass("active");
    $.each($(".interior-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Interior.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Interior.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Interior.Description = $(value).data("value");
        UserPreference.Vehicle.Interior.Price = $(value).data("price");
        calculateCustomPrice("Interior-Leather");
      }
    });

    if (isModel.REVERO()) {
      var searchKey = UserPreference.Vehicle.Interior.Code;
    } else {
      //changing the default values for Trim and Headliner
      //setTrimNHeadlinerDefault(UserPreference.Vehicle.Interior.Code);
      var searchKey =
        UserPreference.Vehicle.Interior.Code +
        "_" +
        UserPreference.Vehicle.Trim.Code +
        "_" +
        UserPreference.Vehicle.Headliner.Code;
    }

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.Interior, function (
      key,
      interiorObject
    ) {
      $.each(interiorObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = interiorObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindInteriorInfoLD(selectedObject);
    } else {
      bindInteriorInfoSD(selectedObject);
    }

    if (isModel.REVERO()) {
      //to do
    } else {
      //apply restrictions
      applyTrimRestrictions(UserPreference.Vehicle.Interior.Code);
      applyHeadlinerRestrictions(UserPreference.Vehicle.Interior.Code);
    }
  } catch (error) {
    console.log("Error in setVehicleInteriorData : " + error.message);
  }
}

//set interior Tab Data
function setVehicleTrimData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Trim.Code = code;
    } else {
      code = UserPreference.Vehicle.Trim.Code;
    }
    $('li[data-sapcode="427"]').tooltip("dispose");
    attachTooltipforInt("Trim");
    //Set active class for selected interior
    $(".trim-list li").removeClass("active");
    $.each($(".trim-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Trim.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Trim.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Trim.Description = $(value).data("value");
        UserPreference.Vehicle.Trim.Price = $(value).data("price");
        calculateCustomPrice("Interior-Trim");
      }
    });

    var searchKey =
      UserPreference.Vehicle.Interior.Code +
      "_" +
      UserPreference.Vehicle.Trim.Code +
      "_" +
      UserPreference.Vehicle.Headliner.Code;

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.Interior, function (
      key,
      interiorObject
    ) {
      $.each(interiorObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = interiorObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindInteriorInfoLD(selectedObject);
    } else {
      bindInteriorInfoSD(selectedObject);
    }
  } catch (error) {
    console.log("Error in setVehicleTrimData : " + error.message);
  }
}

//bind brake data for Small device
function bindInteriorInfoSD(data) {
  try {
    //get the current active car angle
    interiorViewAngle = $("#m-interior-thumbnail-list ul li.active").attr(
      "data-carviewangle"
    );

    //check for if undefind set to zero
    interiorViewAngle = interiorViewAngle || 0;

    //clear html to load new images
    $("#m-interior-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence
    data = getSortedObjectforInterior(data);

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (count == 0) {
          $("#m-interior-thumbnail-list ul").append(
            $("<li>")
              .attr("data-carviewangle", count)
              .attr("class", "threesixty")
              .append(
                $("<img>")
                  .attr("src", "/_ui/configurator2/images/360.png")
                  .attr("class", "threesixtyIcon")
              )
              .append(
                $("<img>")
                  .attr(
                    "src",
                    "/_ui/configurator2/images/interior/" +
                      UserPreference.Vehicle.Interior.Code +
                      ".jpg"
                  )
                  .addClass("media")
                  .attr("data-object-fit", "cover")
              )
          );
          count++;
        }
        if (value) {
          $("#m-interior-thumbnail-list ul").append(
            $("<li>")
              .attr("data-carviewangle", count)
              .attr("class", "preview")
              .append(
                $("<img>")
                  .attr("src", value)
                  .attr("class", "media")
                  .attr("data-object-fit", "cover")
              )
          );
          count++;
        }
      }
    });

    $("#m-interior-full-img").show();
    $("#m-interior-threesixty").hide();
    
    //bind event to change full image
    $("#m-interior-thumbnail-list ul li.preview").bind("click", function () {
      $("#m-interior-thumbnail-list ul li").removeClass("active");
      $(this).addClass("active");
      $("#m-interior-full-img")
        .attr("src", $(this).find("img").attr("src"))
        .addClass("class", "media")
        .attr("data-object-fit", "cover");
      $("#m-interior-full-img").show();
      $("#m-interior-threesixty").hide();
    });
    $("#m-interior-thumbnail-list ul li.threesixty").bind("click", function () {
      $("#m-interior-thumbnail-list ul li").removeClass("active");
      $(this).addClass("active");
      $("#m-interior-full-img").hide();
      $("#m-interior-threesixty").show();
      loadInteriorThreeSixtyMobile(UserPreference.Vehicle.Interior.Code);
    });

    //default view of interior instaed of 360
    interiorViewAngle = 1;

    if (interiorViewAngle == 0) {
      $("#m-interior-thumbnail-list ul li.threesixty").addClass("active");
      loadInteriorThreeSixtyMobile(UserPreference.Vehicle.Interior.Code);
    } else {
      var activeItem = $("#m-interior-thumbnail-list ul li")
        .eq(interiorViewAngle)
        .addClass("active");
      $("#m-interior-full-img")
        .addClass("animated fadeIn")
        .attr("src", $(activeItem).find("img").attr("src"));
    }
  } catch (error) {
    console.log("Error in bindInteriorInfoSD : " + error.message);
  }
}

//bind brake data for Large device
function bindInteriorInfoLD(data) {
  try {
    //get the current active car angle
    interiorViewAngle = $("#interior-thumbnail-list ul li.active").attr(
      "data-carviewangle"
    );

    //check for if undefind or zero
    interiorViewAngle = interiorViewAngle || 0;

    //clear html to load new images
    $("#interior-thumbnail-list ul").html("");

    //sort the object keys so that car angle will have correct sequence
    data = getSortedObjectforInterior(data);

    var count = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (count == 0) {
          $("#interior-thumbnail-list ul").append(
            $("<li>")
              .attr("data-carviewangle", count)
              .attr("class", "threesixty")
              .append(
                $("<img>")
                  .attr("src", "/_ui/configurator2/images/360.png")
                  .attr("class", "threesixtyIcon")
              )
              .append(
                $("<img>")
                  .attr(
                    "src",
                    "/_ui/configurator2/images/interior/" +
                      UserPreference.Vehicle.Interior.Code +
                      ".jpg"
                  )
                  .addClass("media")
                  .attr("data-object-fit", "cover")
              )
          );
          count++;
        }

        if (value) {
          $("#interior-thumbnail-list ul").append(
            $("<li>")
              .attr("data-carviewangle", count)
              .attr("class", "preview")
              .append(
                $("<img>")
                  .attr("src", value)
                  .attr("class", "media")
                  .attr("data-object-fit", "cover")
              )
          );
          count++;
        }
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }

    //bind event to change full image
    $("#interior-thumbnail-list ul li.preview").bind("click", function () {
      var selectedListItem = $(this);
      $("#interior-full-img").removeClass("animated fadeIn");
      $("#interior-thumbnail-list ul li").removeClass("active");
      $(selectedListItem).addClass("active");
      setTimeout(function () {
        $("#interior-full-img")
          .addClass("media animated fadeIn")
          .attr("data-object-fit", "cover")
          .attr("src", $(selectedListItem).find("img").attr("src"));
      }, 100);
      $("#interior-full-img").show();
      $("#interior-threesixty").hide();

      setTimeout(function () {
        if (isBrowser.IE) {
          objectFitPolyfill();
        }
      }, 100);
    });
    $("#interior-full-img").show();
    $("#interior-threesixty").hide();
    
    //bind event to triger threesixty
    $("#interior-thumbnail-list ul li.threesixty").bind("click", function () {
      $("#interior-thumbnail-list ul li").removeClass("active");
      $(this).addClass("active");
      $("#interior-full-img").hide();
      $("#interior-threesixty").show();
      loadInteriorThreeSixty(UserPreference.Vehicle.Interior.Code);
    });

    //default view of interior instaed of 360
    interiorViewAngle = 1;

    if (interiorViewAngle == 0) {
      $("#interior-thumbnail-list ul li.threesixty").addClass("active");
      loadInteriorThreeSixty(UserPreference.Vehicle.Interior.Code);
    } else {
      var activeItem = $("#interior-thumbnail-list ul li")
        .eq(interiorViewAngle)
        .addClass("active");
      $("#interior-full-img")
        .addClass("media animated fadeIn")
        .attr("data-object-fit", "cover")
        .attr("src", $(activeItem).find("img").attr("src"));
    }
  } catch (error) {
    console.log("Error in bindInteriorInfoLD : " + error.message);
  }
}

//set interior Tab Data
function setVehicleHeadlinerData(code) {
  try {
    if (code) {
      UserPreference.Vehicle.Headliner.Code = code;
    } else {
      code = UserPreference.Vehicle.Headliner.Code;
    }

    //Set active class for selected interior
    $(".headliner-list li").removeClass("active");
    $.each($(".headliner-list li"), function (key, value) {
      if (
        $(value)
          .data("sapcode")
          .toString()
          .indexOf(UserPreference.Vehicle.Headliner.Code) != -1
      ) {
        $(value).addClass("active");
        UserPreference.Vehicle.Headliner.Code = $(value).data("sapcode");
        UserPreference.Vehicle.Headliner.Description = $(value).data("value");
        UserPreference.Vehicle.Headliner.Price = $(value).data("price");
        calculateCustomPrice("Interior-Headliner");
      }
    });

    var searchKey =
      UserPreference.Vehicle.Interior.Code +
      "_" +
      UserPreference.Vehicle.Trim.Code +
      "_" +
      UserPreference.Vehicle.Headliner.Code;

    var selectedObject = {};

    //load the mapping images
    $.each(vehicleColorInformationData.Interior, function (
      key,
      interiorObject
    ) {
      $.each(interiorObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = interiorObject;
        }
      });
    });

    if (deviceType == "desktop") {
      bindInteriorInfoLD(selectedObject);
    } else {
      bindInteriorInfoSD(selectedObject);
    }
  } catch (error) {
    console.log("Error in setVehicleHeadlinerData : " + error.message);
  }
}

//set Vehicle Packages data
function setVehiclePackagesData() {
	  listPackagebySelection();
	  setSelectedPackageCodes();
	  calculateCustomPrice("Packages-Performance");

	  if (deviceType != "desktop" && activeTab == "Packages-Performance") {
	    $("#m-carousel-performance-package").show();
	    $("#m-carousel-winter-package").hide();
	    $("#m-carousel-internet-radio").hide();
	    $("#m-carousel-DriverAssistance").hide();
	    $("#m-carousel-carbon-fibers").hide();
	  }

	  if (deviceType != "desktop" && activeTab == "Packages-Winter") {
	    $("#m-carousel-performance-package").hide();
	    $("#m-carousel-winter-package").show();
	    $("#m-carousel-internet-radio").hide();
	    $("#m-carousel-DriverAssistance").hide();
	    $("#m-carousel-carbon-fibers").hide();
	  }

	  if (deviceType != "desktop" && activeTab == "Packages-InternetRadio") {
	    $("#m-carousel-performance-package").hide();
	    $("#m-carousel-winter-package").hide();
	    $("#m-carousel-internet-radio").show();
	    $("#m-carousel-DriverAssistance").hide();
	    $("#m-carousel-carbon-fibers").hide();
	  }

	    if(deviceType != "desktop" && activeTab == "Packages-DriverAssistance")
	    {
	        $("#m-carousel-performance-package").hide();
	        $("#m-carousel-winter-package").hide();
	        $("#m-carousel-internet-radio").hide();
	        $("#m-carousel-DriverAssistance").show();
	        $("#m-carousel-carbon-fibers").hide();
	    }
	    if(deviceType != "desktop" && activeTab == "Packages-CarbonFiber")
	    {
	        $("#m-carousel-performance-package").hide();
	        $("#m-carousel-winter-package").hide();
	        $("#m-carousel-internet-radio").hide();
	        $("#m-carousel-DriverAssistance").hide();
	        $("#m-carousel-carbon-fibers").show();
	    }
	}

//set Vehicle Options & Accessories data
function setOptionsAccessoriesData() {}

function hidePriceForCanada() {
  try {
    if (
      UserPreference.CountryCode == "CA" &&
      (UserPreference.Vehicle.ProductCode == "LNAMGTXK120" ||
        UserPreference.Vehicle.ProductCode == "LNAMGTSK120")
    ) {
      $("#reveroinfo").hide();
      $("#canadareveroinfo").hide();
      $("#reverogtinfo").hide();
      $("#mobilereveroinfo").hide();
      $("#mobilecanadareveroinfo").hide();
      $("#mobilereverogtinfo").hide();
      $(".leaseFrom").hide();
    }
  } catch (error) {
    console.log("Error in hidePriceForCanada : " + error.message);
  }
}

//Set interior Tab Data
function setSavePreviewData() {
  try {
    showProcessIndicator(".save-tab");
    var totaloptionsAccessoriesPrice = 0;

    $.ajax({
      type: "GET",
      url: "/configure/pricesummary",
      async: true,
      data: {
        productCode: UserPreference.Vehicle.ProductCode,
        exteriorCode: UserPreference.Vehicle.Exterior.Code,
        exteriorTrimCode: UserPreference.Vehicle.ExteriorTrim.Code,
        exteriorPackageCode: SelectedExteriorPackageCodes.toString() || "",
        interiorCode: UserPreference.Vehicle.Interior.Code,
        wheelCode: UserPreference.Vehicle.Wheel.Code,
        brakeCode: UserPreference.Vehicle.Brake.Code,
        packageCode: SelectedPackageCodes.toString() || "",
        optionsAccessoriesArray: SelectedOptionsNAccessories.toString() || "",
        countryCode: UserPreference.CountryCode,
        rotorCode: UserPreference.Vehicle.Rotor.Code,
        trimCode: UserPreference.Vehicle.Trim.Code,
        headlinerCode: UserPreference.Vehicle.Headliner.Code,
        optionsAccDesc: getSelectedOptionsAccessoriesDescription(),
      },
      success: function (response) {
        var pricesDetails = JSON.parse(response);
        UserPreference.Vehicle.BasePrice = pricesDetails.basePrice;
        UserPreference.Vehicle.Exterior.Price = pricesDetails.exteriorPrice;
        UserPreference.Vehicle.Interior.Price = pricesDetails.interiorPrice;
        UserPreference.Vehicle.Brake.Price = pricesDetails.brakePrice;
        UserPreference.Vehicle.Wheel.Price = pricesDetails.wheelPrice;
        UserPreference.Vehicle.Packages.Price = pricesDetails.packagesPrice;
        UserPreference.Vehicle.DestinationPrice =
          pricesDetails.destinationPrice;
        UserPreference.Vehicle.TotalPrice = pricesDetails.totalPrice;
        UserPreference.CustomerProfile.LeasePrice = pricesDetails.leaseprice;
        totaloptionsAccessoriesPrice = pricesDetails.optionsAccessoriesPrice;
        UserPreference.Vehicle.Rotor.Price = pricesDetails.rotorPrice;
        UserPreference.Vehicle.Trim.Price = pricesDetails.trimPrice;
        UserPreference.Vehicle.Headliner.Price = pricesDetails.headlinerPrice;

        //show prices
        showSummaryPriceInformation();

        //load images on save tab
        showSavePageCarImages();
        //Added by brahma for getting list of coutries in Save tab for EU
        showlistofCountries();
        hideProcessIndicator(".save-tab");
      },
      error: function (error) {
        //load images on save tab
        showSavePageCarImages();
        console.log("Error in getPriceInformation : " + error.message);
        hideProcessIndicator(".save-tab");
      },
    });
  } catch (error) {
    hideProcessIndicator(".save-tab");
    console.log("Error in setSavePreviewData : " + error.message);
  }
}

//show prices in save summary page information
function showSummaryPriceInformation() {
  if (
    UserPreference.CountryCode == "US" &&
    UserPreference.Vehicle.ProductCode == "J977K1"
  ) {
    $("#reveroinfo").show();
    $("#reverogtinfo").hide();
    $("#canadareveroinfo").hide();
    $(".mobilereveroinfo").show();
    $("#mobilereverogtinfo").hide();
    $("#mobilecanadareveroinfo").hide();
    $(".save-lowcost-info").hide();
    $(".revero-gt-lease").hide();
    $(".revero-lease").show();
    $(".leaseFrom").hide();
  }
  if (
    UserPreference.CountryCode == "US" &&
    (UserPreference.Vehicle.ProductCode == "LNAMGTXK120" ||
      UserPreference.Vehicle.ProductCode == "LNAMGTSK120")
  ) {
    $("#reverogtinfo").show();
    $("#reveroinfo").hide();
    $("#canadareveroinfo").hide();
    $(".mobilereveroinfo").hide();
    $("#mobilereverogtinfo").show();
    $("#mobilecanadareveroinfo").hide();
    $(".revero-gt-lease").show();
    $(".revero-lease").hide();
    $(".leaseFrom").hide();
  }
  if (
    UserPreference.CountryCode == "CA" &&
    (UserPreference.Vehicle.ProductCode == "LNAMGTXK120" ||
      UserPreference.Vehicle.ProductCode == "LNAMGTSK120")
  ) {
    $(".mobilereveroinfo").hide();
    $("#mobilereveroinfo").hide();
    $("#mobilecanadareveroinfo").hide();
    $(".leaseFrom").hide();
  }
  if (
    UserPreference.CountryCode == "CA" &&
    UserPreference.Vehicle.ProductCode == "J976K1"
  ) {
    $(".leaseFrom").hide();
    $("#reveroinfo").hide();
    $("#canadareveroinfo").show();
    $(".save-lowcost-info").hide();
    $("#reverogtinfo").hide();
    $("#mobilereveroinfo").hide();
    $("#mobilereverogtinfo").hide();
    $("#mobilecanadareveroinfo").show();
  }

  if (UserPreference.Vehicle.ProductCode == "LNAMGTXK120") {
    if (SelectedPackageCodes.toString().includes("130")) {
      $("#luxury_specification").hide();
      $("#luxury_specification_mobile").hide();
      $("#sports_specification").show();
      $("#sports_specification_mobile").show();
    } else {
      $("#luxury_specification").show();
      $("#luxury_specification_mobile").show();
      $("#sports_specification").hide();
      $("#sports_specification_mobile").hide();
    }
  }

  if (UserPreference.Vehicle.ProductCode == "LNAMGTSK120") {
    $("#luxury_specification").hide();
    $("#luxury_specification_mobile").hide();
    $("#sports_specification").show();
    $("#sports_specification_mobile").show();
  }

  // added by brahma
  if (
    UserPreference.CountryCode == "EU" &&
    UserPreference.Vehicle.ProductCode == "J977K1"
  ) {
    $("#reveroinfo").show();
    $("#reverogtinfo").hide();
    $("#canadareveroinfo").hide();
    $(".mobilereveroinfo").show();
    $("#mobilereverogtinfo").hide();
    $("#mobilecanadareveroinfo").hide();
    $(".save-lowcost-info").hide();
    $(".revero-gt-lease").hide();
    $(".revero-lease").show();
    $(".leaseFrom").hide();
    // $('#zip').hide();
   
    $(".submitted-info-contact").show();
    $(".europenone").hide();
  }

  try {
    $(".selected-vehicle-model").html(UserPreference.Vehicle.ModelName);
    $(".base-price").html(
      accounting.formatMoney(UserPreference.Vehicle.BasePrice)
    );

    $(".exterior-item").html(UserPreference.Vehicle.Exterior.Description);
    $(".exterior-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Exterior.Price)
    );

    $(".exterior-trim-item").html(
      UserPreference.Vehicle.ExteriorTrim.Description
    );
    $(".exterior-trim-price").html(
      accounting.formatMoney(UserPreference.Vehicle.ExteriorTrim.Price)
    );

    $(".wheel-item").html(UserPreference.Vehicle.Wheel.Description);
    $(".wheel-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Wheel.Price)
    );

    $(".break-item").html(UserPreference.Vehicle.Brake.Description);
    $(".break-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Brake.Price)
    );

    $(".rotor-item").html(UserPreference.Vehicle.Rotor.Description);
    $(".rotor-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Rotor.Price)
    );

    $(".interior-item").html(UserPreference.Vehicle.Interior.Description);
    $(".interior-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Interior.Price)
    );

    $(".trim-item").html(UserPreference.Vehicle.Trim.Description);
    $(".trim-price").html(
      accounting.formatMoney(UserPreference.Vehicle.Trim.Price)
    );

    // Headerliner Tab Hide
    //$(".headliner-item").html(UserPreference.Vehicle.Headliner.Description);
    //$(".headliner-price").html(accounting.formatMoney(UserPreference.Vehicle.Headliner.Price));

    //list Exterior Package  name and price
    if (UserPreference.Vehicle.ExteriorPackageOptions.length > 0) {
      $(".save-exterior-packages").html("");
      $(".save-exterior-packages").show();
      $.each(UserPreference.Vehicle.ExteriorPackageOptions, function (
        key,
        value
      ) {
        if (value.Code == "101") {
          //full package text
          $(".save-exterior-packages").append(
            '<div class="row"><div class="col-8 pl-0"><label><span class="package-item text-uppercase">' +
              value.Description +'*'+
              getFullPackageOptions() +
              '</span></label></div><div class="col-4 text-right px-0"><label class="package-price">' +
              '-' +
              "</label></div></div>"
          );
        } else {
          $(".save-exterior-packages").append(
            '<div class="row"><div class="col-8 pl-0"><label><span class="package-item text-uppercase">' +
              value.Description +'*'+
              '</span></label></div><div class="col-4 text-right px-0"><label class="package-price">' +
              '-' +
              "</label></div></div>"
          );
        }
      });
    } else {
      $(".save-exterior-packages").hide();
    }

    //list package name and price
    if (UserPreference.Vehicle.Packages.length > 0) {
      $(".save-package-information").html("");
      $(".save-package-information").show();
      $(".save-package-information").html(
        '<div class="row mt-1"><div class="col-9 pl-0"><label>PACKAGE(S)</label></div></div>'
      );
      $.each(UserPreference.Vehicle.Packages, function (key, value) {
        if (value.Code == 471 || value.Code == 491) {
          $(".save-package-information").append(
            '<div class="row"><div class="col-8 pl-0"><label><span class="package-item text-uppercase">' +
              value.Description +
              '</span></label></div><div class="col-4 text-right px-0"><label class="package-price"> INCLUDED </label></div></div>'
          );
        } else {
          $(".save-package-information").append(
            '<div class="row"><div class="col-8 pl-0"><label><span class="package-item text-uppercase">' +
              value.Description +
              '</span></label></div><div class="col-4 text-right px-0"><label class="package-price">' +
              accounting.formatMoney(value.Price) +
              "</label></div></div>"
          );
        }
      });
    } else {
      $(".save-package-information").hide();
    }

    if (UserPreference.Vehicle.OptionsNAccessories.length > 0) {
      $(".save-options-information").html("");
      $(".save-options-information").show();
      $(".save-options-information").html(
        '<div class="row mt-1 border-top"><div class="col-9 pl-0"><label>OPTIONS</label></div></div>'
      );
      $.each(UserPreference.Vehicle.OptionsNAccessories, function (key, value) {
        $(".save-options-information").append(
          '<div class="row"><div class="col-8 pl-0"><label><span class="package-item text-uppercase">' +
            value.Description +
            '</span></label></div><div class="col-4 text-right px-0"><label class="package-price">' +
            accounting.formatMoney(value.Price) +
            "</label></div></div>"
        );
      });
    } else {
      $(".save-options-information").hide();
    }

    $(".destination-charge-price").html(
      accounting.formatMoney(UserPreference.Vehicle.DestinationPrice)
    );
    $(".total-price").html(
      accounting.formatMoney(parseInt(UserPreference.Vehicle.TotalPrice))
    );

    $(".lease-price").html(parseInt(UserPreference.CustomerProfile.LeasePrice));
    $(".lease-currency").html(UserPreference.CountryCode == "US" ? "$" : "C$");

    //update the footer price as additinal destination price we are geting as part of price api call
    $(".total-val-count").html(
      accounting.formatMoney(parseInt(UserPreference.Vehicle.TotalPrice))
    );
  } catch (error) {
    console.log("Error in show Summary Price Information : " + error.message);
  }
}
/* To get country list for Europe */
function showlistofCountries() {
	var countrylist =[];
	
  $.ajax({
    type: "GET",
    url: "/DriveEmail/getcountries",
    success: function (response) {
      $.each(response, function (index, value) {
    	  if(value!="United States"&& value!="Canada"){
    		  countrylist.push(value);
    	  }
      });
      $('select > option').each(function() {
    if (countrylist[$(this).val()])
        $(this).remove();
    else
        countrylist[$(this).val()] = true;
});
      $.each(countrylist, function (index, country) {
		   
    	  $("#Country,#mCountry").append(
		 // $("<option value="selectcountry"  selected="" disabled="">Select Country*</option>");
    	          $("<option></option>" )
    	            
					
    	            .attr("value", country)

    	            .text(country)
    	        );
      });
    	//console.log(countrylist);
    },
  });
}
/* To get country list for Europe */
function getFullPackageOptions() {
  var packageOptions = [];
  var htmloptionlist = "<ul class='full-package-options-list' >";

  if (deviceType == "desktop") {
    packageOptions = $(
      ".desktop-content input.EXT-CF-PACKAGE-SELECT.EXT-PACKAGE"
    );
  } else {
    packageOptions = $(
      ".mobile-content input.EXT-CF-PACKAGE-SELECT.EXT-PACKAGE"
    );
  }

  $.each(packageOptions, function (key, value) {
    if ($(value).is(":checked")) {
      htmloptionlist += "<li>" + $(value).data("packagename") + "</li>";
    }
  });

  htmloptionlist += "</ul>";

  return htmloptionlist;
}

//load images on save tab
function showSavePageCarImages() {
  try {
    if (isModel.REVERO()) {
      //search key based on selected Exterior,Wheel and Brake
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code;
    } else {
      //search key based on selected Exterior,Wheel,Brake and Rotor.
      var searchKey =
        UserPreference.Vehicle.Exterior.Code +
        "_" +
        UserPreference.Vehicle.Wheel.Code +
        "_" +
        UserPreference.Vehicle.Brake.Code +
        "_" +
        UserPreference.Vehicle.Rotor.Code;
    }

    var selectedObject = {};

    //select the mapping images
    $.each(vehicleColorInformationData.ExtWhlBrkCombination, function (
      key,
      brakesObject
    ) {
      $.each(brakesObject, function (key, value) {
        if (key.indexOf("color") != -1 && value.indexOf(searchKey) != -1) {
          selectedObject = brakesObject;
        }
      });
    });

    if (isModel.REVERO()) {
      selectedObject = getReverseSortedObject(selectedObject);
    } else {
      selectedObject = getSortedObject(selectedObject);
    }

    if (deviceType == "desktop") {
      bindSavePageCarImagesLD(selectedObject);
    } else {
      bindSavePageCarImagesSD(selectedObject);
    }
  } catch (error) {
    console.log("Error in showSavePageCarImages : " + error.message);
  }
}

function bindSavePageCarImagesSD(data) {
  try {
    //clear html to load new images
    $("#mVehiclePreview .carousel-inner").html("");

    //add interior to the list
    if(isModel.REVERO()){
      data["url6"] = "/_ui/configurator2/images/interior/" + UserPreference.Vehicle.Interior.Code +".jpg"
      }else{
      data["url6"] = "/_ui/configurator2/images/interior/" + UserPreference.Vehicle.Interior.Code +"-"+UserPreference.Vehicle.Trim.Code+ ".jpg"
      }

    //load the mapping images
    var count = 1;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (count == 1) {
          $("#mVehiclePreview .carousel-inner").append(
            $("<div>")
              .attr("class", "carousel-item active")
              .append($("<img>").attr("src", value))
          );
        } else {
          $("#mVehiclePreview .carousel-inner").append(
            $("<div>")
              .attr("class", "carousel-item")
              .append($("<img>").attr("src", value))
          );
        }
        count++;
      }
    });

    //clear html to load new indicator
    $("#mVehiclePreview .carousel-indicators").html("");

    //load the indicator images
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (indicatorCount == 0) {
          $("#mVehiclePreview .carousel-indicators").append(
            $("<li>")
              .attr("data-target", "#mVehiclePreview")
              .attr("data-slide-to", indicatorCount)
              .attr("class", "active")
          );
        } else {
          $("#mVehiclePreview .carousel-indicators").append(
            $("<li>")
              .attr("data-target", "#mVehiclePreview")
              .attr("data-slide-to", indicatorCount)
          );
        }
        indicatorCount++;
      }
    });
  } catch (error) {
    console.log("Error in show bindSavePageCarImagesSD : " + error.message);
  }
}

function bindSavePageCarImagesLD(data) {
  try {
    //clear html to load new images
    $("#VehiclePreview .carousel-inner").html("");

    //add interior to the list
    // data["url6"] = "/_ui/configurator2/images/interior/" + UserPreference.Vehicle.Interior.Code +"-"+UserPreference.Vehicle.Trim.Code+ ".jpg"

    if (isModel.REVERO()) {
      data["url6"] =
        "/_ui/configurator2/images/interior/" +
        UserPreference.Vehicle.Interior.Code +
        ".jpg";
    } else {
      data["url6"] =
        "/_ui/configurator2/images/interior/" +
        UserPreference.Vehicle.Interior.Code +
        "-" +
        UserPreference.Vehicle.Trim.Code +
        ".jpg";
    }
    //load the mapping images
    var count = 1;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (count == 1) {
          $("#VehiclePreview .carousel-inner").append(
            $("<div>")
              .attr("class", "carousel-item active")
              .append(
                $("<img>")
                  .attr("src", value)
                  .addClass("class", "media")
                  .attr("data-object-fit", "cover")
              )
          );
        } else {
          $("#VehiclePreview .carousel-inner").append(
            $("<div>")
              .attr("class", "carousel-item")
              .append(
                $("<img>")
                  .attr("src", value)
                  .addClass("class", "media")
                  .attr("data-object-fit", "cover")
              )
          );
        }
        count++;
      }
    });

    if (isBrowser.IE) {
      objectFitPolyfill();
    }

    //clear html to load new indicator
    $("#VehiclePreview .carousel-indicators").html("");

    //load the indicator images
    var indicatorCount = 0;
    $.each(data, function (key, value) {
      if (key.indexOf("url") != -1) {
        if (indicatorCount == 0) {
          $("#VehiclePreview .carousel-indicators").append(
            $("<li>")
              .attr("data-target", "#VehiclePreview")
              .attr("data-slide-to", indicatorCount)
              .attr("class", "active")
          );
        } else {
          $("#VehiclePreview .carousel-indicators").append(
            $("<li>")
              .attr("data-target", "#VehiclePreview")
              .attr("data-slide-to", indicatorCount)
          );
        }
        indicatorCount++;
      }
    });
  } catch (error) {
    console.log("Error in show Summary Price Information : " + error.message);
  }
}

//Collect the SAP code for selected Options and Accessories
function getSelectedOptionsAccessoriesCodes() {
  try {
    SelectedOptionsNAccessories = [];

    $.each(UserPreference.Vehicle.OptionsNAccessories, function (index, value) {
      SelectedOptionsNAccessories.push(value.Code);
    });
  } catch (error) {
    console.log(
      "Error in getSelectedOptionsAccessoriesCodes : " + error.message
    );
  }
}

//Collect the descriptions for selected Options and Accessories
function getSelectedOptionsAccessoriesDescription() {
  try {
    var descriptionList = [];

    $.each(UserPreference.Vehicle.OptionsNAccessories, function (index, value) {
      descriptionList.push(value.Description);
    });

    return descriptionList.toString();
  } catch (error) {
    console.log(
      "Error in getSelectedOptionsAccessoriesDescription : " + error.message
    );
  }
}

//Collect the prices for selected Options and Accessories
function getSelectedOptionsAccessoriesPrice() {
  try {
    optionsAccessoriesTotalPrice = 0;

    $.each(UserPreference.Vehicle.OptionsNAccessories, function (index, value) {
      optionsAccessoriesTotalPrice =
        parseInt(optionsAccessoriesTotalPrice) + parseInt(value.Price);
    });

    return optionsAccessoriesTotalPrice;
  } catch (error) {
    console.log(
      "Error in getSelectedOptionsAccessoriesPrice : " + error.message
    );
  }
}

//save customer information and there preferences
function setCustomerLeadData() {
  try {
    var isSignUpLatest = "";

    //Set Customer information
    if (deviceType == "desktop") {
      if (UserPreference.CountryCode == "US") {
        UserPreference.CustomerProfile.countryName = "United States";
      } else if (UserPreference.CountryCode == "CA") {
        UserPreference.CustomerProfile.countryName = "CANADA";
      } else if (UserPreference.CountryCode == "EU") {
        UserPreference.CustomerProfile.countryName = $(
          "#Country option:selected"
        ).text();
      }

      UserPreference.CustomerProfile.Email = $("#email").val();
      UserPreference.CustomerProfile.FirstName = $("#firstname").val();
      UserPreference.CustomerProfile.LastName = $("#lastname").val();
      UserPreference.CustomerProfile.Zip = $("#zip").val();
      UserPreference.CustomerProfile.Phone = $("#phone").val();
      isSignUpLatest = $("#iSignUpLatest").is(":checked");
    } else {
      if (UserPreference.CountryCode == "US") {
        UserPreference.CustomerProfile.countryName = "United States";
      } else if (UserPreference.CountryCode == "CA") {
        UserPreference.CustomerProfile.countryName = "CANADA";
      } else if (UserPreference.CountryCode == "EU") {
        UserPreference.CustomerProfile.countryName = $(
          "#mCountry option:selected"
        ).text();
      }

      UserPreference.CustomerProfile.Email = $("#memail").val();
      UserPreference.CustomerProfile.FirstName = $("#mfirstname").val();
      UserPreference.CustomerProfile.LastName = $("#mlastname").val();
      UserPreference.CustomerProfile.Zip = $("#mzip").val();
      UserPreference.CustomerProfile.Phone = $("#mphone").val();
      isSignUpLatest = $("#miSignUpLatest").is(":checked");
    }

    $.ajax({
      url: "/saveConfig/saveReveroOrder",
      async: true,
      type: "POST",
      data: {
        productcode: UserPreference.Vehicle.ProductCode,
        totalprice: UserPreference.Vehicle.TotalPrice,
        exteriorColor: UserPreference.Vehicle.Exterior.Code,
        exteriorTrimCode: UserPreference.Vehicle.ExteriorTrim.Code,
        exteriorPackageCode: SelectedExteriorPackageCodes.toString() || "",
        interiorColor: UserPreference.Vehicle.Interior.Code,
        wheels: UserPreference.Vehicle.Wheel.Code,
        brakes: UserPreference.Vehicle.Brake.Code,
        rotorColor: UserPreference.Vehicle.Rotor.Code,
        headlinerColor: UserPreference.Vehicle.Headliner.Code,
        trimColor: UserPreference.Vehicle.Trim.Code,
        packagecode: SelectedPackageCodes.toString() || "",
        optionsAccessoriesArray: SelectedOptionsNAccessories.toString() || "",
        useremail: UserPreference.CustomerProfile.Email,
        firstName: UserPreference.CustomerProfile.FirstName,
        lastName: UserPreference.CustomerProfile.LastName,
        zip: UserPreference.CustomerProfile.Zip,
        phoneNumber: UserPreference.CustomerProfile.Phone,
        countryName: UserPreference.CustomerProfile.countryName,
        country: UserPreference.CountryCode,
        cId: getClientId(),
        newsletter: isSignUpLatest,
        exteriorDesc: UserPreference.Vehicle.Exterior.Description,
        exteriorTrimDesc: UserPreference.Vehicle.ExteriorTrim.Description,
        exteriorPackageDesc:
          SelectedExteriorPackageDescriptions.toString() || "",
        interiorDesc: UserPreference.Vehicle.Interior.Description,
        wheelDesc: UserPreference.Vehicle.Wheel.Description,
        brakeDesc: UserPreference.Vehicle.Brake.Description,
        packageDesc: SelectedPackageDescriptions.toString() || "",
        rotorDesc: UserPreference.Vehicle.Rotor.Description,
        headlinerDesc: UserPreference.Vehicle.Headliner.Description,
        trimDesc: UserPreference.Vehicle.Trim.Description,
        optionAccDesc: getSelectedOptionsAccessoriesDescription(),
      },
      success: function (response) {
        UserPreference.CustomerProfile.OrderId = response;

        //setting up the dynamic data on welcome user screen
        $("#welcome-user .customer-name").html(
          " Welcome, " + UserPreference.CustomerProfile.FirstName
        );
        $("#welcome-user .selected-vehicle").html(
          UserPreference.Vehicle.ModelName
        );

        //get retailer list for customer
        getRetailerList();

        //find the nearest retailer
        var nearestRetailer = getNearestRetailer();

        //Set the nearest retailer in global
        UserPreference.CustomerProfile.NearestRetailer = nearestRetailer;

        if (nearestRetailer) {
          var location = { lat: nearestRetailer.lat, lng: nearestRetailer.lng };
          //Show Google Map with nearest reatiler
          loadGoogleMapWithMarker(location);
          setRetailerInformation(nearestRetailer);
          showOverlayPage("#welcome-customer-select-retailer");
        } else {
          //Show Google Map with default location and message no nearest reatiler found;
          loadGoogleMapWithMarker();
          setRetailerInformation();
          showOverlayPage("#welcome-customer-select-retailer");
        }
        $("#submit-form-data").removeAttr('disabled');
        $("#m-submit-form-data").removeAttr('disabled');
        hideProcessIndicator(".karma-save");
        setSessionItem("UserPreference", JSON.stringify(UserPreference));
      },
      error: function (error) {
        hideProcessIndicator(".karma-save");
        console.log("Error in Save Vehicle Order api call : " + error.message);
      },
    });
  } catch (error) {
    console.log("Error in setCustomerLeadData : " + error.message);
  }
}

//Calculate price based on part selection
function calculateCustomPrice(activeTab) {
  try {
    switch (activeTab) {
      case "Model":
        break;
      case "Exterior-Paint":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price);
        }
        break;
      case "Exterior-Trim":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price);
        }
        break;
      /*case "Exterior-CFPackage":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages());
        }
        break;*/
      case "WBC-Wheels":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price);
        }
        break;
      case "WBC-Rotor":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price);
        }
        break;
      case "WBC-Calipers":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price || 0) +
            parseInt(UserPreference.Vehicle.Brake.Price);
        }
        break;
      case "Interior-Leather":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price || 0) +
            parseInt(UserPreference.Vehicle.Brake.Price) +
            parseInt(UserPreference.Vehicle.Interior.Price);
        }
        break;
      case "Interior-Trim":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price) +
            parseInt(UserPreference.Vehicle.Brake.Price) +
            parseInt(UserPreference.Vehicle.Interior.Price) +
            +parseInt(UserPreference.Vehicle.Trim.Price);
        }
        break;
      case "Packages-Performance":
      case "Packages-DriverAssistance":
      case "Packages-Winter":
      case "Packages-InternetRadio":
      case "Packages-CarbonFiber":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price) +
            parseInt(UserPreference.Vehicle.Brake.Price) +
            parseInt(UserPreference.Vehicle.Interior.Price) +
            parseInt(UserPreference.Vehicle.Trim.Price) +
            /*+ parseInt(UserPreference.Vehicle.Headliner.Price)*/ parseInt(
              totalPackagePrice()
            );
        }
        break;
      case "Accessories":
        {
          Price =
            parseInt(UserPreference.Vehicle.BasePrice) +
            parseInt(UserPreference.Vehicle.Exterior.Price) +
            parseInt(UserPreference.Vehicle.ExteriorTrim.Price) +
            parseInt(getTotalPriceExteriorPackages()) +
            parseInt(UserPreference.Vehicle.Wheel.Price) +
            parseInt(UserPreference.Vehicle.Rotor.Price) +
            parseInt(UserPreference.Vehicle.Brake.Price) +
            parseInt(UserPreference.Vehicle.Interior.Price) +
            parseInt(UserPreference.Vehicle.Trim.Price) +
            /*+ parseInt(UserPreference.Vehicle.Headliner.Price)*/ parseInt(
              totalPackagePrice()
            ) +
            parseInt(getSelectedOptionsAccessoriesPrice());
        }
        break;
      case "Save":
        break;
      default:
    }

    UserPreference.Vehicle.TotalPrice = parseInt(Price);

    $(".total-val-count").html(
      accounting.formatMoney(UserPreference.Vehicle.TotalPrice)
    );
  } catch (error) {
    console.log("Error in calculateCustomPrice : " + error.message);
  }
}

//revero Retailer Submit save lead data
function genrateLeadInformation() {
  try {
    $.ajax({
      url: "/saveConfig/reveroRetailerSubmit",
      async: true,
      type: "POST",
      data: {
        useremail: UserPreference.CustomerProfile.Email,
        dealerCode: UserPreference.CustomerProfile.NearestRetailer.retailerId,
        preferredContact: UserPreference.CustomerProfile.PerferredContactType,
        orderCode: UserPreference.CustomerProfile.OrderId,
      },
      success: function (response) {
        hideProcessIndicator(".karma-save");

        //remove the welcome customer pages
        hideOverlyPage("#welcome-customer-select-retailer");

        //setting up the dynamic data on thank you user screen
        $("#thank-you-customer .customer-name").html(
          UserPreference.CustomerProfile.FirstName
        );
        $("#thank-you-customer .selected-vehicle").html(
          UserPreference.Vehicle.ModelName
        );
        $("#thank-you-customer .tq-retailer-name").html(
          UserPreference.CustomerProfile.NearestRetailer.name
        );

        showOverlayPage("#thank-you-customer");
      },
      error: function (error) {
        hideProcessIndicator(".karma-save");
        console.log(
          "Error in genrateLeadInformation api call : " + error.message
        );
      },
    });
  } catch (error) {
    hideProcessIndicator(".karma-save");
    console.log("Error in genrateLeadInformation : " + error.message);
  }
}

//show overaly popup
function showOverlayPage(selector) {
  $("body#karma-automotive").addClass("noscroll");
  $(selector).scrollTop(0);
  $(selector).show();
}

//hide overaly popup
function hideOverlyPage(selector) {
  $("body#karma-automotive").removeClass("noscroll");
  $(selector).hide();
}

//add or remove Options and Accessories IMP Note [option = 1 to add the object and option = 0  Remove object]
function addRemoveOptionsAccessoriesCodes(data, option) {
  try {
    var optionDesc = $(data).data("optionname");
    var optionCode = $(data).data("optionid");
    var optionPrice = $(data).data("price");

    if (option) {
      if (!optionsNAccessoriesExists(optionCode)) {
        UserPreference.Vehicle.OptionsNAccessories.push({
          Code: optionCode,
          Description: optionDesc,
          Price: optionPrice,
        });
      }
    } else {
      var selectedObjectIndex;
      $.each(UserPreference.Vehicle.OptionsNAccessories, function (
        index,
        value
      ) {
        if (value.Code == optionCode) {
          selectedObjectIndex = index;
        }
      });
      //remove selected item from the list
      UserPreference.Vehicle.OptionsNAccessories.splice(selectedObjectIndex, 1);
    }

    //Setting up values to  session storage
    setSessionItem("UserPreference", JSON.stringify(UserPreference));

    //list down the selected options and accessories code
    getSelectedOptionsAccessoriesCodes();

    //calculate the price of all selected options and accessories code
    getSelectedOptionsAccessoriesPrice();

    //calculate price
    calculateCustomPrice("Accessories");
  } catch (error) {
    console.log("Error in addRemoveOptionsAccessoriesCodes : " + error.message);
  }
}

//check if code is exists in list
function optionsNAccessoriesExists(code) {
  return UserPreference.Vehicle.OptionsNAccessories.some(function (element) {
    return element.Code === code;
  });
}

//get retailer list
function getRetailerList() {
  try {
    $.ajax({
      type: "GET",
      contentType: "application/json",
      url: "/getDealersX",
      async: false,
      dataType: "json",
      success: function (response) {
        var retailers = response;
        retailersList = [];

        //filter retailers based Sales & Service classification
        $.each(retailers, function (key, retailer) {
          if (
            (retailer.classification === "Sales Retailer" || retailer.classification === "Service Retailer" ||
              retailer.classification === "Sales & Service Retailer") &&
            retailer.country == UserPreference.CountryCode
          ) {
            retailersList.push(retailer);
          }
        });

        //clear the html
        $(".retailer-list").html("");

        //build html for retailers with retailersList
        var templatehtml =
          "<li class='col-lg-4 col-md-6 col-sm-12 mb-4 px-5'><address><div class='retailer-name mb-2'>${name}</div><div class='retailer-address'> ${city}, ${state}, ${postal}</div><div class='retailer-contact-number'>${phone}</div></address><button type='button' onclick=changeRetailer('${retailerId}') class='btn btn-outline-secondary outline-white-btn text-white mb-1 mr-2'>Select</button></li>";
        $.template("reatailer-template", templatehtml);
        $.tmpl("reatailer-template", retailersList).appendTo(".retailer-list");

        //Add one more retailer information which act as no retailer.
        var NoNearbyRetailer =
          "<li class='col-lg-4 col-md-6 col-sm-12 mb-4 px-5'><address><div class='retailer-name mb-2'>No Nearby Retailer</div><div class='retailer-address my-3'>We do not have a retailer within 150 miles of your location.</div><button type='button' onclick=changeRetailer('0000300080') class='btn btn-outline-secondary outline-white-btn text-white mb-1 mr-2'>Select</button></li>";
        $(NoNearbyRetailer).appendTo(".retailer-list");
      },
      error: function (error) {
        console.log("Error in getRetailerList API call: " + error.message);
      },
    });
  } catch (error) {
    console.log("Error in getRetailerList : " + error.message);
  }
}

//change the retailer from the list
function changeRetailer(id) {
  try {
    //filter the retailers based on selected id
    $.each(retailersList, function (key, retailer) {
      if (retailer.retailerId == id) {
        UserPreference.CustomerProfile.NearestRetailer = retailer;
      }
    });

    //special case : No Nearby Retailer selected
    if (id == "0000300080") {
      UserPreference.CustomerProfile.NearestRetailer = {};
      UserPreference.CustomerProfile.NearestRetailer.retailerId = "0000300080";
      UserPreference.CustomerProfile.NearestRetailer.name = "our team"; //to make message correctly read name has been set "our team"
      $("#address-nearest-retailer").hide();
      $("#no-address-found").show();
      loadGoogleMapWithMarker();
    } else {
      //populate the selected retailer information
      $("#address-nearest-retailer").show();
      $("#no-address-found").hide();
      $("#retailer-name").html(
        UserPreference.CustomerProfile.NearestRetailer.name
      );
      $("#retailer-address").html(
        UserPreference.CustomerProfile.NearestRetailer.street +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.city +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.state +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.postal
      );
      $("#retailer-contact-phone").html(
        UserPreference.CustomerProfile.NearestRetailer.phone
      );
      loadGoogleMapWithMarker({
        lat: UserPreference.CustomerProfile.NearestRetailer.lat,
        lng: UserPreference.CustomerProfile.NearestRetailer.lng,
      });
    }

    //hide the popup
    $("#change-retailer-from-list").hide();
  } catch (error) {
    console.log("Error in changeRetailer : " + error.message);
  }
}

//set nearest retailer information in the html
function setRetailerInformation(retailer) {
  try {
    if (retailer) {
      UserPreference.CustomerProfile.NearestRetailer = retailer;
      $("#address-nearest-retailer").show();
      $("#no-address-found").hide();
      $("#retailer-name").html(
        UserPreference.CustomerProfile.NearestRetailer.name
      );
      $("#retailer-address").html(
        UserPreference.CustomerProfile.NearestRetailer.street +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.city +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.state +
          ", " +
          UserPreference.CustomerProfile.NearestRetailer.postal
      );
      $("#retailer-contact-phone").html(
        UserPreference.CustomerProfile.NearestRetailer.phone
      );
    } else {
      UserPreference.CustomerProfile.NearestRetailer = {};
      UserPreference.CustomerProfile.NearestRetailer.retailerId = "0000300080";
      UserPreference.CustomerProfile.NearestRetailer.name = "our team";
      $("#address-nearest-retailer").hide();
      $("#no-address-found").show();
      $("#retailer-name").html("");
      $("#retailer-address").html("");
      $("#retailer-contact-phone").html("");
      $("#no-address-found").html(
        "We do not have a retailer within 150 miles of your location. However, if you would like to be contacted by one of our retailers, please select your preferred retailer using 'Change Retailer'"
      );
    }
  } catch (error) {
    console.log("Error in setRetailerInformation : " + error.message);
  }
}

//get Nearest retaielr from user Zip
function getNearestRetailer() {
  try {
    var latitude = userLocation.lat();
    var longitude = userLocation.lng();
    var minimunDistance = 99999;
    var closestRetailer;

    //filter retailers based Sales & Service classification
    $.each(retailersList, function (key, retailer) {
      var distance = GetDistanceFromLatLon(
        latitude,
        longitude,
        retailer.lat,
        retailer.lng
      );
      if (distance < minimunDistance) {
        closestRetailer = retailer;
        minimunDistance = distance;
      }
    });

    //business has given 150 km range to show nearest retailer
    if (Math.floor(minimunDistance) <= 150) {
      return closestRetailer;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error in getNearestRetailer : " + error.message);
  }
}

//Google Map load based on the location
function loadGoogleMapWithMarker(location) {
  try {
    if (location) {
      googleMap = new google.maps.Map(document.getElementById("google-map"), {
        zoom: 12,
        center: location,
        styles: googleMapDarkTheme,
        disableDefaultUI: true,
      });
      locationMarker = new google.maps.Marker({
        position: location,
        map: googleMap,
      });
    } else {
      googleMap = new google.maps.Map(document.getElementById("google-map"), {
        zoom: 12,
        center: defaultLocation,
        styles: googleMapDarkTheme,
        disableDefaultUI: true,
      });
      //locationMarker = new google.maps.Marker({position: defaultLocation, map: googleMap });
    }
  } catch (error) {
    console.log("Error in loadGoogleMapWithMarker : " + error.message);
  }
}

//get the latitude and longitude from the zip and country
function validateZipCodeAndSaveCustomer(Country, Zip) {
  try {
    if (
      UserPreference.CountryCode == "EU" &&
      UserPreference.Vehicle.ProductCode == "J977K1"
    ) {
      userLocation = null;
      setCustomerLeadData();
      $(".heading-ready-to-d").attr("style", "display: none !important");
      $(".google-map").attr("style", "display: none !important");
      $("#retailer-change").attr("style", "display: none");
      $(".Europe-no").attr("style", "display: none !important;");
      $("#retailer-continue").attr(
        "style",
        "margin-top: 10px;margin-left: -118px;"
      );
    } else {
      geocoder = new google.maps.Geocoder();
      geocoder.geocode(
        {
          componentRestrictions: {
            country: Country,
            postalCode: Zip,
          },
        },
        function (results, status) {
          if (status == "OK") {
            //got the lat and long from google api
            userLocation = results[0].geometry.location;
            setCustomerLeadData();
          } else if (status == "ZERO_RESULTS") {
            //unable to to get lat and long
            userLocation = null;
            //set error to Zip field as google unable to get location for that zip
            $("#zip,#mzip").removeClass("has-success").addClass("has-error");
            hideProcessIndicator(".karma-save");
          }
        }
      );
    }
  } catch (error) {
    console.log("Error in validateZipCodeAndSaveCustomer : " + error.message);
  }
}

//populate summary information
function calculateSummaryInformation() {
  try {
    //load information
    $(".base-price").html(
      accounting.formatMoney(UserPreference.Vehicle.BasePrice)
    );

    if (isModel.REVERO()) {
      $(".exterior-item").html(UserPreference.Vehicle.Exterior.Description);
      $(".exterior-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Exterior.Price)
      );

      $(".exterior-trim-item").html(
        UserPreference.Vehicle.ExteriorTrim.Description
      );
      $(".exterior-trim-price").html(
        accounting.formatMoney(UserPreference.Vehicle.ExteriorTrim.Price)
      );

      $(".wheel-item").html(UserPreference.Vehicle.Wheel.Description);
      $(".wheel-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Wheel.Price)
      );

      $(".break-item").html(UserPreference.Vehicle.Brake.Description);
      $(".break-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Brake.Price)
      );

      $(".rotor-item").html(UserPreference.Vehicle.Rotor.Description);
      $(".rotor-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Rotor.Price)
      );

      $(".interior-item").html(UserPreference.Vehicle.Interior.Description);
      $(".interior-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Interior.Price)
      );

      $(".trim-item").html(UserPreference.Vehicle.Trim.Description);
      $(".trim-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Trim.Price)
      );
    } else {
      $(".exterior-item").html(
        "PAINT : " + UserPreference.Vehicle.Exterior.Description
      );
      $(".exterior-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Exterior.Price)
      );

      $(".exterior-trim-item").html(
        "TRIM : " + UserPreference.Vehicle.ExteriorTrim.Description
      );
      $(".exterior-trim-price").html(
        accounting.formatMoney(UserPreference.Vehicle.ExteriorTrim.Price)
      );

      $(".wheel-item").html(
        "WHEEL : " + UserPreference.Vehicle.Wheel.Description
      );
      $(".wheel-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Wheel.Price)
      );

      $(".break-item").html(
        "CALIPERS : " + UserPreference.Vehicle.Brake.Description
      );
      $(".break-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Brake.Price)
      );

      $(".rotor-item").html(
        "ROTOR : " + UserPreference.Vehicle.Rotor.Description
      );
      $(".rotor-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Rotor.Price)
      );

      $(".interior-item").html(
        "LEATHER : " + UserPreference.Vehicle.Interior.Description
      );
      $(".interior-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Interior.Price)
      );

      $(".trim-item").html("TRIM : " + UserPreference.Vehicle.Trim.Description);
      $(".trim-price").html(
        accounting.formatMoney(UserPreference.Vehicle.Trim.Price)
      );
    }

    //list Exterior Package  name and price
    if (UserPreference.Vehicle.ExteriorPackageOptions.length > 0) {
      $("#summary-exterior-packages").show();
      $("#summary-exterior-packages").html("");
      $.each(UserPreference.Vehicle.ExteriorPackageOptions, function (
        key,
        value
      ) {
        if (value.Code == "101") {
          //full package text
          $("#summary-exterior-packages").append(
            '<div class="d-flex justify-content-between mt-1"><div class="heading mb-1 package-item" >' +
              value.Description +'*'+
              getFullPackageOptions() +
              '</div><div class="heading mb-1 package-price" >' +
              '-' +
              "</div></div>"
          );
        } else {
          $("#summary-exterior-packages").append(
            '<div class="d-flex justify-content-between mt-1"><div class="heading mb-1 package-item" >' +
              value.Description +'*'+
              '</div><div class="heading mb-1 package-price" >' +
              '-' +
              "</div></div>"
          );
        }
      });
    } else {
      $("#summary-exterior-packages").hide();
    }

    // Headerliner Tab Hide
    //$(".headliner-item").html("HEADLINER : " + UserPreference.Vehicle.Headliner.Description);
    //$(".headliner-price").html(accounting.formatMoney(UserPreference.Vehicle.Headliner.Price));

    if (UserPreference.Vehicle.OptionsNAccessories.length > 0) {
      $(".options-price-summary").show();
      $("#options-list-summary").html("");
      $.each(UserPreference.Vehicle.OptionsNAccessories, function (key, value) {
        $("#options-list-summary").append(
          '<div class="d-flex justify-content-between mt-1"><div class="heading mb-1 options-item" >' +
            value.Description +
            '</div><div class="heading mb-1 options-item-price" >' +
            accounting.formatMoney(value.Price) +
            "</div></div>"
        );
      });
    } else {
      $(".options-price-summary").hide();
    }

    //list package name and price
    if (UserPreference.Vehicle.Packages.length > 0) {
      $("#package-price-summary").show();
      $("#package-list-summary").html("");
      $.each(UserPreference.Vehicle.Packages, function (key, value) {
        if (value.Code == 471 || value.Code == 491) {
          $("#package-list-summary").append(
            '<div class="d-flex justify-content-between mt-1"><div class="heading mb-1 package-item" >' +
              value.Description +
              '</div><div class="heading mb-1 package-price" >  INCLUDED  </div></div>'
          );
        } else {
          $("#package-list-summary").append(
            '<div class="d-flex justify-content-between mt-1"><div class="heading mb-1 package-item" >' +
              value.Description +
              '</div><div class="heading mb-1 package-price" >' +
              accounting.formatMoney(value.Price) +
              "</div></div>"
          );
        }
      });
    } else {
      $("#package-price-summary").hide();
    }

    $(".total-price").html(
      accounting.formatMoney(parseInt(UserPreference.Vehicle.TotalPrice))
    );
  } catch (error) {
    console.log("Error in showSummaryInformation : " + error.message);
  }
}

//hide Summary Information
function showSummaryInformation() {
  $(".show-summary").addClass("active");
  calculateSummaryInformation();
  $("#user-preference-summary-section").toggle("slide");
}

//hide Summary Information
function hideSummaryInformation() {
  $(".show-summary").removeClass("active");
  $("#user-preference-summary-section").toggle("slide");
}

function closeSummaryInformation() {
  $(".show-summary").removeClass("active");
  $("#user-preference-summary-section").hide();
}

function closeSummaryOnOptionClick() {
  if ($("button").hasClass("active")) {
    hideSummaryInformation();
  }
}

function loadInteriorThreeSixty(code) {
  try {
    var interior = "";

    if (isModel.REVERO()) {
      interior = "REVERO-" + code;
    } else if (isModel.REVEROGT()) {
      interior = "REVEROGT-" + code + "-" + UserPreference.Vehicle.Trim.Code;
    } else if (UserPreference.Vehicle.ProductCode == "LNAMGTSK120") {
      interior = "REVEROGTS-" + code;
    }

    $("#interior-full-img").attr("style", "display: none !important");
    $("#interior-threesixty").show().html("");

    embedpano({
      swf: "/_ui/responsive/common/360/interior.swf",
      xml: "/_ui/responsive/common/360/" + interior + ".xml",
      target: "interior-threesixty",
      html5: "prefer",
      mwheel: false,
      mobilescale: 1.0,
    });
  } catch (error) {
    console.log(
      "Error in loadInteriorThreeSixty : " + interior + " " + error.message
    );
  }
}

function loadInteriorThreeSixtyMobile(code) {
  try {
    var interior = "";

    if (isModel.REVERO()) {
      interior = "REVERO-" + code;
    } else if (isModel.REVEROGT()) {
      interior = "REVEROGT-" + code + "-" + UserPreference.Vehicle.Trim.Code;
    } else if (UserPreference.Vehicle.ProductCode == "LNAMGTSK120") {
      interior = "REVEROGTS-" + code;
    }
    $("#m-interior-full-img").attr("style", "display: none !important");
    $("#m-interior-threesixty").show().html("");

    embedpano({
      swf: "/_ui/responsive/common/360/interior.swf",
      xml: "/_ui/responsive/common/360/" + interior + ".xml",
      target: "m-interior-threesixty",
      html5: "prefer",
      mwheel: false,
      mobilescale: 1.0,
    });
  } catch (error) {
    console.log(
      "Error in loadInteriorThreeSixty Mobile : " +
        interior +
        " " +
        error.message
    );
  }
}

/*************************** DOM Event binding ****************************/

//show-summary
$(".show-summary").bind("click", function () {
  if ($(this).hasClass("active")) {
    hideSummaryInformation();
  } else {
    showSummaryInformation();
  }
});

//Sort the tiles based on the price
reArrangeTilesbyPrice();

//On select of car exterior
$(".exterior-color-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".exterior-color-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Exterior.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Exterior.Description = $(this).data("value");
    UserPreference.Vehicle.Exterior.Price = $(this).data("price");
    calculateCustomPrice("Exterior-Paint");
    getVehicleColorInformation($(this).data("sapcode"));
  }
});

//On select of car exterior trim
$(".exterior-trim-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".exterior-trim-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.ExteriorTrim.Code = $(this).data("sapcode");
    UserPreference.Vehicle.ExteriorTrim.Description = $(this).data("value");
    UserPreference.Vehicle.ExteriorTrim.Price = $(this).data("price");
    calculateCustomPrice("Exterior-Trim");

    if (deviceType == "desktop") {
      //Switch the section
      if ($(this).data("sapcode") == "7BX") {
        $("#exterior-trim-section").show();
        $("#exterior-blackout-section").hide();
      } else if ($(this).data("sapcode") == "7B0") {
        $("#exterior-trim-section").hide();
        $("#exterior-blackout-section").show();
      } else {
        //no action require
      }
    } else {
      //Switch the section
      if ($(this).data("sapcode") == "7BX") {
        $("#m-exterior-color-list").hide();
        $("#m-exterior-blackout-section").hide();
        $("#m-exterior-blackout-section-2").hide();
        /*$("#m-exterior-CFPackage").hide();*/
        $("#m-exterior-trim-list").show();
      } else if ($(this).data("sapcode") == "7B0") {
        $("#m-exterior-color-list").hide();
        $("#m-exterior-trim-list").hide();
       /* $("#m-exterior-CFPackage").hide();*/
        $("#m-exterior-blackout-section").show();
        $("#m-exterior-blackout-section-2").show();
      } else {
        //no action require
      }
    }
  }
});

//On select of wheel
$(".karma-wheel-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".karma-wheel-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Wheel.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Wheel.Description = $(this).data("value");
    UserPreference.Vehicle.Wheel.Price = $(this).data("price");
    calculateCustomPrice("WBC-Wheels");
    setVehicleWheelData($(this).data("sapcode"));
  }
});

//On select of break
$(".break-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".break-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Brake.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Brake.Description = $(this).data("value");
    UserPreference.Vehicle.Brake.Price = $(this).data("price");
    calculateCustomPrice("WBC-Calipers");
    setVehicleBrakesData($(this).data("sapcode"));
  }
});

//On select of rotor
$(".rotor-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".rotor-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Rotor.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Rotor.Description = $(this).data("value");
    UserPreference.Vehicle.Rotor.Price = $(this).data("price");
    calculateCustomPrice("WBC-Rotot");
    setVehicleRotorData($(this).data("sapcode"));
  }
});

//On select of interior
$(".interior-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".interior-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Interior.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Interior.Description = $(this).data("value");
    UserPreference.Vehicle.Interior.Price = $(this).data("price");
    calculateCustomPrice("Interior-Leather");
    setVehicleInteriorData($(this).data("sapcode"));
    $("#interior-full-img").show();
    $("#interior-threesixty").hide();
    $("#m-interior-full-img").show();
    $("#m-interior-threesixty").hide();
  }
});

//On select of trim
$(".trim-list li").bind("click", function () {
  if (!$(this).hasClass("not-availible")) {
    closeSummaryOnOptionClick();
    $(".trim-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Trim.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Trim.Description = $(this).data("value");
    UserPreference.Vehicle.Trim.Price = $(this).data("price");
    calculateCustomPrice("Interior-Trim");
    setVehicleTrimData($(this).data("sapcode"));
    $("#interior-full-img").show();
    $("#interior-threesixty").hide();
    $("#m-interior-full-img").show();
    $("#m-interior-threesixty").hide();
  }
});

//On select of headliner
$(".headliner-list li").bind("click", function () {
  if (!($(this).hasClass("not-availible") || $(this).hasClass("coming-soon"))) {
    closeSummaryOnOptionClick();
    $(".headliner-list li").removeClass("active");
    $(this).addClass("active");
    UserPreference.Vehicle.Headliner.Code = $(this).data("sapcode");
    UserPreference.Vehicle.Headliner.Description = $(this).data("value");
    UserPreference.Vehicle.Headliner.Price = $(this).data("price");
    calculateCustomPrice("Interior-Headliner");
    setVehicleHeadlinerData($(this).data("sapcode"));
  }
});

//select or de-select packages
$("input.package-select").bind("click", function () {
  closeSummaryOnOptionClick();
  if ($(this).hasClass("select-all")) {
    if ($(this).is(":checked")) {
      var parentDiv = $(this).closest("div.package-group");
      $.each($(parentDiv).find("input"), function (key, value) {
        $(value).prop("checked", true);
      });
      listPackagebySelection();
      setSelectedPackageCodes();
      calculateCustomPrice("Packages-Performance");
      //  calculateCustomPrice("Packages-Safety");
    }
  } else {
    var parentDiv = $(this).closest("div.package-group");

    //deselect one of the package - need to deselect the select-all checkbox
    checkForValidSelectAll(parentDiv);

    listPackagebySelection();
    setSelectedPackageCodes();
    calculateCustomPrice("Packages-Performance");
    // calculateCustomPrice("Packages-Safety");
  }
});

//select or de-select options
$("input.options-select").bind("click", function () {
  if ($(this).prop("checked")) {
    addRemoveOptionsAccessoriesCodes($(this), 1); //sending 1 - to add object to list
  } else {
    addRemoveOptionsAccessoriesCodes($(this), 0); //sending 0 - to remove object from selected list
  }
});

function listPackagebySelection() {
  UserPreference.Vehicle.Packages = [];

  if (deviceType == "desktop") {
    $.each($(".desktop-content input.package-select"), function (key, value) {
      if ($(value).is(":checked")) {
        UserPreference.Vehicle.Packages.push({
          Code: $(value).data("packageid"),
          Description: $(value).data("packagename"),
          Price: $(value).data("price"),
        });
      }
    });
  } else {
    $.each($(".mobile-content input.package-select"), function (key, value) {
      if ($(value).is(":checked")) {
        UserPreference.Vehicle.Packages.push({
          Code: $(value).data("packageid"),
          Description: $(value).data("packagename"),
          Price: $(value).data("price"),
        });
      }
    });
  }
}

function totalPackagePrice() {
  var totalPrice = 0;
  $.each(UserPreference.Vehicle.Packages, function (key, value) {
    totalPrice = totalPrice + value.Price;
  });
  return totalPrice;
}

function checkForValidSelectAll(parentDiv) {
  var checkFlag = true;
  var ctrlCheckAll = {};

  $.each($(parentDiv).find("input.package-select"), function (key, value) {
    if ($(value).hasClass("select-all")) {
      ctrlCheckAll = $(value);
    } else {
      if (!$(value).is(":checked")) {
        checkFlag = false;
      }
    }
  });
  if (!checkFlag) {
    $(ctrlCheckAll).prop("checked", false);
  }
}

//Collect the SAP code for selected Options and Accessories
function setSelectedPackageCodes() {
  SelectedPackageCodes = [];
  SelectedPackageDescriptions = [];

  $.each(UserPreference.Vehicle.Packages, function (index, value) {
    SelectedPackageCodes.push(value.Code);
    SelectedPackageDescriptions.push(value.Description);
  });
}

//on select of preferred-contact-btn
$(".preferred-contact-btn button").bind("click", function () {
  $(".preferred-contact-btn button").removeClass("active");
  $(this).addClass("active");
  UserPreference.CustomerProfile.PerferredContactType = $(this).data(
    "contacttype"
  );
});

//download pdf button click to download PDF common for mobile and desktop
$("#download-pdf, #m-download-pdf").bind("click", function () {
  try {
    $("#productCode").val(UserPreference.Vehicle.ProductCode);
    $("#orderCode").val(UserPreference.CustomerProfile.OrderId);
    $("#exteriorCode").val(UserPreference.Vehicle.Exterior.Code);
    $("#interiorCode").val(UserPreference.Vehicle.Interior.Code);
    $("#wheelCode").val(UserPreference.Vehicle.Wheel.Code);
    $("#brakeCode").val(UserPreference.Vehicle.Brake.Code);
    $("#packageCode").val(SelectedPackageCodes.toString() || "");
    //$("#currencyCode").val(UserPreference.CountryCode);
    $("#countryCode").val(UserPreference.CountryCode);

    $("#exteriorDesc").val(UserPreference.Vehicle.Exterior.Description);
    $("#interiorDesc").val(UserPreference.Vehicle.Interior.Description);
    $("#wheelDesc").val(UserPreference.Vehicle.Wheel.Description);
    $("#brakeDesc").val(UserPreference.Vehicle.Brake.Description);
    $("#packageDesc").val(SelectedPackageDescriptions.toString() || "");

    $("#useremail").val(UserPreference.CustomerProfile.Email);
    $("#rotorCode").val(UserPreference.Vehicle.Rotor.Code);
    $("#rotorDesc").val(UserPreference.Vehicle.Rotor.Description);
    $("#jewelsCode").val(UserPreference.Vehicle.Trim.Code);
    $("#jewelDesc").val(UserPreference.Vehicle.Trim.Description);
    $("#headliner").val(UserPreference.Vehicle.Headliner.Code);
    $("#headlinerDesc").val(UserPreference.Vehicle.Headliner.Description);
    $("#extTrimCode").val(UserPreference.Vehicle.ExteriorTrim.Code);
    $("#extTrimDesc").val(UserPreference.Vehicle.ExteriorTrim.Description);
    $("#extPackageCode").val(SelectedExteriorPackageCodes.toString() || "");
    $("#extPackageDesc").val(
      SelectedExteriorPackageDescriptions.toString() || ""
    );
    //phase 2 changes
    //$("#optionsAccessoriesArray").val(SelectedOptionsNAccessories.toString());

    //submit pdf download form
    $("#pdf-customer-data").submit();
  } catch (error) {
    console.log("Error in download-pdf : " + error.message);
  }
});

//on click of continue save contact preferance and retailer information
$("#retailer-continue").bind("click", function () {
  try {
    //user must have selected contact preferance and retailer information
    if (
      UserPreference.CustomerProfile.PerferredContactType &&
      UserPreference.CustomerProfile.NearestRetailer.retailerId
    ) {
      $(".select-contact-type").hide();
      showProcessIndicator(".karma-save");
      genrateLeadInformation();
    } else {
      $(".select-contact-type").show();
      //show error message to select the contact preferance and retailer information
    }
  } catch (error) {
    console.log("Error in retailer-continue click : " + error.message);
  }
});

//on click retailer can be changed
$("#retailer-change").bind("click", function () {
  showOverlayPage("#change-retailer-from-list");
});

//on click of copy link
$("#copy-link-btn").bind("click", function () {
  copyLinkToClipBoard();
});

//Add extension methode to validator.js for supporting regex
$.validator.addMethod(
  "regex",
  function (value, element, regexp) {
    var check = false;
    return this.optional(element) || regexp.test(value);
  },
  "Please check your input."
);

//Set data validation for customer form
$("#customer-data").validate({
  rules: {
    firstname: {
      required: true,
      regex: /^[A-Za-z ]+$/,
    },
    lastname: {
      required: true,
      regex: /^[A-Za-z ]+$/,
    },
    phone: {
      required: true,
      regex: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
    },
    zip: {
      required: true,
      maxlength: 8,
    },
    email: {
      required: true,
      email: true,
    },
    iAgreeTerms: {
      required: true,
    },
    Country: {
      required: true,
    },
  },

  messages: {
    firstname: {
      required: "Please enter First Name",
      regex: "Invalid first name",
    },
    lastname: {
      required: "Please enter Last Name",
      regex: "Invalid last name",
    },
    phone: {
      required: "Please enter a phone number",
      regex: "Please enter 10 digit phone number",
      maxlength: 10,
    },
    zip: {
      required: "Please enter a ZIP",
      maxlength: "Please specify only numbers",
    },
    email: {
      required: "Please enter an email address",
      regex: "Please enter a valid email address",
    },

    iAgreeTerms: {
      required: "Please accept TERMS OF USE",
    },
    Country: {
      required: "Please select country",
    },
  },

  errorElement: "span",
  highlight: function (element, errorClass, validClass) {
    $(element).addClass("has-error").removeClass("has-success");
  },
  unhighlight: function (element, errorClass, validClass) {
    $(element).addClass("has-success").removeClass("has-error");
  },
});

// for mobile layout
$("#m-customer-data").validate({
  rules: {
    mfirstname: {
      required: true,
      regex: /^[A-Za-z ]+$/,
    },
    mlastname: {
      required: true,
      regex: /^[A-Za-z ]+$/,
    },
    mphone: {
      required: true,
      regex: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
    },
    mzip: {
      required: true,
      maxlength: 8,
    },
    memail: {
      required: true,
      email: true,
    },
    miAgreeTerms: {
      required: true,
    },
    mcountry: {
      required: true,
    },
  },
  messages: {
    mfirstname: {
      required: "Please enter First Name",
      regex: "Invalid first name",
    },
    mlastname: {
      required: "Please enter Last Name",
      regex: "Invalid last name",
    },
    mphone: {
      required: "Please enter a phone number",
      regex: "Please enter 10 digit phone number",
      maxlength: 10,
    },
    mzip: {
      required: "Please enter a ZIP",
      maxlength: "Please enter valid ZIP",
    },
    memail: {
      required: "Please enter an email address",
      maxlength: "Please specify only numbers",
    },
    mcountry: {
      required: "Please select Country",
    },
    miAgreeTerms: "Please accept TERMS OF USE",
  },
  errorElement: "span",
  highlight: function (element, errorClass, validClass) {
    $(element).addClass("has-error").removeClass("has-success");
  },
  unhighlight: function (element, errorClass, validClass) {
    $(element).addClass("has-success").removeClass("has-error");
  },
});

//on submit retailer
$("#submit-form-data").bind("click", function () {
  try {
    if ($("#customer-data").valid()) {
      $("#submit-form-data").attr('disabled', 'disabled');
      showProcessIndicator(".karma-save");
      validateZipCodeAndSaveCustomer(
        UserPreference.CountryCode,
        $("#zip").val()
      );
    }
  } catch (error) {
    console.log("Error in submit customer data : " + error.message);
  }
});

//on submit retailer from mobile
$("#m-submit-form-data").bind("click", function () {
  try {
    if (
      UserPreference.CountryCode == "EU" &&
      UserPreference.Vehicle.ProductCode == "J977K1"
    ) {
      showProcessIndicator(".karma-save");
    }
    if ($("#m-customer-data").valid()) {
      $("#m-submit-form-data").attr('disabled', 'disabled');
      showProcessIndicator(".karma-save");
      validateZipCodeAndSaveCustomer(
        UserPreference.CountryCode,
        $("#mzip").val()
      );
    }
  } catch (error) {
    console.log("Error in mobile submit customer data : " + error.message);
  }
});

//on next button
$(".button-next").click(function (event) {
  var next = getNextNavigationItem(activeTab);
  navigateAction(next);
});

//on prev button
$(".button-previous").click(function (event) {
  var prev = getPrevNavigationItem(activeTab);
  navigateAction(prev);
});

function navigateAction(step) {
  if (step) {
    navigationItem = step.split("-");

    if (navigationItem[0]) {
      if (deviceType == "desktop") {
        $(
          ".parent-tab .nav-link[data-navkey=" + navigationItem[0] + "]"
        ).click();
      } else {
        var navlink = $(
          ".mobile-content .parent-tab .nav-link[data-navkey=" +
            navigationItem[0] +
            "]"
        );
        $("#rootwizardMobile").bootstrapWizard(
          "show",
          $(navlink).data("index")
        );
      }
    }

    if (navigationItem[1]) {
      $(".subtablist .nav-link").removeClass("active");
      $(".subtablist .nav-link[data-navkey=" + step + "]").click();
    }

    activeTab = step;
  }
}

function getNextNavigationItem(Name) {
  var currentItemIdex = 0;

  $.each(navigationItems, function (key, value) {
    if (value == Name) {
      currentItemIdex = key;
    }
  });

  return navigationItems[currentItemIdex + 1];
}

function getPrevNavigationItem(Name) {
  var currentItemIdex = 0;

  $.each(navigationItems, function (key, value) {
    if (value == Name) {
      currentItemIdex = key;
    }
  });

  return navigationItems[currentItemIdex - 1];
}

/*************************************************************/

//Document Ready
$(function () {
  Initialize();
});

//Configurator initialization takes place here
function Initialize() {
  //set the type of device as mobile/tab/desktop
  setTypeOfDevice();

  //Get data from model selection tab
  var userpreference = JSON.parse(getSessionItem("UserPreference"));

  if (userpreference) {
    UserPreference = userpreference;
  }

  if (UserPreference.CountryCode == "") {
    UserPreference.CountryCode = $("#CountryCode").val();
  }

  if (UserPreference.Vehicle.ProductCode == "") {
    UserPreference.Vehicle.ProductCode = $("#ProductCode").val();
    UserPreference.Vehicle.ModelName =
      UserPreference.Vehicle.ProductCode == "LNAMGTXK120"
        ? "2020 REVERO GT"
        : "2019 REVERO";
  }

  if (UserPreference.Vehicle.BasePrice == "") {
    UserPreference.Vehicle.BasePrice = $("#BasePriceValue").val();
    UserPreference.Vehicle.TotalPrice = $("#BasePriceValue").val();
  }

  //get default configuration codes
  getDefaultConfiguration();

  //CurrencyFormatter
  applyCurrencyFormatter();

  $(".selected-car-name").html(UserPreference.Vehicle.ModelName);

  try {
    $("#rootwizard,#rootwizardMobile").bootstrapWizard({
      nextSelector: ".button-next",
      previousSelector: ".button-previous",
      onNext: function (e) {
        return false;
      },
      onPrevious: function (e) {
        return false;
      },
    });

    //wizard step setup based on type of model
    wizardStepSetup();

    //setup wizard to extrior tab as a active
    $("#rootwizard").bootstrapWizard("show", 1);

    //setup wizard to extrior tab as a active for mobile
    $("#rootwizardMobile").bootstrapWizard("show", 1);
    $(".mobile-selected-tab").html("2. Exterior");

    //get vehicle information based on the exterior data
    getVehicleColorInformation(UserPreference.Vehicle.Exterior.Code);

    //get the destinationprice from hidden variable
    UserPreference.Vehicle.DestinationPrice = $("#destinationprice").val();

    //attach event on tab, next and privous click
    $('a[data-toggle="tab"]').on("shown.bs.tab", function (e) {
      //Parent tab click
      if ($(e.target).attr("data-haschild")) {
        var parentItem = $(e.target).attr("data-navkey");
        var chilidItem = $(e.target).attr("data-haschild");
        activeTab = parentItem + "-" + chilidItem.split(",")[0];
        //$(".subtablist .nav-link").removeClass("active");

        setTimeout(function () {
          $(".subtablist .nav-link[data-navkey=" + activeTab + "]").click();
        }, 200);

        $(".mobile-selected-tab").html($(e.target).html());
        $(".mobile-sub-nav li a").removeClass("m-active");
        $(".mobile-sub-nav li a[data-navkey=" + parentItem + "]").addClass(
          "m-active"
        );
      } //child tab click
      else {
        activeTab = $(e.target).attr("data-navkey");
        if (isModel.REVERO()) {
          $(".mobile-selected-tab").html($(e.target).html());
        }
      }
      navigateStep(activeTab);
    });

    //list down default selected packages
    listPackagebySelection();
    setSelectedPackageCodes();

    //Ext Color Restrictions
    getRestrictionsByModel(UserPreference.Vehicle.ProductCode);
  } catch (error) {
    console.log("Error in Initialize : " + error.message);
  }
}

//Apply Currency formatter
function applyCurrencyFormatter() {
  //Currency formatter
  if (UserPreference.CountryCode == "US") {
    accounting.settings.currency.symbol = "$";
    accounting.settings.currency.precision = 0;
  } else if (UserPreference.CountryCode == "CA") {
    accounting.settings.currency.symbol = "C$";
    accounting.settings.currency.precision = 0;
  } else if (UserPreference.CountryCode == "EU") {
    accounting.settings.currency.symbol = "€";
    accounting.settings.currency.precision = 0;
  } else {
    accounting.settings.currency.symbol = "$";
    accounting.settings.currency.precision = 0;
  }

  //format prices
  $.each($(".format-price"), function (key, value) {
    $(value).html(accounting.formatMoney($(value).html()));
  });
}

//travel through the wizard
function navigateStep(step) {
  try {
    switch (step) {
      case "Model":
        window.location = "/configure/selectmodel";
        break;
      case "Exterior-Paint":
      case "Exterior":
        setExteriorVehicleData();
        break;
      case "Exterior-Trim":
        setExteriorTrimVehicleData();
        break;
      /*case "Exterior-CFPackage":
        setExteriorCFPackageData();
        break;*/
      case "WBC-Wheels":
      case "Wheels":
        setVehicleWheelData();
        break;
      case "WBC-Rotor":
        setVehicleRotorData();
        break;
      case "WBC-Calipers":
      case "Calipers":
        setVehicleBrakesData();
        break;
      case "Interior-Leather":
      case "Interior":
        setVehicleInteriorData();
        break;
      case "Interior-Trim":
        setVehicleTrimData();
        //setVehicleHeadlinerData();  //temp remove of the Headliner
        break;
      case "Packages-Performance":
      case "Packages-DriverAssistance":
      case "Packages-Winter":
      case "Packages-InternetRadio":
      case "Packages-CarbonFiber":
        setVehiclePackagesData();
        break;
      case "Accessories":
        setOptionsAccessoriesData();
        break;
      case "Save":
        setSavePreviewData();
        break;
      default:
        noActionRequire();
    }

    if (step == "Save") {
      $("#wizard-footer").addClass("last-step");
      $(".mobile-footer").addClass("last-step");
    } else {
      $("#wizard-footer").removeClass("last-step");
      $(".mobile-footer").removeClass("last-step");
    }

    //ste the current active tab index
    UserPreference.CurrentActiveTab = step;
    activeTabIndex = step;

    //hide the Summary information aside
    closeSummaryInformation();

    //Setting up values to  session storage
    //setSessionItem("UserPreference", JSON.stringify(UserPreference));
  } catch (error) {
    console.log("Error in navigate step : " + error.message);
  }
}

function wizardStepSetup() {
  if (isModel.REVERO()) {
    navigateAction("Exterior");
  } else if (isModel.REVEROGT()) {
    navigateAction("Exterior-Paint");
  } else if (isModel.REVEROGTS()) {
    navigateAction("Exterior-Paint");
  } else {
    navigateAction("Exterior-Paint");
  }
}

function getDefaultConfiguration() {
  if (isModel.REVERO()) {
    UserPreference.Vehicle.Exterior.Code = "S4";
    UserPreference.Vehicle.Exterior.Description = "Pacific Fog (silver)";
    UserPreference.Vehicle.Wheel.Code = "212";
    UserPreference.Vehicle.Wheel.Description = "22'' Dune Twist silver";
    UserPreference.Vehicle.Brake.Code = "230";
    UserPreference.Vehicle.Brake.Description = "Grey calipers";
    UserPreference.Vehicle.Interior.Code = "5K";
    UserPreference.Vehicle.Interior.Description =
      "Palisades Single-tone leather";

    navigationItems = [
      "Model",
      "Exterior",
      "Wheels",
      "Calipers",
      "Interior",
      "Save",
    ];
  } else if (isModel.REVEROGT()) {
    UserPreference.Vehicle.Exterior.Code = "K2";
    UserPreference.Vehicle.Exterior.Description = "Borrego Black";

    UserPreference.Vehicle.ExteriorTrim.Code = "7BX";
    UserPreference.Vehicle.ExteriorTrim.Description = "Standard Finish Package";

    UserPreference.Vehicle.Wheel.Code = "219";
    UserPreference.Vehicle.Wheel.Description = "21'' CASCADE SILVER";

    UserPreference.Vehicle.Brake.Code = "230";
    UserPreference.Vehicle.Brake.Description = "Black";

    UserPreference.Vehicle.Rotor.Code = "222";
    UserPreference.Vehicle.Rotor.Description = "Standard";

    UserPreference.Vehicle.Interior.Code = "8K";
    UserPreference.Vehicle.Interior.Description = "Palisades-Perforated";

    UserPreference.Vehicle.Trim.Code = "427";
    UserPreference.Vehicle.Trim.Description = "Lace Oak Wood";

    UserPreference.Vehicle.Headliner.Code = "481_BLACK";
    UserPreference.Vehicle.Headliner.Description = "Ultra Suede Black";

    UserPreference.Vehicle.OptionsNAccessories = [];
  } else if (UserPreference.Vehicle.ProductCode == "LNAMGTSK120") {
    UserPreference.Vehicle.Exterior.Code = "K2";
    UserPreference.Vehicle.Exterior.Description = "Borrego Black";

    UserPreference.Vehicle.ExteriorTrim.Code = "7B0";
    UserPreference.Vehicle.ExteriorTrim.Description = "Blackout Package";

    UserPreference.Vehicle.Wheel.Code = "214";
    UserPreference.Vehicle.Wheel.Description = "22'' Dune Twist Midnight";

    UserPreference.Vehicle.Brake.Code = "235";
    UserPreference.Vehicle.Brake.Description = "Red";

    UserPreference.Vehicle.Rotor.Code = "224";
    UserPreference.Vehicle.Rotor.Description = "Cross-Drilled";

    UserPreference.Vehicle.Interior.Code = "8K";
    UserPreference.Vehicle.Interior.Description = "Palisades-Perforated";

    UserPreference.Vehicle.Trim.Code = "428";
    UserPreference.Vehicle.Trim.Description = "Carbon Fiber 2.0 Trim";

    UserPreference.Vehicle.Headliner.Code = "481_BLACK";
    UserPreference.Vehicle.Headliner.Description = "Ultra Suede Black";

    UserPreference.Vehicle.OptionsNAccessories = [];
  } else {
    UserPreference.Vehicle.Exterior.Code = "S4";
    UserPreference.Vehicle.Wheel.Code = "219";
    UserPreference.Vehicle.Brake.Code = "230";
    UserPreference.Vehicle.Interior.Code = "5K";
  }
}

$(window).resize(function () {
  //mobile menu adjustment
  if ($(window).width() > 1024) {
    $(".cmn-toggle-switch").removeClass("active");
    $("#mobile-nav").slideUp(800);
  }

  //rerender configurator after resize
  var deviceTypeBeforeChange = deviceType;

  setTypeOfDevice();

  if (deviceTypeBeforeChange != deviceType) {
    getVehicleColorInformation(UserPreference.Vehicle.Exterior.Code, true);
  }
});

/*****Build and Apply Restrictions*****/

function getRestrictionsByModel(selectedCarModelCode) {
  $.each(CarConfiguratorRestrictions.carModels, function (key, carModel) {
    if (carModel.modelCode == selectedCarModelCode) {
      selectedCarRestrictions = carModel;
    }
  });

  applyExteriorRestrictions();
}

function getRestrictionsByExterior(selectedExteriorCode) {
  $.each(selectedCarRestrictions.exteriorList, function (key, exterior) {
    if (exterior.exteriorCode == selectedExteriorCode) {
      carRestrictions = exterior.restrictions;
    }
  });

  //remove old tooltips
  $("li.not-availible").tooltip("dispose");

  if (isModel.REVERO()) {
    applyWheelRestrictions();
    applyInteriorRestrictions();
    attachTooltipforRevero();
  } else {
    applyWheelRestrictions();
    applyCaliperRestrictions();
    applyInteriorRestrictions();
    attachTooltip();
  }
}

function applyExteriorRestrictions() {
  var exteriorColorList = [];

  $.each(selectedCarRestrictions.exteriorList, function (key, exterior) {
    exteriorColorList.push(exterior.exteriorCode);
  });

  $(".exterior-color-list li").addClass("not-availible");

  $.each(exteriorColorList, function (key, exteriorCode) {
    $.each($(".exterior-color-list li"), function (key, value) {
      if ($(value).data("sapcode") == exteriorCode) {
        $(value).removeClass("not-availible");
      }
    });
  });

  //CPQ system is not ready so adding UI restrictions
  $('li[data-sapcode="W4"]').addClass("not-availible");
}

function applyWheelRestrictions() {
  var wheelTypeList = carRestrictions.wheelList.split(",");

  $(".karma-wheel-list li").addClass("not-availible");

  $.each(wheelTypeList, function (key, wheelType) {
    $.each($(".karma-wheel-list li"), function (key, value) {
      if ($(value).data("sapcode") == wheelType) {
        $(value).removeClass("not-availible");
      }
    });
  });

  //CPQ system is not ready so adding UI restrictions
  //$('li[data-sapcode="21B"]').addClass("not-availible");
}

function applyCaliperRestrictions() {
  var caliperList = [];

  $.each(carRestrictions.brakeList, function (key, brake) {
    caliperList.push(brake.caliperCode);
  });

  $(".break-list li").addClass("not-availible");

  $.each(caliperList, function (key, caliperCode) {
    $.each($(".break-list li"), function (key, value) {
      if ($(value).data("sapcode") == caliperCode) {
        $(value).removeClass("not-availible");
      }
    });
  });
}

function applyInteriorRestrictions() {
  var interiorList = [];

  $.each(carRestrictions.interiorList, function (key, interior) {
    interiorList.push(interior.leatherCode);
  });

  $(".interior-list li").addClass("not-availible");

  $.each(interiorList, function (key, interiorCode) {
    $.each($(".interior-list li"), function (key, value) {
      if ($(value).data("sapcode") == interiorCode) {
        $(value).removeClass("not-availible");
      }
    });
  });

  //CPQ system is not ready so adding UI restrictions
  $('li[data-sapcode="0K"]').addClass("not-availible");
}

function applyRotorRestrictions(caliperCode) {
  var rotorList = [];

  $.each(carRestrictions.brakeList, function (key, brake) {
    if (brake.caliperCode == caliperCode) {
      rotorList = brake.rotorList.split(",");
    }
  });

  $(".rotor-list li").addClass("not-availible");

  $.each(rotorList, function (key, rotorCode) {
    $.each($(".rotor-list li"), function (key, value) {
      if ($(value).data("sapcode") == rotorCode) {
        $(value).removeClass("not-availible");
      }
    });
  });
}

function applyTrimRestrictions(leatherCode) {
  var trimList = [];

  $.each(carRestrictions.interiorList, function (key, interior) {
    if (interior.leatherCode == leatherCode) {
      trimList = interior.trimList.split(",");
    }
  });

  $(".trim-list li").addClass("not-availible");

  $.each(trimList, function (key, trimCode) {
    $.each($(".trim-list li"), function (key, value) {
      if ($(value).data("sapcode") == trimCode) {
        $(value).removeClass("not-availible");
      }
    });
  });

  //CPQ system is not ready so adding UI restrictions
  //$('li[data-sapcode="42B"]').addClass("not-availible");
}

function applyHeadlinerRestrictions(leatherCode) {
  var headlinerList = [];

  $.each(carRestrictions.interiorList, function (key, interior) {
    if (interior.leatherCode == leatherCode) {
      headlinerList = interior.headlinerList.split(",");
    }
  });

  $(".headliner-list li").addClass("not-availible");

  $.each(headlinerList, function (key, headlinerCode) {
    $.each($(".headliner-list li"), function (key, value) {
      if ($(value).data("sapcode") == headlinerCode) {
        $(value).removeClass("not-availible");
      }
    });
  });
}

function setTrimNHeadlinerDefault(leatherCode) {
  $.each(carRestrictions.interiorList, function (key, interior) {
    if (interior.leatherCode == leatherCode) {
      UserPreference.Vehicle.Headliner.Code = interior.headlinerList.split(
        ","
      )[0];
      UserPreference.Vehicle.Trim.Code = interior.trimList.split(",")[0];
    }
  });
}

function applyRestrictions(availibleInteriorCodes) {
  var codes = availibleInteriorCodes.split(",");
  $(".interior-list li").hide();
  $.each(codes, function (key, interiorCode) {
    $.each($(".interior-list li"), function (key, value) {
      if ($(value).data("sapcode") == interiorCode) {
        $(value).show();
      }
    });
  });
}

function attachTooltip() {
  //for not availible tooltip
  $.each($("li.not-availible"), function (key, element) {
    if (!$(element).hasClass("coming-soon")) {
      $(element).tooltip({
        placement: "bottom",
        title:
          "Sorry, our design says these colors don't work together and they won't budge. You know how these people are.",
      });
    }
  });
}

function attachTooltipforInt(TabName) {
  if (TabName == "Trim") {
    $.each($("li.not-availible"), function (key, element) {
      $(element).tooltip({
        placement: "bottom",
        title:
          "This trim option is not available with the selected leather option. Please change the leather option to proceed with this selection.",
      });
    });
  }
  if (TabName == "Leather") {
    $.each($("li.not-availible"), function (key, element) {
      $(element).tooltip({
        placement: "bottom",
        title:
          "This leather option is only available with the “Carbon Fiber Trim”. Please change the Trim option to proceed with this selection.",
      });
    });
  }
}

function attachTooltipforRevero() {
  $.each($("li.not-availible"), function (key, element) {
    $(element).tooltip({
      placement: "bottom",
      title:
        "This interior option is not available with the selected exterior option. Please change the exterior option to proceed with this selection.",
    });
  });
}

/*** Tiles Sort based on the price */
function reArrangeTilesbyPrice() {
  try {
    //Desktop exterior
    var extcodes = [];
    $(".desktop-content .exterior-color-list li").each(function () {
      var extcode = $(this).data("sapcode");
      if (extcodes.indexOf(extcode) !== -1) {
        $(this).remove();
      } else {
        extcodes.push(extcode);
      }
    });
    $(".desktop-content .exterior-color-list").html(
      $(".desktop-content .exterior-color-list li").sort(sortDOMList)
    );

    //Desktop exterior Trim
    var exttrimcodes = [];
    $(".desktop-content .exterior-trim-list li").each(function () {
      var exttrimcode = $(this).data("sapcode");
      if (exttrimcodes.indexOf(exttrimcode) !== -1) {
        $(this).remove();
      } else {
        exttrimcodes.push(exttrimcode);
      }
    });
    $(".desktop-content .exterior-trim-list").html(
      $(".desktop-content .exterior-trim-list li").sort(sortDOMList)
    );

    //desktop -  wheel list
    var wheelscodes = [];
    $(".desktop-content .karma-wheel-list li").each(function () {
      var wheelscode = $(this).data("sapcode");
      if (wheelscodes.indexOf(wheelscode) !== -1) {
        $(this).remove();
      } else {
        wheelscodes.push(wheelscode);
      }
    });
    $(".desktop-content .karma-wheel-list").html(
      $(".desktop-content .karma-wheel-list li").sort(sortDOMList)
    );

    //desktop - rotor-list
    var rotorscodes = [];
    $(".desktop-content .rotor-list li").each(function () {
      var rotorscode = $(this).data("sapcode");
      if (rotorscodes.indexOf(rotorscode) !== -1) {
        $(this).remove();
      } else {
        rotorscodes.push(rotorscode);
      }
    });
    $(".desktop-content .rotor-list").html(
      $(".desktop-content .rotor-list li").sort(sortDOMList)
    );

    //desktop break-list
    var breakscodes = [];
    $(".desktop-content .break-list li").each(function () {
      var breakcode = $(this).data("sapcode");
      if (breakscodes.indexOf(breakcode) !== -1) {
        $(this).remove();
      } else {
        breakscodes.push(breakcode);
      }
    });
    $(".desktop-content .break-list").html(
      $(".desktop-content .break-list li").sort(sortDOMList)
    );

    //desktop - interior-list
    var intercodes = [];
    $(".desktop-content .interior-list li").each(function () {
      var intercode = $(this).data("sapcode");
      // console.log(extcodes.indexOf(extcode) !== -1);
      if (intercodes.indexOf(intercode) !== -1) {
        $(this).remove();
      } else {
        intercodes.push(intercode);
      }
    });
    $(".desktop-content .interior-list").html(
      $(".desktop-content .interior-list li").sort(sortDOMList)
    );

    //desktop - trim-list
    var intertrimcodes = [];
    $(".desktop-content .trim-list li").each(function () {
      var intertrimcode = $(this).data("sapcode");
      // console.log(extcodes.indexOf(extcode) !== -1);
      if (intertrimcodes.indexOf(intertrimcode) !== -1) {
        $(this).remove();
      } else {
        intertrimcodes.push(intertrimcode);
      }
    });
    $(".desktop-content .trim-list").html(
      $(".desktop-content .trim-list li").sort(sortDOMList)
    );

    //mobile exterior
    var mextcodes = [];
    $(".mobile-content .exterior-color-list li").each(function () {
      var mextcode = $(this).data("sapcode");
      if (mextcodes.indexOf(mextcode) !== -1) {
        $(this).remove();
      } else {
        mextcodes.push(mextcode);
      }
    });
    $(".mobile-content .exterior-color-list").html(
      $(".mobile-content .exterior-color-list li").sort(sortDOMList)
    );

    //mobile exterior trim
    var mexttrimcodes = [];
    $(".mobile-content .exterior-trim-list li").each(function () {
      var mexttrimcode = $(this).data("sapcode");
      if (mexttrimcodes.indexOf(mexttrimcode) !== -1) {
        $(this).remove();
      } else {
        mexttrimcodes.push(mexttrimcode);
      }
    });
    $(".mobile-content .exterior-trim-list").html(
      $(".mobile-content .exterior-trim-list li").sort(sortDOMList)
    );

    //mobile wheel list
    var mwheelscodes = [];
    $(".mobile-content .karma-wheel-list li").each(function () {
      var mwheelscode = $(this).data("sapcode");
      if (mwheelscodes.indexOf(mwheelscode) !== -1) {
        $(this).remove();
      } else {
        mwheelscodes.push(mwheelscode);
      }
    });
    $(".mobile-content .karma-wheel-list").html(
      $(".mobile-content .karma-wheel-list li").sort(sortDOMList)
    );

    //mobile rotor list
    var mrotorscodes = [];
    $(".mobile-content .rotor-list li").each(function () {
      var mrotorscode = $(this).data("sapcode");
      if (mrotorscodes.indexOf(mrotorscode) !== -1) {
        $(this).remove();
      } else {
        mrotorscodes.push(mrotorscode);
      }
    });
    $(".mobile-content .rotor-list").html(
      $(".mobile-content .rotor-list li").sort(sortDOMList)
    );

    //mobile break list
    var mbreakscodes = [];
    $(".mobile-karma .break-list li").each(function () {
      var mbreakscode = $(this).data("sapcode");
      if (mbreakscodes.indexOf(mbreakscode) !== -1) {
        $(this).remove();
      } else {
        mbreakscodes.push(mbreakscode);
      }
    });
    $(".mobile-karma .break-list").html(
      $(".mobile-karma .break-list li").sort(sortDOMList)
    );

    //sorting based on interior price mobile
    var mintercodes = [];
    $(".mobile-content .inter-mobile li").each(function () {
      var mintercode = $(this).data("sapcode");
      if (mintercodes.indexOf(mintercode) !== -1) {
        $(this).remove();
      } else {
        mintercodes.push(mintercode);
      }
    });
    $(".mobile-content .inter-mobile").html(
      $(".mobile-content .inter-mobile li").sort(sortDOMList)
    );

    //mobile - trim-list
    var mintertrimcodes = [];
    $(".mobile-content .trim-list li").each(function () {
      var mintertrimcode = $(this).data("sapcode");
      if (mintertrimcodes.indexOf(mintertrimcode) !== -1) {
        $(this).remove();
      } else {
        mintertrimcodes.push(mintertrimcode);
      }
    });
    $(".mobile-content .trim-list").html(
      $(".mobile-content .trim-list li").sort(sortDOMList)
    );
  } catch (error) {
    console.log("Error in reArrangeTilesbyPrice : " + error.message);
  }
}

/************************************* Utility Functions - Does not require code changes ************************/

//type of device desktop/tab/mobile
function setTypeOfDevice() {
  var sWidth = $(document).width();

  if (sWidth >= 992) {
    deviceType = "desktop";
  } else if (sWidth >= 768 && sWidth <= 991) {
    deviceType = "tab";
  } else if (sWidth < 767) {
    deviceType = "mobile";
  } else {
    deviceType = "Unknown";
  }
}

//type if mobile
var isMobile = {
  Android: function () {
    return navigator.userAgent.match(/Android/i);
  },
  BlackBerry: function () {
    return navigator.userAgent.match(/BlackBerry/i);
  },
  iOS: function () {
    return navigator.userAgent.match(/iPhone|iPad|iPod/i);
  },
  Opera: function () {
    return navigator.userAgent.match(/Opera Mini/i);
  },
  Windows: function () {
    return navigator.userAgent.match(/IEMobile/i);
  },
  any: function () {
    return (
      isMobile.Android() ||
      isMobile.BlackBerry() ||
      isMobile.iOS() ||
      isMobile.Opera() ||
      isMobile.Windows()
    );
  },
};

var isBrowser = {
  IE: function () {
    return navigator.userAgent.match(/MSIE|Trident|Edge/i);
  },
};

//model information
var isModel = {
  REVERO: function () {
    return UserPreference.Vehicle.ProductCode == "J977K1" ||
      UserPreference.Vehicle.ProductCode == "J976K1"
      ? true
      : false;
  },
  REVEROGT: function () {
    return UserPreference.Vehicle.ProductCode == "LNAMGTXK120" ? true : false;
  },
  REVEROGTS: function () {
    return UserPreference.Vehicle.ProductCode == "LNAMGTSK120" ? true : false;
  },
};

//show wizard tabs based on the index
function showTab(index, subindex) {
  if (UserPreference.Vehicle.Exterior.Code == "W4") {
    $("#karma-info-window").modal({
      backdrop: "static",
      keyboard: false,
    });
    return false;
  } else {
    $("#rootwizard").bootstrapWizard("show", index);
    $("#rootwizardMobile").bootstrapWizard("show", index);

    if (subindex) {
      index = subindex;
      var subNavigationLink = $(
        ".subtabs_navigation .nav-link[data-index=" + subindex + "]"
      );
      $(subNavigationLink).click();
    }
  }
}

//show wizard tabs based on the index
function showHideTab(index, flag) {
  if (flag) {
    if (deviceType == "desktop") {
      $("#rootwizard").bootstrapWizard("display", index);
    } else {
      $("#rootwizardMobile").bootstrapWizard("display", index);
    }
  } else {
    if (deviceType == "desktop") {
      $("#rootwizard").bootstrapWizard("hide", index);
    } else {
      $("#rootwizardMobile").bootstrapWizard("hide", index);
    }
  }
}

//store value in session storage for after refresh use
function setSessionItem(key, data) {
  window.sessionStorage.setItem(key, data);
}

//get value form session storage
function getSessionItem(key) {
  return window.sessionStorage.getItem(key);
}

//remove from session storage
function removeSessionItem(key) {
  window.sessionStorage.removeItem(key);
}

//clear session storage
function clearSessionItem() {
  window.sessionStorage.clear();
}

//show processing indicator
function showProcessIndicator(selector) {
  $.blockUI.defaults.message =
    "<img src='/_ui/configurator2/images/loading.gif' class='loading-icon' >";

  if (selector) {
    $(selector).block();
  } else {
    $.blockUI();
  }
}

//hide processing indicator
function hideProcessIndicator(selector) {
  if (selector) {
    $(selector).unblock();
  } else {
    $.blockUI();
  }
}

//get client id from the google analytics
function getClientId() {
  var tracker = ga.getAll()[0];
  if (tracker) {
    clientid = tracker.get("clientId");
  }
  return clientid;
}

//build the url and copy to clipboard
function copyLinkToClipBoard() {
  var copyURL =
    window.location.origin +
    "/saveConfig/myconfig?orderCode=" +
    UserPreference.CustomerProfile.OrderId;
  createElementWithValue(copyURL);
  selectAllText();
  copyToClipBoard();
}

//create the element
function createElementWithValue(text) {
  copyLinkTextArea = document.createElement("textArea");
  copyLinkTextArea.setAttribute("class", "copy-text");
  copyLinkTextArea.value = text;
  document.body.appendChild(copyLinkTextArea);
}

//browser compatibility for select the text which we will copy
function selectAllText() {
  var range, selection;
  if (isMobile.iOS()) {
    range = document.createRange();
    range.selectNodeContents(copyLinkTextArea);
    selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyLinkTextArea.setSelectionRange(0, 999999);
  } else {
    copyLinkTextArea.select();
  }
}

//browser command to copy
function copyToClipBoard() {
  document.execCommand("copy");
  document.body.removeChild(copyLinkTextArea);
}

//sort the object keys
function getSortedObject(object) {
  var sortedObject = {};

  var keys = Object.keys(object);
  keys.sort();

  for (var i = 0, size = keys.length; i < size; i++) {
	 if(i == 1 || i == 2 || i==4 ){
		  key = keys[i];
		    value = object[key];
		    sortedObject[key] = value;
	}
  
  }

  return sortedObject;
}

function getSortedObjectforInterior(object) {
	  var sortedObject = {};

	  var keys = Object.keys(object);
	  keys.sort();

	  for (var i = 0, size = keys.length; i < size; i++) {
			  key = keys[i];
			    value = object[key];
			    sortedObject[key] = value;
	  
	  }

	  return sortedObject;
	}
//sort the object keys
function getReverseSortedObject(object) {
  var sortedObject = {};

  var keys = Object.keys(object);
  keys.sort().reverse();

  for (var i = 0, size = keys.length; i < size; i++) {
    key = keys[i];
    value = object[key];
    sortedObject[key] = value;
  }

  return sortedObject;
}

function sort_li(a, b) {
  var bPrice = $(b).data("price");
  var aPrice = $(a).data("price");
  if (isValidInteger(aPrice) && isValidInteger(bPrice)) {
    return parseInt(bPrice) < parseInt(aPrice) ? 1 : -1;
  }
}

// sort the DOM using price attribute
function sortDOMList(a, b) {
  var bPrice = $(b).data("price");
  var aPrice = $(a).data("price");
  return aPrice - bPrice;
}

//Return distance between 2 latitude and longitude in KM
function GetDistanceFromLatLon(lat1, lon1, lat2, lon2) {
  var R = 6371; // Radius of the earth in km
  var dLat = deg2rad(lat2 - lat1); // deg2rad below
  var dLon = deg2rad(lon2 - lon1);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c; // Distance in km
  return d;
}

//converter degree to radian
function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

/*Mobile Menu Accordion */
$("body").on("click", ".profile-popup-mobile", function () {
  $("#profilePopup").show();
  $(".user-link-overlay").show();
  $(".footer").css("z-index", "auto");
  $("body").addClass("noscroll");
  $("#mobile-nav").hide();
  $("#hamburger").removeClass("active");
  profileData();
});

var toggles = $(".cmn-toggle-switch");

function toggleHandler(toggle) {
  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    if ($(this).hasClass("active") === true) {
      $(this).removeClass("active");
      $("#mobile-nav").stop().slideUp(800);
    } else {
      $(this).addClass("active");
      $("#mobile-nav").stop().slideDown(800);
    }
  });
}

for (var i = toggles.length - 1; i >= 0; i--) {
  var toggle = toggles[i];
  toggleHandler(toggle);
}

/*Mobile Menu Accordion */

//Is valid number
function isValidInteger(num) {
  return (num ^ 0) === num;
}

//subtabs_navigation ==> subtablist
