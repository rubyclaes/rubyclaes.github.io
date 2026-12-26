/* ==========================================================================
   Site content — English + German.

   Easiest way to edit: run start-editor, then Save. That writes this file.

   You can still edit this file directly. Rules:
   - Keep quote marks around every piece of text.
   - Keep commas between entries.
   - Translated fields look like:  { en: "English", de: "Deutsch" }
   - SHARED is language-independent (name, email, LinkedIn).
   - Project photos live in images/portfolio/{folder}/. Folder numbers stay put when you reorder cards.
   - Language pairs: name.en.jpg + name.de.jpg. A file with no .en/.de is used in both languages.
   - Homepage order is this projects array. Move up / Move down in the studio; do not rename folders.
   - Leave de: "" if you have not translated yet — the site falls back to English.
   ========================================================================== */

const SITE = {
  defaultLang: "en",
  languages: [
    {
      code: "en",
      label: "English",
      locale: "en-AU"
    },
    {
      code: "de",
      label: "Deutsch",
      locale: "de"
    }
  ]
};

const SHARED = {
  name: "Ruby Claes",
  contact: {
    email: "ruby.claes@gmail.com",
    emailLink: "mailto:ruby.claes@gmail.com",
    linkedin: "https://www.linkedin.com/in/rubyclaes",
    phone: ""
  }
};

const UI = {
  portfolioEyebrow: {
    en: "Portfolio",
    de: "Portfolio"
  },
  fullCvEyebrow: {
    en: "Full CV",
    de: "Lebenslauf"
  },
  profile: {
    en: "Profile",
    de: "Profil"
  },
  skills: {
    en: "Skills",
    de: "Kompetenzen"
  },
  certificates: {
    en: "Certificates",
    de: "Zertifikate"
  },
  navProjects: {
    en: "Projects",
    de: "Projekte"
  },
  projects: {
    en: "Mapped Projects",
    de: "Kartierte Projekte"
  },
  projectsHint: {
    en: "Highlight reel. See {cv} for more context.",
    de: "Auswahl aktueller Arbeiten. Mehr Kontext im {cv}."
  },
  cvLink: {
    en: "Full CV",
    de: "Lebenslauf"
  },
  fullCv: {
    en: "Full CV",
    de: "Lebenslauf"
  },
  fullCvShort: {
    en: "CV",
    de: "CV"
  },
  backToPortfolio: {
    en: "Back to Portfolio",
    de: "Zurück zum Portfolio"
  },
  download: {
    en: "PDF",
    de: "PDF"
  },
  downloadAria: {
    en: "Download CV as PDF",
    de: "Lebenslauf als PDF herunterladen"
  },
  downloadWord: {
    en: "Word",
    de: "Word"
  },
  downloadWordAria: {
    en: "Download CV as Word",
    de: "Lebenslauf als Word-Datei herunterladen"
  },
  education: {
    en: "Education",
    de: "Ausbildung"
  },
  experience: {
    en: "Experience",
    de: "Berufserfahrung"
  },
  languages: {
    en: "Languages",
    de: "Sprachen"
  },
  linkedin: {
    en: "LinkedIn",
    de: "LinkedIn"
  },
  addImage: {
    en: "+ Add an image\n(see editor.html)",
    de: "+ Bild hinzufügen\n(siehe editor.html)"
  },
  imageNotFound: {
    en: "Image not found:",
    de: "Bild nicht gefunden:"
  },
  viewImage: {
    en: "View larger image",
    de: "Bild vergrößern"
  },
  viewGallery: {
    en: "Browse {count} photos: {title}",
    de: "{count} Fotos ansehen: {title}"
  },
  browsePhotos: {
    en: "{count} photos",
    de: "{count} Fotos"
  },
  previousImage: {
    en: "Previous image",
    de: "Vorheriges Bild"
  },
  nextImage: {
    en: "Next image",
    de: "Nächstes Bild"
  },
  imageCount: {
    en: "{current} / {total}",
    de: "{current} / {total}"
  },
  closeImage: {
    en: "Close",
    de: "Schließen"
  },
  zoomIn: {
    en: "Zoom in",
    de: "Vergrößern"
  },
  zoomOut: {
    en: "Zoom out",
    de: "Verkleinern"
  },
  zoomReset: {
    en: "Fit",
    de: "Anpassen"
  },
  zoomHint: {
    en: "Click or scroll to zoom · drag to pan",
    de: "Klicken oder scrollen zum Zoomen · Ziehen zum Verschieben"
  },
  themeToggle: {
    en: "Toggle dark mode",
    de: "Hell-/Dunkelmodus umschalten"
  },
  langSwitcher: {
    en: "Language",
    de: "Sprache"
  },
  tools: {
    en: "Tools",
    de: "Werkzeuge"
  }
};

const CONTENT = {
  tagline: {
    en: "Cartography · GIS · Spatial Analysis",
    de: "Kartographie · GIS · Raumanalyse"
  },
  citizenship: {
    en: "Dual Australian & Belgian Citizen — Full Working Rights in Australia",
    de: "Doppelte Staatsbürgerschaft Australien und Belgien"
  },
  location: {
    en: "Essen, Germany",
    de: "Essen, Deutschland"
  },
  shortProfile: {
    en: "I have completed my Applied Geography degree in Germany and will be available for entry-level opportunities from early 2027. I am open to opportunities across Europe and Australia, with particular interest in Brisbane and roles within commuting distance of the NSW Central Coast.",
    de: "Ich habe mein Studium der Angewandten Geographie an der RWTH Aachen absolviert und stehe ab Anfang 2027 für den Berufseinstieg zur Verfügung. Ich bin flexibel hinsichtlich des Standorts und offen für Positionen in Europa, mit besonderem Interesse an Deutschland und dem deutschsprachigen Raum."
  },
  fullProfile: {
    en: "B.Sc. Applied Geography graduate at RWTH Aachen University, with a broad academic background in GIS, geospatial data analysis, cartography, remote sensing, climatology, physical and human geography, and environmental and landscape analysis. I have a strong particular interest in GIS and cartography, especially in transforming spatial data into clear, informative and visually compelling outputs.\n\nI am seeking an entry-level or graduate position in Europe or Australia where I can apply my geographical and analytical skills while continuing to develop professionally. GIS and spatial work are my particular area of interest, but I am also open to roles that draw on my broader background in geoscience, environmental applications and field-based geography. Through university projects, fieldwork and practical coursework, I have developed experience working with geospatial data, GIS software, remote sensing and geographical field methods.\n\nAs an Australian–Belgian dual citizen, I have full working rights in Australia and am open to relocating for the right opportunity. I am particularly interested in roles that allow me to combine technical GIS skills with broader geographical and environmental knowledge.\n",
    de: "B.Sc. Geographie Bachelorentin der RWTH Aachen Universität, mit einem breit gefächerten fachlichen Hintergrund in GIS, Geodatenanalyse, Kartografie, Fernerkundung, Klimatologie, physischer Geographie, Humangeographie sowie Umwelt- und Landschaftsanalyse. Mein besonderes Interesse gilt GIS und Kartografie, insbesondere der Aufbereitung räumlicher Daten zu aussagekräftigen, übersichtlichen und visuell ansprechenden Karten und Analysen.\n\nFür meinen Berufseinstieg suche ich eine Einstiegs- oder Graduate-Position in Europa, in der ich meine geographischen und analytischen Kenntnisse praktisch anwenden und weiterentwickeln kann. Dabei liegt mein Schwerpunkt auf GIS und räumlicher Datenanalyse, gleichzeitig bin ich offen für Tätigkeiten, die meine weiteren fachlichen Kenntnisse aus den Geowissenschaften, der Umweltplanung und der angewandten Geographie einbeziehen.\n\nDurch Studienprojekte, Geländepraktika und Exkursionen konnte ich praktische Erfahrungen im Umgang mit Geodaten, GIS-Software, Fernerkundung sowie verschiedenen geographischen und geowissenschaftlichen Feldmethoden sammeln. Ich arbeite mich schnell in neue Software und Methoden ein und möchte meine vielseitigen Kenntnisse gerne in einem praxisorientierten Arbeitsumfeld einsetzen."
  },
  skills: [
    {
      symbol: "ring",
      label: {
        en: "GIS & Spatial Tools",
        de: "GIS & Geodatenwerkzeuge "
      },
      detail: {
        en: "QGIS, Geomedia and spatial data analysis",
        de: "QGIS, Geomedia und räumliche Datenanalyse"
      }
    },
    {
      symbol: "grid",
      label: {
        en: "Programming & Data",
        de: "Programmierung & Daten"
      },
      detail: {
        en: "Python, SPSS, VS Code, GitHub and R (basic)",
        de: "Python, SPSS, VS Code, GitHub und R (Grundkenntnisse)"
      }
    },
    {
      symbol: "dashed",
      label: {
        en: "Climate Modelling",
        de: "Klimamodellierung"
      },
      detail: {
        en: "ENVI-met (basic)",
        de: "ENVI-met (Grundkenntnisse)"
      }
    },
    {
      symbol: "contour",
      label: {
        en: "Design & Visualisation",
        de: "Design & Visualisierung"
      },
      detail: {
        en: "Inkscape, data visualisation and cartographic representation",
        de: "Inkscape, Datenvisualisierung und kartographische Gestaltung"
      }
    },
    {
      symbol: "hatch",
      label: {
        en: "Productivity",
        de: "Produktivität"
      },
      detail: {
        en: "Microsoft Office (Word, Excel, PowerPoint)",
        de: "Microsoft Office (Word, Excel, PowerPoint)"
      }
    },
    {
      symbol: "triangle",
      label: {
        en: "Laboratory experience",
        de: "Laborerfahrung "
      },
      detail: {
        en: "Sediment sample analysis (basic)",
        de: "Analyse von Sedimentproben (Grundkenntnisse)"
      }
    }
  ],
  certificates: [
    {
      title: {
        en: "Fit in IT - Introduction to Python",
        de: "Fit in IT - Einführing in Python"
      },
      issuer: {
        en: "RWTH Aachen University",
        de: "RWTH Aachen Universität"
      },
      dates: {
        en: "2026",
        de: "2026"
      },
      image: {
        en: "images/certificates/Python_Certificate.jpg",
        de: "images/certificates/Python_Certificate.jpg"
      }
    }
  ],
  projects: [
    {
      folder: "6",
      tools: [
        "QGIS",
        "Python",
        "Excel",
        "FME"
      ],
      skills: [],
      images: [
        {
          en: "images/portfolio/6/GW_Venlo.png",
          de: "",
          caption: {
            en: "Volume of water-bearing layers within the Venlo block ",
            de: "Volumen der Wasserleitenden Schichten der Venloer Scholle "
          }
        },
        {
          en: "images/portfolio/6/RW_WW_sum Map.png",
          de: "",
          caption: {
            en: "Spatial heating and hot water demand of 4 blocks in the Lower Rhine Embayment",
            de: "Raum- und Wasserwärmebedarf der 4 Schollen der Niederrheinischen Buchts"
          }
        }
      ],
      title: {
        en: "Geothermal Project: Heating Demand and Geothermal Potential in the Lower Rhine Embayment ",
        de: "Geothermie Projekt: Wärmebedarf und geothermisches Potenzial in der Niederrheinischen Bucht"
      },
      tag: {
        en: "RWE Internship ",
        de: "RWE Praktikum"
      },
      description: {
        en: "Water-bearing layers (WL) may be relevant for geothermal energy utilization due to their water-conducting properties and the heat stored within them. The maps illustrate the volume of these layers within each geological block (Scholle), expressed in m³. Data are missing for the northern part of the study area, resulting in an incomplete representation of the block/Scholle. For data anonymization purposes, the original volume values have been multiplied by a uniform factor, while preserving their relative proportions and spatial distribution.\n\nThe analysis involved first calculating the thickness of each water-bearing layer, which subsequently enabled the calculation of its total volume and, more specifically, its pore volume. These values provide a basis for assessing the spatial distribution and potential of geothermal energy resources across the study area. However, the volume polygons vary in size and are therefore not directly comparable without considering their respective spatial extents.",
        de: "Wasserführende Schichten (WL) können aufgrund ihrer wasserleitenden Eigenschaften und der darin gespeicherten Wärme für die geothermische Nutzung relevant sein. Die Karten stellen das Volumen dieser Schichten innerhalb der jeweiligen Scholle in m³ dar. Im Norden des Untersuchungsgebiets fehlen Daten, wodurch die Darstellung der entsprechenden Scholle unvollständig bleibt.\n\nIm Rahmen der Analyse wurde zunächst die Mächtigkeit der einzelnen wasserführenden Schichten berechnet. Auf dieser Grundlage konnten anschließend das Gesamtvolumen und insbesondere das Porenvolumen bestimmt werden. Diese Werte bilden eine Grundlage zur Bewertung der räumlichen Verteilung und des geothermischen Potenzials innerhalb des Untersuchungsgebiets. Dabei ist zu berücksichtigen, dass die dargestellten Volumenpolygone unterschiedlich große Flächen umfassen und daher bei der Interpretation hinsichtlich ihrer räumlichen Ausdehnung berücksichtigt werden müssen.\n\nAus Gründen der Datenanonymisierung wurden die ursprünglichen Volumenwerte mit einem einheitlichen Faktor multipliziert. Die relativen Größenverhältnisse und die räumliche Verteilung bleiben dabei erhalten."
      }
    },
    {
      folder: "1",
      tools: [
        "QGIS",
        "Excel",
        "Inkscape"
      ],
      skills: [],
      images: [
        {
          en: "images/portfolio/1/study area 4326 FINAL.png",
          de: "",
          caption: {
            en: "Map of Study Area and Sediment Core Locations in Pounta Viglafia Bay in southeastern Peloponnese, Greece",
            de: "Karte zum Untersuchungsgebiet und Bohrkern Standorte in Pounta Viglafia Bay in der südöstlichen Peloponnes, Griechenland"
          }
        },
        {
          en: "images/portfolio/1/DEM_Profiles.png",
          de: "",
          caption: {
            en: "Digital Elevation Model of Southern Peloponnese, with according topographic profiles",
            de: "Digital Geländemodel der südlichen Peloponnes mit dazugehörigen topographischen Profile "
          }
        },
        {
          en: "images/portfolio/1/PO4_log_new.png",
          de: "",
          caption: {
            en: "Sedimentological Characteristics and Statistical Parameters of Core PO4 in Pounta Viglafia Bay, Greece",
            de: "Sedimentologische Merkmale und Statistische Parameter von Bohrkern PO4 in Pounta Viglafia Bay, Griechenland\n\n"
          }
        },
        {
          en: "images/portfolio/1/Po10_log.png",
          de: "",
          caption: {
            en: "Sedimentological Characteristics and Statistical Parameters of Core PO10 in Pounta Viglafia Bay, Greece",
            de: "Sedimentologische Merkmale und Statistische Parameter von Bohrkern PO10 in Pounta Viglafia Bay, Griechenland\n\n"
          }
        }
      ],
      title: {
        en: "Bachelor thesis - Sedimentological features of Paleotsunamis in Greece",
        de: "Bachelorarbeit - Sedimentologische Merkmale von unbekannte Tsunamiereignisse in Griechenland."
      },
      tag: {
        en: "RWTH Aachen",
        de: "RWTH Aachen"
      },
      description: {
        en: "This study investigates potential tsunami deposits in two sediment cores (PO4 and PO10) from Pounta Viglafia Bay, southeastern Peloponnese, Greece. Using lithostratigraphic descriptions, grain-size analysis, magnetic susceptibility measurements and radiocarbon dating, the thesis aims to characterise the sedimentological properties of high-energy event deposits and assess their potential origin. By comparing the sediment characteristics with established criteria for tsunami and storm deposits, as well as regional tsunami records and previous research, the study contributes to a better understanding of past marine inundation events in the eastern Mediterranean.\n\n(German) Grade: 1.7 ",
        de: "Diese Arbeit untersucht potenzielle Tsunamiablagerungen anhand zweier Sedimentkerne (PO4 und PO10) aus der Bucht von Pounta Viglafia im Südosten der Peloponnes, Griechenland. Mithilfe lithostratigraphischer Beschreibungen, Korngrößenanalysen, magnetischer Suszeptibilitätsmessungen und Radiokarbondatierungen werden die sedimentologischen Eigenschaften hochenergetischer Ablagerungen charakterisiert und hinsichtlich ihrer möglichen Entstehung untersucht. Durch den Vergleich mit etablierten Kriterien zur Identifizierung von Tsunami- und Sturmablagerungen sowie regionalen Tsunami-Archive und bisherigen Forschungsergebnissen soll die Arbeit zum Verständnis vergangener mariner Überflutungsereignisse im östlichen Mittelmeer beitragen.\n\nNote: 1.7 "
      }
    },
    {
      folder: "2",
      tools: [
        "QGIS",
        "Excel",
        "Landsat",
        "Sentinel-2",
        "Inkscape"
      ],
      skills: [
        "ring",
        "hatch"
      ],
      images: [
        {
          en: "images/portfolio/2/NDVI.en.png",
          de: "images/portfolio/2/NDVI.de.png",
          caption: {
            en: "NDVI of Amsterdam from Sentinel-2 data ",
            de: "NDVI von Amsterdam aus Sentinel-2 Daten "
          }
        },
        {
          en: "images/portfolio/2/LST.en.png",
          de: "images/portfolio/2/LST.de.png",
          caption: {
            en: "Land surface temperature of Amsterdam",
            de: "Landoberflächentemperatur von Amsterdam"
          }
        }
      ],
      title: {
        en: "Quantifying Urban Park Cooling in Amsterdam: A Remote Sensing Assessment of Nature-based Solutions",
        de: "Quantifizierung des Kühleffekts städtischer Parks in Amsterdam: Eine fernerkundungsbasierte Bewertung naturbasierter Lösungen"
      },
      tag: {
        en: "Research paper · NDVI & LST",
        de: "Forschungsarbeit · NDVI & LST"
      },
      description: {
        en: "Amsterdam is experiencing considerable urban warming, which is likely to become a serious problem in the near future as the climate changes. An NDVI map was calculated and then compared with Landsat land surface temperature in QGIS, to analyse whether there is a significant cooling effect and whether it can be attributed to nature-based solutions. Cooler areas coincide with park vegetation, indicating a cooling effect from nature-based solutions.",
        de: "Amsterdam weist eine beträchtliche städtische Erwärmung auf, die angesichts der sich ändernden Klimabedingungen in naher Zukunft ein ernstes Problem darstellen wird. Eine NDVI-Karte wurde berechnet und später mit der Landsat-Landoberflächentemperatur in QGIS verglichen, um zu analysieren, ob es zu einer signifikanten Abkühlung kommt und ob diese auf naturbasierte Lösungen zurückzuführen ist. Kühlere Flächen reihen sich an die Parkvegetation, ein naturbedingtes Abkühlungssignal."
      }
    },
    {
      folder: "3",
      tools: [
        "QGIS",
        "Inkscape",
        "Excel"
      ],
      skills: [
        "ring",
        "contour"
      ],
      images: [
        {
          en: "images/portfolio/3/GOT.en.png",
          de: "images/portfolio/3/GOT.de.png",
          caption: {
            en: "Filming locations in North Ireland",
            de: "Drehorte in Nordirland"
          }
        }
      ],
      title: {
        en: "Game of Thrones filming locations in Northern Ireland",
        de: "Drehorte für Game of Thrones in Nordirland"
      },
      tag: {
        en: "Essay · filming industry",
        de: "Hausarbeit · Filmindustrie"
      },
      description: {
        en: "Where was Game of Thrones filmed in Northern Ireland, and in which landscapes? Locations were extracted from various datasets and published sources were mapped in QGIS and categorized by setting (coast, upland, river, castle). \n\n(German) Grade: 1.7 ",
        de: "Wo wurde Game of Thrones in Nordirland gedreht, und in welchen Landschaften? Drehorte wurden aus unterschiedliche Datensets und veröffentlichten Quellen entnommen und in QGIS kartiert und nach natürliche Landschaft gegliedert (Küste, Gebirge, Fluss, Burg). \n\nNote: 1,7"
      }
    },
    {
      folder: "4",
      tools: [
        "QGIS",
        "Inkscape"
      ],
      skills: [
        "ring",
        "contour"
      ],
      images: [
        {
          en: "images/portfolio/4/GermanNorthSeaCoast.en.png",
          de: "images/portfolio/4/GermanNorthSeaCoast.de.png",
          caption: {
            en: "Poster: the German North Sea coast",
            de: "Poster: die deutsche Nordseeküste"
          }
        },
        {
          en: "images/portfolio/4/FloodScenariosHamburg.en.png",
          de: "images/portfolio/4/FloodScenariosHamburg.de.png",
          caption: {
            en: "Flood risk in Hamburg under three scenarios",
            de: "Hochwasserrisiko in Hamburg unter drei Szenarien"
          }
        },
        {
          en: "images/portfolio/4/CatleFarmingGermany2020.en.png",
          de: "images/portfolio/4/CatleFarmingGermany2020.de.png",
          caption: {
            en: "Cattle farming in Germany (NUTS 3)",
            de: "Rinderhaltung in Deutschland (NUTS 3)"
          }
        },
        {
          en: "images/portfolio/4/FloodProtectionMeasures.en.png",
          de: "images/portfolio/4/FloodProtectionMeasures.de.png",
          caption: {
            en: "Flood protection methods in Lower Saxony",
            de: "Hochwasserschutzmaßnahmen in Niedersachsen"
          }
        }
      ],
      title: {
        en: "The German North Sea coast",
        de: "Die deutsche Nordseeküste"
      },
      tag: {
        en: "Poster · geovisualisation",
        de: "Poster · Geovisualisierung"
      },
      description: {
        en: "This poster combines the rising sea-level and the effect it has across multiple disciplines with three QGIS maps: Hamburg flood scenarios, cattle density at NUTS 3, and dike and dune protection in Lower Saxony. Livestock is concentrated on low marsh behind the sea defences.\n\n(German) Grade: 1.0",
        de: "Dieses Poster verbindet den steigenden Meeresspiegel und die damit verbundenen Auswirkungen mit drei QGIS-Karten: Hamburger Überflutungsszenarien, Rinderdichte auf NUTS-3-Ebene und Hochwasserschutzmaßnahmen in Niedersachsen. Die Rinderhaltung liegt vor allem auf niedrigem Marschland hinter den Küstenschutzanlagen.\n\nNote: 1,0"
      }
    },
    {
      folder: "5",
      tools: [
        "QGIS",
        "Inkscape"
      ],
      skills: [
        "ring",
        "contour"
      ],
      images: [
        {
          en: "images/portfolio/5/DEV.en.png",
          de: "images/portfolio/5/DEV.de.png",
          caption: {
            en: "Deviation from mean elevation, Erft region",
            de: "Abweichung vom mittleren Höhenwert, Erft-Region"
          }
        },
        {
          en: "images/portfolio/5/FloodRisk.en.png",
          de: "images/portfolio/5/FloodRisk.de.png",
          caption: {
            en: "Land use and 5 m inundation along the Erft",
            de: "Flächennutzung und 5-m-Überflutung an der Erft"
          }
        }
      ],
      title: {
        en: "Flood risk analysis of the Erft region",
        de: "Überflutungsrisikoanalyse der Erft-Region"
      },
      tag: {
        en: "Geovisualisation · QGIS",
        de: "Geovisualisierung · QGIS"
      },
      description: {
        en: "Where would a 5 m water-level rise hit the Erft? A DEM deviation (DEV) map separates valleys from ridges. The different land use classifications were then overlaid with a 5 m inundation to project a flooding scenario through the valley.",
        de: "Wo träfe ein Wasseranstieg von 5 m die Erft? Eine DEV-Karte (Abweichung vom mittleren Höhenwert) trennt Täler von Rücken. Anschließend wurde wurde die Flächennutzung mit einer 5-m-Überflutung überlagert. Der Überflutungsstreifen folgt der Talsohle durch Landwirtschaft und Siedlung."
      }
    }
  ],
  education: [
    {
      role: {
        en: "B.Sc. Applied Geography",
        de: "B.Sc. Angewandte Geographie"
      },
      org: {
        en: "RWTH Aachen University, Germany",
        de: "RWTH Aachen, Deutschland"
      },
      dates: {
        en: "Oct 2023 – Present",
        de: "Okt. 2023 – heute"
      },
      bullets: [
        {
          en: "Expected completion: late 2026",
          de: "Voraussichtlicher Abschluss: Ende 2026"
        },
        {
          en: "Focus areas: GIS, geospatial analysis, human & physical geography, climatology and urban geography; minor in Geosciences with an elective focus on Geohazards",
          de: "Schwerpunkte: GIS, Geodatenanalyse, Humangeographie und Physische Geographie, Stadtgeographie und Klimatologie; Nebenfach Geowissenschaften und Wahlpflichtfach in Georisiken"
        },
        {
          en: "Thesis: Sedimentological features of paleotsunami events in Greece. \n",
          de: "Abschlussarbeit: Sedimentologische Merkmale von Paleotsunamis in Griechenland."
        }
      ]
    },
    {
      role: {
        en: "Abitur — German Senior Secondary Certificate",
        de: "Abitur"
      },
      org: {
        en: "Reinhard-und-Max-Mannesmann-Gymnasium, Duisburg, Germany",
        de: "Reinhard-und-Max-Mannesmann-Gymnasium, Duisburg"
      },
      dates: {
        en: "Graduated 2022",
        de: "Abschluss 2022"
      },
      bullets: [
        {
          en: "Bilingual stream (German–English)",
          de: "Bilingualer Zweig (Deutsch–Englisch)"
        }
      ]
    }
  ],
  experience: [
    {
      role: {
        en: "Student Intern",
        de: "Studentische Praktikantin "
      },
      org: {
        en: "RWE Power AG",
        de: "RWE Power AG "
      },
      dates: {
        en: "Oct 2026 - Nov 2026",
        de: "Okt. 2026 - Nov. 2026"
      },
      bullets: [
        {
          en: "6-week Internship in the field of geoinformation and geomonitoring",
          de: "6-Wöchiger Praktikum im Bereich Geoinformation und Geomonitoring "
        }
      ]
    },
    {
      role: {
        en: "Library Assistant (Student Job)",
        de: "Studentische Hilfskraft (Bibliothek)"
      },
      org: {
        en: "RWTH Aachen University Library",
        de: "Universitätsbibliothek der RWTH Aachen"
      },
      dates: {
        en: "Dec 2025 – Oct 2026 ",
        de: "Dez. 2025 – Okt. 2026"
      },
      bullets: [
        {
          en: "Assist students and staff with catalogue searches, resource requests and general enquiries",
          de: "Unterstützung von Studierenden und Mitarbeitenden bei Katalogrecherchen, Bestellungen und allgemeinen Anfragen"
        }
      ]
    },
    {
      role: {
        en: "Retail Worker (Seasonal)",
        de: "Aushilfe im Einzelhandel (saisonale Tätigkeit)"
      },
      org: {
        en: "Edeka Buchmühlen, Essen, Germany",
        de: "Edeka Buchmühlen, Essen"
      },
      dates: {
        en: "Seasonal, 2023 – 2025",
        de: "Saisonweise, 2023 – 2025"
      },
      bullets: [
        {
          en: "Delivered customer service and point-of-sale support during peak seasonal periods",
          de: "Kundenberatung und Kassentätigkeit in stoßstarken Saisonzeiten"
        }
      ]
    },
    {
      role: {
        en: "Café Worker",
        de: "Café-Aushilfe"
      },
      org: {
        en: "Lavendel im Brückencafé, Essen, Germany",
        de: "Lavendel im Brückencafé, Essen"
      },
      dates: {
        en: "Mar–May 2023",
        de: "März–Mai 2023"
      },
      bullets: [
        {
          en: "Handled customer orders, payments and day-to-day front-of-house duties",
          de: "Bestellungen, Zahlungen und den Servicebetrieb übernommen"
        }
      ]
    },
    {
      role: {
        en: "Private Tutor (Self-Employed)",
        de: "Nachhilfelehrerin (selbstständig)"
      },
      org: {
        en: "Essen, Germany",
        de: "Essen"
      },
      dates: {
        en: "",
        de: ""
      },
      bullets: [
        {
          en: "Delivered one-on-one tutoring sessions tailored to individual student needs",
          de: "Individuelle Nachhilfestunden, angepasst an den Lernstand"
        }
      ]
    }
  ],
  languages: {
    en: "English (native)  ·  German (fluent, C1)  ·  Basic: Italian, French, Spanish, Flemish, Korean",
    de: "Englisch (Muttersprache)  ·  Deutsch (fließend, C1)  ·  Grundkenntnisse: Italienisch, Französisch, Spanisch, Flämisch, Koreanisch"
  }
};
