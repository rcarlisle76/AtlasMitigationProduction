export interface GalleryProject {
  id: string
  slug: string
  title: string
  description: string
  serviceType:
    | "water-damage"
    | "fire-damage"
    | "mold"
    | "smoke-damage"
    | "storm-damage"
  propertyType: "residential" | "commercial" | "luxury"
  location: string
  beforeImage: string
  afterImage: string
  completionDate: string
  duration: string
  stats: {
    label: string
    value: string
  }[]
}

export const galleryProjects: GalleryProject[] = [
  {
    id: "1",
    slug: "acworth-water-damage-basement",
    title: "Acworth Basement Water Extraction",
    description:
      "Complete basement restoration after pipe burst. Removed standing water, dried structure, and restored finished basement including custom built-ins.",
    serviceType: "water-damage",
    propertyType: "residential",
    location: "Acworth, GA",
    beforeImage: "/gallery/before-water-damage-1.jpg",
    afterImage: "/gallery/after-water-damage-1.jpg",
    completionDate: "2024-01-15",
    duration: "5 days",
    stats: [
      { label: "Water Removed", value: "2,400 gal" },
      { label: "Area Affected", value: "1,200 sq ft" },
      { label: "Response Time", value: "45 min" },
    ],
  },
  {
    id: "2",
    slug: "marietta-fire-damage-kitchen",
    title: "Marietta Kitchen Fire Restoration",
    description:
      "Full kitchen restoration after electrical fire. Smoke damage cleanup throughout home, complete kitchen rebuild with upgraded finishes.",
    serviceType: "fire-damage",
    propertyType: "luxury",
    location: "East Cobb, Marietta",
    beforeImage: "/gallery/before-fire-damage-2.jpg",
    afterImage: "/gallery/after-fire-damage-2.jpg",
    completionDate: "2024-02-10",
    duration: "3 weeks",
    stats: [
      { label: "Rooms Restored", value: "6" },
      { label: "Smoke Cleanup", value: "3,500 sq ft" },
      { label: "Custom Cabinets", value: "Yes" },
    ],
  },
  {
    id: "3",
    slug: "kennesaw-mold-remediation",
    title: "Kennesaw Crawl Space Mold Removal",
    description:
      "Extensive mold remediation in crawl space caused by drainage issue. Removed contaminated materials, treated structure, installed vapor barrier.",
    serviceType: "mold",
    propertyType: "residential",
    location: "Kennesaw, GA",
    beforeImage: "/gallery/before-mold-3.jpg",
    afterImage: "/gallery/after-mold-3.jpg",
    completionDate: "2024-01-28",
    duration: "4 days",
    stats: [
      { label: "Mold Area", value: "800 sq ft" },
      { label: "Materials Removed", value: "Yes" },
      { label: "Air Quality Test", value: "Passed" },
    ],
  },
  {
    id: "4",
    slug: "roswell-luxury-water-damage",
    title: "Roswell Historic Home Water Damage",
    description:
      "Careful restoration of 1920s historic home after roof leak. Preserved original hardwood floors and custom millwork during water damage restoration.",
    serviceType: "water-damage",
    propertyType: "luxury",
    location: "Historic Roswell, GA",
    beforeImage: "/gallery/before-water-damage-1.jpg",
    afterImage: "/gallery/after-water-damage-1.jpg",
    completionDate: "2024-03-05",
    duration: "10 days",
    stats: [
      { label: "Hardwood Saved", value: "1,800 sq ft" },
      { label: "Historic Features", value: "Preserved" },
      { label: "Ceiling Repairs", value: "3 rooms" },
    ],
  },
  {
    id: "5",
    slug: "marietta-commercial-fire",
    title: "Marietta Office Fire Restoration",
    description:
      "Complete restoration of commercial office space after electrical fire. Minimized business interruption with after-hours work schedule.",
    serviceType: "fire-damage",
    propertyType: "commercial",
    location: "Marietta, GA",
    beforeImage: "/gallery/before-fire-damage-2.jpg",
    afterImage: "/gallery/after-fire-damage-2.jpg",
    completionDate: "2024-02-22",
    duration: "2 weeks",
    stats: [
      { label: "Office Space", value: "5,000 sq ft" },
      { label: "Downtime", value: "3 days" },
      { label: "After-Hours Work", value: "80%" },
    ],
  },
  {
    id: "6",
    slug: "acworth-storm-damage",
    title: "Acworth Storm Damage Recovery",
    description:
      "Emergency response after severe storm caused roof damage and water intrusion. Tarped roof, extracted water, and completed full restoration.",
    serviceType: "storm-damage",
    propertyType: "residential",
    location: "Lake Acworth, GA",
    beforeImage: "/gallery/real/acworth-storm-roof-damage.jpg",
    afterImage: "/gallery/after-storm-damage-4.jpg",
    completionDate: "2024-03-18",
    duration: "12 days",
    stats: [
      { label: "Roof Area", value: "2,200 sq ft" },
      { label: "Water Damage", value: "4 rooms" },
      { label: "Emergency Tarp", value: "Same day" },
    ],
  },
  {
    id: "7",
    slug: "woodstock-smoke-damage",
    title: "Woodstock Smoke Damage Cleanup",
    description:
      "Comprehensive smoke damage cleanup after garage fire spread smoke throughout home. Complete odor elimination using ozone treatment.",
    serviceType: "smoke-damage",
    propertyType: "residential",
    location: "Towne Lake, Woodstock",
    beforeImage: "/gallery/before-fire-damage-2.jpg",
    afterImage: "/gallery/after-fire-damage-2.jpg",
    completionDate: "2024-01-20",
    duration: "6 days",
    stats: [
      { label: "Affected Area", value: "4,200 sq ft" },
      { label: "HVAC Cleaning", value: "Yes" },
      { label: "Odor Free", value: "Guaranteed" },
    ],
  },
  {
    id: "8",
    slug: "alpharetta-luxury-mold",
    title: "Alpharetta Luxury Home Mold Treatment",
    description:
      "High-end master bathroom mold remediation. Identified shower pan leak, removed mold, rebuilt with premium materials and waterproofing.",
    serviceType: "mold",
    propertyType: "luxury",
    location: "Windward, Alpharetta",
    beforeImage: "/gallery/before-mold-3.jpg",
    afterImage: "/gallery/after-mold-3.jpg",
    completionDate: "2024-02-28",
    duration: "8 days",
    stats: [
      { label: "Bathroom Size", value: "350 sq ft" },
      { label: "Custom Tile", value: "Yes" },
      { label: "Waterproofing", value: "Upgraded" },
    ],
  },
  {
    id: "9",
    slug: "smyrna-water-damage-condo",
    title: "Smyrna Condo Water Damage",
    description:
      "Multi-unit water damage from failed HVAC. Coordinated with HOA, restored three affected units with matching finishes.",
    serviceType: "water-damage",
    propertyType: "residential",
    location: "Vinings, Smyrna",
    beforeImage: "/gallery/before-water-damage-1.jpg",
    afterImage: "/gallery/after-water-damage-1.jpg",
    completionDate: "2024-03-12",
    duration: "7 days",
    stats: [
      { label: "Units Restored", value: "3" },
      { label: "Total Area", value: "2,800 sq ft" },
      { label: "HOA Coordination", value: "Yes" },
    ],
  },
  {
    id: "10",
    slug: "kennesaw-commercial-water",
    title: "Kennesaw Retail Water Extraction",
    description:
      "Emergency water extraction and restoration for retail store. Worked overnight to minimize business closure and preserve inventory.",
    serviceType: "water-damage",
    propertyType: "commercial",
    location: "Town Center, Kennesaw",
    beforeImage: "/gallery/real/kennesaw-water-damage-office.jpg",
    afterImage: "/gallery/after-water-damage-1.jpg",
    completionDate: "2024-01-25",
    duration: "4 days",
    stats: [
      { label: "Store Area", value: "3,200 sq ft" },
      { label: "Inventory Saved", value: "95%" },
      { label: "Closed Days", value: "2" },
    ],
  },
  {
    id: "11",
    slug: "canton-fire-damage",
    title: "Canton Residential Fire Restoration",
    description:
      "Complete home restoration after kitchen fire spread to adjacent rooms. Structural repairs, smoke cleanup, and content restoration.",
    serviceType: "fire-damage",
    propertyType: "residential",
    location: "Downtown Canton, GA",
    beforeImage: "/gallery/before-fire-damage-2.jpg",
    afterImage: "/gallery/after-fire-damage-2.jpg",
    completionDate: "2024-02-15",
    duration: "4 weeks",
    stats: [
      { label: "Rooms Rebuilt", value: "5" },
      { label: "Contents Cleaned", value: "200+ items" },
      { label: "Structural Repairs", value: "Extensive" },
    ],
  },
  {
    id: "12",
    slug: "powder-springs-storm",
    title: "Powder Springs Wind Damage",
    description:
      "Storm damage restoration after tree fell through roof. Emergency board-up, structural repairs, and complete interior restoration.",
    serviceType: "storm-damage",
    propertyType: "residential",
    location: "Lost Mountain, Powder Springs",
    beforeImage: "/gallery/before-storm-damage-4.jpg",
    afterImage: "/gallery/after-storm-damage-4.jpg",
    completionDate: "2024-03-22",
    duration: "3 weeks",
    stats: [
      { label: "Roof Repair", value: "1,400 sq ft" },
      { label: "Tree Removal", value: "Yes" },
      { label: "Rooms Restored", value: "3" },
    ],
  },
  {
    id: "13",
    slug: "marietta-luxury-flood",
    title: "East Cobb Luxury Home Flooding",
    description:
      "Extensive restoration after main water line break. Saved hardwood floors, restored custom kitchen, preserved high-end finishes throughout.",
    serviceType: "water-damage",
    propertyType: "luxury",
    location: "East Cobb, Marietta",
    beforeImage: "/gallery/before-water-damage-1.jpg",
    afterImage: "/gallery/after-water-damage-1.jpg",
    completionDate: "2024-01-30",
    duration: "14 days",
    stats: [
      { label: "Water Extracted", value: "3,800 gal" },
      { label: "Hardwood Saved", value: "2,400 sq ft" },
      { label: "Custom Features", value: "Preserved" },
    ],
  },
  {
    id: "14",
    slug: "roswell-mold-attic",
    title: "Roswell Attic Mold Remediation",
    description:
      "Complete attic mold remediation caused by roof leak. Identified source, removed contaminated insulation, treated structure, improved ventilation.",
    serviceType: "mold",
    propertyType: "residential",
    location: "Riverside, Roswell",
    beforeImage: "/gallery/real/roswell-mold-drywall-removal.jpg",
    afterImage: "/gallery/after-mold-3.jpg",
    completionDate: "2024-02-18",
    duration: "5 days",
    stats: [
      { label: "Attic Area", value: "1,600 sq ft" },
      { label: "Insulation Replaced", value: "Yes" },
      { label: "Ventilation", value: "Improved" },
    ],
  },
  {
    id: "15",
    slug: "acworth-commercial-smoke",
    title: "Acworth Restaurant Smoke Cleanup",
    description:
      "Emergency smoke damage cleanup after kitchen equipment fire. Deep cleaned entire restaurant, eliminated odors, passed health inspection.",
    serviceType: "smoke-damage",
    propertyType: "commercial",
    location: "Downtown Acworth, GA",
    beforeImage: "/gallery/before-fire-damage-2.jpg",
    afterImage: "/gallery/after-fire-damage-2.jpg",
    completionDate: "2024-03-08",
    duration: "5 days",
    stats: [
      { label: "Restaurant Size", value: "2,800 sq ft" },
      { label: "Kitchen Cleaned", value: "Deep clean" },
      { label: "Reopened", value: "6 days" },
    ],
  },
]

export interface FieldPhoto {
  id: string
  src: string
  alt: string
  caption: string
  location: string
  serviceType: GalleryProject["serviceType"]
  caseStudy?: string
}

// Real job-site photos from Atlas Mitigation crews (not staged before/after pairs).
export const stormResponsePhotos: FieldPhoto[] = [
  {
    id: "storm-1",
    src: "/gallery/storm-douglas/tree-through-roof-exterior.jpg",
    alt: "Tree fallen through a roofline after storm damage in Douglas, GA",
    caption:
      "A mature pine came down directly through the roofline during the storm, exposing the attic and interior below.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-2",
    src: "/gallery/storm-douglas/downed-tree-multiple-properties.jpg",
    alt: "A large fallen tree spanning multiple properties after a storm",
    caption:
      "A single fallen tree spanned three properties — a common sight across Douglas, GA after the storm.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-3",
    src: "/gallery/storm-douglas/ceiling-collapse-interior.jpg",
    alt: "Collapsed bedroom ceiling with exposed insulation after storm damage",
    caption:
      "Inside a bedroom, the ceiling gave way under a fallen tree, dropping insulation and framing into the living space.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-4",
    src: "/gallery/storm-douglas/exposed-roof-framing.jpg",
    alt: "Exposed roof framing after storm damage assessment",
    caption:
      "With the roof deck breached, our crew assessed exposed framing before tarping to stop further water intrusion.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-5",
    src: "/gallery/storm-douglas/crew-tarping-near-felled-tree.jpg",
    alt: "Atlas Mitigation crew installing an emergency roof tarp next to a felled tree",
    caption:
      "Our team worked alongside downed trees to get emergency tarps installed the same day.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-6",
    src: "/gallery/storm-douglas/technician-harness-roof-tarp.jpg",
    alt: "Harnessed technician securing a tarp over a damaged roof",
    caption:
      "A harnessed technician secures a tarp over damaged shingles to protect the home until permanent repairs begin.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-7",
    src: "/gallery/storm-douglas/wind-damage-siding-closeup.jpg",
    alt: "Wind-damaged siding and exposed insulating sheathing",
    caption:
      "High winds tore siding and insulating sheathing loose, exposing the wall assembly beneath.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-8",
    src: "/gallery/storm-douglas/moisture-meter-at-risk-reading.jpg",
    alt: "Moisture meter showing an at-risk reading on water-damaged framing",
    caption:
      "Moisture meters let our techs find hidden water intrusion behind walls before it turns into mold.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-9",
    src: "/gallery/storm-douglas/commercial-building-dehumidifiers.jpg",
    alt: "Commercial-grade dehumidifiers set up inside a community building after storm damage",
    caption:
      "Storm response isn't just homes — we set up commercial-grade drying equipment for local businesses and community buildings too.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-10",
    src: "/gallery/storm-douglas/stabilized-tarped-roof-wide.jpg",
    alt: "A fully tarped roof stabilized after storm damage",
    caption:
      "A fully tarped roof, stabilized and weather-tight while the homeowner's insurance claim and permanent repairs move forward.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-11",
    src: "/gallery/storm-douglas/interior-ceiling-hole-kitchen.jpg",
    alt: "A hole punched through a kitchen ceiling exposing insulation and framing",
    caption:
      "A hole punched through this kitchen ceiling exposed insulation and framing after the storm.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-12",
    src: "/gallery/storm-douglas/tarped-wall-and-roof-corner.jpg",
    alt: "Torn siding and a breached roofline covered with tarps",
    caption:
      "Torn siding and a breached roofline covered with tarps to stop further water intrusion.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-13",
    src: "/gallery/storm-douglas/completed-metal-roof-repair.jpg",
    alt: "A finished standing-seam metal roof replacement",
    caption:
      "A finished standing-seam metal roof, one of the properties fully restored after the storm.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-14",
    src: "/gallery/storm-douglas/commercial-roof-debris-cleanup.jpg",
    alt: "Crew clearing storm debris from a commercial building roof",
    caption:
      "Our crew clearing storm debris from a commercial roof, with downed trees still blocking the road below.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-15",
    src: "/gallery/storm-douglas/tree-limbs-over-roof.jpg",
    alt: "Storm-snapped tree branches draped across a roofline",
    caption:
      "Storm-snapped branches draped across a roofline, assessed before cleanup and repair.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-16",
    src: "/gallery/storm-douglas/cabin-style-home-tarped-roof.jpg",
    alt: "A cabin-style home with a fully tarped roof",
    caption:
      "A fully tarped roof over a cabin-style home, secured and weather-tight.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-17",
    src: "/gallery/storm-douglas/patched-roof-section-poolside-home.jpg",
    alt: "A patched section of roofing on a home with a backyard pool",
    caption:
      "A patched section of roofing on a home with a pool and screened porch, part of our wider storm response.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-18",
    src: "/gallery/storm-douglas/tarped-deck-and-roof-damage.jpg",
    alt: "Tarped deck and roof damage after a storm",
    caption:
      "Storm damage to a home's deck and roofline, tarped to prevent further water intrusion.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-19",
    src: "/gallery/storm-douglas/removing-storm-related-mold-drywall.jpg",
    alt: "Crew removing mold-contaminated drywall after storm water intrusion",
    caption:
      "When storm intrusion sits too long it turns into mold — our crew removing contaminated drywall during follow-up work.",
    location: "Douglas, GA",
    serviceType: "mold",
  },
  {
    id: "storm-20",
    src: "/gallery/storm-douglas/tarped-roof-dormers-wide.jpg",
    alt: "A tarped roof over a home with multiple dormers",
    caption: "A fully tarped roof over a multi-dormer home, secured after the storm.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "storm-21",
    src: "/gallery/storm-douglas/tarped-roof-from-truck.jpg",
    alt: "A tarped roof seen from a crew truck in the driveway",
    caption: "Another stop on our route through Douglas, GA — roof tarped and secured.",
    location: "Douglas, GA",
    serviceType: "storm-damage",
  },
]

export const fieldPhotos: FieldPhoto[] = [
  {
    id: "field-1",
    src: "/gallery/real/acworth-mold-crew-attic-access.jpg",
    alt: "Crew in protective suits cutting attic access to reach a mold source",
    caption:
      "Our crew in full PPE cutting attic access to reach a hidden mold source in Acworth.",
    location: "Acworth, GA",
    serviceType: "mold",
  },
  {
    id: "field-2",
    src: "/gallery/real/acworth-containment-air-scrubber.jpg",
    alt: "Negative-air containment and air scrubber running during mold remediation",
    caption:
      "Negative-air containment and an air scrubber running during a mold remediation job in Acworth.",
    location: "Acworth, GA",
    serviceType: "mold",
  },
  {
    id: "field-3",
    src: "/gallery/real/acworth-storm-roof-damage.jpg",
    alt: "Storm-damaged roofline in Acworth after a fallen limb",
    caption:
      "Storm damage to an Acworth roofline after a fallen limb — assessed same-day.",
    location: "Acworth, GA",
    serviceType: "storm-damage",
  },
  {
    id: "field-4",
    src: "/gallery/real/kennesaw-water-damage-office.jpg",
    alt: "Water damage pooling on the floor around office equipment",
    caption:
      "Water damage pooling around office equipment in Kennesaw before extraction began.",
    location: "Kennesaw, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-5",
    src: "/gallery/real/roswell-mold-drywall-removal.jpg",
    alt: "Technicians removing mold-contaminated drywall",
    caption:
      "Our techs remove mold-contaminated drywall during a Roswell remediation project.",
    location: "Roswell, GA",
    serviceType: "mold",
  },
  {
    id: "field-6",
    src: "/gallery/real/sandy-springs-drying-equipment.jpg",
    alt: "Industrial air movers and dehumidifier drying a gutted room",
    caption:
      "Industrial air movers and a dehumidifier drying a gutted room in Sandy Springs.",
    location: "Sandy Springs, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-7",
    src: "/gallery/real/powder-springs-exposed-framing.jpg",
    alt: "Exposed ceiling joists and subfloor after water-damaged drywall removal",
    caption:
      "Ceiling and subfloor exposed after water-damaged drywall removal in Powder Springs.",
    location: "Powder Springs, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-8",
    src: "/gallery/real/marietta-tree-impact-damage.jpg",
    alt: "Fallen tree breaching a home's exterior wall and roofline",
    caption:
      "A fallen tree breached this Marietta home's exterior wall and roofline.",
    location: "Marietta, GA",
    serviceType: "storm-damage",
  },
  {
    id: "field-9",
    src: "/gallery/real/dallas-storm-tree-removal-crew.jpg",
    alt: "Crew clearing a fallen tree off a garage roof",
    caption:
      "Crews clearing a tree off a garage roof after storm damage in Dallas, GA.",
    location: "Dallas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "field-10",
    src: "/gallery/real/mcdonough-hardwood-floor-demo.jpg",
    alt: "Crew removing water-damaged hardwood flooring",
    caption:
      "Removing water-damaged hardwood flooring in a McDonough home.",
    location: "McDonough, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-11",
    src: "/gallery/real/acworth-flooring-demo-debris.jpg",
    alt: "Water-damaged flooring torn out and piled during demo",
    caption: "Water-damaged flooring torn out and piled during demo in Acworth.",
    location: "Acworth, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-12",
    src: "/gallery/real/acworth-furniture-protection.jpg",
    alt: "Furniture wrapped in plastic to protect it during restoration work",
    caption: "Furniture wrapped and protected while we work around it in Acworth.",
    location: "Acworth, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-13",
    src: "/gallery/real/chattanooga-entryway-water-stains.jpg",
    alt: "Water staining across an entryway floor",
    caption:
      "Water staining across an entryway floor in Chattanooga, documented before extraction and drying.",
    location: "Chattanooga, TN",
    serviceType: "water-damage",
  },
  {
    id: "field-14",
    src: "/gallery/real/atlanta-residential-exterior.jpg",
    alt: "Residential property exterior in Atlanta, GA",
    caption: "A residential property we serviced in the Atlanta area.",
    location: "Atlanta, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-15",
    src: "/gallery/real/braselton-residential-exterior.jpg",
    alt: "Residential property exterior in Braselton, GA",
    caption: "A residential property we serviced in Braselton.",
    location: "Braselton, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-16",
    src: "/gallery/real/cumming-commercial-exterior.jpg",
    alt: "Commercial property exterior in Cumming, GA",
    caption: "A commercial property we serviced in Cumming.",
    location: "Cumming, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-17",
    src: "/gallery/real/dallas-residential-exterior.jpg",
    alt: "Residential property exterior in Dallas, GA",
    caption: "A residential property we serviced in Dallas.",
    location: "Dallas, GA",
    serviceType: "storm-damage",
  },
  {
    id: "field-18",
    src: "/gallery/real/murphy-nc-commercial-exterior.jpg",
    alt: "Commercial property exterior in Murphy, NC",
    caption: "A commercial property we serviced in Murphy, NC.",
    location: "Murphy, NC",
    serviceType: "water-damage",
  },
  {
    id: "field-19",
    src: "/gallery/real/powder-springs-residential-exterior.jpg",
    alt: "Residential property exterior in Powder Springs, GA",
    caption: "A residential property we serviced near our Powder Springs home base.",
    location: "Powder Springs, GA",
    serviceType: "water-damage",
  },
  {
    id: "field-20",
    src: "/gallery/real/metro-atlanta-commercial-exterior.jpg",
    alt: "Commercial strip retail exterior in the metro Atlanta area",
    caption: "A commercial property we serviced in the metro Atlanta area.",
    location: "Metro Atlanta, GA",
    serviceType: "water-damage",
  },
]

export interface PanoramaImage {
  id: string
  title: string
  panoramaImageUrl: string
  thumbnailUrl: string
  caption?: string
  serviceTitle?: string
  locationCity?: string
  description?: string
  featured: boolean
  captureDate?: string
}

export const fallbackPanoramaImages: PanoramaImage[] = [
  {
    id: "sample-360-1",
    title: "Water Damage Restoration In Progress",
    panoramaImageUrl: "/gallery/360-sample.jpg",
    thumbnailUrl: "/gallery/360-sample.jpg",
    caption:
      "Water Damage Restoration In Progress — Containment & Drying Equipment Setup",
    serviceTitle: "Water Damage",
    locationCity: "Acworth",
    description:
      "360° view of an active water damage restoration showing containment barriers and industrial drying equipment in place.",
    featured: true,
    captureDate: "2024-03-15",
  },
]

export function getProjectBySlug(slug: string): GalleryProject | undefined {
  return galleryProjects.find((p) => p.slug === slug)
}

export function getProjectsByServiceType(
  serviceType: string
): GalleryProject[] {
  if (serviceType === "all") return galleryProjects
  return galleryProjects.filter((p) => p.serviceType === serviceType)
}

export function getProjectsByPropertyType(
  propertyType: string
): GalleryProject[] {
  if (propertyType === "all") return galleryProjects
  return galleryProjects.filter((p) => p.propertyType === propertyType)
}
