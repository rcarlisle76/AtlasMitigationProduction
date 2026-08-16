import { createClient } from '@sanity/client'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(__dirname, '..', 'public')

const client = createClient({
  projectId: 'prkqtff7',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
})

const DOUGLAS_STORM_CASE_STUDY = 'douglas-storm-response'

// Mirrors src/data/gallery.ts stormResponsePhotos — migrated into Sanity as
// fieldPhoto documents tagged with caseStudy so they group on the Gallery page.
const stormResponsePhotos = [
  ['storm-douglas/tree-through-roof-exterior.jpg', 'Tree fallen through a roofline after storm damage in Douglas, GA', 'A mature pine came down directly through the roofline during the storm, exposing the attic and interior below.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/downed-tree-multiple-properties.jpg', 'A large fallen tree spanning multiple properties after a storm', 'A single fallen tree spanned three properties — a common sight across Douglas, GA after the storm.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/ceiling-collapse-interior.jpg', 'Collapsed bedroom ceiling with exposed insulation after storm damage', 'Inside a bedroom, the ceiling gave way under a fallen tree, dropping insulation and framing into the living space.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/exposed-roof-framing.jpg', 'Exposed roof framing after storm damage assessment', 'With the roof deck breached, our crew assessed exposed framing before tarping to stop further water intrusion.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/crew-tarping-near-felled-tree.jpg', 'Atlas Mitigation crew installing an emergency roof tarp next to a felled tree', 'Our team worked alongside downed trees to get emergency tarps installed the same day.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/technician-harness-roof-tarp.jpg', 'Harnessed technician securing a tarp over a damaged roof', 'A harnessed technician secures a tarp over damaged shingles to protect the home until permanent repairs begin.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/wind-damage-siding-closeup.jpg', 'Wind-damaged siding and exposed insulating sheathing', 'High winds tore siding and insulating sheathing loose, exposing the wall assembly beneath.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/moisture-meter-at-risk-reading.jpg', 'Moisture meter showing an at-risk reading on water-damaged framing', 'Moisture meters let our techs find hidden water intrusion behind walls before it turns into mold.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/commercial-building-dehumidifiers.jpg', 'Commercial-grade dehumidifiers set up inside a community building after storm damage', "Storm response isn't just homes — we set up commercial-grade drying equipment for local businesses and community buildings too.", 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/stabilized-tarped-roof-wide.jpg', 'A fully tarped roof stabilized after storm damage', "A fully tarped roof, stabilized and weather-tight while the homeowner's insurance claim and permanent repairs move forward.", 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/interior-ceiling-hole-kitchen.jpg', 'A hole punched through a kitchen ceiling exposing insulation and framing', 'A hole punched through this kitchen ceiling exposed insulation and framing after the storm.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/tarped-wall-and-roof-corner.jpg', 'Torn siding and a breached roofline covered with tarps', 'Torn siding and a breached roofline covered with tarps to stop further water intrusion.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/completed-metal-roof-repair.jpg', 'A finished standing-seam metal roof replacement', 'A finished standing-seam metal roof, one of the properties fully restored after the storm.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/commercial-roof-debris-cleanup.jpg', 'Crew clearing storm debris from a commercial building roof', 'Our crew clearing storm debris from a commercial roof, with downed trees still blocking the road below.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/tree-limbs-over-roof.jpg', 'Storm-snapped tree branches draped across a roofline', 'Storm-snapped branches draped across a roofline, assessed before cleanup and repair.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/cabin-style-home-tarped-roof.jpg', 'A cabin-style home with a fully tarped roof', 'A fully tarped roof over a cabin-style home, secured and weather-tight.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/patched-roof-section-poolside-home.jpg', 'A patched section of roofing on a home with a backyard pool', 'A patched section of roofing on a home with a pool and screened porch, part of our wider storm response.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/tarped-deck-and-roof-damage.jpg', 'Tarped deck and roof damage after a storm', 'Storm damage to a home\'s deck and roofline, tarped to prevent further water intrusion.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/removing-storm-related-mold-drywall.jpg', 'Crew removing mold-contaminated drywall after storm water intrusion', 'When storm intrusion sits too long it turns into mold — our crew removing contaminated drywall during follow-up work.', 'Douglas, GA', 'mold'],
  ['storm-douglas/tarped-roof-dormers-wide.jpg', 'A tarped roof over a home with multiple dormers', 'A fully tarped roof over a multi-dormer home, secured after the storm.', 'Douglas, GA', 'storm-damage'],
  ['storm-douglas/tarped-roof-from-truck.jpg', 'A tarped roof seen from a crew truck in the driveway', 'Another stop on our route through Douglas, GA — roof tarped and secured.', 'Douglas, GA', 'storm-damage'],
]

// Mirrors src/data/gallery.ts fieldPhotos — general "Recent Work" pool.
const fieldPhotos = [
  ['real/acworth-mold-crew-attic-access.jpg', 'Crew in protective suits cutting attic access to reach a mold source', 'Our crew in full PPE cutting attic access to reach a hidden mold source in Acworth.', 'Acworth, GA', 'mold'],
  ['real/acworth-containment-air-scrubber.jpg', 'Negative-air containment and air scrubber running during mold remediation', 'Negative-air containment and an air scrubber running during a mold remediation job in Acworth.', 'Acworth, GA', 'mold'],
  ['real/acworth-storm-roof-damage.jpg', 'Storm-damaged roofline in Acworth after a fallen limb', 'Storm damage to an Acworth roofline after a fallen limb — assessed same-day.', 'Acworth, GA', 'storm-damage'],
  ['real/kennesaw-water-damage-office.jpg', 'Water damage pooling on the floor around office equipment', 'Water damage pooling around office equipment in Kennesaw before extraction began.', 'Kennesaw, GA', 'water-damage'],
  ['real/roswell-mold-drywall-removal.jpg', 'Technicians removing mold-contaminated drywall', 'Our techs remove mold-contaminated drywall during a Roswell remediation project.', 'Roswell, GA', 'mold'],
  ['real/sandy-springs-drying-equipment.jpg', 'Industrial air movers and dehumidifier drying a gutted room', 'Industrial air movers and a dehumidifier drying a gutted room in Sandy Springs.', 'Sandy Springs, GA', 'water-damage'],
  ['real/powder-springs-exposed-framing.jpg', 'Exposed ceiling joists and subfloor after water-damaged drywall removal', 'Ceiling and subfloor exposed after water-damaged drywall removal in Powder Springs.', 'Powder Springs, GA', 'water-damage'],
  ['real/marietta-tree-impact-damage.jpg', "Fallen tree breaching a home's exterior wall and roofline", "A fallen tree breached this Marietta home's exterior wall and roofline.", 'Marietta, GA', 'storm-damage'],
  ['real/dallas-storm-tree-removal-crew.jpg', 'Crew clearing a fallen tree off a garage roof', 'Crews clearing a tree off a garage roof after storm damage in Dallas, GA.', 'Dallas, GA', 'storm-damage'],
  ['real/mcdonough-hardwood-floor-demo.jpg', 'Crew removing water-damaged hardwood flooring', 'Removing water-damaged hardwood flooring in a McDonough home.', 'McDonough, GA', 'water-damage'],
  ['real/acworth-flooring-demo-debris.jpg', 'Water-damaged flooring torn out and piled during demo', 'Water-damaged flooring torn out and piled during demo in Acworth.', 'Acworth, GA', 'water-damage'],
  ['real/acworth-furniture-protection.jpg', 'Furniture wrapped in plastic to protect it during restoration work', 'Furniture wrapped and protected while we work around it in Acworth.', 'Acworth, GA', 'water-damage'],
  ['real/chattanooga-entryway-water-stains.jpg', 'Water staining across an entryway floor', 'Water staining across an entryway floor in Chattanooga, documented before extraction and drying.', 'Chattanooga, TN', 'water-damage'],
  ['real/atlanta-residential-exterior.jpg', 'Residential property exterior in Atlanta, GA', 'A residential property we serviced in the Atlanta area.', 'Atlanta, GA', 'water-damage'],
  ['real/braselton-residential-exterior.jpg', 'Residential property exterior in Braselton, GA', 'A residential property we serviced in Braselton.', 'Braselton, GA', 'water-damage'],
  ['real/cumming-commercial-exterior.jpg', 'Commercial property exterior in Cumming, GA', 'A commercial property we serviced in Cumming.', 'Cumming, GA', 'water-damage'],
  ['real/dallas-residential-exterior.jpg', 'Residential property exterior in Dallas, GA', 'A residential property we serviced in Dallas.', 'Dallas, GA', 'storm-damage'],
  ['real/murphy-nc-commercial-exterior.jpg', 'Commercial property exterior in Murphy, NC', 'A commercial property we serviced in Murphy, NC.', 'Murphy, NC', 'water-damage'],
  ['real/powder-springs-residential-exterior.jpg', 'Residential property exterior in Powder Springs, GA', 'A residential property we serviced near our Powder Springs home base.', 'Powder Springs, GA', 'water-damage'],
  ['real/metro-atlanta-commercial-exterior.jpg', 'Commercial strip retail exterior in the metro Atlanta area', 'A commercial property we serviced in the metro Atlanta area.', 'Metro Atlanta, GA', 'water-damage'],
]

async function uploadImage(relativePath) {
  const filePath = path.join(publicDir, 'gallery', relativePath)
  const buffer = fs.readFileSync(filePath)
  const asset = await client.assets.upload('image', buffer, {
    filename: path.basename(relativePath),
  })
  console.log(`  Uploaded: ${relativePath}`)
  return asset
}

async function seedGroup(rows, { caseStudy } = {}) {
  let order = 1
  for (const [relPath, alt, caption, location, serviceType] of rows) {
    const asset = await uploadImage(relPath)
    const doc = {
      _type: 'fieldPhoto',
      image: { _type: 'image', asset: { _type: 'reference', _ref: asset._id } },
      alt,
      caption,
      location,
      serviceType,
      order,
      ...(caseStudy ? { caseStudy } : {}),
    }
    const created = await client.create(doc)
    console.log(`  Created: ${created._id} (${alt.slice(0, 50)}...)`)
    order += 1
  }
}

async function run() {
  if (!process.env.SANITY_API_TOKEN) {
    console.error('Error: SANITY_API_TOKEN environment variable is required')
    console.log('Run as: SANITY_API_TOKEN=your_token node scripts/seed-field-photos.mjs')
    process.exit(1)
  }

  console.log(`Seeding ${stormResponsePhotos.length} storm response photos...`)
  await seedGroup(stormResponsePhotos, { caseStudy: DOUGLAS_STORM_CASE_STUDY })

  console.log(`Seeding ${fieldPhotos.length} recent work photos...`)
  await seedGroup(fieldPhotos)

  console.log('Done.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
