---
title: Chapter 5 - The Robot Body (URDF)
sidebar_label: Week 5 - Robot Body
sidebar_position: 5
---

# Chapter 5: The Robot Body (URDF)

**Focus**: Unified Robot Description Format and The TF Tree.

:::info[Digital DNA]
Before a robot exists, it exists as **URDF**. This XML file defines every bone (Link) and muscle (Joint). If the URDF is wrong, the physics simulation will explode.
:::

## 5.1 Anatomy of a URDF

### Links (Bones)
A link has three parts:
1.  **Visual**: What it looks like (Mesh/Shape).
2.  **Collision**: The simplified shape for physics (Box/Cylinder).
3.  **Inertial**: Mass and Center of Mass (`Ixx`).

### Joints (Muscles)
Joints connect links.
*   **Revolute**: Rotates (Knee). Limits: [-1.5, 1.5].
*   **Continuous**: Rotates forever (Wheel).
*   **Fixed**: No movement (Camera mount).

```xml
<joint name="knee_joint" type="revolute">
    <parent link="thigh"/>
    <child link="shin"/>
    <axis xyz="0 1 0"/> <!-- Rotate around Y -->
    <origin xyz="0 0 -0.4"/> <!-- At the bottom of thigh -->
</joint>
```

## 5.2 The TF Tree (Transforms)

ROS 2 maintains a live tree of coordinates.

```mermaid
graph TD
    map --> odom
    odom --> base_footprint
    base_footprint --> base_link
    base_link --> torso_link
    torso_link --> head_link
    torso_link --> left_arm_link
    torso_link --> right_arm_link
    head_link --> camera_optical_frame
```

*   **Global Frame (`map`)**: Fixed world.
*   **Odometry (`odom`)**: Where the robot started. Drifts over time.
*   **Robot (`base_link`)**: The center of the robot.

## 5.3 Xacro (Macros)

Writing raw XML is tedious. **Xacro** is URDF with Python logic.

```xml
<xacro:macro name="leg" params="side reflect">
    <link name="${side}_leg"> ... </link>
    <joint name="${side}_hip" ... >
        <origin y="${reflect * 0.1}" />
    </joint>
</xacro:macro>

<!-- Create two legs -->
<xacro:leg side="left" reflect="1"/>
<xacro:leg side="right" reflect="-1"/>
```

## Assignment 5: Design Your Avatar
1.  **Create Package**: `ros2 pkg create my_bot_description`.
2.  **Write URDF**: Design a simple "R2-D2" style robot.
    *   Cylinder Body.
    *   Sphere Head.
    *   Two Wheels.
    *   One Caster (Sphere).
3.  **Launch**: Use `urdf_tutorial` display launch.
4.  **Joint State Publisher**: Use the GUI sliders to move the head and wheels. Observe the TF frames moving in RViz.