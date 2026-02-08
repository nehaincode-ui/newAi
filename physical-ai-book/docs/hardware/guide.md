---
sidebar_position: 2
---

# Hardware Requirements

This course sits at the intersection of Physics Simulation, Visual Perception, and Generative AI. It is computationally demanding.

## 1. The "Digital Twin" Workstation (Required)
*Each student needs a high-performance machine for NVIDIA Isaac Sim.*

*   **GPU**: NVIDIA RTX 4070 Ti (12GB VRAM) **Minimum**.
    *   *Ideal*: RTX 3090 / 4090 (24GB VRAM) for complex scenes and GR00T model training.
    *   *Why*: Isaac Sim requires Ray Tracing (RTX) and massive VRAM to load Universal Scene Description (USD) assets alongside VLA models.
*   **CPU**: Intel Core i7 (13th Gen+) or AMD Ryzen 9.
*   **RAM**: 64 GB DDR5 (32 GB minimum, but risky).
*   **OS**: Ubuntu 22.04 LTS (Mandatory for ROS 2 Humble/Iron).

:::warning
MacBooks (even M3 Max) and non-RTX Windows laptops are **NOT** supported for the core Simulation modules.
:::

## 2. The "Physical AI" Edge Kit
*For deploying the "Brain" without the full body (Module 3 & 4).*

*   **The Brain**: NVIDIA Jetson Orin Nano (8GB) or Orin NX (16GB).
    *   *Alternative*: **Jetson Thor** (Coming 2025) - specifically designed for humanoids with 800 TFLOPS.
    *   *Student Choice*: The **Orin Nano Super Dev Kit** (~$249) is the new budget standard.
*   **The Eyes**: Intel RealSense D435i or D455.
    *   Must include **IMU** for VSLAM (Visual SLAM).
*   **Voice**: ReSpeaker USB Mic Array (for Whisper integration).

## 3. The Robot Lab (Options)

### Option A: The Proxy (Budget)
*   **Robot**: Unitree Go2 Edu (~$1,800).
*   *Pros*: Durable, excellent ROS 2 support.
*   *Cons*: Quadruped, not Biped. Good for navigation/AI, bad for "Humanoid" kinematics.

### Option B: Miniature Humanoid
*   **Robot**: Unitree G1 (~$16k).
    *   *Note*: The G1 is a capable ROS 2 humanoid with "G1Pilot" support.
*   **Budget Alt**: Hiwonder TonyPi Pro (~$600).
    *   *Warning*: Raspberry Pi based. Cannot run Isaac ROS. Good for kinematics only.

### Option C: Cloud-Native Lab
*   **Instance**: AWS g5.2xlarge (A10G GPU).
*   **Cost**: ~$1.50/hour.
*   **Workflow**: Train in cloud, deploy weights to local Jetson.
