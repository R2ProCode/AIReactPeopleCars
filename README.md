# Motorfolio

A people and vehicle directory built with ASP.NET Core, Entity Framework Core, SQL Server, React, and Vite.

## Features

- Add people with a first name, last name, and age.
- Search the people directory and clear the search.
- View each person's car count and add cars with a make, model, and year.
- Review and search a person's cars by make, model, or year.
- Delete all of a person's cars after a Yes/No confirmation.

## Project structure

| Project | Purpose |
| --- | --- |
| `AIReactPeopleCars.Data` | EF Core context, entities, repositories, and migrations |
| `AIReactPeopleCars.Web` | ASP.NET Core API and development launcher |
| `AIReactPeopleCars.Web/ClientApp` | React application and Vite configuration |

## Prerequisites

- .NET 10 SDK
- Node.js and npm
- SQL Server or SQL Server Express
- EF Core CLI (`dotnet ef`)

## Getting started

1. Clone the repository and open a terminal in the repository root.
2. Install the frontend dependencies.

   ```powershell
   Set-Location AIReactPeopleCars.Web/ClientApp
   npm ci
   Set-Location ../../AIReactPeopleCars.Data
   ```

3. Ensure the existing `ConnectionStrings:ConStr` configuration in `AIReactPeopleCars.Web/appsettings.json` points to an accessible SQL Server instance.
4. Apply the database migrations from the Data project directory.

   ```powershell
   dotnet ef database update
   ```

5. Start the application.

   ```powershell
   Set-Location ../AIReactPeopleCars.Web
   dotnet run
   ```

The development launcher starts Vite on port 3000, or the next available port if 3000 is in use. Open the URL printed in the `[Vite]` output. The current API launch profile and Vite proxy use `http://localhost:5157`.

## Using the application

1. Select **Add person** and enter the first name, last name, and age.
2. Use **Add car** in the directory to associate a vehicle with that person.
3. Use **Delete cars** to review the person's vehicles and search the list.
4. Select **Yes, delete all** to remove every car for that person, including cars hidden by the search. Select **No, cancel** to return without deleting.

## Database migrations

The `PersonNameAndAge` migration splits existing names at the first space. Single-word names receive an empty last name. Existing records receive age 0 because their ages were not previously stored. Review these values after migrating.

## Build

From the repository root

```powershell
dotnet build AIReactPeopleCars.sln -c Release
```

To build the frontend

```powershell
Set-Location AIReactPeopleCars.Web/ClientApp
npm run build
```
