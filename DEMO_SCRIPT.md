# SentinelConfig Demo Script - Screenplay Format

**Duration:** 3-4 minutes  
**Format:** Prescriptive click-by-click instructions  
**Objective:** Demonstrate compliance monitoring, drift remediation, system management, policy upload, and data persistence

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

## ACT 1: Dashboard Overview (30 seconds)

### NARRATOR (You):
> "Welcome to **SentinelConfig** - an automated security hardening platform. Let me show you how it monitors CIS Benchmark compliance across our infrastructure."

### ACTION: Point to the screen
- Move your mouse cursor to the top of the dashboard

### NARRATOR:
> "At the top, we have our key performance indicators."

### ACTION: Hover over each stats card
1. **Move cursor to "Compliance Score" card**
   - SAY: *"We're maintaining a 67% compliance rate across 3 systems."*
   
2. **Move cursor to "Active Drifts" card**
   - SAY: *"But we have 1 active drift - a red flag that needs immediate attention."*
   
3. **Move cursor to "Last Audit" card**
   - SAY: *"Our systems are continuously monitored - last audit was 12 minutes ago."*

### ACTION: Scroll down slightly
- Show the systems table

### NARRATOR:
> "Here's our systems table. Notice **db-node-02** has a red 'Drift Detected' badge. Let's investigate."

---

## ACT 2: Drift Investigation & Remediation (40 seconds)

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
> "Behind the scenes, SentinelConfig uses Terraform to apply the correct configuration. And there we go - **db-node-02** is now compliant. The data is automatically saved to browser storage."

---

## ACT 3: Adding a New System (40 seconds)

### SCENARIO B: Data Entry & Persistence

### ACTION 1: Navigate to Systems view
- **CLICK** **"Systems"** in the left sidebar

### NARRATOR:
> "Let's navigate to the Systems view for a detailed look at our infrastructure."

### ACTION 2: Show the table
- **WAIT** for view to load
- **SCROLL** down slightly to show the full table

### NARRATOR:
> "Here we have a comprehensive table with hostname, IP, OS version, CIS profile, last scan time, and compliance status for all managed systems."

### ACTION 3: Click Add System
- **CLICK** the blue **"Add System"** button in the top right

### NARRATOR:
> "Now I'll add a new system to our infrastructure."

### ACTION 4: Fill the form - Hostname
- **CLICK** in the "Hostname" input field
- **TYPE**: `staging-worker-01`

### ACTION 5: Fill the form - IP Address
- **CLICK** in the "IP Address" input field
- **TYPE**: `10.0.10.50`

### ACTION 6: Fill the form - OS
- **CLICK** the "Operating System" dropdown
- **SELECT**: **"Ubuntu 22.04 LTS"** (it's the first option, just leave it)

### NARRATOR:
> "I'm adding a new Ubuntu server called staging-worker-01 with IP 10.0.10.50."

### ACTION 7: Submit the form
- **CLICK** the blue **"Add System"** button at the bottom

### ACTION 8: Watch the result
- **WATCH** modal close
- **WATCH** toast notification: "System 'staging-worker-01' added successfully!"
- **SCROLL** down to the bottom of the table

### NARRATOR:
> "Perfect! The new system appears at the bottom of the table with a status of 'Compliant' and shows the current timestamp. This data is now persisted in localStorage."

---

## ACT 4: Policies Deep Dive & Upload (50 seconds)

### ACTION 1: Navigate to Policies
- **CLICK** **"Policies (OPA)"** in the left sidebar

### NARRATOR:
> "Let's look at the rule engine that powers our compliance checking. These are Open Policy Agent policies written in Rego."

### ACTION 2: Show policies list
- Move cursor over the policies list on the left

### NARRATOR:
> "We have 5 comprehensive policies covering SSH security, password quality, filesystem configuration, network hardening, and audit logging."

### ACTION 3: Select a policy
- **CLICK** on **"CIS 5.2 SSH Server"** in the policy list

### ACTION 4: Show the code
- **WAIT** for code viewer to appear
- **SCROLL** within the code viewer slightly

### NARRATOR:
> "Here's the actual Rego code with syntax highlighting. These are the rules that detected our SSH drift earlier. Notice the CIS control badges at the top - 5.2.1, 5.2.2, 5.2.10, and so on."

### ACTION 5: Point out features
- Move cursor to line numbers
- Move cursor to syntax highlighting

### NARRATOR:
> "This is policy-as-code - our security rules are version-controlled, tested, and portable across any stack. OPA is used by companies like Netflix and Pinterest."


### ACTION 1: Navigate to Settings
- **CLICK** **"Settings"** in the left sidebar

### NARRATOR:
> "Finally, let's configure some system settings."

### ACTION 2: Change scan frequency
- **CLICK** the "Scan Frequency" dropdown
- **SELECT**: **"Weekly"**

### NARRATOR:
> "I'm changing scan frequency to weekly."

### ACTION 3: Toggle Azure
- **SCROLL** down to Cloud Provider Integration section
- **CLICK** the **Azure** toggle switch (it's currently OFF, click to turn it ON)

### NARRATOR:
> "And I'll enable Azure cloud scanning."

### ACTION 4: Observe the state
- **WAIT** 1 second
- Point to the Azure toggle - it should be blue/ON

### NARRATOR:
> "Notice Azure is now ON - blue toggle switch."

### ACTION 5: Save settings
- **SCROLL** to find the "Save Changes" button
- **CLICK** it

### ACTION 6: Watch save confirmation
- **WATCH** toast notification: "Settings saved successfully!"

### NARRATOR:
> "Settings are saved and persisted in browser storage, so they'll remain even if we reload the page or close the browser."

---

## ACT 6: Dashboard Summary (15 seconds)

### ACTION 1: Return to Dashboard
- **CLICK** **"Dashboard"** in the sidebar

### NARRATOR:
> "Let me show you one final thing."

### ACTION 2: Point to stats
- Move cursor to **"Active Drifts"** card

### NARRATOR:
> "Notice we now have **zero** active drifts because we remediated db-node-02, and the compliance score automatically updated to 100%. Everything is connected and updates in real-time."

### ACTION 3: Show systems table
- **SCROLL** down to show the systems table

### NARRATOR:
> "All three systems are now showing green Compliant badges. The platform continuously monitors, detects issues, and enables one-click fixes."

---

## CLOSING (15 seconds)

### NARRATOR:
> "To summarize: **SentinelConfig** gives you continuous compliance monitoring, instant drift detection, automated remediation, extensible policy-as-code with OPA, and full data persistence. This transforms security from manual toil into an automated, enforceable process. Thank you."

### ACTION: Pause on Dashboard view
- Leave the dashboard visible for questions

---

## Troubleshooting Guide

### If something goes wrong during the demo:

**Problem:** Modal doesn't open when clicking drift badge  
**Fix:** The system might already be compliant. Clear localStorage and refresh to reset demo state.

**Problem:** New system doesn't appear  
**Fix:** Scroll down in the table - new systems are added at the bottom.

**Problem:** New policy doesn't appear  
**Fix:** Check the policies list on the left - it should increment from 5 to 6 policies. The new policy will be at the bottom.

**Problem:** Can't see the toast notifications  
**Fix:** They appear in the top-right corner for 3 seconds. Look quickly!

**Problem:** Upload Policy button doesn't work  
**Fix:** Make sure you're on the Policies view. The button is in the top right.

---

## Step-by-Step Demo Flows

### QUICK FLOW (2 minutes):
1. Dashboard walkthrough (20s)
2. Click drift → Remediate (30s)
3. Add system: staging-worker-01 (40s)
4. Settings: change to Weekly, toggle Azure, save (30s)

### FULL FLOW (4 minutes):
1. Dashboard walkthrough (20s)
2. Drift investigation and remediation (40s)
3. Add system: staging-worker-01 (40s)
4. Policies: view code + upload CIS 6.2 (50s)
5. Settings configuration (30s)
6. Dashboard summary (15s)

### COMPREHENSIVE FLOW (5 minutes):
All of the above + detailed explanations at each step

---

## Mouse & Keyboard Actions Table

| Step | Action Type | Target | What to Do |
|------|------------|--------|------------|
| Pre | Keyboard | Browser | F5 (Refresh) |
| Pre | Keyboard | DevTools | F12 (Open) |
| Pre | Mouse | DevTools | Clear localStorage |
| 1.1 | Mouse | Drift Badge | Click "Drift Detected" |
| 1.2 | Mouse | Modal | Click "Remediate" |
| 2.1 | Mouse | Sidebar | Click "Systems" |
| 2.2 | Mouse | Button | Click "Add System" |
| 2.3 | Keyboard | Input | Type "staging-worker-01" |
| 2.4 | Keyboard | Input | Type "10.0.10.50" |
| 2.5 | Mouse | Button | Click "Add System" (submit) |
| 3.1 | Mouse | Sidebar | Click "Policies (OPA)" |
| 3.2 | Mouse | Policy List | Click "CIS 5.2 SSH Server" |
| 3.3 | Mouse | Button | Click "Upload Policy" |
| 3.4 | Keyboard | Input | Type "CIS 6.2 System Logging" |
| 3.5 | Keyboard | Textarea | Type "Ensures auditd is configured" |
| 3.6 | Mouse | Button | Click "Upload Policy" (submit) |
| 4.1 | Mouse | Sidebar | Click "Settings" |
| 4.2 | Mouse | Dropdown | Select "Weekly" |
| 4.3 | Mouse | Toggle | Click Azure toggle |
| 4.4 | Mouse | Button | Click "Save Changes" |
| 5.1 | Mouse | Sidebar | Click "Dashboard" |

---

## Dialogue Script (Copy-Paste Ready)

For presenters who want exact words:

**Opening:**  
"Welcome to SentinelConfig - an automated security hardening platform. Let me show you how it monitors CIS Benchmark compliance across our infrastructure."

**Stats Cards:**  
"At the top, we have our key performance indicators. We're maintaining a 67% compliance rate across 3 systems. But we have 1 active drift - a red flag that needs immediate attention. Our systems are continuously monitored - last audit was 12 minutes ago."

**Drift Detection:**  
"Here's our systems table. Notice db-node-02 has a red 'Drift Detected' badge. Let's investigate. [CLICK] A modal opens showing the detailed audit report. The issue is CIS control 5.2.10 - SSH root login is not disabled. This is a critical security vulnerability."

**Code Diff:**  
"The configuration diff shows exactly what's wrong. Expected: PermitRootLogin no - but the actual value is yes. Someone manually enabled root login. We get a clear explanation of why this matters."

**Remediation:**  
"Now, instead of SSHing into the server manually, I'll fix this with one click. [CLICK REMEDIATE] Behind the scenes, SentinelConfig uses Terraform to apply the correct configuration. And there we go - db-node-02 is now compliant."

**Add System:**  
"Let's navigate to the Systems view. [CLICK] Here we have a comprehensive table with full system details. Now I'll add a new system. [CLICK ADD] I'm adding a new Ubuntu server called staging-worker-01 with IP 10.0.10.50. [SUBMIT] Perfect! The new system appears at the bottom with a Compliant status."

**Policies:**  
"Let's look at the rule engine. [CLICK POLICIES] These are Open Policy Agent policies written in Rego. We have 5 comprehensive policies. [CLICK SSH] Here's the actual code with syntax highlighting. This is policy-as-code - version-controlled and portable."

**Upload Policy:**  
"Now let me show you how easy it is to add custom policies. [CLICK UPLOAD POLICY] I'm creating a new policy for system logging - CIS 6.2. [TYPE NAME AND DESCRIPTION] [CLICK UPLOAD] And there it is - our new policy immediately appears in the list with 6 total policies now. This demonstrates how teams can quickly extend the platform with custom compliance rules."

**Settings:**  
"Finally, let's configure some settings. [CLICK SETTINGS] I'm changing scan frequency to weekly [SELECT] and enabling Azure scanning [TOGGLE]. Notice Azure is now ON. [CLICK SAVE] Settings saved and persisted."

**Closing:**  
"To summarize: SentinelConfig gives you continuous monitoring, instant drift detection, automated remediation, extensible policy-as-code, and full data persistence. This transforms security from manual toil into an automated process. Thank you."

---

**END OF SCREENPLAY**

*Good luck with your demo! Follow these instructions exactly and you'll deliver a professional, impressive presentation.*
