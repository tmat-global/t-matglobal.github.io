---
title: "Offensive Security in the DevOps Lifecycle: Local to Production"
date: "2026-12-11"
description: "How offensive security fits the DevOps lifecycle from local development to production: validate and revalidate continuously, govern findings and test AI."
tags: ["Offensive Security", "DevSecOps", "Penetration Testing", "AI Security", "Security Governance"]
image: "/blog/offensive-security-devops-lifecycle-local-to-production-cover.jpg"
readingTime: "15 min read"
---

Software now ships weekly, daily or many times a day. Attacker-style testing in most organisations still happens once a year, as a project, and the report is out of date by the time it is signed. Meanwhile, the attack surface has grown to include build pipelines, cloud identities, Kubernetes clusters and AI systems that read untrusted text and take actions.

Offensive security closes that gap when it is built into the delivery lifecycle, not bolted on at the end. This guide explains what offensive security professionals do at each stage from a developer's laptop to production, how to validate and revalidate continuously, what governance keeps the work safe and useful, and how AI systems and agents change the picture. It describes authorised testing only. Always work within written permission, scope and rules of engagement, and check applicable laws and each cloud provider's current testing policy before you test anything. Standards and tools change, so confirm details in current documentation.

## Quick answer

- **The gap:** annual tests cannot keep up with continuous delivery, and AI systems often sit outside any testing programme.
- **The model:** test like an attacker at every stage, from local development to production, and keep proof of what is exploitable.
- **Validate and revalidate:** prove that a weakness or a control works, then retest after every fix and every material change.
- **Governance:** written authorisation, clear scope, risk-based cadence, owners and deadlines for findings, evidence and metrics.
- **AI security:** add prompt injection, tool misuse, agent permissions, data leakage and supply chain tests, using OWASP, MITRE ATLAS and NIST AI RMF as references.

## What is offensive security in DevOps?

Offensive security in DevOps is the authorised use of attacker techniques throughout the delivery lifecycle to find, prove and help fix exploitable weaknesses in code, pipelines, infrastructure, identities and AI systems.

It includes several roles that often overlap: application security engineers who attack their own code, penetration testers who assess a system in depth, red teams who simulate a realistic adversary against people, process and technology, purple teams who work with defenders to improve detection, and adversarial testers for AI systems. Its job is not to produce a report. Its job is to prove what is exploitable, so the right things get fixed first.

## Why is an annual penetration test not enough?

An annual test is a snapshot, and every release, configuration change and new integration can make it obsolete.

Scanners tell you what might be vulnerable. Tests tell you what an attacker can actually do. Gartner's Continuous Threat Exposure Management (CTEM) model puts it as a five-stage cycle: scoping, discovery, prioritization, validation and mobilization. Validation is the stage that tests whether an exposure is really exploitable and whether your controls respond. It is also the stage many programmes skip.

In this guide:

- **To validate** is to prove, with a safe test, that a weakness is exploitable or that a control stops an attack.
- **To revalidate** is to run the test again after a fix, after a material change and on a schedule, so fixes are verified and regressions are caught.

## What does offensive security work look like at each stage of the lifecycle?

It looks different at each stage, but the pattern is the same: think like an attacker, test the real thing and keep the proof.

### 1. Plan and design

- **Threat modelling:** map assets, trust boundaries and attack paths, using methods such as STRIDE or attack trees.
- **Abuse cases:** write down how a feature could be misused, as carefully as the happy path.
- **Security requirements:** reference a standard such as the OWASP Application Security Verification Standard.
- **For AI features:** model prompt injection, tool abuse and data leakage up front, using MITRE ATLAS and the OWASP lists for LLM and agentic applications.

### 2. Local development

- **Secrets and dependency checks** before code leaves the laptop. See our guide to [secrets management in CI/CD](/blog/secrets-management-cicd-common-leaks-fixes).
- **Fast static analysis** in the editor or command line.
- **Exploit-as-test:** when a weakness is found, write an automated test that fails while the weakness exists. This turns each finding into a permanent regression test.
- **Local attack runs** against a containerised copy of the application, such as authorisation and input handling checks.

```bash
# Fast local static analysis (example)
semgrep scan --config auto --error
```

```python
# Security regression test: one user must not read another user's invoice
def test_user_cannot_read_other_users_invoice(client, user_a_token, invoice_of_user_b):
    response = client.get(
        f"/api/invoices/{invoice_of_user_b.id}",
        headers={"Authorization": f"Bearer {user_a_token}"},
    )
    assert response.status_code in (403, 404)
```

### 3. Commit and build (CI)

- Static analysis, dependency and secret scanning, infrastructure-as-code and container image scanning, and software bill of materials generation, with clear policy gates.
- **Attack the pipeline itself.** Can a pull request from a fork reach secrets? Can a compromised third-party action alter a build? Our guide to [securing GitHub Actions workflows](/blog/secure-github-actions-workflows-ghostaction) covers the main controls.
- Review AI-generated code and infrastructure manifests with the same rigour. See [Kubernetes security and AI-generated manifests](/blog/kubernetes-security-ai-generated-manifests).

### 4. Test and staging

- **Dynamic testing** of running applications and APIs, including authenticated tests, against a production-like environment.
- **Business logic abuse:** price manipulation, workflow skipping, broken object-level authorisation and rate-limit bypass, which scanners rarely find.
- **Cloud and identity attack paths:** can a low-privilege role reach sensitive data, or escalate? See our [AWS cloud security checklist](/blog/aws-cloud-security-checklist-startups).
- **Kubernetes and container paths:** from a compromised pod to the node, the cluster or the cloud account. See our [Kubernetes production readiness checklist](/blog/kubernetes-production-readiness-checklist).
- **Manual penetration testing** for high-risk releases, guided by methods such as the OWASP Web Security Testing Guide.
- **AI testing:** prompt injection, tool misuse and data leakage tests against the staging application.

### 5. Release and deploy

- Verify signed artifacts and provenance, and block unverified builds.
- Include security checks in canary or staged releases. See [zero-downtime deployments](/blog/zero-downtime-deployments-blue-green-canary-rolling).
- Confirm rollback works, because a fix that cannot be deployed is not a fix.

### 6. Production

- **Continuous attack surface discovery:** find exposed services, forgotten assets and shadow infrastructure.
- **Exposure validation and breach and attack simulation:** run safe, controlled simulations of attacker techniques to check that controls and detections respond. Open frameworks such as Atomic Red Team and MITRE Caldera, and cloud-focused tools such as Stratus Red Team, are commonly used for this.
- **Scheduled red and purple team exercises,** mapped to MITRE ATT&CK, to test people and process as well as technology.
- **A vulnerability disclosure policy or bug bounty,** so outside researchers have a safe route to report.
- **Detection testing:** did the alert fire, did the right person respond and how long did it take? See our [incident response plan template](/blog/incident-response-plan-startups-template).

Testing in production needs extra care: written authorisation, a defined scope and time window, safe payloads, no denial-of-service testing unless explicitly approved, a way to stop immediately and named contacts on both sides.

### 7. Operate and learn

- Turn every incident and every confirmed finding into a new test.
- Retest fixes, and feed results back into scoping, threat models and priorities. Our guide to [reducing mean time to remediation](/blog/reduce-mean-time-to-remediation-guide) helps with the fix side.

## How do you validate and revalidate continuously?

Revalidate on triggers, not only on a calendar: after each fix, after each material change, on new threat information and on a regular schedule.

- **After every fix:** retest the original attack, not just the scanner result.
- **After material changes:** new services, authentication or permission changes, new integrations, infrastructure moves and major dependency upgrades.
- **On new information:** a newly exploited vulnerability that affects your stack, or a relevant incident elsewhere.
- **On a schedule:** continuous automated checks, frequent testing of critical systems and a deeper independent test at a cadence based on risk.
- **After incidents:** reproduce what happened and keep the test.

Automating the repeatable part keeps the effort manageable:

```yaml
# Scheduled baseline dynamic scan of staging (illustrative)
name: dast-baseline
on:
  schedule:
    - cron: "0 2 * * 1"
  workflow_dispatch:
jobs:
  zap:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - name: ZAP baseline scan (staging only, with permission)
        uses: zaproxy/action-baseline@<full-commit-sha>  # pin to a reviewed commit
        with:
          target: "https://staging.example.com"
```

Automation covers known patterns. Human offensive security professionals still find the chained, logic-based and creative attacks that tools miss.

## What governance does offensive security need?

It needs authorisation, rules, ownership and evidence, so testing is safe and findings lead to fixes.

- **Written authorisation and rules of engagement:** scope, time windows, allowed techniques, stop conditions, emergency contacts and data handling. Testing without permission can be illegal.
- **Third-party and cloud rules:** check each cloud provider's penetration testing policy and your contracts before testing, and note which activities are prohibited.
- **Risk-based cadence:** more frequent testing for internet-facing, regulated and business-critical systems. Some standards, such as PCI DSS, require penetration testing after significant changes and at least annually for the in-scope environment.
- **Independence:** testers should not mark their own homework, and tester qualifications and confidentiality terms should be checked.
- **Findings management:** rate by exploitability and business impact, not severity score alone. Assign an owner and a deadline to every finding, and track it to closure.
- **Risk acceptance with expiry:** if a finding is not fixed, someone accountable accepts the risk in writing for a limited time.
- **Policy as code and gates:** state what blocks a release and what only warns, and keep the exception process visible.
- **Evidence and reporting:** keep reports, retest results and approvals, which also support audits such as [SOC 2](/blog/soc-2-startups-technical-controls-engineers) and [continuous compliance](/blog/continuous-compliance-sbom).
- **Metrics:** time to validate, time to fix, retest pass rate, share of critical findings with proof of exploit, recurrence rate, coverage of critical assets and the share of simulated attacks that were detected.

## How does AI change offensive security work?

AI systems add new attack surfaces: they take instructions from untrusted text, hold sensitive context and, in the case of agents, call tools with real permissions.

Useful references:

- **OWASP Top 10 for LLM Applications,** where prompt injection has led the list. A 2026 edition was published in 2026, so check the current version.
- **OWASP Top 10 for Agentic Applications 2026** (published December 2025), covering agent goal hijack, tool misuse, identity and privilege abuse, agentic supply chain vulnerabilities, unexpected code execution, memory and context poisoning, insecure inter-agent communication, cascading failures, human trust exploitation and rogue agents.
- **MITRE ATLAS,** an adversary tactics and techniques knowledge base for AI systems.
- **NIST AI Risk Management Framework** and its **Generative AI Profile (NIST AI 600-1)** for governance.
- **OWASP GenAI Red Teaming guidance,** which describes how to run adversarial tests.

What to test:

- **Direct and indirect prompt injection:** instructions hidden in documents, tickets, emails and web pages that an agent reads.
- **Tool misuse and excessive agency:** can the agent be tricked into deleting data, sending messages or running commands? Are its credentials scoped to the task?
- **Data leakage:** system prompts, secrets, other users' data and retrieval index contents.
- **Memory and context poisoning:** can an attacker plant instructions that persist?
- **Supply chain:** models, plugins and tool servers. See our [MCP security checklist](/blog/mcp-security-checklist-ai-agents).
- **Unbounded consumption:** can an attacker run up cost or exhaust capacity?

Where it fits in the lifecycle:

- **Local:** prompt-level unit tests for known attacks.
- **CI:** automated regression tests that block a release when a safety test fails.
- **Staging:** multi-turn red teaming and agent attack scenarios.
- **Production:** logging of tool calls, rate limits, human approval for risky actions, abuse monitoring and periodic red teaming.

Open-source tools used for this include NVIDIA's garak for broad scanning, Microsoft's PyRIT for multi-turn adversarial campaigns and Promptfoo for regression testing in CI. They cover known attack classes, not your business logic, so combine them with human testers.

```bash
# Illustrative: scan a model endpoint for prompt injection weaknesses with garak (authorised targets only)
python -m garak --model_type <provider> --model_name <model> --probes promptinject
```

AI governance adds its own items: an inventory of AI systems and agents with owners, risk classification, data classification, human oversight for high-impact actions, pinned model and tool versions with change control, and an incident process that covers AI failures. Depending on your use case and location, laws such as the EU AI Act may add testing and risk management duties, so ask your counsel.

## Who should do what?

Share the work across roles, and let smaller organisations combine them.

- **Developers:** local checks, security tests for their own code and fixes.
- **Platform and pipeline teams:** gates, scanning, secrets and build integrity.
- **Application and offensive security:** threat models, validation, manual testing, purple team exercises and retests.
- **Detection and response:** tune alerts, run exercises and learn from simulations.
- **Governance and risk:** policy, cadence, exceptions and reporting.
- **Product and business owners:** accept or fund risk decisions.
- **AI and data teams:** test and govern models, agents and data access.

## What mistakes undermine offensive security in DevOps?

- Treating scanner output as a penetration test.
- Testing in production without authorisation, scope or a stop button.
- Reports with no owners, deadlines or retests.
- Ignoring pipelines, identities and cloud permissions as attack surface.
- Leaving AI systems and agents out of scope.
- Fixing the single finding and not the pattern behind it.
- Testing for compliance only, so the test passes while real paths remain open.

## What does a 90-day plan look like?

- **Days 1 to 30:** agree scope, authorisation and rules of engagement, list critical systems and AI systems, add secret and dependency scanning, and write the findings process with owners and deadlines.
- **Days 31 to 60:** add static, container and infrastructure-as-code checks in CI, run a first authorised test of one critical application and your pipeline, and turn each finding into a regression test.
- **Days 61 to 90:** add scheduled dynamic scans of staging, run a purple team exercise against one attack path, test one AI system or agent, and report metrics to leadership.

## How can T-Mat Global help?

T-Mat Global Technologies is a DPIIT-recognized technology delivery partner based in India. We bring production expertise from the Fortune 100 ecosystem to companies and engineering teams worldwide. We provide DevOps, CI/CD pipeline security, cloud security, vulnerability remediation, 24/7 monitoring and production support, as project-based work, ongoing maintenance or managed infrastructure support.

We can help with the engineering side of validation: building security tests and gates into your pipelines, automating retests, fixing validated findings, hardening cloud and Kubernetes environments, reviewing AI agent and tool integrations, and monitoring for attacks around the clock. For formal penetration tests and red team engagements, we recommend an independent, accredited testing firm. See our [CI/CD pipeline security](/services/cicd-pipeline-security), [vulnerability management](/services/vulnerability-management) and [cloud security](/services/cloud-security) services.

## Get a free assessment

Want security validation built into your delivery pipeline? Contact T-Mat Global to discuss your requirements. Visit [t-matglobal.com](https://www.t-matglobal.com) or email info@t-matglobal.com, and [book your free assessment](/contact).

## Sources and further reading

- Gartner, Continuous Threat Exposure Management (CTEM), five-stage model.
- OWASP GenAI Security Project, [Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/), and the GenAI Red Teaming guidance.
- OWASP, [Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/).
- MITRE, [ATLAS](https://atlas.mitre.org) and [ATT&CK](https://attack.mitre.org).
- NIST, [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) and [Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf).

## Frequently asked questions

### What is offensive security in DevOps?

It is the authorised use of attacker techniques across the software delivery lifecycle to find, prove and help fix exploitable weaknesses in code, pipelines, infrastructure, identities and AI systems.

### Why is an annual penetration test not enough?

It is a snapshot. Releases, configuration changes and integrations can make its results obsolete within weeks, so testing needs to be continuous and repeated after changes.

### What does validate and revalidate mean?

To validate is to prove, with a safe test, that a weakness is exploitable or that a control works. To revalidate is to retest after fixes and material changes so fixes are verified and regressions are caught.

### What is CTEM?

Continuous Threat Exposure Management is a Gartner programme model with five stages: scoping, discovery, prioritization, validation and mobilization. Penetration testing, red teaming and attack simulation provide the validation stage.

### Can you test in production?

Yes, with written authorisation, a defined scope and time window, safe techniques, no denial-of-service testing unless explicitly approved, a stop procedure and named contacts. Check your contracts and each cloud provider's policy first.

### How often should we run penetration tests?

Based on risk: automated checks continuously, frequent testing of critical systems and a deeper independent test at least annually and after major changes. Some standards, such as PCI DSS, set minimums for in-scope systems.

### How do you test AI agents for security?

Test for prompt injection, tool misuse, excessive permissions, data leakage, memory poisoning and supply chain risks, using OWASP guidance, MITRE ATLAS and tools such as garak, PyRIT and Promptfoo, with human testers for business-specific attacks.

### Who is responsible for fixing findings?

The owner of the affected system, with a deadline set by severity and business impact. Security validates the fix with a retest, and unfixed risks need written acceptance from an accountable person.

### Do automated tools replace human testers?

No. Tools find known patterns and run repeatedly. Human testers find chained, logic-based and creative attacks, and they judge business impact.
