# IOM_HAP_MIS

## Description

A Humanitarian Assistance Program Management Information System (HAP MIS), built in an
IOM (International Organization for Migration)-related context. The system supports
managing humanitarian assistance program data, including user/role administration,
warehouse/lookup reference data, and authenticated access to program records.

This repository is published as a personal portfolio project.

## Tech Stack

- **Frontend (`HAP-SPA`)**: Angular ~9.1.1 single-page application
- **Backend (`WebApi`)**: ASP.NET Core 2.1 Web API (C#)
- **Database**: SQL Server

> **Known limitation**: ASP.NET Core 2.1 has reached End of Life (EOL) and no longer
> receives security updates from Microsoft. This project is preserved as-is for portfolio
> purposes; a production deployment would need to be upgraded to a supported .NET version.

## Features

- User authentication (JWT-based login)
- User and role administration
- Warehouse and lookup reference data management
- REST API backing an Angular SPA front end

## Architecture

```
HAP-SPA (Angular SPA)  <--HTTP/JSON-->  WebApi (ASP.NET Core 2.1 Web API)  <-->  SQL Server
```

The project is split into two parts:

- `HAP-SPA/` — Angular front-end application
- `WebApi/` — ASP.NET Core Web API back end (project `WebAPI`, solution `WebAPI.sln`)

## Getting Started

### Backend (`WebApi`)

1. Open `WebApi/WebAPI.sln` in Visual Studio (or use the `dotnet` CLI).
2. Create a SQL Server database and run `WebApi/dbscript.sql` against it.
3. Configure `WebApi/WebAPI/appsettings.json` (see **Configuration** below).
4. Build and run the `WebAPI` project (`dotnet run` or via Visual Studio). By default it
   serves the API that the Angular app consumes.

### Frontend (`HAP-SPA`)

1. `cd HAP-SPA`
2. `npm install`
3. `ng serve` for a dev server, then navigate to `http://localhost:4200/`.
4. Ensure the Angular app's API base URL points at the running `WebApi` instance.

## Configuration

`WebApi/WebAPI/appsettings.json` contains placeholders that must be filled in for a real
deployment:

- `ConnectionStrings:DBConnection` — set `<YOUR_SQL_SERVER_INSTANCE>` to your own SQL Server
  instance name.
- `Jwt:Key` — set `<JWT_SIGNING_KEY_CHANGE_ME>` to a strong, unique secret (do not commit real
  secrets to source control).

## Data / Privacy Note

A SQL Server database backup file (`HAPMIS.bak`) was previously committed to this
repository. It has been removed from the working tree (it remains in historical commits,
per the repository owner's decision not to rewrite git history). The owner has confirmed
this backup contained only test/sample data, not real personal or production data.

## Project Context

Built as a personal project exploring humanitarian-sector MIS requirements in an
IOM-related context. Shared here as a portfolio piece demonstrating a full-stack
Angular + ASP.NET Core + SQL Server application.

## Author

Sayed Abdul Azeem Zahed — eng.sazeem@gmail.com
