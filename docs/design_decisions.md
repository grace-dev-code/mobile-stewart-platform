# V1 Prototype:

### 1.1.1 Carbon fiber rods vs other leg rod materials


## 1.1.2 Final design on joint connections and servo connections
- Decided to use custom servo horn (see section 1.1.3, 3D Printed) with M3 screws through the mounting hole, connecting the receiving inner thread on the extended arm of the ball socket (3D Printed). 
- Decided to use a interferance fit connection (tight fit, 3D Printed) between the ball screw and rod. 
- The ball screw will connect with inner thread on the connector, and tight fit on the other end for the rod. 
- Decided to implement tight fit design on the rod because the 3mm carbon fiber rod is too thin to drill through and inconvenient for a relatively small mechanism. 
- Decided to implement a custom servo horn utilizing M3 screws as a linkage pivot screw due to its high load capacity and convenience in using as a revolute joint (See F1.2 - joint_connections)

![Alt text](joint_connections.jpg)
Figure 1.2 - Joint Connections
(Note: M2 screw has been replaced with M3 screw considering a stronger linkage)


### 1.1.3 Custom Servo Horn 
A custom servo horn was made because the mounting holes on the original MG90S servo horns are not large enough to use the smallest avaliable M2 screw as a connecting shaft between the servo horn and ball socket. 
- The purpose of using a linkage pivot screw is to improve the load capcity of the platform. However, the servo horn will also contribute to the load distribution, thus more likely exposed to failure than the linkage.  