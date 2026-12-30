# Smart Home IoT Telemetry: MongoDB Data Model

Assignment 3, "Data Modeling: How to Think in Documents", for the course Advanced Databases (NoSQL).

**Team:** Alnur Kulan, Serikbay Dauren
**Group:** SE-2524
**Topic:** 5. Smart home IoT telemetry

## About the project

People put sensors and smart plugs in their rooms and use a mobile app to see what happens at home. Every device sends one value per minute. If a value is outside the limits, the system creates an alert.

This repository contains the data model of the system: diagrams, sample documents and queries. The full explanation is in the PDF report.

## Repository structure

```text
data/samples/        one sample document for each collection
docs/a3/erd.png      Entity-Relationship Diagram
docs/a3/crd.png      Collection Relationship Diagram
docs/a3/*.drawio     source files of the diagrams (open in draw.io)
docs/a3/queries.js   queries for the most important operations
```

## Entities

The system has six entities: User, Home, Room, Device, Reading and Alert.

![Entity-Relationship Diagram](docs/a3/erd.png)

## Collections

Six entities became five collections. Rooms are embedded in homes.

| Collection | What it stores | Main decision |
|---|---|---|
| `users` | profile and list of homes | references homes with `homeIds` (M:N) |
| `homes` | address and rooms | rooms are embedded, at most 20 |
| `devices` | sensor or plug, limits, last value | references its home, keeps a copy of the room name |
| `readings` | values of one device for one hour | one document has at most 60 values |
| `alerts` | values outside the limits | references its home, keeps a copy of the device name |

![Collection Relationship Diagram](docs/a3/crd.png)

## Design patterns

- **Bucket:** one document in `readings` holds one hour of values, not one value. A 24-hour chart reads about 24 documents instead of 1,440.
- **Computed:** `count`, `sum`, `min` and `max` are saved in each bucket, so averages do not need all values.
- **Extended Reference:** an alert has a copy of the device and room names, so the alert list does not need `$lookup`.

## How to run the queries

You need MongoDB, `mongosh` and MongoDB Database Tools. Run these commands in the root folder of the repository.

1. Import the sample documents:

```bash
mongoimport --db smart_home --collection users --file data/samples/users.json
mongoimport --db smart_home --collection homes --file data/samples/homes.json
mongoimport --db smart_home --collection devices --file data/samples/devices.json
mongoimport --db smart_home --collection readings --file data/samples/readings.json
mongoimport --db smart_home --collection alerts --file data/samples/alerts.json
```

2. Open the database:

```bash
mongosh smart_home
```

3. Copy the queries from [docs/a3/queries.js](docs/a3/queries.js) one by one.

The sample documents already show the state after operations 1 and 3. If you run these operations again, you will see a second value for minute 2 and a second alert.

## AI usage

We used Claude (Anthropic) to help prepare the draft of the report, the diagrams, the sample documents, the queries and this README. Details are in the "AI usage" section of the report.
