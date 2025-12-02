# SentinelConfig - Security Dashboard Prototype

A comprehensive React frontend prototype for a security dashboard application that automates security hardening based on CIS Benchmarks. Features full navigation, drift detection, drift simulation, automated remediation, and policy management.

> 📚 **Documentation:** See [APP_DOCUMENTATION.md](APP_DOCUMENTATION.md) for detailed feature explanations  
> 🎬 **Demo Guide:** Follow [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for a step-by-step walkthrough

## ✨ Features

### 🏠 Dashboard View
- 📊 **Real-time Compliance Monitoring** - Track compliance scores (67%) across 12 managed systems
- 🎯 **KPI Cards** - Compliance Score, Active Drifts (4), Last Audit timestamp
- 🔍 **Drift Detection** - Identify configuration deviations with detailed audit reports
- 🛠️ **Automated Remediation** - Fix compliance issues with one click
- ⚠️ **Simulate Drift (Chaos Mode)** - Inject drift into random compliant systems for demos
- 🔄 **Run New Benchmark** - Simulate infrastructure scanning with loading states
- 📈 **System Overview** - Quick status view of 12 managed systems
- 🖱️ **Clickable Systems** - Both drift AND compliant systems are interactive

### 🖥️ Systems View
- **Detailed Systems Table** - 12 managed systems with comprehensive information
  - Hostname, IP Address, OS Version, CIS Profile, Last Scan Date, Compliance Status
- **Smart Filtering** - Filter by All, Compliant, or Drift Detected
- **Add System Modal** - Onboard new systems with form validation
- **Multi-OS Support** - Ubuntu, RHEL, Debian, CentOS profiles
- **Compliant System Inspection** - View passing controls for compliant systems

### 📜 Policies (OPA) View
- **8 Active Policies** - Comprehensive CIS Benchmark coverage:
  - CIS 5.2 SSH Server Configuration
  - CIS 5.3 Password Quality
  - CIS 1.1 Filesystem Configuration
  - CIS 3.1 Network Configuration
  - CIS 4.1 Logging and Auditing
  - CIS 1.2 Bootloader Configuration ⭐ NEW
  - CIS 2.1 Inetd Services ⭐ NEW
  - CIS 6.1 System Maintenance ⭐ NEW
- **Syntax-Highlighted Code Viewer** - Professional Rego policy display
- **CIS Control Mapping** - Visual badges for each control
- **Policy Upload** - Upload real .rego files with validation

### ⚙️ Settings View
- **Scan Frequency** - Configure hourly, daily, or weekly scans
- **Email Notifications** - Set compliance alert recipients
- **Cloud Provider Integration** - Toggle AWS, Azure, GCP scanning
- **Persistent Settings** - Save configuration with Toast feedback

### 🎭 Interactive UI
- **Full Navigation** - Seamless switching between 4 views
- **Clickable Logo** - Click SentinelConfig logo to return to Dashboard
- **Active State Highlighting** - Visual feedback for current view
- **Toast Notifications** - Real-time action feedback
- **System Details Modal** - View compliant system passing controls
- **Drift Modal** - Detailed audit reports with remediation
- **Professional Design** - Enterprise-grade, clean interface

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## 🎬 Demo Flow

Follow the included **[DEMO_SCRIPT.md](DEMO_SCRIPT.md)** for a comprehensive 5-6 minute presentation:

1. **Dashboard Overview** (40s) - View KPIs, 12 systems, compliance score (67%)
2. **Drift Investigation** (45s) - Click red badge, review CIS 5.2.10 failure, remediate
3. **Compliant System Inspection** (30s) - Click green badge, view passing controls
4. **Simulate Drift (Chaos Mode)** (40s) - Inject drift, watch score drop dynamically
5. **Add New System** (40s) - Onboard prod-db-03 to fleet
6. **Policies Deep Dive** (50s) - View 8 OPA Rego policies with CIS controls
7. **Run Benchmark** (25s) - Simulate infrastructure scan, update timestamps
8. **Settings Configuration** (30s) - Adjust scan frequency and cloud providers

See [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for complete talking points and technical highlights.

## 🛠️ Tech Stack

- **React 19.2** - Frontend framework with hooks
- **Vite 7.2** - Lightning-fast build tool and dev server  
- **Tailwind CSS 4.1** - Utility-first styling
- **Lucide React** - Beautiful, consistent icons
- **Open Policy Agent (OPA)** - Policy-as-code framework (Rego)

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx              # Navigation with active states
│   ├── StatsCards.jsx           # Dashboard KPI cards
│   ├── SystemsTable.jsx         # Dashboard systems summary
│   ├── DriftModal.jsx           # Audit report modal
│   ├── Toast.jsx                # Global notifications
│   ├── SystemsView.jsx          # Full systems management
│   ├── AddSystemModal.jsx       # System onboarding form
│   ├── PoliciesView.jsx         # OPA policy manager
│   ├── PolicyCodeViewer.jsx     # Syntax-highlighted code
│   └── SettingsView.jsx         # Configuration panel
├── App.jsx                      # Main app with routing
└── index.css                    # Global Tailwind styles
```

## 🎯 User Flow Examples

### Drift Remediation Workflow
1. View Dashboard → See "1 Active Drift" (red)
2. Click "Drift Detected" badge on `db-node-02`
3. Review modal showing:
   - **Failed Control:** CIS 5.2.10 (SSH root login enabled)
   - **Config Diff:** Expected `PermitRootLogin no` vs Actual `yes`
   - **Recommendation:** Security best practices
4. Click "Remediate"
5. Watch status change from red to green
6. Toast notification confirms success

### Systems Management
1. Navigate to "Systems" view
2. See 8 managed systems with full details
3. Filter to "Drift Detected Only" → Shows 2 systems
4. Click "Add System" → Fill form (Hostname, IP, OS)
5. Submit to onboard new infrastructure

### Policy Review
1. Navigate to "Policies (OPA)" view
2. Browse 5 active policies
3. Click "CIS 5.2 SSH Server"
4. View syntax-highlighted Rego code
5. See mapped CIS controls (5.2.1, 5.2.2, 5.2.10, etc.)

### Configuration
1. Navigate to "Settings" view
2. Change scan frequency to "Hourly"
3. Update notification email
4. Toggle Azure scanning ON
5. Click "Save Changes" → Toast confirms saved

## 🎨 Design Highlights

- ✅ **Dark blue sidebar** (#1e3a8a) with white text
- ✅ **Light gray content area** (#f3f4f6)
- ✅ **Color-coded status badges** (green = compliant, red = drift)
- ✅ **Interactive hover effects** on all clickable elements
- ✅ **Smooth transitions** between views
- ✅ **Professional typography** and spacing
- ✅ **Responsive layouts** for all screen sizes
- ✅ **Enterprise-grade aesthetics** throughout

## 📊 Mock Data

### Systems (12 total)
- **8 Compliant:** web-server-01, cache-redis-01, worker-node-01, worker-node-02, mail-relay-01, monitor-prometheus-01, lb-haproxy-01, backup-server-01
- **4 Drift Detected:** db-node-02, api-gateway-01, storage-nas-01, vpn-server-01
- **OS Mix:** Ubuntu 22.04, RHEL 8.5, Debian 11
- **IP Ranges:** 10.0.1.x - 10.0.9.x
- **Initial Compliance:** 67% (8 compliant / 12 total)

### Policies (8 active)
- SSH Server (5 controls) - CIS 5.2
- Password Quality (4 controls) - CIS 5.3
- Filesystem Configuration (5 controls) - CIS 1.1
- Network Configuration (4 controls) - CIS 3.1
- Logging and Auditing (3 controls) - CIS 4.1
- Bootloader Configuration (3 controls) - CIS 1.2 ⭐ NEW
- Inetd Services (4 controls) - CIS 2.1 ⭐ NEW
- System Maintenance (4 controls) - CIS 6.1 ⭐ NEW

## 🔧 Available Scripts

- `npm run dev` - Start development server (port 5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Documentation

- **[DEMO_SCRIPT.md](DEMO_SCRIPT.md)** - Complete step-by-step presentation guide (5-6 minutes)
- **[APP_DOCUMENTATION.md](APP_DOCUMENTATION.md)** - Comprehensive feature documentation and security concepts
- **walkthrough.md** (in `.gemini` artifacts) - Technical implementation details
- **implementation_plan.md** (in `.gemini` artifacts) - Architecture and design decisions

## 🎓 Educational Context

This is an educational project for InfoSec coursework demonstrating:
- Security automation principles
- CIS Benchmark compliance
- Policy-as-code with OPA
- Infrastructure-as-code concepts
- Modern React development
- Enterprise UI/UX design

## 🔐 Security Features Demonstrated

1. **CIS Benchmark Mapping** - All controls reference official CIS standards
2. **Configuration Drift Detection** - Real-time monitoring of system state
3. **Automated Remediation** - Infrastructure-as-code fixes
4. **Policy-as-Code** - OPA Rego policies for portable security rules
5. **Audit Trail** - Detailed reporting of failures and fixes
6. **Multi-OS Support** - Platform-agnostic security controls

## 🚧 Future Enhancements

Potential additions:
- Backend API integration with real data
- Live WebSocket updates for real-time monitoring
- PDF export for compliance reports
- User authentication and RBAC
- Custom policy editor with Rego validation
- Scheduled scans with cron-like syntax
- Integration with AWS Config, Azure Policy, GCP Security Command Center
- Compliance framework support (HIPAA, PCI-DSS, SOC 2)

## 📝 License

Educational project for InfoSec coursework.

---

**Built with ❤️ for Security Automation**

*Transforming security from manual checklists to automated, enforceable processes.*
