# SentinelConfig Demo Script - Screenplay Format

**Duration:** 5-6 minutes  
**Format:** Prescriptive click-by-click instructions  
**Objective:** Demonstrate compliance monitoring, drift simulation, remediation, system inspection, policy management, and interactive features

> 📖 **Documentation:** See [APP_DOCUMENTATION.md](APP_DOCUMENTATION.md) for detailed feature explanations

---

## Pre-Demo Checklist

- [ ] Development server is running (`npm run dev`)
- [ ] Browser open to http://localhost:5173/
- [ ] Browser is in full screen (F11)
- [ ] Console is closed (F12 to toggle)
- [ ] You are on the **Dashboard** view
- [ ] **IMPORTANT:** Clear localStorage to start fresh:
  - Press F12 to open DevTools
  - Go to "Application" tab → "Local Storage" → http://localhost:5173
  - Right-click → "Clear"
  - Press F12 to close DevTools
  - Refresh the page (F5)

---

## ACT 1: Dashboard Overview & Fleet Status (40 seconds)

### NARRATOR (You):
> "Welcome to **SentinelConfig** - an automated security hardening platform. Let me show you how it monitors CIS Benchmark compliance across our infrastructure."

### ACTION: Point to the screen
- Move your mouse cursor to the top of the dashboard

### NARRATOR:
> "At the top, we have our key performance indicators."

### ACTION: Hover over each stats card
1. **Move cursor to "Compliance Score" card**
   - SAY: *"We're maintaining a 67% compliance rate across 12 managed systems."*
   
2. **Move cursor to "Active Drifts" card**
   - SAY: *"But we have 4 active drifts - red flags that need immediate attention."*
   
3. **Move cursor to "Last Audit" card**
   - SAY: *"Our systems are continuously monitored - last audits range from 3 to 58 minutes ago."*

### ACTION: Scroll down slightly
- Show the systems table

### NARRATOR:
> "Here's our managed fleet - 12 systems across diverse infrastructure: web servers, databases, API gateways, worker nodes, storage, mail relay, monitoring, load balancer, VPN, and backup systems. Notice the mix of red 'Drift Detected' and green 'Compliant' badges."

---

## ACT 2: Drift Investigation & Remediation (45 seconds)

### SCENARIO A: Drift Remediation

### ACTION 1: Click the drift badge
- **CLICK** on the red **"Drift Detected"** badge in the **db-node-02** row

### NARRATOR:
> "A modal opens showing the detailed audit report."

### ACTION 2: Read the modal contents (pause 2 seconds)
- Let the audience see the modal

### NARRATOR:
> "The issue is **CIS control 5.2.10** - SSH root login is not disabled. This is a critical security vulnerability."

### ACTION 3: Point to the code diff
- Move cursor to highlight the diff section

### NARRATOR:
> "The configuration diff shows exactly what's wrong. Expected: `PermitRootLogin no` - but the actual value is `yes`. Someone manually enabled root login."

### ACTION 4: Point to recommendation
- Move cursor to the blue recommendation box

### NARRATOR:
> "We get a clear explanation of why this matters - it prevents direct root access and enforces sudo usage for administrative tasks."

### ACTION 5: Click Remediate
- **CLICK** the blue **"Remediate"** button

### NARRATOR:
> "Now, instead of SSHing into the server manually, I'll fix this with one click."

### ACTION 6: Watch the sequence
- **WATCH** the modal close
- **WATCH** the toast notification appear: "Fixing configuration..."
- **WAIT** 1.5 seconds
- **WATCH** the status change from red to green

### NARRATOR:
> "Behind the scenes, SentinelConfig uses Terraform to apply the correct configuration. And there we go - **db-node-02** is now compliant. The compliance score updated from 67% to 75%."

---

## ACT 3: Compliant System Inspection (30 seconds)

### SCENARIO B: Viewing Compliant System Details

### ACTION 1: Click a compliant system
- **CLICK** on the green **"Compliant"** badge in the **monitor-prometheus-01** row

### NARRATOR:
> "Unlike traditional tools that only show failures, SentinelConfig lets you inspect compliant systems too."

### ACTION 2: Review the modal
- **WAIT** for System Details modal to appear
- **OBSERVE** the green theme and shield icon

### NARRATOR:
> "The System Details modal shows this Ubuntu server at 10.0.6.25 is passing all security controls."

### ACTION 3: Scroll through passing controls
- **SCROLL** slightly within modal to show all 6 controls

### NARRATOR:
> "Here are 6 CIS controls that are passing: SSH Protocol 2, SSH root login disabled, cramfs filesystem disabled, IP forwarding disabled, auditd enabled, and password complexity configured. All green checkmarks."

### ACTION 4: Point to the info box
- Move cursor to the blue "Secure Baseline Active" box

### NARRATOR:
> "The system confirms it's fully compliant with the CIS Ubuntu Linux 22.04 Benchmark. No  action required."

### ACTION 5: Close modal
- **CLICK** the "Close" button

---

## ACT 4: Drift Simulation (Chaos Mode) (40 seconds)

### SCENARIO C: Dynamic Drift Injection

### NARRATOR:
> "Now let me show you something unique - we can simulate configuration drift in real-time to demonstrate how the system reacts."

### ACTION 1: Point to Simulate Drift button
- Move cursor to the orange/red **"⚠️ Simulate Drift"** button

### NARRATOR:
> "This Chaos Mode feature randomly selects a compliant system and injects drift."

### ACTION 2: Click Simulate Drift
- **CLICK** the **"⚠️ Simulate Drift"** button

### ACTION 3: Watch the reaction
- **WATCH** toast notification: "⚠️ Configuration drift injected into [hostname]!"
- **OBSERVE** which system turned red (e.g., "worker-node-01")
- **OBSERVE** Compliance Score drop (75% → 67%)
- **OBSERVE** Active Drifts increase (3 → 4)

### NARRATOR:
> "And there it is - worker-node-01 just went from compliant to drift detected. The compliance score immediately dropped to 67%, and our active drift count increased. This demonstrates real-time monitoring and instant feedback."

### ACTION 4: Show the newly drifted system
- **SCROLL** to find the system that just turned red
- **POINT** to its red badge

### NARRATOR:
> "In a real environment, this would trigger alerts to the security team, create a ticket, and potentially auto-remediate depending on your policies."

---

## ACT 5: Adding a New System (40 seconds)

### SCENARIO D: Fleet Expansion

### ACTION 1: Navigate to Systems view
- **CLICK** **"Systems"** in the left sidebar

### NARRATOR:
> "Let's look at our complete fleet inventory."

### ACTION 2: Show the table
- **WAIT** for view to load
- **SCROLL** to show all 12 systems

### NARRATOR:
> "Here we have comprehensive details: hostname, IP address, OS version, CIS profile, last scan timestamp, and compliance status for all 12 managed systems."

### ACTION 3: Click Add System
- **CLICK** the blue **"Add System"** button in the top right

### NARRATOR:
> "Now I'll onboard a new system to our infrastructure."

### ACTION 4: Fill the form - Hostname
- **CLICK** in the "Hostname" input field
- **TYPE**: `prod-db-03`

### ACTION 5: Fill the form - IP Address
- **CLICK** in the "IP Address" input field
- **TYPE**: `10.0.1.50`

### ACTION 6: Fill the form - OS
- **CLICK** the "Operating System" dropdown
- **SELECT**: **"Ubuntu 22.04 LTS"**

### NARRATOR:
> "I'm adding a new production database server - prod-db-03 with IP 10.0.1.50."

### ACTION 7: Submit the form
- **CLICK** the blue **"Add System"** button at the bottom

### ACTION 8: Watch the result
- **WATCH** modal close
- **WATCH** toast notification: "System 'prod-db-03' added successfully!"
- **SCROLL** down to the bottom of the table

### NARRATOR:
> "Perfect! The new system appears at the bottom with a status of 'Compliant' and shows the current timestamp. We now have 13 systems in our fleet."

---

## ACT 6: Policies Deep Dive (50 seconds)

### ACTION 1: Navigate to Policies
- **CLICK** **"Policies (OPA)"** in the left sidebar

### NARRATOR:
> "Let's examine the rule engine that powers our compliance checking."

### ACTION 2: Show policies count
- **POINT** to "Active Policies (8)" header

### NARRATOR:
> "We have 8 comprehensive CIS policies covering SSH security, password quality, filesystem configuration, network hardening, logging and auditing, bootloader configuration, inetd services, and system maintenance."

### ACTION 3: Select a policy
- **CLICK** on **"CIS 5.2 SSH Server"** in the policy list

### ACTION 4: Show the code
- **WAIT** for code viewer to appear
- **SCROLL** within the code viewer slightly

### NARRATOR:
> "Here's the actual Rego code with syntax highlighting. These are the rules that detected our SSH drift earlier. Notice the CIS control badges at the top - 5.2.1, 5.2.2, 5.2.3, 5.2.10, and 5.2.15."

### ACTION 5: Browse other policies
- **CLICK** on **"CIS 6.1 System Maintenance"**
- **WAIT** for code to load

### NARRATOR:
> "Here's another policy focusing on system file permissions - ensuring /etc/passwd, /etc/shadow, and /etc/group have correct permissions, and detecting world-writable files."

### ACTION 6: Point out policy-as-code benefits
- Move cursor over the code

### NARRATOR:
> "This is policy-as-code in action - our security rules are version-controlled, testable, and portable. OPA is used by companies like Netflix and Pinterest."

---

## ACT 7: Run New Benchmark (25 seconds)

### ACTION 1: Return to Dashboard
- **CLICK** "SentinelConfig" logo in sidebar (or click "Dashboard")

### NARRATOR:
> "Notice I can click the logo to quickly return to the dashboard from anywhere."

### ACTION 2: Click Run New Benchmark
- **CLICK** the blue **"Run New Benchmark"** button

### NARRATOR:
> "Let me trigger a full infrastructure scan."

### ACTION 3: Watch the process
- **OBSERVE** button text change to "Running..."  
- **WATCH** toast: "Scanning infrastructure..."
- **WAIT** 2 seconds
- **WATCH** toast: "Benchmark complete. Fleet status updated."

### ACTION 4: Show updated timestamps
- **SCROLL** through systems table
- **POINT** to "Last Checked" column

### NARRATOR:
> "All systems now show 'Just now' for their last check time. In a real environment, this would connect to your infrastructure via SSH or cloud APIs to fetch actual configuration data."

---

## ACT 8: Settings Configuration (30 seconds)

### SCENARIO E: Platform Configuration

### ACTION 1: Navigate to Settings
- **CLICK** **"Settings"** in the left sidebar

### NARRATOR:
> "Finally, let's configure some operational parameters."

### ACTION 2: Change scan frequency
- **CLICK** the "Scan Frequency" dropdown
- **SELECT**: **"Weekly"**

### NARRATOR:
> "I'm changing the scan frequency to weekly for this environment."

### ACTION 3: Toggle Azure
- **SCROLL** down to Cloud Provider Integration section
- **CLICK** the **Azure** toggle switch (turn it ON)

### NARRATOR:
> "And I'll enable Azure cloud scanning to discover and audit Azure VMs."

### ACTION 4: Save settings
- **CLICK** the "Save Changes" button

### ACTION 5: Watch save confirmation
- **WATCH** toast notification: "Settings saved successfully!"

### NARRATOR:
> "Settings are persisted to browser storage and will remain even after page refresh."

---

## CLOSING (20 seconds)

### NARRATOR:
> "To summarize: **SentinelConfig** provides continuous compliance monitoring across your entire fleet, instant drift detection with simulation capabilities, one-click automated remediation, transparent policy-as-code with 8 comprehensive CIS policies, and full system inspection - whether compliant or drifted. This transforms security from manual toil into an automated, enforceable process."

### ACTION: Return to Dashboard
- **CLICK** "SentinelConfig" logo

### NARRATOR:
> "Thank you for watching. Questions?"

---

## Troubleshooting Guide

### If something goes wrong during the demo:

**Problem:** Modal doesn't open when clicking badges  
**Fix:** Refresh the page and ensure localStorage is cleared.

**Problem:** Simulate Drift says "No compliant systems available"  
**Fix:** You've drifted all systems. Remediate at least one first.

**Problem:** New system doesn't appear  
**Fix:** Scroll down in the table - new systems are added at the bottom.

**Problem:** Can't see the toast notifications  
**Fix:**They appear in the top-right corner for 3 seconds. Look quickly!

**Problem:** Clickable logo doesn't work  
**Fix:** Ensure you're clicking directly on the "SentinelConfig" text or shield icon.

---

## Quick Reference: Demo Flows

### MINIMAL FLOW (2 minutes):
1. Dashboard overview (20s)
2. Click drift → Remediate (30s)
3. Simulate Drift demonstration (30s)
4. Add system: prod-db-03 (40s)

### STANDARD FLOW (4 minutes):
1. Dashboard overview (30s)
2. Drift remediation (45s)
3. Compliant system inspection (30s)
4. Simulate Drift (40s)
5. Add system (40s)
6. Settings configuration (30s)

### COMPREHENSIVE FLOW (6 minutes):
All of the above + Policies deep dive (50s) + Run New Benchmark (25s)

---

## Feature Highlights

### 🎯 Interactive Features
- ✅ **12 Managed Systems** - Web, DB, API, Workers, Storage, Mail, Monitoring, Load Balancer, VPN, Backup
- ✅ **8 CIS Policies** - SSH, Password, Filesystem, Network, Audit, Bootloader, Inetd, Maintenance
- ✅ **Simulate Drift** - Dynamic chaos injection for live demos
- ✅ **Clickable Logo** - Quick navigation to Dashboard
- ✅ **Clickable Systems** - Both compliant AND drift systems are interactive
- ✅ **System Details Modal** - Inspect compliant systems with passing controls
- ✅ **Run Benchmark** - Simulate infrastructure scanning
- ✅ **Real-time Updates** - Compliance score and drift count update instantly
- ✅ **Data Persistence** - All changes saved to localStorage

### 📊 Starting State
- **Total Systems:** 12
- **Compliant:** 8 (67%)
- **Drifted:** 4 (db-node-02, api-gateway-01, storage-nas-01, vpn-server-01)
- **Active Policies:** 8
- **Compliance Score:** 67%

---

## Mouse & Keyboard Actions Reference

| Action | Target | Result |
|--------|--------|--------|
| Click red badge | Drifted system | Opens Drift Modal → Can remediate |
| Click green badge | Compliant system | Opens System Details Modal → View passing controls |
| Click "⚠️ Simulate Drift" | Dashboard button | Random compliant system → Drift injected |
| Click "Run New Benchmark" | Dashboard button | All systems timestamps → Updated to "Just now" |
| Click "SentinelConfig" logo | Sidebar | Navigate → Dashboard |
| Click "Remediate" | Drift Modal | System status → Compliant (Score increases) |
| Click "Add System" | Systems View | Add new system → Fleet expanded |
| Click "Upload Policy" | Policies View | Upload .rego file → Policy added |

---

**END OF DEMO SCRIPT**

*Good luck with your demo! This enhanced version showcases all the interactive features and realistic infrastructure management.*
