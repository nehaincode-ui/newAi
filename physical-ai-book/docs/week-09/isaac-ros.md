---
title: Week 9 - Isaac ROS Perception
sidebar_position: 9
---

# Week 9: The Edge Brain (Isaac ROS)

**Focus**: Hardware-Accelerated Perception on Jetson.

## 9.1 Hardware Acceleration (Nitros)

Standard ROS 2 nodes move data via CPU RAM.
**Isaac ROS** uses **Nitros** (NVIDIA Isaac Transport for ROS).
*   Zero-copy transfer between GPU and CPU.
*   Data stays in VRAM.

## 9.2 VSLAM (Visual SLAM)

**Simultaneous Localization and Mapping**.
*   **Input**: Stereo Camera (RealSense) + IMU.
*   **Output**: Map (Occupancy Grid) + Pose (Where am I?).
*   **Node**: `isaac_ros_visual_slam`.

It tracks "Visual Features" (corners, edges) to calculate movement.

## 9.3 Nvblox

3D Reconstruction.
*   Converts Depth Image -> 3D Signed Distance Field (TSDF) -> Mesh.
*   Used for obstacle avoidance. It sees the table leg, not just the wall.

## Assignment 9: Mapping the Room
1.  Flash your Jetson with JetPack 6.0.
2.  Run the `isaac_ros_visual_slam` container.
3.  Walk around your room with the RealSense.
4.  Visualize the map being built in RViz (on your laptop via Wi-Fi).
