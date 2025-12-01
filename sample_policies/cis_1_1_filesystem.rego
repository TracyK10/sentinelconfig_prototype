package cis.filesystem

import future.keywords.if
import future.keywords.contains

# CIS 1.1.1: Ensure mounting of cramfs filesystems is disabled
# Description: The cramfs filesystem type is a compressed read-only Linux filesystem
# embedded in small footprint systems. A cramfs image can be used without having to
# first decompress the image.
# Rationale: Removing support for unneeded filesystem types reduces the local attack
# surface of the system. If this filesystem type is not needed, disable it.

# Check if cramfs module is disabled in modprobe configuration
deny[msg] {
    not input.modprobe.cramfs_disabled
    msg := "CIS 1.1.1 FAILED: cramfs module must be disabled via modprobe (install cramfs /bin/true)"
}

# Check if cramfs module is currently loaded
deny[msg] {
    input.loaded_modules
    "cramfs" in input.loaded_modules
    msg := "CIS 1.1.1 FAILED: cramfs module is currently loaded in kernel"
}

# Check if cramfs is blacklisted
deny[msg] {
    input.modprobe.cramfs_disabled == false
    msg := "CIS 1.1.1 FAILED: cramfs must be blacklisted in /etc/modprobe.d/"
}

# Verify the filesystem is not in /etc/fstab
deny[msg] {
    mount := input.fstab[_]
    mount.filesystem_type == "cramfs"
    msg := sprintf("CIS 1.1.1 FAILED: cramfs filesystem found in /etc/fstab at %v", [mount.mount_point])
}

# Comprehensive remediation check
compliant {
    input.modprobe.cramfs_disabled == true
    not "cramfs" in input.loaded_modules
    not has_cramfs_in_fstab
}

has_cramfs_in_fstab {
    mount := input.fstab[_]
    mount.filesystem_type == "cramfs"
}

# Additional filesystem hardening recommendations
deny[msg] {
    input.modprobe.freevxfs_disabled == false
    msg := "FILESYSTEM HARDENING: freevxfs should also be disabled (CIS 1.1.2)"
}

deny[msg] {
    input.modprobe.jffs2_disabled == false
    msg := "FILESYSTEM HARDENING: jffs2 should also be disabled (CIS 1.1.3)"
}

deny[msg] {
    input.modprobe.hfs_disabled == false  
    msg := "FILESYSTEM HARDENING: hfs should also be disabled (CIS 1.1.4)"
}

deny[msg] {
    input.modprobe.hfsplus_disabled == false
    msg := "FILESYSTEM HARDENING: hfsplus should also be disabled (CIS 1.1.5)"
}
