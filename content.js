/* ==================================================================
   ⬇  YOUR CONTENT  ⬇

   Easier to edit in  content.md  next to this file. Change things
   there, then regenerate this file from it.

   If you edit here directly, two rules:
     1. Keep the comma  ,  after each  }  block.
     2. Keep the quotes  " "  around text.
   ================================================================== */

const DATA = {

  // ————————————————————————————————————————————————————————————————
  //  1 · WHO YOU ARE
  // ————————————————————————————————————————————————————————————————
  name:      "Joshua Owen Mangotang",
  nameLine1: "Joshua Owen",
  nameLine2: "Mangotang",
  role:      "AI4EO & Marine Scientist",
  intro:     "I started out as a marine science graduate and now I teach computers how to look at the ocean. I am a recent graduate of a joint master's in the EMJM Copernicus Digital Earth programme on an Erasmus+ scholarship, working on the application of deep learning and computer vision for Earth observation.",

  // ————————————————————————————————————————————————————————————————
  //  2 · PHOTO & LOCATION
  // ————————————————————————————————————————————————————————————————
  photo:       "assets/img/Me.jpg",
  location:    "Bekasi, Indonesia",
  locationUrl: "https://en.wikipedia.org/wiki/Bekasi",
  email:       "joshuaowen1500@gmail.com",

  // ————————————————————————————————————————————————————————————————
  //  3 · SCHOLARSHIP BADGE
  // ————————————————————————————————————————————————————————————————
  scholarshipLogo: "assets/img/cofund.png",
  scholarshipUrl:  "https://master-cde.eu/",
  scholarshipNote: "Funded by the Erasmus+ scholarship, Copernicus Master in Digital Earth",

  // ————————————————————————————————————————————————————————————————
  //  4 · LINKS
  // ————————————————————————————————————————————————————————————————
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/joshuaowm/" },
    { label: "GitHub",   url: "https://github.com/joshuaowm" },
  ],

  // ————————————————————————————————————————————————————————————————
  //  5 · SKILLS
  // ————————————————————————————————————————————————————————————————
  skills: [

    { group: "Technical",
      items: ["Python", "R", "C", "SQL", "JavaScript", "Git", "PyTorch", "TensorFlow", "scikit-learn", "Pandas", "GeoPandas", "FiftyOne", "Flask", "Leaflet.js", "PySpark", "Petastorm", "AWS", "YARN", "SLURM", "ArcGIS", "QGIS", "SNAP", "Google Earth Engine", "PostgreSQL", "PostGIS"] },

    { group: "Research areas",
      items: ["Computer Vision", "Deep Learning", "Machine Learning", "Distributed Computing", "High Performance Computing", "Remote Sensing", "Earth Observation", "GIS", "Marine Biodiversity", "Coral Reef Ecology", "Conservation", "Marine Pollution"] },

    { group: "Languages",
      items: ["English (Main)", "Bahasa Indonesia (Native)", "French (Elementary)", "Portuguese (Elementary)"] },

  ],

  // ————————————————————————————————————————————————————————————————
  //  6 · EXPERIENCE
  //  url turns the job title into a link.
  //  type shows in the grey line below it, e.g. "Internship".
  // ————————————————————————————————————————————————————————————————
  experience: [

    { role:   "Researcher at AXOLOTL Project",
      url:    "https://axolotl-project.eu/",
      type:   "Internship",
      loc:    "Vannes, France",
      period: "Jun 2025 – Sep 2025",
      desc:   "AXOLOTL is a Horizon Europe project applying deep learning to marine biodiversity monitoring and maritime surveillance. My contribution focused on the Autonomous Reef Monitoring Structures (ARMS) imagery dataset, thousands of images of settlement plates recovered from the seabed and colonised by marine organisms. I was responsible for exploring, structuring and preparing that image data in Python using FiftyOne, and for assessing how well supervised, unsupervised and interactive segmentation methods could automate parts of the biological annotation process. Comparing these approaches showed where they genuinely support marine biologists and where human expertise remains essential. Working between deep learning researchers and marine taxonomists was the most valuable part, since the two fields rarely frame the same problem the same way. The work continues in my master's thesis and in a submitted paper which is currently under review." },

  ],

  // ————————————————————————————————————————————————————————————————
  //  7 · EDUCATION
  //  logo: drop a file in  assets/img/logos/  and put its path here.
  //  Left empty, no logo shows and the layout stays as it is.
  // ————————————————————————————————————————————————————————————————
  education: [

    { degree: "Copernicus Master in Digital Earth",
      label:  "Erasmus Mundus Joint Master",
      period: "Oct 2024 – Sep 2026",
      logo:   "",
      tracks: [
        { role:   "Specialization Track",
          uni:    "Université Bretagne Sud",
          degree: "M.Sc. Geodata Science",
          loc:    "Vannes, France",
          period: "Sep 2025 – Sep 2026",
          logo:   "" },

        { role:   "Host University",
          uni:    "Paris Lodron Universität Salzburg",
          degree: "M.Sc. Geoinformatics & Earth Observation",
          loc:    "Salzburg, Austria",
          period: "Oct 2024 – Sep 2026",
          logo:   "" },
      ] },

    { degree: "B.Sc. Marine Science",
      label:  "",
      org:    "Diponegoro University",
      loc:    "Semarang, Indonesia",
      period: "Aug 2019 – May 2023",
      logo:   "" },

  ],

  // ————————————————————————————————————————————————————————————————
  //  8 · PROJECT CATEGORIES  (the buttons above your projects)
  //  A project shows under a button when the same text is in its
  //  "field" list below.
  // ————————————————————————————————————————————————————————————————
  filters: [
    "Artificial Intelligence",
    "Remote Sensing & GIS",
    "Big Data & Programming",
    "Field Work",
  ],

  // ————————————————————————————————————————————————————————————————
  //  9 · PROJECTS
  //
  //  Each project either links out OR opens a pop up:
  //    • LINK OUT:  fill in  link  and  linkLabel.
  //    • POP UP:    leave  link: ""  and write the  report  sections.
  //    • Neither:   the card just shows the summary.
  //
  //  report is a list of sections. Label them whatever suits the
  //  project, add as many or as few as you like. A section can also
  //  show pictures under its text:  images: [{ src: "...", caption: "..." }]
  // ————————————————————————————————————————————————————————————————
  projects: [

    { title:   "Segmentation of ARMS Plate Imagery",
      summary: "Work on automating organism annotation in reef monitoring dataset imagery, beginning with unsupervised segmentation during an internship and developing into an instance segmentation benchmark for my thesis and paper.",
      image:   "",
      tags:    ["Computer Vision", "Instance Segmentation", "Benchmarking", "Dataset Management", "SAM"],
      field:   ["Artificial Intelligence", "Remote Sensing & GIS"],
      link: "https://github.com/joshuaowm/arms-benchmark-thesis", linkLabel: "View on GitHub",
      report: [
        { label: "Background", text: "Autonomous Reef Monitoring Structures (ARMS) are standardised settlement plates deployed on the seabed, later recovered and photographed. The resulting images hold a detailed record of coastal biodiversity, but quantitative analysis requires every organism to be outlined individually, which does not scale to the volume of plates a monitoring campaign produces. Reducing that annotation cost was the problem throughout both phases of the work." },
        { label: "Starting without labels", text: "The first phase, during my internship on the AXOLOTL project, tested how far the analysis could go with no annotation at all. The workflow was built on the STEGO framework, cropping plate images into a working dataset, precomputing a KNN step, training the segmentation from there and producing segmentation plots for visual inspection.\n\nThe conclusion was that the unsupervised results were not good enough to build the rest of the analysis on." },
        { label: "Moving to a human in the loop", text: "The work then continued into my thesis with a shift in framing, from removing the annotator entirely to keeping them in the loop for taxonomic identification while the model handles delineation. That meant evaluating interactive segmentation, where a click or a bounding box from the annotator guides the prediction, against fully automatic instance segmentation." },
        { label: "Benchmark design", text: "The benchmark runs on the ARMS dataset, drawn from two contrasting sites in Belgium and Crete. Six interactive models were evaluated, the generalist foundation models SAM, HQ-SAM, SAM 2 and OSISeg against the specialists SegNext and SimpleClick, with Mask R-CNN and YOLO-seg as automatic baselines.\n\nPrompting strategies covered a single click, multiple clicks, clicks along the medial axis, bounding boxes and multi-round correction, with training run in-domain, cross-site and on both sites combined." },
        { label: "Findings", text: "Bounding box prompts outperformed clicks by a clear margin, with SAM 2 and HQ-SAM leading overall. Cross-site training reduced performance, while training on both sites together recovered it and improved robustness on sites the model had not seen, which matters because community composition varies between observatories.\n\nRare taxa accounted for most of the remaining variation, which is precisely where human oversight is still required. The paper is currently under review." },
      ] },

    { title:   "Distributed Training: BigEarthNet",
      summary: "Experimental multi-GPU training of a land cover segmentation model on roughly half a million Sentinel-1 and Sentinel-2 patches, with Spark and Petastorm feeding the cluster, to find where the pipeline rather than the model becomes the limit.",
      image:   "",
      tags:    ["HPC", "AWS EMR", "Apache Spark", "TensorFlow", "Petastorm", "Parquet"],
      field:   ["Artificial Intelligence", "Big Data & Programming", "Remote Sensing & GIS"],
      link: "https://github.com/joshuaowm/TensorFlowPyspark-for-BigEarthNet-Datasets", linkLabel: "View on GitHub",
      report: [
        { label: "Dataset", text: "BigEarthNet v2.0 pairs 549,488 Sentinel-1 radar patches with Sentinel-2 optical patches across ten European countries, labelled from the CORINE 2018 land cover database." },
        { label: "The scaling constraint", text: "At this scale, the main limitation was data throughput, not the model itself. The GPUs could sit idle if data was not delivered fast enough. Because of this, most of the engineering work focused on making the data ingestion and streaming pipeline faster and more reliable." },
        { label: "Architecture and pipeline", text: "Apache Spark on AWS EMR was used to preprocess the data and store it as Parquet files on Amazon S3. Petastorm then streamed the data directly into TensorFlow, avoiding an unnecessary intermediate copy.\n\nThe model was a multi-modal U-Net with late fusion. The radar and optical data were processed in separate branches and combined later in the network. This was useful because radar can provide information through cloud cover, while optical imagery provides richer spectral information.\n\nTraining was tested using 1, 2 and 4 GPUs across different data volumes to see how well the system scaled." },
        { label: "Outcome", text: "The fused radar and optical model performed better than the single modality baselines, and data throughput remained stable as the dataset size increased.\n\nThe most important part of the project, however, was identifying and fixing infrastructure bottlenecks. These included a starved input pipeline, GPU driver conflicts, and memory overflows caused by partition skew.\n\nOverall, the key result was not just the model performance, but successfully building a reliable multi-GPU training pipeline on a cloud cluster." },
      ] },

    { title:   "Aircraft Detection with YOLOv8 and Faster R-CNN",
      summary: "A controlled comparison of single-stage and two-stage object detectors on satellite imagery, focusing on the trade-off between inference speed and counting accuracy.",
      image:   "",
      tags:    ["Computer Vision", "Object Detection", "Satellite Imagery", "YOLOv8", "Faster R-CNN", "PyTorch"],
      field:   ["Artificial Intelligence", "Remote Sensing & GIS"],
      link: "https://github.com/joshuaowm/aircraft_detection", linkLabel: "View on GitHub",
      report: [
        { label: "Objective", text: "Single-stage detectors are generally faster, while two-stage detectors are often more accurate. The goal was to measure this difference on overhead imagery and understand when each type of detector starts to lose performance." },
        { label: "Experimental setup", text: "YOLOv8 Nano was used as the single-stage detector. It predicts bounding boxes and class scores in a single pass. Faster R-CNN with a ResNet-50 and FPN backbone was used as the two-stage detector. It first generates region proposals and then classifies them.\n\nThe original polygon annotations were converted into axis-aligned bounding boxes. The 103 images were split chronologically into 63 training, 20 validation and 20 test scenes. This helped prevent data leakage, where similar scenes could appear in both training and test sets.\n\nBoth models were trained for 10 epochs using the same data and conditions." },
        { label: "Results", text: "Faster R-CNN produced aircraft counts closer to the ground truth, especially in dense scenes. When images contained more than roughly 50 aircraft, YOLOv8 started missing more detections.\n\nYOLOv8 was significantly faster, however. Each training epoch took about 15 seconds compared with 46 seconds for Faster R-CNN, making it roughly 3 times faster to train per epoch, and about 3.6 times faster at inference.\n\nThe results show a clear trade-off between accuracy and speed. Faster R-CNN provided better counting performance in dense scenes, while YOLOv8 offered much higher throughput, making it more suitable when large areas need to be processed quickly." },
      ] },

    { title:   "DengAI: Forecasting Dengue Outbreaks",
      summary: "An entry to DrivenData's DengAI competition, predicting weekly dengue cases in San Juan from climate data, where feature engineering rather than model capacity halved the prediction error.",
      image:   "",
      tags:    ["Machine Learning", "Time Series", "Tabular Data", "Weather Data", "Feature Engineering", "Random Forest", "scikit-learn"],
      field:   ["Artificial Intelligence"],
      link: "https://github.com/joshuaowm/dengue_ai", linkLabel: "View on GitHub",
      report: [
        { label: "The competition", text: "DengAI: Predicting Disease Spread is an open machine learning competition hosted by DrivenData. The task is to forecast weekly dengue fever cases in San Juan, Puerto Rico, from approximately 18 years of climate records covering vegetation index, rainfall and temperature." },
        { label: "Modelling challenge", text: "Transmission depends on temperature, humidity and rainfall through the mosquito population, but the response is lagged rather than immediate. The target is also strongly right-skewed, with most weeks quiet and rare outbreak weeks exceeding 400 cases. A model that accounts for neither characteristic underfits." },
        { label: "Approach", text: "A Random Forest regressor with a chronological 60/20/20 split to prevent look-ahead bias. Four incremental experiments isolated the contribution of each step, adding lag features for the delayed response, a log transform for the skew, rolling-window rainfall features and finally feature selection." },
        { label: "Results", text: "Test mean absolute error fell from 27.96 to 14.07, close to a 50 percent reduction, achieved entirely through feature engineering rather than a larger model. The lag features and the log transform contributed most of the improvement, consistent with the underlying epidemiology." },
      ] },

    { title:   "Distributed Computing: FRACTAL LiDAR Benchmark",
      summary: "A scalability study of a distributed LiDAR point cloud classification pipeline, investigating how additional cluster resources affect runtime and where scaling stops providing benefits.",
      image:   "",
      tags:    ["Distributed Computing", "LiDAR", "AWS EMR", "YARN", "PySpark", "MLlib"],
      field:   ["Big Data & Programming", "Artificial Intelligence"],
      link: "https://github.com/joshuaowm/big-data-project", linkLabel: "View on GitHub",
      report: [
        { label: "Dataset", text: "FRACTAL contains 100,000 airborne LiDAR point clouds covering 250 km² of French landscapes, around 300 GB in total. The task is per-point classification into soil, vegetation, building and water." },
        { label: "Pipeline", text: "The pipeline used PySpark MLlib with Parquet on S3. Height normalisation and spectral features such as NDVI and Excess Green were implemented in Spark SQL, followed by VectorAssembler, StandardScaler and Random Forest.\n\nExperiments ran on an AWS EMR cluster with eight r6i.2xlarge nodes, testing 8 to 32 executors across 1, 5 and 10 percent data fractions. Each pipeline stage was timed separately." },
        { label: "Results", text: "Feature engineering scaled almost linearly, dropping from roughly 20 to 6 seconds as executors increased. Random Forest training stopped scaling beyond 16 to 24 executors, as shuffle overhead began to outweigh the benefits of parallelisation.\n\nF1 remained stable between 0.74 and 0.77, showing that scaling affected runtime rather than model quality. The main finding was that executor allocation should be tuned per pipeline stage rather than globally." },
      ] },

    { title:   "SAR Displacement Mapping at Mount Etna",
      summary: "An InSAR analysis using Sentinel-1 imagery to measure surface displacement associated with the November 2024 eruption of Mount Etna.",
      image:   "",
      tags:    ["InSAR", "Sentinel-1", "SNAP", "SNAPHU"],
      field:   ["Remote Sensing & GIS"],
      link: "", linkLabel: "",
      report: [
        { label: "Context", text: "A joint project with Elouann Lucas. Mount Etna, the most active volcano in Europe, erupted on 10 November 2024. Two Sentinel-1 SLC acquisitions from before and after the eruption, found through the ASF Data Search tool, were used to measure the ground movement it caused." },
        { label: "Processing chain", text: "The InSAR workflow ran in SNAP. Both scenes were cut to the bursts covering the summit, corrected with precise orbits and co-registered, then combined into an interferogram. An external DEM removed the topographic phase, multilooking and Goldstein filtering cleaned the result, and SNAPHU unwrapped the phase before it was converted to displacement and terrain corrected.",
          images: [{ src: "assets/img/reports/etna_interferogram.jpg", caption: "Differential interferogram after Goldstein filtering" }] },
        { label: "Results", text: "The displacement map shows uplift on the western flank that grows towards the crater, reaching about 5 cm in the satellite line of sight. This fits the mechanism described by the USGS, where magma heats a hydrothermal system that pressurises and deforms the volcano. The scene did not cover the eastern half of the massif, so that side remains unmeasured.",
          images: [{ src: "assets/img/reports/etna_displacement.jpg", caption: "Displacement map in metres over a Google Earth basemap" }] },
      ] },

    { title:   "Object Extraction from LiDAR Elevation Data",
      summary: "Extraction of stadium structures from a high resolution digital surface model of Liverpool using morphological attribute filtering, without any training data.",
      image:   "",
      tags:    ["Image Processing", "Mathematical Morphology", "Max-Tree", "Attribute Profiles", "DSM", "Python"],
      field:   ["Big Data & Programming", "Remote Sensing & GIS"],
      link: "https://github.com/joshuaowm/lidar_stadium_extraction", linkLabel: "View on GitHub",
      report: [
        { label: "Rationale", text: "Detection of large structures does not necessarily require deep learning. Mathematical morphology operates without labels, training or GPU resources and remains fully interpretable, so the question was how far that approach extends on elevation data." },
        { label: "Method", text: "A max-tree representation encodes the surface model as a hierarchy of nested connected components. Filtering that hierarchy on attributes describing a stadium, namely large footprint, elevation above ground, compactness and approximate circularity, isolates the target structures. Interactive widgets were used to sweep each threshold and observe which nodes persisted, which also served to characterise the behaviour of each attribute." },
        { label: "Findings", text: "Area, height and compactness performed most of the separation, with circularity removing elongated residuals such as roads. The two stadiums responded differently to the dynamics attribute. Anfield showed little sensitivity to it, due to the relationship between its stands and the surrounding roofline, whereas Goodison Park did. Attribute relevance therefore depends on the local built context rather than being fixed in advance." },
      ] },

    { title:   "Nusantara Earth Engine App",
      summary: "An interactive Google Earth Engine application for exploring vegetation change across Indonesia's developing new capital, Nusantara (IKN), using harmonized Sentinel-2 imagery and interactive widgets.",
      image:   "",
      tags:    ["Sentinel-2", "Google Earth Engine"],
      field:   ["Remote Sensing & GIS"],
      link: "https://code.earthengine.google.com/405e8354e85c12c05b2ab683c9450e21", linkLabel: "Open in Earth Engine" },

    { title:   "Shoreline Change Analysis",
      summary: "A Quarto workflow in R that maps how a coastline has moved across multiple years of satellite imagery, using a water index to separate land from sea.",
      image:   "",
      tags:    ["Change Detection", "Raster Analysis", "NDWI", "R", "Quarto"],
      field:   ["Remote Sensing & GIS"],
      link: "https://github.com/joshuaowm/shoReline_change_analysis", linkLabel: "View on GitHub",
      report: [
        { label: "The workflow", text: "The analysis is written as a Quarto document in R, so the code, the output and the explanation live in one reproducible file. Raster scenes are loaded for each year in the comparison, which means adding another year is a matter of rerunning the document rather than rebuilding the analysis." },
        { label: "Separating water from land", text: "The Normalized Difference Water Index is calculated for every scene, contrasting reflectance bands to make water stand out from everything around it. Thresholding and masking that index reduces each raster to a clean water surface, which is the part that actually defines where the shoreline sits." },
        { label: "From raster to shoreline", text: "Each masked raster is converted into polygons, turning the water surface into a vector boundary that can be compared directly between years. Overlaying those boundaries year on year shows where the coast has retreated and where it has built out, which is the output the whole workflow exists to produce." },
      ] },

    { title:   "Coral Reef Damage Assessment at North Jakarta",
      summary: "A field and drone based study of coral reef condition at Kelapa Dua Island in the Seribu Islands National Park, examining what was driving reef deterioration north of Jakarta.",
      image:   "",
      tags:    ["Coral Ecology", "Conservation", "Seribu Islands", "Drone Survey"],
      field:   ["Field Work"],
      link: "", linkLabel: "",
      report: [
        { label: "Context", text: "A research internship with the Ministry of Environment and Forestry, attached to SPTN Region 2 of the Seribu Islands National Park. The study site was Kelapa Dua Island in the chain north of Jakarta, and the aim was to establish which factors were actually driving the deterioration of the reefs around it." },
        { label: "Fieldwork", text: "In situ observation of reef condition across the site, supported by drone surveys with the team to map the islands from above. The placement also included conservation activity, specifically mangrove restoration and a turtle nurturing programme." },
        { label: "Findings", text: "Two causes stood out. Water quality across the chain is degraded by pollution coming off the more heavily visited tourist islands, and that stress showed on the reefs as bleaching. The second was physical damage from vessel accidents breaking reef structure outright. One is chronic and spread across the whole area while the other is sudden and highly localised, so they call for very different management responses." },
        { label: "Photos", images: [{ src: "assets/img/reports/seribu_1.jpg", caption: "Presenting the coral reef distribution around Kelapa Dua Island" }, { src: "assets/img/reports/seribu_2.jpg", caption: "Measuring water quality from the boat" }, { src: "assets/img/reports/seribu_3.jpg", caption: "With the national park team" }] },
      ] },

    { title:   "E-Asian Research Collaboration in Karimunjawa and Panjang Islands",
      summary: "A trilateral research project on climate resilience in the Coral Triangle, where I planned the reef survey sites and collected coral cover data by scientific diving.",
      image:   "",
      tags:    ["Coral Reef", "Scientific Diving", "Line Intercept Transect", "Thematic Mapping", "ArcGIS"],
      field:   ["Field Work"],
      link: "", linkLabel: "",
      report: [
        { label: "Context", text: "A collaboration between Japan, the Philippines and Indonesia, funded by the Ministry of Education and Culture of the Republic of Indonesia and running through November and December 2022. The aim was to strengthen the climate change resilience of social ecological systems in the Coral Triangle and the surrounding region by assembling marine social ecological data across the three countries." },
        { label: "Survey planning", text: "Working as a research assistant, I produced a thematic map in ArcGIS to determine where coral reef data should be collected, selecting sites across Karimunjawa and Panjang Islands on the basis of existing environmental conditions." },
        { label: "Data collection", text: "Coral reef cover was recorded through scientific diving using the line intercept transect method, carried out across a range of water visibility conditions. The resulting measurements fed into the wider dataset the project was assembling." },
        { label: "Photos", images: [{ src: "assets/img/reports/karimunjawa_2.jpg", caption: "Planning the survey sites with printed maps" }, { src: "assets/img/reports/karimunjawa_1.jpg", caption: "The scientific diving team" }, { src: "assets/img/reports/karimunjawa_3.jpg", caption: "The research team in Karimunjawa" }] },
      ] },

    { title:   "Rolling Loud Festival Geo-Database",
      summary: "A PostGIS database of the Rolling Loud California 2025 festival site at SoFi Stadium, answering location and schedule questions for festival visitors.",
      image:   "",
      tags:    ["Spatial Queries", "PostGIS", "PostgreSQL", "SQL", "QGIS"],
      field:   ["Big Data & Programming"],
      link: "", linkLabel: "",
      report: [
        { label: "Context", text: "The final project of a spatial database course, built around Rolling Loud California 2025 at SoFi Stadium. A festival works well as a case study because its whole layout can be stored as geometry, so most practical questions about it become spatial queries." },
        { label: "Data model", text: "The model started as a UML diagram and became seven tables, for artists, the stage schedule, stages, zones, facilities, visitors and shops. Stages, zones, facilities, shops and the last known position of each visitor are stored as geometry, recreated from the official site map.",
          images: [{ src: "assets/img/reports/rollingloud_uml.png", caption: "UML diagram of the seven tables" }, { src: "assets/img/reports/rollingloud_map.jpg", caption: "The festival site recreated as geometry around SoFi Stadium" }] },
        { label: "Queries", text: "Three queries answer questions for sample visitors at different times and places. The first finds the zone closest to a visitor and lists every shop in it, the second reports whether a chosen artist's set has started or finished, or how many minutes remain, and the third finds the nearest toilet. The database can be restored in pgAdmin 4 from its backup file." },
      ] },

    { title:   "Satellite Image Classification Model Comparison",
      summary: "A team-built Streamlit app for comparing pretrained deep learning models on Sentinel-2 image classification and segmentation, with side-by-side results and GeoTIFF export.",
      image:   "",
      tags:    ["Streamlit", "PyTorch", "Sentinel-2", "Image Classification", "Python"],
      field:   ["Artificial Intelligence", "Big Data & Programming"],
      link: "https://github.com/python-amazing/python-final-project", linkLabel: "View on GitHub" },

    { title:   "Tracker",
      summary: "A Flask application deployed on Heroku that renders geographic data from CSV files as interactive polylines and polygons.",
      image:   "",
      tags:    ["Web App", "Flask", "Python", "Leaflet.js", "Pandas"],
      field:   ["Big Data & Programming"],
      link: "https://github.com/joshuaowm/tracker_app", linkLabel: "View on GitHub" },

  ],

  // ————————————————————————————————————————————————————————————————
  //  10 · WRITING & PUBLICATIONS
  //  authors shows under the title, with your own name picked out.
  // ————————————————————————————————————————————————————————————————
  writings: [

    { title:     "ARMS-CRISIS: A Comparative Study of Interactive and Automated Segmentation on Reef Monitoring Images",
      summary:   "A comparative study of interactive and automatic segmentation models for marine biodiversity monitoring on ARMS imagery, written with IRISA and the Cyprus Marine and Maritime Institute.",
      authors:   "Joshua Owen Mangotang, Hoàng-Ân Lê, Andreas Hadjipieris, Neofytos Dimitriou, Minh-Tan Pham",
      publisher: "Under review",
      link:      "" },

    { title:     "The Condition of Coral Reef Ecosystem for the Suitability of Dive Tourism Utilization in Karimunjawa Island",
      summary:   "An article on the state of the coral reefs in Karimunjawa National Park, and how well they hold up as a dive tourism destination.",
      authors:   "Joshua Owen Mangotang, Munasik, Ibnu Pratikto",
      publisher: "Envibility Journal",
      link:      "https://prospectpublishing.id/ojs/index.php/envibility/article/view/94" },

    { title:     "Naxos Island, Greece",
      summary:   "Personal notes from the field programme on Naxos, looking at what climate and tectonics have done to one island.",
      authors:   "Joshua Owen Mangotang",
      publisher: "Medium",
      link:      "https://medium.com/@joshuaowen1500/naxos-island-greece-52b6ae1abeca" },

  ],

  // ————————————————————————————————————————————————————————————————
  //  11 · APPEARANCE
  // ————————————————————————————————————————————————————————————————
  accent: "#1E8BD6",
  headingFont: "sans",

};
