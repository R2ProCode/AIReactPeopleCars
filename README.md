# Motorfolio

A people and vehicle directory built with ASP.NET Core, EF Core, SQL Server, and React.

## Run locally

Install the .NET 10 SDK, Node.js, and SQL Server. Update `ConnectionStrings:ConStr` in `AIReactPeopleCars.Web/appsettings.json` for your SQL Server instance, or provide it through the `ConnectionStrings__ConStr` environment variable.

From the repository root, install the frontend packages.

```powershell
Set-Location AIReactPeopleCars.Web/ClientApp
npm ci
Set-Location ../../AIReactPeopleCars.Data
```

With the EF Core CLI installed, apply the migration from the Data project directory.

```powershell
dotnet ef database update
Set-Location ../AIReactPeopleCars.Web
dotnet run
```

The development launch profile starts Vite at `http://localhost:3000` and the API at `http://localhost:5157`. If port 3000 is occupied, Vite selects the next available port. Open the URL printed in the `[Vite]` console output. Vite proxies `/api` to the API. The initial database is empty. Add people and cars through the interface.

## Behavior

The directory searches by person name and shows each person's car count. The car deletion page searches make, model, and year. Confirming deletes every car for that person, including those hidden by the search. Cancel returns to the directory without deleting anything.

People have a first name, last name, and age. The `PersonNameAndAge` migration splits existing names at the first space. Single-word names retain an empty last name, and existing records receive age 0 because their ages were not previously stored. Review these values after migrating.

## Builds

Run `dotnet build AIReactPeopleCars.sln -c Release` from the repository root. Run `npm run build` from `AIReactPeopleCars.Web/ClientApp` to build the frontend.
