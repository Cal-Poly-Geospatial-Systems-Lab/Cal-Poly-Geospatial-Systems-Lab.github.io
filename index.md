<!-- This is the main home page -->
# Overview
<!-- if have approval to use Cal Poly seal: src="assets/images/LOGO.jpg" -->
<div style="text-align: center;">
  <img src="assets/images/LOGO_noCalPoly.jpg" alt="GSRL Logo" style="width: 350px; max-width: 100%; height: auto;">
</div>
<strong>
The Cal Poly Geospatial Systems Research Laboratory (GSRL) is a multidisciplinary group that brings students and faculty together to create high-resolution 2-D and 3-D models of forests, rangelands, and watersheds.
The data are used for projects at Cal Poly and beyond in wildfire mitigation, ecosystem monitoring, and agricultural management.
</strong>

Official Cal Poly site: [https://cafes.calpoly.edu/animal-science/geospatial-systems-lab](https://cafes.calpoly.edu/animal-science/geospatial-systems-lab).\
Additional article: [https://cafes.calpoly.edu/cultivate-spring-2025/geospatial-systems](https://cafes.calpoly.edu/cultivate-spring-2025/geospatial-systems).

<!-- Sam's original video: src="https://www.youtube.com/embed/f-Q38AWNYEo" -->
<div style="display: flex; justify-content: center;">
  <figure style="width: 100%; margin: 0; text-align: center;">
    <iframe
      src="https://www.youtube.com/embed/2TpTgQbdPrE"
      title="YouTube video player"
      style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen>
    </iframe>
    <figcaption>Colorized point cloud of Poly Canyon at Cal Poly, SLO. Video created by Sam Ericksen.</figcaption>
  </figure>
</div>

# Our Equipment
## Ground Survey
We use Trimble R8S receivers and TSC3 data collectors to conduct 3-4 hour static point surveys before every flight.
After post-processing with the National Geodetic Survey's Online Positioning User Service (NGS OPUS), the location of each point is known to a very high level of accuracy, typically within 1 cm.
During aerial surveys, ground control targets are positioned on each surveyed point.
The ground control targets are used when processing imagery after the flight to reduce error in orthomosaics and other imagery products.
<div style="display: flex; justify-content: center; align-items: flex-start; gap: 128px; flex-wrap: wrap;">
  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/trimble-r8s.webp" alt=""
         style="width: 100%; height: 400px; object-fit: contain;">
    <figcaption>Trimble R8S receiver </figcaption>
  </figure>
  <!-- https://geomaticslandsurveying.com/product/trimble-r8s/ -->

  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/trimble_tsc3.webp" alt=""
         style="width: 100%; height: 400px; object-fit: contain;">
    <figcaption>Trimble TSC3 data collector</figcaption>
  </figure>
  <!-- https://www.precision-geosystems.com/product/trimble-tsc3-data-collector-trimble-access-v2017-23-demo -->
</div>

<!-- image of ground control target? -->

## Aircraft
We primarily use an Inspired Flight IF1200 hexacopter to conduct aerial surveys.
We also have an AeroVironment Vapor-55 helicopter.
Both aircraft are battery-powered and can survey more than 400 acres in one day under optimal conditions.
Additionally, both aircraft use rigid mounts for the sensor payload, so the cameras capture nadir imagery.

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/IF1200.webp" alt="Inspired Flight IF1200 on launchpad with payload attached"
         style="width: 100%; height: auto;">
    <figcaption>IF1200 with sensor payload</figcaption>
  </figure>

  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/vapor55.webp" alt="AeroVironment Vapor-55 on airstrip with payload attached"
         style="width: 100%; height: auto;">
    <figcaption>Vapor-55 with sensor payload</figcaption>
  </figure>
</div>

## Sensors
Our sensor payload consists of a Sony α6000 RGB camera, MicaSense Altum multispectral camera, and YellowScan Explorer LiDAR scanner.
The Altum captures six separate bands: blue, green, red, red edge, near infrared (NIR), and long-wave infrared (LWIR - thermal).
The LiDAR scanner pulses a 1556 nm short-wave infrared (SWIR) laser at 500 kHz and records up to five returns per pulse.

All three sensors record data simultaneously during every flight.
For each project site, we select an appropriate flight speed and altitude to capture the highest resolution data in the available time.
The ground sample distance (GSD) of the RGB imagery ranges from ~0.94" (2.38 cm) to ~0.15" (0.38 cm), and the ground resolution of the Altum ranges from ~2.07" (5.25 cm) to ~0.33" (1.27 cm).
The LiDAR point density ranges from 100 points/m<sup>2</sup> to 2,500 points/m<sup>2</sup>.

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
  <figure style="width: 250px; max-width: 100%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/sony a6000.jpg" alt="Sony a6000 RGB camera"
         style="width: 100%; height: 250px; object-fit: contain;">
    <figcaption>Sony α6000 RGB camera</figcaption>
  </figure>
  <!-- https://www.amazon.com/Sony-Mirrorless-Digitial-3-0-Inch-16-50mm/dp/B00I8BICB2 -->

  <figure style="width: 250px; max-width: 100%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/micasense altum.webp" alt=""
         style="width: 100%; height: 250px; object-fit: contain;">
    <figcaption>MicaSense Altum multispectral camera</figcaption>
  </figure>
  <!-- https://www.uwrapid.org/rapid-equipment-portfolio/micasense-altum-multispectral-camera -->

  <figure style="width: 350px; max-width: 100%; margin: 0; text-align: center;">
    <img src="assets/images/equipment/yellowscan explorer.webp" alt=""
         style="width: 100%; height: 250px; object-fit: contain;">
    <figcaption>YellowScan Explorer LiDAR scanner</figcaption>
  </figure>
  <!-- https://www.yellowscan.com/our-history/ -->
</div>

# Our Work
After each flight, we aggregate the ground and aerial survey data to create several products.
Sometimes these files are final deliverables on their own.
Alternatively, they can used for further analysis by students and faculty in our lab or external groups.

## Classified and Colorized Point Clouds
We use YellowScan CloudStation to create point clouds from the YellowScan Explorer's raw data.
First, we adjust the trajectory according to post-processed base station coordinates to align scans with an appropriate projected coordinate system.
Then, we run a ground classification algorithm in ArcGIS Pro/QGIS and colorize the point clouds using Agisoft Metashape and custom R and python scripts.
The points can be colorized using RGB and/or multispectral imagery, vegetation indices like NDVI or NDRE, elevation, return intensity, advanced classification (trees, shrubs, grass, ground, etc.), and more.

## Digital Elevation Models (DEMs)
We use ArcGIS Pro and QGIS to create digital elevation models and hillshades from classified point clouds.
Digital surface models (DSMs) are created from the first returns, digital terrain models (DTMs) are created from points classified as ground, and canopy height models (CHMs) are created by calculating the difference between a DSM and DTM.
Hillshades simulate how shadows would be cast on the landscape.

## Orthomosaics
Before imagery is processed into orthomosaics, exterior orientation files are created in POSPac UAV to improve the accuracy of each image's geotag.
Since we use Trimble survey equipment for post-processed kinematics (PPK), the location of each image is known within a few centimeters.
We use Agisoft Metashape to stitch the images together into orthomosaics.
Ground control targets are deployed before flight and appear in the imagery, and are used to reduce projection error.

# Examples
## Wildfire Fuel Assessment - Pico Creek in San Simeon, CA
<figure style="width: auto; max-width: 100%; margin: 0; text-align: center;">
  <img src="assets/images/projects/picoCreek/picoCreek26_orthoRGB_small_32x.webp" alt=""
      style="width: 100%; height: auto;">
  <figcaption>RGB orthomosaic of Pico Creek near San Simeon, CA</figcaption>
</figure>

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/projects/picoCreek/picoCreek26_dtmHS_small_16x.webp" alt=""
         style="width: 100%; height: auto;">
    <figcaption>Hillshade of Pico Creek digital terrain model (DTM)</figcaption>
  </figure>

  <figure style="width: auto; max-width: 48%; margin: 0; text-align: center;">
    <img src="assets/images/projects/picoCreek/picoCreek26_dsmHS_small_16x.webp" alt=""
         style="width: 100%; height: auto;">
    <figcaption>Hillshade of Pico Creek digital surface model (DSM)</figcaption>
  </figure>
</div>

## Lettuce Fusarium Wilt Disease Analysis - Guadalupe, CA
<figure style="width: auto; max-width: 100%; margin: 0; text-align: center;">
  <img src="assets/images/projects/lettuce/lettuce3512_small_32x.webp" alt=""
      style="width: 100%; height: auto;">
  <figcaption>Multispectral orthomosaic of lettuce plot near Guadalupe, CA. Treatment area is discernible in middle of image.</figcaption>
</figure>
<figure style="width: auto; max-width: 100%; margin: 0; text-align: center;">
  <img src="assets/images/projects/lettuce/lettuce3512_maybeDisease.webp" alt=""
      style="width: 100%; height: auto;">
  <figcaption>Lettuce fusarium wilt disease as seen in orthomosaic of Guadalupe lettuce plot</figcaption>
</figure>

## Lemon Orchard Mapping - Bartleson Ranch in Los Berros, CA
<figure style="width: auto; max-width: 100%; margin: 0; text-align: center;">
  <img src="assets/images/projects/bartlesonRanch/bartleson4b_orthoRGB_small_16x.webp" alt=""
       style="width: 100%; height: auto;">
  <figcaption>RGB orthomosaic of Bartleson Ranch lemon plot in Los Berros, CA.</figcaption>
</figure>

<figure style="width: auto; max-width: 100%; margin: 0; text-align: center;">
  <img src="assets/images/projects/bartlesonRanch/bartleson4b_treeSegmentationMask_chm&ndvi_small_16x.webp" alt=""
       style="width: 100%; height: auto;">
  <figcaption>Binary mask used for tree segmentation at Bartleson Ranch. Estimated canopy coverage: 32.4%. Created by aggregating data from CHM and NDVI orthomosaic.</figcaption>
</figure>

---
<a href="https://www.flaticon.com/free-icons/drone" title="drone icons">Drone favicon created by Octopocto - Flaticon</a>
