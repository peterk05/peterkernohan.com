// Made by build-why.js from the trainer: {module:topic: [why it matters, question, answer]}
Arcade.why = {
 "EE302:Bit masks": [
  "Many of the chips on a robot are set up by changing a few bits inside a register. On the common MPU-6050 motion sensor, two bits in one register choose whether the gyro measures up to 250 or up to 2000 degrees a second. Bit masks let you change those two and leave the rest alone.",
  "How do you set two bits without disturbing the other six?",
  "Read the register, AND with a mask that clears only those two bits, OR in the new value, then write it back."
 ],
 "EE302:Asynchronous serial": [
  "The Dynamixel servos used in many robot arms take their commands as asynchronous serial bytes. So do most GPS modules. If you can read the voltage on that wire, you can work out exactly what two devices are saying when the software only shows rubbish.",
  "With no shared clock, how does the receiver know when a byte begins?",
  "The line rests HIGH. The start bit pulls it LOW, and the receiver times every other bit from that edge."
 ],
 "EE302:Timers": [
  "A hobby servo reads its angle from the length of a pulse: about 1 ms for one end and 2 ms for the other, sent every 20 ms. A timer produces that pulse accurately while the processor does other work.",
  "A timer can only count so far. How do you make it last longer?",
  "Raise the prescaler, so it counts once every N clock ticks. The price is coarser timing steps."
 ],
 "EE302:Address decoding": [
  "To a processor, memory, a motor driver and a display can all just be addresses. Writing a number to the right address can turn on a light. Address decoding is the logic that makes one chip answer and keeps every other chip silent.",
  "What would go wrong if two chips answered the same address?",
  "Both would drive the data lines at once, so the value read would be garbage and the chips could be damaged. Each address must select only one."
 ],
 "EE302:I2C": [
  "Two wires can carry motion, temperature, distance and display data for a whole robot. Each I2C device has its own address, so you can add another sensor without using another pin.",
  "Why does the bus need pull-up resistors?",
  "Devices can only pull a line LOW. The resistor brings it back to HIGH when everyone lets go."
 ],
 "EE302:Comparator with hysteresis": [
  "A heater that switched at exactly 20.0 °C would click on and off constantly, because the reading always wobbles a little. Two thresholds fix it. The same circuit cleans up the signal from a line-following robot’s light sensor.",
  "How does the circuit get two thresholds from one reference?",
  "A resistor feeds the output back to the + input, so the threshold moves whenever the output switches."
 ],
 "EE302:Analogue to digital conversion": [
  "Every sound recording, joystick and temperature reading reaches a computer through an ADC. CD audio turns a voltage into a 16-bit number 44,100 times a second. The number of bits decides the smallest change the computer can notice.",
  "What does one extra bit do to the smallest change you can detect?",
  "It halves it, because the range is divided by 2 to the power B."
 ],
 "EE302:Superloop pseudocode": [
  "Every Arduino sketch is a superloop: the built-in main program calls loop() again and again, for ever. Written well, one cheap processor can read buttons, run motors and send messages so quickly that they seem to happen together.",
  "How can a task wait half a second without stopping everything else?",
  "It doesn’t wait. It checks the time, does nothing if it’s too early, and returns. A static variable remembers when it last ran."
 ],
 "EE302:Interrupts and ISRs": [
  "A motor’s encoder can send thousands of pulses a second. If the program misses some while it is busy, the robot no longer knows where its wheel is. An interrupt makes the hardware stop the program and count each pulse.",
  "Why should the interrupt routine be so short?",
  "The main program is stopped while it runs, and other events may have to wait. Set a flag or a count, then leave."
 ],
 "EE302:Buttons, latches, LEDs and motors": [
  "Press a real button once and a processor may see several presses, because the metal contacts bounce for a few milliseconds. Every keyboard, lift and game controller has to deal with this before a press can be trusted.",
  "Why does a pressed button usually read 0, not 1?",
  "A pull-up resistor holds the pin HIGH. Pressing connects it to ground, so pressed is LOW."
 ],
 "EE302:SPI": [
  "SD cards and small colour screens can be driven over SPI. It uses more wires than I2C but moves data much faster, because both sides send at once and there is no device address to send.",
  "Without an address, how does a device know the message is for it?",
  "Each device has its own chip select wire, and the controller activates only that one."
 ],
 "EE302:Matrix keypad": [
  "Wired one by one, 100 keys need 100 pins. In a 10 by 10 grid they need 20. That is how keyboards, remote controls and door keypads work.",
  "With shared wires, how do you find which key was pressed?",
  "Drive one line at a time and read the other side. The line you drove plus the line that changed gives the key."
 ],
 "EE302:Short theory answers": [
  "In 1997 the Mars Pathfinder computer kept restarting on Mars. An important task was missing its deadline, and the software was built to notice that and reset. Because it recovered each time, engineers on Earth could find the fault and send a fix.",
  "What does a watchdog timer do if the software freezes?",
  "Nobody restarts the timer, so it runs out and resets the processor."
 ],
 "EE304:Events and the four boxes": [
  "A robot with two sensors can miss an obstacle only if both miss it. Working out how often at least one sees it is the first sum in making anything dependable, and it only needs four boxes.",
  "Why can’t you just add the two sensors’ chances?",
  "That counts the times both see it twice. Subtract P(both) once."
 ],
 "EE304:\"Given that\", tables and Venn diagrams": [
  "A spam filter works on \"given that\". It counts how often a word appears in spam and in real mail, then asks: given this word, how likely is spam? The whole trick is changing which group you divide by.",
  "What goes on the bottom of the fraction?",
  "The group you are told about: P(E given F) = P(both) ÷ P(F)."
 ],
 "EE304:Total probability and Bayes": [
  "Suppose 1% of people have an illness. A test catches 99% of them, and wrongly flags 5% of healthy people. If you test positive, your chance of having it is only about 17%. Bayes shows why. Robots use the same rule to update where they think they are.",
  "Why is it 17% and not 99%?",
  "Healthy people are 99 times as common, so even 5% of them outnumber the real cases among the positives."
 ],
 "EE304:Counting and dice": [
  "A shuffled pack of 52 cards has more possible orders than there are atoms in the Earth, so your last good shuffle has almost certainly never existed before. Counting also tells you how long a password survives guessing.",
  "How do you decide between nCr and multiplying down?",
  "Ask if order matters. A team: nCr. Different jobs or positions: multiply n × (n − 1) and so on."
 ],
 "EE304:Binomial": [
  "A robot that grasps correctly 90% of the time sounds good. Ask it for ten in a row and it manages that only 35% of the time. The binomial turns one success rate into what will really happen over many tries.",
  "Which four things must be true before you can use it?",
  "A fixed number of tries, only success or failure, the same chance each time, and independent tries."
 ],
 "EE304:Poisson": [
  "In 1898 Bortkiewicz used this on Prussian soldiers killed by horse kicks. In 200 yearly records, the average was 0.61 deaths. From that alone, the formula predicts 109 records with none, and the real count was 109. The same formula predicts calls to a server or flaws in a cable.",
  "You know the average per hour. What do you change for ten minutes?",
  "Scale the average to the new interval first: m = λt, so divide by six."
 ],
 "EE304:Exponential and Weibull lifetimes": [
  "Bearings are sold with a rated life that 90% of them should outlast, and that figure comes from a Weibull curve. The same formula lets you say how long a guarantee can be before too many products come back.",
  "90% still work after one year. Is F(1) equal to 0.9?",
  "No. F is the chance it has failed, so F(1) = 0.1. The e part on its own is the chance it still works."
 ],
 "EE304:PDFs: one integral": [
  "The chance that someone is exactly 170.000… cm tall is zero, yet people around 170 cm are common. A PDF handles that by making probability an area. Robots describe sensor error with these curves.",
  "How do you find a missing constant in a PDF?",
  "Integrate over the whole range and set the answer equal to 1."
 ],
 "EE304:Normal table: proportions and averages": [
  "Average 100 noisy readings and the random error shrinks ten times. Averages of many things follow the normal curve even when the things themselves don’t. That is why one printed table can answer questions about factories, exams and sensors.",
  "Why must you divide by √n for an average?",
  "An average varies less than one value. Its standard deviation is σ/√n."
 ],
 "EE304:Samples and the t-test": [
  "William Gosset worked at the Guinness brewery in Dublin, where he often had only a few samples to judge from. He worked out how much to trust a small sample and published it in 1908 as \"Student\". It is still the standard test today.",
  "Why not use the normal table for six readings?",
  "You had to estimate the spread from the same six readings, which adds doubt. The t table allows for it."
 ],
 "EE304:Random variable question: table": [
  "A European roulette wheel has 37 slots but pays as if there were 36. So each €1 bet returns about 97 cents on average, whatever you bet on. The mean of a random variable is how casinos, insurers and game designers know the result in advance.",
  "What is the quick way to get the variance from a table?",
  "Work out E[X²], then subtract the mean squared."
 ],
 "EE304:Random variable question: PDF": [
  "A drone estimates its position by keeping two numbers for each quantity: a mean and a variance. This is a Kalman filter, and this topic is where those two numbers come from.",
  "What replaces \"add up the table\" when X can be any number?",
  "Integration. The mean is the integral of x times f(x)."
 ],
 "EE304:Which method is it?": [
  "In real work nobody tells you which formula applies. Seeing that a problem is \"a rate over time\" or \"a fixed number of tries\" is most of the job, and here it also decides whether your marks start.",
  "What tells Poisson apart from binomial?",
  "Binomial has a fixed number of tries. Poisson has only an average rate and no limit on the count."
 ],
 "EE304:Intervals, big samples and sample size": [
  "About 1,000 people are enough to estimate the vote of a whole country to within roughly 3 points. This topic is where that \"margin of error\" comes from, and it works out how many people you need to ask.",
  "To halve the margin of error, how many more people do you need?",
  "Four times as many, because the error shrinks with √n."
 ],
 "EE304:Chi-squared: does the model fit?": [
  "In 1936 the statistician Fisher used this test on Mendel’s famous pea experiments and found the results fitted the theory suspiciously well. It can show that a die is loaded, or that a random number generator isn’t random.",
  "What does a large chi-squared value tell you?",
  "The counts are far from what the model expects, so the model probably doesn’t fit."
 ],
 "EE304:Two variables in one table": [
  "When a drone’s position estimate is wrong, its speed estimate is usually wrong too. Knowing how two errors move together lets it use one measurement to correct both. Covariance is the number for that.",
  "If the covariance is zero, are X and Y independent?",
  "Not always. For independence, every cell must equal its row total times its column total."
 ],
 "EE304:How many tries until it works": [
  "When a Wi-Fi message is lost, your device sends it again until it gets through. If each try works 80% of the time, it takes 1.25 tries on average. The same sum tells you how many attempts to allow before giving up.",
  "What is the average number of tries until the first success?",
  "1/p."
 ],
 "EE304:Parts in a line or side by side": [
  "Two parts that each work 99% of the time give 99.99% side by side, but only about 98% in a line. That is why airliners carry more than one of each critical computer.",
  "For parts side by side, which chances do you multiply?",
  "The chances of failing. Then take the answer from 1."
 ],
 "EE308:Git histories and commands": [
  "Linus Torvalds wrote Git in 2005 so that thousands of people could work on Linux at once. Each commit’s ID is calculated from its contents and its parent, so the history can’t be changed unnoticed. That one fact explains why rebasing makes new commits.",
  "What is the difference between merging and rebasing?",
  "A merge joins two histories with a commit that has two parents. A rebase copies your commits onto a new base, so they get new IDs."
 ],
 "EE308:Design patterns in code": [
  "When a robot’s camera publishes a picture and five programs react, that is the Observer pattern. So is a button click in an app. Patterns are solutions that kept being reinvented until people gave them names.",
  "How can an object tell others about a change without knowing who they are?",
  "It keeps a list of observers that share one interface, and calls the same function on each."
 ],
 "EE308:Flow graphs, paths and coverage": [
  "Software that keeps an airliner flying must be shown to have had its decisions tested both ways. Drawing the flow graph is how you prove nothing was missed, and it finds the \"if\" that nobody tried.",
  "How do you count the independent paths?",
  "Edges − nodes + 2, or the number of simple decisions plus 1."
 ],
 "EE308:Closed-box unit tests": [
  "In 1996 the first Ariane 5 rocket was lost about 40 seconds after launch. A speed value was too large to fit in a 16-bit number, and nobody had tested with the new rocket’s real values. Choosing values at the edges is how you catch that.",
  "You can’t see the code. Which values do you test?",
  "One typical value from each group that should behave the same, plus the values at and either side of each boundary."
 ],
 "EE308:Use cases": [
  "Most of the hard work in an app is what happens when things go wrong: the card is refused, the network drops, the item sells out. A use case makes you list those before anyone writes code, when changing them is cheap.",
  "Where do the things that go wrong belong?",
  "In the extensions, numbered to match the step of the main scenario where they happen."
 ],
 "EE308:Integration testing": [
  "In 1999 NASA lost the Mars Climate Orbiter because one program gave its results in pound-force seconds and the next expected newton seconds. Each worked alone. Only testing them together finds that kind of fault.",
  "How do you test a part whose neighbour isn’t written yet?",
  "Use a stub in place of a part it calls, or a driver in place of a part that calls it."
 ],
 "EE308:Scrum planning sums": [
  "Teams are bad at guessing how long work takes, so Scrum measures it. Count the points finished each sprint and you can say when the project will end, and spot trouble weeks early. It works for a robotics team as well.",
  "What do you do with a part-finished sprint in the sums?",
  "Round up to a whole sprint, because work is only delivered at the end of one."
 ],
 "EE308:System sequence and communication diagrams": [
  "One tap on \"buy\" can involve a basket, a stock list, a payment and an order. Deciding which object does each job is what keeps a large program changeable. This diagram lets you test that decision before writing any code.",
  "Which object should be given a job?",
  "Usually the one that already has the information needed to do it (Information Expert)."
 ],
 "EE308:Domain models": [
  "Behind almost every app is a database, and its tables usually begin as a domain model. Spotting that a \"book\" and a \"copy of a book\" are different things can save months of rewriting.",
  "How do you tell a class from an attribute?",
  "If it is just a number or a piece of text, it’s an attribute. If it has details of its own, it’s a class."
 ],
 "EE308:State diagrams": [
  "Traffic lights, washing machines and the characters in Unity games run on state diagrams. So do many robots: searching, moving, gripping, stopped. The same button can then do different things without a tangle of \"if\" statements.",
  "An event arrives that has no arrow from the current state. What happens?",
  "Nothing. The event is ignored and the state stays the same."
 ],
 "EE308:Class diagrams, code and converting diagrams": [
  "Some tools turn diagrams straight into working code, including code that runs in cars. You can do the same by hand, because every box and arrow has an exact meaning in code.",
  "What does an arrow from one class to another become in code?",
  "Usually a member variable: a pointer or reference to the other class, or a list if there can be many."
 ],
 "CS422:Joints and mobility": [
  "Full-size flight simulators stand on six sliding legs, and can still move in every possible direction: three slides and three turns. A short count of links and joints proves that before anything is built, or shows that your design will lock solid.",
  "What does a mobility of 0 mean?",
  "By the formula, it can’t move: it is a rigid structure. Special geometry, such as parallel axes, can be an exception."
 ],
 "CS422:Robot anatomy and terms": [
  "Canadarm2 on the space station has a hand at both ends. It can hold on with either one, so it moves along the station end over end. Knowing the parts lets you say why a robot is built the way it is.",
  "What is the difference between a manipulator and an end effector?",
  "The manipulator is the body of links and joints. The end effector is the tool on the last link."
 ],
 "CS422:Homogeneous coordinates and frames": [
  "A camera sees a cup at one position, but the arm needs that position measured from its own base. One 4×4 matrix makes the change. Graphics cards use the same kind of matrix to place the objects in a 3D game.",
  "Why use 4×4 when space has three dimensions?",
  "A 3×3 matrix can rotate but can’t shift. The fourth row and column let one matrix do both."
 ],
 "CS422:Denavit–Hartenberg (DH) matrices": [
  "Universal Robots publishes a small table with one row of four numbers for each joint of its arms. From that table and the joint angles, you can calculate exactly where the hand is. You’ll be able to do it for any arm.",
  "Which four numbers describe one joint?",
  "Joint angle θ, joint offset d, link length a and link twist α."
 ],
 "CS422:Two-link arm: position, reverse, clearance": [
  "Your own arm can often reach the same point with the elbow up or down. A two-link robot has the same choice, and the software picks the one that misses the obstacle. These are the sums it runs every time you ask it to go somewhere.",
  "When can the arm not reach a point at all?",
  "When it is further away than the two links together, or closer than the difference between them."
 ],
 "CS422:Differential drive": [
  "Robot vacuum cleaners steer with just two driven wheels, and so do the TurtleBots used in robotics labs. Change the difference between the wheel speeds and it curves. Make them opposite and it turns on the spot.",
  "What motion do you get if both wheels have the same speed?",
  "A straight line, because the turning speed depends on the difference."
 ],
 "CS422:Legs, wheels and stability": [
  "In 2011 Cornell’s Ranger robot walked 65 km on one battery charge. Cost of transport is how you compare that fairly with a car, a human or Spot: the energy used for each unit of weight and distance.",
  "When is a walking robot statically stable?",
  "When its centre of mass is above the area between the feet on the ground, so it could freeze without falling."
 ],
 "CS422:Manoeuvrability of wheeled robots": [
  "The Curiosity rover can steer its four corner wheels and turn on the spot. An ordinary car can’t. One geometric idea, a single point that every wheel must turn around, tells you which movements any wheeled robot can make.",
  "How do you find the point the robot turns around?",
  "Draw each fixed or steered wheel’s axle as a line. They must all meet at that point."
 ],
 "CS422:Motion planning ideas and planners": [
  "Split each joint of a seven-joint arm into one-degree steps and there are almost 10¹⁸ positions to check. No computer tries them all, so planners sample at random and still find a path in moments.",
  "What does it mean if a planner is only \"probabilistically complete\"?",
  "If a path exists, the chance of finding it approaches 1 as it takes more samples. It can’t tell you that there is no path."
 ],
 "CS422:Graph search: Dijkstra and A*": [
  "A* was invented at SRI in 1968, where it planned routes for Shakey, one of the first robots to work out its own actions. It is still used for characters in games. Its one improvement on Dijkstra is a guess of the distance left.",
  "What must be true of the guess for A* to find the cheapest path?",
  "It must never be more than the real remaining cost."
 ],
 "CS422:MoveIt": [
  "Give MoveIt a description of an arm and a place for the hand to go, and it finds joint movements that avoid collisions. Because the arm is only a description file, the same program can plan for very different robots.",
  "Which node sits at the centre of MoveIt?",
  "move_group. It joins the planning, the robot model, the scene and the execution."
 ],
 "CS422:ROS 2: ideas and commands": [
  "The software NASA built on Earth to operate its VIPER Moon rover uses ROS 2. A robot built this way is many small programs, so you can replace the camera software without touching the wheels.",
  "When would you use a service instead of a topic?",
  "For one quick question that needs one answer. A topic is a continuous stream to anyone listening."
 ],
 "CS422:ROS 2: names, namespaces, remapping": [
  "A warehouse can run many identical robots with exactly the same code. Only the names differ: /robot1/scan and /robot2/scan. Get a name wrong and nothing crashes. The robot just sits there, so this is a very useful thing to be able to spot.",
  "What does a leading / on a topic name do?",
  "It makes the name absolute, so the namespace is not added."
 ],
 "CS422:ROS 2: Python nodes and launch files": [
  "About twenty lines of Python are enough to make a robot react to a sensor. Almost every simple node has the same shape, so once you know it you can read other people’s robot code too.",
  "What does spin() do?",
  "It keeps the node running and calls your functions when messages or timers arrive."
 ],
 "CS422:URDF robot descriptions": [
  "One text file can put your robot on screen, in a simulator and in a motion planner before you have built it. Change one number and the arm grows a longer link everywhere.",
  "What two things does every joint connect?",
  "A parent link and a child link."
 ],
 "CS422:Closed-loop control and disturbance": [
  "Cruise control holds its speed up a hill it knows nothing about, because it measures the speed and corrects it. Falcon 9 boosters land with the same idea. Feedback lets a machine work in a world you couldn’t predict.",
  "What does a higher loop gain do to a disturbance?",
  "It makes its effect on the output smaller."
 ],
 "CS422:Laplace, transfer functions, final value": [
  "Will the robot arm stop exactly where you told it, or slightly short? Solving the differential equation would tell you. Laplace and the final value theorem give the answer in a line of algebra.",
  "What do you do to F(s) to find where the output settles?",
  "Multiply by s and let s go to 0. It only works if the system does settle."
 ],
 "CS422:PID control and simulation": [
  "Racing drones stay level by running a PID loop thousands of times a second. The same three terms hold ovens, 3D printer nozzles and robot joints at the right value.",
  "Which of the three terms removes the last bit of error?",
  "The integral. It keeps growing while any error remains."
 ],
 "CS422:H-bridges and servos": [
  "A battery pushes current one way, yet a robot must drive forwards and backwards. Four switches solve it, and switching them quickly also sets the speed. Close the wrong two and you short out the battery.",
  "Which switches turn the motor one way?",
  "A diagonal pair. The other diagonal reverses it. The two in line on one side must never be on together, because that is a short circuit."
 ],
 "CS422:Actuators and sensors": [
  "Boston Dynamics’ first Atlas robots used hydraulics for their great strength. In 2024 the company replaced that design with an all-electric one. You’ll be able to argue both sides of that decision.",
  "Why is it hard to hold an exact position with air power?",
  "Air squashes, so the actuator gives when the load changes."
 ],
 "CS422:Robot types and the Jacobian": [
  "Most 3D printers move in three straight slides, which makes them Cartesian robots. Arms that pack boxes and arms that weld cars have different joints for good reasons, and you can predict each one’s job from its first three joints.",
  "What does the Jacobian connect?",
  "Joint speeds to the speed of the hand."
 ],
 "CS422:Reading a configuration space figure": [
  "Plot an arm’s two joint angles as x and y, and the whole arm becomes a single dot. Getting it past obstacles becomes moving a dot around shapes on a flat page. Motion planners for real arms are built on this.",
  "What does an obstacle become on this plot?",
  "A region of joint-angle pairs where the arm would touch it. The dot must stay outside."
 ],
 "CS422:Rolling and sliding rules for a wheel": [
  "A car can’t slide sideways, yet with a few moves you can park it in a space beside it. Writing that limit as an equation for one wheel lets you model any wheeled robot, one wheel at a time.",
  "What do the two rules say about a fixed wheel?",
  "It rolls without spinning, and it doesn’t slide sideways."
 ],
 "CS422:ROS 2: launch files and their graph": [
  "A real robot may need dozens of programs running, each with the right names and settings. A launch file starts them all with one command. Reading one tells you how the whole robot is wired together.",
  "What does a remapping in a launch file do?",
  "It changes a topic name for that node, without touching its code."
 ]
};
// {module:topic: [[YouTube id, title, channel, length, start second, what it covers]]}
Arcade.videos = {
 "EE302:Bit masks": [
  [
   "igIjGxF2J-w",
   "Bitwise Operators and WHY we use them",
   "Alex Hyett",
   "8:41",
   181,
   "AND, OR, NOT and the shifts one at a time, with what each is used for."
  ]
 ],
 "EE302:Asynchronous serial": [
  [
   "sTHckUyxwp8",
   "Understanding UART",
   "Rohde & Schwarz",
   "6:11",
   151,
   "The frame bit by bit: start, data, parity, stop."
  ],
  [
   "AHYNxpqKqwo",
   "The RS-232 protocol",
   "Ben Eater",
   "26:10",
   553,
   "Ben Eater reads real serial bytes from the voltage on a wire, then decodes them."
  ]
 ],
 "EE302:Timers": [
  [
   "g_koa00MBLg",
   "How do hardware timers work?",
   "Ben Eater",
   "31:17",
   328,
   "Swaps a delay loop for a hardware timer on a real processor, then for timer interrupts."
  ],
  [
   "IdL0_ZJ7V2s",
   "Electronic Basics #30: Microcontroller (Arduino) Timers",
   "GreatScott!",
   "9:19",
   0,
   "The timers inside an Arduino chip."
  ]
 ],
 "EE302:Address decoding": [
  [
   "i_wrxBdXTgM",
   "RAM and bus timing — 6502 part 6",
   "Ben Eater",
   "38:14",
   0,
   "Adds a RAM chip to a breadboard computer, so the processor must select the right chip at the right time."
  ]
 ],
 "EE302:I2C": [
  [
   "CAvawEcxoPU",
   "Understanding I2C",
   "Rohde & Schwarz",
   "10:58",
   96,
   "Start, address, read or write, acknowledge, data, stop. Open drain and pull-ups are at 7:28."
  ]
 ],
 "EE302:Comparator with hysteresis": [
  [
   "Nrp8OgQLAlw",
   "What Is Schmitt Trigger and How It Works",
   "How To Mechatronics",
   "5:59",
   74,
   "From a plain comparator to one with two thresholds. Unequal thresholds are at 4:00."
  ]
 ],
 "EE302:Analogue to digital conversion": [
  [
   "EnfjYwe2A0w",
   "Electronic Basics #27: ADC (Analog to Digital Converter)",
   "GreatScott!",
   "6:48",
   157,
   "How a successive approximation ADC finds the number, then resolution."
  ],
  [
   "pWjdWCePgvA",
   "Nyquist-Shannon; The Backbone of Digital Sound",
   "Technology Connections",
   "17:34",
   66,
   "How a CD turns sound into numbers and back again."
  ]
 ],
 "EE302:Superloop pseudocode": [
  [
   "F321087yYy4",
   "Introduction to RTOS Part 1 - What is a Real-Time Operating System (RTOS)? | Digi-Key Electronics",
   "DigiKey",
   "11:34",
   182,
   "What a super loop is, and when you need an operating system instead."
  ]
 ],
 "EE302:Interrupts and ISRs": [
  [
   "DlEa8kd7n3Q",
   "Hardware interrupts",
   "Ben Eater",
   "27:36",
   206,
   "Writes an interrupt handler and wires it to a real button. Shared data going wrong is at 21:55."
  ]
 ],
 "EE302:Buttons, latches, LEDs and motors": [
  [
   "IvU8m_30iK0",
   "What is Switch Bounce and How to Debounce – ATM | Digi-Key Electronics",
   "DigiKey",
   "3:29",
   0,
   "What switch bounce looks like, and the software and hardware fixes."
  ]
 ],
 "EE302:SPI": [
  [
   "0nVNwozXsIc",
   "Understanding SPI",
   "Rohde & Schwarz",
   "11:50",
   119,
   "Chip select, clock and the two data lines. Clock modes are at 6:18."
  ],
  [
   "MCi7dCBhVpQ",
   "SPI: The serial peripheral interface",
   "Ben Eater",
   "33:00",
   0,
   "Ben Eater reads a real temperature sensor over SPI."
  ]
 ],
 "EE302:Matrix keypad": [
  [
   "7LyziNdFlew",
   "How a Mechanical Keyboard Works (Matrix and Direct Wiring)",
   "Joe Scotto",
   "3:14",
   0,
   "How a keyboard wires its keys as a matrix."
  ],
  [
   "kOkV9BalNcw",
   "N-Key Rollover and Anti-ghosting for Keyboards as Fast As Possible",
   "Techquickie",
   "4:35",
   0,
   "Why some keyboards miss keys pressed together."
  ]
 ],
 "EE302:Short theory answers": [
  [
   "C2xKhxROmhA",
   "Introduction to RTOS Part 11 - Priority Inversion | Digi-Key Electronics",
   "DigiKey",
   "12:35",
   0,
   "Priority inversion, the bug behind the Mars Pathfinder resets."
  ]
 ],
 "EE304:Events and the four boxes": [
  [
   "OyddY7DlV58",
   "Probability Part 1: Rules and Patterns: Crash Course Statistics #13",
   "CrashCourse",
   "12:01",
   0,
   "The addition and multiplication rules with everyday examples."
  ]
 ],
 "EE304:\"Given that\", tables and Venn diagrams": [
  [
   "by3_weGwnMg",
   "Conditional Probability Explained: Visual Intuition",
   "Harvard Online",
   "4:34",
   35,
   "An animated medical test: which group do you divide by?"
  ]
 ],
 "EE304:Total probability and Bayes": [
  [
   "HZGCoVF3YvM",
   "Bayes theorem, the geometry of changing beliefs",
   "3Blue1Brown",
   "15:11",
   0,
   "Bayes as a picture of areas. The formula is built at 4:09."
  ],
  [
   "lG4VkPoG3ko",
   "The medical test paradox, and redesigning Bayes' rule",
   "3Blue1Brown",
   "21:14",
   0,
   "Why an accurate test can still be wrong most of the time."
  ]
 ],
 "EE304:Counting and dice": [
  [
   "hoeIllSxpEU",
   "The Incomprehensible Scale of 52!",
   "But Why?",
   "7:44",
   27,
   "How large 52! really is."
  ]
 ],
 "EE304:Binomial": [
  [
   "6YzrVUVO9M0",
   "Overexplaining the binomial distribution",
   "Primer",
   "15:18",
   41,
   "Builds the formula from small cases by hand, then tests it."
  ],
  [
   "8idr1WZ1A7Q",
   "Binomial distributions | Probabilities of probabilities, part 1",
   "3Blue1Brown",
   "12:34",
   0,
   "How far to trust a rating from a few reviews."
  ]
 ],
 "EE304:Poisson": [
  [
   "jmqZG6roVqU",
   "An Introduction to the Poisson Distribution",
   "jbstatistics",
   "9:03",
   80,
   "When it applies, the formula, then a worked probability."
  ]
 ],
 "EE304:Exponential and Weibull lifetimes": [
  [
   "BQXnKpP2lrI",
   "RELIABILITY Explained! Failure Rate, MTTF, MTBF, Bathtub Curve, Exponential and Weibull Distribution",
   "CQE Academy",
   "21:38",
   0,
   "Failure rate, the bathtub curve, exponential and Weibull."
  ]
 ],
 "EE304:PDFs: one integral": [
  [
   "ZA4JkHKZM50",
   "Why “probability of 0” does not mean “impossible” | Probabilities of probabilities, part 2",
   "3Blue1Brown",
   "10:01",
   0,
   "Why probability has to be an area when X can be any number."
  ]
 ],
 "EE304:Normal table: proportions and averages": [
  [
   "zeJD6dqJ5lo",
   "But what is the Central Limit Theorem?",
   "3Blue1Brown",
   "31:15",
   113,
   "Why sums and averages turn into the bell curve. Sample means are at 27:10."
  ]
 ],
 "EE304:Samples and the t-test": [
  [
   "Ea4_eX--mIY",
   "The Brewer Who Secretly Revolutionized Statistics | Great Minds: William Gosset",
   "SciShow",
   "5:47",
   28,
   "How William Gosset’s work at Guinness led to the t-distribution."
  ]
 ],
 "EE304:Random variable question: table": [
  [
   "pYKcPL0N9QQ",
   "The Mathematics of Roulette I Understanding Casino Games",
   "The Great Courses",
   "4:47",
   71,
   "The expected value of a roulette bet, worked out."
  ]
 ],
 "EE304:Random variable question: PDF": [
  [
   "IFeCIbljreY",
   "Visually Explained: Kalman Filters",
   "Visually Explained",
   "11:16",
   0,
   "Kalman filters: how a mean and a variance track a moving object."
  ]
 ],
 "EE304:Which method is it?": [
  [
   "V3Qxj2C7rP0",
   "The 6 MUST-KNOW Statistical Distributions MADE EASY [4/13]",
   "Andrew Jones",
   "9:25",
   0,
   "Six distributions side by side, so you can tell them apart."
  ]
 ],
 "EE304:Intervals, big samples and sample size": [
  [
   "tFWsuO9f74o",
   "Understanding Confidence Intervals: Statistics Help",
   "Dr Nic's Maths and Stats",
   "4:02",
   67,
   "What a confidence interval means, and why bigger samples make it narrower."
  ]
 ],
 "EE304:Chi-squared: does the model fit?": [
  [
   "7_cs1YlZoug",
   "Chi-Square Tests: Crash Course Statistics #29",
   "CrashCourse",
   "11:04",
   38,
   "The idea behind the test. Goodness of fit, the kind in your notes, is at 5:28."
  ]
 ],
 "EE304:Two variables in one table": [
  [
   "qtaqvPAeEJY",
   "Covariance, Clearly Explained!!!",
   "StatQuest with Josh Starmer",
   "22:23",
   67,
   "What covariance measures and how to work it out."
  ]
 ],
 "EE304:How many tries until it works": [
  [
   "3hzaPz7fO-o",
   "Geometric Distribution EXPLAINED with Examples",
   "Ace Tutors",
   "7:08",
   0,
   "The geometric distribution with worked examples."
  ]
 ],
 "EE304:Parts in a line or side by side": [
  [
   "g9wOyuiPuBI",
   "L27 05-06 Redundancy Improves Reliability",
   "Phil Koopman",
   "5:17",
   0,
   "The series and parallel sums, by a specialist in safety-critical software."
  ]
 ],
 "EE308:Git histories and commands": [
  [
   "0chZFIZLR_0",
   "Git MERGE vs REBASE: Everything You Need to Know",
   "ByteByteGo",
   "4:34",
   52,
   "Merge, rebase and squash compared on a commit graph."
  ],
  [
   "e9lnsKot_SQ",
   "How Git Works: Explained in 4 Minutes",
   "ByteByteGo",
   "4:18",
   30,
   "The four places your code lives in Git."
  ]
 ],
 "EE308:Design patterns in code": [
  [
   "tv-_1er1mWI",
   "10 Design Patterns Explained in 10 Minutes",
   "Fireship",
   "11:04",
   94,
   "Ten patterns in code. Singleton is at 1:34 and Observer at 7:47."
  ]
 ],
 "EE308:Flow graphs, paths and coverage": [
  [
   "0lVA7TPpxUE",
   "Control Flow Graphs - Georgia Tech - Software Development Process",
   "Udacity",
   "2:05",
   0,
   "How code becomes a control flow graph, from Georgia Tech."
  ],
  [
   "cEGh6YK_XCs",
   "Question on Cyclomatic Complexity | Software Engg.",
   "Gate Smashers",
   "11:04",
   0,
   "A cyclomatic complexity question worked through."
  ]
 ],
 "EE308:Closed-box unit tests": [
  [
   "5tJPXYA0Nec",
   "The code that exploded a rocket",
   "Top Quark",
   "5:46",
   88,
   "The Ariane 5 overflow, line by line."
  ],
  [
   "P1Hv2sUPKeM",
   "Boundary Value Analysis and Equivalence Partitioning: Software Testing Tutorial",
   "Guru99",
   "3:02",
   21,
   "Equivalence groups, then boundary values."
  ]
 ],
 "EE308:Use cases": [
  [
   "4emxjxonNRI",
   "UML use case diagrams: Everything you need to know",
   "Lucid Software",
   "12:42",
   130,
   "Actors, use cases, include and extend. Your exam also wants the written steps, so read the lesson for those."
  ]
 ],
 "EE308:Integration testing": [
  [
   "i8slVQJe0n4",
   "The Used the Wrong Units of Measurement | The NASA Mars Climate Orbiter Incident",
   "Plainly Difficult",
   "13:36",
   452,
   "How a units mismatch between two programs lost the Mars Climate Orbiter."
  ],
  [
   "p8vrpGMR3g4",
   "Integration Testing with examples | Software Engineering",
   "Gate Smashers",
   "5:37",
   0,
   "Integration testing with examples."
  ]
 ],
 "EE308:Scrum planning sums": [
  [
   "m5u0P1WPfvs",
   "What Is Scrum? (An Agile Cartoon)",
   "Mark Shead",
   "8:28",
   57,
   "Roles, events and artifacts as a short animation."
  ]
 ],
 "EE308:System sequence and communication diagrams": [
  [
   "pCK6prSq8aw",
   "How to Make a UML Sequence Diagram",
   "Lucid Software",
   "8:38",
   65,
   "A sequence diagram for a bank card transaction, message by message."
  ]
 ],
 "EE308:Domain models": [
  [
   "bduWjKNrnAg",
   "Domain Modeling Crash Course",
   "Tobias Olsson",
   "7:50",
   175,
   "Turns requirements into a domain model, then improves it."
  ]
 ],
 "EE308:State diagrams": [
  [
   "-Yicg2TTMPs",
   "Understanding State Machines, Part 1: What Are They?",
   "MATLAB",
   "3:18",
   0,
   "What a state machine is, from the makers of MATLAB."
  ]
 ],
 "EE308:Class diagrams, code and converting diagrams": [
  [
   "6XrL5jXmTwM",
   "UML class diagrams",
   "Lucid Software",
   "12:24",
   312,
   "Inheritance, association, aggregation, composition and multiplicity."
  ]
 ],
 "CS422:Joints and mobility": [
  [
   "vOFM8eG8kVc",
   "Understanding Degrees of Freedom",
   "Sabin Civil Engineering",
   "4:42",
   94,
   "Animated mechanisms with their mobility counted. The equation is used at 3:38."
  ]
 ],
 "CS422:Robot anatomy and terms": [
  [
   "K7NvsxcoDKo",
   "Hadfield behind the controls of Canadarm2",
   "Canadian Space Agency",
   "2:58",
   0,
   "Chris Hadfield shows the controls of Canadarm2 on the space station."
  ]
 ],
 "CS422:Homogeneous coordinates and frames": [
  [
   "o-xwmTODTUI",
   "Quick Understanding of Homogeneous Coordinates for Computer Graphics",
   "Miolith",
   "6:53",
   38,
   "What a plain matrix can’t do, and how one more coordinate fixes it."
  ]
 ],
 "CS422:Denavit–Hartenberg (DH) matrices": [
  [
   "rA9tm0gTln8",
   "Denavit-Hartenberg Reference Frame Layout",
   "TekkotsuRobotics",
   "3:01",
   0,
   "Places the frames on an animated arm, one DH parameter at a time."
  ]
 ],
 "CS422:Two-link arm: position, reverse, clearance": [
  [
   "aQT68qUj2dU",
   "Inverse Kinematics Visually Explained",
   "The Synthetic Mind",
   "17:24",
   234,
   "Finding joint angles with triangles, starting from Canadarm2 catching a Dragon capsule at 0:00."
  ]
 ],
 "CS422:Differential drive": [
  [
   "XG4cODYVbJk",
   "11 - Modeling of a differential drive robot",
   "Duckietown",
   "7:03",
   0,
   "The two-wheel model used for the Duckietown robots."
  ]
 ],
 "CS422:Legs, wheels and stability": [
  [
   "H1_OpWiyijU",
   "A Robot That Walks, Flies, Skateboards, Slacklines",
   "Veritasium",
   "10:47",
   0,
   "Veritasium visits a robot that walks, flies and balances on a slackline."
  ],
  [
   "-XrvIPGH-DE",
   "Cornell Ranger robot sets record for distance walking",
   "Cornell University",
   "2:08",
   0,
   "Cornell’s Ranger sets its distance record."
  ]
 ],
 "CS422:Manoeuvrability of wheeled robots": [
  [
   "oYMMdjbmQXc",
   "Ackerman Steering - Explained",
   "Engineering Explained",
   "3:45",
   39,
   "Why the front wheels need different angles to share one turning centre."
  ]
 ],
 "CS422:Motion planning ideas and planners": [
  [
   "gP6MRe_IHFo",
   "Motion Planning Algorithms (RRT, RRT*, PRM) - [MIT 6.881 Final Project]",
   "Jackson Bernatchez",
   "5:41",
   53,
   "RRT, RRT* and PRM searching the same kind of map."
  ]
 ],
 "CS422:Graph search: Dijkstra and A*": [
  [
   "-L-WgKMFuhE",
   "A* Pathfinding (E01: algorithm explanation)",
   "Sebastian Lague",
   "11:39",
   0,
   "A* worked through on a grid with its costs, for games."
  ],
  [
   "ySN5Wnu88nE",
   "A* (A Star) Search Algorithm - Computerphile",
   "Computerphile",
   "14:04",
   124,
   "A* on a road map, and how it improves on Dijkstra."
  ]
 ],
 "CS422:MoveIt": [
  [
   "7KvF7Dj7bz0",
   "MoveIt Capabilities Overview",
   "PickNik Robotics",
   "3:27",
   0,
   "What MoveIt can do, from the company that maintains it."
  ]
 ],
 "CS422:ROS 2: ideas and commands": [
  [
   "7TVWlADXwRw",
   "What Is ROS2? - Framework Overview",
   "Raymond Andrade",
   "8:22",
   133,
   "Topics, services and actions on one example robot."
  ]
 ],
 "CS422:ROS 2: names, namespaces, remapping": [
  [
   "aL_oM8QhTVI",
   "ROS2 Launch File Tutorial - Large Projects (remapping, namespaces, parameters)",
   "Kevin Wood | Robotics & AI",
   "9:24",
   0,
   "Remapping and namespaces in one launch file."
  ]
 ],
 "CS422:ROS 2: Python nodes and launch files": [
  [
   "8407qTyBRe0",
   "Hands-On ROS2 - Part 1 (Publisher/Subscriber)",
   "Hummingbird",
   "23:17",
   0,
   "A publisher and a subscriber written in Python."
  ]
 ],
 "CS422:URDF robot descriptions": [
  [
   "CwdbsvcpOHM",
   "How do we describe a robot? With URDF! | Getting Ready to build Robots with ROS #7",
   "Articulated Robotics",
   "27:34",
   75,
   "Links, joints and the syntax. An example is built at 15:15."
  ]
 ],
 "CS422:Closed-loop control and disturbance": [
  [
   "Wn5HxXKQOjw",
   "How SpaceX Lands Rockets with Astonishing Accuracy",
   "Art of Engineering",
   "10:45",
   300,
   "How Falcon 9 boosters steer themselves down to land."
  ],
  [
   "O-OqgFE9SD4",
   "Control Systems Lectures - Closed Loop Control",
   "Brian Douglas",
   "9:13",
   0,
   "Why feedback works, from open loop to closed loop."
  ]
 ],
 "CS422:Laplace, transfer functions, final value": [
  [
   "PXxveGoNRUw",
   "Final Value Theorem and Steady State Error",
   "Brian Douglas",
   "12:46",
   0,
   "The final value theorem and steady-state error, which is what the exam asks."
  ],
  [
   "j0wJBEZdwLs",
   "But what is a Laplace Transform?",
   "3Blue1Brown",
   "34:41",
   76,
   "What the transform means, in pictures."
  ]
 ],
 "CS422:PID control and simulation": [
  [
   "UR0hOmjaHp0",
   "PID Control - A brief introduction",
   "Brian Douglas",
   "7:44",
   0,
   "What each of the three terms does."
  ],
  [
   "fv6dLTEvl74",
   "PID Controller Explained",
   "RealPars",
   "9:25",
   49,
   "PID on real machines, and how it is tuned."
  ]
 ],
 "CS422:H-bridges and servos": [
  [
   "YYMsS50x1UY",
   "H Bridge Motor Control Basics Explained",
   "The Engineering Mindset",
   "2:10",
   52,
   "Which switches close for each direction, animated."
  ]
 ],
 "CS422:Actuators and sensors": [
  [
   "6r6KPuJ689o",
   "Hydraulic vs electric actuation in robotics | Marc Raibert and Lex Fridman",
   "Lex Clips",
   "8:02",
   0,
   "The founder of Boston Dynamics on hydraulic and electric robots."
  ]
 ],
 "CS422:Robot types and the Jacobian": [
  [
   "a4ca04wG-cA",
   "Types of Robot Configuration: Cartesian Coordinate, Cylindrical, Articulated, Spherical, SCARA",
   "Shubham Kola",
   "5:29",
   5,
   "Five robot types, with what each is good and bad at."
  ]
 ],
 "CS422:Reading a configuration space figure": [
  [
   "s2qrMwqm4D0",
   "Modern Robotics, Chapter 10.2:  C-Space Obstacles",
   "Northwestern Robotics",
   "4:44",
   30,
   "An obstacle turned into a region of joint angles."
  ]
 ],
 "CS422:Rolling and sliding rules for a wheel": [
  [
   "r_yqJ2HXoC0",
   "Rolling Without Slipping Introduction and Demonstrations",
   "Flipping Physics",
   "5:38",
   6,
   "Rolling without slipping, filmed and then derived."
  ]
 ],
 "CS422:ROS 2: launch files and their graph": [
  [
   "dY9aZVMC-JM",
   "Hands-On ROS2 - Part 3 (Launch Files)",
   "Hummingbird",
   "9:24",
   0,
   "One launch file that starts two nodes."
  ]
 ]
};
// {module:topic: [[name, chance asked, expected marks out of 100, low, high]]}
Arcade.scores = {
 "EE302:Bit masks": [
  [
   "Bit masks",
   0.995,
   8.2,
   7,
   9
  ]
 ],
 "EE302:Asynchronous serial": [
  [
   "Asynchronous serial",
   0.995,
   11.9,
   11,
   12
  ]
 ],
 "EE302:Timers": [
  [
   "Timers",
   0.995,
   13.1,
   13,
   13
  ]
 ],
 "EE302:Address decoding": [
  [
   "Address decoding",
   0.995,
   12.4,
   12,
   13
  ]
 ],
 "EE302:I2C": [
  [
   "I2C",
   0.94,
   12.2,
   11,
   13
  ]
 ],
 "EE302:Comparator with hysteresis": [
  [
   "Comparator",
   0.5,
   7.1,
   4,
   10
  ]
 ],
 "EE302:Analogue to digital conversion": [
  [
   "ADC",
   0.5,
   6.9,
   4,
   10
  ]
 ],
 "EE302:Superloop pseudocode": [
  [
   "Superloop and interrupt code",
   0.94,
   7.6,
   6,
   9
  ]
 ],
 "EE302:Interrupts and ISRs": [
  [
   "Interrupt theory",
   0.609,
   4.3,
   3,
   6
  ]
 ],
 "EE302:Buttons, latches, LEDs and motors": [
  [
   "Buttons, LEDs, latches, keypad",
   0.995,
   10.9,
   11,
   11
  ]
 ],
 "EE302:SPI": [
  [
   "SPI",
   0.06,
   1.6,
   1,
   3
  ]
 ],
 "EE302:Matrix keypad": [
  [
   "Buttons, LEDs, latches, keypad",
   0.995,
   10.9,
   11,
   11
  ]
 ],
 "EE302:Short theory answers": [
  [
   "Short theory answers",
   0.72,
   3.7,
   3,
   5
  ]
 ],
 "EE304:Events and the four boxes": [
  [
   "Events and Venn",
   0.921,
   6.2,
   4,
   8
  ]
 ],
 "EE304:\"Given that\", tables and Venn diagrams": [
  [
   "Conditional probability and Bayes",
   0.92,
   11.8,
   6,
   16
  ]
 ],
 "EE304:Total probability and Bayes": [
  [
   "Conditional probability and Bayes",
   0.92,
   11.8,
   6,
   16
  ]
 ],
 "EE304:Counting and dice": [
  [
   "Counting",
   0.996,
   7.3,
   5,
   10
  ],
  [
   "Dice and listing outcomes",
   0.921,
   3.2,
   3,
   4
  ]
 ],
 "EE304:Binomial": [
  [
   "Binomial",
   0.845,
   6.1,
   5,
   8
  ]
 ],
 "EE304:Poisson": [
  [
   "Poisson",
   0.996,
   5.6,
   4,
   9
  ]
 ],
 "EE304:Exponential and Weibull lifetimes": [
  [
   "Exponential and Weibull",
   0.845,
   5,
   3,
   6
  ]
 ],
 "EE304:PDFs: one integral": [
  [
   "PDFs: constant, CDF, mean",
   0.996,
   11.7,
   6,
   17
  ]
 ],
 "EE304:Normal table: proportions and averages": [
  [
   "Normal tables",
   0.958,
   6.5,
   5,
   10
  ]
 ],
 "EE304:Samples and the t-test": [
  [
   "Hypothesis tests",
   0.845,
   8.2,
   5,
   11
  ],
  [
   "Sample mean and sd",
   0.807,
   4.5,
   3,
   6
  ]
 ],
 "EE304:Random variable question: table": [
  [
   "Discrete random variables",
   0.481,
   6.6,
   2,
   12
  ],
  [
   "Chebyshev",
   0.519,
   2.1,
   1,
   3
  ]
 ],
 "EE304:Random variable question: PDF": [
  [
   "PDFs: constant, CDF, mean",
   0.996,
   11.7,
   6,
   17
  ]
 ],
 "EE304:Which method is it?": [],
 "EE304:Intervals, big samples and sample size": [
  [
   "Confidence intervals",
   0.495,
   4.7,
   2,
   10
  ],
  [
   "Sample size",
   0.155,
   1,
   1,
   2
  ]
 ],
 "EE304:Chi-squared: does the model fit?": [
  [
   "Chi-squared",
   0.25,
   3,
   3,
   3
  ]
 ],
 "EE304:Two variables in one table": [
  [
   "Joint tables of X and Y",
   0.382,
   4,
   2,
   8
  ]
 ],
 "EE304:How many tries until it works": [
  [
   "Tries until it works",
   0.117,
   0.9,
   1,
   2
  ]
 ],
 "EE304:Parts in a line or side by side": [
  [
   "Parts in line or side by side",
   0.193,
   1.6,
   1,
   3
  ]
 ],
 "EE308:Git histories and commands": [
  [
   "Git",
   0.985,
   11.8,
   11,
   12
  ]
 ],
 "EE308:Design patterns in code": [
  [
   "Design patterns",
   0.985,
   11.8,
   11,
   13
  ]
 ],
 "EE308:Flow graphs, paths and coverage": [
  [
   "Flow graphs and coverage",
   0.554,
   7.1,
   4,
   10
  ]
 ],
 "EE308:Closed-box unit tests": [
  [
   "Closed-box unit tests",
   0.554,
   7.1,
   4,
   10
  ]
 ],
 "EE308:Use cases": [
  [
   "Use cases",
   0.985,
   11.1,
   11,
   11
  ]
 ],
 "EE308:Integration testing": [
  [
   "Integration testing",
   0.985,
   5.6,
   5,
   6
  ]
 ],
 "EE308:Scrum planning sums": [
  [
   "Scrum",
   0.985,
   7.4,
   6,
   8
  ]
 ],
 "EE308:System sequence and communication diagrams": [
  [
   "Sequence and communication diagrams",
   0.985,
   11.8,
   11,
   13
  ]
 ],
 "EE308:Domain models": [
  [
   "Domain models",
   0.985,
   10.8,
   10,
   11
  ]
 ],
 "EE308:State diagrams": [
  [
   "State diagrams",
   0.446,
   6.4,
   3,
   10
  ]
 ],
 "EE308:Class diagrams, code and converting diagrams": [
  [
   "Class diagrams and code",
   0.446,
   5.5,
   2,
   9
  ],
  [
   "Interaction diagrams and code",
   0.231,
   3.7,
   1,
   7
  ]
 ],
 "CS422:Joints and mobility": [
  [
   "Mobility and joint types",
   0.987,
   8.1,
   7,
   10
  ]
 ],
 "CS422:Robot anatomy and terms": [
  [
   "Robot definition and anatomy",
   0.89,
   3.7,
   3,
   5
  ]
 ],
 "CS422:Homogeneous coordinates and frames": [
  [
   "Homogeneous coordinates",
   0.987,
   5,
   4,
   6
  ]
 ],
 "CS422:Denavit–Hartenberg (DH) matrices": [
  [
   "DH tables",
   0.987,
   7,
   6,
   8
  ]
 ],
 "CS422:Two-link arm: position, reverse, clearance": [
  [
   "Two-link arm sums",
   0.305,
   2.4,
   1,
   4
  ]
 ],
 "CS422:Differential drive": [
  [
   "Differential drive",
   0.792,
   4.2,
   3,
   5
  ]
 ],
 "CS422:Legs, wheels and stability": [
  [
   "Legs, gaits, cost of transport",
   0.598,
   4.1,
   2,
   6
  ]
 ],
 "CS422:Manoeuvrability of wheeled robots": [
  [
   "Steering and turning centre",
   0.597,
   4.7,
   3,
   7
  ]
 ],
 "CS422:Motion planning ideas and planners": [
  [
   "Motion planners",
   0.305,
   2.8,
   1,
   5
  ]
 ],
 "CS422:Graph search: Dijkstra and A*": [
  [
   "A* search",
   0.402,
   5.3,
   2,
   9
  ]
 ],
 "CS422:MoveIt": [
  [
   "MoveIt",
   0.5,
   3.6,
   2,
   6
  ]
 ],
 "CS422:ROS 2: ideas and commands": [
  [
   "ROS 2 ideas and commands",
   0.792,
   4,
   3,
   5
  ]
 ],
 "CS422:ROS 2: names, namespaces, remapping": [
  [
   "ROS 2 names and remapping",
   0.5,
   2.5,
   1,
   4
  ]
 ],
 "CS422:ROS 2: Python nodes and launch files": [
  [
   "ROS 2 Python code",
   0.695,
   4.6,
   3,
   6
  ]
 ],
 "CS422:URDF robot descriptions": [
  [
   "URDF",
   0.987,
   5.4,
   5,
   6
  ]
 ],
 "CS422:Closed-loop control and disturbance": [
  [
   "Closed loop and disturbance",
   0.987,
   4.6,
   4,
   5
  ],
  [
   "Three control strategies",
   0.402,
   1.7,
   1,
   3
  ]
 ],
 "CS422:Laplace, transfer functions, final value": [
  [
   "Laplace and final value",
   0.889,
   5.3,
   4,
   6
  ]
 ],
 "CS422:PID control and simulation": [
  [
   "PID",
   0.695,
   4.2,
   3,
   6
  ]
 ],
 "CS422:H-bridges and servos": [
  [
   "H-bridge",
   0.5,
   2.2,
   1,
   3
  ]
 ],
 "CS422:Actuators and sensors": [
  [
   "Actuators and sensors",
   0.305,
   2,
   1,
   3
  ]
 ],
 "CS422:Robot types and the Jacobian": [
  [
   "Robot definition and anatomy",
   0.89,
   3.7,
   3,
   5
  ]
 ],
 "CS422:Reading a configuration space figure": [
  [
   "Configuration space",
   0.792,
   5.5,
   3,
   8
  ]
 ],
 "CS422:Rolling and sliding rules for a wheel": [
  [
   "Rolling and sliding rules",
   0.597,
   2.5,
   2,
   4
  ]
 ],
 "CS422:ROS 2: launch files and their graph": [
  [
   "ROS 2 launch files",
   0.597,
   4.5,
   2,
   7
  ]
 ]
};
