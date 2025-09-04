# promptopia
ai prompts utopia
Promptopia

Promptopia is a modern web application built with Next.js 15, MongoDB, and NextAuth.js that allows users to create, edit, delete, and view prompts. The app includes user authentication and a profile page to manage prompts.

Features:

* User authentication with NextAuth.js
* Create, read, update, and delete prompts
* View all prompts or filter by user
* Copy prompts to clipboard
* Responsive and clean UI

Technologies Used:

* Next.js 15 (App Router)
* React
* NextAuth.js (Authentication)
* MongoDB (Database)
* Mongoose (ODM)
* Tailwind CSS (Styling)
* JavaScript (ES6+)

Installation:

1. Clone the repository:
   git clone [https://github.com/your-username/promptopia.git](https://github.com/your-username/promptopia.git)
   cd promptopia

2. Install dependencies:
   npm install

3. Create a .env file in the root directory and add your environment variables:
   MONGODB\_URI=your\_mongodb\_connection\_string
   NEXTAUTH\_SECRET=your\_nextauth\_secret
   NEXTAUTH\_URL=[http://localhost:3000](http://localhost:3000)

4. Run the development server:
   npm run dev
   Open [http://localhost:3000](http://localhost:3000) in your browser.

API Routes:

* GET /api/prompt - Get all prompts
* POST /api/prompt/new - Create a new prompt
* GET /api/prompt/\[id] - Get a single prompt by ID
* PATCH /api/prompt/\[id] - Update a prompt by ID
* DELETE /api/prompt/\[id] - Delete a prompt by ID
* GET /api/users/\[id]/posts - Get prompts of a specific user

Folder Structure:
/app
/api
/auth
/prompt
/users
/components
Form.js
Nav.js
Profile.js
PromptCard.js
/styles
globals.css
page.js

Usage:

* Sign up or login using your account.
* Create new prompts via the “Create Prompt” page.
* Edit or delete your prompts from your profile.
* Click on a prompt tag to filter similar prompts.

Notes:

* Ensure MongoDB is running and the connection string is correct.
* App uses App Router pattern in Next.js 15.
* Authentication state is managed using NextAuth.js.

License:
MIT License
