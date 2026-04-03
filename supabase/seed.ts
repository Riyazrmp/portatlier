import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.SUPABASE_URL!
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY!

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_KEY env vars')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

const manufacturers = [
  {
    name: 'Arora Garments Pvt. Ltd.',
    location: 'Okhla Phase II, New Delhi',
    area: 'okhla',
    verified: true,
    established_year: 2009,
    description: 'Specialist in cotton knitwear and fleece garments. Works with mid to premium brands across streetwear and athleisure. In-house washing unit for enzyme, acid, and pigment washes.',
    certifications: ['OEKO-TEX'],
    capabilities: [
      { garment_type: 'hoodie', fabric_types: ['cotton', 'fleece', 'french terry'], gsm_min: 280, gsm_max: 380, finishes: ['enzyme wash', 'acid wash', 'pigment dyed'], embellishments: ['embroidery', 'screen print'], moq: 200, lead_time_min_weeks: 3, lead_time_max_weeks: 4, price_min: 380, price_max: 520 },
      { garment_type: 't-shirt', fabric_types: ['cotton', 'single jersey', 'pique'], gsm_min: 160, gsm_max: 240, finishes: ['enzyme wash'], embellishments: ['screen print', 'dtg'], moq: 100, lead_time_min_weeks: 2, lead_time_max_weeks: 3, price_min: 180, price_max: 280 },
      { garment_type: 'sweatshirt', fabric_types: ['cotton', 'fleece'], gsm_min: 260, gsm_max: 360, finishes: ['pigment dyed', 'silicon wash'], embellishments: ['embroidery'], moq: 150, lead_time_min_weeks: 3, lead_time_max_weeks: 4, price_min: 320, price_max: 450 },
    ],
  },
  {
    name: 'Kapoor Knitwear Industries',
    location: 'Sector 63, Noida',
    area: 'noida',
    verified: true,
    established_year: 2014,
    description: 'Cut and sew specialist for hoodies, joggers, and athleisure. Strong on cotton fleece and French terry construction. Preferred by D2C brands for low MOQ and quick turnarounds.',
    certifications: [],
    capabilities: [
      { garment_type: 'hoodie', fabric_types: ['cotton', 'fleece', 'cotton blend'], gsm_min: 280, gsm_max: 350, finishes: ['enzyme wash', 'garment dyed'], embellishments: ['embroidery', 'screen print'], moq: 100, lead_time_min_weeks: 4, lead_time_max_weeks: 5, price_min: 420, price_max: 600 },
      { garment_type: 'jogger', fabric_types: ['cotton', 'fleece', 'french terry'], gsm_min: 240, gsm_max: 320, finishes: ['enzyme wash'], embellishments: ['screen print'], moq: 100, lead_time_min_weeks: 3, lead_time_max_weeks: 4, price_min: 280, price_max: 420 },
    ],
  },
  {
    name: 'Sehgal Textiles & Exports',
    location: 'Okhla Industrial Area, New Delhi',
    area: 'okhla',
    verified: true,
    established_year: 2005,
    description: 'Export-focused manufacturer with experience in EU market compliance. Specialises in jackets, hoodies, and outerwear. Strong wash and finish capabilities.',
    certifications: ['GOTS', 'SEDEX'],
    capabilities: [
      { garment_type: 'hoodie', fabric_types: ['fleece', 'french terry', 'cotton'], gsm_min: 300, gsm_max: 400, finishes: ['enzyme wash', 'acid wash', 'silicon wash'], embellishments: ['embroidery', 'tackle twill'], moq: 300, lead_time_min_weeks: 3, lead_time_max_weeks: 3, price_min: 350, price_max: 480 },
      { garment_type: 'jacket', fabric_types: ['nylon', 'polyester', 'cotton canvas'], gsm_min: 200, gsm_max: 300, finishes: ['waxed', 'water repellent'], embellishments: ['embroidery', 'patches'], moq: 200, lead_time_min_weeks: 4, lead_time_max_weeks: 5, price_min: 650, price_max: 950 },
    ],
  },
  {
    name: 'Sharma Denim Co.',
    location: 'Industrial Estate, Faridabad',
    area: 'faridabad',
    verified: true,
    established_year: 2001,
    description: 'Denim specialist with 20+ years of experience. Makes jeans, shorts, jackets, and skirts across all washes — from raw to heavily distressed. Works with both Indian and export brands.',
    certifications: ['SEDEX'],
    capabilities: [
      { garment_type: 'jeans', fabric_types: ['denim', 'stretch denim'], gsm_min: 280, gsm_max: 420, finishes: ['stone wash', 'acid wash', 'enzyme wash', 'raw', 'distressed'], embellishments: ['embroidery', 'laser print'], moq: 300, lead_time_min_weeks: 4, lead_time_max_weeks: 6, price_min: 480, price_max: 750 },
      { garment_type: 'jacket', fabric_types: ['denim', 'stretch denim'], gsm_min: 320, gsm_max: 420, finishes: ['stone wash', 'acid wash', 'indigo dyed'], embellishments: ['embroidery', 'patches'], moq: 200, lead_time_min_weeks: 5, lead_time_max_weeks: 6, price_min: 680, price_max: 950 },
    ],
  },
  {
    name: 'Mehta Wovens Pvt. Ltd.',
    location: 'Udyog Vihar, Gurugram',
    area: 'gurugram',
    verified: true,
    established_year: 2011,
    description: 'Woven garment specialist focused on kurtas, shirts, and co-ord sets. Experienced in linen, cotton, and linen-cotton blends. Popular with Indian ethnic and fusion brands.',
    certifications: ['GOTS'],
    capabilities: [
      { garment_type: 'kurta', fabric_types: ['linen', 'cotton', 'linen-cotton blend'], gsm_min: 100, gsm_max: 160, finishes: ['enzyme wash', 'natural dye', 'kala cotton'], embellishments: ['hand embroidery', 'block print'], moq: 150, lead_time_min_weeks: 3, lead_time_max_weeks: 5, price_min: 320, price_max: 580 },
      { garment_type: 'shirt', fabric_types: ['linen', 'cotton poplin', 'cotton oxford'], gsm_min: 90, gsm_max: 140, finishes: ['enzyme wash', 'stone wash'], embellishments: ['embroidery'], moq: 100, lead_time_min_weeks: 3, lead_time_max_weeks: 4, price_min: 280, price_max: 480 },
    ],
  },
  {
    name: 'Delhi Knit House',
    location: 'Sector 58, Noida',
    area: 'noida',
    verified: false,
    established_year: 2017,
    description: 'Young, nimble knitwear factory focused on premium t-shirts and polos. Fastest lead time in the network — ideal for drops and limited editions.',
    certifications: ['OEKO-TEX'],
    capabilities: [
      { garment_type: 't-shirt', fabric_types: ['cotton', 'supima cotton', 'pima cotton', 'single jersey'], gsm_min: 180, gsm_max: 280, finishes: ['enzyme wash', 'pigment dyed', 'acid wash'], embellishments: ['screen print', 'dtg', 'embroidery'], moq: 50, lead_time_min_weeks: 2, lead_time_max_weeks: 2, price_min: 220, price_max: 380 },
      { garment_type: 'polo', fabric_types: ['pique', 'cotton', 'cotton blend'], gsm_min: 200, gsm_max: 260, finishes: ['garment dyed'], embellishments: ['embroidery'], moq: 50, lead_time_min_weeks: 2, lead_time_max_weeks: 3, price_min: 280, price_max: 420 },
    ],
  },
  {
    name: 'NCR Apparel Solutions',
    location: 'IMT Manesar, Gurugram',
    area: 'gurugram',
    verified: true,
    established_year: 2008,
    description: 'Full-service manufacturer with in-house cutting, stitching, printing, and finishing. Works across categories — strong for brand owners who want a single-factory solution.',
    certifications: ['SEDEX', 'OEKO-TEX'],
    capabilities: [
      { garment_type: 't-shirt', fabric_types: ['cotton', 'polyester', 'cotton blend'], gsm_min: 150, gsm_max: 220, finishes: ['enzyme wash', 'pigment dyed'], embellishments: ['screen print', 'dtg', 'sublimation'], moq: 200, lead_time_min_weeks: 3, lead_time_max_weeks: 4, price_min: 160, price_max: 260 },
      { garment_type: 'jacket', fabric_types: ['polyester', 'nylon', 'ripstop'], gsm_min: 80, gsm_max: 150, finishes: ['water repellent'], embellishments: ['embroidery', 'heat transfer'], moq: 150, lead_time_min_weeks: 4, lead_time_max_weeks: 5, price_min: 580, price_max: 850 },
    ],
  },
  {
    name: 'Faridabad Fleece Factory',
    location: 'Sector 24, Faridabad',
    area: 'faridabad',
    verified: false,
    established_year: 2003,
    description: 'High-volume fleece and sweatshirt manufacturer. Ideal for brands that need large quantities at competitive prices. Specialises in thick GSM fleece and branded merchandise.',
    certifications: [],
    capabilities: [
      { garment_type: 'sweatshirt', fabric_types: ['fleece', 'cotton fleece', 'polar fleece'], gsm_min: 320, gsm_max: 500, finishes: ['enzyme wash', 'garment dyed'], embellishments: ['screen print', 'embroidery'], moq: 500, lead_time_min_weeks: 4, lead_time_max_weeks: 6, price_min: 280, price_max: 420 },
      { garment_type: 'hoodie', fabric_types: ['fleece', 'cotton fleece'], gsm_min: 350, gsm_max: 500, finishes: ['garment dyed', 'enzyme wash'], embellishments: ['screen print', 'embroidery'], moq: 500, lead_time_min_weeks: 4, lead_time_max_weeks: 6, price_min: 340, price_max: 480 },
    ],
  },
]

async function seed() {
  console.log('Seeding manufacturers...\n')

  for (const { capabilities, ...mfrData } of manufacturers) {
    const { data: mfr, error: mfrError } = await supabase
      .from('manufacturers')
      .insert({ ...mfrData, photos: [] })
      .select('id, name')
      .single()

    if (mfrError) {
      console.error(`❌ ${mfrData.name}:`, mfrError.message)
      continue
    }

    for (const cap of capabilities) {
      const { error: capError } = await supabase
        .from('manufacturer_capabilities')
        .insert({ ...cap, manufacturer_id: mfr.id, price_currency: 'INR' })

      if (capError) {
        console.error(`  ❌ capability ${cap.garment_type}:`, capError.message)
      }
    }

    console.log(`✓ ${mfr.name} (${capabilities.length} capabilities)`)
  }

  // Seed a couple of fabric suppliers
  const suppliers = [
    { name: 'Gandhi Nagar Cotton House', location: 'Gandhi Nagar, Delhi', area: 'okhla', verified: true, description: 'Bulk cotton and cotton-blend fabric supplier. Stocks GSM 140–300 across 200+ colours.' },
    { name: 'Noida Fabric Mart', location: 'Sector 5, Noida', area: 'noida', verified: false, description: 'Fleece, French terry, and interlock fabrics at wholesale prices.' },
  ]

  for (const supplier of suppliers) {
    const { error } = await supabase.from('fabric_suppliers').insert(supplier)
    if (error) console.error(`❌ supplier ${supplier.name}:`, error.message)
    else console.log(`✓ Fabric supplier: ${supplier.name}`)
  }

  console.log('\nDone!')
}

seed()
