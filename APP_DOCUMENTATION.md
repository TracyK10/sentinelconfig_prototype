2. [The Problem: Why We Need SentinelConfig](#the-problem-why-we-need-sentinelconfig)
3. [The Solution: How SentinelConfig Works](#the-solution-how-sentinelconfig-works)
4. [Conceptual Architecture](#conceptual-architecture)
5. [Feature Walkthrough](#feature-walkthrough)
6. [Glossary](#glossary)
7. [Technical Stack](#technical-stack)
8. [Getting Started](#getting-started)

---

## Introduction

**SentinelConfig** is an automated security hardening platform that transforms manual, error-prone security configuration into a streamlined, enforceable process. By leveraging industry-standard CIS Benchmarks, Open Policy Agent (OPA), and Infrastructure-as-Code principles, SentinelConfig ensures your infrastructure maintains a secure baseline while automatically detecting and remediating configuration drift.

This application is designed for:
- **Security Teams** who need to enforce compliance at scale
- **DevOps Engineers** who want to integrate security into their automation workflows
- **System Administrators** who are responsible for maintaining secure configurations
- **Compliance Officers** who need to demonstrate adherence to security standards

---

## The Problem: Why We Need SentinelConfig

### Manual Security Configuration is Dangerous

Traditional security hardening relies on manual checklists, often involving hundreds of configuration settings across dozens of systems. This approach suffers from several critical flaws:

1. **Human Error**: Administrators may mistype values, skip steps, or apply inconsistent configurations across systems.

2. **Configuration Drift**: Even when systems are correctly configured initially, unauthorized or accidental changes can occur over time. A developer might temporarily enable SSH root login for debugging and forget to disable it. A script might modify file permissions. These deviations from the secure baseline are called **configuration drift**.

3. **Lack of Visibility**: Without continuous monitoring, you may not discover security misconfigurations until they're exploited in an attack.

4. **Scaling Challenges**: Manual processes don't scale. Managing 5 servers manually is tedious; managing 500 is impossible.

5. **Audit Complexity**: Proving compliance requires gathering evidence from multiple systems, a time-consuming manual process.

### The Cost of Configuration Drift

**Configuration drift** is the gradual deviation of a system's actual state from its intended secure configuration. This is one of the most common yet overlooked security vulnerabilities in modern infrastructure.

**Example Scenario:**
```
Day 1:   SSH configured with PermitRootLogin=no (Secure ✓)
Day 15:  DevOps engineer temporarily enables root login for troubleshooting
Day 16:  Engineer forgets to revert the change
Day 30:  Automated security scan doesn't run (budget cuts)
Day 45:  Attacker discovers open root access
Day 46:  Breach occurs
```

This scenario is preventable with automated drift detection and remediation.

---

## The Solution: How SentinelConfig Works

SentinelConfig addresses these challenges through three core principles:

### 1. Policy-as-Code with Open Policy Agent (OPA)

Instead of maintaining security requirements as Word documents or spreadsheets, SentinelConfig codifies them as **Rego policies**. These are version-controlled, testable rules that can be automatically evaluated against your infrastructure.

**Benefits:**
- **Repeatability**: Same policy produces same results every time
- **Version Control**: Track changes, review histories, roll back if needed
- **Transparency**: Anyone can read the policy code to understand what's being checked
- **Extensibility**: Teams can write custom policies for their specific needs

### 2. Infrastructure-as-Code Integration

SentinelConfig doesn't just detect problems—it can fix them automatically using Infrastructure-as-Code tools like Terraform or Ansible. This means:
- **One-Click Remediation**: Fix security issues without manual SSH sessions
- **Idempotent Operations**: Safe to run repeatedly
- **Audit Trail**: Every change is logged and traceable

### 3. CIS Benchmark Compliance

The application is built around **CIS (Center for Internet Security) Benchmarks**, which are consensus-driven security configuration guidelines developed by cybersecurity experts worldwide. These benchmarks are:
- **Industry-Standard**: Widely recognized and accepted
- **Risk-Rated**: Categorized as Level 1 (essential) or Level 2 (defense-in-depth)
- **Detailed**: Provide specific, actionable configuration requirements
- **Updated Regularly**: Maintained to address new threats

---

## Conceptual Architecture

SentinelConfig manages security through a continuous three-stage lifecycle:

### Stage 1: Benchmark (Apply) — Establishing the Golden Baseline

**What happens:**
When you add a new system or click "Run New Benchmark," SentinelConfig:
1. Identifies the system's operating system and version
2. Selects the appropriate CIS Benchmark profile
3. Applies the secure configuration using Infrastructure-as-Code
4. Records the resulting state as the **golden baseline**

**Golden Baseline** = The known-good, CIS-compliant configuration that serves as the reference point for all future comparisons.

**Example:**
```yaml
# Applied Configuration
SSH:
  PermitRootLogin: no
  Protocol: 2
  MaxAuthTries: 4
  PermitEmptyPasswords: no

Filesystem:
  cramfs: disabled
  freevxfs: disabled
```

This configuration is now the "source of truth" for this system.

### Stage 2: Verify (Audit) — Checking Current vs. Expected

**What happens:**
SentinelConfig runs OPA policies against the current system configuration to verify compliance.

**How OPA Works:**

```rego
# Example Policy (Rego language)
package cis.ssh

deny[msg] {
    input.sshd_config.PermitRootLogin != "no"
    msg := "SSH root login must be disabled"
}
```

The policy evaluates the **actual** configuration (`input`) and produces a verdict:
- **Pass**: Configuration matches the policy ✓
- **Fail**: Configuration violates the policy ✗

**Benefits of Declarative Policies:**
- **What, Not How**: Policies describe the desired state, not the steps to achieve it
- **Technology-Agnostic**: Same policy can check different systems
- **Composable**: Complex checks built from simple rules

### Stage 3: Monitor (Drift Detection) — Continuous Vigilance

**What happens:**
SentinelConfig continuously (hourly, daily, or weekly based on settings) re-runs audits to detect configuration drift.

**When drift is detected:**
1. System status changes to "Drift Detected" (red badge)
2. Dashboard shows increased drift count
3. Compliance score decreases
4. Administrators can investigate the specific issue

**Drift Detection Algorithm:**
```
FOR each system:
  current_config = fetch_system_configuration()
  expected_config = retrieve_golden_baseline()
  
  policy_results = OPA.evaluate(current_config, policies)
  
  IF policy_results contains FAIL:
    mark_as_drifted()
    log_specific_violations()
  ELSE:
    mark_as_compliant()
```

### The Complete Cycle

```
┌─────────────────┐
│  1. Benchmark   │ Apply secure baseline
│   (Apply)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  2. Verify      │ Check compliance with OPA
│   (Audit)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  3. Monitor     │ Continuous drift detection
│  (Drift Check)  │
└────────┬────────┘
         │
         │ If drift detected
         ▼
┌─────────────────┐
│  Remediate      │ Auto-fix and return to baseline
└─────────────────┘
```

---

## Feature Walkthrough

### Dashboard View

The Dashboard provides at-a-glance visibility into your security posture.

#### Key Performance Indicators (KPIs)

1. **Compliance Score**
   - **What it shows**: Percentage of systems currently compliant with CIS benchmarks
   - **Calculation**: `(Compliant Systems / Total Systems) × 100`
   - **Interpretation**:
     - 100% = All systems are secure (ideal state)
     - < 90% = Attention needed
     - < 70% = Critical—immediate action required
   
   **Example:**
   ```
   Total Systems: 8
   Compliant: 6
   Drifted: 2
   Compliance Score: 75%
   ```

2. **Active Drifts**
   - **What it shows**: Number of systems with detected configuration drift
   - **Color Coding**:
     - Green (0 drifts) = All systems secure
     - Red (≥1 drifts) = Action required
   - **Why it matters**: Each drift represents a potential security vulnerability

3. **Last Audit**
   - **What it shows**: Time since the most recent compliance check
   - **Why it matters**: Ensures monitoring is active; stale audits may indicate system issues

#### Systems Table

Provides a quick overview of your infrastructure fleet:

- **Status Badges**:
  - 🟢 **Green "Compliant"**: System matches CIS baseline
  - 🔴 **Red "Drift Detected"**: System has deviated from baseline
  
- **Clickable Actions**:
  - Clicking a red "Drift Detected" badge opens a detailed audit report showing exactly what's wrong

#### Run New Benchmark Button

**Purpose**: Apply CIS hardening to a new system or re-baseline an existing one.

**When to use**:
- Onboarding a new server
- After major OS updates
- When you want to reset to a known-good state

**What happens behind the scenes**:
1. Terraform/Ansible provisions the secure configuration
2. System is marked as "Compliant"
3. Baseline is recorded for future drift checks

---

### Drift Remediation Workflow

When you discover drift, SentinelConfig provides a transparent, auditable remediation process.

#### Step 1: Investigate

Click the red "Drift Detected" badge to open the audit modal, which shows:

1. **Failed CIS Control**
   - Example: "CIS 5.2.10: Ensure SSH root login is disabled"
   - The specific security requirement that's violated

2. **Configuration Diff**
   ```diff
   Expected (Baseline):
     PermitRootLogin no
   
   Actual (Current):
   - PermitRootLogin no
   + PermitRootLogin yes  ← DRIFT DETECTED
   ```

3. **Rationale**
   - Plain-English explanation of why this setting matters
   - Example: "Disabling root login forces administrators to use their individual accounts and escalate privileges via sudo, creating an audit trail."

#### Step 2: Remediate

**Click "Remediate" to:**
1. Apply the golden baseline configuration
2. Revert unauthorized changes
3. Update system status to "Compliant"

**Technical process:**
```
User clicks "Remediate"
  → Terraform applies baseline config
  → sshd_config updated: PermitRootLogin=no
  → SSH service reloaded
  → Status updated in database
  → Toast notification confirms success
```

**Why this is safe:**
- Idempotent (safe to run multiple times)
- Only changes known configurations
- Logged for compliance audits

#### Step 3: Verify

After remediation:
- Status badge turns green
- Compliance score updates
- System is queued for next scheduled audit

---

### Systems View

**Purpose**: Provides detailed visibility into every managed system.

#### Features

1. **Comprehensive Table**
   - **Hostname**: Identifies the server
   - **IP Address**: Network location
   - **OS Version**: Operating system details
   - **CIS Profile**: Which benchmark is applied
   - **Last Scan**: When it was last audited
   - **Status**: Current compliance state

2. **Filtering**
   - **All Systems**: View complete inventory
   - **Compliant Only**: Focus on what's working
   - **Drift Detected Only**: Immediate attention needed

3. **Add System Button**
   - Opens a modal to onboard new infrastructure
   - Required fields:
     - Hostname (e.g., `prod-web-01`)
     - IP Address (e.g., `10.0.1.50`)
     - Operating System selection
   - Automatically applies appropriate CIS benchmark

**Use Cases:**
- **Security Audits**: Export compliant vs. non-compliant systems
- **Capacity Planning**: Track infrastructure growth
- **Incident Response**: Quickly identify which systems might be affected

---

### Policies (OPA) View

**Purpose**: Makes security rules transparent and manageable.

Unlike traditional security systems where policies are hidden in proprietary databases, SentinelConfig exposes the actual policy code.

#### Why This Matters

**Traditional Approach:**
```
Security Tool: "FAILED: SSH Configuration Error"
Administrator: "What's wrong? How do I fix it?"
Security Tool: ¯\_(ツ)_/¯
```

**SentinelConfig Approach:**
```
Administrator: Opens Policies view
Sees exact Rego code:
  deny[msg] {
      input.sshd_config.PermitRootLogin != "no"
      msg := "SSH root login must be disabled"
  }
Understands: Check PermitRootLogin, must equal "no"
```

#### Features

1. **Policy List**
   - Shows all active compliance policies
   - Example policies:
     - CIS 5.2 SSH Server
     - CIS 1.1 Filesystem Configuration
     - CIS 3.1 Network Configuration
     - CIS 4.1 Logging and Auditing

2. **Code Viewer**
   - Displays actual Rego policy code
   - Syntax highlighting for readability
   - CIS control badges showing which benchmarks are covered

3. **Upload Policy**
   - Upload custom `.rego` files
   - Extend the platform for organization-specific requirements
   - Example use case: Company policy requiring 2FA for all admin accounts

**Benefits of Policy-as-Code:**
- **Auditability**: Security teams can review policies before deployment
- **Version Control**: Policies live in Git alongside infrastructure code
- **Testing**: Policies can be unit-tested before going to production
- **Collaboration**: Subject matter experts can contribute policies

---

### Settings View

**Purpose**: Configure operational parameters for the platform.

#### Scan Frequency

**Options:**
- **Hourly**: Maximum security, higher resource usage
- **Daily**: Balanced approach (recommended for most environments)
- **Weekly**: Lower overhead, suitable for stable environments

**Considerations:**
- More frequent scans = faster drift detection
- Less frequent scans = reduced system load
- Align with change management schedules

**Example Recommendation:**
```
Production Systems: Daily
Development Systems: Weekly
Critical Infrastructure (DMZ, databases): Hourly
```

#### Notification Email

**Purpose**: Receive alerts when drift is detected.

**Typical workflow:**
1. Drift detected on `db-node-02`
2. Email sent to `security-team@company.com`
3. Team investigates within SLA timeframe
4. Remediation applied

**Best Practice**: Use a distribution list or ticketing system email, not individual inboxes.

#### Cloud Provider Integration

**Supported Platforms:**
- AWS (EC2, RDS, S3)
- Azure (VMs, Storage, SQL)
- Google Cloud Platform (Compute Engine, Cloud Storage)

**What this enables:**
- Automatically discover cloud instances
- Apply CIS Cloud Benchmarks
- Audit cloud-specific configurations (security groups, IAM, encryption)

**Example:**
```
Azure Integration: ON
  → Discovers 12 Azure VMs
  → Applies CIS Azure Benchmark
  → Checks Network Security Group rules
  → Verifies disk encryption enabled
```

---

### Interactive Features

SentinelConfig includes several interactive features designed to enhance usability and enable dynamic demonstrations.

#### Clickable Logo

**Location**: Sidebar header

**Behavior**: Clicking the "SentinelConfig" logo or shield icon navigates instantly to the Dashboard from any view.

**Use Case**: Quick return to overview without navigating through menu items.

#### Clickable System Badges

Both compliant AND drift-detected systems are now fully interactive:

**Green "Compliant" Badge:**
- **Action**: Opens System Details Modal
- **Content**:
  - System information (IP, OS, CIS Profile, Last Scan)
  - List of 6 passing CIS controls with green checkmarks
  - "Secure Baseline Active" status indicator
  - Single "Close" button (no remediation needed)

**Red "Drift Detected" Badge:**
- **Action**: Opens Drift Modal
- **Content**:
  - Failed CIS control details
  - Configuration diff (expected vs. actual)
  - Rationale for the security requirement
  - "Remediate" button for one-click fix

#### Simulate Drift (Chaos Mode)

**Purpose**: Enable dynamic demonstrations of drift detection and compliance score changes.

**Location**: Dashboard header (next to "Run New Benchmark")

**Appearance**: Orange/red gradient button with warning emoji

**Functionality**:

1. **Target Selection**: Randomly selects one compliant system
2. **Drift Injection**: Changes status to 'Drift Detected'
3. **Impact**: Compliance score decreases, drift count increases
4. **Notification**: Toast message identifies affected system

**Use Cases**:
- Live demonstrations
- Training sessions
- Testing remediation workflows

#### Enhanced Run New Benchmark

**New Behavior**: Full scanning simulation with loading states

**Actions Performed**:
1. Updates ALL systems' timestamps to "Just now"
2. Shows 2-second loading state
3. Displays completion toast

#### Fleet Configuration

**Managed Systems**: 12 diverse systems
**Active Policies**: 8 comprehensive CIS policies (including new CIS 1.2, 2.1, and 6.1)
**Initial State**: 67% compliance (4 drifted, 8 compliant)

---

## Glossary

### CIS Benchmark
**Definition**: Consensus-driven security configuration guidelines developed by the Center for Internet Security (CIS).

**Purpose**: Provides specific, actionable recommendations to secure systems against cyber threats.

**Example**: CIS Ubuntu Linux 22.04 Benchmark contains ~200 controls covering everything from filesystem partitions to kernel parameters.

**Levels:**
- **Level 1**: Essential security measures with minimal impact on functionality
- **Level 2**: Defense-in-depth measures that may affect compatibility/performance

**Reference**: https://www.cisecurity.org/cis-benchmarks

---

### Configuration Drift
**Definition**: The gradual, unintended deviation of a system's actual configuration from its intended baseline state.

**Common Causes:**
- Manual changes by administrators
- Automated scripts modifying settings
- Software updates resetting configurations
- Security misconfigurations during deployment

**Why it's dangerous**: Even if a system starts secure, drift can introduce vulnerabilities over time.

**Detection Method**: Regular comparison of current state vs. golden baseline using automated tools.

---

### Golden Baseline
**Definition**: The reference configuration representing a system's intended, secure state.

**Purpose**: Serves as the "source of truth" for drift detection.

**Creation**: Established during initial benchmarking/hardening process.

**Maintenance**: Updated when intentional configuration changes are approved through change management.

---

### Open Policy Agent (OPA)
**Definition**: An open-source, general-purpose policy engine that enables declarative policy evaluation.

**How it works**: 
1. Policies written in Rego language describe "what should be"
2. OPA evaluates input data against policies
3. Returns decisions (allow/deny) or violations

**Use Cases**: 
- Security compliance (SentinelConfig)
- API authorization
- Kubernetes admission control
- Cloud resource governance

**Website**: https://www.openpolicyagent.org

---

### Rego
**Definition**: The policy language used by Open Policy Agent.

**Characteristics:**
- Declarative (describe desired state, not steps)
- Logic-based (similar to Prolog or Datalog)
- Purpose-built for policy evaluation

**Example:**
```rego
package example

deny[msg] {
    input.age < 18
    msg := "Must be 18 or older"
}
```

**Learning Curve**: Moderate—different from imperative languages, but powerful for policy logic.

---

### Remediation
**Definition**: The process of correcting security misconfigurations to restore compliance.

**In SentinelConfig:**
- Automated process triggered by "Remediate" button
- Uses Infrastructure-as-Code to apply golden baseline
- Idempotent (safe to run repeatedly)

**Contrast with Manual Remediation:**
```
Manual:
  1. SSH into server
  2. Edit /etc/ssh/sshd_config
  3. Restart SSH service
  4. Hope you didn't break anything
  5. Repeat for each server

Automated (SentinelConfig):
  1. Click "Remediate"
  2. Done.
```

---

### Infrastructure-as-Code (IaC)
**Definition**: Managing infrastructure using code and automation rather than manual processes.

**Tools**: Terraform, Ansible, Puppet, Chef, CloudFormation

**Benefits:**
- Repeatable deployments
- Version controlled
- Self-documenting
- Reduces human error

**In SentinelConfig**: IaC is used to apply baselines and perform remediation.

---

### Compliance Score
**Definition**: Percentage metric indicating what portion of your infrastructure meets security standards.

**Formula**: `(Number of Compliant Systems / Total Systems) × 100`

**Interpretation:**
```
100%: Perfect compliance (celebrate! 🎉)
90-99%: Good, address remaining issues
75-89%: Needs attention
< 75%: Critical, immediate action required
```

**Trend Analysis**: Track over time to identify improvement or degradation.

---

## Technical Stack

SentinelConfig is built with modern, production-grade technologies:

### Frontend
- **React 19.2**: UI framework
- **Vite 7.2**: Build tool and dev server
- **Tailwind CSS 4.1**: Utility-first CSS framework
- **Lucide React**: Icon library

### State Management
- React Hooks (`useState`, `useEffect`)
- Custom `useLocalStorage` hook for persistence
- Prop drilling for shared state

### Data Persistence
- Browser `localStorage` API
- JSON serialization for complex objects
- Automatic state synchronization

### Policy Engine (Conceptual)
- Open Policy Agent (OPA) - *not implemented in prototype, but represented*
- Rego policy language
- CIS Benchmark mappings

### Infrastructure Automation (Conceptual)
- Terraform - *represented through UI, not actually deployed*
- Ansible - *alternative automation tool*

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Text editor or IDE

### Installation

```bash
# Navigate to project directory
cd prototype

# Install dependencies
npm install

# Start development server
npm run dev
```
---

## Educational Context

This application is designed as an **educational prototype** demonstrating:

1. **Security Automation Principles**
   - How to codify security policies
   - Automated compliance checking
   - Configuration drift detection

2. **Modern Development Practices**
   - Component-based architecture
   - State management patterns
   - User experience design for technical tools

3. **Policy-as-Code Concepts**
   - OPA and Rego fundamentals
   - CIS Benchmark mappings
   - Declarative vs. imperative security

4. **Infrastructure-as-Code Integration**
   - How security fits into DevOps workflows
   - Automated remediation approaches
   - Idempotent operations

---

## Support and Contributions

For questions, issues, or contributions:
- Review the `README.md` for technical details
- Check `DEMO_SCRIPT.md` for step-by-step usage guide
- Examine `sample_policies/` folder for example Rego policies

---

## Conclusion

SentinelConfig transforms security from a manual burden into an automated capability. By combining CIS Benchmarks, Open Policy Agent, and Infrastructure-as-Code, it enables organizations to:

✅ **Prevent** misconfigurations through automated baselines  
✅ **Detect** drift continuously through policy evaluation  
✅ **Remediate** issues instantly through one-click fixes  
✅ **Prove** compliance through transparent policy code  

**Remember**: Security is not a one-time activity—it's a continuous process. SentinelConfig makes that process sustainable and scalable.

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Maintained By**: Karanja Tracy, Lekishep Theophilus, Muhura Waweru
