# Personal Portfolio Management API

## Student

- Name: **[Enter your full name]**
- Group: **[Enter your group]**

## Objective

Build a modular Express.js backend for managing portfolio profiles. The API supports creating, reading, updating and deleting profiles, including their professional skills. No frontend is required.

## 1. Project setup

Install Node.js 20 or newer, then run the following commands from the project directory.

```bash
npm ci
npm start
```

The server listens on `http://localhost:3000`. To reproduce the initial setup, the project was initialized with `npm init -y` and Express was installed with `npm install express`.

## 2. Application structure

```text
app.js                        Express application and middleware setup
models/profileModel.js        In-memory profile storage
controllers/profileController.js
routes/profileRoutes.js       Modular Express router
middleware/validateProfile.js Required field validation
middleware/errors.js          JSON error responses
postman/                      Importable Postman collection
tests/                        Node.js integration test
scripts/                      Collection runner and report image generator
docs/                         Test results and report images
```

The router maps HTTP methods and paths to controller functions. The controller calls the model and returns the appropriate response. The model stores profiles in an array. Data resets when the server restarts. The application registers JSON parsing, routes, a 404 handler and a centralized error handler in that order.

## 3. API endpoints

| Method | Endpoint | Success | Description |
|---|---|---|---|
| GET | /api/profiles | 200 | List profiles |
| GET | /api/profiles/:id | 200 | Get one profile |
| POST | /api/profiles | 201 | Create a profile |
| PUT | /api/profiles/:id | 200 | Replace a profile |
| DELETE | /api/profiles/:id | 200 | Delete a profile |

Example JSON for POST and PUT

```json
{
  "name": "Dana Ali",
  "email": "dana@example.com",
  "title": "Product Designer",
  "biography": "Designs accessible digital products.",
  "skills": ["Figma", "Prototyping"]
}
```

The server assigns the ID. Name, email, title and biography are required. Skills is an optional array of nonempty strings. PUT requires the full set of required fields. Invalid input and malformed JSON return 400. Missing profiles and unknown routes return 404. Unexpected errors return 500 with a JSON message.

## 4. Testing with Postman

Start the server with `npm start`. Import `postman/Portfolio.postman_collection.json` into Postman and run the collection in order. The create request stores the new ID as a collection variable for later requests.

Alternatively, stop the server and run `npm run postman`. This starts the server, runs the same Postman collection through Newman, saves the results to `docs/postman-results.json` and stops the server. The recorded run completed 9 requests and 18 assertions with no failures. The images below are generated reports of that actual Newman run. They are not screenshots of the Postman desktop interface. For submission, capture desktop screenshots in Postman if the instructor requires that interface.

### 4.1 List profiles

![List profiles](docs/screenshots/01.png)

### 4.2 Create profile

![Create profile](docs/screenshots/02.png)

### 4.3 Get created profile

![Get created profile](docs/screenshots/03.png)

### 4.4 Update profile

![Update profile](docs/screenshots/04.png)

### 4.5 Reject missing fields

![Reject missing fields](docs/screenshots/05.png)

### 4.6 Reject malformed JSON

![Reject malformed JSON](docs/screenshots/06.png)

### 4.7 Delete profile

![Delete profile](docs/screenshots/07.png)

### 4.8 Get deleted profile

![Get deleted profile](docs/screenshots/08.png)

### 4.9 Unknown route

![Unknown route](docs/screenshots/09.png)

On Windows, run `powershell -ExecutionPolicy Bypass -File scripts/render-results.ps1` to regenerate the report images from the saved results. Run `npm test` for the independent Node.js integration test.

## 5. Work summary

The project was built by separating storage, request handling and routing. Validation was added before create and update operations. The collection exercises the full profile lifecycle and checks invalid input and missing resources. In-memory storage keeps the example simple and means data is lost on restart.

## 6. Defense preparation

- Explain how `express.json()` makes the request body available as `req.body`.
- Trace a POST request through the router, validation middleware, controller and model.
- Explain why the error handler has four parameters and is registered after the routes.
- Demonstrate a change to a route or validation rule and rerun the relevant request.