---
title: Chapter 11 - Humanoid Kinematics
sidebar_label: Week 11 - Kinematics
sidebar_position: 11
---

# Chapter 11: The Mathematics of Motion

**Focus**: Kinematics, Dynamics, and not falling over.

:::info[The Inverted Pendulum]
A humanoid robot is just a broomstick balanced on a finger. It is inherently unstable. We must constantly adjust the "finger" (feet) to keep the "broom" (torso) upright.
:::

## 11.1 Forward Kinematics (FK)

**"I set the hip to 30° and knee to -45°. Where is my foot?"**
We multiply Homogeneous Transformation Matrices ($4 \times 4$).

```math
T_{\text{foot}} = T_{\text{hip}} \times T_{\text{thigh}} \times T_{\text{shin}}
```
## 11.2 Inverse Kinematics (IK)

**"I want my foot at (0.5, 0.2, 0). What angles do I need?"**
This is harder. There might be multiple solutions (elbow up vs elbow down) or no solution (target too far).
We use numerical solvers like **KDL** or **Pinocchio**.

## 11.3 The ZMP (Zero Moment Point)

To walk, we must keep the **Center of Mass (CoM)** inside the **Support Polygon**.
*   **Support Polygon**: The shape drawn by the feet touching the ground.
*   **Static Walking**: CoM stays strictly over the active foot. Slow.
*   **Dynamic Walking (ZMP)**: We allow the CoM to "fall" forward, but we catch it with the next step.

## 11.4 Unitree SDK & Python

Controlling the Unitree G1/Go2.

```python
import unitree_legged_sdk as sdk
import math

# Create UDP connection
udp = sdk.UDP(sdk.LOWLevel)
cmd = sdk.LowCmd()
state = sdk.LowState()
udp.InitCmdData(cmd)

while True:
    udp.Recv()
    udp.GetRecv(state)
    
    # Read Joint 3 (Rear Right Knee)
    q = state.motorState[3].q
    print(f"Knee Angle: {q}")
    
    # PD Control: Torque = Kp*(target - current) + Kd*(0 - velocity)
    kp = 20.0
    kd = 0.5
    target = 0.0 # Straight leg
    torque = kp * (target - q) - kd * state.motorState[3].dq

    cmd.motorCmd[3].tau = torque
    udp.Send(cmd)
```

## Assignment 11: The Squat
1.  **Setup**: Suspend the robot (G1 or Go2) on a stand.
2.  **Safe Mode**: Set Kp to a low value (5.0).
3.  **Trajectory**: Generate a Sine Wave for the hip/knee/ankle joints that keeps the foot parallel to the body.
4.  **Execute**: Run the script. The legs should retract and extend smoothly.
5.  **Sim-to-Real**: Test in Isaac Sim first! Real motors can overheat if your math fights the mechanical limits.