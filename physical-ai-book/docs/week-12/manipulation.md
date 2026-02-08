---
title: Week 12 - Manipulation
sidebar_position: 12
---

# Week 12: Manipulation & Grasping

**Focus**: Interacting with Objects.

## 12.1 MoveIt 2

The standard motion planning framework.
*   **OMPL**: The library that calculates collision-free paths.
*   **Planning Scene**: The map of the world (Table, Obstacles).

## 12.2 Pick and Place Pipeline

1.  **Perception**: Find the "Mug" pose $(x, y, z, q)$.
2.  **Pre-Grasp**: Move hand 10cm *before* the mug.
3.  **Approach**: Move linearly to the mug.
4.  **Grasp**: Close fingers.
5.  **Lift**: Move up.
6.  **Retreat**: Move back.

## 12.3 Servoing (Visual Servoing)

Using the camera in the hand loop.
"Move left until the mug is in the center of the image."
This compensates for calibration errors.

## Assignment 12: Clean the Table
1.  Spawn a table with a Cube and a Sphere in Isaac Sim.
2.  Use MoveIt 2 to define the Table as a "Collision Object".
3.  Plan a path to pick up the Cube and drop it on the floor.
