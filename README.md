# Cloud Kitchen API

A serverless REST API for a cloud kitchen / fine dining customer management system, built on **Azure Functions** with **Azure Cosmos DB** for data persistence and **Firebase Admin SDK** for authentication.

## Table of Contents

- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Configuration](#configuration)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Data Models](#data-models)
- [Code Review & Known Issues](#code-review--known-issues)
- [Contributing](#contributing)

## Architecture

```
Client (Mobile/Web)
    │
    │  Firebase ID Token + Request Body
    ▼
Azure Functions (HTTP Trigger)
    │
    ├── Firebase Admin Auth ── verifies ID token
    │
    ├── Application Insights ── logging & monitoring
    │
    └── Cosmos DB Client ── CRUD operations
            │
            ▼
      Azure Cosmos DB
```

The API follows a serverless architecture using Azure Functions v3 runtime. Each function is an HTTP-triggered endpoint that:

1. Logs the incoming request via Application Insights.
2. Validates the request body.
3. Verifies the caller's Firebase ID token.
4. Performs database operations against Azure Cosmos DB.
5. Returns a structured JSON response.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Azure Functions v3** | Serverless compute / HTTP API hosting |
| **Azure Cosmos DB** (`@azure/cosmos`) | NoSQL document database |
| **Firebase Admin SDK** (`firebase-admin`) | Authentication & ID token verification |
| **Application Insights** (`applicationinsights`) | Request/response logging & monitoring |
| **Node.js** | Runtime (JavaScript) |

## Project Structure

```
.
├── auth/
│   └── FirebaseAdminAuth.js      # Firebase token verification & error handling
├── cosmosDB/
│   ├── CosmosDBClient.js          # Cosmos DB client & container connection
│   └── databaseContext.js         # Database & container auto-creation
├── customers/
│   ├── dao/
│   │   └── CustomerDao.js         # Data access object for customer CRUD
│   └── models/
│       ├── Address.js             # Address sub-model
│       ├── Customer.js            # Customer model schema
│       ├── LatLong.js             # Latitude/Longitude sub-model
│       └── dao/
│           └── CustomerDao.js     # (Duplicate) CustomerDao — see Known Issues
├── RegisterUser/
│   ├── function.json              # Azure Function binding config (POST /register)
│   └── index.js                   # Register user handler
├── utils/
│   ├── Logger.js                  # Application Insights logger
│   └── Responses.js               # Standardized HTTP response helpers
├── config.js                      # Cosmos DB connection config (endpoint, key, DB ID)
├── host.json                      # Azure Functions host configuration
├── proxies.json                   # Azure Functions proxies (empty)
├── package.json                   # Node.js dependencies & scripts
└── .vscode/                       # VS Code Azure Functions tooling config
```

## Prerequisites

- **Node.js** (v10+ recommended for Azure Functions v3)
- **Azure Functions Core Tools** v3 — [Install guide](https://docs.microsoft.com/en-us/azure/azure-functions/functions-run-local)
- **Azure Cosmos DB** account (or the [Cosmos DB Emulator](https://docs.microsoft.com/en-us/azure/cosmos-db/local-emulator))
- **Firebase project** with Authentication enabled and a service account key JSON file

## Configuration

### 1. Cosmos DB

Edit `config.js` with your Cosmos DB credentials:

```js
const config = {
  endpoint: "https://<your-account>.documents.azure.com:443/",
  key: "<your-cosmos-db-primary-key>",
  databaseId: "<your-database-name>",
  partitionKey: { kind: "Hash", paths: ["/<partition-key-path>"] }
};
```

### 2. Firebase Admin SDK

Place your Firebase service account key JSON file in the project root. The file is referenced in `auth/FirebaseAdminAuth.js` as:

```js
var serviceAccount = require("../ihcl-fine-dining-firebase-adminsdk-b31x5-9eb945dd67.json");
```

> **Security Note:** Never commit this file to version control. Ensure it is listed in `.gitignore`.

### 3. Application Insights

Set the `APP_INSIGHT_INSTRUMENT_KEY` environment variable with your Application Insights instrumentation key. For local development, create a `local.settings.json`:

```json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "APP_INSIGHT_INSTRUMENT_KEY": "<your-instrumentation-key>"
  }
}
```

> `local.settings.json` is already in `.gitignore` and will not be committed.

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm start
# or directly:
func start
```

The API will be available at `http://localhost:7071/api/`.

## API Endpoints

### Register User

| Property | Value |
|---|---|
| **Method** | `POST` |
| **Route** | `/api/register` |
| **Auth Level** | `function` (requires function key or admin key) |

#### Request Body

```json
{
  "idToken": "<firebase-id-token>",
  "phone": "9876543210",
  "fname": "John",
  "lname": "Doe",
  "email": "john.doe@example.com"
}
```

| Field | Type | Required | Validation |
|---|---|---|---|
| `idToken` | string | ✅ | Must be a valid Firebase ID token |
| `phone` | string | ✅ | Exactly 10 digits; must match the Firebase user's phone (`+91` prefix assumed) |
| `fname` | string | ✅ | Non-empty |
| `lname` | string | ✅ | Non-empty |
| `email` | string | ✅ | Valid email format |

#### Responses

| Status | Description |
|---|---|
| `201` | User created successfully — returns the created customer object |
| `400` | Bad request — missing or invalid fields |
| `401` | Unauthorized — expired, revoked, or invalid Firebase ID token |

#### Example Success Response

```json
{
  "statusCode": 201,
  "message": "User created",
  "body": {
    "fname": "John",
    "lname": "Doe",
    "email": "john.doe@example.com",
    "phone": "9876543210",
    "addresses": [],
    "id": "<cosmos-generated-id>"
  }
}
```

## Data Models

### Customer

```
{
  salutation, fname, lname, email,
  countrycode, phone, fcm_uid,
  ticno, tcpno, loyalty_point,
  lastzipcode, lastpaymentinstr,
  currency, rfm, clv, nps,
  createdtimestamp,
  addresses: [Address]
}
```

### Address

```
{
  type, address, landmark,
  city, state, country, zipcode,
  lat_long: [LatLong],
  lastusedtimestamp
}
```

### LatLong

```
{
  latitude, longitude
}
```

## Code Review & Known Issues

The following observations were found during a review of the codebase:

### 🔴 Critical

1. **Duplicate `CustomerDao` file** — `CustomerDao.js` exists in two locations:
   - `customers/dao/CustomerDao.js`
   - `customers/models/dao/CustomerDao.js`

   Both files are identical. The second copy inside `models/` appears unintentional and should be removed.

2. **Broken import path in `RegisterUser/index.js`** — The handler imports:
   ```js
   const CustomerDao = require('../customers/CustomerDao');
   ```
   But no file exists at `customers/CustomerDao.js`. The actual DAO is at `customers/dao/CustomerDao.js`. This will cause a `MODULE_NOT_FOUND` runtime error. Fix:
   ```js
   const CustomerDao = require('../customers/dao/CustomerDao');
   ```

3. **Hardcoded Firebase service account path** — `auth/FirebaseAdminAuth.js` requires a specific JSON file (`ihcl-fine-dining-firebase-adminsdk-b31x5-9eb945dd67.json`) that is not present in the repository. If this file is missing at runtime, the function will crash. Consider loading credentials from environment variables or Azure Key Vault instead.

### 🟡 Moderate

4. **Shared mutable model object** — `customers/models/Customer.js` exports a single object. In `CustomerDao.createCustomer()`, properties are set directly on this shared object, meaning concurrent requests could overwrite each other's data. Each call should create a new object instead:
   ```js
   async createCustomer(body) {
     const newCustomer = {
       fname: body.fname,
       lname: body.lname,
       email: body.email,
       phone: body.phone,
       addresses: [],
     };
     const { resource } = await this.container.items.create(newCustomer);
     return resource;
   }
   ```

5. **Phone number validation is region-specific** — The `RegisterUser` handler enforces exactly 10 digits and prepends `+91` (India country code) when comparing against the Firebase user record. This is hardcoded and won't work for international numbers.

6. **Application Insights initializes at module load** — `utils/Logger.js` calls `appInsights.setup()` and `appInsights.start()` at the top level. If `APP_INSIGHT_INSTRUMENT_KEY` is not set, this may throw or produce warnings on every cold start.

### 🟢 Minor

7. **`'use-strict'` typo** — In `FirebaseAdminAuth.js`, the directive is `'use-strict'` (with a hyphen) instead of the correct `'use strict'` (with a space). The current form is a no-op string expression.

8. **No `.env` / `local.settings.json` template** — New developers have no reference for required environment variables. Consider adding a `local.settings.json.example` file.

9. **No tests** — `package.json` confirms: `"test": "echo \"No tests yet...\""`. Adding unit tests (e.g., with Jest) for the DAO, auth, and handler logic would improve reliability.

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`.
3. Commit your changes: `git commit -m 'Add my feature'`.
4. Push to the branch: `git push origin feature/my-feature`.
5. Open a Pull Request.

Please ensure:
- The Firebase service account key is **never** committed.
- `local.settings.json` remains in `.gitignore`.
- New Azure Functions include a `function.json` binding configuration.
