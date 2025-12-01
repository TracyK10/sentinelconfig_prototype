package cis.ssh

import future.keywords.if
import future.keywords.contains
import future.keywords.in

# CIS 5.2.2: Ensure SSH Protocol is set to 2
# Description: Older versions of SSH support two different protocols: SSH1 and SSH2.
# SSH1 suffers from insecurities that do not affect SSH2.
# Rationale: SSH v1 suffers from insecurities that do not affect SSH v2.
deny[msg] {
    input.sshd_config.Protocol
    input.sshd_config.Protocol != "2"
    msg := "CIS 5.2.2 FAILED: SSH Protocol must be set to 2 (Protocol 2)"
}

deny[msg] {
    not input.sshd_config.Protocol
    msg := "CIS 5.2.2 FAILED: SSH Protocol directive is missing from sshd_config"
}

# CIS 5.2.10: Ensure SSH root login is disabled
# Description: The PermitRootLogin parameter specifies if the root user can log in using SSH.
# Rationale: Disallowing root logins over SSH requires system admins to authenticate using
# their own individual account, then escalating to root via sudo or su.
deny[msg] {
    input.sshd_config.PermitRootLogin
    input.sshd_config.PermitRootLogin != "no"
    msg := "CIS 5.2.10 FAILED: SSH root login must be disabled (PermitRootLogin no)"
}

deny[msg] {
    not input.sshd_config.PermitRootLogin
    msg := "CIS 5.2.10 FAILED: PermitRootLogin directive is missing from sshd_config"
}

# Additional SSH hardening checks
deny[msg] {
    input.sshd_config.PermitEmptyPasswords
    input.sshd_config.PermitEmptyPasswords != "no"
    msg := "SSH HARDENING: Empty passwords must be disabled (PermitEmptyPasswords no)"
}

deny[msg] {
    input.sshd_config.MaxAuthTries
    to_number(input.sshd_config.MaxAuthTries) > 4
    msg := "SSH HARDENING: MaxAuthTries should be 4 or less"
}

# Helper function to convert string to number
to_number(str) = num {
    num := to_number(str)
}
