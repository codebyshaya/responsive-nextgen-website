

FurEver Care
Professional Project Report
They Deserve Forever Love

A responsive client-side pet-care portal for Pet Owners, Veterinarians, and Animal Shelters
August 2026


Table of Contents
1. Project Overview
2. Problem Definition
3. Proposed Solution
4. Main Objectives
5. Technologies Used
6. System Features
7. User Categories and Navigation
8. Pet Owner Portal
9. Veterinarian Portal
10. Animal Shelter Portal
11. General Pages
12. Data and Client-Side Storage
13. Search, Filtering and Dynamic Rendering
14. User Interface and Responsive Design
15. Accessibility and Interaction
16. Project Folder Structure
17. Installation and Execution
18. Testing and Test Scenarios
19. Assumptions
20. Limitations and Intentional Non-Functionality
21. Browser and Runtime Requirements
22. Conclusion


1. Project Overview
FurEver Care is a multi-page, client-side pet-care website developed with standard HTML5, CSS3 and JavaScript. The application brings together three primary user experiences: Pet Owner, Veterinarian and Animal Shelter. The supplied source archive contains separate HTML pages, shared CSS, role-specific stylesheets, JavaScript modules and JSON data files.
The application uses browser-side storage and static JSON rather than a traditional backend. User names, selected roles and profile information are maintained in sessionStorage, while the visitor counter uses localStorage. Dynamic datasets are loaded with the Fetch API from JSON files packaged with the project.
2. Problem Definition
Pet-care information and services are often scattered across different websites. A user may need separate resources for pet profiles, products, veterinary information, emergency contacts and adoption opportunities. FurEver Care addresses this fragmentation by placing common pet-care resources and role-specific portals behind a single visual identity.
For the project scope represented in the supplied code, the objective is not to provide a production transaction system; instead, it demonstrates a complete front-end experience with forms, filtering, dynamic content, responsive layouts and client-side interaction.
3. Proposed Solution
The proposed solution is a responsive web portal with a shared navigation system and three role-based destinations. The landing interaction collects a user's name and role, validates both values, stores them in sessionStorage and routes the user to the corresponding portal.
Role	Destination	Primary Purpose
Pet Owner	pages/pet-owner.html	Pet profile, care resources, products and emergency information
Veterinarian	pages/veterinarian.html	Professional profile, appointment slots and medical cases
Animal Shelter	pages/shelter.html	Adoptable pets, success stories, events and shelter contact

4. Main Objectives
Provide a polished and responsive front-end for pet-care activities.
Separate functionality into Pet Owner, Veterinarian and Animal Shelter experiences.
Use reusable global styling, navigation, ticker, clock and interaction patterns.
Load structured content from JSON files without requiring a database.
Provide searchable and filterable product and adoption-pet collections.
Support client-side profile forms using browser session storage.
Provide useful static resources such as emergency contacts, medical cases and adoption information.
Demonstrate modern front-end practices including lazy-loaded images, responsive grids, transitions and keyboard interaction.
5. Technologies Used
Technology	Use in Project
HTML5	Page structure, forms, semantic content and multi-page navigation
CSS3	Responsive layout, design tokens, cards, animations, navigation and role-specific styling
JavaScript (ES6+)	DOM interaction, validation, storage, filtering, Fetch API and dynamic rendering
JSON	Static datasets for products, pets, events, stories, appointments, vets, medical cases and emergency contacts
sessionStorage	Temporary storage for name, role, pet profile and veterinarian profile
localStorage	Persistent browser-side visitor counter value
Fetch API	Loading JSON datasets from the local project
HTML5 Geolocation API	Obtaining approximate browser location for the ticker
Nominatim / OpenStreetMap	Reverse-geocoding the browser coordinates into a readable location
Google Fonts	Fredoka and Manrope typography imported by the shared stylesheet
External image services	Unsplash and Pinterest-hosted images used by several cards

6. System Features
Role selection and validation on the landing experience.
Personalized user-name display across portal pages.
Live digital clock updated every second.
Scrolling information ticker with location and visitor information.
Browser geolocation with reverse geocoding and graceful error states.
Responsive hamburger navigation for smaller screens.
IntersectionObserver-based fade-in animations.
Pet profile creation and editing through session storage.
Product search, category filtering and price sorting.
Emergency contact display for pet owners.
Veterinarian profile creation and display.
Appointment slot listing with available/booked status.
Medical case listing with diagnosis, treatment, status and veterinarian information.
Adoptable pet gallery with search and multiple filters.
Adoption success stories and upcoming events.
Contact and feedback pages with forms and informational content.
Accessible role-card keyboard interaction and ARIA state updates.
7. User Categories and Navigation
The landing-page JavaScript defines three role values: pet-owner, veterinarian and animal-shelter. After validation, the application writes furever_first_name and furever_role to sessionStorage and redirects to the corresponding HTML page.
Category	Main Sections
Pet Owner	Pet Profile; Feeding Guide; Grooming Guides; Health Tips; Exercise & Activity; Vaccination Schedule; Parasite Prevention; Training Tips; Products; Emergency Contacts
Veterinarian	Veterinarian Profile; Appointment Slots; Pet Medical Histories
Animal Shelter	Adoptable Pets; Adoption Success Stories; Upcoming Events; Shelter Contact

8. Pet Owner Portal
The Pet Owner portal is implemented in pages/pet-owner.html and js/pet-owner.js. The profile form captures pet name, species, breed, age, vaccination information and other information. On submission, the data is serialized into sessionStorage and a profile presentation is rendered without a server request.
The portal also loads product data and emergency contacts dynamically. Products are rendered as cards containing an image, category, description, price and a Buy Now control. The current implementation intentionally treats Buy Now as a display interaction and does not implement a cart or payment workflow.
Care sections presented in the HTML include feeding guides for puppies, adult dogs and cats; grooming guidance for brushing, bathing and nail care; health content covering oral care, weight management and common conditions; exercise and activity; vaccination and parasite prevention; and training topics such as basic commands, leash training, socialization and crate training.
9. Veterinarian Portal
The Veterinarian portal is implemented in pages/veterinarian.html and js/veterinarian.js. A professional profile form captures name, specialization and contact information. Saved profile data is stored in sessionStorage and can be displayed or edited.
The supplied appointment dataset contains 12 slots: 7 marked available and 5 marked booked. The page presents these as appointment-slot cards; the supplied code does not implement actual appointment creation or booking.
The medical-case dataset contains 5 cases. Each case includes identifiers and clinical summary fields such as pet name, species, breed, age, owner, diagnosis, treatment, status, date and veterinarian.
10. Animal Shelter Portal
The Animal Shelter portal is implemented in pages/shelter.html and js/shelter.js. The page dynamically loads adoptable pets, success stories and events from JSON files.
The supplied data contains 8 adoptable pets, 4 adoption success stories and 5 events. The pet gallery supports text search plus type, age, breed and location filters. Matching cards provide Adopt Me and Contact links to the contact page.
Success stories present a pet, adopter, image, date and narrative. Event cards provide event name, date, location, description, type and image.
11. General Pages
Page	Purpose
About Us	Mission, values, team information and introductory project content
Contact Us	Address, phone, email, business hours, team information and contact-oriented content
Feedback	Name, email and subject inputs plus feedback presentation and FAQ content

The supplied ZIP archive contains the supporting pages listed above and the portal pages. The archive does not contain a root index.html file, although landing.js is present and clearly expects a landing page with name input, role cards and a continue button. This should be treated as a packaging gap in the supplied archive rather than silently assumed to be complete.
12. Data and Client-Side Storage
Dataset	Records	Used By
products.json	11	Pet Owner product showcase
pets.json	8	Animal Shelter adoption gallery
stories.json	4	Animal Shelter success stories
events.json	5	Animal Shelter events
medical-cases.json	5	Veterinarian medical histories
vets.json	3	Veterinarian information
appointments.json	12	Veterinarian appointment slots
emergency.json	5	Pet Owner emergency contacts

The global JavaScript object FurEverApp reads the first name and role from sessionStorage. Pet-owner.js stores furever_pet_data and furever_pet_name. Veterinarian.js stores furever_vet_data. The visitor counter uses localStorage under the furever_visitors key and uses sessionStorage to avoid counting the same browser session more than once.
13. Search, Filtering and Dynamic Rendering
Dynamic content is loaded with fetch() and transformed into HTML card structures. The Pet Owner product module supports text search, category filtering and price sorting. The Shelter module supports text search and four filters: type, age, breed and location.
The implementation performs filtering in the browser against already-loaded arrays. This keeps the interaction lightweight and avoids a server-side query layer for the current project scope.
14. User Interface and Responsive Design
The shared stylesheet defines a rose/pink visual system with CSS custom properties for colors, typography, spacing, radii, shadows and transitions. The main container is capped at 1200px and the system provides two-, three- and four-column grid utilities.
The navigation is sticky and uses a translucent white background with backdrop blur. A hamburger menu and overlay are enabled for smaller layouts. Buttons use rounded pill styling, while content is organized through cards, badges, section headings and responsive grids.
The design uses Fredoka as the primary display/body family in the supplied CSS and imports Manrope as an additional font resource.
15. Accessibility and Interaction
Role cards expose aria-checked state and support Enter/Space keyboard activation.
Form controls use labels and required attributes where appropriate.
Images use alt text and several dynamically loaded images use loading='lazy'.
Visible focus styling is provided for inputs and selects.
The mobile navigation uses an overlay and manages body scrolling while open.
The live clock is updated through JavaScript without requiring page refresh.
16. Project Folder Structure
css/style.css — shared design system and global layout.
css/pet-owner.css — Pet Owner-specific styling.
css/shelter.css — Animal Shelter-specific styling.
css/vet.css — Veterinarian-specific styling.
js/app.js — global clock, geolocation, ticker, visitor counter, navbar and shared behavior.
js/landing.js — landing-page role selection, validation and feature carousel.
js/pet-owner.js — pet profile, products and emergency content.
js/shelter.js — pets, stories and events loading/filtering.
js/veterinarian.js — vet profile, appointment slots and medical cases.
js/pinterest-images.js — image-related helper/module included in the archive.
js/data/*.json — static application datasets.

pages/*.html — About, Contact, Feedback and three role portals.

images/icons.svg — shared SVG icon resource.

17. Installation and Execution
The supplied archive is a static website. Because its JavaScript modules use fetch() to read JSON files, it is best served through a local web server rather than opened directly from the file:// protocol.
Extract the ZIP archive into a project folder.
Open the folder in a code editor.
Start a local static server from the project root. For example, a VS Code Live Server extension can serve the project.
Open the served landing page in a modern browser.
Verify that the role links resolve to pages/pet-owner.html, pages/veterinarian.html and pages/shelter.html.
A root index.html is expected by landing.js but is absent from the supplied ZIP. Therefore, a complete run requires restoring/providing that landing page or adjusting the entry route before deployment.
18. Testing and Test Scenarios
Test Area	Input / Action	Expected Result
Role validation	Continue with empty name	Validation message is displayed
Role validation	Name entered but no role	Role-selection validation is displayed
Role navigation	Select Pet Owner	Redirect to pages/pet-owner.html
Pet profile	Submit valid pet name/species/breed/age	Profile is saved in sessionStorage and displayed
Products	Enter a search term	Matching products are rendered
Products	Change category/sort	Visible product order/filter changes
Shelter	Search/filter pets	Only matching pet cards remain
Veterinarian	Submit profile	Saved professional profile is displayed
Appointments	Open appointment section	Available/booked slot cards are displayed
Medical cases	Open medical history	Case cards show diagnosis/treatment/status data
Feedback	Open feedback page	Feedback form and FAQ content are available
Responsive UI	Resize to mobile width	Navigation switches to hamburger interaction

These are code-derived functional checks based on the controls and event handlers present in the supplied files. They are not a claim of automated test execution.
19. Assumptions
The application is intended as a front-end demonstration rather than a production service.
JSON files are treated as static application data.
Profile information is temporary and browser-session based.
Appointment information is informational; no booking transaction is implemented.
Product Buy Now is a display interaction; no payment or cart exists.
External image, font and reverse-geocoding resources may require an internet connection.
Contact details in the supplied pages use demonstration-style information, including 555 phone prefixes.
20. Limitations and Intentional Non-Functionality
Feature	Current Status
Backend / database	Not implemented
Product purchasing	Display only; no cart/payment
Appointment booking	Display only; no create/cancel workflow
Pet adoption transaction	Contact-page navigation rather than online application
Profile persistence	Session storage only
Analytics	Visitor counter is browser-side, not a real analytics service
Root landing page	Expected by landing.js but absent from supplied ZIP
External resources	Images/fonts/geocoding may depend on internet availability

21. Browser and Runtime Requirements
The code targets modern browsers supporting HTML5, CSS Grid/Flexbox, ES6+ JavaScript, Fetch API, sessionStorage/localStorage, IntersectionObserver and Geolocation. A local HTTP server is recommended so JSON fetch requests operate correctly.
Requirement	Recommendation
Browser	Current Chrome, Edge, Firefox or Safari
JavaScript	Enabled
Storage	sessionStorage and localStorage enabled
Network	Recommended for external images, fonts and geolocation reverse lookup
Serving method	Local HTTP server / static hosting

22. Conclusion
FurEver Care demonstrates a complete front-end pet-care portal with three role-specific experiences and a consistent visual design. The supplied source code shows meaningful client-side functionality rather than a static mock-up: user state is maintained during a session, JSON data is fetched and rendered dynamically, filtering is interactive, forms update profile views, and global UI behaviors provide a polished experience.
The project is especially suitable as an academic front-end project because its structure clearly separates global styles, role-specific styles, JavaScript behavior and data. For production deployment, the next major stage would be adding a backend, authentication, persistent database storage, real appointment/adoption workflows, secure form processing and transaction handling.



FurEver Care demonstrates a complete front-end pet-care portal with three role-specific experiences and a consistent visual design. The supplied source code shows meaningful client-side functionality rather than a static mock-up: user state is maintained during a session, JSON data is fetched and rendered dynamically, filtering is interactive, forms update profile views, and global UI behaviors provide a polished experience.
The project is especially suitable as an academic front-end project because its structure clearly separates global styles, role-specific styles, JavaScript behavior and data. For production deployment, the next major stage would be adding a backend, authentication, persistent database storage, real appointment/adoption workflows, secure form processing and transaction handling.
