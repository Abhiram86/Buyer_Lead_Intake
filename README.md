# Buyer Lead Intake

This is a Next.js application for managing buyer leads. It uses a Neon database with Drizzle ORM.

## Setup

To run this project locally, follow these steps: 0. **Clone the repository:**
`bash
    git clone https://github.com/Abhiram86/Buyer_Lead_Intake.git
    cd Buyer_Lead_Intake
    `

1.  **Install dependencies:**

    ```bash
    pnpm install
    ```

2.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add the following environment variables:

    ```
    DATABASE_URL="your_neon_database_connection_string"
    JWT_SECRET="your_jwt_secret"
    ```

    Replace `"your_neon_database_connection_string"` with your actual Neon database connection string and `"your_jwt_secret"` with a secret for signing JWTs.

3.  **Run database migrations:**

    ```bash
    pnpm drizzle-kit generate
    pnpm drizzle-kit migrate
    pnpm drizzle-kit push
    ```

4.  **Run the development server:**
    ```bash
    pnpm dev
    ```
    The application will be available at `http://localhost:3000`.

## Design Notes

### Validation

- **Client-side validation:** The project uses `zod` for schema-based validation on the client side. This is integrated with `react-hook-form` majorly in the following components:
  - `src/app/(auth)/login/page.tsx`
  - `src/app/(auth)/register/page.tsx`
  - `src/components/Buyers/BuyerForm.tsx`

### SSR vs. Client

The application utilizes Next.js App Router. Pages are primarily Server-Side Rendered (SSR) for fast initial load times, while interactive components and forms are client-side rendered using the `"use client"` directive.

### Ownership Enforcement

- **Authentication:** User authentication is handled using JWTs, which are stored in an http-only cookie.
- **Authorization:** Ownership is enforced on the server-side within the API routes.
  - The `getUserIdFromToken` function in `src/lib/auth.ts` retrieves the user's ID from the JWT.
  - In `src/app/api/buyers/[id]/route.ts`, the `PUT` and `DELETE` handlers compare the user's ID with the `ownerId` of the buyer resource to ensure that users can only modify or delete their own data.
  - **Note:** The `GET` endpoint in `src/app/api/buyers/[id]/route.ts` currently does not enforce ownership, which may be a potential security concern.

## What's done

- **Authentication:** User authentication is implemented using JWTs, which are stored in an http-only cookie.
- **Authorization:** Ownership is enforced on the server-side within the API routes.
- **Create Lead:** The `POST` endpoint in `src/app/api/buyers/new/route.ts` creates a new buyer lead.
- **List and Search:** The `GET` endpoint in `src/app/api/buyers/route.ts` allows for listing and searching buyer leads.
- **View and Update and Delete:** The `GET` endpoint in `src/app/api/buyers/[id]/route.ts` allows for viewing, updating and deleting a specific buyer lead.
- **Import and Export:** CSV imports and exports are implemented using `papaparse`.
- **Validating CSV Import:** The project uses `zod` for schema-based validation on the client side for CSV imports.

## What's not done (Mainly due to time constraints):

- **Pagination:** Pagination is not implemented yet.
- **Rate Limiting:** Rate limiting is not implemented yet.
- **Debouncing:** Debouncing is not implemented yet.
- **Testing:** Testing is not implemented yet.
