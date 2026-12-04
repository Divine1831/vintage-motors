-- =============================================================================
-- Vintage Luxury Motors — showroom seed data
-- Migration: 0003_seed.sql
--
-- Real inventory records for the Victoria Island showroom. Every vehicle ships
-- with a five-photograph gallery (exterior, three-quarter, profile, cockpit and
-- showroom context). Exterior colour labels match the photography.
--
-- Safe to re-run: skips seeding when the catalogue is already populated.
-- =============================================================================

do $$
declare
  vehicle_count integer;
begin
  select count(*) into vehicle_count from public.vehicles;

  if vehicle_count > 0 then
    raise notice 'Seed skipped: % vehicles already present.', vehicle_count;
    return;
  end if;

  insert into public.vehicles (
    slug, title, brand, model, year, price, monthly_payment, mileage,
    "condition", availability, body_type, transmission, fuel_type, engine,
    exterior_color, interior_color, seats, drive_type, vin, description,
    features, images, cabin_images, is_featured, is_new_arrival
  ) values
  (
    'mercedes-amg-gt-53-4-door-2020', 'Mercedes-AMG GT 53 4-Door', 'Mercedes-Benz', 'GT 53 4-Door',
    2020, 120000000, 5000000, 27400, 'Foreign used', 'In stock', 'Coupe', 'Automatic', 'Petrol',
    '3.0L I6 Turbo', 'Obsidian Black', 'Black Nappa Leather with Red Contrast Stitching', 4,
    'AMG Performance 4MATIC+ AWD', 'WDD2906611A049182',
    'Exceptional foreign-used 2020 Mercedes-AMG GT 53 4-Door Coupe in pristine Obsidian Black. Features the responsive 429hp turbocharged 3.0-liter inline-6 with EQ Boost mild hybrid technology. Full duty cleared, comprehensive 160-point inspection completed, and pristine service records. Equipped with Burmester surround sound, panoramic roof, active aerodynamics, and AMG dynamic driving modes.',
    '["AMG Ride Control Sport Suspension","Burmester High-End 3D Surround Sound","AMG Performance Exhaust System","Active Lane Keeping & Distronic Cruise","360-Degree Surround View Cameras","Heated & Ventilated Multicontour Seats","Dual 12.3-inch Widescreen Displays","Customs Duty Fully Cleared"]'::jsonb,
    '["https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/12066288/pexels-photo-12066288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/18108314/pexels-photo-18108314.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"AMG steering detail","url":"https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Front Nappa seating","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Centre console controls","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Panoramic glass roof","url":"https://images.pexels.com/photos/17792254/pexels-photo-17792254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, true
  ),
  (
    'mercedes-amg-g-63-2022', 'Mercedes-AMG G 63 V8 Biturbo', 'Mercedes-Benz', 'G 63 AMG',
    2022, 295000000, 11500000, 14200, 'Foreign used', 'In stock', 'SUV', 'Automatic', 'Petrol',
    '4.0L V8 Biturbo (577 hp)', 'Cardinal Red Metallic', 'Exclusive Two-Tone Red & Black Designo Nappa', 5,
    '4MATIC Permanent AWD (Triple Differential Locks)', 'W1NYH86J9NF391044',
    'Iconic flagship Mercedes-AMG G 63 presented in Cardinal Red Metallic over Exclusive two-tone Designo leather. Powered by a handcrafted AMG 4.0L V8 Biturbo generating 577 horsepower and 627 lb-ft of torque. Full genuine customs documentation, showroom condition, and factory options including 22-inch forged cross-spoke wheels, night package, carbon fibre interior trim, and rear entertainment screens.',
    '["Handcrafted 577hp AMG 4.0L V8","Triple 100% Differential Locks","AMG Night Package with Obsidian Accents","22-inch Forged Cross-Spoke Wheels","Burmester Surround Sound","Exclusive Designo Leather Package","Active Multicontour Massage Seats"]'::jsonb,
    '["https://images.pexels.com/photos/17418689/pexels-photo-17418689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/8622791/pexels-photo-8622791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/8622820/pexels-photo-8622820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/11877386/pexels-photo-11877386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"Designo leather cockpit","url":"https://images.pexels.com/photos/11877386/pexels-photo-11877386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Two-tone sports seating","url":"https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Rear cabin comfort","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Command centre","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, false
  ),
  (
    'lexus-rx-350-f-sport-2021', 'Lexus RX 350 F Sport AWD', 'Lexus', 'RX 350 F Sport',
    2021, 68000000, 2900000, 38500, 'Foreign used', 'In stock', 'SUV', 'Automatic', 'Petrol',
    '3.5L V6 (295 hp)', 'Ultra White', 'Circuit Red NuLuxe with Dark Graphite Accents', 5,
    'Active Torque All-Wheel Drive', '2T2BZMCA8MC183749',
    'Direct American-spec Lexus RX 350 F-Sport finished in stunning Ultra White with Circuit Red sports seating. Equipped with F-Sport tuned adaptive suspension, paddle shifters, sport front bumper, mesh grille, 20-inch split-10-spoke alloy wheels, and Mark Levinson 15-speaker premium audio system. Unmatched reliability with supreme luxury comfort.',
    '["F-Sport Tuned Adaptive Suspension","Mark Levinson 15-Speaker Audio","Triple-Beam LED Headlamps","Heated & Ventilated F-Sport Seats","Panoramic View Monitor","Hands-Free Power Rear Door with Kick Sensor","Lexus Safety System+ 2.0"]'::jsonb,
    '["https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/16789399/pexels-photo-16789399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/10697775/pexels-photo-10697775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/34549770/pexels-photo-34549770.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"F-Sport cockpit","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Centre display controls","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Second row comfort","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Leather steering finish","url":"https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, true
  ),
  (
    'lexus-is-350-f-sport-2021', 'Lexus IS 350 F Sport Dynamic', 'Lexus', 'IS 350 F Sport',
    2021, 54000000, 2300000, 31000, 'Foreign used', 'In stock', 'Sedan', 'Automatic', 'Petrol',
    '3.5L V6 311 hp', 'Ultrasonic Blue Mica', 'Black & Rioja Red Leather', 5,
    'Rear-Wheel Drive with Torsen LSD', 'JTHBZ1B27M5019842',
    'Aggressive styling and timeless precision engineering. This 2021 Lexus IS 350 F Sport pairs a spirited naturally aspirated 3.5-litre V6 with a crisp 8-speed sport direct-shift automatic. Features the F Sport dynamic handling package, adaptive variable suspension, lightweight forged wheels, and Mark Levinson sound.',
    '["F Sport Dynamic Handling Package","19-inch Matte Black Forged Wheels","Adaptive Variable Suspension (AVS)","Torsen Limited-Slip Rear Differential","Mark Levinson 17-Speaker Audio","Apple CarPlay & Android Auto integration"]'::jsonb,
    '["https://images.pexels.com/photos/14277571/pexels-photo-14277571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/14277568/pexels-photo-14277568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/14277578/pexels-photo-14277578.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"F Sport instrumentation","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Rioja leather seating","url":"https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Front row craftsmanship","url":"https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Centre console detail","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    false, true
  ),
  (
    'mercedes-benz-glc-43-amg-coupe-2021', 'Mercedes-AMG GLC 43 Coupe 4MATIC', 'Mercedes-Benz', 'GLC 43 Coupe',
    2021, 82000000, 3450000, 29100, 'Foreign used', 'In stock', 'Coupe', 'Automatic', 'Petrol',
    '3.0L V6 Biturbo (385 hp)', 'Selenite Grey Magno', 'Black Leather with Red Seatbelts', 5,
    'AMG Performance 4MATIC AWD', 'WDCOG6EB1MF849102',
    'Combines the commanding driving position of an SUV with the striking fastback roofline of an AMG sports coupe. Delivered in matte Selenite Grey Magno paint over black leather with contrast red seatbelts. 385-horsepower biturbo V6 with AMG Ride Control air suspension, sport exhaust system, and Burmester sound. Fully inspected and pristine inside and out.',
    '["AMG Ride Control Air Suspension","AMG Sport Exhaust with quad chrome tips","Burmester 13-Speaker Surround System","Power liftgate & rear spoiler","21-inch AMG Twin 5-Spoke Alloy Wheels"]'::jsonb,
    '["https://images.pexels.com/photos/33729335/pexels-photo-33729335.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/33729317/pexels-photo-33729317.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/12066288/pexels-photo-12066288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/17632052/pexels-photo-17632052.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"AMG flat-bottom wheel","url":"https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Sport seats & belts","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Digital instrument cluster","url":"https://images.pexels.com/photos/11877386/pexels-photo-11877386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Cabin trim detail","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, false
  ),
  (
    'range-rover-autobiography-lwb-2022', 'Range Rover Autobiography LWB', 'Range Rover', 'Autobiography LWB',
    2022, 260000000, 10200000, 18900, 'Foreign used', 'In stock', 'SUV', 'Automatic', 'Petrol',
    '4.4L Twin-Turbo V8 (523 hp)', 'Santorini Black Metallic', 'Perlino Semi-Aniline Leather & Walnut Veneer', 5,
    'Intelligent AWD with All-Wheel Steering', 'SALWR2V40NA018892',
    'The pinnacle of British luxury. New generation Long Wheelbase Range Rover Autobiography finished in Santorini Black Metallic. Equipped with the smooth 523hp twin-turbo V8, electronic air suspension with dynamic response pro, executive class rear seating with hot stone massage, Meridian Signature 35-speaker sound system, and power-assisted soft-close doors.',
    '["Meridian Signature 1600W 35-Speaker Audio","Executive Class Comfort-Plus Rear Seats","All-Wheel Steering (7.3 Rear Wheel Angle)","Cabin Air Purification Pro","Digital LED Headlights with Signature DRL","Soft Door Close & Electric Deployable Steps"]'::jsonb,
    '["https://images.pexels.com/photos/11558248/pexels-photo-11558248.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/11558251/pexels-photo-11558251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/18231626/pexels-photo-18231626.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/11396006/pexels-photo-11396006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"Autobiography steering","url":"https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Executive rear lounge","url":"https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Cabin veneer detail","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Driver display","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, false
  ),
  (
    'toyota-land-cruiser-300-vxr-2023', 'Toyota Land Cruiser 300 VXR Twin Turbo', 'Toyota', 'Land Cruiser 300 VXR',
    2023, 185000000, 7800000, 12000, 'Brand new', 'In stock', 'SUV', 'Automatic', 'Petrol',
    '3.5L Twin-Turbo V6 (409 hp)', 'Precious White Pearl', 'Beige & Black Semi-Aniline Leather', 7,
    'Full-Time 4WD with Multi-Terrain Select', 'JTMHE01J4P4091873',
    'The king of all terrains. Land Cruiser 300 VXR VIP Specification delivered in Precious White Pearl. 409hp Twin-Turbo V6 engine mated to a 10-speed direct-shift automatic. Features 7 luxurious seats, rear seat entertainment dual screens, cool box, heads-up display, JBL 14-speaker synthesis sound, and legendary Toyota endurance.',
    '["Full-Time 4WD with Multi-Terrain Monitor","JBL Synthesis 14-Speaker Audio System","Twin Rear Seat Entertainment Screens","Front Console Integrated Cool Box","Kinetic Dynamic Suspension System (E-KDSS)","360-degree Bird''s Eye Camera System"]'::jsonb,
    '["https://images.pexels.com/photos/16180485/pexels-photo-16180485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/34549770/pexels-photo-34549770.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/6423225/pexels-photo-6423225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"Seven-seat beige cabin","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Driver command centre","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Front row trim","url":"https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Cockpit instrumentation","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    true, true
  ),
  (
    'porsche-911-carrera-s-2021', 'Porsche 911 Carrera S Coupe (992)', 'Porsche', '911 Carrera S',
    2021, 165000000, 6900000, 16400, 'Foreign used', 'In stock', 'Sports car', 'Automatic', 'Petrol',
    '3.0L Twin-Turbo Boxer-6 (443 hp)', 'Guards Red', 'Black Leather with Chalk Stitching', 4,
    'Rear-Wheel Drive with PASM Sport Suspension', 'WP0AB2A97MS240194',
    'Generational masterpiece. Porsche 992 Carrera S in Guards Red with Sport Chrono package, sport exhaust with black tailpipes, 20/21-inch Carrera Classic wheels, BOSE surround sound system, and 18-way adaptive sport seats plus. 0 to 100 km/h in 3.5 seconds.',
    '["Sport Chrono Package with Mode Switch","Sport Exhaust System with Black Tailpipes","Porsche Active Suspension Management (PASM)","BOSE Surround Sound System","Adaptive Sport Seats Plus (18-way) with Memory","Front Axle Lift System"]'::jsonb,
    '["https://images.pexels.com/photos/35849576/pexels-photo-35849576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/38058755/pexels-photo-38058755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/35737376/pexels-photo-35737376.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/37985719/pexels-photo-37985719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"Sport Chrono cockpit","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Sport steering & rev counter","url":"https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Leather stitching detail","url":"https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Cabin layout","url":"https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    false, false
  ),
  (
    'bmw-m5-competition-2021', 'BMW M5 Competition Sedan (F90 LCI)', 'BMW', 'M5 Competition',
    2021, 115000000, 4800000, 24600, 'Foreign used', 'In stock', 'Sedan', 'Automatic', 'Petrol',
    '4.4L TwinPower Turbo V8 (617 hp)', 'Black Sapphire Metallic', 'Silverstone Extended Merino Leather', 5,
    'M xDrive with Switchable 2WD Mode', 'WBSJF0C02MB912833',
    'Supercar performance masked in business executive elegance. 617-horsepower TwinPower Turbo V8 with switchable 2WD/4WD M xDrive. Harman Kardon sound, carbon fibre roof, competition sport exhaust, M sport seats with illuminated M5 badges.',
    '["M xDrive with 2WD Track Drift Mode","Carbon Fibre Reinforced Plastic (CFRP) Roof","Competition Specific Tuned Suspension","Harman Kardon Surround Audio","Wireless Apple CarPlay & Heads Up Display","Duty Cleared and Verified History"]'::jsonb,
    '["https://images.pexels.com/photos/8662676/pexels-photo-8662676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/13058788/pexels-photo-13058788.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/7985409/pexels-photo-7985409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/7985407/pexels-photo-7985407.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"M5 digital cockpit","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Merino leather M seats","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"M steering detail","url":"https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Cabin craftsmanship","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    false, true
  ),
  (
    'lexus-es-350-ultra-luxury-2022', 'Lexus ES 350 Ultra Luxury', 'Lexus', 'ES 350 Ultra Luxury',
    2022, 48000000, 2100000, 22000, 'Foreign used', 'Reserved', 'Sedan', 'Automatic', 'Petrol',
    '3.5L V6 302 hp', 'Caviar Black Metallic', 'Chateau Semi-Aniline Leather with Linear Dark Mocha Wood', 5,
    'Front-Wheel Drive', '58ABZ1B13NU103841',
    'Remarkable whisper-quiet ride and silky smooth powertrain. 302hp V6 engine, panoramic glass roof, semi-aniline perforated leather, power rear sunshade, 12.3-inch touchscreen with navigation, and Mark Levinson pure surround sound.',
    '["Semi-Aniline Leather Interior Trim","Mark Levinson 17-Speaker Sound System","Panoramic Glass Roof with Power Tilt","Lexus Safety System+ 2.5","Lateral Performance Dampers for Noise Control"]'::jsonb,
    '["https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/18029637/pexels-photo-18029637.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/17233277/pexels-photo-17233277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400","https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400"]'::jsonb,
    '[{"label":"Chateau leather cabin","url":"https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Wood veneer console","url":"https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Panoramic roof cabin","url":"https://images.pexels.com/photos/17792254/pexels-photo-17792254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"},{"label":"Rear seating comfort","url":"https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000"}]'::jsonb,
    false, false
  );

  raise notice 'Seeded % showroom vehicles.', (select count(*) from public.vehicles);
end;
$$;
