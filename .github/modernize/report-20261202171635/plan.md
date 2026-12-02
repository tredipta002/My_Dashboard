# Modernization Plan: Selected Azure Migration Scope

**Project**: My_Dashboard

---

## Technical Framework

- **Language**: Java 21
- **Framework**: Spring Boot 3.5.16, Spring Security
- **Build Tool**: Maven
- **Database**: Microsoft SQL Server, accessed with Microsoft SQL JDBC
- **Key Dependencies**: Spring Data JPA, Flyway SQL Server, Google API clients

## Overview

This plan modernizes only the categories and tasks explicitly selected for the `report-20261202171635` assessment. The planned work secures Azure SQL and application credentials, updates Spring deployment configuration and network resources, addresses the selected protocol and resource findings, and resolves the explicitly requested CWE-99 resource-injection issue.

The application currently uses Java 21, Microsoft SQL Server on localhost, a plaintext database password fallback, localhost HTTP origins and endpoints, and externally supplied lookup symbols that are used in outbound resource URLs. The resulting plan will:

- Move Azure SQL and application secrets toward managed, passwordless, or centralized security patterns.
- Make Spring application deployment and endpoint configuration suitable for Azure.
- Replace insecure or environment-specific resource references.
- Restrict the CWE-99 lookup resource identifier flow.
- Scan dependencies for CVEs and remediate findings as required by the standard modernization security workflow.

Infrastructure provisioning is not requested; the plan therefore targets code and configuration migration only. Deployment configuration is also not explicitly requested, so no deployment task is planned.

## Migration Impact Summary

| Application | Original Service | New Azure Service | Authentication | Comments |
|-------------|------------------|-------------------|----------------|----------|
| My_Dashboard | Microsoft SQL on localhost | Azure SQL Database | Managed Identity | Addresses Microsoft SQL migration finding |
| My_Dashboard | Plaintext config passwords | Azure Key Vault | Managed Identity | Externalizes selected secrets |
| My_Dashboard | Spring Boot server/port config | Azure-hosted Spring app | Managed Identity | Addresses Spring Cloud deployment finding |
| My_Dashboard | HTTP/localhost resources | Azure-compatible resources | Existing/default | Secures and externalizes endpoints |
| My_Dashboard | Hard-coded credentials | Azure Key Vault references | Managed Identity | Addresses CRA finding |
| My_Dashboard | Unrestricted lookup symbols | Validated resource identifiers | Application validation | Resolves CWE-99 resource injection |

## Open Questions & Questionnaire

- [x] Q: Was infrastructure provisioning requested? → A: No; default to code/configuration migration only.
- [x] Q: Should integration testing be included? → A: Yes, mock mode was inferred because no infrastructure was provided.
- [x] Q: Should security/CVE remediation be included? → A: Yes; the standard security task is required, plus explicit CWE-99 remediation.
- [x] Q: Which deployment target should be used? → A: None; deployment was not requested.
- [x] Q: Target Java version for the "Java Version is not the latest LTS" finding? → A: Java 25, inferred from the Java upgrade guideline's latest stable supported version. Since this answer could differ from a future explicit target, review it before execution.

