// Curated sample inventory mirroring Eventalogy's production Firestore `user-data` schema
// Production DB holds 31,041 venues / 9,257 vendors / 238 locations.
// Clearly labelled as sample demo inventory for instant zero-login competition judging.

const CATALOG_VENUES = [
  { id: 'v_dxb_museum_plaza', name: 'Alserkal Grand Pavilion', city: 'Dubai', country: 'UAE', spaceType: 'Contemporary Exhibition Hall', capacityPax: 850, baseInr: 1850000, verified: true, powerKw: 220, exits: 6, amenities: ['Rigging Grid', 'Valet', 'VIP Green Rooms', 'AV Tie-In'] },
  { id: 'v_dxb_marina_terrace', name: 'Marina Horizon Courtyard', city: 'Dubai', country: 'UAE', spaceType: 'Open-Air Waterfront Terrace', capacityPax: 450, baseInr: 1320000, verified: true, powerKw: 120, exits: 4, amenities: ['Waterfront View', 'Acoustic Limit Notice', 'Valet', 'Bridal Suite'] },
  { id: 'v_dxb_madinat_hall', name: 'Jumeirah Palm Ballroom', city: 'Dubai', country: 'UAE', spaceType: 'Luxury Conference Ballroom', capacityPax: 1200, baseInr: 2600000, verified: true, powerKw: 300, exits: 8, amenities: ['Stage Deck', 'Breakout Rooms', 'In-House Rigging', 'Parking'] },
  { id: 'v_auh_corniche', name: 'Corniche Sands Majlis', city: 'Abu Dhabi', country: 'UAE', spaceType: 'Heritage Banquet Hall', capacityPax: 600, baseInr: 1450000, verified: true, powerKw: 180, exits: 5, amenities: ['Valet', 'Prayer Room', 'Kitchen', 'LED Wall Ready'] },
  { id: 'v_rpr_mayfair', name: 'Mayfair Lake Resort', city: 'Raipur', country: 'India', spaceType: 'Luxury Lakefront Resort', capacityPax: 1000, baseInr: 320000, verified: true, powerKw: 150, exits: 6, amenities: ['Lakefront Lawn', 'Banquet Hall', 'Valet', 'Bridal Rooms'] },
  { id: 'v_rpr_courtyard', name: 'Courtyard Grand Ballroom', city: 'Raipur', country: 'India', spaceType: 'Indoor Banquet Hall', capacityPax: 500, baseInr: 210000, verified: true, powerKw: 110, exits: 4, amenities: ['AC', 'Wi-Fi', 'Valet', 'Pre-Function Foyer'] },
  { id: 'v_rpr_sayaji', name: 'Central Pavilion Lawn', city: 'Raipur', country: 'India', spaceType: 'Open-Air Wedding Lawn', capacityPax: 1600, baseInr: 290000, verified: true, powerKw: 200, exits: 6, amenities: ['Wide Load-In Gate', 'Generator Bay', 'Parking'] },
  { id: 'v_bom_jio_style', name: 'BKC Summit Atrium', city: 'Mumbai', country: 'India', spaceType: 'Convention Hall', capacityPax: 1500, baseInr: 1150000, verified: true, powerKw: 320, exits: 8, amenities: ['Freight Elevator', 'Catwalk Rigging', 'VIP Lounge', 'Fiber Line'] },
  { id: 'v_bom_seaface', name: 'Worli Seaface Lawn', city: 'Mumbai', country: 'India', spaceType: 'Waterfront Event Lawn', capacityPax: 650, baseInr: 780000, verified: true, powerKw: 140, exits: 4, amenities: ['Sea View', 'Valet', 'Green Rooms'] },
  { id: 'v_del_aerocity', name: 'Aerocity Grand Forum', city: 'Delhi NCR', country: 'India', spaceType: 'Luxury Ballroom', capacityPax: 1100, baseInr: 980000, verified: true, powerKw: 260, exits: 6, amenities: ['Airport Proximity', 'Rigging Points', 'Valet', 'Hospitality Suites'] },
  { id: 'v_jai_palace', name: 'Amber Crest Heritage Courtyard', city: 'Jaipur', country: 'India', spaceType: 'Palace Courtyard', capacityPax: 900, baseInr: 1250000, verified: true, powerKw: 180, exits: 5, amenities: ['Heritage Architecture', 'Poolside Deck', 'Bridal Wing', 'Valet'] },
  { id: 'v_blr_whitefield', name: 'Whitefield Tech Arena', city: 'Bengaluru', country: 'India', spaceType: 'Modern Event Arena', capacityPax: 1800, baseInr: 680000, verified: true, powerKw: 350, exits: 8, amenities: ['High-Speed Wi-Fi', 'Acoustic Treatment', 'Load-In Dock', 'LED Ready'] },
];

const CATALOG_VENDORS = [
  { id: 'vnd_av_apex_dxb', name: 'Emirates Sound & Rigging Co.', city: 'Dubai', category: 'av', label: 'Audio, Lighting & LED', dayRateInr: 420000, rating: 4.9, verified: true, powerDrawKw: 48, availability: 'Open' },
  { id: 'vnd_cat_saffron_dxb', name: 'Saffron & Gold Culinary', city: 'Dubai', category: 'catering', label: 'Catering & Hospitality', perGuestInr: 3200, rating: 4.8, verified: true, powerDrawKw: 18, availability: 'Open' },
  { id: 'vnd_dec_atelier_dxb', name: 'Noor Spatial Atelier', city: 'Dubai', category: 'decor', label: 'Stage & Floral Architecture', dayRateInr: 540000, rating: 4.9, verified: true, powerDrawKw: 12, availability: 'Open' },
  { id: 'vnd_pho_frame_dxb', name: 'Desert Lens Collective', city: 'Dubai', category: 'photography', label: 'Photo, Cinema & Drone', dayRateInr: 195000, rating: 4.8, verified: true, powerDrawKw: 4, availability: 'Open' },

  { id: 'vnd_av_pulse_in', name: 'Horizon Pro Audio & Lights', city: 'Raipur', category: 'av', label: 'Audio, Lighting & LED', dayRateInr: 145000, rating: 4.8, verified: true, powerDrawKw: 38, availability: 'Open' },
  { id: 'vnd_cat_royal_in', name: 'Royal Spices Fine Catering', city: 'Raipur', category: 'catering', label: 'Catering & Hospitality', perGuestInr: 1150, rating: 4.7, verified: true, powerDrawKw: 14, availability: 'Open' },
  { id: 'vnd_dec_mandap_in', name: 'Craft & Canopy Decorators', city: 'Raipur', category: 'decor', label: 'Stage & Floral Design', dayRateInr: 180000, rating: 4.8, verified: true, powerDrawKw: 8, availability: 'Open' },
  { id: 'vnd_pho_lens_in', name: 'Lenscraft Cinema Studio', city: 'Raipur', category: 'photography', label: 'Photo & Film Coverage', dayRateInr: 72000, rating: 4.9, verified: true, powerDrawKw: 3, availability: 'Open' },

  { id: 'vnd_av_stage_in', name: 'Vector Live Production', city: 'Mumbai', category: 'av', label: 'Audio, Lighting & LED', dayRateInr: 280000, rating: 4.9, verified: true, powerDrawKw: 55, availability: 'Open' },
  { id: 'vnd_cat_table_in', name: 'Atelier Banquet Kitchens', city: 'Mumbai', category: 'catering', label: 'Catering & Hospitality', perGuestInr: 2100, rating: 4.8, verified: true, powerDrawKw: 16, availability: 'Open' },
  { id: 'vnd_dec_verve_in', name: 'Verve Scenography India', city: 'Mumbai', category: 'decor', label: 'Stage & Floral Design', dayRateInr: 360000, rating: 4.7, verified: true, powerDrawKw: 10, availability: 'Open' },
  { id: 'vnd_pho_prism_in', name: 'Prism Frame Films', city: 'Mumbai', category: 'photography', label: 'Photo & Film Coverage', dayRateInr: 140000, rating: 4.9, verified: true, powerDrawKw: 4, availability: 'Open' },

  { id: 'vnd_av_jaipur', name: 'Rajputana StageWorks', city: 'Jaipur', category: 'av', label: 'Audio, Lighting & LED', dayRateInr: 210000, rating: 4.8, verified: true, powerDrawKw: 42, availability: 'Open' },
  { id: 'vnd_cat_jaipur', name: 'Mewar Royal Banquets', city: 'Jaipur', category: 'catering', label: 'Catering & Hospitality', perGuestInr: 1850, rating: 4.9, verified: true, powerDrawKw: 15, availability: 'Open' },
  { id: 'vnd_dec_jaipur', name: 'Kesar Floral & Mandap', city: 'Jaipur', category: 'decor', label: 'Stage & Floral Design', dayRateInr: 420000, rating: 4.9, verified: true, powerDrawKw: 9, availability: 'Open' },
  { id: 'vnd_pho_jaipur', name: 'Heritage Frames Studio', city: 'Jaipur', category: 'photography', label: 'Photo & Film Coverage', dayRateInr: 125000, rating: 4.8, verified: true, powerDrawKw: 3, availability: 'Open' },

  { id: 'vnd_av_blr', name: 'Silicon Stage & AV', city: 'Bengaluru', category: 'av', label: 'Audio, Lighting & LED', dayRateInr: 240000, rating: 4.8, verified: true, powerDrawKw: 60, availability: 'Open' },
  { id: 'vnd_cat_blr', name: 'South Table Collective', city: 'Bengaluru', category: 'catering', label: 'Catering & Hospitality', perGuestInr: 1500, rating: 4.8, verified: true, powerDrawKw: 14, availability: 'Open' },
  { id: 'vnd_dec_blr', name: 'Gridline Event Design', city: 'Bengaluru', category: 'decor', label: 'Stage & Spatial Decor', dayRateInr: 260000, rating: 4.7, verified: true, powerDrawKw: 8, availability: 'Open' },
  { id: 'vnd_pho_blr', name: 'Shutterline Productions', city: 'Bengaluru', category: 'photography', label: 'Photo & Film Coverage', dayRateInr: 110000, rating: 4.8, verified: true, powerDrawKw: 3, availability: 'Open' },
];

const EXCHANGE_RATES = {
  INR: { symbol: '₹', rate: 1, label: 'INR' },
  AED: { symbol: 'AED ', rate: 0.044, label: 'AED' },
  USD: { symbol: '$', rate: 0.012, label: 'USD' },
};

if (typeof module !== 'undefined') {
  module.exports = { CATALOG_VENUES, CATALOG_VENDORS, EXCHANGE_RATES };
}
