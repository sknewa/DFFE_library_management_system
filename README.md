# DFFE Library Management System (Koha-based Open Source ILS)

This repository is structured around Koha, the open-source Integrated Library System (ILS), and adapts the standard Koha workflow to the Department of Forestry, Fisheries and the Environment (DFFE) operating context. The implementation is intended to align to Koha's open-source model while meeting DFFE operational and compliance requirements.

## Scope coverage mapped to requirements

### Core functional features
- Cataloguing & classification: books, journal reports, online resources, accession register, and barcode-based cataloguing.
- Barcode & labeling: live barcode rendering and printable label preview for DFFE item records.
- Circulation & loan management: issue, return, renewal, borrower tracking, and due-date workflows.
- Intra- and inter-library loans: request workflow for internal and external institutions such as CSIR, SANBI, UP, and ARC.
- Stocktaking & auditing: inventory reconciliation with status variances and mismatch reporting.
- Analytics & reporting: items on loan, overdue items, borrower statistics, and notification summaries.
- Security & POPIA: audit logs, RBAC, and privacy-safe access patterns.

### Technical and hosting requirements
- Web-based access: browser-based user interface, standard browser compatibility.
- Secure access control: username/password authentication with admin roles and protected routes.
- Cloud hosting readiness: Docker/AWS deployment scripts included for Linux cloud hosting.
- Reliability and backups: architecture designed for hosting in a managed cloud environment with backup and disaster-recovery planning.
- SLA and support: operational model documented for a 12-month support window.
- Demo readiness: temporary login credentials are provided and ready for a live demo environment.

## Production Koha deployment model

For a production rollout, the correct base technology is the official Koha Community Edition open-source platform, installed on Ubuntu Linux.

Typical production deployment steps:
- Provision an Ubuntu server instance in a cloud environment (for example, AWS EC2 or a managed Ubuntu VM).
- Install the Koha package repository and required OS dependencies.
- Configure the database back end, typically PostgreSQL (with MySQL legacy compatibility where required by older environment patterns).
- Install and configure the search engine required by the Koha version in use, such as Zebra or the supported search component for the chosen release.
- Configure Apache web services and Koha's web installer.
- Create the library instance, admin users, OPAC, and staff interface.
- Apply DFFE branding, policies, patrons, circulation rules, and reporting customizations.

This repository reflects that Koha-based production architecture and supports a DFFE prototype/demo interface while the actual production environment should be deployed from the official Koha package stack and configuration flow.

## Koha alignment

- The project follows the standard Koha open-source ILS approach for cataloguing, circulation, labels, inventory, and reporting.
- The implementation uses Koha-inspired workflows and naming conventions while staying deployable in a lightweight web demo environment.
- The production target remains the official Koha Community Edition platform for deployment, with DFFE-specific local configuration layered on top.

## Quick start

1. Install dependencies:
   - `npm install --prefix backend`
   - `npm install --prefix frontend`
2. Start the API:
   - `npm run dev --prefix backend`
3. Start the frontend:
   - `npm run dev --prefix frontend`
4. Open `http://localhost:5173`

## Default admin credentials

- `dffe_admin1` / `DFFE_Admin_2025!`
- `dffe_admin2` / `DFFE_Admin_2026!`

## Functional modules included

- Cataloguing dashboard and metadata management
- Accession register workflow
- Barcode and spine label preview
- Circulation issue, return, and renewal flow
- Inventory stocktaking workflow
- Inter-library loan request workflow
- Reminder and notification simulation
- Reports and analytics dashboard
- Audit log access for compliance review

## Deployment

The `deployment/` folder contains a starter Docker and AWS deployment pattern aligned with open-source Koha hosting practices. This is intended to support a Linux-based cloud deployment model while keeping DFFE-specific needs and workflows layered into the environment.

For production implementation, the recommended model is to deploy the official Koha Community Edition open-source platform and then apply the DFFE branding, admin roles, configuration, and reports required by the institution.
