---
title: "Unmerged Pull Requests, Untrusted CI: How to Secure GitHub Actions and Preview Builds"
date: "2026-12-24"
description: "Learn how unmerged pull requests can execute malicious code in CI/CD pipelines, expose credentials and compromise preview builds. Explore practical GitHub Actions, runner isolation and DevSecOps controls."
tags: ["DevSecOps", "CI/CD Security", "GitHub Actions", "Software Supply Chain Security", "Cloud Security", "Application Security", "Cybersecurity"]
image: "/blog/secure-untrusted-pull-requests-ci-cd-pipelines-cover.jpg"
readingTime: "18 min read"
---

# Unmerged Pull Requests, Untrusted CI: How to Secure GitHub Actions and Preview Builds

A pull request does not need to be merged to become a security incident.

Modern engineering teams automatically run tests, install dependencies, build applications, execute code quality checks and deploy preview environments whenever a developer opens or updates a pull request. This automation improves developer productivity, but it also creates a security boundary that is frequently misunderstood.

The code being evaluated may not be trustworthy. A contributor can modify a build command, introduce a malicious dependency, change a package installation hook or alter an application configuration file. If the pipeline executes those changes in an environment containing credentials, privileged tokens, internal network access or reusable build infrastructure, the pull request becomes a potential execution path into the delivery system.

December 2026 brought this risk into sharp focus. Security researchers documented malicious pull requests against several widely used open-source projects. The changes were not merged, yet automated workflows and preview builds executed attacker-controlled code.

The lesson for engineering leaders is clear: code review and merge approval are not substitutes for execution isolation.

This article examines how untrusted pull request execution works, what the December incidents demonstrate, and how enterprises can protect GitHub Actions, Vercel, Netlify, self-hosted runners, build caches and deployment credentials.

## Quick answer

Untrusted pull request code must execute in a restricted environment that does not have access to production secrets, privileged repository tokens, sensitive cloud identities or trusted build infrastructure.

A secure design should:

1. Use `pull_request` for routine validation of external contributions.
2. Avoid checking out or executing fork-controlled code inside privileged `pull_request_target` and `workflow_run` jobs.
3. Require explicit approval before running preview builds for external contributions.
4. Remove production credentials and unnecessary environment variables from preview environments.
5. Use short-lived, narrowly scoped identities for cloud access.
6. Isolate untrusted builds using disposable runners and restricted network access.
7. Prevent untrusted jobs from writing to caches consumed by trusted release pipelines.
8. Validate artifacts before passing them between workflows.
9. Monitor build environments for unexpected outbound connections and credential access.
10. Rotate credentials and investigate artifacts whenever a privileged execution boundary has been crossed.

## 1. What happened in the December 2026 pull request attacks?

In December 2026, SafeDep and StepSecurity published technical investigations into attacks against public repositories.

The initial campaign occurred on December 18 and 19. Researchers documented 20 pull requests against 11 repositories. The changes appeared to be ordinary maintenance or build-related modifications, but they redirected automated commands toward attacker-controlled scripts.

The code executed in nine investigated projects, according to the published analysis. Targets included Gemini CLI, Genesis, Supabase, Excalidraw, tRPC, Material UI, Chakra UI, nodejs.org and Strapi documentation.

The attack did not depend on merging the pull requests.

Two findings deserve particular attention.

### 1.1 GitHub Actions execution with privileged credentials

The Gemini CLI investigation documented a chained workflow in which a pull request initiated an initial workflow, followed by a `workflow_run` workflow operating in the base repository's security context.

The second workflow checked out the pull request's commit and executed its code while the job had access to the project's Gemini API key.

Researchers identified an encrypted file containing the key in a publicly downloadable workflow artifact. The key's exposure was documented, but this does not establish that the attacker successfully used it.

The Genesis investigation documented a similar trust-boundary problem involving a Python build backend and a workflow that also had access to a private plugin repository.

This demonstrates why build and dependency installation steps must be treated as arbitrary code execution.

### 1.2 Preview deployments executing attacker-controlled commands

The investigations also identified malicious build commands executed through Vercel and Netlify preview environments.

The pull requests modified project build configuration or package scripts. The hosting platforms then started preview builds and executed the modified commands.

The scripts attempted to collect environment information and other sensitive runtime data.

The researchers documented encrypted outbound data from several preview builds. However, the contents of all those uploads could not be independently established. In particular, the reports did not establish that every preview environment exposed credentials.

The distinction is important: execution of malicious code was observed, while the successful disclosure of secrets varied by project and evidence.

### 1.3 A second wave demonstrated that the problem was ongoing

SafeDep published another investigation covering December 20, when a new account submitted 14 additional pull requests against 11 projects.

The reports described further execution attempts, including activity involving Genesis, tRPC and Chakra UI.

The second wave reinforced a critical operational lesson. Fixing one malicious account or closing a collection of pull requests does not remove the underlying vulnerability.

If a repository still executes untrusted code in privileged workflows, another contributor can attempt the same technique.

**The root cause is an execution trust failure, not a particular malicious account or pull request.**

## 2. Why an unmerged pull request can execute code

A common misunderstanding is that a pull request is only a proposed code change until a maintainer approves and merges it.

That assumption is incorrect in automated delivery environments.

A typical pull request can trigger:

1. GitHub Actions workflows.
2. Dependency installation and package lifecycle scripts.
3. Unit tests and integration tests.
4. Container builds.
5. Static analysis and security scanning.
6. Preview deployments.
7. AI-assisted code review and automated agents.
8. Artifact generation and upload.
9. Cache creation and restoration.
10. Deployment platform integrations.

Every operation that executes contributor-controlled content creates a potential code execution boundary.

Consider this simplified application repository:

```text
application/
├── .github/
│   └── workflows/
│       ├── pull-request.yml
│       └── integration-tests.yml
├── package.json
├── package-lock.json
├── src/
├── scripts/
├── Dockerfile
└── vercel.json
```

A contributor may not need to change a workflow file.

They may modify a script referenced by `package.json`, change a build command, introduce a custom dependency installation hook or alter a deployment configuration.

If the workflow executes that command, the contributor's code executes inside the runner.

The security question is therefore not simply whether a workflow file changed.

It is:

**What untrusted code can this execution environment run, and what resources can that code access?**

## 3. Understanding the GitHub Actions trust boundary

GitHub Actions provides different workflow events with different security contexts.

Understanding those differences is essential when designing secure pull request automation.

### 3.1 The pull_request event

The `pull_request` event is generally the appropriate starting point for routine validation of external contributions.

For pull requests from forks in public repositories, GitHub applies restrictions to secrets and the default token permissions.

A basic workflow can look like this:

```yaml
name: Pull Request Validation

on:
  pull_request:
    branches:
      - main

permissions:
  contents: read

jobs:
  validate:
    name: Validate untrusted contribution
    runs-on: ubuntu-latest

    steps:
      - name: Checkout pull request code
        uses: actions/checkout@v6

      - name: Set up Node.js
        uses: actions/setup-node@v6
        with:
          node-version: "22"

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test
```

This is a starting example, not a guarantee of isolation.

The job still executes untrusted code. Package installation, test scripts and build commands can run arbitrary instructions.

The security objective is to ensure that the job has no sensitive credentials, unnecessary write permissions or access to trusted infrastructure.

For production use, pin third-party actions to reviewed full commit SHAs, manage runner versions and test the workflow against the repository's actual dependency lifecycle.

### 3.2 The pull_request_target event

The `pull_request_target` event runs in the context of the base repository.

This event can access base repository secrets and receive a token with permissions determined by the workflow configuration.

It can be useful for operations that need trusted repository context, such as applying labels or managing metadata.

However, it becomes dangerous when it checks out, builds or executes untrusted pull request code.

Consider this unsafe pattern:

```yaml
name: Unsafe Pull Request Workflow

on:
  pull_request_target:

permissions:
  contents: write

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout contributor code
        uses: actions/checkout@v6
        with:
          ref: ${{ github.event.pull_request.head.sha }}

      - name: Install dependencies
        run: npm install

      - name: Build application
        run: npm run build
```

The problem is not merely the event name.

The workflow combines untrusted source code with a privileged execution context.

The dependency installation and build commands may execute contributor-controlled scripts.

Do not use this architecture.

If a workflow needs to inspect pull request metadata, keep the operation separate from code execution. Validate metadata as data, avoid shell interpolation of untrusted values and do not check out the contributor's code in the privileged job.

As of December 2, 2026, GitHub blocks `pull_request_target` by default in public repositories unless an applicable Actions event policy explicitly allows it. This default policy does not apply to private or internal repositories, and it does not remove risk from `workflow_run` jobs or other privileged workflows that execute untrusted code. Treat it as a defense-in-depth control, not a replacement for secure workflow design.

### 3.3 The workflow_run event

The `workflow_run` event is useful when one workflow needs to react to the completion of another workflow.

It can also create a dangerous privilege transition.

Consider this architecture:

```text
External pull request
        |
        v
Unprivileged validation workflow
        |
        v
Workflow completes
        |
        v
Privileged workflow_run job
        |
        v
Checks out contributor commit
        |
        v
Executes contributor-controlled code
        |
        v
Repository secrets become accessible
```

The first workflow may have been correctly restricted.

The second workflow can unintentionally undo that protection if it checks out and executes the original pull request's code.

A safer design separates the two responsibilities:

```text
External pull request
        |
        v
Restricted validation workflow
        |
        v
Results and metadata
        |
        v
Trusted workflow
        |
        v
Validate artifact provenance
        |
        v
Process approved metadata only
```

The privileged workflow should not execute code, package scripts or build instructions originating from an untrusted pull request.

Artifacts from the first workflow must also be treated as untrusted input. Validate their origin, structure, size, expected contents and intended use.

Never assume an uploaded artifact is safe because GitHub successfully stored it.

## 4. Dependency installation is code execution

One of the most overlooked CI/CD security risks is the assumption that installing dependencies is a passive operation.

It is not.

Package managers may execute lifecycle scripts, custom build backends, plugins or other installation-time logic.

### 4.1 npm lifecycle scripts

An attacker-controlled `package.json` can introduce installation-time behavior:

```json
{
  "scripts": {
    "preinstall": "node scripts/prepare.js",
    "install": "node scripts/setup.js",
    "postinstall": "node scripts/finalize.js"
  }
}
```

When an automated job installs dependencies, those scripts may execute.

The actual risk depends on the package manager, installation flags, dependency tree and execution context.

For an initial dependency installation, consider disabling lifecycle scripts where the application permits it:

```bash
npm ci --ignore-scripts
```

This can reduce execution during installation, but it may break packages that legitimately require installation scripts.

It is not a universal replacement for isolated execution or dependency review.

If a package requires a build step, run the required operation in a restricted environment after reviewing the dependency and its installation behavior.

### 4.2 Python build backends

Python projects also need protection.

A custom PEP 517 build backend can execute Python code as part of package build or installation operations.

For example, a repository may declare a custom backend in `pyproject.toml`:

```toml
[build-system]
requires = ["setuptools", "wheel"]
build-backend = "setuptools.build_meta"
```

A malicious or compromised backend can run code during the build process.

Review:

1. The configured build backend.
2. Build-system dependencies.
3. Direct and transitive package sources.
4. Installation hooks.
5. The credentials available to the process.
6. The network destinations accessible during installation.

Do not assume that a trusted package manager makes every package's build process trustworthy.

### 4.3 Container builds are not automatically safe

Dockerfiles also execute commands during image construction.

For example:

```dockerfile
FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

CMD ["npm", "start"]
```

If the Docker build context comes from an untrusted pull request, commands inside the Dockerfile and the installed dependency lifecycle can execute contributor-controlled code.

Never pass production credentials through Docker build arguments or build environments for untrusted contributions.

Use isolated builders, minimal build contexts and restricted credentials.

## 5. Securing preview deployments

Preview environments are valuable because developers and reviewers can inspect changes before production release.

However, preview deployments are frequently connected to production infrastructure more closely than engineering teams realize.

A preview build may have access to:

1. API keys.
2. Database credentials.
3. Authentication secrets.
4. Cloud identity tokens.
5. Deployment platform tokens.
6. Package registry credentials.
7. Private repository access.
8. Remote build caches.
9. Internal service endpoints.

A preview environment should not inherit production trust merely because it belongs to the same application.

### 5.1 Separate preview and production credentials

Create separate environment scopes.

| Resource | Preview environment | Production environment |
|---|---|---|
| Database | Isolated test database | Production database |
| API credentials | Restricted test credentials | Production credentials |
| Cloud identity | Limited preview role | Production deployment role |
| Package registry | Read-only where possible | Release-specific permissions |
| Signing keys | Not available | Protected signing identity |
| Internal services | Explicitly approved | Production access |
| Deployment permissions | Preview only | Production release only |

Preview deployments should receive only the configuration required to render and test the application.

If a preview environment does not need a production secret, do not configure it there.

### 5.2 Require approval for external fork builds

For platforms such as Vercel and Netlify, review the available controls for external contributions.

For Vercel, evaluate Git Fork Protection and deployment protection settings.

For Netlify, review deploy preview permissions, build environment variables and the behavior of external contributions.

Do not assume that requiring approval after a preview build has started protects the build.

Approval must happen before untrusted commands execute.

### 5.3 Do not allow pull requests to control privileged build commands

Build commands should be defined and governed by trusted platform configuration where possible.

If a pull request can modify the configuration that determines what executes in a privileged preview build, the contributor may control the build process itself.

Review:

```text
package.json
vercel.json
netlify.toml
Dockerfile
Makefile
pyproject.toml
.npmrc
.github/workflows/
```

These files can change the behavior of automated execution even when the workflow definition remains untouched.

## 6. Runner isolation and ephemeral infrastructure

A secure pipeline must assume that untrusted build code can attempt to access everything available to its process.

A runner should therefore be designed as a disposable execution boundary.

### 6.1 Why persistent self-hosted runners are risky

A self-hosted runner may contain:

1. Previous build workspaces.
2. Cached dependencies.
3. Docker credentials.
4. Cloud CLI configuration.
5. SSH keys.
6. Internal network connectivity.
7. Temporary files.
8. Service credentials.
9. Configuration left behind by previous jobs.

If an untrusted pull request executes on a persistent runner, malicious code may attempt to inspect or modify resources that survive beyond that job.

A cleanup script alone does not provide a strong isolation guarantee.

### 6.2 Use ephemeral runners

For untrusted contributions, prefer disposable runners that are destroyed after the job.

A secure architecture looks like this:

```text
                 Git Repository
                       |
                       v
                 Pull Request
                       |
                       v
               Security Admission
                       |
              +--------+--------+
              |                 |
              v                 v
       Trusted Internal     External Fork
          Changes             Changes
              |                 |
              v                 v
       Standard CI        Restricted CI
              |                 |
              |          Disposable Runner
              |                 |
              |          No Production Secrets
              |                 |
              |          Restricted Network
              |                 |
              +--------+--------+
                       |
                       v
                Validated Results
                       |
                       v
                Maintainer Review
                       |
                       v
                 Merge Approval
                       |
                       v
                Trusted Release CI
                       |
                       v
                 Production Deploy
```

The architecture separates validation from privileged release operations.

### 6.3 Apply network restrictions

Build isolation must include network access.

A malicious build process may attempt to communicate with external infrastructure, access cloud metadata endpoints or reach internal services.

Consider:

1. Allowing access only to required package registries.
2. Blocking unnecessary outbound destinations.
3. Denying access to cloud metadata services unless explicitly required.
4. Separating build networks from production networks.
5. Monitoring DNS and outbound HTTPS activity.
6. Restricting access to internal administrative interfaces.

Network restrictions should be enforced outside the untrusted job itself. A contributor-controlled script must not be able to disable its own security boundary.

## 7. GitHub Actions permissions and credential management

The default permissions of a pipeline should be deliberately restricted.

A repository-wide workflow should not receive write access simply because one release job needs it.

Start with read-only permissions:

```yaml
permissions:
  contents: read
```

Then grant additional access only to the job that requires it.

For example:

```yaml
name: Build Validation

on:
  pull_request:

permissions:
  contents: read

jobs:
  validate:
    runs-on: ubuntu-latest

    permissions:
      contents: read

    steps:
      - name: Checkout
        uses: actions/checkout@v6

      - name: Validate
        run: npm test
```

For a trusted release workflow, permissions should be explicitly scoped to its actual operations.

```yaml
name: Trusted Release

on:
  push:
    branches:
      - main

permissions:
  contents: read

jobs:
  release:
    runs-on: ubuntu-latest

    permissions:
      contents: read
      id-token: write

    steps:
      - name: Checkout trusted revision
        uses: actions/checkout@v6

      - name: Build release
        run: npm ci && npm run build
```

This example illustrates a separate trusted release path. It does not establish that every repository should grant OIDC access or use the same deployment configuration.

For production systems:

1. Pin third-party actions to reviewed full commit SHAs.
2. Use short-lived OIDC credentials where supported.
3. Restrict cloud trust policies to the expected repository, branch, workflow and environment.
4. Avoid long-lived cloud access keys.
5. Separate read, build, publish and deployment permissions.
6. Protect release environments with approval requirements.
7. Audit changes to workflow permissions.
8. Review the permissions of reusable workflows and composite actions.

## 8. Build cache security and artifact provenance

Caches and artifacts are often treated as performance or convenience features.

They are also potential trust boundaries.

### 8.1 Cache poisoning

A cache generated by untrusted code must not automatically become an input to a trusted production release.

For example:

```text
External pull request
        |
        v
Untrusted build
        |
        v
Writes shared cache
        |
        v
Production workflow restores cache
        |
        v
Untrusted content enters trusted build
```

Use separate cache namespaces and access policies.

A production release should not restore a cache that an untrusted fork can write.

Review:

1. Cache keys.
2. Cache restore prefixes.
3. Write permissions.
4. Cross-branch cache access.
5. Remote build cache authorization.
6. Artifact retention.
7. Artifact origin and integrity.

A cache key is not an authorization mechanism.

### 8.2 Validate artifacts before consuming them

An artifact produced by an untrusted workflow should be treated as untrusted data.

Before using it in a privileged workflow:

1. Confirm the originating repository.
2. Verify the workflow run and commit identity.
3. Confirm the artifact is associated with the expected event.
4. Validate file type and size.
5. Reject unexpected executable files.
6. Verify cryptographic digests where applicable.
7. Avoid executing scripts or binaries from the artifact.
8. Store trusted release artifacts separately.

Artifact provenance helps establish where a file came from. It does not prove that the file is safe to execute.

## 9. AI code review and automated development agents

AI-assisted development introduces another execution boundary.

Automated review tools may read repository files, invoke shell commands, run tests or interact with development environments.

A pull request may contain instructions or configuration files that influence how an agent behaves.

Treat repository instructions and agent configuration as untrusted contributor-controlled content.

Security controls should include:

1. No production credentials in review-agent environments.
2. No unrestricted shell access.
3. No access to internal production networks.
4. Explicit approval before write operations.
5. Restricted tool permissions.
6. No automatic execution of arbitrary instructions from pull request files.
7. Complete audit logs for tool calls.
8. Separate identities for review and release automation.

An AI reviewer should not be given more authority than a human reviewer needs to perform the review.

## 10. Detection and monitoring

Preventive controls reduce exposure, but engineering teams also need evidence that the controls are working.

Monitor the CI/CD execution environment rather than relying exclusively on repository code changes.

### 10.1 GitHub Actions signals

Monitor for:

1. Pull requests from recently created or suspicious accounts.
2. Unexpected workflow runs following external pull requests.
3. `workflow_run` jobs checking out fork-controlled commits.
4. Unexpected changes to package scripts or build configuration.
5. Unexpected artifact uploads.
6. Changes to workflow permissions.
7. Access to secrets by unexpected jobs.
8. New or modified self-hosted runner configurations.
9. Unexpected cache writes.
10. Workflow execution after a pull request is closed.

A closed pull request does not prove that its previously triggered workflows stopped.

### 10.2 Build environment signals

Monitor:

| Signal | Security concern |
|---|---|
| Unexpected outbound HTTPS | Possible data exfiltration |
| Requests to cloud metadata endpoints | Possible credential discovery |
| Access to credential files | Potential secret exposure |
| Unexpected process inspection | Runtime information collection |
| Unusual artifact uploads | Possible data staging |
| Unexpected cache writes | Cache poisoning |
| Access to private repositories | Unauthorized information exposure |
| Unexpected package installation | Dependency or build compromise |

Correlate these signals with repository events, workflow run IDs, commit hashes and deployment identifiers.

### 10.3 Centralize CI/CD audit evidence

A useful security monitoring architecture should collect:

```text
Git Provider Audit Logs
          |
          v
Workflow Execution Logs
          |
          v
Runner and Container Telemetry
          |
          v
Cloud Identity Events
          |
          v
Artifact and Cache Events
          |
          v
Deployment Platform Logs
          |
          v
Central Security Monitoring
          |
          v
Alerting and Incident Response
```

This makes it easier to establish which code ran, which credentials were available and which resources were accessed.

## 11. Incident response when untrusted code executes with secrets

If an investigation identifies malicious code in a privileged build environment, treat the event as a potential credential exposure.

Do not wait for proof that an attacker used a credential before taking proportionate containment action.

### Phase 1: Containment

1. Disable the affected workflow or deployment trigger.
2. Stop active malicious builds.
3. Suspend affected self-hosted runners.
4. Revoke or rotate credentials that were accessible to the execution environment.
5. Restrict compromised cloud identities.
6. Disable unsafe preview builds.
7. Preserve logs, artifacts and execution metadata.

### Phase 2: Investigation

Establish:

1. Which pull request and commit triggered execution.
2. Which workflow and job ran.
3. Whether the job checked out fork-controlled code.
4. Which secrets were present in the process environment.
5. Which files and private repositories were accessible.
6. Whether cloud identities or metadata endpoints were reachable.
7. Whether artifacts or caches were written.
8. Whether outbound network connections occurred.
9. Whether downstream release workflows consumed affected outputs.

### Phase 3: Eradication

1. Remove unsafe workflow patterns.
2. Remove exposed credentials.
3. Replace affected runner infrastructure.
4. Invalidate untrusted caches.
5. Review reusable workflows and third-party actions.
6. Correct preview environment configuration.
7. Introduce appropriate approval gates.

### Phase 4: Recovery

1. Rebuild using trusted source revisions.
2. Restore only validated artifacts.
3. Verify cloud identity and repository permissions.
4. Run security tests against the revised pipeline.
5. Monitor subsequent workflow activity.
6. Document the incident and corrective actions.

Credential rotation should be based on what the affected process could access, not merely what its logs printed.

## 12. Enterprise CI/CD security implementation roadmap

Organizations should address this risk through a structured engineering program.

| Timeline | Priority | Implementation |
|---|---|---|
| Days 1 to 5 | Critical | Inventory workflows, triggers, secrets and external preview builds |
| Days 6 to 10 | High | Remove untrusted checkout and execution from privileged workflows |
| Days 11 to 15 | High | Separate preview credentials, production identities and cache namespaces |
| Days 16 to 20 | High | Introduce ephemeral runners and network restrictions |
| Days 21 to 25 | Medium | Implement artifact validation, telemetry and alerting |
| Days 26 to 30 | Medium | Test incident response, review permissions and validate controls |

### Engineering ownership

Security improvements require collaboration between engineering, DevOps and security teams.

| Team | Responsibility |
|---|---|
| Application engineering | Review build scripts, dependency behavior and repository configuration |
| DevOps / Platform engineering | Secure workflows, runners, caches and deployment environments |
| Product security | Threat modeling, security testing and workflow review |
| Cloud security | Identity restrictions, network controls and credential lifecycle |
| SOC / Incident response | Detection, investigation and response coordination |
| Engineering leadership | Ownership, risk acceptance and remediation tracking |

The objective is not to slow down every contribution.

It is to make the trust boundary explicit and ensure that untrusted code cannot inherit production authority.

## 13. Common mistakes enterprises should avoid

### Mistake 1: Assuming an unmerged pull request cannot execute

Automated builds and previews can run before approval or merge.

**Correction:** Treat every external pull request as an untrusted execution source.

### Mistake 2: Assuming pull_request_target is safe because it is a GitHub event

The event operates in a privileged repository context.

**Correction:** Do not combine privileged context with checkout or execution of untrusted code.

### Mistake 3: Protecting workflow YAML but ignoring package scripts

An attacker can modify commands that existing workflows already execute.

**Correction:** Review the complete build execution chain, including package scripts, Dockerfiles and configuration files.

### Mistake 4: Giving preview builds production credentials

A preview build can execute contributor-controlled commands.

**Correction:** Separate preview and production identities, secrets and infrastructure.

### Mistake 5: Reusing self-hosted runners

Persistent runners may retain sensitive state between jobs.

**Correction:** Use disposable execution environments and isolate untrusted workloads.

### Mistake 6: Trusting artifacts from another workflow

A successful artifact upload does not prove its contents are safe.

**Correction:** Validate provenance and content before downstream consumption.

### Mistake 7: Treating cache keys as security boundaries

Predictable keys do not prevent unauthorized cache writes or unsafe restoration.

**Correction:** Enforce cache access controls and separate trusted and untrusted cache namespaces.

### Mistake 8: Treating workflow success as a security signal

A malicious build can deliberately fail after performing its intended action.

**Correction:** Monitor process execution, network behavior, artifacts and credential access.

## 14. How T-Mat Global helps secure enterprise delivery pipelines

Securing modern software delivery requires more than adding a security scanner to a CI/CD workflow.

Engineering teams need a consistent security model across source control, dependency installation, build infrastructure, cloud identity, preview environments and production release processes.

T-Mat Global supports organizations with practical engineering and security capabilities across:

1. **DevSecOps consulting:** Integrating security controls into software delivery processes and engineering workflows.
2. **CI/CD pipeline security:** Reviewing pipeline permissions, workflow triggers, credentials, runner isolation and release controls.
3. **Cloud security:** Strengthening identity management, environment separation, infrastructure access and cloud security configurations.
4. **Application security:** Identifying risks in application code, dependencies, build processes and deployment configurations.
5. **Security automation:** Improving security validation, evidence collection and remediation workflows.

The objective is to help engineering organizations maintain delivery speed without allowing external code contributions to inherit privileged access to enterprise infrastructure.

Explore our [DevSecOps consulting services](/services/devsecops-consulting) and [CI/CD pipeline security services](/services/cicd-pipeline-security).

If your organization needs an independent assessment of GitHub Actions, self-hosted runners, preview deployments or cloud-connected build infrastructure, [talk to T-Mat Global](/contact).

## 15. Final thoughts

The December 2026 pull request campaigns demonstrate a security problem that can exist even when an organization has code review, protected branches and mandatory merge approvals.

Those controls govern what enters the main branch. They do not automatically govern what executes before a merge.

A modern CI/CD pipeline must assume that external contributions, package installation hooks, build configurations and preview commands can contain untrusted instructions.

The strongest defense is a clear separation between untrusted validation and trusted release operations.

Give external contributions only the resources required to validate them. Keep production credentials outside their execution environment. Isolate runners, restrict network access, validate artifacts and prevent untrusted workloads from influencing production caches.

Most importantly, test the security boundary itself.

A pipeline is not secure simply because its workflow file looks correct. It is secure when untrusted code cannot obtain authority beyond the environment in which it is intended to run.

---

## Further reading and technical references

1. [SafeDep: Fork Pull Requests Stole Gemini CLI's API Key and Ran Code in Supabase, MUI and Six More](https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase)
2. [SafeDep: Fork Pull Request Attack Returns With a New Account](https://safedep.io/blog/fork-pull-request-attack-returns-trpc-chakra-ui-genesis)
3. [StepSecurity: Twenty Pull Requests, Eleven Projects](https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack)
4. [GitHub: pull_request_target Blocked by Default, December 2, 2026](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/)
5. [Vercel: Git Fork Protection and Security Settings](https://vercel.com/docs/project-configuration/security-settings)
6. [GitHub: Securely Using pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)
7. [GitHub: Secure Use Reference for GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
8. [GitHub Security Lab: Untrusted Input in GitHub Actions](https://securitylab.github.com/research/github-actions-untrusted-input/)
9. [GitHub: Security Hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)
10. [OpenSSF Scorecard](https://scorecard.dev/)
11. [SLSA Supply Chain Security Framework](https://slsa.dev/)

## Frequently asked questions

### 1. Can a GitHub pull request execute code without being merged?

Yes. GitHub Actions and connected deployment platforms can automatically run tests, dependency installation, builds and preview deployments when a pull request is opened or updated. Those operations may execute code from the proposed changes before a merge.

### 2. Is pull_request_target always unsafe?

No. It is designed for workflows that need trusted base repository context. It becomes dangerous when a privileged workflow checks out, builds or executes untrusted pull request code.

### 3. Does using pull_request prevent every CI/CD attack?

No. It provides important restrictions for fork contributions in public repositories, but the job still executes untrusted code. Runner isolation, permissions, secrets management and network controls remain necessary.

### 4. Should preview deployments have access to production secrets?

Generally, no. Preview environments should use isolated test resources and restricted credentials. Production credentials should be reserved for trusted release operations.

### 5. Are self-hosted runners safe for external pull requests?

They can be used only with appropriate isolation and access restrictions. Persistent runners with access to internal systems or reusable credentials create significant risk. Disposable runners are preferable for untrusted workloads.

### 6. How should organizations protect artifacts produced by pull request workflows?

Validate the originating repository, workflow run, commit, artifact structure and integrity. Do not execute untrusted artifacts in privileged workflows.

### 7. What should an organization do if malicious code ran in a privileged workflow?

Contain the affected workflow, identify accessible credentials and resources, rotate potentially exposed secrets, investigate artifacts and caches, review cloud activity and rebuild from trusted source revisions.

### 8. Does an unsuccessful CI build mean the pipeline was not compromised?

No. A malicious process may perform its intended operation and deliberately terminate with an error. Security monitoring must consider execution and resource access, not only the final job status.
