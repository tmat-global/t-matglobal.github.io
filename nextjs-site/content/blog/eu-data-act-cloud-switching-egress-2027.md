---
title: "EU Data Act Cloud Switching: What Changes on 12 January 2027"
date: "2026-12-07"
description: "EU Data Act cloud switching explained: from 12 January 2027 switching charges, including egress for leaving, end. What changes, what costs remain and a plan."
tags: ["EU Data Act", "Cloud Egress Fees", "Cloud Exit Strategy", "Multi-Cloud", "Cloud Cost"]
image: "/blog/eu-data-act-cloud-switching-egress-2027-cover.jpg"
readingTime: "12 min read"
---

For as long as companies have used the large cloud platforms, leaving one has carried a price tag of its own. Egress fees, the charges for moving your own data out, put an uncomfortable line at the top of every migration estimate, and many "should we move?" conversations ended there.

From 12 January 2027, European law changes part of that equation. This guide explains what the EU Data Act's switching rules do and do not change, which costs remain, what the large providers already offer, how to review your contracts and how to plan an exit or a multi-cloud strategy sensibly. It also explains why monitoring data transfer costs around the clock still matters. This is practical guidance, not legal advice, and you should confirm how the rules apply to you with your legal counsel.

## Quick answer

- **What changes:** from 12 January 2027, providers of cloud and similar data processing services may not impose switching charges on customers who move to another provider or to their own infrastructure. Data egress charges for the switch are included.
- **What does not change:** ordinary service fees, normal egress during day-to-day operations, early termination penalties and the engineering cost of migrating all remain.
- **The gap:** many companies have never costed or tested an exit. Cheaper switching does not help if you have no plan.
- **The habit:** keep monitoring data transfer, because cross-zone, NAT gateway, internet and multi-cloud traffic remain chargeable and can spike at any hour.

## What is the EU Data Act and why does it matter for cloud?

The EU Data Act is Regulation (EU) 2023/2854, an EU law on access to and use of data that also gives customers of cloud and other data processing services the right to switch providers.

It has applied generally since 12 September 2025. Its switching rules cover providers of data processing services, which as written include infrastructure, platform and software services, and they apply to services offered to customers in the EU regardless of where the provider is based. Its aim is to reduce lock-in and make it easier to move between providers or bring workloads in-house.

## What changes on 12 January 2027?

From 12 January 2027, providers may not charge for the switching process at all, ending a transition that began when the regulation entered into force.

| Date | What applies |
|---|---|
| 11 January 2024 | The Data Act enters into force. Providers may impose only reduced switching charges, capped at the costs directly linked to the switch. |
| 12 September 2025 | General application of the Data Act. |
| 12 January 2027 | Providers may no longer impose any switching charges, including data egress charges, for the switching process. |

Article 29(1) states that from 12 January 2027 providers "shall not impose any switching charges on the customer for the switching process." Article 2(36) defines switching charges to include data egress charges.

## Which cloud costs does the Data Act not remove?

It removes charges for the switch itself. It does not make the cloud, or leaving it, free.

| Item | Status after 12 January 2027 |
|---|---|
| Data transfer to a new provider or your own infrastructure as part of a switch | No switching charge |
| Ordinary service fees | Still charged |
| Egress during normal operations, such as serving users or moving data between regions | Still charged |
| Early termination penalties and unmet commitments | Not switching charges, so they can still apply under the contract |
| Egress while you run in parallel on more than one provider | Providers may pass on costs without exceeding them, according to the Commission's non-binding FAQ reading of Article 34(2) |
| Migration engineering, testing, dual running and retraining | Your own cost |
| Services built specifically for one customer | Treated differently under the Act |

Treat the table as a starting point and confirm the details for your contracts with counsel.

## What have the large providers already done?

AWS, Microsoft and Google Cloud have each offered to waive data transfer fees for customers who completely leave, starting in early 2024, with conditions that differ.

- **AWS:** eligible customers moving all their data off AWS, or all the data of a particular service, can have data transfer out to the internet waived. The customer asks AWS Support, and each request is reviewed.
- **Google Cloud:** waives network data transfer fees for customers leaving Google Cloud, and offers Data Transfer Essentials, an opt-in programme under which qualifying multi-cloud traffic in the EU and UK is billed at zero.
- **Microsoft Azure:** waives data transfer fees for customers who leave, with conditions, including leaving Azure entirely.

These programmes are on request and conditional. The Data Act's ban applies automatically to everyone from 12 January 2027. Terms change, so check each provider's current documentation and your own agreement.

## What is the cloud exit strategy gap?

The cloud exit strategy gap is the distance between the options a company believes it has and the exit it could actually execute on short notice.

Egress fees have often been blamed for lock-in, but they are rarely the only blocker. Other causes include:

- **Proprietary services** that have no equivalent elsewhere.
- **Data gravity:** large volumes that are slow and risky to move.
- **Skills:** teams trained on one provider.
- **Contracts:** commitments and notice periods.
- **No tested plan:** no documented runbook, no pilot exit and no recovery drill on another platform.

Regulators in some sectors already expect exit plans, for example the EU's Digital Operational Resilience Act for financial entities and ICT service providers. Outages also show why portability matters. See our analysis of [cloud disaster recovery lessons from a regional outage](/blog/cloud-disaster-recovery-uae-aws-outage-lessons).

## How does the change affect multi-cloud and cloud cost strategy?

It lowers one barrier and gives customers more leverage at renewal, but it is not a reason to switch or to adopt multi-cloud on its own.

- **Negotiation:** use the date in contract renewals. Ask for transparent egress pricing, clear exit assistance terms and no hidden switching costs.
- **Avoid premature multi-cloud.** Running on several providers adds complexity, skills requirements and cost, including the cross-provider traffic that remains chargeable.
- **Design for exit-readiness:** containers and Kubernetes where they fit, infrastructure as code, open data formats, documented APIs and a clear map of which services are commodity and which are proprietary. See our comparison of [Terraform, OpenTofu, Pulumi and CloudFormation](/blog/terraform-vs-opentofu-vs-pulumi-vs-cloudformation-startups).
- **Weigh trade-offs honestly:** managed proprietary services can save engineering effort. Lock-in is a cost to price, not a sin to avoid at all costs.

## What should you check in cloud and SaaS contracts before 12 January 2027?

Check how switching works, what it costs, what commitments remain and what help you receive.

- The contractual switching process, notice and transition terms, and how they compare with the minimum rights in the Data Act. Ask counsel.
- Data export formats, tooling and support for exporting data and configuration.
- Egress pricing during normal operation and in multi-cloud use.
- Early termination penalties, reserved capacity or savings commitments and how they end.
- Exit assistance, including help, access and deletion confirmation.
- Interoperability documentation and open interfaces.
- How the contract treats custom-built or tailored services.
- Renewal dates, and whether to renegotiate before or after January 2027.

## How do you cost and plan a cloud exit or multi-cloud move?

Estimate the whole cost, not just data transfer, and test your plan on one workload before you need it.

1. **Inventory** services, data stores, integrations and dependencies.
2. **Classify** each as portable, portable with effort or tied to a proprietary service.
3. **Measure data volumes** and rates of change.
4. **Estimate total cost:** migration engineering, dual running, tools, retraining, licences, risk of downtime and any remaining transfer charges.
5. **Run a pilot exit** of one non-critical workload, including a restore on the target platform.
6. **Document runbooks** and review them every year.

A quick way to size one object storage bucket (slow on very large buckets, where storage analytics are better):

```bash
aws s3 ls s3://your-bucket --recursive --summarize --human-readable | tail -n 2
```

## Why does 24/7 monitoring of data transfer costs still matter?

Data transfer charges remain, and they can spike within minutes from loops, misrouting, backups or a security incident.

Typical causes of sudden transfer costs include a replication or log-shipping loop, traffic routed through the wrong path, a large backup or analytics job, a new service chatting across zones or regions, and data exfiltration after a compromise. Native cost anomaly tools report with a delay of hours to a day, so also watch the operational signals:

- Bytes out per account, service and region.
- NAT gateway and load balancer data volumes.
- Cross-zone and cross-region traffic.
- Storage read volumes and unusual access patterns.

```bash
# Illustrative: alarm when a NAT gateway sends more than about 50 GB in 15 minutes
aws cloudwatch put-metric-alarm \
  --alarm-name nat-egress-spike \
  --namespace AWS/NATGateway --metric-name BytesOutToDestination \
  --dimensions Name=NatGatewayId,Value=nat-0123456789abcdef0 \
  --statistic Sum --period 300 --evaluation-periods 3 \
  --threshold 50000000000 --comparison-operator GreaterThanThreshold \
  --alarm-actions arn:aws:sns:us-east-1:123456789012:cost-alerts
```

Route alerts to someone who can act at any hour, because a transfer spike can also signal a security problem. See our posts on [closing the cloud cost operations gap](/blog/cloud-cost-optimization-24-7-monitoring-gap), [Kubernetes cost optimization](/blog/kubernetes-cost-optimization-cut-cluster-waste) and our [AWS cloud security checklist](/blog/aws-cloud-security-checklist-startups).

## What mistakes do companies make?

- Treating the Data Act as a reason to leave without costing the whole move.
- Assuming all egress fees disappear in 2027.
- Never testing a restore or pilot exit on another platform.
- Signing long commitments without reading exit and termination terms.
- Adopting multi-cloud for its own sake and paying for the complexity.
- Ignoring data transfer monitoring because "egress is going away".
- Waiting for the date instead of using it in renewal negotiations.

## What does a 30-day plan look like?

- **Week 1:** list all cloud and SaaS contracts with renewal dates, commitments and exit terms.
- **Week 2:** map workloads by portability and measure the largest data stores.
- **Week 3:** set up data transfer alerts, with owners and runbooks.
- **Week 4:** choose one workload for a pilot exit or restore test, and agree negotiation points for the next renewal.

## How can T-Mat Global help?

T-Mat Global Technologies is a DPIIT-recognized technology delivery partner based in India. We bring production expertise from the Fortune 100 ecosystem to companies and engineering teams worldwide. We provide cloud cost optimization, 24/7 monitoring and production support, DevOps, cloud security and vulnerability remediation, as project-based work, ongoing maintenance or managed infrastructure support.

We can help you map workload portability, estimate exit and multi-cloud costs, run a pilot restore, set up data transfer monitoring and runbooks, and provide round-the-clock coverage. We are not a law firm, so contract and regulatory interpretation should go through your counsel. See our [services](/services).

## Get a free assessment

Want to know what an exit or a multi-cloud move would really cost, and what is silently draining your data transfer budget? Contact T-Mat Global to discuss your requirements. Visit [t-matglobal.com](https://www.t-matglobal.com) or email info@t-matglobal.com, and [book your free assessment](/contact).

## Sources and further reading

- European Union, [Regulation (EU) 2023/2854 (the Data Act)](https://eur-lex.europa.eu/eli/reg/2023/2854/oj), Articles 2, 29 and 34.
- AWS, Microsoft and Google Cloud documentation on data transfer terms for customers leaving or using multi-cloud.
- European Commission, Data Act frequently asked questions (non-binding).

## Frequently asked questions

### What is the EU Data Act's cloud switching rule?

It gives customers of cloud and other data processing services the right to switch providers or move to their own infrastructure, and it removes switching charges, including data egress charges for the switch, from 12 January 2027.

### When do cloud switching charges end?

On 12 January 2027. Until then, providers may charge only reduced switching charges capped at the direct costs of the switch.

### Are egress fees banned under the Data Act?

No. What is banned are switching charges, which include egress charges for the switching process. Egress during normal operation remains chargeable.

### Does the Data Act apply to companies outside the EU?

As written, the switching rules apply to providers of data processing services offering services to customers in the EU, regardless of where the provider is based. Ask your legal counsel how they apply to your situation.

### Have AWS, Microsoft and Google Cloud already waived egress when customers leave?

Each has offered to waive data transfer fees for customers who leave completely, since early 2024, on request and with conditions. The Data Act's ban will apply automatically from 12 January 2027.

### Is leaving the cloud free from 2027?

No. Switching charges end, but you still bear migration engineering, dual running, retraining, early termination penalties and any commitments.

### Does the Data Act ban egress fees in multi-cloud use?

Not entirely. According to the Commission's non-binding FAQ, providers may pass on egress costs, without exceeding them, when customers use more than one provider in parallel. Some providers offer opt-in programmes for qualifying multi-cloud traffic.

### Should we switch cloud providers because of the Data Act?

Not for that reason alone. Cost the whole move, test a pilot and use the date as leverage in contract renewals.

### How can we monitor data transfer costs?

Watch bytes out by account, service and region, NAT gateway and cross-zone traffic and storage reads, set alerts with named owners and runbooks, and add native cost anomaly detection for the slower, wider view.
