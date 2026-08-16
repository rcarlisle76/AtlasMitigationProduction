export interface Location {
  slug: string
  city: string
  state: string
  county: string
  featured: boolean
  description: string
  neighborhoods: string[]
  zipCodes: string[]
  responseTime: string
  projectsCompleted: number
  metaTitle: string
  metaDescription: string
  /**
   * "standard" (default) = local metro-Atlanta footprint with same-day emergency dispatch.
   * "regional" = outside the standard footprint; served on a project/deployment basis only.
   * Controls whether the location page shows 24/7 emergency language and customer testimonials.
   */
  serviceMode?: "standard" | "regional"
}

export const locations: Location[] = [
  {
    slug: "acworth",
    city: "Acworth",
    state: "GA",
    county: "Cobb County",
    featured: true,
    description:
      "Atlas Mitigation is proud to serve Acworth, Georgia, with professional fire and water damage restoration services. Located just north of Atlanta, Acworth is known for its beautiful lakefront community on Lake Allatoona and its charming historic downtown. When disaster strikes in Acworth, our certified technicians respond quickly to minimize damage and restore your property to its pre-loss condition. We understand the unique challenges of restoring homes in this area, from lakefront properties to historic homes in downtown Acworth.",
    neighborhoods: [
      "Downtown Acworth",
      "Lake Acworth",
      "Lake Allatoona",
      "Brookstone",
      "The Enclave",
      "Bentwater",
      "Sterling on the Lake",
      "Governors Towne Club",
      "Kennesaw Due West",
    ],
    zipCodes: ["30101", "30102"],
    responseTime: "45 minutes",
    projectsCompleted: 127,
    metaTitle: "Water & Fire Damage Restoration Acworth GA | 24/7 Service",
    metaDescription:
      "24/7 water and fire damage restoration in Acworth, GA. Fast 45-min response. Serving Lake Acworth, Brookstone & all neighborhoods. Call (770) 588-1119.",
  },
  {
    slug: "marietta",
    city: "Marietta",
    state: "GA",
    county: "Cobb County",
    featured: true,
    description:
      "Atlas Mitigation provides comprehensive restoration services throughout Marietta, Georgia. As the county seat of Cobb County, Marietta offers a blend of historic charm and modern living. From the historic homes around Marietta Square to newer developments in East Cobb, our team has the expertise to handle any restoration project. We specialize in preserving the character of historic properties while providing the latest restoration techniques for modern homes.",
    neighborhoods: [
      "Marietta Square",
      "East Cobb",
      "West Cobb",
      "Lassiter High School Area",
      "Wheeler High School Area",
      "Walton High School Area",
      "Indian Hills",
      "Sope Creek",
      "Lower Roswell",
    ],
    zipCodes: ["30060", "30062", "30064", "30066", "30067", "30068", "30069"],
    responseTime: "40 minutes",
    projectsCompleted: 183,
    metaTitle: "Water & Fire Damage Restoration Marietta GA | Emergency Service",
    metaDescription:
      "Professional water and fire damage restoration in Marietta, GA. 40-min response. East Cobb, West Cobb & all areas. IICRC certified. Call (770) 588-1119.",
  },
  {
    slug: "kennesaw",
    city: "Kennesaw",
    state: "GA",
    county: "Cobb County",
    featured: true,
    description:
      "Kennesaw, Georgia, home of Kennesaw State University and the historic Kennesaw Mountain, is served by Atlas Mitigation's professional restoration team. Whether you're dealing with water damage in a residential neighborhood near Town Center or fire damage in a commercial property near the university, our certified technicians are ready to respond. We understand the importance of quick restoration for both homeowners and businesses in this growing community.",
    neighborhoods: [
      "Town Center",
      "Legacy Park",
      "The Village at Town Center",
      "Pinetree Country Club",
      "Stilesboro",
      "Shiloh Valley",
      "Kennesaw Battlefield",
      "Barrett Parkway",
    ],
    zipCodes: ["30144", "30152", "30156"],
    responseTime: "45 minutes",
    projectsCompleted: 94,
    metaTitle: "Water & Fire Damage Restoration Kennesaw GA | 24/7 Response",
    metaDescription:
      "Emergency water and fire damage restoration in Kennesaw, GA. 45-min response. Town Center, Legacy Park & surrounding areas. Call (770) 588-1119.",
  },
  {
    slug: "woodstock",
    city: "Woodstock",
    state: "GA",
    county: "Cherokee County",
    featured: false,
    description:
      "Atlas Mitigation serves Woodstock, Georgia, with 24/7 emergency restoration services. Known for its revitalized downtown and family-friendly atmosphere, Woodstock has grown rapidly in recent years. Our team is experienced in restoring properties throughout this beautiful Cherokee County community, from the charming homes near Downtown Woodstock to the larger properties in Towne Lake and surrounding neighborhoods.",
    neighborhoods: [
      "Downtown Woodstock",
      "Towne Lake",
      "Eagle Watch",
      "Brookshire",
      "Bradshaw Farm",
      "The Park at Towne Lake",
      "Mill Creek",
    ],
    zipCodes: ["30188", "30189"],
    responseTime: "50 minutes",
    projectsCompleted: 67,
    metaTitle: "Water & Fire Damage Restoration Woodstock GA | Fast Response",
    metaDescription:
      "24/7 water and fire damage restoration in Woodstock, GA. Towne Lake, Downtown & all areas. Cherokee County emergency service. Call (770) 588-1119.",
  },
  {
    slug: "canton",
    city: "Canton",
    state: "GA",
    county: "Cherokee County",
    featured: false,
    description:
      "Canton, the county seat of Cherokee County, is served by Atlas Mitigation's professional restoration team. With its growing population and mix of historic downtown charm and new development, Canton requires restoration services that understand both traditional and modern construction. Our team provides fast emergency response and thorough restoration for homes and businesses throughout the Canton area.",
    neighborhoods: [
      "Downtown Canton",
      "Hickory Flat",
      "Buffington",
      "Macedonia",
      "Cherokee Mills",
      "Riverstone",
    ],
    zipCodes: ["30114", "30115"],
    responseTime: "55 minutes",
    projectsCompleted: 42,
    metaTitle: "Water & Fire Damage Restoration Canton GA | Emergency Service",
    metaDescription:
      "Professional water and fire damage restoration in Canton, GA. Cherokee County coverage. Downtown Canton & all areas. Call (770) 588-1119.",
  },
  {
    slug: "roswell",
    city: "Roswell",
    state: "GA",
    county: "Fulton County",
    featured: false,
    description:
      "Atlas Mitigation provides premium restoration services to Roswell, Georgia, known for its historic homes, upscale neighborhoods, and vibrant downtown. Our team specializes in restoring high-end properties and understands the importance of preserving the character of Roswell's historic district. From water damage in riverside homes along the Chattahoochee to fire restoration in established neighborhoods, we deliver exceptional results.",
    neighborhoods: [
      "Historic Roswell",
      "Riverside",
      "Mountain Park",
      "Horseshoe Bend",
      "Willow Springs",
      "Martin's Landing",
      "Lake Charles",
    ],
    zipCodes: ["30075", "30076", "30077"],
    responseTime: "50 minutes",
    projectsCompleted: 78,
    metaTitle: "Water & Fire Damage Restoration Roswell GA | Luxury Home Experts",
    metaDescription:
      "Premium water and fire damage restoration in Roswell, GA. Historic home specialists. Riverside, Mountain Park & all areas. Call (770) 588-1119.",
  },
  {
    slug: "alpharetta",
    city: "Alpharetta",
    state: "GA",
    county: "Fulton County",
    featured: false,
    description:
      "Atlas Mitigation serves Alpharetta, Georgia's technology hub, with comprehensive restoration services. Home to numerous corporate headquarters and upscale residential communities, Alpharetta demands restoration services that match its high standards. Our team responds quickly to emergencies and delivers meticulous restoration work that meets the expectations of Alpharetta's discerning homeowners and business owners.",
    neighborhoods: [
      "Avalon",
      "Windward",
      "Downtown Alpharetta",
      "Wills Park",
      "Webb Bridge",
      "Crabapple",
      "The Manor",
    ],
    zipCodes: ["30004", "30005", "30009", "30022", "30023"],
    responseTime: "55 minutes",
    projectsCompleted: 61,
    metaTitle: "Water & Fire Damage Restoration Alpharetta GA | 24/7 Service",
    metaDescription:
      "24/7 water and fire damage restoration in Alpharetta, GA. Avalon, Windward & North Fulton areas. Commercial & residential. Call (770) 588-1119.",
  },
  {
    slug: "smyrna",
    city: "Smyrna",
    state: "GA",
    county: "Cobb County",
    featured: false,
    description:
      "Atlas Mitigation provides fast and reliable restoration services to Smyrna, Georgia. Located just northwest of Atlanta, Smyrna offers convenient access while maintaining a strong sense of community. Our team serves both the established neighborhoods near downtown Smyrna and newer developments, providing the same professional service that has made us the trusted choice for restoration in Cobb County.",
    neighborhoods: [
      "Downtown Smyrna",
      "Vinings",
      "Belmont Hills",
      "King Springs",
      "Ivy Walk",
      "Green Hills",
      "Smyrna Market Village",
    ],
    zipCodes: ["30080", "30081", "30082"],
    responseTime: "35 minutes",
    projectsCompleted: 89,
    metaTitle: "Water & Fire Damage Restoration Smyrna GA | Fast Response",
    metaDescription:
      "Emergency water and fire damage restoration in Smyrna, GA. 35-min response. Vinings, Downtown & all areas. Cobb County experts. Call (770) 588-1119.",
  },
  {
    slug: "powder-springs",
    city: "Powder Springs",
    state: "GA",
    county: "Cobb County",
    featured: false,
    description:
      "Powder Springs, Georgia, receives full restoration service coverage from Atlas Mitigation. This growing Cobb County community combines suburban living with easy access to Atlanta. Our team provides emergency response and complete restoration services for water, fire, mold, and storm damage. We're committed to helping Powder Springs residents recover quickly from any disaster.",
    neighborhoods: [
      "Lost Mountain",
      "Hicks Road",
      "Macland Road",
      "McEachern High School Area",
      "Powder Springs Downtown",
    ],
    zipCodes: ["30127"],
    responseTime: "45 minutes",
    projectsCompleted: 38,
    metaTitle: "Water & Fire Damage Restoration Powder Springs GA",
    metaDescription:
      "Professional water and fire damage restoration in Powder Springs, GA. Lost Mountain & all areas. 24/7 Cobb County service. Call (770) 588-1119.",
  },
  {
    slug: "dallas",
    city: "Dallas",
    state: "GA",
    county: "Paulding County",
    featured: false,
    description:
      "Atlas Mitigation extends our professional restoration services to Dallas, Georgia, and surrounding Paulding County areas. As this community continues to grow, residents need reliable restoration services they can trust. Our certified technicians provide the same high-quality emergency response and thorough restoration work that has earned us the trust of homeowners throughout metro Atlanta.",
    neighborhoods: [
      "Downtown Dallas",
      "Villa Rica Highway",
      "Seven Hills",
      "Hiram Highway Area",
    ],
    zipCodes: ["30132", "30157"],
    responseTime: "60 minutes",
    projectsCompleted: 24,
    metaTitle: "Water & Fire Damage Restoration Dallas GA | Paulding County",
    metaDescription:
      "24/7 water and fire damage restoration in Dallas & Paulding County, GA. Emergency response. Certified technicians. Call (770) 588-1119.",
  },
  {
    slug: "decatur",
    city: "Decatur",
    state: "GA",
    county: "DeKalb County",
    featured: false,
    description:
      "Atlas Mitigation provides expert restoration services to Decatur, Georgia, a vibrant city known for its walkable downtown, independent restaurants, and diverse neighborhoods. Located just east of Atlanta, Decatur features a mix of charming bungalows, historic homes, and modern developments. Our certified technicians respond quickly to water, fire, and mold emergencies throughout Decatur, delivering restoration that preserves the unique character of each property.",
    neighborhoods: [
      "Downtown Decatur",
      "Oakhurst",
      "Winnona Park",
      "MAK Historic District",
      "Great Lakes",
      "Glennwood Estates",
      "Medlock Park",
      "Midway Woods",
    ],
    zipCodes: ["30030", "30031", "30032", "30033", "30034"],
    responseTime: "45 minutes",
    projectsCompleted: 53,
    metaTitle: "Water & Fire Damage Restoration Decatur GA | 24/7 Emergency",
    metaDescription:
      "24/7 water and fire damage restoration in Decatur, GA. Serving Oakhurst, Downtown Decatur & all DeKalb County neighborhoods. Call (770) 588-1119.",
  },
  {
    slug: "buckhead",
    city: "Buckhead",
    state: "GA",
    county: "Fulton County",
    featured: false,
    description:
      "Atlas Mitigation specializes in high-end restoration services for Buckhead, Atlanta's premier upscale district. Home to luxury estates, high-rise condominiums, and prestigious commercial properties, Buckhead demands restoration professionals who understand the value of fine finishes and premium materials. Our team provides meticulous restoration for water, fire, and mold damage, protecting your investment with the care and attention Buckhead properties deserve.",
    neighborhoods: [
      "Tuxedo Park",
      "Chastain Park",
      "Peachtree Hills",
      "Garden Hills",
      "Peachtree Battle",
      "Brookhaven",
      "Lenox",
      "Phipps Plaza Area",
    ],
    zipCodes: ["30305", "30309", "30319", "30324", "30326", "30342"],
    responseTime: "40 minutes",
    projectsCompleted: 71,
    metaTitle: "Water & Fire Damage Restoration Buckhead Atlanta | Luxury Specialists",
    metaDescription:
      "Premium water and fire damage restoration in Buckhead, Atlanta. Luxury home & high-rise specialists. Tuxedo Park, Chastain Park & all areas. Call (770) 588-1119.",
  },
  {
    slug: "downtown-atlanta",
    city: "Downtown Atlanta",
    state: "GA",
    county: "Fulton County",
    featured: false,
    description:
      "Atlas Mitigation serves Downtown Atlanta with comprehensive commercial and residential restoration services. As the heart of Georgia's capital city, Downtown Atlanta features high-rise office buildings, historic loft conversions, and mixed-use developments that require specialized restoration expertise. Our team handles everything from water damage in commercial towers to fire restoration in historic properties, minimizing downtime and preserving the integrity of every structure.",
    neighborhoods: [
      "Centennial Hill",
      "Fairlie-Poplar",
      "South Downtown",
      "Castleberry Hill",
      "Five Points",
      "Peachtree Center",
      "Sweet Auburn",
      "SoNo District",
    ],
    zipCodes: ["30303", "30308", "30312", "30313", "30314"],
    responseTime: "35 minutes",
    projectsCompleted: 92,
    metaTitle: "Water & Fire Damage Restoration Downtown Atlanta | Commercial Experts",
    metaDescription:
      "24/7 water and fire damage restoration in Downtown Atlanta. Commercial & residential specialists. Fast 35-min response. Call (770) 588-1119.",
  },
  {
    slug: "lawrenceville",
    city: "Lawrenceville",
    state: "GA",
    county: "Gwinnett County",
    featured: false,
    description:
      "Atlas Mitigation provides professional restoration services to Lawrenceville, Georgia, the county seat of Gwinnett County. As one of the fastest-growing counties in the nation, Gwinnett features a diverse mix of residential neighborhoods, commercial centers, and mixed-use developments. Our certified technicians respond quickly to water, fire, and mold emergencies throughout Lawrenceville and surrounding Gwinnett County communities, delivering expert restoration that protects your property and investment.",
    neighborhoods: [
      "Downtown Lawrenceville",
      "Sugarloaf",
      "Grayson",
      "Snellville",
      "Lilburn",
      "Duluth",
      "Suwanee",
      "Dacula",
    ],
    zipCodes: ["30043", "30044", "30045", "30046", "30049"],
    responseTime: "50 minutes",
    projectsCompleted: 45,
    metaTitle: "Water & Fire Damage Restoration Lawrenceville GA | Gwinnett County",
    metaDescription:
      "Professional water and fire damage restoration in Lawrenceville & Gwinnett County, GA. 24/7 emergency response. Certified technicians. Call (770) 588-1119.",
  },
  {
    slug: "sandy-springs",
    city: "Sandy Springs",
    state: "GA",
    county: "Fulton County",
    featured: false,
    description:
      "Atlas Mitigation provides expert restoration services to Sandy Springs, Georgia, one of Atlanta's most affluent suburban cities. Known for its mix of luxury homes, corporate headquarters, and upscale shopping along the Perimeter, Sandy Springs demands restoration professionals who deliver exceptional quality. Our certified technicians respond quickly to water, fire, and mold emergencies throughout Sandy Springs, handling everything from high-rise condos along the Chattahoochee to estate homes in the city's prestigious neighborhoods.",
    neighborhoods: [
      "Riverside",
      "Mount Vernon",
      "Dunwoody",
      "Perimeter Center",
      "Powers Ferry",
      "Spalding Drive",
      "Glenridge",
      "Hammond Drive",
    ],
    zipCodes: ["30328", "30338", "30342", "30350"],
    responseTime: "40 minutes",
    projectsCompleted: 64,
    metaTitle: "Water & Fire Damage Restoration Sandy Springs GA | 24/7 Emergency",
    metaDescription:
      "Premium water and fire damage restoration in Sandy Springs, GA. Serving Riverside, Mount Vernon & all Fulton County neighborhoods. Call (770) 588-1119.",
  },
  {
    slug: "braselton",
    city: "Braselton",
    state: "GA",
    county: "Jackson County",
    featured: false,
    description:
      "Atlas Mitigation extends professional restoration services to Braselton, Georgia, a fast-growing community spanning Jackson, Hall, Gwinnett, and Barrow counties. From established neighborhoods to newer developments near the Chateau Elan area, our certified technicians provide the same rapid emergency response and thorough water, fire, and mold restoration that homeowners throughout North Georgia rely on.",
    neighborhoods: ["Downtown Braselton", "Chateau Elan", "Mill Creek", "Jefferson Highway Area"],
    zipCodes: ["30517"],
    responseTime: "70 minutes",
    projectsCompleted: 19,
    metaTitle: "Water & Fire Damage Restoration Braselton GA | 24/7 Service",
    metaDescription:
      "Professional water and fire damage restoration in Braselton, GA. Chateau Elan & surrounding areas. Certified technicians. Call (770) 588-1119.",
  },
  {
    slug: "cumming",
    city: "Cumming",
    state: "GA",
    county: "Forsyth County",
    featured: false,
    description:
      "Atlas Mitigation provides professional restoration services to Cumming, Georgia, the county seat of one of the fastest-growing counties in the state. From residential neighborhoods near Vickery Village to commercial properties along the Highway 400 corridor, our certified technicians deliver fast emergency response and complete restoration for water, fire, mold, and storm damage throughout Forsyth County.",
    neighborhoods: ["Downtown Cumming", "Vickery Village", "Sawnee Mountain", "Highway 400 Corridor"],
    zipCodes: ["30040", "30041"],
    responseTime: "60 minutes",
    projectsCompleted: 22,
    metaTitle: "Water & Fire Damage Restoration Cumming GA | Forsyth County",
    metaDescription:
      "24/7 water and fire damage restoration in Cumming & Forsyth County, GA. Vickery Village, Downtown Cumming & surrounding areas. Call (770) 588-1119.",
  },
  {
    slug: "douglas",
    city: "Douglas",
    state: "GA",
    county: "Coffee County",
    featured: false,
    description:
      "Atlas Mitigation mobilized a regional storm-response team to Douglas, Georgia, and surrounding Coffee County after a major hurricane caused widespread wind and tree damage across the area. This deployment sits outside our standard metro-Atlanta service footprint — our crews spent extended time on the ground providing emergency roof tarping, storm debris cleanup, moisture assessment, and drying services for homes, businesses, and community buildings hit hardest by the storm. Response to Douglas is coordinated on a regional, project basis rather than our standard local emergency dispatch.",
    neighborhoods: ["Douglas city limits", "Coffee County"],
    zipCodes: ["31533"],
    responseTime: "24-48 hours",
    projectsCompleted: 15,
    metaTitle: "Storm & Hurricane Damage Response Douglas GA | Regional Team",
    metaDescription:
      "Regional storm and hurricane damage response in Douglas, GA & Coffee County. Emergency roof tarping, debris cleanup, water extraction. Call (770) 588-1119.",
    serviceMode: "regional",
  },
  {
    slug: "chattanooga",
    city: "Chattanooga",
    state: "TN",
    county: "Hamilton County",
    featured: false,
    description:
      "Atlas Mitigation has taken on water damage restoration projects in Chattanooga, Tennessee on a project basis, extending select jobs beyond our core metro-Atlanta footprint. Our certified technicians bring the same water extraction, drying, and restoration standards to Chattanooga properties that we apply throughout North Georgia. Because Chattanooga is outside our standard local service area, response is scheduled rather than same-day.",
    neighborhoods: ["Chattanooga"],
    zipCodes: ["37402"],
    responseTime: "48-72 hours",
    projectsCompleted: 1,
    metaTitle: "Water Damage Restoration Chattanooga TN | Project-Basis Service",
    metaDescription:
      "Water damage restoration in Chattanooga, TN, available on a project basis. Certified technicians, North Georgia standards. Call (770) 588-1119.",
    serviceMode: "regional",
  },
]

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug)
}

export function getFeaturedLocations(): Location[] {
  return locations.filter((l) => l.featured)
}
