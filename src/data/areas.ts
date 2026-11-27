export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'annapolis',
    name: 'Annapolis',
    intro: 'We provide water damage restoration throughout Annapolis. From burst pipes to storm intrusion, we help homeowners extract water, dry structures, and move toward recovery.',
    highlights: [
      'Local response across Annapolis neighborhoods',
      'Experience with residential water losses of varying sizes',
      'Clear communication from first call through drying completion',
    ],
  },
  {
    slug: 'arnold',
    name: 'Arnold',
    intro: 'Arnold residents rely on us for water extraction, structural drying, and related restoration. We focus on practical mitigation and clear documentation.',
    highlights: [
      'Coverage throughout Arnold',
      'Support for emergency extraction and planned drying',
      'Attention to both structure and contents',
    ],
  },
  {
    slug: 'severna-park',
    name: 'Severna Park',
    intro: 'Severna Park is part of our service area for water damage restoration. Whether the loss is a plumbing failure or storm-related, we respond with a clear mitigation plan.',
    highlights: [
      'Service across Severna Park communities',
      'Capability with basements, main floors, and multi-area losses',
      'Straightforward estimates after assessment',
    ],
  },
  {
    slug: 'crofton',
    name: 'Crofton',
    intro: 'Crofton properties are within our service territory for water removal and drying. We help homeowners stabilize wet structures and limit secondary damage.',
    highlights: [
      'Service for Crofton residents',
      'Focus on thorough extraction and monitored drying',
      'Support for insurance documentation',
    ],
  },
  {
    slug: 'edgewater',
    name: 'Edgewater',
    intro: 'Edgewater homeowners can request water damage restoration including extraction, drying, and mold-related cleanup when moisture has led to growth.',
    highlights: [
      'Service reach into Edgewater',
      'Experience with a range of residential construction types',
      'Practical recommendations for recovery',
    ],
  },
  {
    slug: 'riva',
    name: 'Riva',
    intro: 'Riva is within our service area for water damage and related drying services. We bring careful assessment and professional equipment to each job.',
    highlights: [
      'Coverage for Riva properties',
      'Attention to floors, walls, and hidden moisture',
      'Clear timelines based on moisture readings',
    ],
  },
  {
    slug: 'parole',
    name: 'Parole',
    intro: 'Parole residents can count on us for emergency water extraction and full drying services after plumbing failures, storms, and appliance leaks.',
    highlights: [
      'Service for Parole and nearby areas',
      'Rapid response focus for active water events',
      'Thorough drying before reconstruction',
    ],
  },
  {
    slug: 'glen-burnie',
    name: 'Glen Burnie',
    intro: 'Glen Burnie properties are within our service reach for water damage restoration. We help homeowners address water intrusion with professional extraction and drying.',
    highlights: [
      'Coverage for Glen Burnie homes',
      'Support for both small leaks and larger losses',
      'Respectful work around your property and belongings',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
