---
title: Week 10 - Reinforcement Learning
sidebar_position: 10
---

# Week 10: Reinforcement Learning (Isaac Lab)

**Focus**: Training Policies via Massive Parallelism.

## 10.1 The RL Paradigm

Instead of coding "Lift Right Leg", we define a **Reward Function**.
*   **Reward**: Moving forward (+1), Staying Upright (+0.1).
*   **Penalty**: Falling (-10), Using too much energy (-0.01).

The AI (PPO Algorithm) plays the "game" millions of times until it learns to walk.

## 10.2 Isaac Lab (formerly Orbit)

Isaac Lab allows us to simulate **4096 robots simultaneously** on one GPU.
This creates "millions of years" of experience in minutes.

## 10.3 Domain Randomization

To prevent overfitting to the simulation (The Sim-to-Real Gap), we randomize:
*   **Friction**: Make the floor slippery/sticky.
*   **Mass**: Make the robot heavier/lighter.
*   **Push**: Randomly shove the robot.

If the policy survives this, it is robust enough for the real world.

## Assignment 10: Train a Walker
1.  Open `isaac_lab`.
2.  Select the `Humanoid-Walk-v0` task.
3.  Start training. Watch the "Reward Curve" go up.
4.  After 1 hour, visualize the policy. The robot should walk (stumble) forward.
