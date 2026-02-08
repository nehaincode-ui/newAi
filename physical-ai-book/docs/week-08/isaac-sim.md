---
title: Chapter 8 - The Digital Twin
sidebar_label: Week 8 - Isaac Sim
sidebar_position: 8
---

# Chapter 8: The Digital Twin (NVIDIA Isaac Sim)

**Focus**: Photorealistic Simulation, Synthetic Data, and Sim-to-Real.

:::info[The Omniverse]
**Isaac Sim** is not just a simulator. It is a **Virtual World** built on USD (Universal Scene Description) and rendered with RTX Ray Tracing. It allows us to train robots in "The Matrix" before they are born.
:::

## 8.1 Isaac Sim Architecture (Version 4.5+)

Isaac Sim 4.5 introduces massive improvements for humanoid robotics.

*   **USD (Universal Scene Description)**: The file format developed by Pixar. It allows us to layer data.
    *   *Layer 1*: The Robot Geometry (Mesh).
    *   *Layer 2*: The Physics Properties (Mass, Friction).
    *   *Layer 3*: The Sensors (Lidar rays).
*   **PhysX 5**: GPU-accelerated physics. We can simulate **Deformable Objects** (soft rubber, cables) which is critical for manipulation.
*   **Fabric**: A low-level API to bypass the scene graph for massive speed (simulating 1000 robots at once).

## 8.2 Importing Your Robot (The New URDF Importer)

In older versions, importing URDFs was painful. Version 4.5+ fixes this.

### Step-by-Step Import
1.  **Launch**: Open Isaac Sim from the Omniverse Launcher.
2.  **Menu**: `Isaac Utils` -> `Workflows` -> `URDF Importer`.
3.  **Input File**: Select your `humanoid.urdf`.
4.  **Config**:
    *   *Fix Base Link*: Uncheck this (Humanoids move!).
    *   *Joint Drive Type*: Set to `Force` (Torque control) or `Position` (Servo control).
    *   *Self Collision*: Enable this so the robot's arms don't pass through its body.
5.  **Import**: Click `Import`. The robot appears as a USD Asset.

## 8.3 Project GR00T (Generalist Robot 00 Technology)

**GR00T** is NVIDIA's foundation model for humanoids. It is a brain pre-trained on millions of hours of simulation.

*   **GR00T-Mimic**: The ability to learn from human demonstration.
    *   *Workflow*: Wear a VR headset (Apple Vision Pro). Perform a task (pick up box). Record the "Neural Trajectory". Train the robot to mimic it.
*   **GR00T-Gen**: Generative AI that builds environments. "Create a cluttered living room" -> Isaac Sim spawns a room with randomized couches and trash.

## 8.4 Isaac Lab (The Gym)

To train a walking policy, we use **Reinforcement Learning**.
**Isaac Lab** (formerly Orbit) is the framework.

```python
# Example: Configuring a Humanoid Environment
from omni.isaac.lab.envs import ManagerBasedRLEnvCfg

@configclass
class HumanoidWalkCfg(ManagerBasedRLEnvCfg):
    # 1. The Scene
    scene = InteractiveSceneCfg(num_envs=4096, env_spacing=5.0)
    
    # 2. The Robot
    robot = ArticulationCfg(
        prim_path="/World/envs/env_.*/Robot",
        spawn=sim_utils.UsdFileCfg(usd_path="path/to/humanoid.usd"),
        actuators={
            "legs": ImplicitActuatorCfg(
                joint_names_expr=["hip_.*", "knee_.*", "ankle_.*"],
                stiffness=100.0, damping=5.0
            )
        }
    )
```

## Assignment 8: The First Steps
1.  **Scene Setup**: Create a "Ground Plane" with physics.
2.  **Import**: Import the **Unitree G1** (or a simple biped) via URDF.
3.  **Physics Inspection**: Open the "Physics Inspector". Grab the robot with your mouse (Shift + Click). Drag it up and drop it.
    *   *Check*: Does it bounce? (Restitution). Does it slide? (Friction).
4.  **Sensor**: Add a `Camera` Prim to the robot head. Open the "Camera View" window to see what the robot sees.