# System Audit: ASUSTeK Vivobook_ASUSLaptop K3605ZF_K3605ZF

Audit date: 2026-12-15

## 1. Detected System Specs

| Category | Verified Specification |
| --- | --- |
| **System & Board** | ASUSTeK COMPUTER INC. `Vivobook_ASUSLaptop K3605ZF_K3605ZF` (`K3605ZF` baseboard), `x64-based PC` |
| **BIOS / Firmware** | `K3605ZF.317` (Release Date: `2026-05-12`), Boot Mode: `UEFI` |
| **Operating System** | Microsoft Windows 11 Home Single Language, Version `10.0.26300` (Build `26300`, 64-bit), Installed `2024-10-19` |
| **CPU** | 12th Gen Intel Core i5-12450H (`Intel64 Family 6 Model 154 Stepping 3`), 8 Cores / 12 Logical Processors, MaxClockSpeed `2000 MHz` (`~MHz`: `2496`) |
| **CPU ISA Flags** | `PAE`, `SSE2`, `NX`, `SSE3`, `CMPXCHG16B`, `SSSE3`, `SSE4.1`, `SSE4.2`, `AVX` — all `True` |
| **Virtualization** | `HypervisorPresent: True` (`Win32_Processor` reports `VirtualizationFirmwareEnabled: False` and `SecondLevelAddressTranslationExtensions: False`, which is expected when Windows hypervisor/VBS masks VMX/SLAT from the root OS; VirtualBox Host-Only adapter is also present) |
| **Memory (RAM)** | `16,833,912,832` bytes (~15.68 GiB / 16 GB): 2 × 8 GiB Samsung DDR4-3200 (`SMBIOSMemoryType: 26`, `BANK 0`). At snapshot: ~1.96 GiB physical free (`2,050,424` KB), ~2.19 GiB virtual free (`2,293,908` KB) |
| **GPU & Display** | **iGPU:** Intel UHD Graphics (`32.0.101.5542`, ~2.0 GiB WMI AdapterRAM) driving `1920x1200 @ 120 Hz`<br>**dGPU:** NVIDIA GeForce RTX 2050 (`32.0.16.2147`, ~4.0 GiB WMI AdapterRAM) |
| **Storage & Optical** | `NVMe INTEL SSDPEKNU512GZ` (512 GB class / ~476.9 GiB, `SSD`, `NVMe`, `GPT`, `Healthy`). Volumes: `C:` `OS` (~62.41 GiB free / ~274.22 GiB), `D:` `New Volume` (~95.66 GiB free / ~200.08 GiB), `MYASUS` FAT32 (~175.7 MiB free / 256 MiB), plus ~1.14 GiB NTFS system/recovery partition. No optical drive. |
| **Networking & USB** | **Wi-Fi:** MediaTek Wi-Fi 6E MT7902 (`Up`, `19.5 Mbps` link at snapshot)<br>**USB Wi-Fi:** Realtek RTL8188EU 802.11n USB 2.0 (`Up`, `72.2 Mbps`)<br>**Virtual/Other:** VirtualBox Host-Only (`1 Gbps`, `Up`), VeePN-TAP (`Disconnected`), no built-in physical RJ-45 Ethernet NIC<br>**USB:** Intel USB 3.10 eXtensible Host Controller (`xHCI`) |
| **Security & TPM** | `Trusted Platform Module 2.0` (`ACPI\MSFT0101\1`, Status `OK`). `bcdedit`, `Confirm-SecureBootUEFI`, and `Get-Tpm`/`Win32_Tpm` require Administrator privileges (not accessible in non-elevated session). |
| **Battery & Thermals** | Battery `A32-K55`, Status `2` (AC connected), `100%` charge. 4 `Numeric Sensor` probes report `Status: OK` (readings not exposed via WMI). |

---

## 2. Workload Suitability

### Agentic Workflows
- **Cloud / CLI Agents & IDE/LSP:** **Well suited.** The 8-core/12-thread i5-12450H, NVMe SSD, and 16 GB DDR4-3200 handle multi-repo indexing, language servers, TypeScript/Python/Rust toolchains, and concurrent agentic CLI sessions comfortably.
- **Memory Pressure Note:** At the time of the audit, only ~1.96 GiB of physical RAM was free, indicating heavy background memory usage (likely browsers, Electron IDEs, or VMs). Running multiple heavy IDE windows alongside Docker/WSL2 will hit swap on 16 GB unless background apps are trimmed.
- **WSL2 / Docker / VM Sandboxing:** **Supported.** `HypervisorPresent: True` confirms an active hypervisor layer, and VirtualBox is already installed. Note that running VirtualBox alongside Hyper-V/WSL2 can cause performance overhead unless VirtualBox uses the WHPX backend cleanly or WSL2/Docker Desktop is used natively.
- **Local AI / LLM Inference:** **Limited to small models.** With 16 GB system RAM, 4 GB VRAM on the RTX 2050, and `AVX` support, you can run small quantized models (e.g., 3B–7B GGUF via `llama.cpp`/Ollama, partially offloaded to the 4 GB RTX 2050) or small embedding/whisper models, but 14B+ models or heavy local coding LLMs will spill to system RAM and run slowly.

### Editing & Media Tasks
- **Video Editing:** **Capable for 1080p and light 4K.** The i5-12450H (Intel Quick Sync) paired with the NVIDIA RTX 2050 (4 GB VRAM, NVENC) handles 1080p timelines, H.264/HEVC hardware encode/decode, and moderate color grading well. Complex 4K multi-cam, heavy Fusion/After Effects compositions, or large 10-bit RAW projects will be constrained by 4 GB VRAM, 16 GB RAM, and ~158 GiB total free space across `C:` and `D:`.
- **Photo & Graphics:** **Well suited.** The 1920×1200 120 Hz display, 16 GB RAM, and RTX 2050 GPU acceleration handle Lightroom, Photoshop, Illustrator, and Figma smoothly.
- **Text, Audio & Light Code:** **Excellent.** Fast NVMe storage and 12 threads make DAWs (podcast/multitrack audio), markdown/docs, and general web/app development effortless.

---

## 3. OS Upgrade & Alternative Options

### Official Windows 11
- **Status:** **Already running and fully supported.** The system is currently on Windows 11 Home Single Language (`10.0.26300`), UEFI boot, TPM 2.0 (`ACPI\MSFT0101\1`), 12th Gen Intel CPU, and full `SSE4.2`/`AVX` support.
- **Note on Virtualization/Pro features:** Windows 11 Home lacks Hyper-V Manager and Group Policy Editor out of the box (though WSL2/Virtual Machine Platform work). Upgrading to **Windows 11 Pro** is only needed if you want BitLocker, native Hyper-V VMs, or RDP host support.

### Modded / Stripped Windows (Tiny11, Windows 10 IoT LTSC)
- **Tiny11 / Stripped Windows 11:** **Hardware-compatible, but unnecessary and risky.** Your laptop already meets every official Windows 11 requirement (including `SSE4.2`/`POPCNT` for 24H2+ and TPM 2.0). Using unofficial Tiny11 builds sacrifices Windows Update reliability, Defender/security baselines, and ASUS/NVIDIA driver integration for minimal gain on a 16 GB NVMe machine. If you want less bloat, debloating the official Windows 11 install (disabling startup apps, telemetry, and unused Store apps) is safer.
- **Windows 10 IoT Enterprise LTSC 2021:** **Not recommended.** 12th Gen Intel hybrid P/E-core scheduling (Intel Thread Director) is significantly better optimized in Windows 11 than Windows 10, and your MediaTek Wi-Fi 6E MT7902 + modern ASUS firmware are built primarily for Windows 11.

### Linux Distros
- **Compatibility:** **Good, with two hardware caveats to check:**
  1. **MediaTek Wi-Fi 6E MT7902:** Linux kernel support for the MT7902 chipset has historically been limited or missing in older kernels (you even have a Realtek RTL8188EU USB Wi-Fi adapter currently attached). Verify live-USB Wi-Fi detection before wiping Windows.
  2. **Hybrid Graphics (Intel UHD + RTX 2050):** Works well on modern distros (Ubuntu 24.04+, Fedora, Pop!_OS) using `nvidia-driver` + PRIME offload, with Wayland or X11 both supported on modern NVIDIA drivers.
- **Desktop Weight & Architecture:** Fully `x86-64-v3` capable (`AVX` present). Any modern desktop environment (GNOME, KDE Plasma, Cinnamon, or tiling WMs) will run smoothly on 16 GB RAM and NVMe.

---

## 4. Homelab / Home Server & Other Applications

- **Server Hardware Factors:**
  - **Networking:** No built-in RJ-45 Gigabit Ethernet port was detected (`MediaTek Wi-Fi 6E MT7902` at `19.5 Mbps` and `Realtek RTL8188EU` USB at `72.2 Mbps` are currently used). For any serious homelab/server role, a **USB 3.0 Gigabit Ethernet adapter** is strongly recommended.
  - **Storage & Compute:** 512 GB NVMe SSD is fast for OS/containers, though limited in bulk capacity. The i5-12450H supports `VT-x`/SLAT (masked in Windows WMI by the active hypervisor) and Intel Quick Sync, making it capable of containerization and hardware-accelerated transcoding.
  - **Power & Thermals:** Built-in `A32-K55` battery acts as a natural short-term UPS against brief power blips, though keeping a laptop plugged in 24/7 at 100% requires enabling ASUS Battery Health Charging (e.g., 60%–80% cap) to prevent battery swelling.
- **Suitable Homelab Services (if repurposed later):**
  - Docker / Podman container host (Pi-hole/AdGuard Home, WireGuard/Tailscale, Reverse Proxy, Home Assistant, MQTT, lightweight web apps).
  - Plex/Jellyfin media server with Intel Quick Sync hardware transcoding (paired with external USB 3.10 storage).
  - Local Git/CI runner or headless coding sandbox.
- **Unsuitable Workloads:**
  - Multi-drive ZFS/RAID NAS (single M.2 NVMe slot, no internal 3.5" bays, no built-in RJ-45).
  - Heavy multi-VM Proxmox clusters or large local LLM inference (16 GB RAM / 4 GB VRAM ceiling).
- **Practical Non-Server Uses:** Primary portable dev/agentic workstation, 1080p video/photo editing rig, or dual-boot Linux/Windows workstation.

---

## 5. Summary Recommendation

1. **Zero-Cost OS & Workflow Choice:** **Keep official Windows 11** (already installed and fully supported on this 12th Gen Intel + RTX 2050 + TPM 2.0 hardware). Skip Tiny11 and Windows 10 LTSC. Trim startup/background apps to reclaim RAM (only ~1.96 GiB was free at snapshot), and use **WSL2 (Ubuntu)** for Linux-native agentic CLI workflows and Docker containers.
2. **Highest-Impact Low-Cost Upgrades:**
   - **RAM Upgrade (if one SO-DIMM slot is upgradeable) or Memory Hygiene:** Check if one of the two 8 GB DDR4-3200 modules is soldered vs. socketed; upgrading to 24 GB or 32 GB (if supported) removes the #1 bottleneck for concurrent IDEs, WSL2, and video editing.
   - **Storage:** Keep at least 20–25% free on the 512 GB NVMe SSD (`C:` currently has ~62.4 GiB free) or add a 1 TB+ external USB 3.10 SSD for video footage and model weights.
   - **Networking (for server/large transfers):** Add a USB 3.0 Gigabit Ethernet adapter if you need reliable low-latency wired networking.

---

## 6. System Health & Issue Audit (2026-12-15)

A full read-only health check (System/Application Event Logs for the last 7 days, PnP devices, storage reliability, memory/pagefile, WLAN, services, battery, and Windows Defender) found **no failing physical hardware**, but identified **one recent BSOD** and several software/driver issues:

| Severity | Finding | Observed Evidence | Recommended Action |
| --- | --- | --- | --- |
| **Critical** | **BSOD Crash (2026-12-15 17:41)** | `WER-SystemErrorReporting` `1001` / `1019` (`0x0000007e`, `0xffffffffc0000005`), `Kernel-Power 41`, `EventLog 6008`: points to **`mtkwl6ex.sys`** (`MediaTek Wi-Fi 6E MT7902`, Driver `3.4.2.1304`, `2025-06-30`). Dump: `C:\WINDOWS\Minidump\121526-28109-01.dmp`. | Update or roll back the MediaTek MT7902 Wi-Fi driver via MyASUS / ASUS Support, or disable the onboard MT7902 if relying on the USB Wi-Fi adapter. |
| **Moderate** | **Dual Active Wi-Fi + Weak 5 GHz** | `Wi-Fi` (MT7902, 5 GHz, `-87 dBm` / 48%, `26 Mbps` TX) and `Wi-Fi 2` (Realtek RTL8188EU USB, 2.4 GHz, `-54 dBm` / 100%, `72.2 Mbps`) are both `connected` on `192.168.0.x` simultaneously. | Use one Wi-Fi interface at a time (disconnect or disable the weaker/unstable one) to avoid dual-gateway routing quirks. |
| **Moderate** | **High Memory Pressure** | ~2.70 GiB physical free out of 16 GB, with `Memory Compression` holding **2,000.1 MB**. Top consumers: `Discord`, `chrome`, `MsMpEng`, `Antigravity`, `Code`, `AsusMyASUS`. | Close unused browser tabs/Discord/MyASUS background helpers when running heavy IDE or editing sessions. |
| **Low** | **Crashing / Failing Background Services** | `GlideXNearService.exe` (`v3.1.12.0`) crashed 5× (`App Error 1000` / `SCM 7031`); `MoiveBox Video Service` (`C:\Program Files\MovieboxClient\MovieboxService.exe`) failed to start 17× (`SCM 7000`); `MapsBroker` failed 17× (`SCM 7023`). | Uninstall or update ASUS GlideX and MovieboxClient if unused; set `MapsBroker` startup to Manual. |
| **Low / Info** | **Boot/Driver Event Noise** | `BitLocker-Driver 24641` (48×), `Windows Firewall 2042` Config Read Failed (32×), `VBoxNetLwf 12` internal driver error (16×). | Reinstall/update VirtualBox if bridged networking is unstable; BitLocker/Firewall boot events are common noise on Windows 11 Home unless BitLocker or Firewall policies fail to load after boot. |
| **Healthy** | **Disk, PnP, Defender & Battery** | `NVMe INTEL SSDPEKNU512GZ` is `Healthy` (`OK`), no WHEA/disk errors, all 27 non-OK PnP entries are disconnected `CM_PROB_PHANTOM` devices, Defender Real-Time Protection is `True` (no full scan recorded yet), and Battery `A32-K55` is `100%` (`34,004 mWh` full charge). | Run a Windows Defender Full Scan periodically; no hardware replacement needed. |

