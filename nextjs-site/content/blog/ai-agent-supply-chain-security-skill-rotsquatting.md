---
title: "AI Agent Supply Chain Security: How Stale Skills and Untrusted Dependencies Create Enterprise Risk"
date: "2026-12-21"
description: "Learn how stale AI agent skills, unclaimed package names and unverified dependencies create software supply chain risks, and how enterprises can secure agent-driven development."
tags: ["AI Security", "Software Supply Chain Security", "DevSecOps", "Application Security", "AI Agents", "Cybersecurity"]
image: "/blog/ai-agent-supply-chain-security-skill-rotsquatting-cover.jpg"
readingTime: "15 min read"
---

# AI Agent Supply Chain Security: How Stale Skills and Untrusted Dependencies Create Enterprise Risk

AI coding agents are becoming part of everyday enterprise engineering. Developers use them to inspect repositories, generate code, troubleshoot infrastructure, execute commands, install dependencies and automate development workflows.

Their capabilities are expanding beyond conversational assistance. An agent can read a project instruction file, load a reusable skill, discover a package, execute an installation command and interact with development tools. These actions can happen with access to the same local environment, source code, credentials and network resources available to the developer.

This creates a security problem that traditional software supply chain controls do not always address.

A dependency can be vulnerable because its source code is malicious, its maintainer account is compromised or its release pipeline has been manipulated. An AI agent introduces another possible path: it may follow an old or unverified instruction that points to a package, repository, container image or domain that no longer belongs to its original owner.

The instruction may have been legitimate when somebody published it. The resource it references may have changed ownership, disappeared or never existed.

When an agent automatically follows that instruction, an outdated reference can become an execution decision.

For enterprise security teams, AI agent governance must therefore extend beyond model selection and prompt security. It must include the complete supply chain of the instructions, tools, dependencies and execution environments that agents consume.

## Quick Answer: What Is AI Agent Supply Chain Risk?

AI agent supply chain risk is the possibility that an agent executes untrusted or compromised resources through its instructions, reusable skills, tool integrations, packages, repositories, plugins or external services.

A common example is a skill that instructs an agent to install a package using a package manager. If that package name is unclaimed, incorrectly referenced or redirected to an unintended registry, an attacker may be able to publish a resource under the referenced name.

The risk increases when the agent can install software or execute commands without independent verification.

Organizations should address this through:

1. Centralized inventory of approved agents, skills and integrations.
2. Verification of package, repository and container ownership.
3. Version pinning and dependency integrity checks.
4. Controlled package registries and namespace protection.
5. Restricted execution environments and least-privilege access.
6. Human approval for sensitive installation and execution actions.
7. Continuous monitoring of agent activity and dependency changes.

The objective is not to prevent developers from using AI agents. It is to ensure that agent-driven automation follows the same security and governance standards as enterprise software delivery.

## 1. Why AI Agent Skills Are Becoming a Supply Chain Concern

Traditional software dependencies are usually declared in structured files such as:

1. package.json
2. package-lock.json
3. requirements.txt
4. poetry.lock
5. Cargo.lock
6. go.mod and go.sum
7. Dockerfile and container build manifests

These files can be inspected by dependency scanners, software composition analysis tools and CI/CD policy engines.

AI agent skills introduce another source of dependency instructions.

A skill may contain a SKILL.md file with natural-language instructions, commands, examples, external documentation references and installation procedures. It may tell an agent how to configure a framework, install a utility, connect to a service or execute a development workflow.

For example:

```bash
pip install example-build-helper
```

Or:

```bash
npm install example-project-tool
```

A developer may review the skill's purpose without examining every external reference it contains.

An agent may then interpret the instruction as an operational task and execute the command using the permissions available in its environment.

This creates a difference between reading documentation and executing instructions.

Documentation describes a process. An agent with shell access can turn that process into an actual change to a developer workstation, build runner or deployment environment.

### The stale-reference problem

A dependency reference can become unsafe for several reasons.

1. A package was unpublished and its name became available.
2. A GitHub repository was deleted or transferred.
3. A maintainer account was removed.
4. A container image tag was changed or republished.
5. A domain expired and became available for registration.
6. A private package name was mistakenly resolved against a public registry.
7. An AI-generated package name was never verified to exist.
8. An installation instruction was copied into a new environment where its original registry configuration was absent.

These conditions are not automatically security incidents. A missing reference may simply cause an installation failure.

The security exposure appears when an untrusted party can control the resource that the instruction eventually resolves to, and an agent executes or consumes that resource.

This is why skill maintenance must become part of software supply chain governance.

## 2. What Recent Security Research Reveals

Two December 2026 developments illustrate different parts of the wider problem.

### 2.1 Stale references in public AI agent skills

On December 15, 2026, Bloom Security published research titled "Skill Rotsquatting: Your Agents Install It. Anyone Can Own It."

The research examined public agent skills across marketplaces and GitHub repositories. It identified references to packages, repositories and other resources that were no longer available or could be registered by another party.

Bloom reported 2,692 names in public skills that were available for registration at the time of its research. It also reported that harmless placeholders it registered for defensive research received more than 200,000 downloads during the first 48 hours.

These figures are findings reported by the research publisher. They should not be interpreted as proof that those downloads represented malware infections or confirmed compromise.

The important engineering observation is that an agent may follow an installation instruction without verifying whether the referenced package or repository is still controlled by its original publisher.

A stale instruction can therefore become a dependency acquisition risk.

### 2.2 A software update supply chain incident involving agentic tooling

On December 14, 2026, Microsoft published an investigation into a software supply chain attack involving the updater for DEUTZ SerDia diagnostic software.

Microsoft reported that malicious updates delivered credential-stealing components to devices across hundreds of organizations. Its investigation described the possible use of an agentic offensive framework by the threat actor.

The investigation also described repeated revisions of collection scripts delivered through the compromised update channel.

This was a separate incident from the stale AI skill references identified by Bloom Security.

The two developments should not be confused. One concerned references inside publicly available agent skills. The other involved a compromised software update channel and malicious activity.

Together, they demonstrate why enterprises must protect both the resources that automation consumes and the delivery mechanisms that distribute software.

## 3. How Skill Rotsquatting and Dependency Confusion Work

Consider a hypothetical development skill published in a public repository.

The skill contains the following instruction:

```bash
npm install internal-build-helper
```

The original author may have used a private npm registry where this package was legitimately maintained.

The skill is later copied to another repository or marketplace.

A developer installs it on a workstation where the private registry is not configured. The package manager now resolves the name against a public registry.

If the name is available, another party may publish a package using it.

The agent follows the instruction and installs the package.

The resulting execution chain is:

```text
Public AI Agent Skill
        |
        v
Installation Instruction
        |
        v
Agent Executes Package Manager
        |
        v
Registry Resolution
        |
        v
Unverified Package Ownership
        |
        v
Package Download and Installation
        |
        v
Potential Code Execution
```

The risk depends on the package manager, installation lifecycle scripts, package contents, agent permissions and execution environment.

A package download alone does not prove that malicious code executed. Security teams must establish what was fetched, whether installation scripts ran, what processes were launched and what access was available.

### Important distinction: four related supply chain risks

Organizations should distinguish the following conditions.

| Risk | Description |
|---|---|
| Skill rotsquatting | An outdated skill reference points to a resource that another party can claim. |
| Slopsquatting | An AI-generated or hallucinated package name is used by a developer or agent. |
| Dependency confusion | A package intended to resolve from a private source is instead obtained from a public registry. |
| Typosquatting | A package uses a name designed to resemble a legitimate dependency. |

These risks can overlap, but they are not interchangeable.

A reliable security program should identify the actual resolution path instead of treating every failed package lookup as an attack.

## 4. Build an Inventory of AI Agent Dependencies

Enterprises cannot protect resources they do not know exist.

A traditional software inventory may identify application dependencies without identifying the external instructions that caused an agent to install them.

Security teams should maintain an additional inventory for agent-related resources.

At minimum, record:

1. Agent name and version.
2. Agent owner and business purpose.
3. Installed skills and their source repositories.
4. Skill version, release or commit identifier.
5. MCP servers and connected tools.
6. Package names and registries referenced by skills.
7. Container images and external repositories.
8. Permissions granted to the agent.
9. Execution environment and network access.
10. Approval owner and last security review date.

A simple inventory could look like this:

| Resource | Required evidence |
|---|---|
| AI agent | Product, version and owner |
| Skill | Repository, commit and integrity |
| Package | Name, version and registry |
| Git repository | Owner, URL and commit |
| Container image | Registry, digest and publisher |
| Tool integration | Endpoint, permissions and authentication |
| Execution environment | Runner, identity and network policy |

The inventory should be connected to the existing asset management and software composition analysis processes.

### Scan skill files for external references

A first-pass inspection can identify commands and URLs that need review.

For example, on a Linux-based repository:

```bash
grep -RniE \
  'npm install|npx |pip install|uv add|cargo install|go install|docker pull|git clone|curl |wget ' \
  ./skills \
  --include='SKILL.md' \
  --include='*.md'
```

This is a discovery step, not a complete security scanner.

It may identify legitimate examples, documentation and commands that never execute. It may also miss references stored in scripts, generated configuration or other file types.

A production implementation should parse the complete skill directory, inspect referenced scripts and correlate each command with the agent's runtime activity.

## 5. Verify Package and Repository Ownership

An agent should not install a dependency merely because its name appears in a skill.

Every external resource should have an identifiable owner and an approved source.

### Package verification

For npm packages, inspect the package metadata:

```bash
npm view PACKAGE_NAME \
  name version repository maintainers dist.integrity
```

For Python packages:

```bash
python -m pip index versions PACKAGE_NAME
```

For Git repositories:

```bash
git ls-remote https://github.com/OWNER/REPOSITORY.git
```

These commands help establish whether a resource exists and expose some of its metadata.

They do not independently establish that a package is trustworthy.

An existing package can still be malicious, compromised or published by an impersonator.

### Establish an approval policy

A package should be approved only after checking:

1. Whether the name matches the official project.
2. Whether the namespace is controlled by the expected publisher.
3. Whether the repository URL matches the official project.
4. Whether the release version is expected.
5. Whether the package has an acceptable security history.
6. Whether the package requires installation scripts.
7. Whether its transitive dependencies are understood.
8. Whether the package is permitted for the relevant project.

For high-impact dependencies, require additional review and independent confirmation of publisher identity.

### Avoid mutable references

Avoid depending on an unverified branch or mutable image tag for production workloads.

For example, a Git dependency can be pinned to a commit:

```text
git+https://github.com/OWNER/REPOSITORY.git@COMMIT_SHA
```

A container image can be referenced by digest:

```text
registry.example.com/team/application@sha256:IMAGE_DIGEST
```

The digest must be obtained from a trusted release process.

Pinning improves reproducibility and reduces unexpected changes. It does not replace source review, vulnerability scanning or publisher verification.

## 6. Secure Package Registries and Prevent Dependency Confusion

One of the most important controls is ensuring that internal packages resolve only from approved internal registries.

Consider an organization using an internal npm registry.

Developers and agents should not silently fall back to the public registry for internal package namespaces.

An npm configuration might include:

```ini
registry=https://registry.npmjs.org/

@company:registry=https://npm.company.example/
always-auth=true
```

The organization should ensure that:

1. Internal packages use an organization-controlled scope.
2. Private registry credentials are provided securely.
3. Public registry access follows approved policy.
4. Internal package names are not unintentionally exposed.
5. Registry fallback behavior is explicitly tested.
6. CI/CD runners use the same approved registry configuration.

For Python, configure the organization's approved package index through a managed environment rather than relying on individual developer settings.

Be particularly careful with additional package indexes. Package managers may resolve dependencies across multiple configured sources in ways that differ from what engineers expect.

A secure configuration must define which registry is authoritative for each package namespace.

## 7. Enforce Dependency Integrity in CI/CD

AI-generated changes and agent-triggered installations should pass through the same dependency controls as manually authored changes.

A secure pipeline should include the following stages.

```text
Agent-Generated Change
        |
        v
Pull Request Review
        |
        v
Dependency Manifest Inspection
        |
        v
SCA and Vulnerability Scanning
        |
        v
Lockfile and Integrity Validation
        |
        v
Package Provenance Verification
        |
        v
Policy Evaluation
        |
        v
Approved Build
        |
        v
Artifact Signing and Release
```

### Example: npm lockfile validation

For a Node.js project:

```bash
npm ci --ignore-scripts

npm audit --audit-level=high
```

The first command installs dependencies from the lockfile and avoids executing package lifecycle scripts during installation.

This can reduce exposure during the initial dependency acquisition stage, but it does not guarantee that every dependency is safe.

Some projects require legitimate installation scripts to build native modules or generate required artifacts. If scripts are disabled, the pipeline must execute only the required approved steps in a controlled environment after reviewing the dependency.

Also, `npm audit` reports known vulnerabilities based on available advisory data. It is not a malware detector or a complete package provenance verification mechanism.

### Example: Python dependency validation

For Python projects, use pinned dependencies and hash verification where practical.

An illustrative requirements file might contain:

```text
requests==2.32.5 \
    --hash=sha256:REPLACE_WITH_VERIFIED_HASH
```

Install using:

```bash
python -m pip install \
  --require-hashes \
  -r requirements.txt
```

The example hash is deliberately a placeholder. Replace it with the actual verified artifact hash generated through the organization's dependency management process.

Hash verification helps ensure that downloaded artifacts match the approved values. It does not prove that the original approved package was benign.

### Add policy gates for agent-generated dependencies

A pipeline should reject or require review when:

1. A new dependency has no approved source.
2. A package changes its publisher or repository unexpectedly.
3. A dependency uses an unapproved registry.
4. A version is unpinned in a production manifest.
5. A container image uses an unapproved mutable reference.
6. A new installation script requires additional privileges.
7. A lockfile changes without a corresponding dependency review.

The important principle is that AI-generated code must not receive weaker controls than human-generated code.

## 8. Restrict What AI Agents Can Execute

Dependency verification reduces the chance of acquiring an untrusted resource. Execution restrictions reduce the potential impact if something still gets through.

An AI agent should not automatically inherit unrestricted access to a developer's workstation or a production environment.

### Use least privilege

Separate permissions for:

1. Reading source code.
2. Editing source code.
3. Installing dependencies.
4. Executing local commands.
5. Accessing external networks.
6. Reading environment variables.
7. Accessing secrets.
8. Modifying infrastructure.
9. Deploying applications.

An agent that only needs to inspect a repository should not receive production deployment credentials.

A coding assistant should not automatically have access to every SSH key, cloud profile, browser credential or local environment variable.

### Use isolated execution environments

Run agents in disposable containers, dedicated development environments or controlled ephemeral runners where possible.

A hardened execution environment should consider:

1. Non-root execution.
2. Read-only access to source material where appropriate.
3. Explicit writable directories.
4. Restricted outbound network access.
5. No unnecessary host filesystem mounts.
6. No access to the Docker socket unless strictly required.
7. Short-lived credentials.
8. Resource and execution limits.
9. Centralized command and process logging.

Isolation must be implemented carefully. A container that mounts the host Docker socket or exposes sensitive host directories may provide little meaningful protection.

### Require approval for sensitive actions

The following operations should normally require explicit approval:

| Operation | Suggested control |
|---|---|
| Install a new external package | Dependency policy approval |
| Execute an unknown script | Security review |
| Access production secrets | Deny by default |
| Modify cloud infrastructure | Human approval |
| Change CI/CD permissions | Protected review |
| Publish a new agent skill | Code review and validation |
| Deploy to production | Existing release approval |

Approval should be enforced by the execution platform, not merely described in an agent prompt.

## 9. Monitor Agent Activity and Detect Suspicious Behavior

Preventive controls are essential, but organizations also need visibility into what agents actually execute.

A useful monitoring strategy should correlate agent activity with package manager logs, endpoint telemetry, registry events and CI/CD execution records.

### Events worth monitoring

1. Installation attempts for nonexistent package names.
2. First-time installation of previously unseen dependencies.
3. Access to public registries for internal package namespaces.
4. Changes to package publisher or repository metadata.
5. Downloads from unexpected domains.
6. Execution of shell scripts from temporary directories.
7. Unexpected use of PowerShell, Python or Node.js child processes.
8. Access to SSH keys, cloud credentials or browser profiles.
9. New outbound connections from build runners.
10. Changes to agent skills or their referenced dependencies.

A failed installation is not automatically malicious. However, repeated attempts to resolve nonexistent package names can indicate stale instructions, hallucinated dependencies or a potentially suspicious workflow.

### Build an evidence trail

For each agent-driven operation, retain:

| Evidence | Why it matters |
|---|---|
| Agent identity | Establishes which agent initiated the action |
| Skill source and version | Identifies the instruction set |
| Command execution log | Shows what was requested |
| Package registry response | Shows where the dependency resolved |
| Artifact hash | Identifies the downloaded content |
| Process telemetry | Establishes whether code executed |
| Network logs | Shows external communication |
| Credential access records | Helps determine possible exposure |
| Approval record | Establishes authorization |

This evidence is particularly important during incident response.

A security team must be able to distinguish a package lookup from a successful installation, an installation from code execution, and code execution from confirmed credential exposure.

## 10. Responding to a Suspected Agent Supply Chain Incident

When an agent installs an unexpected package or executes an untrusted script, incident response should follow a defined process.

### Phase 1: Contain

1. Stop the affected agent session.
2. Isolate the affected endpoint or runner where appropriate.
3. Suspend the relevant skill or integration.
4. Block confirmed malicious package versions and external resources.
5. Preserve logs and relevant forensic evidence.

Do not immediately delete the affected environment if doing so would destroy evidence needed for the investigation.

### Phase 2: Determine the execution scope

Identify:

1. Which agent loaded the instruction.
2. Which skill version was involved.
3. Which package or repository was referenced.
4. Which registry or endpoint supplied the resource.
5. Whether installation completed.
6. Whether installation scripts or other processes executed.
7. Which files and credentials were accessible.
8. Whether the same skill was installed on other endpoints.

Search CI/CD logs and developer endpoint telemetry for other executions of the same dependency.

### Phase 3: Assess credential exposure

Determine whether the affected process could access:

1. Source control tokens.
2. Cloud credentials.
3. SSH keys.
4. CI/CD variables.
5. Package registry credentials.
6. Browser-stored authentication.
7. Database credentials.
8. Remote access tokens.

Rotate or revoke credentials when exposure is established or reasonably suspected. Revoke active sessions where appropriate.

Credential rotation should happen from a clean administrative environment.

### Phase 4: Restore trust

1. Remove or quarantine the affected skill.
2. Replace untrusted dependencies with verified versions.
3. Rebuild affected runners from trusted images.
4. Restore developer environments where necessary.
5. Review subsequent source control and cloud activity.
6. Add detection for the original execution pattern.
7. Document the incident and update approval policies.

Removing a suspicious package is not sufficient if it already executed and accessed credentials.

## 11. Establish an Enterprise AI Agent Security Governance Model

AI agent security should have clearly assigned ownership across engineering, security and platform teams.

| Responsibility | Primary owner |
|---|---|
| Approved agent catalogue | Engineering platform team |
| Skill review and publication | Skill or repository owner |
| Dependency security | Application security |
| Registry configuration | Platform engineering |
| Execution isolation | Infrastructure and security |
| Secrets management | Security and cloud engineering |
| CI/CD enforcement | DevSecOps |
| Incident response | Security operations |
| Policy and exceptions | Security leadership |

A practical governance model should define:

1. Which agents are approved for enterprise use.
2. Which skills can be installed.
3. Which external package registries are permitted.
4. Which agent actions require approval.
5. Which environments agents may access.
6. How dependency ownership is verified.
7. How often skills are rescanned.
8. How exceptions are approved and reviewed.
9. How agent activity is logged and retained.
10. How security incidents involving agents are escalated.

The organization should also establish a review lifecycle for published skills.

A skill should not be considered permanently trusted simply because it passed a security review once. Its external references, ownership and dependencies can change.

## 12. A Practical 30-Day Implementation Roadmap

Enterprises can introduce these controls incrementally without blocking every AI-assisted development workflow.

### Week 1: Discover and classify

1. Identify approved and unapproved AI coding agents.
2. Inventory installed skills and integrations.
3. Scan skill instructions for external package references.
4. Identify private package namespaces.
5. Map agent permissions and execution environments.

**Deliverable:** An initial AI agent and dependency inventory.

### Week 2: Establish trust controls

1. Define approved package registries.
2. Verify package and repository ownership.
3. Introduce dependency pinning.
4. Review installation scripts.
5. Establish a process for approving new skills.

**Deliverable:** A documented dependency and skill approval policy.

### Week 3: Enforce runtime restrictions

1. Move agent execution into controlled environments.
2. Restrict unnecessary filesystem access.
3. Reduce credential exposure.
4. Apply outbound network restrictions.
5. Require approval for sensitive actions.

**Deliverable:** A hardened agent execution environment.

### Week 4: Integrate continuous monitoring

1. Add skill scanning to repository workflows.
2. Integrate dependency scanning into CI/CD.
3. Monitor package registry resolution.
4. Centralize agent execution logs.
5. Test the incident response process.

**Deliverable:** An operational AI agent security control framework.

The roadmap should be adapted to the organization's regulatory requirements, development environment and existing security maturity.

## 13. Common Mistakes Enterprises Should Avoid

### Mistake 1: Trusting a skill because it is publicly available

Public availability does not establish publisher identity, integrity or ongoing maintenance.

Review the source and every external dependency before approving a skill.

### Mistake 2: Treating package installation as a harmless action

Installation can execute scripts and introduce dependencies into the development environment.

Control installation permissions and inspect package lifecycle behavior.

### Mistake 3: Relying only on prompts for security

An instruction such as "never install malicious packages" is not an enforcement mechanism.

Use operating system permissions, registry controls, execution policies and approval gates.

### Mistake 4: Giving agents unrestricted access to secrets

An agent may need repository access without needing deployment credentials or cloud administrator privileges.

Use short-lived, scoped identities and separate sensitive environments.

### Mistake 5: Assuming lockfiles guarantee trust

Lockfiles improve reproducibility. They do not establish that a dependency is safe, that its publisher is legitimate or that its code is free of malicious behavior.

### Mistake 6: Scanning only application manifests

Agent skills may introduce external commands and resources outside conventional dependency manifests.

Scan the skill instructions, scripts, configuration files and actual runtime activity.

### Mistake 7: Treating all failed package lookups as attacks

A failed lookup may result from a typo, stale documentation or an unavailable private registry.

Investigate the resolution path and execution evidence before classifying the event.

## 14. How DevSecOps Teams Should Extend Existing Security Programs

Organizations do not need to create an entirely separate security discipline for every new AI agent.

They should extend their existing DevSecOps and software supply chain controls to cover agent-specific inputs and actions.

A mature implementation can integrate:

1. Software composition analysis for application and agent dependencies.
2. Secret scanning for repositories and skill content.
3. Container scanning for agent execution environments.
4. Source and artifact integrity verification.
5. CI/CD policy enforcement.
6. Runtime endpoint monitoring.
7. Identity and access management.
8. Centralized security event correlation.
9. Vulnerability management and remediation tracking.
10. Continuous compliance evidence.

The critical addition is visibility into the instructions and external resources that agents consume.

Traditional software security asks whether the application dependencies are trustworthy.

Enterprise AI agent security must also ask whether the agent's instructions, tools and installation decisions are trustworthy.

This additional layer becomes increasingly important as organizations delegate more development and operational work to autonomous systems.

## How T-Mat Global Can Help

T-Mat Global Technologies supports organizations in strengthening the engineering and security controls required for reliable enterprise software delivery.

Our engineering focus includes:

1. **DevSecOps Consulting:** Integrating security controls into software development and delivery workflows.
2. **CI/CD Pipeline Security:** Strengthening build and release pipelines through access controls, dependency validation and security gates.
3. **Vulnerability Management:** Improving vulnerability identification, prioritization, remediation and verification processes.
4. **Cloud and Infrastructure Security:** Supporting secure infrastructure configurations, operational controls and production environments.

For enterprises adopting AI-assisted development, these capabilities can help establish stronger dependency governance, controlled execution environments and security validation throughout the delivery lifecycle.

**Planning to introduce AI agents into your engineering workflows?**

Do not let faster development introduce unmanaged software supply chain risk.

[Talk to T-Mat Global](/contact) about strengthening your DevSecOps, CI/CD security and enterprise application security practices.

## Frequently Asked Questions

### 1. What is AI agent supply chain security?

AI agent supply chain security protects the instructions, skills, packages, repositories, tools, integrations and execution environments that AI agents depend on. It ensures that agents consume verified resources and operate within approved security boundaries.

### 2. What is skill rotsquatting?

Skill rotsquatting describes the risk created when an AI agent skill contains outdated references to packages, repositories or domains that are no longer controlled by their original owners. Another party may be able to register an available name and publish a resource that an agent subsequently installs.

### 3. How is slopsquatting different from typosquatting?

Slopsquatting involves package names hallucinated or generated by AI systems that may not exist. Typosquatting involves names deliberately designed to resemble legitimate packages. Both can expose developers and agents to untrusted dependencies.

### 4. Can AI agents automatically install malicious packages?

An agent with package installation permissions may download and install untrusted packages when its instructions or decisions direct it to do so. Whether malicious code executes depends on the package contents, installation behavior, runtime environment and available permissions.

### 5. Are dependency lockfiles enough to secure AI agents?

No. Lockfiles help reproduce dependency versions and, depending on the ecosystem, verify artifact integrity. They do not independently validate publisher ownership, package intent or the trustworthiness of the instructions that caused an agent to select a dependency.

### 6. How should enterprises secure AI agent skills?

Enterprises should inventory approved skills, verify their sources, scan external references, pin dependencies, enforce registry policies, restrict execution permissions and monitor runtime behavior.

### 7. Should AI agents have access to production credentials?

Not by default. Agents should receive only the permissions required for their specific tasks. Production access should use tightly scoped identities, short-lived credentials and explicit approval workflows.

### 8. Can existing DevSecOps tools help secure AI agents?

Yes. Software composition analysis, secret scanning, container security, CI/CD policy enforcement, identity management and endpoint monitoring can provide important controls. Organizations should extend these tools to inspect agent skills, tool integrations and runtime dependency acquisition.

## References and Further Reading

1. Bloom Security, "Skill Rotsquatting: Your Agents Install It. Anyone Can Own It," December 15, 2026.
   https://bloom.security/blog/skill-rotsquatting

2. Microsoft Security Blog, "Agentic offensive framework used in software supply chain attack affecting hundreds," December 14, 2026.
   https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/

3. OpenSSF, Supply-chain Levels for Software Artifacts (SLSA).
   https://slsa.dev/

4. Sigstore Documentation.
   https://docs.sigstore.dev/

5. OWASP, Software Supply Chain Security.
   https://owasp.org/www-project-software-supply-chain-security/

6. NIST Secure Software Development Framework (SSDF), SP 800-218.
   https://csrc.nist.gov/pubs/sp/800/218/final

7. npm Documentation, package-lock.json.
   https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json

8. Python Packaging User Guide, Secure installs.
   https://packaging.python.org/en/latest/guides/

---

## Final Thoughts

AI agents are changing how software is developed, tested and operated. Their ability to interpret instructions and execute tasks can improve engineering productivity, but it also creates new paths through which untrusted resources can enter enterprise environments.

The security challenge is not limited to the model itself. It extends to the skills it loads, the packages it installs, the tools it invokes and the permissions it receives.

Organizations that extend their existing DevSecOps and software supply chain controls to these new execution paths will be better positioned to adopt AI automation without sacrificing security, traceability and operational accountability.

**Trust should be established before execution, not assumed because an instruction came from an AI agent.**
