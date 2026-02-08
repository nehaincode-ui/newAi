---
title: Week 4 - Services & Actions
sidebar_position: 4
---

# Week 4: ROS 2 Services & Actions

**Focus**: Request/Response and Long-Running Tasks.

## 4.1 Services (Synchronous)

Topics are for streaming data (sensor data). **Services** are for asking questions.
*   **Pattern**: Client sends Request -> Server works -> Server sends Response.
*   **Blocking**: The Client usually waits (blocks) until the answer comes back.
*   **Use Case**: "Turn on the LED", "Reset Odometry", "Check Battery".

### Service Definition (.srv)
```text
# Request
int64 a
int64 b
---
# Response
int64 sum
```

## 4.2 Actions (Asynchronous)

What if the task takes 10 seconds? (e.g., "Rotate 90 degrees"). We can't block the code for 10 seconds.
**Actions** are complex:
1.  **Goal**: Client sends goal ("Go to Kitchen").
2.  **Feedback**: Server streams updates ("I am 50% there").
3.  **Result**: Server reports final status ("Arrived").
4.  **Cancel**: Client can cancel mid-way ("Stop!").

### Action Definition (.action)
```text
# Goal
float32 angle
---
# Result
float32 final_angle
---
# Feedback
float32 current_angle
```

## Assignment 4: The Navigation Action
1.  Implement an Action Server called `NavigateTo`.
2.  It accepts a goal (x, y).
3.  It simulates movement (sleeps for 5 seconds) while publishing feedback ("Moving...").
4.  It returns "Success".
5.  Call it from the CLI:
    ```bash
    ros2 action send_goal /navigate_to my_interfaces/action/NavigateTo "{x: 10, y: 5}"
    ```
