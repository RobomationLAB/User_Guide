---
title: Preview
---

# Preview

**Preview** is the area that supports robot coding — checking the **robot connection status**, the code, the camera, the console, and so on.  
Preview is made up of the **Connections · 3D Simulation · Python Preview · Camera · Console** tabs.  
Below we explain the features available in each tab.

## Connections {#robot-status}

<BlockImage module="program/Preview" id="robot-connected" /><br>

In the Connections tab you can check the information of the robots that are currently connected.   
If you click **Show Real-time Sensor Value**, you can check the robot's sensor values in real time as a graph or as numbers.  

<BlockImage module="program/Preview" id="robot-sensor" /><br>

1. You can select the sensor to inspect; the kinds of sensor supported differ from robot to robot.  
Depending on the sensor you select, the graph and the way the data is shown change automatically to match that sensor's values. 

2. You can select how many seconds apart to check or record the sensor values.  
Depending on the interval you select, the maximum time over which data can be recorded and shown on the graph changes. 
3. If you hover the mouse over the sensor graph, you can also see the sensor value at that point in time in real time. 
4. Start/stop recording: records the sensor data. 
5. Export: saves the recorded sensor data (.csv) and the graph view (.png) as files.  
This feature is available only after you have recorded data. 
6. Capture: saves the current graph view (.png) in real time.  
You can record how the sensor values change, and save the recorded data file and the graph view as files.    

<br>

## 3D Simulation {#3d-simulator}

<BlockImage module="program/Preview" id="simulator" /><br>

In the 3D Simulation tab you can see the robots you added to the program on a 3D view and run the code you wrote on a virtual robot.  

This feature is available only **when you have added a robot that supports 3D simulation to the program**.  

If you have not added a supported robot, the tab shows the notice below.  

<BlockImage module="program/Preview" id="simulator-empty" /><br>

There you can see which robots support 3D simulation and add one from the [**Robot**](Menu#robot) menu.  
More and more products that support 3D simulation will be added over time.  

3D simulation works as follows.  

- When you press the **Run** button, the robot in the 3D view moves according to your code.  
You can check the movements in the 3D view in advance even when no real robot is connected, and when a real robot is connected the real robot and the robot in the 3D view move together.
- When you have added several units of the same robot, you can choose which one to show from the **Robot** list. (for example RaccoonBot [0], RaccoonBot [1])
- Press the **open in a new window** icon to the right of the robot list to see the simulator larger in a separate window.  
The simulation state and the camera angle carry over when you move to the new window, and pressing the same icon again or closing the new window brings it back to the tab.  
You cannot move the window while your code is running.
- If you drag the left edge of the preview area to make it wider, the 3D view grows with it.

※ 3D Simulation supports only Korean and English.  
When you open it with **open in a new window**, it is shown in **Korean** if the program [**language**](Menu#settings-language) is Korean, and in **English** for all other languages.

※ The 3D Simulation tab is provided in both the **block coding editor** and the **Python editor**.

<br>

## Python Preview {#python-preview}

<BlockImage module="program/Preview" id="python-preview" /><br>

In Python Preview you can see in real time how your blocks are converted into **Python** code as you add or remove them.  
By seeing how blocks turn into code, you can learn coding syntax more easily. 

※ Python Preview is provided only in the **block coding editor**.  
It is not provided in the Python editor, because there the user writes the code directly.

<br>

## Camera {#camera}

<BlockImage module="program/Preview" id="camera" /><br>

In the Camera tab you can see the view of a camera connected to your PC in real time.  

This feature is enabled only **when you have added an extension module that uses the camera to the program**, and a camera module is then created in the Camera tab.  
In each camera module you can use the following features.

- You can choose one of the cameras currently available on your PC and show its view.
- You can show or stop the camera view with the **On / Off** button.
- You can change the **camera resolution**.

<br>

## Console {#console}

In the Console tab you can see the log messages printed while the program runs and the scope graphs in real time.  
This tab is used for debugging, monitoring sensor values, graph-based analysis, and so on.  

### Log {#console-log}
Using the **log** block, you can print a text or numeric value together with a tag you specify in the console log area.   

<BlockImage module="program/Preview" id="console-log" /><br>


### Scope {#console-scope}

Using the **scope** block, you can express numeric values per tag as a **real-time graph**.  
By setting the minimum, the maximum, and the graph color, you can visually check how the value you want changes. 

<BlockImage module="program/Preview" id="console-scope" /><br>
