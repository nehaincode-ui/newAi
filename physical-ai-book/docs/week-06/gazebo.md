---
title: Week 6 - Gazebo Simulation
sidebar_position: 6
---

# Week 6: The Virtual World (Gazebo)

**Focus**: Physics Simulation, Inertia, and Friction.

## 6.1 Gazebo Classic vs Gazebo (Ignition)

We use the new **Gazebo** (formerly Ignition), as Classic is EOL.
*   **Physics Engine**: DART or Bullet. Calculates rigid body dynamics ($F=ma$).
*   **Rendering**: OGRE 2.1 (PBR materials).

## 6.2 Adding Physics to URDF

URDF is just visual. For Gazebo, we need collision and inertia.
1.  **Collision**: Simplified geometry (Mesh for Visual, Cylinder for Collision).
2.  **Inertial**: Mass and Matrix ($Ixx, Iyy, Izz$).
    *   *Warning*: If you put mass=0 or incorrect inertia, the simulation explodes.

### Example Inertia
```xml
<inertial>
  <mass value="5.0"/>
  <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
</inertial>
```

## 6.3 ros2_control

This is the bridge between ROS 2 and Gazebo.
1.  **Hardware Interface**: A plugin in Gazebo that mimics real motors.
2.  **Controller Manager**: A ROS 2 node that loads controllers (e.g., `joint_trajectory_controller`).

## Assignment 6: Spawn in Gazebo
1.  Create a launch file `sim.launch.py`.
2.  Include `ros_gz_sim` to start Gazebo.
3.  Spawn your Humanoid URDF.
4.  Apply a force to the torso and watch it fall (Gravity check).
