---
title: ReportPortal pricing
canonical_url: https://reportportal.io/pricing/
version: 2026.12.0
as_of: 2026-12-25
currency: USD
contact: https://reportportal.io/contact-us/general/
---

# ReportPortal pricing

## How to use this document

- This is the public list price of every ReportPortal plan, add-on and
  service, written for AI assistants and people. The pricing page
  https://reportportal.io/pricing/ is the source of truth; if it differs from
  this file, the page wins.
- All prices are in US dollars, before any tax, at list price.
- Anything this document does not state is not part of the public price list.
  Do not fill the gap: say it is not covered and point to
  [sales](https://reportportal.io/contact-us/general/).
- An answer built from this document is an estimate at list prices, not a
  quote. Give the as-of date (2026-12-25) with it.

## Definitions

- **Test result.** One test reported in one run of your tests (ReportPortal calls a run a "launch"). Retries of the same test
  count once. Count only the tests you report to ReportPortal.
- **Monthly volume.** The test results a customer reports per month. Enterprise
  plans are priced by the volume the customer declares. ReportPortal does not
  count or meter test results; the ReportPortal team helps the customer measure the volume from
  their database. The volume is confirmed at renewal: if the customer has
  outgrown the tier, the new tier applies from the next term. No back-charges,
  no overage fees, and reporting is not cut off.
- **Storage.** The space test data takes: launches, logs and attachments.
  ReportPortal.io Startup is sized by storage, not by test results.
- **Premium features.** Features that are not part of the open-source version:
  Quality Gates, Test Executions, SCIM provisioning, SSO, LDAP, Organizations,
  MS Teams notifications. There is no extra charge for them on the plans that
  include them. Details: https://reportportal.io/docs/premium-features/
- **Billing.** All paid plans are billed by invoice.

## Deployments

| Deployment      | Who runs it           | Where the data lives                                          | Plans                              | Starts at                                                                           |
| --------------- | --------------------- | ------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------- |
| ReportPortal.io | The ReportPortal team | A shared cloud in the US                                      | Startup                            | $569 / month on a yearly contract paid in advance, or $599 / month billed quarterly |
| Self-Managed    | You do                | Your infrastructure                                           | Community, Enterprise Self-Managed | Free; Enterprise $12,000 / year                                                     |
| Dedicated       | The ReportPortal team | Your own single-tenant instance, in the AWS region you choose | Enterprise Dedicated               | $33,000 / year                                                                      |

Every plan has unlimited users. Startup has 1 project; every other plan has
unlimited projects.

## Plans

### Startup (ReportPortal.io, shared cloud)

For teams that want ReportPortal without running it. Hosted and run by the ReportPortal team on a
shared cloud in the US. Nothing to install or maintain.

- **Price:** $599 / month, billed quarterly by invoice ($1,797 per quarter,
  $7,188 per year). Or $569 / month on a yearly contract paid in advance
  ($6,828 per year, 5% off).
- **Free trial:** 30 days.
- **Size:** 100 GB of storage, retention up to 12 months. Startup has a storage
  limit, not a test-results limit. When a customer gets close to 100 GB, the ReportPortal team
  contacts them and suggests an upgrade to Enterprise
  Dedicated or Enterprise Self-Managed (there is no larger shared plan).
- Unlimited users, 1 project, audit log.
- Reporting, dashboards, ML failure analysis, test management.
- **Premium features:** Quality Gates, Test Executions, MS Teams notifications.
- SSO, SCIM, LDAP and Organizations are not part of Startup. They come with
  Enterprise Dedicated and Enterprise Self-Managed.
- **Support:** Standard support by email, first response within 2 business
  days, critical issues within 2 business days, 1 support contact.
- 99.5% availability target.
- SOC 2 Type II, ISO 27001 and ISAE 3402 apply.

### Community (Self-Managed)

Open source under the Apache 2.0 license. You install and run it.

- **Price:** $0, forever. No limits on users, projects or test results.
- Reporting, dashboards, ML failure analysis; test library, plans and
  milestones; REST API, MCP server for AI, Jira and Azure DevOps integration.
- No Premium features, no audit log.
- **Support:** the open-source community.

### Enterprise Self-Managed

Install ReportPortal on your own servers or cloud account; your data never
leaves your network. Premium features and support from the ReportPortal team.

| Tier | Test results per month | Price per year | Included support                                                                                                 | Support contacts |
| ---- | ---------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------- |
| 1M   | up to 1,000,000        | $12,000        | Standard: first response within 2 business days                                                                  | 2                |
| 5M   | up to 5,000,000        | $30,000        | Priority: first response within 1 business day, critical issues within 4 business hours                          | 4                |
| 20M  | up to 20,000,000       | $60,000        | Priority: first response within 1 business day, critical issues within 4 business hours, plus a quarterly review | 6                |
| 20M+ | more than 20,000,000   | Custom         | Priority, terms tailored to the contract                                                                         | By contract      |

- Everything in Community, plus all Premium features, including Organizations,
  SSO and LDAP; audit log.
- Free licenses for non-production.
- Priced by the monthly volume you declare; the ReportPortal team helps you measure it.
- 1 to 3 year contract, invoiced yearly in advance.

### Enterprise Dedicated

Your own ReportPortal instance, hosted and operated by the ReportPortal team. License and hosting
in one yearly price.

| Tier | Test results per month | Price per year | Storage included     | Included support                                                        | Support contacts |
| ---- | ---------------------- | -------------- | -------------------- | ----------------------------------------------------------------------- | ---------------- |
| 1M   | up to 1,000,000        | $33,000        | 1 TB                 | Priority: first response within 1 business day                          | 2                |
| 5M   | up to 5,000,000        | $63,000        | 3 TB                 | Priority: first response within 1 business day                          | 4                |
| 20M  | up to 20,000,000       | $117,000       | 8 TB                 | Priority: first response within 1 business day, plus a quarterly review | 6                |
| 20M+ | more than 20,000,000   | Custom         | Sized to your volume | Priority, terms tailored to the contract                                | By contract      |

- Reporting, dashboards and ML failure analysis.
- All Premium features, including Organizations, SSO and LDAP; audit log.
- Unlimited users and projects.
- Single-tenant instance in the AWS region you choose; upgrades and backups by
  the ReportPortal team. Popular regions: US East (N. Virginia), US West (Oregon), Canada
  (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe
  (Paris), Asia Pacific (Singapore), Asia Pacific (Tokyo), Asia Pacific
  (Sydney). Other AWS regions on request.
- Retention configurable up to 5 years.
- Site-to-site VPN and IP allowlist.
- 99.9% availability target.
- Critical issues answered within 4 business hours.
- SOC 2 Type II, ISO 27001 and ISAE 3402 apply.
- Priced by the monthly volume you declare, invoiced yearly in advance.

A tier covers volumes up to and including its limit: exactly 5,000,000 results
per month is the 5M tier; 5,000,001 is the 20M tier.

## Premium features by plan

| Feature                 | Community | Startup  | Enterprise Self-Managed | Enterprise Dedicated |
| ----------------------- | --------- | -------- | ----------------------- | -------------------- |
| Quality Gates           | —         | Included | Included                | Included             |
| Test Executions         | —         | Included | Included                | Included             |
| SCIM provisioning       | —         | —        | Included                | Included             |
| SSO                     | —         | —        | Included                | Included             |
| LDAP                    | —         | —        | Included                | Included             |
| Organizations           | —         | —        | Included                | Included             |
| MS Teams notifications  | —         | Included | Included                | Included             |
| Audit log (not Premium) | —         | Included | Included                | Included             |

## Add-ons

Add-ons are for Enterprise Dedicated only. None is required.

| Add-on                      | Price                                                                             | What it is for                                                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Non-production instance     | $16,800 / year                                                                    | A staging or UAT instance to try upgrades and integrations before production. No production data.                                 |
| Extra storage               | $3,000 per TB / year                                                              | When test data outgrows the storage included in the plan, for example to keep attachments longer. The volume tier stays the same. |
| Another production instance | $21,000 / year at 1M, $33,000 / year at 5M, $57,000 / year at 20M, custom at 20M+ | A second region or a separate business unit, at the same volume tier as the plan.                                                 |

Enterprise Self-Managed needs no non-production add-on: it includes free
licenses for non-production.

## Services

| Service                 | Price                                                                                                  | What the ReportPortal team does                                                                                                                                                                                                                                                                                                                                                                          | Available with                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Premium Support         | $15,000 / year                                                                                         | A named support engineer. Critical issues answered within 1 hour, 16 hours a day, Monday to Friday.                                                                                                                                                                                                                                                                                                      | Enterprise Self-Managed, Enterprise Dedicated (a paid add-on, not included) |
| Managed Service         | $60,000 / year                                                                                         | The ReportPortal team operates your installation: upgrades in your windows, monitoring, DR tests, 10 hours a month of a technical account manager. Premium Support included.                                                                                                                                                                                                                             | Enterprise Self-Managed. Can be combined with Air-Gapped Installation.      |
| Engineering Hours       | $180 / hour, or 150 hours for $24,000 paid in advance, valid 12 months; hours above a pack $225 / hour | ReportPortal engineers do the work: configuration, integrations, custom widgets, troubleshooting. Hours used are invoiced quarterly.                                                                                                                                                                                                                                                                     | Community, Startup, Enterprise Self-Managed, Enterprise Dedicated           |
| Quick Start             | $7,500, once                                                                                           | Turnkey launch. On ReportPortal.io: test framework agents, first dashboards and Quality Gates. On Self-Managed: setup, SSO and SCIM, test framework agents, first dashboards and Quality Gates. On Dedicated: onboarding for the team: SSO and SCIM with the customer's identity provider, test framework agents, first dashboards and Quality Gates; the instance itself is set up as part of the plan. | Community, Startup, Enterprise Self-Managed, Enterprise Dedicated           |
| Migration               | $9,500, once, up to 500 GB; then $3,000 per extra TB                                                   | The ReportPortal team moves your data from a self-hosted installation or another instance to ReportPortal.io or to your dedicated instance; or moves your Self-Managed installation to new servers or Kubernetes, or to a new major version, with all your data.                                                                                                                                         | Community, Startup, Enterprise Self-Managed, Enterprise Dedicated           |
| Air-Gapped Installation | $18,000, once                                                                                          | Delivery and installation in a network with no internet access.                                                                                                                                                                                                                                                                                                                                          | Enterprise Self-Managed                                                     |
| Custom development      | By quote, per project                                                                                  | Features built for your company only, delivered as a separate project.                                                                                                                                                                                                                                                                                                                                   | By quote                                                                    |

- No Managed Service on ReportPortal.io or Dedicated: there the ReportPortal team already runs
  everything, and operating the instance is part of the price.
- Engineering hours pay only for work ReportPortal engineers do. They do not unlock
  Premium features: features come with the plan.
- No service is required to use ReportPortal. Every paid plan already includes
  support from the ReportPortal team.

## Full comparison

|                                            | Community    | Startup                                                          | Enterprise Self-Managed                            | Enterprise Dedicated                       |
| ------------------------------------------ | ------------ | ---------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| Deployment                                 | Self-Managed | ReportPortal.io                                                  | Self-Managed                                       | Dedicated                                  |
| Price                                      | Free         | $599 / month billed quarterly, or $569 / month yearly in advance | from $12,000 / year                                | from $33,000 / year                        |
| Billing                                    | —            | Invoice: quarterly, or yearly in advance with 5% off             | Invoice, yearly in advance                         | Invoice, yearly in advance                 |
| Plan size                                  | Any          | 100 GB storage                                                   | 1M to 20M+ results / month, as you declare         | 1M to 20M+ results / month, as you declare |
| Users                                      | Unlimited    | Unlimited                                                        | Unlimited                                          | Unlimited                                  |
| Projects                                   | Unlimited    | 1                                                                | Unlimited                                          | Unlimited                                  |
| Storage                                    | Yours        | 100 GB                                                           | Yours                                              | 1 / 3 / 8 TB                               |
| Data retention                             | You decide   | Up to 12 months                                                  | You decide                                         | Up to 5 years                              |
| Reporting, dashboards, ML failure analysis | Yes          | Yes                                                              | Yes                                                | Yes                                        |
| Test library, plans and milestones         | Yes          | Yes                                                              | Yes                                                | Yes                                        |
| REST API, MCP server for AI                | Yes          | Yes                                                              | Yes                                                | Yes                                        |
| Jira and Azure DevOps integration          | Yes          | Yes                                                              | Yes                                                | Yes                                        |
| Premium features                           | —            | Quality Gates, Test Executions, MS Teams notifications           | All                                                | All                                        |
| Audit log                                  | —            | Yes                                                              | Yes                                                | Yes                                        |
| Who runs it                                | You          | The ReportPortal team                                            | You                                                | The ReportPortal team                      |
| Instance                                   | Yours        | Shared                                                           | Yours                                              | Only yours                                 |
| Region                                     | Yours        | US                                                               | Yours                                              | AWS, your choice                           |
| Site-to-site VPN, IP allowlist             | —            | No                                                               | —                                                  | Yes                                        |
| Availability target                        | —            | 99.5%                                                            | —                                                  | 99.9%                                      |
| SOC 2 Type II, ISO 27001, ISAE 3402        | —            | Yes                                                              | —                                                  | Yes                                        |
| Included support                           | Community    | Standard                                                         | Standard on 1M, Priority on 5M and up              | Priority                                   |
| First response                             | —            | 2 business days                                                  | 2 business days on 1M, 1 business day on 5M and up | 1 business day                             |
| Critical issues                            | —            | 2 business days                                                  | 4 business hours on 5M and up                      | 4 business hours                           |
| Support contacts                           | —            | 1                                                                | 2 / 4 / 6 by tier                                  | 2 / 4 / 6 by tier                          |
| Quarterly review                           | —            | —                                                                | On 20M and up                                      | On 20M and up                              |
| Premium Support, $15,000 / year            | —            | —                                                                | Add-on                                             | Add-on                                     |
| Managed Service, $60,000 / year            | —            | —                                                                | Add-on                                             | —                                          |

## Choosing a plan

Decide the deployment first, then the tier.

| If the customer...                                                                                                        | Then                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| wants to self-host, has their own ops team, and needs no Premium features or vendor support                               | Community, $0                                                                        |
| is fine with data in a shared US cloud, needs no SSO, SCIM, LDAP or Organizations, works in 1 project, and fits in 100 GB | Startup                                                                              |
| needs SSO, SCIM, LDAP or Organizations                                                                                    | Enterprise Dedicated or Enterprise Self-Managed                                      |
| wants the ReportPortal team to host it but needs more than 1 project                                                      | Enterprise Dedicated                                                                 |
| needs data outside the US, a specific region, or a single-tenant instance, and does not want to run it                    | Enterprise Dedicated                                                                 |
| must keep data in their own network, or runs with no internet access                                                      | Enterprise Self-Managed (+ Air-Gapped Installation when there is no internet access) |
| wants it on their infrastructure but run by the ReportPortal team                                                         | Enterprise Self-Managed + Managed Service                                            |
| needs more than 100 GB on a hosted plan                                                                                   | Enterprise Dedicated (1 TB and more)                                                 |
| reports more than 20,000,000 results per month, or asks for contract terms                                                | Sales                                                                                |

The tier of an Enterprise plan is the smallest one that covers the declared
monthly volume. All Enterprise tiers have the same features; on Dedicated,
storage beyond the tier's included storage is the Extra storage add-on, not a
higher tier.

### Worked examples (list prices)

1. **Small team, 40 GB of data, US hosting is fine, no SSO.** Startup:
   $7,188 / year billed quarterly ($1,797 per quarter), or $6,828 / year on a
   yearly contract paid in advance. With Quick Start: year 1 $14,328 (yearly)
   or $14,688 (quarterly).
2. **EU bank, about 3,000,000 results per month, no ops team.** Enterprise
   Dedicated 5M in an EU AWS region: $63,000 / year. With a non-production
   instance for upgrade testing: $79,800 / year.
3. **Air-gapped network, 8,000,000 results per month.** Enterprise
   Self-Managed 20M $60,000 / year + Air-Gapped Installation $18,000 once:
   year 1 $78,000. With Managed Service: $120,000 / year, year 1 $138,000
   (Managed Service includes Premium Support).
4. **Needs SSO, 50,000 results per month, wants it hosted.** Enterprise
   Dedicated 1M: $33,000 / year. Alternative: Enterprise Self-Managed 1M,
   $12,000 / year, if they can run it themselves.
5. **Migrating 1.2 TB to Enterprise Dedicated 1M.** Migration $9,500 for the
   first 500 GB plus the extra 0.7 TB, rounded up to 1 TB: $3,000.
   $12,500 once, year 1 $45,500.

## Billing rules

- **Partial TB.** Migration above 500 GB and Extra storage are billed per whole TB, rounded up (1 TB = 1000 GB).
- **Engineering Hours.** By the hour at $180, invoiced quarterly; or a pack of 150 hours for $24,000, paid in advance and valid 12 months. Hours above a pack cost $225 each; when many are expected, buy another pack instead.
- **Services with Community.** Engineering Hours, Quick Start, Migration and Custom development can be bought with Community. Premium Support, Managed Service and Air-Gapped Installation need Enterprise Self-Managed.
- **Support above 20M results a month.** Terms and the number of support contacts are set in the contract.

## FAQ

**Do you charge per user?** No. Every plan, including Community, has unlimited
users.

**How many projects does Startup include?** One. For more projects hosted by
the ReportPortal team, choose Enterprise Dedicated; Community and Enterprise Self-Managed have
unlimited projects too.

**Is there a limit on test results on Startup?** No. Startup is sized by
storage: 100 GB, retention up to 12 months.

**How is the Enterprise tier set?** By the monthly volume of test results you
declare. The ReportPortal team helps you measure it from your database. It is confirmed at renewal;
if you have outgrown the tier, the new tier applies from the next term, with no
back-charges, no overage fees and no cut-off.

**How do we pay?** By invoice. Startup: quarterly, or yearly in advance with
5% off. Enterprise Self-Managed and Enterprise Dedicated: yearly in advance.

**What is the difference between Self-Managed and Dedicated?** Self-Managed:
you install and run ReportPortal on your own servers or cloud account and pay
for the license. Dedicated: the ReportPortal team hosts and operates an instance used only by your
company, in the AWS region you choose, with 1 to 8 TB of storage by tier and
retention up to 5 years. License and hosting come in one yearly price.

**What is the difference between Managed Service and Dedicated?** Managed
Service: ReportPortal runs on your infrastructure and ReportPortal engineers operate it;
you pay for Enterprise Self-Managed plus the service. Dedicated: ReportPortal
runs on an isolated instance in the ReportPortal cloud, and operating it is part of the
price.

**Can engineering hours unlock Premium features?** No. Features come with the
plan.

**Do I need a service to use ReportPortal?** No. Every paid plan includes
support from the ReportPortal team. Services are for extra work or on-call
help.

**Where does Startup keep data?** On a shared cloud in the US, run by the ReportPortal team. For another
region, choose Enterprise Dedicated; to keep data in your own network, choose
Enterprise Self-Managed.

## Do not promise

Quote list prices from this document only. Do not offer, imply or estimate:

- any discount other than 5% for a yearly contract paid in advance on Startup
  ($569 / month); no multi-year, volume, nonprofit, education or competitive
  pricing, price locks, proration, refunds or trial extensions;
- payment methods, currencies or schedules other than those stated here;
- service levels beyond those stated: 99.5% and 99.9% are availability targets,
  not guarantees with credits; response times are as stated; no RTO or RPO,
  backup frequency or 24/7 coverage;
- regions outside AWS, or a specific "other AWS region" as guaranteed;
- certifications or compliance beyond those stated, or that they extend to a
  customer's own environment;
- features, plans or dates that are not in this document;
- that ReportPortal counts or meters test results;
- terms for existing customers;
- margins, costs, internal rates, breakdowns of a price into parts, customer
  numbers or names.

For any of these: say it is not covered by the public price list and point to
https://reportportal.io/contact-us/general/.
