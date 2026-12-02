import type { Project, ThreeDProject, TransformationPair, ProjectVideo } from '../types'
import { APP_IMAGES } from './images'

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    slug: 'downers-grove-custom-residence',
    title: 'Custom Architectural Residence',
    location: 'Downers Grove, IL',
    category: 'Custom Homes',
    image: APP_IMAGES.heroCustomHome,
    gallery: [
      APP_IMAGES.heroCustomHome,
      APP_IMAGES.customHomeExterior,
      APP_IMAGES.modernKitchen,
      APP_IMAGES.livingRoomRemodel,
    ],
    beforeImage: APP_IMAGES.beforeLivingRoom,
    afterImage: APP_IMAGES.livingRoomRemodel,
    overview:
      'Representative Chicagoland custom home showcase featuring open-concept architectural framing, high-efficiency glazing, and tailored exterior masonry and siding.',
    scope: [
      'Full architectural design & permitting',
      'Custom foundation & structural framing',
      'High-efficiency HVAC & insulation',
      'Custom millwork and chef kitchen package',
    ],
    yearLabel: 'Representative Showcase',
    isFeatured: true,
  },
  {
    id: 'proj-2',
    slug: 'berwyn-kitchen-cabinetry',
    title: 'Berwyn Kitchen & Custom Cabinetry',
    location: 'Berwyn, IL',
    category: 'Kitchens',
    image: APP_IMAGES.berwynKitchen,
    gallery: [
      APP_IMAGES.berwynKitchen,
      APP_IMAGES.berwynCabinetry,
      APP_IMAGES.modernKitchen,
    ],
    beforeImage: APP_IMAGES.beforeModernKitchen,
    afterImage: APP_IMAGES.modernKitchen,
    overview:
      'Complete Berwyn kitchen transformation featuring custom cabinetry, recessed lighting, and upgraded functional prep space.',
    scope: [
      'Load-bearing wall reconfiguration',
      'Custom cabinetry & stone countertops',
      'Recessed LED & pendant lighting plan',
      'Hardwood flooring refinishing',
    ],
    yearLabel: 'Representative Showcase',
    isFeatured: true,
  },
  {
    id: 'proj-3',
    slug: 'primary-suite-spa-bath',
    title: 'Primary Suite Spa Bathroom',
    location: 'DuPage County, IL',
    category: 'Bathrooms',
    image: APP_IMAGES.luxuryBathroom,
    gallery: [APP_IMAGES.luxuryBathroom, APP_IMAGES.afterInterior],
    overview:
      'Serene primary bathroom renovation incorporating frameless glass enclosures, custom double vanities, radiant heated tile, and brushed brass fixtures.',
    scope: [
      'Custom tilework & waterproofing',
      'Frameless glass walk-in shower',
      'Custom dual-sink vanity',
      'Ventilation & radiant floor heating',
    ],
    yearLabel: 'Representative Showcase',
    isFeatured: true,
  },
  {
    id: 'proj-4',
    slug: 'two-story-family-room-addition',
    title: 'Custom Family Room Addition',
    location: 'Cook & Will Counties, IL',
    category: 'Additions',
    image: APP_IMAGES.roomAddition,
    gallery: [APP_IMAGES.roomAddition, APP_IMAGES.customHomeExterior, APP_IMAGES.livingRoomRemodel],
    overview:
      'Seamless architectural room addition expanding main-level living space with vaulted ceilings, expansive garden windows, and matched exterior rooflines.',
    scope: [
      'Foundation extension & structural tie-in',
      'Matched exterior siding & roofline',
      'High-efficiency casement windows',
      'Integrated HVAC zoning',
    ],
    yearLabel: 'Representative Showcase',
    isFeatured: true,
  },
  {
    id: 'proj-5',
    slug: 'brookfield-kitchen-dining-remodel',
    title: 'Brookfield Kitchen & Dining Remodel',
    location: 'Brookfield, IL',
    category: 'Renovations',
    image: APP_IMAGES.brookfieldKitchen,
    gallery: [
      APP_IMAGES.brookfieldKitchen,
      APP_IMAGES.brookfieldDining,
      APP_IMAGES.brookfieldCabinets,
    ],
    beforeImage: APP_IMAGES.beforeLivingRoom,
    afterImage: APP_IMAGES.livingRoomRemodel,
    overview:
      'Comprehensive Brookfield interior remodel uniting custom kitchen cabinetry, dining room finishes, and upgraded architectural lighting.',
    scope: [
      'Open-concept layout conversion',
      'Custom trim, casing & crown molding',
      'Electrical panel & lighting upgrade',
      'Interior painting & flooring',
    ],
    yearLabel: 'Representative Showcase',
  },
  {
    id: 'proj-6',
    slug: 'lower-level-entertainment-basement',
    title: 'Finished Lower-Level Suite',
    location: 'Downers Grove, IL',
    category: 'Basements',
    image: APP_IMAGES.finishedBasement,
    gallery: [APP_IMAGES.finishedBasement, APP_IMAGES.livingRoomRemodel],
    overview:
      'Unfinished lower level transformed into a bright entertainment lounge with wet bar millwork, moisture-managed framing, and acoustic insulation.',
    scope: [
      'Moisture barrier & insulated framing',
      'Custom wet bar & media wall',
      'Full guest bathroom rough-in & finish',
      'Egress window installation',
    ],
    yearLabel: 'Representative Showcase',
  },
]

export const THREE_D_PROJECTS: ThreeDProject[] = [
  {
    id: '3d-1',
    title: 'Custom Two-Story Transitional Elevation',
    location: 'Downers Grove, IL',
    category: 'Custom Home Visualization',
    thumbnail: APP_IMAGES.render3dHome,
    renderView: APP_IMAGES.heroCustomHome,
    description:
      'Pre-construction 3D architectural massing and exterior material study prepared by our in-house drafting team prior to permit submission.',
    specs: ['3,850 sq. ft. concept', '4 Bedrooms · 3.5 Baths', 'Attached 3-car garage'],
  },
  {
    id: '3d-2',
    title: 'Open-Concept Kitchen & Great Room Study',
    location: 'Chicagoland Suburbs, IL',
    category: 'Interior 3D Modeling',
    thumbnail: APP_IMAGES.modernKitchen,
    renderView: APP_IMAGES.livingRoomRemodel,
    description:
      'Spatial lighting and sightline study allowing homeowners to review island clearances, cabinetry proportions, and ceiling beam placement.',
    specs: ['Vaulted ceiling framing', '10-ft center island', 'Natural daylighting study'],
  },
  {
    id: '3d-3',
    title: 'Rear Sunroom & Deck Addition Concept',
    location: 'DuPage County, IL',
    category: 'Room Addition Render',
    thumbnail: APP_IMAGES.roomAddition,
    renderView: APP_IMAGES.customHomeExterior,
    description:
      'Exterior tie-in visualization illustrating roof pitch alignment, window rhythm, and outdoor patio transition.',
    specs: ['420 sq. ft. addition', 'Matched fascia & soffits', 'Covered patio overhang'],
  },
]

export const TRANSFORMATION_PAIRS: TransformationPair[] = [
  {
    id: 'trans-1',
    title: 'Main-Level Framing to Open Living Space',
    location: 'Downers Grove, IL',
    category: 'Interior Renovation',
    beforeImage: APP_IMAGES.beforeLivingRoom,
    afterImage: APP_IMAGES.livingRoomRemodel,
    summary:
      'Full structural reconfiguration replacing compartmentalized framing with an open, sunlit living and dining environment.',
  },
  {
    id: 'trans-2',
    title: 'Structural Gut to Modern Chef Kitchen',
    location: 'Chicagoland Suburbs, IL',
    category: 'Kitchen Remodeling',
    beforeImage: APP_IMAGES.beforeModernKitchen,
    afterImage: APP_IMAGES.modernKitchen,
    summary:
      'Complete mechanical, electrical, and finish transformation featuring custom cabinetry and stone surfaces.',
  },
]

export const PROJECT_VIDEOS: ProjectVideo[] = [
  {
    id: 'vid-1',
    title: 'Custom Home Design-Build Walkthrough',
    category: 'Custom Homes',
    location: 'Downers Grove, IL',
    thumbnail: APP_IMAGES.heroCustomHome,
    duration: '02:45',
    description:
      'Overview of our integrated architectural planning and custom home construction workflow from blueprint to final walkthrough.',
  },
  {
    id: 'vid-2',
    title: 'Kitchen & Main-Level Remodeling Showcase',
    category: 'Remodeling',
    location: 'DuPage County, IL',
    thumbnail: APP_IMAGES.modernKitchen,
    duration: '01:58',
    description:
      'Highlighting structural wall removal, custom millwork installation, and lighting design in a Chicagoland residence.',
  },
  {
    id: 'vid-3',
    title: 'Room Addition & Exterior Tie-In Process',
    category: 'Additions',
    location: 'Cook & Will Counties, IL',
    thumbnail: APP_IMAGES.roomAddition,
    duration: '02:15',
    description:
      'How our team seamlessly matches existing rooflines, brick masonry, and siding for custom room additions.',
  },
]
