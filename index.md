<!-- This is the main home page -->
# Overview
<!-- if have approval to use Cal Poly seal: src="assets/images/LOGO.webp" -->
<figure style="text-align: center; margin: 1rem;">
  <img src="{{ '/assets/images/LOGO_noCalPoly.webp' | relative_url }}" alt="GSRL Logo" style="width: 28rem; max-width: 100%; height: auto;">
</figure>
<strong>
The Cal Poly Geospatial Systems Research Laboratory (GSRL) is a multidisciplinary group that brings students and faculty together to create high-resolution 2-D and 3-D models of forests, rangelands, watersheds, and agricultural sites.
The data are used for projects at Cal Poly and beyond in wildfire mitigation, ecosystem monitoring, and agricultural management.
</strong>

Official Cal Poly site: [https://cafes.calpoly.edu/animal-science/geospatial-systems-lab](https://cafes.calpoly.edu/animal-science/geospatial-systems-lab).\
Additional article: [https://cafes.calpoly.edu/cultivate-spring-2025/geospatial-systems](https://cafes.calpoly.edu/cultivate-spring-2025/geospatial-systems).

<!-- Sam's original video: src="https://www.youtube.com/embed/f-Q38AWNYEo" title="Cal Poly Geospatial Systems Laboratory - Architecture Graveyard LiDAR"-->
<figure style="width: 100%; margin: 0; text-align: center;">
  <iframe
    src="https://www.youtube.com/embed/2TpTgQbdPrE"
    title="Cal Poly Geospatial Systems Demonstration"
    style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen>
  </iframe>
  <figcaption>Colorized point cloud of Poly Canyon at Cal Poly, SLO. Video created by Sam Ericksen '25.</figcaption>
</figure>

# Our Work
We aggregate ground and aerial survey data to create several products.
These files can be final deliverables on their own, or they can be the basis for further analysis by students/faculty in our lab or external groups.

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

# Example Projects
## Wildfire Fuel Assessment - Pico Creek in San Simeon, CA
<div class="image-single">
  <figure>
    <img src="{{ '/assets/images/projects/picoCreek/picoCreek26_orthoRGB_small_32x.webp' | relative_url }}"
         alt="RGB orthomosaic of Pico Creek near San Simeon">
    <figcaption>RGB orthomosaic of Pico Creek near San Simeon, CA</figcaption>
  </figure>
</div>

<div class="image-pair">
  <figure>
    <img src="{{ '/assets/images/projects/picoCreek/picoCreek26_dtmHS_small_16x.webp' | relative_url }}"
         alt="Hillshade of the Pico Creek digital terrain model">
    <figcaption>Hillshade of Pico Creek digital terrain model (DTM)</figcaption>
  </figure>

  <figure>
    <img src="{{ '/assets/images/projects/picoCreek/picoCreek26_dsmHS_small_16x.webp' | relative_url }}"
         alt="Hillshade of the Pico Creek digital surface model">
    <figcaption>Hillshade of Pico Creek digital surface model (DSM)</figcaption>
  </figure>
</div>

## Lettuce Fusarium Wilt Disease Analysis - Guadalupe, CA
<div class="image-single">
  <figure>
    <img src="{{ '/assets/images/projects/lettuce/lettuce3512_small_32x.webp' | relative_url }}"
         alt="Multispectral orthomosaic of a lettuce plot near Guadalupe">
    <figcaption>Multispectral orthomosaic of lettuce plot near Guadalupe, CA. Treatment area is discernible in middle of image.</figcaption>
  </figure>
</div>

<div class="image-single">
  <figure>
    <img src="{{ '/assets/images/projects/lettuce/lettuce3512_maybeDisease.webp' | relative_url }}"
         alt="Lettuce fusarium wilt disease visible in an orthomosaic">
    <figcaption>Lettuce fusarium wilt disease as seen in orthomosaic of Guadalupe lettuce plot</figcaption>
  </figure>
</div>

## Lemon Orchard Mapping - Bartleson Ranch in Arroyo Grande, CA
<div class="image-single">
  <figure>
    <img src="{{ '/assets/images/projects/bartlesonRanch/bartleson4b_orthoRGB_small_16x.webp' | relative_url }}"
         alt="RGB orthomosaic of a lemon plot at Bartleson Ranch">
    <figcaption>RGB orthomosaic of Bartleson Ranch lemon plot in Arroyo Grande, CA.</figcaption>
  </figure>
</div>

<div class="image-single">
  <figure>
    <img src="{{ '/assets/images/projects/bartlesonRanch/bartleson4b_treeSegmentationMask_chm&ndvi_small_16x.webp' | relative_url }}"
         alt="Binary tree segmentation mask of the Bartleson Ranch lemon plot">
    <figcaption>Binary mask used for tree segmentation at Bartleson Ranch. Estimated canopy coverage: 32.4%. Created by aggregating data from CHM and NDVI orthomosaic.</figcaption>
  </figure>
</div>

---
<a href="https://www.flaticon.com/free-icons/drone" title="drone icons">Drone favicon created by Octopocto - Flaticon</a>