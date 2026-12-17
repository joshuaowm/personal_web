# Site content

This file is the editable version of everything on your site.

**How to use it:** change anything here, add a project, cut a section, reword a line.
You can also leave comments after a heading like `## Projects -> make these shorter`.
Then tell me *"update the site from content.md"* and I'll rewrite `content.js` to match
and clear the comments once they're done.

**To take something off the site:** delete it here.

**Leave the headings and the label lines alone**, things like `- Tags:`, `- Category:`,
`- Link:`, `- Period:` and `- Logo:`. That's how I find each piece. The words after them
are yours.

**Writing style on this page:** no em dash, en dash, semicolon or colon in the sentences.
Hyphens stay inside real names like Sentinel-1, U-Net and HQ-SAM. Separators are commas.
Professional and technical, written plainly, never robotic.

---

## Profile

- Name: Joshua Owen Mangotang
- Hero line 1: Joshua Owen
- Hero line 2: Mangotang
- Role: AI4EO & Marine Scientist
- Email: joshuaowen1500@gmail.com
- Location: Bekasi, Indonesia
- Location link: https://en.wikipedia.org/wiki/Bekasi
- Photo: assets/img/Me.jpg

**Intro**

I started out as a marine science graduate and now I teach computers how to look at the ocean.
I am a recent graduate of a joint master's in the EMJM Copernicus Digital Earth programme on an Erasmus+
scholarship, working on the application of deep learning and computer vision for Earth
observation.

**Scholarship badge**

- Note: Funded by the Erasmus+ scholarship, Copernicus Master in Digital Earth
- Link: https://master-cde.eu/
- Logo: assets/img/cofund.png

**Links**

- LinkedIn: https://www.linkedin.com/in/joshuaowm/
- GitHub: https://github.com/joshuaowm

---

## Skills

Technical covers the languages, libraries and software used across the projects below.

### Technical
Python, R, C, SQL, JavaScript, Git, PyTorch, TensorFlow, scikit-learn, Pandas, GeoPandas,
FiftyOne, Flask, Leaflet.js, PySpark, Petastorm, AWS, YARN, SLURM, ArcGIS, QGIS, SNAP, Google
Earth Engine, PostgreSQL, PostGIS

### Research areas
Computer Vision, Deep Learning, Machine Learning, Distributed Computing, High Performance
Computing, Remote Sensing, Earth Observation, GIS, Marine Biodiversity, Coral Reef Ecology,
Conservation, Marine Pollution

### Languages
English (Main), Bahasa Indonesia (Native), French (Elementary), Portuguese (Elementary)

---

## Experience

Add another one by copying the block below. `Link:` turns the job title into a link.
`Type:` is the grey word under it, such as Internship. Leave either off and it does not show.

### Researcher at AXOLOTL Project
- Type: Internship
- Link: https://axolotl-project.eu/
- Location: Vannes, France
- Period: Jun 2025 – Sep 2025

AXOLOTL is a Horizon Europe project applying deep learning to marine biodiversity monitoring
and maritime surveillance. My contribution focused on the Autonomous Reef Monitoring Structures
(ARMS) imagery dataset, thousands of images of settlement plates recovered from the seabed and
colonised by marine organisms. I was responsible for exploring, structuring and preparing that
image data in Python using FiftyOne, and for assessing how well supervised, unsupervised and
interactive segmentation methods could automate parts of the biological annotation process.
Comparing these approaches showed where they genuinely support marine biologists and where
human expertise remains essential. Working between deep learning researchers and marine
taxonomists was the most valuable part, since the two fields rarely frame the same problem the
same way. The work continues in my master's thesis and in a submitted paper which is currently
under review.

---

## Education

Each entry can carry a logo. Put the file in `assets/img/logos/` and write its path on the
`Logo:` line. Empty for now, so no logo shows and the layout stays exactly as it is.

`Label:` is the grey programme name shown beside the school. Descriptions are off for every
entry, which keeps this section short. Write a paragraph under one if you want it back.

**Logos to add when you have them:** Copernicus Master in Digital Earth, Universite Bretagne
Sud, Paris Lodron Universitat Salzburg, Diponegoro University.

### Copernicus Master in Digital Earth
- Label: Erasmus Mundus Joint Master
- Period: Oct 2024 – Sep 2026
- Logo: *(none yet)*

#### M.Sc. Geodata Science at Université Bretagne Sud
- Role: Specialization Track
- Location: Vannes, France
- Period: Sep 2025 – Sep 2026
- Logo: *(none yet)*

#### M.Sc. Geoinformatics & Earth Observation at Paris Lodron Universität Salzburg
- Role: Host University
- Location: Salzburg, Austria
- Period: Oct 2024 – Sep 2026
- Logo: *(none yet)*

### B.Sc. Marine Science
- Label: *(none)*
- School: Diponegoro University
- Location: Semarang, Indonesia
- Period: Aug 2019 – May 2023
- Logo: *(none yet)*

---

## Project categories

The buttons above the projects. A project appears under a button when the button's name is on
that project's `Category:` line. The order here is the order the buttons appear.

- Artificial Intelligence
- Remote Sensing & GIS
- Big Data & Programming
- Field Work

---

## Projects

The order here is the order on the page.

Each project can show a link, a "Read more" pop-up, or both:
- Fill in `Link:` and `Link label:` and the card shows a link button.
- Write some sections and the card shows a "Read more" pop-up.
- Do neither and the card just shows the summary, with no button.

**Sections are free-form.** Name them whatever suits the project and use as many or as few as
you want. The **bold** line becomes the small heading in the pop-up, so keep the asterisks.
Leave a blank line inside a section to start a new paragraph. To show pictures in a section,
add one line per picture, like `![caption](assets/img/reports/yourfile.jpg)`, and they appear
below that section's text in the pop-up.

**Tags run broad to narrow**, from the subject or field down to the specific tool, so the first
tag says what the project is about and the last says what it was built with.

**Thumbnails are off right now.** Every card is title, summary, tags and a button, which keeps
the whole grid evenly weighted. To bring an image back on one project, add a line
`- Image: assets/img/projects/yourfile.jpg` to it. One card with a picture among thirteen
without will pull the eye straight to it, so it is worth doing all or none.

---

### Segmentation of ARMS Plate Imagery
- Tags: Computer Vision, Instance Segmentation, Benchmarking, Dataset Management, SAM
- Category: Artificial Intelligence, Remote Sensing & GIS
- Link: https://github.com/joshuaowm/arms-benchmark-thesis
- Link label: View on GitHub

**Summary**

Work on automating organism annotation in reef monitoring dataset imagery, beginning with
unsupervised segmentation during an internship and developing into an instance segmentation
benchmark for my thesis and paper.

**Background**

Autonomous Reef Monitoring Structures (ARMS) are standardised settlement plates deployed on the
seabed, later recovered and photographed. The resulting images hold a detailed record of
coastal biodiversity, but quantitative analysis requires every organism to be outlined
individually, which does not scale to the volume of plates a monitoring campaign produces.
Reducing that annotation cost was the problem throughout both phases of the work.

**Starting without labels**

The first phase, during my internship on the AXOLOTL project, tested how far the analysis could
go with no annotation at all. The workflow was built on the STEGO framework, cropping plate
images into a working dataset, precomputing a KNN step, training the segmentation from there
and producing segmentation plots for visual inspection.

The conclusion was that the unsupervised results were not good enough to build the rest of the
analysis on.

**Moving to a human in the loop**

The work then continued into my thesis with a shift in framing, from removing the annotator
entirely to keeping them in the loop for taxonomic identification while the model handles
delineation. That meant evaluating interactive segmentation, where a click or a bounding box
from the annotator guides the prediction, against fully automatic instance segmentation.

**Benchmark design**

The benchmark runs on the ARMS dataset, drawn from two contrasting sites in Belgium and Crete.
Six interactive models were evaluated, the generalist foundation models SAM, HQ-SAM, SAM 2 and
OSISeg against the specialists SegNext and SimpleClick, with Mask R-CNN and YOLO-seg as
automatic baselines.

Prompting strategies covered a single click, multiple clicks, clicks along the medial axis,
bounding boxes and multi-round correction, with training run in-domain, cross-site and on both
sites combined.

**Findings**

Bounding box prompts outperformed clicks by a clear margin, with SAM 2 and HQ-SAM leading
overall. Cross-site training reduced performance, while training on both sites together
recovered it and improved robustness on sites the model had not seen, which matters because
community composition varies between observatories.

Rare taxa accounted for most of the remaining variation, which is precisely where human
oversight is still required. The paper is currently under review.

---

### Distributed Training: BigEarthNet
- Tags: HPC, AWS EMR, Apache Spark, TensorFlow, Petastorm, Parquet
- Category: Artificial Intelligence, Big Data & Programming, Remote Sensing & GIS
- Link: https://github.com/joshuaowm/TensorFlowPyspark-for-BigEarthNet-Datasets
- Link label: View on GitHub

**Summary**

Experimental multi-GPU training of a land cover segmentation model on roughly half a million
Sentinel-1 and Sentinel-2 patches, with Spark and Petastorm feeding the cluster, to find where
the pipeline rather than the model becomes the limit.

**Dataset**

BigEarthNet v2.0 pairs 549,488 Sentinel-1 radar patches with Sentinel-2 optical patches across
ten European countries, labelled from the CORINE 2018 land cover database.

**The scaling constraint**

At this scale, the main limitation was data throughput, not the model itself. The GPUs could
sit idle if data was not delivered fast enough. Because of this, most of the engineering work
focused on making the data ingestion and streaming pipeline faster and more reliable.

**Architecture and pipeline**

Apache Spark on AWS EMR was used to preprocess the data and store it as Parquet files on Amazon
S3. Petastorm then streamed the data directly into TensorFlow, avoiding an unnecessary
intermediate copy.

The model was a multi-modal U-Net with late fusion. The radar and optical data were processed
in separate branches and combined later in the network. This was useful because radar can
provide information through cloud cover, while optical imagery provides richer spectral
information.

Training was tested using 1, 2 and 4 GPUs across different data volumes to see how well the
system scaled.

**Outcome**

The fused radar and optical model performed better than the single modality baselines, and data
throughput remained stable as the dataset size increased.

The most important part of the project, however, was identifying and fixing infrastructure
bottlenecks. These included a starved input pipeline, GPU driver conflicts, and memory
overflows caused by partition skew.

Overall, the key result was not just the model performance, but successfully building a
reliable multi-GPU training pipeline on a cloud cluster.

---

### Aircraft Detection with YOLOv8 and Faster R-CNN
- Tags: Computer Vision, Object Detection, Satellite Imagery, YOLOv8, Faster R-CNN, PyTorch
- Category: Artificial Intelligence, Remote Sensing & GIS
- Link: https://github.com/joshuaowm/aircraft_detection
- Link label: View on GitHub

**Summary**

A controlled comparison of single-stage and two-stage object detectors on satellite imagery,
focusing on the trade-off between inference speed and counting accuracy.

**Objective**

Single-stage detectors are generally faster, while two-stage detectors are often more accurate.
The goal was to measure this difference on overhead imagery and understand when each type of
detector starts to lose performance.

**Experimental setup**

YOLOv8 Nano was used as the single-stage detector. It predicts bounding boxes and class scores
in a single pass. Faster R-CNN with a ResNet-50 and FPN backbone was used as the two-stage
detector. It first generates region proposals and then classifies them.

The original polygon annotations were converted into axis-aligned bounding boxes. The 103
images were split chronologically into 63 training, 20 validation and 20 test scenes. This
helped prevent data leakage, where similar scenes could appear in both training and test sets.

Both models were trained for 10 epochs using the same data and conditions.

**Results**

Faster R-CNN produced aircraft counts closer to the ground truth, especially in dense scenes.
When images contained more than roughly 50 aircraft, YOLOv8 started missing more detections.

YOLOv8 was significantly faster, however. Each training epoch took about 15 seconds compared
with 46 seconds for Faster R-CNN, making it roughly 3 times faster to train per epoch, and
about 3.6 times faster at inference.

The results show a clear trade-off between accuracy and speed. Faster R-CNN provided better
counting performance in dense scenes, while YOLOv8 offered much higher throughput, making it
more suitable when large areas need to be processed quickly.

---

### DengAI: Forecasting Dengue Outbreaks
- Tags: Machine Learning, Time Series, Tabular Data, Weather Data, Feature Engineering, Random Forest, scikit-learn
- Category: Artificial Intelligence
- Link: https://github.com/joshuaowm/dengue_ai
- Link label: View on GitHub

**Summary**

An entry to DrivenData's DengAI competition, predicting weekly dengue cases in San Juan from
climate data, where feature engineering rather than model capacity halved the prediction error.

**The competition**

DengAI: Predicting Disease Spread is an open machine learning competition hosted by DrivenData.
The task is to forecast weekly dengue fever cases in San Juan, Puerto Rico, from approximately
18 years of climate records covering vegetation index, rainfall and temperature.

**Modelling challenge**

Transmission depends on temperature, humidity and rainfall through the mosquito population, but
the response is lagged rather than immediate. The target is also strongly right-skewed, with
most weeks quiet and rare outbreak weeks exceeding 400 cases. A model that accounts for neither
characteristic underfits.

**Approach**

A Random Forest regressor with a chronological 60/20/20 split to prevent look-ahead bias. Four
incremental experiments isolated the contribution of each step, adding lag features for the
delayed response, a log transform for the skew, rolling-window rainfall features and finally
feature selection.

**Results**

Test mean absolute error fell from 27.96 to 14.07, close to a 50 percent reduction, achieved
entirely through feature engineering rather than a larger model. The lag features and the log
transform contributed most of the improvement, consistent with the underlying epidemiology.

---

### Distributed Computing: FRACTAL LiDAR Benchmark
- Tags: Distributed Computing, LiDAR, AWS EMR, YARN, PySpark, MLlib
- Category: Big Data & Programming, Artificial Intelligence
- Link: https://github.com/joshuaowm/big-data-project
- Link label: View on GitHub

**Summary**

A scalability study of a distributed LiDAR point cloud classification pipeline, investigating
how additional cluster resources affect runtime and where scaling stops providing benefits.

**Dataset**

FRACTAL contains 100,000 airborne LiDAR point clouds covering 250 km² of French landscapes,
around 300 GB in total. The task is per-point classification into soil, vegetation, building
and water.

**Pipeline**

The pipeline used PySpark MLlib with Parquet on S3. Height normalisation and spectral features
such as NDVI and Excess Green were implemented in Spark SQL, followed by VectorAssembler,
StandardScaler and Random Forest.

Experiments ran on an AWS EMR cluster with eight r6i.2xlarge nodes, testing 8 to 32 executors
across 1, 5 and 10 percent data fractions. Each pipeline stage was timed separately.

**Results**

Feature engineering scaled almost linearly, dropping from roughly 20 to 6 seconds as executors
increased. Random Forest training stopped scaling beyond 16 to 24 executors, as shuffle
overhead began to outweigh the benefits of parallelisation.

F1 remained stable between 0.74 and 0.77, showing that scaling affected runtime rather than
model quality. The main finding was that executor allocation should be tuned per pipeline stage
rather than globally.

---

### SAR Displacement Mapping at Mount Etna
- Tags: InSAR, Sentinel-1, SNAP, SNAPHU
- Category: Remote Sensing & GIS
- Link: *(none, shows a report)*

**Summary**

An InSAR analysis using Sentinel-1 imagery to measure surface displacement associated with the
November 2024 eruption of Mount Etna.

**Context**

A joint project with Elouann Lucas. Mount Etna, the most active volcano in Europe, erupted on 10
November 2024. Two Sentinel-1 SLC acquisitions from before and after the eruption, found through
the ASF Data Search tool, were used to measure the ground movement it caused.

**Processing chain**

The InSAR workflow ran in SNAP. Both scenes were cut to the bursts covering the summit,
corrected with precise orbits and co-registered, then combined into an interferogram. An
external DEM removed the topographic phase, multilooking and Goldstein filtering cleaned the
result, and SNAPHU unwrapped the phase before it was converted to displacement and terrain
corrected.

![Differential interferogram after Goldstein filtering](assets/img/reports/etna_interferogram.jpg)

**Results**

The displacement map shows uplift on the western flank that grows towards the crater, reaching
about 5 cm in the satellite line of sight. This fits the mechanism described by the USGS, where
magma heats a hydrothermal system that pressurises and deforms the volcano. The scene did not
cover the eastern half of the massif, so that side remains unmeasured.

![Displacement map in metres over a Google Earth basemap](assets/img/reports/etna_displacement.jpg)

---

### Object Extraction from LiDAR Elevation Data
- Tags: Image Processing, Mathematical Morphology, Max-Tree, Attribute Profiles, DSM, Python
- Category: Big Data & Programming, Remote Sensing & GIS
- Link: https://github.com/joshuaowm/lidar_stadium_extraction
- Link label: View on GitHub

**Summary**

Extraction of stadium structures from a high resolution digital surface model of Liverpool
using morphological attribute filtering, without any training data.

**Rationale**

Detection of large structures does not necessarily require deep learning. Mathematical
morphology operates without labels, training or GPU resources and remains fully interpretable,
so the question was how far that approach extends on elevation data.

**Method**

A max-tree representation encodes the surface model as a hierarchy of nested connected
components. Filtering that hierarchy on attributes describing a stadium, namely large
footprint, elevation above ground, compactness and approximate circularity, isolates the target
structures. Interactive widgets were used to sweep each threshold and observe which nodes
persisted, which also served to characterise the behaviour of each attribute.

**Findings**

Area, height and compactness performed most of the separation, with circularity removing
elongated residuals such as roads. The two stadiums responded differently to the dynamics
attribute. Anfield showed little sensitivity to it, due to the relationship between its stands
and the surrounding roofline, whereas Goodison Park did. Attribute relevance therefore depends
on the local built context rather than being fixed in advance.

---

### Nusantara Earth Engine App
- Tags: Coastal Change, Sentinel-2, Google Earth Engine, JavaScript
- Category: Remote Sensing & GIS
- Link: https://code.earthengine.google.com/405e8354e85c12c05b2ab683c9450e21
- Link label: Open in Earth Engine

**Summary**

A Google Earth Engine application for exploring coastal change across the Indonesian
archipelago using harmonised Sentinel-2 imagery.

---

### Shoreline Change Analysis
- Tags: Change Detection, Raster Analysis, NDWI, R, Quarto
- Category: Remote Sensing & GIS
- Link: https://github.com/joshuaowm/shoReline_change_analysis
- Link label: View on GitHub

**Summary**

A Quarto workflow in R that maps how a coastline has moved across multiple years of satellite
imagery, using a water index to separate land from sea.

**The workflow**

The analysis is written as a Quarto document in R, so the code, the output and the explanation
live in one reproducible file. Raster scenes are loaded for each year in the comparison, which
means adding another year is a matter of rerunning the document rather than rebuilding the
analysis.

**Separating water from land**

The Normalized Difference Water Index is calculated for every scene, contrasting reflectance
bands to make water stand out from everything around it. Thresholding and masking that index
reduces each raster to a clean water surface, which is the part that actually defines where the
shoreline sits.

**From raster to shoreline**

Each masked raster is converted into polygons, turning the water surface into a vector boundary
that can be compared directly between years. Overlaying those boundaries year on year shows
where the coast has retreated and where it has built out, which is the output the whole
workflow exists to produce.

---

### Coral Reef Damage Assessment at North Jakarta
- Tags: Coral Ecology, Conservation, Seribu Islands, Drone Survey
- Category: Field Work
- Link: *(none, shows a report)*

**Summary**

A field and drone based study of coral reef condition at Kelapa Dua Island in the Seribu
Islands National Park, examining what was driving reef deterioration north of Jakarta.

**Context**

A research internship with the Ministry of Environment and Forestry, attached to SPTN Region 2
of the Seribu Islands National Park. The study site was Kelapa Dua Island in the chain north of
Jakarta, and the aim was to establish which factors were actually driving the deterioration of
the reefs around it.

**Fieldwork**

In situ observation of reef condition across the site, supported by drone surveys with the team
to map the islands from above. The placement also included conservation activity, specifically
mangrove restoration and a turtle nurturing programme.

**Findings**

Two causes stood out. Water quality across the chain is degraded by pollution coming off the
more heavily visited tourist islands, and that stress showed on the reefs as bleaching. The
second was physical damage from vessel accidents breaking reef structure outright. One is
chronic and spread across the whole area while the other is sudden and highly localised, so
they call for very different management responses.

**Photos**

![Presenting the coral reef distribution around Kelapa Dua Island](assets/img/reports/seribu_1.jpg)
![Measuring water quality from the boat](assets/img/reports/seribu_2.jpg)
![With the national park team](assets/img/reports/seribu_3.jpg)

> The findings here are written from your recollection, not from the report. I searched
> Documents, Desktop, Downloads, OneDrive and this repo and could not find it. If you track it
> down, check the two causes and add anything quantitative, since numbers would strengthen it.

---

### E-Asian Research Collaboration in Karimunjawa and Panjang Islands
- Tags: Coral Reef, Scientific Diving, Line Intercept Transect, Thematic Mapping, ArcGIS
- Category: Field Work
- Link: *(none, shows a report)*

**Summary**

A trilateral research project on climate resilience in the Coral Triangle, where I planned the
reef survey sites and collected coral cover data by scientific diving.

**Context**

A collaboration between Japan, the Philippines and Indonesia, funded by the Ministry of
Education and Culture of the Republic of Indonesia and running through November and December
2022. The aim was to strengthen the climate change resilience of social ecological systems in
the Coral Triangle and the surrounding region by assembling marine social ecological data
across the three countries.

**Survey planning**

Working as a research assistant, I produced a thematic map in ArcGIS to determine where coral
reef data should be collected, selecting sites across Karimunjawa and Panjang Islands on the
basis of existing environmental conditions.

**Data collection**

Coral reef cover was recorded through scientific diving using the line intercept transect
method, carried out across a range of water visibility conditions. The resulting measurements
fed into the wider dataset the project was assembling.


**Photos**

![Planning the survey sites with printed maps](assets/img/reports/karimunjawa_2.jpg)
![The scientific diving team](assets/img/reports/karimunjawa_1.jpg)
![The research team in Karimunjawa](assets/img/reports/karimunjawa_3.jpg)

---

### Rolling Loud Festival Geo-Database
- Tags: Spatial Queries, PostGIS, PostgreSQL, SQL, QGIS
- Category: Big Data & Programming
- Link: *(none, shows a report)*

**Summary**

A PostGIS database of the Rolling Loud California 2025 festival site at SoFi Stadium, answering
location and schedule questions for festival visitors.

**Context**

The final project of a spatial database course, built around Rolling Loud California 2025 at
SoFi Stadium. A festival works well as a case study because its whole layout can be stored as
geometry, so most practical questions about it become spatial queries.

**Data model**

The model started as a UML diagram and became seven tables, for artists, the stage schedule,
stages, zones, facilities, visitors and shops. Stages, zones, facilities, shops and the last
known position of each visitor are stored as geometry, recreated from the official site map.

![UML diagram of the seven tables](assets/img/reports/rollingloud_uml.png)
![The festival site recreated as geometry around SoFi Stadium](assets/img/reports/rollingloud_map.jpg)

**Queries**

Three queries answer questions for sample visitors at different times and places. The first
finds the zone closest to a visitor and lists every shop in it, the second reports whether a
chosen artist's set has started or finished, or how many minutes remain, and the third finds the
nearest toilet. The database can be restored in pgAdmin 4 from its backup file.

---

### Satellite Image Classification Model Comparison
- Tags: Streamlit, PyTorch, Sentinel-2, Image Classification, Python
- Category: Artificial Intelligence, Big Data & Programming
- Link: https://github.com/python-amazing/python-final-project
- Link label: View on GitHub

**Summary**

A team-built Streamlit app for comparing pretrained deep learning models on Sentinel-2 image
classification and segmentation, with side-by-side results and GeoTIFF export.

---

### Tracker
- Tags: Web App, Flask, Python, Leaflet.js, Pandas
- Category: Big Data & Programming
- Link: https://github.com/joshuaowm/tracker_app
- Link label: View on GitHub

**Summary**

A Flask application deployed on Heroku that renders geographic data from CSV files as
interactive polylines and polygons.

---


## Publications & Writing

The `Authors:` line shows on the page under the title, with your own name picked out in darker
text the way a citation would. Put the full author list in the order it appears on the paper.

### ARMS-CRISIS: A Comparative Study of Interactive and Automated Segmentation on Reef Monitoring Images
- Authors: Joshua Owen Mangotang, Hoàng-Ân Lê, Andreas Hadjipieris, Neofytos Dimitriou, Minh-Tan Pham
- Publisher: Under review
- Link: *(none)*

A comparative study of interactive and automatic segmentation models for marine biodiversity
monitoring on ARMS imagery, written with IRISA and the Cyprus Marine and Maritime Institute.

### The Condition of Coral Reef Ecosystem for the Suitability of Dive Tourism Utilization in Karimunjawa Island
- Authors: Joshua Owen Mangotang, Munasik, Ibnu Pratikto
- Publisher: Envibility Journal
- Link: https://prospectpublishing.id/ojs/index.php/envibility/article/view/94

An article on the state of the coral reefs in Karimunjawa National Park, and how well they hold
up as a dive tourism destination.

### Naxos Island, Greece
- Authors: Joshua Owen Mangotang
- Publisher: Medium
- Link: https://medium.com/@joshuaowen1500/naxos-island-greece-52b6ae1abeca

Personal notes from the field programme on Naxos, looking at what climate and tectonics have
done to one island.

---

## Appearance

- Accent colour: #1E8BD6
- Heading font: sans

Other accent options: `#0E7C86` teal, `#2563C9` bright blue, `#0B3A57` deep navy.
Heading font is either `sans` or `serif`.

---

## Still to do

- **University and programme logos** for the Education section, listed under that heading.
- **The publications section still sits at the bottom of the page.** Co-authors show now, but
  the ARMS paper is your strongest credential and it is the last thing anyone reads. Worth
  moving above Projects, or linking once it is public.
- **No CV download on the page.** Recruiters look for one.
- Your CV lists a phone number. I left it off on purpose, since public pages get scraped. Add it
  here if you want it shown anyway.

## Note on the old project images

The files are still in `assets/img/projects/`, nothing was deleted. Two of them were on the
wrong projects, which is worth knowing if you ever put them back:

- `internship.JPG` is not the Ministry field internship. It is the **unsupervised segmentation**
  work, the STEGO pipeline on ARMS plates, which is its own project above.
- `database.JPG` is the **Rolling Loud festival geo-database**, a much better story than the
  generic spatial database card it used to sit on. That card is rewritten around it.

If you bring images back, crop them to just the figure or map. The versions you have are full
slides with the title and a paragraph baked in, so they repeat what the card already says
underneath, and the paragraph is far too small to read at card size.
