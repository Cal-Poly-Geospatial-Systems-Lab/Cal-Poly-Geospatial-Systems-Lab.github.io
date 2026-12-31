# Our Equipment
## Ground Survey
We use Trimble R8S receivers and TSC3 data collectors to conduct 3-4 hour static point surveys before every flight.
After post-processing with the National Geodetic Survey's Online Positioning User Service (NGS OPUS), the location of each point is known to a very high level of accuracy, typically within 1 cm.
During aerial surveys, ground control targets are positioned on each surveyed point.
The ground control targets are used when processing imagery after the flight to reduce error in orthomosaics and other imagery products.
<div class="image-pair" style="--imagePair-colGap: 3rem; --imagePair-maxHeight: 32rem;">
  <figure>
    <img src="{{ '/assets/images/equipment/trimble-r8s.webp' | relative_url }}"
         alt="Trimble R8S receiver">
    <figcaption>Trimble R8S receiver</figcaption>
  </figure>
  <!-- https://geomaticslandsurveying.com/product/trimble-r8s/ -->

  <figure>
    <img src="{{ '/assets/images/equipment/trimble_tsc3.webp' | relative_url }}"
         alt="Trimble TSC3 data collector">
    <figcaption>Trimble TSC3 data collector</figcaption>
  </figure>
  <!-- https://www.precision-geosystems.com/product/trimble-tsc3-data-collector-trimble-access-v2017-23-demo -->
</div>

<!-- add image of ground control target? -->

## Aircraft
We primarily use an Inspired Flight IF1200 hexacopter to conduct aerial surveys.
We also have an AeroVironment Vapor-55 helicopter.
Both aircraft are battery-powered and can survey more than 400 acres in one day under optimal conditions.
Additionally, both aircraft use rigid mounts for the sensor payload, so the cameras capture nadir imagery.
<div class="image-pair">
  <figure>
    <img src="{{ '/assets/images/equipment/IF1200.webp' | relative_url }}"
         alt="Inspired Flight IF1200 on launchpad with payload attached">
    <figcaption>IF1200 with sensor payload</figcaption>
  </figure>

  <figure>
    <img src="{{ '/assets/images/equipment/vapor55.webp' | relative_url }}"
         alt="AeroVironment Vapor-55 on airstrip with payload attached">
    <figcaption>Vapor-55 with sensor payload</figcaption>
  </figure>
</div>

## Sensors
Our sensor payload consists of a Sony α6000 RGB camera, MicaSense Altum multispectral camera, and YellowScan Explorer LiDAR scanner.
The Altum captures six separate bands: blue, green, red, red edge, near infrared (NIR), and long-wave infrared (LWIR - thermal).
The LiDAR scanner pulses a 1556 nm short-wave infrared (SWIR) laser at 500 kHz and records up to five returns per pulse.

All three sensors record data simultaneously during every flight.
For each project site, we select an appropriate flight speed and altitude to capture the highest resolution data in the available time.
The ground sample distance (GSD) of the RGB imagery ranges from ~0.94" (2.38 cm) to ~0.15" (0.38 cm), and the ground resolution of the Altum ranges from ~2.07" (5.25 cm) to ~0.33" (0.84 cm).
The LiDAR point density ranges from 100 points/m<sup>2</sup> to 2,500 points/m<sup>2</sup>.
<div class="image-pair" style="--imagePair-imageHeight: 16rem">
  <figure>
    <img src="{{ '/assets/images/equipment/sony_a6000.jpg' | relative_url }}"
         alt="Sony a6000 RGB camera">
    <figcaption>Sony α6000 RGB camera</figcaption>
  </figure>
  <!-- https://www.amazon.com/Sony-Mirrorless-Digitial-3-0-Inch-16-50mm/dp/B00I8BICB2 -->

  <figure>
    <img src="{{ '/assets/images/equipment/micasense_altum.webp' | relative_url }}"
         alt="MicaSense Altum multispectral camera">
    <figcaption>MicaSense Altum multispectral camera</figcaption>
  </figure>
  <!-- https://www.uwrapid.org/rapid-equipment-portfolio/micasense-altum-multispectral-camera -->
</div>
<div class="image-single" style="--imageSingle-imageWidth: 50%; --imageSingle-imageHeight: 16rem">
  <figure>
    <img src="{{ '/assets/images/equipment/yellowscan_explorer.webp' | relative_url }}"
         alt="YellowScan Explorer LiDAR scanner">
    <figcaption>YellowScan Explorer LiDAR scanner</figcaption>
    <!-- https://www.yellowscan.com/our-history/ -->
  </figure>
</div>