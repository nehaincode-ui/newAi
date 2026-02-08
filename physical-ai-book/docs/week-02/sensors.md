---
title: Chapter 2 - The Sensorium
sidebar_label: Week 2 - Sensors
sidebar_position: 2
---

# Chapter 2: The Sensorium (Lidar, Depth, IMU)

**Focus**: The Mathematics of Perception.

:::info[Sensory Overload]
A robot doesn't "see" a chair. It sees 307,200 pixels (640x480) refreshing 30 times a second. Our job is to compress this massive stream of data into a single state: **"Safe to Walk"** or **"Stop"**.
:::

## 2.1 Lidar (Light Detection and Ranging)

The "Gold Standard" for navigation. A laser spins at 10Hz, measuring the Time of Flight (ToF) of light pulses.

### The Math
A single Lidar point is Polar: $(r, \theta)$.
We convert it to Cartesian $(x, y)$ for the robot:
$$
x = r \cdot \cos(\theta) \\
y = r \cdot \sin(\theta)
$$

### Hands-On: Visualizing the Laser Scan
1.  **Launch**: `ros2 launch sllidar_ros2 sllidar_launch.py`
2.  **Topic**: `/scan` (Type: `sensor_msgs/LaserScan`).
3.  **RViz**: Add `LaserScan`. Style it as "Points" size 0.05. Color "Axis Z".

:::warning[The Glass Problem]
Lidar passes through glass. A robot will confidently drive through a patio door because it sees "Infinity" distance. We need Sonar or Cameras to detect glass.
:::

## 2.2 RGB-D Cameras (Intel RealSense)

Lidar is 2D. The world is 3D. We need **Depth**.
Stereo cameras use two lenses to calculate disparity (parallax).

### The Point Cloud
Data type: `sensor_msgs/PointCloud2`.
It's a list of points $(x, y, z, r, g, b)$.
*   **Size**: A VGA cloud is ~9MB/frame. At 30FPS, that's **270MB/s**.
*   **Bandwidth**: This will choke Wi-Fi. Process it on the Edge (Jetson)!

## 2.3 The Inner Ear (IMU)

**Inertial Measurement Unit**.
Usually a 6-DOF (Degree of Freedom) chip:
1.  **Accelerometer**: Measures Force ($F = ma$). Gravity is a force ($9.81 m/s^2$).
2.  **Gyroscope**: Measures Rotation Rate ($\omega$ in rad/s).

### Sensor Fusion (Madgwick Filter)
*   Accel tells you "Down" (Gravity vector). It is noisy.
*   Gyro tells you "How much I turned". It drifts (integration error).
*   **Fusion**: Combine them to get a stable **Quaternion** $(x, y, z, w)$.

```python
# Pseudo-code for Complementary Filter
angle = 0.98 * (angle + gyro * dt) + 0.02 * accel_angle
```

## Assignment 2: The Digital Twin
1.  **Record**: Use `ros2 bag record -a` to record a walk around your lab.
2.  **Replay**: `ros2 bag play my_bag`.
3.  **Visualize**: Open RViz2 on your laptop (offline). Configure a ".rviz" config file that overlays the Camera Image on top of the Lidar Scan.
4.  **Analysis**: Find a spot where Lidar and Camera disagree (e.g., a shiny metal trash can). Who is right?