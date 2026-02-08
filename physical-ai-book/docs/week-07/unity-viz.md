---
title: Week 7 - Unity Visualization
sidebar_position: 7
---

# Week 7: High Fidelity Visualization (Unity)

**Focus**: Bridging ROS 2 with Game Engines.

## 7.1 Why Unity?

Gazebo is great for physics, but ugly. Unity (and Unreal) looks real.
For **Sim-to-Real**, visual fidelity matters. If the simulation looks like a cartoon, your computer vision model won't work in the real world (The **Domain Gap**).

## 7.2 ROS-TCP-Connector

Unity Robotics Hub provides a connector.
1.  **ROS Side**: `ros2 launch ros_tcp_endpoint endpoint.launch.py`.
2.  **Unity Side**: The "ROS Connection" prefab.

## 7.3 Importing URDF to Unity

1.  Use the **URDF Importer** package in Unity.
2.  Import your robot. It automatically adds:
    *   `ArticulationBody` components (Unity's physics joints).
    *   `UrdfRobot` script.

## 7.4 Synthetic Data Generation

We can use Unity Perception package to generate 10,000 images of a "Soda Can" with perfect bounding boxes (Ground Truth).
This is how we train AI models without labeling data by hand.

## Assignment 7: The Virtual Showroom
1.  Import your Humanoid into a Unity Scene.
2.  Add a script to subscribe to `/joint_states`.
3.  Control the robot from a ROS 2 terminal and watch it move in Unity.
