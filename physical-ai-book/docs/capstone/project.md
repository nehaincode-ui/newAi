---
sidebar_position: 10
---

# Capstone Project: The Autonomous Humanoid

**Goal**: A simulated robot receives a voice command, plans a path, navigates obstacles, identifies an object, and manipulates it.

## The Scenario
You are in a simulated kitchen (Isaac Sim / Gazebo).
**Command**: "The guests are thirsty. Find the soda can and bring it to the table."

## The Pipeline
1.  **Hear (Whisper)**: Convert audio to text.
2.  **Think (LLM/VLA)**: Parse "guests thirsty" -> "Goal: Fetch Soda".
3.  **Explore (Nav2)**: Navigate the kitchen map.
4.  **See (Isaac ROS)**: Use Object Detection to find the "Soda Can".
5.  **Plan (MoveIt 2)**: Calculate arm trajectory to grasp the can.
6.  **Act (ROS 2 Control)**: Execute the grasp and move to the table.

## Grading Criteria
*   **System Integration (40%)**: Do all ROS 2 nodes talk to each other?
*   **Perception (20%)**: Does it correctly identify the object?
*   **Autonomy (20%)**: Does it navigate without human joystick control?
*   **Interaction (20%)**: Latency of the voice response.

## Sim-to-Real Bonus
Deploy the perception logic to the Jetson Orin Nano + Camera kit and demonstrate it detecting a real soda can on your desk.
