// Assignment 3. Smart home. Queries for the most important operations.
// Open mongosh, write: use smart_home   and then copy the queries one by one.

const homeId = ObjectId("676d1a0000000000000000b1");
const deviceId = ObjectId("676d1a0000000000000000d1");

// Operation 1: save a reading (27.3 C at 10:02)
// Step A: add the value to the bucket of this hour
db.readings.updateOne(
  { deviceId: deviceId, hour: ISODate("2026-12-26T10:00:00Z") },
  {
    $push: { values: { minute: 2, value: 27.3 } },
    $inc: { count: 1, sum: 27.3 },
    $min: { min: 27.3 },
    $max: { max: 27.3 }
  },
  { upsert: true }
);

// Step B: save the last value in the device
db.devices.updateOne(
  { _id: deviceId },
  { $set: { lastReading: { value: 27.3, time: ISODate("2026-12-26T10:02:00Z") } } }
);

// Operation 2: show the home dashboard
db.devices.find(
  { homeId: homeId },
  { name: 1, type: 1, unit: 1, status: 1, "room.name": 1, lastReading: 1 }
);

// Operation 3: create an alert
db.alerts.insertOne(
  {
    homeId: homeId,
    device: { _id: deviceId, name: "Bedroom thermometer", roomName: "Bedroom" },
    type: "too_high",
    value: 27.3,
    status: "open",
    createdAt: ISODate("2026-12-26T10:02:00Z"),
    resolvedAt: null
  },
  { writeConcern: { w: "majority" } }
);

// Operation 4: chart of one device for the last 24 hours
db.readings.find(
  { deviceId: deviceId, hour: { $gte: ISODate("2026-12-25T10:00:00Z") } }
).sort({ hour: 1 });
