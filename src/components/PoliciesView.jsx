import { useState } from 'react';
import { Upload, FileCode, CheckCircle } from 'lucide-react';
import PolicyCodeViewer from './PolicyCodeViewer';
import UploadPolicyModal from './UploadPolicyModal';
import Toast from './Toast';

const PoliciesView = () => {
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const initialPolicies = [
    {
      id: 1,
      name: 'CIS 5.2 SSH Server',
      description: 'Ensure SSH server is configured securely according to CIS benchmarks',
      controls: ['5.2.1', '5.2.2', '5.2.3', '5.2.10', '5.2.15'],
      status: 'Active',
      code: `package cis.ssh

import future.keywords.if

# CIS 5.2.10: Ensure SSH root login is disabled
deny[msg] {
    input.sshd_config.PermitRootLogin != "no"
    msg := "SSH root login must be disabled (PermitRootLogin no)"
}

# CIS 5.2.15: Ensure SSH warning banner is configured
deny[msg] {
    not input.sshd_config.Banner
    msg := "SSH warning banner must be configured"
}

# CIS 5.2.3: Ensure permissions on SSH private host key files are configured
deny[msg] {
    key := input.ssh_host_keys[_]
    key.permissions != "0600"
    msg := sprintf("SSH host key %v must have 0600 permissions", [key.path])
}`,
    },
    {
      id: 2,
      name: 'CIS 5.3 Password Quality',
      description: 'Configure password quality requirements and policies',
      controls: ['5.3.1', '5.3.2', '5.3.3', '5.3.4'],
      status: 'Active',
      code: `package cis.password

import future.keywords.if

# CIS 5.3.1: Ensure password creation requirements are configured
deny[msg] {
    input.pam_pwquality.minlen < 14
    msg := "Minimum password length must be at least 14 characters"
}

deny[msg] {
    input.pam_pwquality.dcredit > -1
    msg := "At least one digit must be required in passwords"
}

deny[msg] {
    input.pam_pwquality.ucredit > -1
    msg := "At least one uppercase character must be required"
}

deny[msg] {
    input.pam_pwquality.lcredit > -1
    msg := "At least one lowercase character must be required"
}`,
    },
    {
      id: 3,
      name: 'CIS 1.1 Filesystem Configuration',
      description: 'Ensure filesystem partitions are configured properly',
      controls: ['1.1.1', '1.1.2', '1.1.3', '1.1.4', '1.1.5'],
      status: 'Active',
      code: `package cis.filesystem

import future.keywords.if

# CIS 1.1.2: Ensure /tmp is configured
deny[msg] {
    not input.mounts["/tmp"]
    msg := "/tmp must be configured as a separate partition"
}

# CIS 1.1.3: Ensure noexec option set on /tmp partition
deny[msg] {
    mount := input.mounts["/tmp"]
    not contains(mount.options, "noexec")
    msg := "/tmp partition must be mounted with noexec option"
}

# CIS 1.1.4: Ensure nosuid option set on /tmp partition
deny[msg] {
    mount := input.mounts["/tmp"]
    not contains(mount.options, "nosuid")
    msg := "/tmp partition must be mounted with nosuid option"
}

contains(arr, elem) {
    arr[_] == elem
}`,
    },
    {
      id: 4,
      name: 'CIS 3.1 Network Configuration',
      description: 'Configure network parameters for host-only systems',
      controls: ['3.1.1', '3.1.2', '3.2.1', '3.2.2'],
      status: 'Active',
      code: `package cis.network

import future.keywords.if

# CIS 3.1.1: Ensure IP forwarding is disabled
deny[msg] {
    input.sysctl["net.ipv4.ip_forward"] != "0"
    msg := "IP forwarding must be disabled"
}

# CIS 3.1.2: Ensure packet redirect sending is disabled
deny[msg] {
    input.sysctl["net.ipv4.conf.all.send_redirects"] != "0"
    msg := "Packet redirect sending must be disabled"
}

# CIS 3.2.1: Ensure source routed packets are not accepted
deny[msg] {
    input.sysctl["net.ipv4.conf.all.accept_source_route"] != "0"
    msg := "Source routed packets must not be accepted"
}`,
    },
    {
      id: 5,
      name: 'CIS 4.1 Logging and Auditing',
      description: 'Configure system logging and audit daemon',
      controls: ['4.1.1', '4.1.2', '4.1.3'],
      status: 'Active',
      code: `package cis.audit

import future.keywords.if

# CIS 4.1.1: Ensure auditing is enabled
deny[msg] {
    not input.services.auditd.enabled
    msg := "auditd service must be enabled"
}

# CIS 4.1.2: Ensure audit log storage size is configured
deny[msg] {
    input.auditd_config.max_log_file < 8
    msg := "Audit log max_log_file must be at least 8 MB"
}

# CIS 4.1.3: Ensure audit logs are not automatically deleted
deny[msg] {
    input.auditd_config.max_log_file_action == "rotate"
    msg := "Audit logs must not be automatically deleted (use keep_logs)"
}`,
    },
    {
      id: 6,
      name: 'CIS 1.2 Bootloader Configuration',
      description: 'Ensure bootloader password and permissions are configured',
      controls: ['1.2.1', '1.2.2', '1.2.3'],
      status: 'Active',
      code: `package cis.bootloader

import future.keywords.if

# CIS 1.2.1: Ensure bootloader password is set
deny[msg] {
    not input.grub_config.password_set
    msg := "Bootloader password must be configured"
}

# CIS 1.2.2: Ensure permissions on bootloader config are configured
deny[msg] {
    input.grub_file_permissions != "0600"
    msg := "Bootloader config file must have 0600 permissions"
}

# CIS 1.2.3: Ensure authentication required for single user mode
deny[msg] {
    not input.single_user_auth_required
    msg := "Authentication must be required for single user mode"
}`,
    },
    {
      id: 7,
      name: 'CIS 2.1 Inetd Services',
      description: 'Ensure unnecessary services are disabled',
      controls: ['2.1.1', '2.1.2', '2.1.3', '2.1.4'],
      status: 'Active',
      code: `package cis.inetd

import future.keywords.if

# CIS 2.1.1: Ensure xinetd is not installed
deny[msg] {
    input.packages.xinetd.installed
    msg := "xinetd package must not be installed"
}

# CIS 2.1.2: Ensure openbsd-inetd is not installed
deny[msg] {
    input.packages["openbsd-inetd"].installed
    msg := "openbsd-inetd package must not be installed"
}

# CIS 2.1.3: Ensure rsh service is not enabled
deny[msg] {
    input.services.rsh.enabled
    msg := "rsh service must be disabled"
}

# CIS 2.1.4: Ensure telnet service is not enabled
deny[msg] {
    input.services.telnet.enabled
    msg := "telnet service must be disabled - use SSH instead"
}`,
    },
    {
      id: 8,
      name: 'CIS 6.1 System Maintenance',
      description: 'Ensure system file permissions and ownership are configured',
      controls: ['6.1.1', '6.1.2', '6.1.3', '6.1.10'],
      status: 'Active',
      code: `package cis.maintenance

import future.keywords.if

# CIS 6.1.1: Ensure permissions on /etc/passwd are configured
deny[msg] {
    input.file_permissions["/etc/passwd"] != "0644"
    msg := "/etc/passwd must have 0644 permissions"
}

# CIS 6.1.2: Ensure permissions on /etc/shadow are configured
deny[msg] {
    input.file_permissions["/etc/shadow"] != "0000"
    msg := "/etc/shadow must have 0000 permissions"
}

# CIS 6.1.3: Ensure permissions on /etc/group are configured
deny[msg] {
    input.file_permissions["/etc/group"] != "0644"
    msg := "/etc/group must have 0644 permissions"
}

# CIS 6.1.10: Ensure no world writable files exist
deny[msg] {
    file := input.world_writable_files[_]
    msg := sprintf("World writable file found: %v", [file.path])
}`,
    },
  ];

  const [policies, setPolicies] = useState(initialPolicies);

  const handleUploadPolicy = (newPolicy) => {
    // Add new policy to the list
    setPolicies([...policies, newPolicy]);
    
    // Show success toast
    setToast({
      visible: true,
      message: 'Policy validated and uploaded!',
      type: 'success',
    });

    // Auto-select the newly uploaded policy
    setSelectedPolicy(newPolicy);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Policies (OPA)
          </h1>
          <p className="text-gray-600 mt-2">
            Manage Open Policy Agent (OPA) rules for CIS Benchmark compliance
          </p>
        </div>
        <button 
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          <Upload className="w-5 h-5" />
          Upload Policy
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Policies List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Active Policies ({policies.length})
              </h3>
            </div>
            <div className="divide-y divide-gray-200">
              {policies.map((policy) => (
                <button
                  key={policy.id}
                  onClick={() => setSelectedPolicy(policy)}
                  className={`w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors ${
                    selectedPolicy?.id === policy.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FileCode
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        selectedPolicy?.id === policy.id
                          ? 'text-blue-600'
                          : 'text-gray-400'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          selectedPolicy?.id === policy.id
                            ? 'text-blue-900'
                            : 'text-gray-900'
                        }`}
                      >
                        {policy.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {policy.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span className="text-xs text-green-600 font-medium">
                          {policy.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Policy Viewer */}
        <div className="lg:col-span-2">
          {selectedPolicy ? (
            <PolicyCodeViewer policy={selectedPolicy} />
          ) : (
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
              <FileCode className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Policy Selected
              </h3>
              <p className="text-gray-500">
                Select a policy from the list to view its Rego code
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Policy Modal */}
      <UploadPolicyModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadPolicy={handleUploadPolicy}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
};

export default PoliciesView;
