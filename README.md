# Ethereal Pet Sitting

<p align="center">
  <img src="client/public/logo.svg" alt="Ethereal Pet Sitting logo" width="300" />
</p>

<p align="center"><strong>Thoughtful pet care, from booking to every tail wag.</strong></p>

Ethereal Pet Sitting is a full-stack web application for organizing pet care in one welcoming place. Pet owners can manage their pet profiles and explore a multi-step appointment-booking experience, while pet-care staff and business owners have dedicated dashboard experiences for managing day-to-day operations. The project is being developed as a team project for CSUS CSC 190–191.

Built for **Ethereal Pet Sitting & Care**, a local business run by veterinary assistant Angelena Chantengco. The business currently runs on text messages and handwritten records, which leads to double bookings, missed pet-care details, and unpaid visits. This app brings booking, pet records, payments, and staff management into one place.

> **Project status:** In development. Some screens and dashboard data are works in progress; see the CSC 191 planning section below for current scope.

**Live demo:** https://etherealpetsitting.onrender.com/

## At a glance

- **Book care:** Select a service, pet, sitter, and appointment time through a guided booking flow.
- **Manage pets:** View and maintain customer pet profiles and care details.
- **Support operations:** Explore customer, employee, and owner dashboard experiences, including appointment and revenue-oriented views.
- **Built as a full-stack project:** React client backed by an Express API and MongoDB.

## Screenshots & project visuals

The application includes custom branding and pet-care illustrations in [`client/public`](client/public) and [`client/src/assets`](client/src/assets). The logo above uses the existing project asset. 

| Booking flow | Customer dashboard | Owner dashboard |
| :---: | :---: | :---: |
| <img width="1886" height="1038" alt="booking-step2-date-time" src="https://github.com/user-attachments/assets/f344078f-9ca4-4f44-971d-dee70968706e" /> | <img width="2048" height="1045" alt="customer-dashboard" src="https://github.com/user-attachments/assets/863141a8-2ffe-4242-9b64-e29a66868333" /> | <img width="2048" height="1115" alt="owner-dashboard" src="https://github.com/user-attachments/assets/58469876-51fc-4f3e-a5b4-05c19055f3df" /> |

**Data model / ERD:** 
<img width="756" height="558" alt="erd" src="https://github.com/user-attachments/assets/75f89acc-bd8b-440e-a266-3177aef599f5" />
Accounts (email, bcrypt-hashed password, role) link 1:1 to PersonalInfos (name, phone) and 1:N to Sessions.

**Prototype:** 

| Home page | Pet & care details | Booking confirmed |
| :---: | :---: | :---: |
| <img width="1926" height="859" alt="home-page" src="https://github.com/user-attachments/assets/059e8783-73a4-40b5-bfdb-3d8368e0b021" /> | <img width="1406" height="1300" alt="booking-step3-pet-details" src="https://github.com/user-attachments/assets/2d388b01-7da5-4eb7-b6ae-78d54692ab88" /> | <img width="2048" height="601" alt="booking-confirmed" src="https://github.com/user-attachments/assets/210aaef0-78a4-4629-9c6c-e077c0bbe46e" /> |

## Technology

| Area | Technologies in this repository |
| :--- | :--- |
| Client | React 19, Vite, React Router |
| Server | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication support | Express sessions, bcryptjs, MongoDB-backed sessions |
| Additional server middleware | CORS, dotenv, Express rate limiting, Upstash rate limiting |
| UI utilities | lucide-react, react-datepicker, react-hot-toast, qrcode.react |

This repository does **not** currently list Tailwind CSS, PostgreSQL, JWT, or a payment provider as dependencies; they are intentionally not presented as implemented technologies.

## Notable dependencies

### Client — `client/package.json`

| Package | Role |
| :--- | :--- |
| `react`, `react-dom` | Build the user interface. |
| `vite` | Local development server and production build. |
| `react-router-dom` | Client-side application routes. |
| `lucide-react` | Interface icons. |
| `react-datepicker` | Date selection in booking experiences. |
| `react-hot-toast` | In-app feedback and notifications. |
| `qrcode.react` | QR-code rendering. |

### Server — `server/package.json`

| Package | Role |
| :--- | :--- |
| `express` | HTTP server and API routing. |
| `mongoose` | MongoDB object modeling. |
| `express-session`, `connect-mongo` | Session-based authentication support and MongoDB session storage. |
| `bcryptjs` | Password hashing support. |
| `cors` | Cross-origin request handling. |
| `dotenv` | Load environment variables. |
| `express-rate-limit`, `@upstash/ratelimit` | Request rate-limiting support. |

## Run locally

### Prerequisites

- Node.js and npm.
- A MongoDB instance available to the server.
- The repository cloned to your machine.

### Install dependencies

Install the client and server dependencies in their respective directories:

```bash
cd client
npm install

cd ../server
npm install
```

### Configure environment

Set up the environment variables required by the server’s database, session, and optional rate-limiting configuration. Set `VITE_API_URL` in the client environment if the API is not available at its default `http://localhost:5002/api` URL. The client team README notes that the variable should contain the API base URL, including `/api`.

> <Document verified server environment variable names, local MongoDB setup, and example environment files.> Never commit real credentials or secrets. Do not put secrets in `VITE_*` variables; client variables are included in browser code.

### Start the application

In one terminal, start the API:

```bash
cd server
npm run dev
```

In another terminal, start the client:

```bash
cd client
npm run dev
```

The server also provides `npm start` for starting without nodemon. See the package scripts in `client/package.json` and `server/package.json` for the commands available in this checkout.

## Developer instructions

1. Create a feature branch before making a change; use your team’s agreed branch and pull-request conventions.
2. Install dependencies separately in `client` and `server` when their package manifests change.
3. Keep client changes in `client/` and API, database configuration, models, and routes in `server/`.
4. Keep credentials in local environment configuration; do not commit `.env` files or expose secrets through client-side variables.
5. Before opening a pull request, run the relevant client checks and verify the affected user flow locally.
6. <Add team-specific naming conventions, review requirements, branch policy, JIRA issue-linking guidance, and troubleshooting instructions.>

## Testing & quality checks

The client package currently provides a production build and ESLint script:

```bash
cd client
npm run lint
npm run build
```

The server package currently defines `start` and `dev` scripts; a dedicated automated test script is not listed in `server/package.json` at this time.

> <Document the test strategy, test framework and commands, test-data setup, coverage expectations, acceptance tests, CI status, and covered critical user flows.>

## Deployment

The application is hosted on [Render](https://render.com). The frontend is available at [https://etherealpetsitting-frontend.onrender.com/login](https://etherealpetsitting-frontend.onrender.com/login), and the backend is available at [https://etherealpetsitting-backend.onrender.com](https://etherealpetsitting-backend.onrender.com).

The client README documents a Vite production build (`npm run build`) that outputs to `client/dist`. Configure the frontend service to serve that directory, set the client’s `VITE_API_URL` to the deployed backend API base URL (including `/api`), and provide a single-page-app fallback to `index.html` for client-side routes. Configure the server’s `CLIENT_ORIGIN` to `https://etherealpetsitting-frontend.onrender.com`, and keep production environment variables securely configured.

## CSC 191 roadmap & JIRA milestones

<Use the JIRA backlog to add prioritized CSC 191 user stories, estimates, dependencies, and target dates from the course calendar.>

| Milestone | JIRA epics / user stories | Backlog estimate | Target date / sprint | Completion evidence |
| :--- | :--- | :--- | :--- | :--- |
| When a user logs in the system should only give access to that specific person and role's dashboard so that protected information remains secured. | DT-98 | <Add backlog estimate> | Sprint 6 | <Add completion evidence> |
| The customer can create and edit pet profiles that will be saved in the database and can be seen by the employees and owner. | DT-19 | <Add backlog estimate> | Sprint 6 | <Add completion evidence> |
| The notification system should be set up where when an important event occurs the user should receive a notification to stay informed | DT-95 | <Add backlog estimate> | Sprint 7 | <Add completion evidence> |
| The payment process system should be set up to allow for customers to make payments on the website when booking or paying for appointments, the payment system should be safe and secure where customers information can't be saved or stolen | DT-24 | <Add backlog estimate> | Sprint 8 | <Add completion evidence> |
| The appointment booking process should be fully functional and working where customers can book appointments for their pets | DT-93 | <Add backlog estimate> | Sprint 8 | <Add completion evidence> |
| The calendar should show the user upcoming appointments, with customers seeing their own appointments and with employees and the owner seeing all appointments that have been booked on the calendar with the included information about which pet it is and the instructions given by the customer. The calendar should update whenever a new appointment is added to show the new appointment on the calendar. | DT-101 | <Add backlog estimate> | Sprint 7 | <Add completion evidence> |

## Project planning

- **Project board:** https://csus-team-oqs6qem7.atlassian.net/jira/software/projects/DT/boards/1/backlog
- Team name: Dino Nugget  
- Product owner name: Angelena Chantengco
- Team members: Nitin Kowdle, Sha Viseth, Tony Tan, Dua Qamar, Simran Sandhu, Sankhya Bhatt
- **Risks, assumptions, and known limitations:** A risk is that the project will be developed until May 14, 2027. With development stopping after that date regardless of the state of the project so their is no guarantee that the project will be finished by that date and the project will be delivered as-is with no guarantees. Some assumptions are that the developers should not incur any fees or costs during development and any fees or costs during development are the responsibility of the product owner to pay. The product will be developed to run using cloud computing and any costs involved with that software are the responsibility of the product owner. Once the project is completed and delivered, neither team Dino Nugget or any representative of CSUS will be obligated to provide software maintenance or additional support. It is up to the discretion of the Developers to provide additional support.

## Contributing

Contributions are welcome from project team members through the team’s agreed branch and pull-request process. Describe the change, link the relevant JIRA story when available, and include verification steps and screenshots for user-interface changes.

## License

<Confirm and add the project license>
