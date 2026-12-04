import { db } from "./index";
import { vehicles, viewingRequests, sellCarSubmissions, carFindRequests } from "./schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  const existingCount = await db.execute(sql`SELECT count(*) FROM vehicles`);
  const count = Number(existingCount.rows[0]?.count || 0);

  if (count > 0) {
    console.log(`Vehicles already seeded (${count} found).`);
    return;
  }

  console.log("Seeding luxury vehicles database for Vintage Luxury Motors...");

  const sampleVehicles = [
    {
      slug: "mercedes-amg-gt-53-4-door-2020",
      title: "Mercedes-AMG GT 53 4-Door",
      brand: "Mercedes-Benz",
      model: "GT 53 4-Door",
      year: 2020,
      price: 120000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 5000000,
      mileage: 27400,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "Coupe",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.0L I6 Turbo",
      exteriorColor: "Obsidian Black",
      interiorColor: "Black Nappa Leather with Red Contrast Stitching",
      seats: 4,
      driveType: "AMG Performance 4MATIC+ AWD",
      vin: "WDD2906611A049182",
      description: "Exceptional foreign-used 2020 Mercedes-AMG GT 53 4-Door Coupe in pristine Obsidian Black. Features the responsive 429hp turbocharged 3.0-liter inline-6 with EQ Boost mild hybrid technology. Full duty cleared, comprehensive 160-point inspection completed, and pristine service records. Equipped with Burmester surround sound, panoramic roof, active aerodynamics, and AMG dynamic driving modes.",
      features: [
        "AMG Ride Control Sport Suspension",
        "Burmester High-End 3D Surround Sound",
        "AMG Performance Exhaust System",
        "Active Lane Keeping & Distronic Cruise",
        "360-Degree Surround View Cameras",
        "Heated & Ventilated Multicontour Seats",
        "Dual 12.3-inch Widescreen Displays",
        "Customs Duty Fully Cleared"
      ],
      images: [
        "https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "AMG Dynamic Cockpit", url: "https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Front Nappa Row", url: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Center Console & Shift Control", url: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Sunroof & Headliner", url: "https://images.pexels.com/photos/17792254/pexels-photo-17792254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: true
    },
    {
      slug: "mercedes-amg-g-63-2022",
      title: "Mercedes-AMG G 63 V8 Biturbo",
      brand: "Mercedes-Benz",
      model: "G 63 AMG",
      year: 2022,
      price: 295000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 11500000,
      mileage: 14200,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "SUV",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "4.0L V8 Biturbo (577 hp)",
      exteriorColor: "Polar White",
      interiorColor: "Exclusive Two-Tone Red & Black Designo Nappa",
      seats: 5,
      driveType: "4MATIC Permanent AWD (Triple Differential Locks)",
      vin: "W1NYH86J9NF391044",
      description: "Iconic flagship Mercedes-AMG G 63 presented in Polar White over Exclusive two-tone Designo leather. Powered by a handcrafted AMG 4.0L V8 Biturbo generating 577 horsepower and 627 lb-ft of torque. Full genuine customs documentation, showroom condition, and factory options including 22-inch forged cross-spoke wheels, night package, carbon fiber interior trim, and rear entertainment screens.",
      features: [
        "Handcrafted 577hp AMG 4.0L V8",
        "Triple 100% Differential Locks",
        "AMG Night Package with Obsidian Accents",
        "22-inch Forged Cross-Spoke Wheels",
        "Burmester Surround Sound",
        "Exclusive Designo Leather Package",
        "Active Multicontour Massage Seats"
      ],
      images: [
        "https://images.pexels.com/photos/17418689/pexels-photo-17418689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/8622791/pexels-photo-8622791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "G 63 AMG Cockpit", url: "https://images.pexels.com/photos/11877386/pexels-photo-11877386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Red Leather Sports Seats", url: "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Rear Cabin Space", url: "https://images.pexels.com/photos/17792254/pexels-photo-17792254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: false
    },
    {
      slug: "lexus-rx-350-f-sport-2021",
      title: "Lexus RX 350 F Sport AWD",
      brand: "Lexus",
      model: "RX 350 F Sport",
      year: 2021,
      price: 68000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 2900000,
      mileage: 38500,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "SUV",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.5L V6 (295 hp)",
      exteriorColor: "Ultra White",
      interiorColor: "Circuit Red NuLuxe with Dark Graphite Accents",
      seats: 5,
      driveType: "Active Torque All-Wheel Drive",
      vin: "2T2BZMCA8MC183749",
      description: "Direct American-spec Lexus RX 350 F-Sport finished in stunning Ultra White with Circuit Red sports seating. Equipped with F-Sport tuned adaptive suspension, paddle shifters, sport front bumper, mesh grille, 20-inch split-10-spoke alloy wheels, and Mark Levinson 15-speaker premium audio system. Unmatched reliability with supreme luxury comfort.",
      features: [
        "F-Sport Tuned Adaptive Suspension",
        "Mark Levinson 15-Speaker Audio",
        "Triple-Beam LED Headlamps",
        "Heated & Ventilated F-Sport Seats",
        "Panoramic View Monitor",
        "Hands-Free Power Rear Door with Kick Sensor",
        "Lexus Safety System+ 2.0"
      ],
      images: [
        "https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/16789399/pexels-photo-16789399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/10697775/pexels-photo-10697775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "Lexus F-Sport Cockpit", url: "https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Center Display & Controls", url: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Second Row Comfort", url: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: true
    },
    {
      slug: "lexus-is-350-f-sport-2021",
      title: "Lexus IS 350 F Sport Dynamic",
      brand: "Lexus",
      model: "IS 350 F Sport",
      year: 2021,
      price: 54000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 2300000,
      mileage: 31000,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "Sedan",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.5L V6 311 hp",
      exteriorColor: "Graphite Gray Pearl",
      interiorColor: "Black & Rioja Red Leather",
      seats: 5,
      driveType: "Rear-Wheel Drive with Torsen LSD",
      vin: "JTHBZ1B27M5019842",
      description: "Aggressive styling and timeless precision engineering. This 2021 Lexus IS 350 F Sport pairs a spirited naturally aspirated 3.5-liter V6 with a crisp 8-speed sport direct-shift automatic. Features the F Sport dynamic handling package, adaptive variable suspension, BBS lightweight wheels, and Mark Levinson sound.",
      features: [
        "F Sport Dynamic Handling Package",
        "BBS 19-inch Matte Black Forged Wheels",
        "Adaptive Variable Suspension (AVS)",
        "Torsen Limited-Slip Rear Differential",
        "Mark Levinson 17-Speaker Audio",
        "Apple CarPlay & Android Auto integration"
      ],
      images: [
        "https://images.pexels.com/photos/14277571/pexels-photo-14277571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/14277568/pexels-photo-14277568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "IS 350 F Sport Dash", url: "https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "F Sport Leather Cockpit", url: "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: false,
      isNewArrival: true
    },
    {
      slug: "mercedes-benz-glc-43-amg-coupe-2021",
      title: "Mercedes-AMG GLC 43 Coupe 4MATIC",
      brand: "Mercedes-Benz",
      model: "GLC 43 Coupe",
      year: 2021,
      price: 82000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 3450000,
      mileage: 29100,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "Coupe",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.0L V6 Biturbo (385 hp)",
      exteriorColor: "Polar White",
      interiorColor: "Black Leather with Red Seatbelts",
      seats: 5,
      driveType: "AMG Performance 4MATIC AWD",
      vin: "WDCOG6EB1MF849102",
      description: "Combines the commanding driving position of an SUV with the striking fastback roofline of an AMG sports coupe. 385-horsepower biturbo V6 with AMG Ride Control air suspension, sport exhaust system, and Burmester sound. Fully inspected and pristine inside and out.",
      features: [
        "AMG Ride Control Air Suspension",
        "AMG Sport Exhaust with quad chrome tips",
        "Burmester 13-Speaker Surround System",
        "Power liftgate & rear spoiler",
        "21-inch AMG Twin 5-Spoke Alloy Wheels"
      ],
      images: [
        "https://images.pexels.com/photos/33729335/pexels-photo-33729335.png?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/33729317/pexels-photo-33729317.png?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "GLC 43 AMG Cockpit", url: "https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Sports Seats & Belts", url: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: false
    },
    {
      slug: "range-rover-autobiography-lwb-2022",
      title: "Range Rover Autobiography LWB",
      brand: "Range Rover",
      model: "Autobiography LWB",
      year: 2022,
      price: 260000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 10200000,
      mileage: 18900,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "SUV",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "4.4L Twin-Turbo V8 (523 hp)",
      exteriorColor: "Santorini Black Metallic",
      interiorColor: "Perlino Semi-Aniline Leather & Walnut Veneer",
      seats: 5,
      driveType: "Intelligent All-Wheel Drive with All-Wheel Steering",
      vin: "SALWR2V40NA018892",
      description: "The pinnacle of British luxury. New generation Long Wheelbase Range Rover Autobiography. Equipped with the smooth 523hp twin-turbo V8, electronic air suspension with dynamic response pro, executive class rear seating with hot stone massage, Meridian Signature 35-speaker sound system, and power-assisted soft-close doors.",
      features: [
        "Meridian Signature 1600W 35-Speaker Audio",
        "Executive Class Comfort-Plus Rear Seats",
        "All-Wheel Steering (7.3° Rear Wheel Angle)",
        "Cabin Air Purification Pro",
        "Digital LED Headlights with Signature DRL",
        "Soft Door Close & Electric Deployable Steps"
      ],
      images: [
        "https://images.pexels.com/photos/11558248/pexels-photo-11558248.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/11558251/pexels-photo-11558251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/4639907/pexels-photo-4639907.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "Autobiography Cockpit", url: "https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Executive Rear Lounge", url: "https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: false
    },
    {
      slug: "toyota-land-cruiser-300-vxr-2023",
      title: "Toyota Land Cruiser 300 VXR Twin Turbo",
      brand: "Toyota",
      model: "Land Cruiser 300 VXR",
      year: 2023,
      price: 185000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 7800000,
      mileage: 12000,
      condition: "Brand new",
      availability: "In stock",
      bodyType: "SUV",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.5L Twin-Turbo V6 (409 hp)",
      exteriorColor: "Precious White Pearl",
      interiorColor: "Beige & Black Semi-Aniline Leather",
      seats: 7,
      driveType: "Full-Time 4WD with Multi-Terrain Select & Crawl Control",
      vin: "JTMHE01J4P4091873",
      description: "The king of all terrains. Land Cruiser 300 VXR VIP Specification. 409hp Twin-Turbo V6 engine mated to a 10-speed direct-shift automatic. Features 7 luxurious seats, rear seat entertainment dual screens, cool box, heads-up display, JBL 14-speaker synthesis sound, and legendary Toyota endurance.",
      features: [
        "Full-Time 4WD with Multi-Terrain Monitor",
        "JBL Synthesis 14-Speaker Audio System",
        "Twin Rear Seat Entertainment Screens",
        "Front Console Integrated Cool Box",
        "Kinetic Dynamic Suspension System (E-KDSS)",
        "360-degree Bird's Eye Camera System"
      ],
      images: [
        "https://images.pexels.com/photos/16180485/pexels-photo-16180485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/11396006/pexels-photo-11396006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "Prado / LC300 Cockpit", url: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Seven-Seat Beige Cabin", url: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: true,
      isNewArrival: true
    },
    {
      slug: "porsche-911-carrera-s-2021",
      title: "Porsche 911 Carrera S Coupe (992)",
      brand: "Porsche",
      model: "911 Carrera S",
      year: 2021,
      price: 165000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 6900000,
      mileage: 16400,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "Sports car",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.0L Twin-Turbo Boxer-6 (443 hp)",
      exteriorColor: "Guards Red",
      interiorColor: "Black Leather with Chalk Stitching",
      seats: 4,
      driveType: "Rear-Wheel Drive with PASM Sport Suspension",
      vin: "WP0AB2A97MS240194",
      description: "Generational masterpiece. Porsche 992 Carrera S with Sport Chrono package, sport exhaust with black tailpipes, 20/21-inch Carrera Classic wheels, BOSE surround sound system, and 18-way adaptive sport seats plus. 0 to 100 km/h in 3.5 seconds.",
      features: [
        "Sport Chrono Package with Mode Switch",
        "Sport Exhaust System with Black Tailpipes",
        "Porsche Active Suspension Management (PASM)",
        "BOSE Surround Sound System",
        "Adaptive Sport Seats Plus (18-way) with Memory",
        "Front Axle Lift System"
      ],
      images: [
        "https://images.pexels.com/photos/38160273/pexels-photo-38160273.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/37985719/pexels-photo-37985719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/35849576/pexels-photo-35849576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "Sport Chrono Cockpit", url: "https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Sport Steering & Rev Counter", url: "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: false,
      isNewArrival: false
    },
    {
      slug: "bmw-m5-competition-2021",
      title: "BMW M5 Competition Sedan (F90 LCI)",
      brand: "BMW",
      model: "M5 Competition",
      year: 2021,
      price: 115000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 4800000,
      mileage: 24600,
      condition: "Foreign used",
      availability: "In stock",
      bodyType: "Sedan",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "4.4L TwinPower Turbo V8 (617 hp)",
      exteriorColor: "Black Sapphire Metallic",
      interiorColor: "Silverstone Extended Merino Leather",
      seats: 5,
      driveType: "M xDrive with Switchable 2WD Mode",
      vin: "WBSJF0C02MB912833",
      description: "Supercar performance masked in business executive executive elegance. 617-horsepower TwinPower Turbo V8 with switchable 2WD/4WD M xDrive. Harman Kardon sound, carbon fiber roof, competition sport exhaust, M sport seats with illuminated M5 badges.",
      features: [
        "M xDrive with 2WD Track Drift Mode",
        "Carbon Fiber Reinforced Plastic (CFRP) Roof",
        "Competition Specific Tuned Suspension",
        "Harmon Kardon Surround Audio",
        "Wireless Apple CarPlay & Heads Up Display",
        "Duty Cleared and Verified History"
      ],
      images: [
        "https://images.pexels.com/photos/8662676/pexels-photo-8662676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/13058788/pexels-photo-13058788.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/7985409/pexels-photo-7985409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "M5 Digital Cockpit", url: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Merino Leather M Seats", url: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: false,
      isNewArrival: true
    },
    {
      slug: "lexus-es-350-ultra-luxury-2022",
      title: "Lexus ES 350 Ultra Luxury",
      brand: "Lexus",
      model: "ES 350 Ultra Luxury",
      year: 2022,
      price: 48000000,
      negotiable: true,
      dutyCleared: true,
      monthlyPayment: 2100000,
      mileage: 22000,
      condition: "Foreign used",
      availability: "Reserved",
      bodyType: "Sedan",
      transmission: "Automatic",
      fuelType: "Petrol",
      engine: "3.5L V6 302 hp",
      exteriorColor: "Caviar Black Metallic",
      interiorColor: "Chateau Semi-Aniline Leather with Linear Dark Mocha Wood",
      seats: 5,
      driveType: "Front-Wheel Drive",
      vin: "58ABZ1B13NU103841",
      description: "Remarkable whisper-quiet ride and silky smooth powertrain. 302hp V6 engine, panoramic glass roof, semi-aniline perforated leather, power rear sunshade, 12.3-inch touchscreen with navigation, and Mark Levinson pure surround sound.",
      features: [
        "Semi-Aniline Leather Interior Trim",
        "Mark Levinson 17-Speaker Sound System",
        "Panoramic Glass Roof with Power Tilt",
        "Lexus Safety System+ 2.5",
        "Lateral Performance Dampers for Noise Control"
      ],
      images: [
        "https://images.pexels.com/photos/18029637/pexels-photo-18029637.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
        "https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      ],
      cabinImages: [
        { label: "ES 350 Cabin", url: "https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" },
        { label: "Center Console & Wood Trim", url: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" }
      ],
      isFeatured: false,
      isNewArrival: false
    }
  ];

  for (const car of sampleVehicles) {
    await db.insert(vehicles).values(car);
  }

  // Seed sample viewing request
  await db.insert(viewingRequests).values({
    vehicleId: 1,
    vehicleTitle: "Mercedes-AMG GT 53 4-Door",
    fullName: "Chief Adebayo Alabi",
    phone: "+234 803 234 5678",
    email: "a.alabi@investmentgroup.ng",
    preferredDate: "2026-04-10",
    preferredTime: "11:00 AM",
    message: "I want to inspect the vehicle in person at your Victoria Island showroom and review customs documents.",
    status: "Pending"
  });

  // Seed sample sell car submission
  await db.insert(sellCarSubmissions).values({
    fullName: "Dr. Funke Adeleke",
    phone: "+234 812 345 6789",
    email: "f.adeleke@medlagos.com",
    brand: "Mercedes-Benz",
    model: "GLE 450 4MATIC",
    year: 2021,
    mileage: 34000,
    transmission: "Automatic",
    fuelType: "Petrol",
    condition: "Foreign used",
    expectedPrice: 75000000,
    description: "First Nigerian owner after direct import from Texas. Garage kept, clean service history at authorized dealership.",
    status: "In Review"
  });

  // Seed sample car finder request
  await db.insert(carFindRequests).values({
    fullName: "Emeka Okonkwo",
    phone: "+234 802 999 1122",
    email: "emeka.o@fintechcap.ng",
    desiredBrand: "Rolls-Royce",
    desiredModel: "Cullinan Black Badge",
    yearPreference: "2022 - 2024",
    budget: "₦650,000,000",
    notes: "Prefer low mileage under 15,000km, black on black or orange interior.",
    status: "Sourcing"
  });

  console.log("Database successfully seeded!");
}
