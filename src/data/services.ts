export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  intro: string;
  process: string[];
  priceRange: string;
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'water-damage-restoration',
    title: 'Water Damage Restoration',
    shortDesc: 'Full-service water extraction, drying, and restoration after leaks, storms, and plumbing failures.',
    intro: 'When water enters your home, rapid response helps limit damage and secondary issues like mold. We assess the source and extent of water, extract standing water, dry affected materials, and guide recovery for Baltimore-area homeowners.',
    process: ['Respond and assess the scope of water intrusion.', 'Extract standing water and identify the source when possible.', 'Set up drying equipment and monitor moisture levels.', 'Remove unsalvageable materials and prepare for repairs.', 'Coordinate next steps for restoration as needed.'],
    priceRange: 'Water damage projects commonly range from $1,000–$10,000+ depending on the size of the affected area, water category, and materials involved.',
    faqs: [
      { q: 'How quickly should I call after water damage?', a: 'As soon as it is safe to do so. The sooner extraction and drying begin, the better the chance of limiting damage.' },
      { q: 'Will my insurance cover water damage?', a: 'Coverage depends on your policy and the cause. Sudden plumbing failures are often covered; external flood may require separate coverage.' },
      { q: 'How long does drying take?', a: 'Many residential jobs dry in three to five days with proper equipment. Larger losses take longer.' },
    ],
  },
  {
    slug: 'emergency-water-extraction',
    title: 'Emergency Water Extraction',
    shortDesc: 'Rapid removal of standing water after burst pipes, appliance failures, and storms.',
    intro: 'Standing water needs to be removed quickly to protect floors, walls, and belongings. Our emergency extraction service focuses on getting water out and starting the drying process as soon as we arrive in the Baltimore area.',
    process: ['Arrive on site and evaluate safety and access.', 'Extract standing water with professional equipment.', 'Identify remaining wet materials and moisture pathways.', 'Begin drying setup or recommend next steps.', 'Provide a clear summary of what was done and what remains.'],
    priceRange: 'Emergency extraction commonly ranges from $500–$2,500 depending on water volume, access, and time of service.',
    faqs: [
      { q: 'Do you offer after-hours emergency service?', a: 'Water emergencies do not wait for business hours. Contact us and we will explain current response options.' },
      { q: 'Should I try to remove water myself?', a: 'Small amounts may be manageable. Larger volumes are safer and faster with professional equipment. Avoid electrical hazards.' },
      { q: 'What should I do while waiting?', a: 'If safe, stop the water source, move valuables, and avoid using outlets in flooded zones.' },
    ],
  },
  {
    slug: 'flood-damage-cleanup',
    title: 'Flood Damage Cleanup',
    shortDesc: 'Cleanup and recovery support after flooding events affecting homes and contents.',
    intro: 'Flooding from storms or rising water brings unique challenges, including contaminated water. We help Baltimore-area homeowners with extraction, cleanup, and stabilization after flood events.',
    process: ['Assess water category and affected areas for safety.', 'Extract water and remove debris and unsalvageable materials.', 'Clean and disinfect surfaces as appropriate.', 'Dry the structure with professional equipment.', 'Document conditions for insurance and discuss reconstruction.'],
    priceRange: 'Flood cleanup costs vary widely. Many residential projects range from $2,000–$15,000+ based on severity.',
    faqs: [
      { q: 'Is flood water considered contaminated?', a: 'Water from outside or through sewage systems is often category 2 or 3 and requires careful handling.' },
      { q: 'Can flooded materials be saved?', a: 'Some hard surfaces can be restored. Porous materials like drywall and insulation often need removal when saturated with contaminated water.' },
      { q: 'How do I start an insurance claim?', a: 'Contact your insurer promptly. Document damage with photos and keep records of emergency mitigation steps.' },
    ],
  },
  {
    slug: 'sewage-cleanup',
    title: 'Sewage Cleanup',
    shortDesc: 'Safe cleanup and disinfection after sewage backups and contaminated water events.',
    intro: 'Sewage backups require careful handling because of health risks. We extract contaminated water, remove affected materials, clean and disinfect, and dry the area for Baltimore homes.',
    process: ['Secure the area and evaluate the extent of contamination.', 'Extract sewage water with appropriate equipment.', 'Remove porous materials that cannot be effectively cleaned.', 'Clean and disinfect remaining surfaces.', 'Dry the structure and prepare for repairs.'],
    priceRange: 'Sewage cleanup commonly ranges from $1,500–$8,000+ depending on the area affected and materials involved.',
    faqs: [
      { q: 'Is it safe to clean sewage myself?', a: 'Sewage contains harmful pathogens. Professional cleanup is strongly recommended for anything beyond a very small, contained incident.' },
      { q: 'What materials usually need to be removed?', a: 'Carpet, pad, drywall, insulation, and other porous materials that absorbed sewage are typically removed.' },
      { q: 'How long until the area is usable again?', a: 'Timelines depend on the size of the affected area and drying conditions.' },
    ],
  },
  {
    slug: 'basement-water-removal',
    title: 'Basement Water Removal',
    shortDesc: 'Extract water from basements and begin drying after leaks, storms, and sump failures.',
    intro: 'Basements often collect water from foundation seepage, sump pump failure, or plumbing issues. We remove standing water, assess entry points, and set up drying to protect the structure and stored belongings.',
    process: ['Inspect the basement for water depth, source, and safety.', 'Extract standing water thoroughly.', 'Evaluate walls, floors, and stored items for moisture.', 'Set drying equipment and monitor progress.', 'Recommend next steps for repairs or prevention.'],
    priceRange: 'Basement water removal and drying commonly ranges from $800–$5,000 depending on volume and materials affected.',
    faqs: [
      { q: 'Why does my basement keep getting water?', a: 'Common causes include grading issues, clogged drains, sump pump failure, and foundation cracks.' },
      { q: 'Can I run a regular shop vac?', a: 'Shop vacs help with small amounts. Larger volumes need professional extractors and drying equipment.' },
      { q: 'Will drying prevent mold in the basement?', a: 'Prompt, thorough drying greatly reduces the chance of mold growth.' },
    ],
  },
  {
    slug: 'crawl-space-drying',
    title: 'Crawl Space Drying',
    shortDesc: 'Moisture removal and drying for wet crawl spaces that threaten the home above.',
    intro: 'Wet crawl spaces can affect indoor air quality and structural materials. We assess moisture, remove standing water when present, and dry the crawl space to help protect floors and framing above.',
    process: ['Inspect the crawl space for water and access limitations.', 'Extract water if present and improve drainage if needed.', 'Set up drying equipment suited to confined spaces.', 'Monitor moisture levels in wood and soil surfaces.', 'Discuss vapor barriers or other improvements if appropriate.'],
    priceRange: 'Crawl space drying commonly ranges from $1,000–$4,000 depending on size, access, and conditions.',
    faqs: [
      { q: 'How do I know if my crawl space is too wet?', a: 'Standing water, musty odors, soft floor joists, and visible mold are common indicators.' },
      { q: 'Does drying fix the underlying problem?', a: 'Drying addresses current moisture. Fixing drainage or plumbing issues is often needed to prevent recurrence.' },
      { q: 'Is a vapor barrier always required?', a: 'Not always, but many crawl spaces benefit from proper ground cover. We discuss options based on findings.' },
    ],
  },
  {
    slug: 'structural-drying',
    title: 'Structural Drying',
    shortDesc: 'Professional drying of walls, floors, and framing using moisture monitoring and equipment.',
    intro: 'After water is extracted, structural materials still hold moisture. Structural drying uses air movers, dehumidifiers, and moisture meters to bring materials back to acceptable levels.',
    process: ['Map moisture in walls, floors, and framing with meters.', 'Position drying equipment for effective airflow.', 'Monitor daily and adjust equipment as materials dry.', 'Document moisture readings until goals are met.', 'Advise on any materials that still require replacement.'],
    priceRange: 'Structural drying commonly ranges from $800–$4,000 depending on the area size. Often part of a broader water damage project.',
    faqs: [
      { q: 'Why not just open windows and use fans?', a: 'Open-air drying is often too slow in humid weather. Controlled drying with dehumidification is more reliable.' },
      { q: 'How do you know when materials are dry?', a: 'We use moisture meters to compare affected materials to dry standards or unaffected areas.' },
      { q: 'Can drying save my hardwood floors?', a: 'Sometimes. Success depends on how long the wood was wet and how quickly drying begins.' },
    ],
  },
  {
    slug: 'mold-remediation',
    title: 'Mold Remediation',
    shortDesc: 'Containment, removal, and cleaning of mold-affected materials after water damage.',
    intro: 'When water damage leads to mold growth, remediation focuses on containing the area, removing contaminated materials, and cleaning surfaces. We address moisture first so mold does not return.',
    process: ['Assess the extent of visible growth and moisture conditions.', 'Contain the work area to limit cross-contamination.', 'Remove affected porous materials and clean remaining surfaces.', 'Dry the area thoroughly.', 'Recommend repairs and moisture control steps.'],
    priceRange: 'Mold remediation commonly ranges from $1,500–$8,000+ depending on the size of the affected area.',
    faqs: [
      { q: 'Should I clean mold myself?', a: 'Small areas on non-porous surfaces may be manageable. Larger growth or mold after sewage water is best handled professionally.' },
      { q: 'Does bleach kill mold on drywall?', a: 'Bleach is not an effective long-term solution on porous materials. Removal and proper drying are usually required.' },
      { q: 'Will mold come back after remediation?', a: 'If the moisture source is fixed and materials are dried properly, recurrence risk drops significantly.' },
    ],
  },
  {
    slug: 'carpet-water-damage',
    title: 'Carpet Water Damage',
    shortDesc: 'Extraction, cleaning, and assessment of carpets and pads after water exposure.',
    intro: 'Carpet and pad absorb water quickly and can hold moisture against the subfloor. We extract water, evaluate salvageability, and dry or remove materials as appropriate for Baltimore-area homes.',
    process: ['Extract water from carpet and assess the pad and subfloor.', 'Determine salvageability based on water type and time elapsed.', 'Clean and dry salvageable carpet when appropriate.', 'Remove pad and carpet when they cannot be restored safely.', 'Dry the subfloor and prepare for reinstallation if needed.'],
    priceRange: 'Carpet water damage service commonly ranges from $400–$2,500 depending on area size and whether materials are salvaged or removed.',
    faqs: [
      { q: 'Can wet carpet always be saved?', a: 'Not always. Clean water and quick response improve the odds. Contaminated water or prolonged saturation often means removal.' },
      { q: 'Why is the pad usually replaced?', a: 'Pad holds moisture and is difficult to clean thoroughly. Replacement is common even when carpet can be cleaned.' },
      { q: 'How soon should carpet be addressed?', a: 'As soon as possible. Delays increase the chance of odors, staining, and mold under the carpet.' },
    ],
  },
  {
    slug: 'hardwood-floor-drying',
    title: 'Hardwood Floor Drying',
    shortDesc: 'Specialized drying techniques to help salvage water-damaged hardwood floors.',
    intro: 'Hardwood floors can cup, crown, or buckle after water exposure. Specialized drying methods sometimes allow floors to be saved rather than fully replaced.',
    process: ['Evaluate moisture in the flooring and subfloor.', 'Extract surface water and begin controlled drying.', 'Use targeted drying methods suited to hardwood systems.', 'Monitor moisture levels over several days.', 'Advise on refinishing or replacement once moisture stabilizes.'],
    priceRange: 'Hardwood drying commonly ranges from $1,000–$5,000 depending on square footage and methods required.',
    faqs: [
      { q: 'Will my floors go back to normal after drying?', a: 'Some cupping improves as wood dries. Severe buckling may still require board replacement or refinishing.' },
      { q: 'How long does hardwood drying take?', a: 'Often one to two weeks of monitoring. Rushing can cause further damage.' },
      { q: 'Should I run space heaters on the floor?', a: 'Excessive heat can cause additional problems. Controlled professional drying is preferred.' },
    ],
  },
  {
    slug: 'drywall-water-damage',
    title: 'Drywall Water Damage',
    shortDesc: 'Assessment, removal, and drying of water-damaged drywall and insulation.',
    intro: 'Drywall acts like a sponge when wet. We assess how far moisture has traveled, remove unsalvageable sections, dry the cavity and framing, and prepare for new drywall when needed.',
    process: ['Locate the extent of moisture in walls using meters.', 'Remove damaged drywall and wet insulation as needed.', 'Dry the wall cavity and framing thoroughly.', 'Clean and treat surfaces if required.', 'Coordinate or prepare for drywall replacement.'],
    priceRange: 'Drywall water damage work commonly ranges from $500–$3,500 depending on linear feet affected.',
    faqs: [
      { q: 'Does all wet drywall need to be removed?', a: 'Not always. Minor surface moisture that dries quickly may not require removal. Saturated drywall is typically removed.' },
      { q: 'How far up the wall do you cut?', a: 'We remove material a safe margin above the moisture line so remaining drywall is sound.' },
      { q: 'Can I paint over water stains?', a: 'Stains can return if moisture remains. Address the water and dry materials first.' },
    ],
  },
  {
    slug: 'ceiling-water-damage',
    title: 'Ceiling Water Damage',
    shortDesc: 'Address water-damaged ceilings from roof leaks, plumbing failures, and upstairs spills.',
    intro: 'Water in ceilings often comes from above—roof leaks, bathroom overflows, or supply line failures. We assess damage, manage wet materials safely, dry the structure, and prepare for repairs.',
    process: ['Identify the water source and stop active leaks when possible.', 'Assess ceiling materials and the space above if accessible.', 'Extract water and remove compromised materials.', 'Dry framing and remaining surfaces.', 'Prepare the area for ceiling repair or replacement.'],
    priceRange: 'Ceiling water damage service commonly ranges from $500–$3,000 depending on access and extent of damage.',
    faqs: [
      { q: 'Is a bulging ceiling dangerous?', a: 'Yes. Water-laden drywall or plaster can collapse. Keep clear and call for assessment promptly.' },
      { q: 'Should I poke a hole to drain the ceiling?', a: 'Only if safe and you understand the risks. Uncontrolled drainage can spread water. Professional assessment is preferred.' },
      { q: 'Will the stain go away after drying?', a: 'Water stains often remain and may need priming and refinishing even after the structure is dry.' },
    ],
  },
  {
    slug: 'appliance-leak-cleanup',
    title: 'Appliance Leak Cleanup',
    shortDesc: 'Water removal and drying after dishwasher, refrigerator, and washing machine leaks.',
    intro: 'Appliance leaks can quietly soak cabinets, flooring, and adjacent walls. We extract water, dry affected areas, and help limit secondary damage for Baltimore-area homes.',
    process: ['Locate the affected area and remaining moisture.', 'Extract water from floors, cabinets, and adjacent spaces.', 'Inspect for hidden moisture behind toe-kicks and under flooring.', 'Set drying equipment and monitor progress.', 'Recommend any material repairs that are needed.'],
    priceRange: 'Appliance leak cleanup commonly ranges from $400–$2,000 depending on how far water traveled.',
    faqs: [
      { q: 'How long can an appliance leak go unnoticed?', a: 'Slow leaks can run for days or weeks. Musty odors or swollen cabinetry are common clues.' },
      { q: 'Do cabinets need to be replaced after a leak?', a: 'Not always. Quick drying can save many cabinets. Prolonged saturation may require replacement.' },
      { q: 'Should I unplug the appliance?', a: 'If safe to do so, yes—especially if water is near electrical components. Shut off the water supply when possible.' },
    ],
  },
  {
    slug: 'pipe-burst-restoration',
    title: 'Pipe Burst Restoration',
    shortDesc: 'Response and restoration after supply line and pipe failures inside the home.',
    intro: 'A burst pipe can release large volumes of water quickly. We focus on extraction, drying, and restoring affected areas after the plumbing is stabilized for Baltimore homeowners.',
    process: ['Confirm the water supply is shut off and the area is safe.', 'Extract standing water from all affected rooms.', 'Assess walls, floors, and contents for moisture.', 'Implement a drying plan and remove materials as needed.', 'Document the loss and support the path to repairs.'],
    priceRange: 'Pipe burst restoration commonly ranges from $1,500–$12,000+ depending on how much of the home was affected.',
    faqs: [
      { q: 'What should I do first when a pipe bursts?', a: 'Shut off the main water supply if safe, avoid electrical hazards, and call for help.' },
      { q: 'Does homeowners insurance cover burst pipes?', a: 'Sudden and accidental pipe failures are often covered. Gradual leaks may be treated differently. Check your policy.' },
      { q: 'How soon can drying start?', a: 'As soon as standing water is removed and the area is safe. Prompt drying is critical.' },
    ],
  },
  {
    slug: 'storm-damage-water-removal',
    title: 'Storm Damage Water Removal',
    shortDesc: 'Water removal and drying after storms compromise roofs, windows, and openings.',
    intro: 'Storms can drive water into homes through damaged roofs, failed windows, or overwhelmed drainage. We help remove water, dry the structure, and stabilize the property after storm-related intrusion.',
    process: ['Assess how water entered and the areas affected.', 'Extract water and protect undamaged areas when possible.', 'Dry wet materials with professional equipment.', 'Remove materials that cannot be salvaged.', 'Coordinate with roofing or other repairs as needed.'],
    priceRange: 'Storm-related water work varies widely. Many residential projects range from $1,000–$10,000+ depending on severity.',
    faqs: [
      { q: 'Should I wait for the insurance adjuster before cleanup?', a: 'Emergency mitigation to prevent further damage is usually appropriate. Document conditions with photos and keep records.' },
      { q: 'Can you help with temporary roof protection?', a: 'Our focus is water removal and drying. We can discuss temporary measures and coordinate where appropriate.' },
      { q: 'How quickly does mold grow after a storm?', a: 'Mold can begin developing within 24–48 hours in wet materials. Prompt drying is important.' },
    ],
  },
  {
    slug: 'content-cleaning-and-packout',
    title: 'Content Cleaning & Pack-Out',
    shortDesc: 'Protect, clean, and store belongings during water damage restoration.',
    intro: 'Water damage often affects furniture, clothing, and personal items. Content cleaning and pack-out services help protect salvageable belongings while structural work proceeds.',
    process: ['Inventory and assess affected contents.', 'Pack out salvageable items for cleaning or storage.', 'Clean and restore items that can be saved.', 'Store contents safely until the structure is ready.', 'Return and place items when restoration is complete.'],
    priceRange: 'Content services vary by volume. Many pack-outs range from $500–$3,000+; cleaning is quoted based on items involved.',
    faqs: [
      { q: 'What items can usually be saved?', a: 'Hard goods, some textiles, and many non-porous items can often be cleaned. Porous items with contaminated water may not be restorable.' },
      { q: 'Do I need a pack-out for a small loss?', a: 'Not always. Small losses may only need items moved within the home. Larger projects benefit from pack-out.' },
      { q: 'How are items tracked?', a: 'We inventory items as they are packed so they can be accounted for through cleaning, storage, and return.' },
    ],
  },
  {
    slug: 'dehumidification-services',
    title: 'Dehumidification Services',
    shortDesc: 'Professional dehumidification to remove moisture from air and materials after water events.',
    intro: 'Effective drying requires controlling humidity as well as moving air. Professional dehumidifiers pull moisture from the air so structural materials can release retained water.',
    process: ['Measure humidity and moisture in affected materials.', 'Select and place dehumidifiers and air movers appropriately.', 'Monitor conditions and adjust equipment as drying progresses.', 'Continue until moisture goals are achieved.', 'Remove equipment and review final readings with you.'],
    priceRange: 'Dehumidification is typically part of a water damage project. Equipment use commonly factors into daily project rates.',
    faqs: [
      { q: 'Can I use a home dehumidifier instead?', a: 'Home units help in mild situations but often lack capacity for significant water damage.' },
      { q: 'How long will equipment need to run?', a: 'Typically several days. We monitor readings rather than relying on a fixed calendar alone.' },
      { q: 'Is the equipment loud?', a: 'Air movers and dehumidifiers produce noticeable sound. We balance effectiveness with livability when you remain in the home.' },
    ],
  },
  {
    slug: 'moisture-inspection',
    title: 'Moisture Inspection',
    shortDesc: 'Detailed moisture mapping to find hidden water and guide drying or repairs.',
    intro: 'Not all water damage is visible. Moisture inspections use meters and visual assessment to locate wet materials behind walls, under floors, and in other hidden areas.',
    process: ['Discuss the water event and areas of concern.', 'Inspect accessible areas with moisture meters and visual cues.', 'Map elevated moisture readings.', 'Explain findings in plain language.', 'Recommend drying, removal, or monitoring as appropriate.'],
    priceRange: 'Moisture inspections typically range from $150–$400 depending on area size and complexity of access.',
    faqs: [
      { q: 'When is a moisture inspection useful?', a: 'After a leak, before closing a claim, when odors suggest hidden moisture, or when you want confirmation an area is dry.' },
      { q: 'Will the inspection damage walls?', a: 'Most readings are non-destructive. In some cases a small probe hole may be recommended.' },
      { q: 'Can you inspect without a recent water event?', a: 'Yes. Inspections can also check for chronic moisture issues or verify conditions before a purchase.' },
    ],
  },
  {
    slug: 'reconstruction-after-water-damage',
    title: 'Reconstruction After Water Damage',
    shortDesc: 'Rebuild drywall, flooring, and finishes after water damage mitigation is complete.',
    intro: 'Once a structure is dry and unsalvageable materials are removed, reconstruction restores the home. We help coordinate or perform repairs so affected rooms return to usable condition.',
    process: ['Confirm the affected area is dry and ready for rebuild.', 'Scope repairs for drywall, flooring, trim, and finishes.', 'Complete reconstruction work to match surrounding areas where practical.', 'Address paint, flooring transitions, and final details.', 'Walk through the completed work with you.'],
    priceRange: 'Reconstruction costs vary widely. Many room-level rebuilds range from $2,000–$15,000+. Detailed estimates follow drying completion.',
    faqs: [
      { q: 'Can mitigation and reconstruction be done by the same company?', a: 'Often yes. Some homeowners prefer one team for continuity; others use separate contractors.' },
      { q: 'How closely will repairs match the existing finish?', a: 'We aim for a consistent appearance. Exact matches depend on material availability and age of existing finishes.' },
      { q: 'When can reconstruction start?', a: 'After moisture goals are met and any required approvals or insurance steps are complete.' },
    ],
  },
  {
    slug: 'commercial-water-damage',
    title: 'Commercial Water Damage',
    shortDesc: 'Water extraction and drying for offices, retail spaces, and light commercial properties.',
    intro: 'Water damage in commercial spaces disrupts business and can affect inventory and equipment. We provide rapid extraction and drying with attention to minimizing downtime for Baltimore-area businesses.',
    process: ['Assess the facility and prioritize critical areas.', 'Extract water and protect inventory or equipment when possible.', 'Implement drying while coordinating around business operations.', 'Document conditions for insurance and facilities management.', 'Support the path to repairs and reopening affected areas.'],
    priceRange: 'Commercial projects are scoped by square footage, water category, and business impact. Contact us for a site-specific quote.',
    faqs: [
      { q: 'Can you work after hours?', a: 'Yes. Many commercial clients prefer evening or weekend work to reduce disruption.' },
      { q: 'Do you provide documentation for insurance?', a: 'Yes. Photos, moisture readings, and service records support the claims process.' },
      { q: 'How fast can you respond to a commercial loss?', a: 'We prioritize based on severity and current capacity. Call as soon as the water event is known.' },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
