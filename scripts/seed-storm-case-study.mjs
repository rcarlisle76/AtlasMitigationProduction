import { createClient } from '@sanity/client'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const galleryDir = path.join(__dirname, '..', 'public', 'gallery', 'storm-douglas')

const client = createClient({
  projectId: 'prkqtff7',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
})

let keyCounter = 0
function key() {
  keyCounter += 1
  return `k${keyCounter}`
}

function block(style, text) {
  return {
    _type: 'block',
    _key: key(),
    style,
    children: [{ _type: 'span', _key: key(), text }],
  }
}

async function uploadImage(filename) {
  const filePath = path.join(galleryDir, filename)
  const buffer = fs.readFileSync(filePath)
  const asset = await client.assets.upload('image', buffer, { filename })
  console.log(`  Uploaded: ${filename}`)
  return asset
}

function imageBlock(asset, alt, caption) {
  return {
    _type: 'image',
    _key: key(),
    asset: { _type: 'reference', _ref: asset._id },
    alt,
    caption,
  }
}

async function run() {
  if (!process.env.SANITY_API_TOKEN) {
    console.error('Error: SANITY_API_TOKEN environment variable is required')
    console.log('Run as: SANITY_API_TOKEN=your_token node scripts/seed-storm-case-study.mjs')
    process.exit(1)
  }

  console.log('Uploading storm case study photos...')
  const files = [
    ['tree-through-roof-exterior.jpg', 'Tree fallen through a roofline after storm damage in Douglas, GA', 'A mature pine came down directly through the roofline of this home, exposing the attic and interior below to rain and wind.'],
    ['downed-tree-multiple-properties.jpg', 'A large fallen tree spanning multiple properties after a storm', "This wasn't an isolated incident. A single fallen tree spanned three properties—a common sight across Douglas after the storm passed through."],
    ['ceiling-collapse-interior.jpg', 'Collapsed bedroom ceiling with exposed insulation after storm damage', 'Inside one bedroom, the ceiling gave way under the weight of a fallen tree, dropping insulation and framing directly into the living space.'],
    ['interior-ceiling-hole-kitchen.jpg', 'A hole punched through a kitchen ceiling exposing insulation and framing', 'In another home, a hole punched through the kitchen ceiling left insulation and framing exposed just above where a family cooks dinner every night.'],
    ['exposed-roof-framing.jpg', 'Exposed roof framing after storm damage assessment', 'With the roof deck breached, our crew assessed exposed framing before tarping to stop further water intrusion.'],
    ['moisture-meter-at-risk-reading.jpg', 'Moisture meter showing an at-risk reading on water-damaged framing', "Moisture meters let our techs find hidden water intrusion behind walls before it turns into a mold problem weeks later."],
    ['crew-tarping-near-felled-tree.jpg', 'Atlas Mitigation crew installing an emergency roof tarp next to a felled tree', 'Our team worked alongside downed trees still waiting on removal to get emergency tarps installed the same day.'],
    ['technician-harness-roof-tarp.jpg', 'Harnessed technician securing a tarp over a damaged roof', 'Our technicians work harnessed and in pairs to secure tarps safely on debris-covered, weakened roofs.'],
    ['wind-damage-siding-closeup.jpg', 'Wind-damaged siding and exposed insulating sheathing', 'High winds tore siding and insulating sheathing loose on several homes, exposing the wall assembly underneath.'],
    ['commercial-building-dehumidifiers.jpg', 'Commercial-grade dehumidifiers set up inside a community building after storm damage', 'We set up commercial-grade drying equipment inside affected businesses and community buildings, not just homes.'],
    ['removing-storm-related-mold-drywall.jpg', 'Crew removing mold-contaminated drywall after storm water intrusion', 'Our crew returned to several properties for follow-up work, removing mold-contaminated drywall that had been sitting wet since the storm.'],
    ['stabilized-tarped-roof-wide.jpg', 'A fully tarped roof stabilized after storm damage', 'A fully tarped roof, stabilized and weather-tight, buys homeowners time while claims and permanent repairs move forward.'],
    ['completed-metal-roof-repair.jpg', 'A finished standing-seam metal roof replacement', 'For some homes, the story ends here—a finished standing-seam metal roof, fully restored and better protected than before.'],
  ]

  const assets = {}
  for (const [filename] of files) {
    assets[filename] = await uploadImage(filename)
  }

  const content = [
    block('normal', 'When severe storms move through North Georgia, the damage rarely stays contained to a single house. In Douglas, GA, one storm system brought down mature trees across entire streets, breached roofs, and left homes and local businesses exposed to the elements. Our crews mobilized to assess damage, stop water intrusion, and begin the long process of getting families and business owners back on their feet.'),
    block('normal', 'This case study walks through that response in the words and photos of our crews on site—from the first assessment to the final tarped roof.'),

    block('h2', 'The Scene We Found'),
    block('normal', "Storm damage response starts with understanding what you're dealing with. In Douglas, that meant streets blocked by fallen trees and roofs breached in multiple places across the same neighborhood."),
    imageBlock(assets['tree-through-roof-exterior.jpg'], files[0][1], files[0][2]),
    imageBlock(assets['downed-tree-multiple-properties.jpg'], files[1][1], files[1][2]),

    block('h2', 'Inside the Damage'),
    block('normal', 'Once a roof is breached, water intrusion moves fast. Our technicians went room by room to document what was happening inside each affected home.'),
    imageBlock(assets['ceiling-collapse-interior.jpg'], files[2][1], files[2][2]),
    imageBlock(assets['interior-ceiling-hole-kitchen.jpg'], files[3][1], files[3][2]),

    block('h2', 'Assessing Before We Move'),
    block('normal', "Before any tarping or repair work begins, our crews assess structural risk and map moisture that isn't visible to the naked eye."),
    imageBlock(assets['exposed-roof-framing.jpg'], files[4][1], files[4][2]),
    imageBlock(assets['moisture-meter-at-risk-reading.jpg'], files[5][1], files[5][2]),

    block('h2', 'Getting Roofs Weather-Tight, Fast'),
    block('normal', 'The single most important thing we can do in the first hours after a storm is stop water from getting in. That means emergency tarping, even while crews are still working around downed trees.'),
    imageBlock(assets['crew-tarping-near-felled-tree.jpg'], files[6][1], files[6][2]),
    imageBlock(assets['technician-harness-roof-tarp.jpg'], files[7][1], files[7][2]),
    imageBlock(assets['wind-damage-siding-closeup.jpg'], files[8][1], files[8][2]),

    block('h2', 'Drying Homes and Businesses'),
    block('normal', "Storm response in Douglas wasn't limited to houses. Local businesses and community buildings took on water too, and getting them dry quickly meant getting them back open sooner."),
    imageBlock(assets['commercial-building-dehumidifiers.jpg'], files[9][1], files[9][2]),

    block('h2', 'When Water Sits Too Long: Mold Follow-Up'),
    block('normal', "Not every property got dried out fast enough to avoid secondary damage. When storm water sits behind drywall for days, mold isn't a possibility—it's a certainty."),
    imageBlock(assets['removing-storm-related-mold-drywall.jpg'], files[10][1], files[10][2]),
    block('normal', "This is exactly why we push homeowners to call within the first 24 to 48 hours—it's the difference between a drying job and a mold remediation job."),

    block('h2', 'The Road to Full Repair'),
    block('normal', 'Emergency tarping buys time. It protects a home while insurance claims move forward and permanent repairs get scheduled. Over the following weeks, our crews returned to Douglas to finish the job.'),
    imageBlock(assets['stabilized-tarped-roof-wide.jpg'], files[11][1], files[11][2]),
    imageBlock(assets['completed-metal-roof-repair.jpg'], files[12][1], files[12][2]),

    block('h2', 'What This Storm Taught Us (Again)'),
    block('normal', 'Every major storm response reinforces the same lessons. Speed matters—the gap between a same-day tarp and a week-long delay is often the gap between a repair job and a full remediation job. Hidden moisture matters—what you can\'t see behind a wall or under insulation is often worse than what you can. And coordination matters—when an entire neighborhood is affected at once, getting crews, equipment, and materials to the right properties in the right order is its own kind of emergency response.'),

    block('h2', 'If Your Property Was Affected by Storm Damage'),
    block('normal', "Whether you're dealing with a breached roof, downed trees, wind-damaged siding, or water intrusion that's already turned into mold, the same rule applies: the sooner we're on site, the less damage you'll have to repair."),
    block('normal', 'Atlas Mitigation provides 24/7 emergency storm response throughout Douglas and the greater metro Atlanta and North Georgia area, including emergency tarping, water extraction, structural drying, and mold remediation. Call us at (770) 588-1119—we respond fast because storm damage doesn\'t wait for business hours.'),
  ]

  const doc = {
    _type: 'blogPost',
    title: 'Storm Damage Case Study: Our Emergency Response in Douglas, GA',
    slug: { _type: 'slug', current: 'storm-damage-case-study-douglas-ga' },
    postType: 'article',
    author: 'Atlas Mitigation Team',
    publishedAt: '2026-07-14',
    excerpt: "When a major storm tore through Douglas, GA, our crews were on the ground tarping roofs, extracting water, and drying out homes and businesses. Here's what we found and how we responded, in photos.",
    category: 'storm-damage',
    featured: false,
    content,
    featuredImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: assets['tree-through-roof-exterior.jpg']._id },
      alt: 'Tree fallen through a roofline after storm damage in Douglas, GA',
    },
    seo: {
      metaTitle: 'Storm Damage Case Study: Douglas, GA Emergency Response | Atlas Mitigation',
      metaDescription:
        'See how Atlas Mitigation responded to major storm damage in Douglas, GA — real photos of emergency tarping, water extraction, drying, and mold remediation from our crews on site.',
      focusKeyword: 'storm damage restoration Douglas GA',
    },
  }

  console.log('Creating blog post document...')
  const created = await client.create(doc)
  console.log(`Created blogPost: ${created._id}`)
  console.log('Done.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
