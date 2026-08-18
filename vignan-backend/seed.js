require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Bus = require("./models/Bus");

// Extracted exactly from "Bus and Driver Details.jpeg"
const fleetData = [
  {
    route: "VIJAYAWADA - KANKIPADU",
    busNo: "AP39VD3942",
    driver: "V.NAGESWARA RAO",
    mobile: "9177518699",
  },
  {
    route: "VIJAYAWADA - SING NAGAR",
    busNo: "AP39UH1758",
    driver: "S.VIJAYA PRASAD",
    mobile: "9505203772",
  },
  {
    route: "VIJAYAWADA - GOLLAPUDI , VARADHI",
    busNo: "AP39VD3941",
    driver: "P.SESHAGIRI",
    mobile: "9885455752",
  },
  {
    route: "GUNTUR - SVN COLONY , RING ROAD",
    busNo: "AP39WC7041",
    driver: "P.ISSAKU",
    mobile: "9502104620",
  },
  {
    route: "GUNTUR - AMARAVATHI ROAD , LAKSHMIPURAM",
    busNo: "AP39WT9058",
    driver: "M.GOPI REDDY",
    mobile: "9346729141",
  },
  {
    route: "GUNTUR - CHILLIES , REDDYPALEM ,BUS STAND",
    busNo: "AP39WG4924",
    driver: "J.NAGARAJU",
    mobile: "9347890654",
  },
  {
    route: "GUNTUR - AT AGRAHARAM , NALLACHERUVU",
    busNo: "AP39WC7039",
    driver: "K.KOTESWARAO",
    mobile: "9347343737",
  },
  {
    route: "GUNTUR - PALAKALURU , GATE ROUTE",
    busNo: "AP39VE2940",
    driver: "SK.KARIMULLA",
    mobile: "9989956118",
  },
  {
    route: "KOLAKALURU VIA OLD GUNTUR",
    busNo: "AP078TC9923",
    driver: "G.KIRAN",
    mobile: "9177693799",
  },
  {
    route: "TENALI - MONTESOORI, PARK",
    busNo: "AP39WC7024",
    driver: "B.VENKATESWARAO",
    mobile: "9989366522",
  },
  {
    route: "REPALLE , BHATTIPROLU , PONNUR",
    busNo: "AP39WC7031",
    driver: "P.SUBBARAO",
    mobile: "9550853897",
  },
  {
    route: "CHIRALA , BAPATLA , PONNUR , CHBROLU",
    busNo: "AP39WT8606",
    driver: "SUBRAMANYAM",
    mobile: "9000024284",
  },
  {
    route: "EMANI , ITHANAGAR , CHENCHUPETA",
    busNo: "AP07TC9924",
    driver: "M.APPARAO",
    mobile: "9963836218",
  },
  {
    route: "MANGALAGIRI ,PEDAVADLAPUDI , DUGGIRALA",
    busNo: "AP39VD3944",
    driver: "K.RAMIREDDY",
    mobile: "9704814839",
  },
  {
    route: "KOLLUR , PEDARAVURU , ANGALAKUDURU",
    busNo: "AP39UH2552",
    driver: "D.SATYANARAYANA",
    mobile: "9963386466",
  },
  {
    route: "CHERUKUPALLI , GOVADA , AMARTHALURU",
    busNo: "AP07TE2739",
    driver: "V.S.V.NARAYANA",
    mobile: "8142857442",
  },
  {
    route: "NARSARAOPET VIA CHILAKALURIPET",
    busNo: "AP39WC7022",
    driver: "M.ANILKUMAR",
    mobile: "6300517129",
  },
  {
    route: "SATTENAPALLI VIA PERECHARLA",
    busNo: "AP39WC7016",
    driver: "G.SANKER",
    mobile: "9849068268",
  },
  {
    route: "KOLLIPARA VIA NANDHIVELUGU",
    busNo: "AP07TM6191",
    driver: "K.ANADARAO",
    mobile: "9494311372",
  },
  {
    route: "PRATHIPADU VIA ETUKURU",
    busNo: "AP39WS9516",
    driver: "M.RAJKUMAR",
    mobile: "9553809070",
  },
  {
    route: "AMARAVATHI",
    busNo: "AP07TM6195",
    driver: "P.AKBER",
    mobile: "9704263252",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB. Wiping old data...");

    await User.deleteMany({});
    await Bus.deleteMany({});

    const defaultPassword = await bcrypt.hash("password123", 10);

    // 1. Create a Test Student Account using your Registration ID
    await User.create({
      identifier: "251FA04I95", // Your specific registration number
      password: defaultPassword,
      role: "STUDENT",
      name: "Test Student",
    });
    console.log(
      "✅ Student account created (ID: 251FA04I95, Pass: password123)",
    );

    // 2. Loop through and create Drivers and Buses
    for (const data of fleetData) {
      // Create Driver Account (Identifier = Mobile Number)
      await User.create({
        identifier: data.mobile,
        password: defaultPassword,
        role: "DRIVER",
        name: data.driver,
        assignedBus: data.busNo,
        assignedRoute: data.route,
      });

      // Create Bus Profile
      await Bus.create({
        busNumber: data.busNo,
        route: data.route,
        driverName: data.driver,
        driverMobile: data.mobile,
        status: "OFFLINE",
      });
    }

    console.log(
      `✅ Successfully seeded ${fleetData.length} buses and drivers.`,
    );
    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
}

seedDatabase();