---
title: Chapter 3 - The Nervous System
sidebar_label: Week 3 - ROS 2
sidebar_position: 3
---

# Chapter 3: The Nervous System (ROS 2)

**Focus**: Nodes, Topics, and Professional Code Structure.

:::info[The Middleware]
**ROS 2 (Robot Operating System)** is not an OS (like Windows). It is **Middleware**. It is the plumbing that lets a Python script (Brain) talk to a C++ driver (Camera) without crashing.
:::

## 3.1 The Graph Architecture

Robotics software is a distributed system. We break complex tasks into small, isolated programs called **Nodes**.

```mermaid
graph TD
    Camera[Camera Driver Node] -->|/camera/rgb/image_raw| Perception[YOLO Detector Node]
    Perception -->|/vision/detections| Logic[Behavior Tree Node]
    Logic -->|/cmd_vel| Motor[Motor Controller Node]
    
    subgraph "The Graph"
    Camera
    Perception
    Logic
    Motor
    end
    
    style Camera fill:#00f3ff,stroke:#fff
    style Logic fill:#bd00ff,stroke:#fff
```

*   **Nodes**: Executables.
*   **Topics**: The wires connecting them. (Pub/Sub).
*   **Messages**: The data packet types (e.g., `sensor_msgs/Image`).

## 3.2 Developing a Professional Node

In the real world, we don't just write scripts. We write **Object-Oriented Classes** that inherit from `rclpy.node.Node`.

### 1. Create the Package
```bash
# Go to your workspace source folder
cd ~/ros2_ws/src
# Create package with build type 'ament_python'
ros2 pkg create --build-type ament_python my_robot_brain
```

### 2. The Publisher (Sensor Simulation)
Create `sensor_node.py`:

```python
#!/usr/bin/env python3
import rclpy
from rclpy.node import Node
from std_msgs.msg import String, Float32
import random

class TemperatureSensor(Node):
    """
    Simulates a hardware sensor publishing data at 10Hz.
    """
    def __init__(self):
        super().__init__('temp_sensor_node')
        
        # Create Publisher
        # Topic: /sensors/temp
        # Type: Float32
        # Queue Size: 10 (If listener is slow, keep 10 msgs)
        self.publisher_ = self.create_publisher(Float32, '/sensors/temp', 10)
        
        # Timer (The Heartbeat)
        timer_period = 0.1  # 0.1 seconds = 10Hz
        self.timer = self.create_timer(timer_period, self.publish_data)
        
        self.get_logger().info('Sensor Node Started. Publishing to /sensors/temp')

    def publish_data(self):
        """Callback function triggered by timer."""
        msg = Float32()
        # Simulate noisy data: 25.0 +/- 2.0
        msg.data = 25.0 + random.uniform(-2.0, 2.0)
        
        self.publisher_.publish(msg)
        # Logging (Don't use print!)
        self.get_logger().debug(f'Published: {msg.data:.2f} C')

def main(args=None):
    rclpy.init(args=args)
    node = TemperatureSensor()
    try:
        rclpy.spin(node) # Keep the node alive
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()
```

### 3. The Subscriber (The Brain)
Create `brain_node.py`:

```python
#!/usr/bin/env python3
import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32

class CoolingSystem(Node):
    def __init__(self):
        super().__init__('cooling_system_node')
        
        self.subscription = self.create_subscription(
            Float32,
            '/sensors/temp',
            self.decision_callback,
            10)
            
    def decision_callback(self, msg):
        current_temp = msg.data
        if current_temp > 26.5:
            self.get_logger().warn(f'OVERHEAT! Temp: {current_temp:.2f} -> Fan ON')
        else:
            self.get_logger().info(f'Normal: {current_temp:.2f} -> Fan OFF')

def main(args=None):
    rclpy.init(args=args)
    node = CoolingSystem()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()
```

## 3.3 Quality of Service (QoS)

In ROS 1, everything was TCP (Reliable). In ROS 2 (DDS), we can tune the connection.

*   **Reliable**: "I need every packet." (e.g., Robot Mode: IDLE -> WALK).
*   **Best Effort**: "If you miss a packet, drop it." (e.g., Camera stream at 60fps).

:::warning[Compatibility Trap]
A **Reliable** Subscriber cannot connect to a **Best Effort** Publisher.
Ideally, use `qos_profile_sensor_data` for sensors.
:::

```python
from rclpy.qos import QoSProfile, ReliabilityPolicy

qos = QoSProfile(depth=10, reliability=ReliabilityPolicy.BEST_EFFORT)
self.pub = self.create_publisher(Image, '/camera/raw', qos)
```

## Assignment 3: The Thermostat
1.  Build the package (`colcon build`).
2.  Source the setup file (`source install/setup.bash`).
3.  Run the sensor in Terminal 1.
4.  Run the brain in Terminal 2.
5.  **Challenge**: Modify the sensor to drift upwards over time. Watch the brain trigger the "OVERHEAT" warning.