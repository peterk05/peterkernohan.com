// The connections worth making: [topic, topic, question, answer]. Inside an exam, and across exams where the same idea turns up twice.
const LINKS = (() => {
  const L = [], add = (a, b, rows) => rows.trim().split('\n').forEach(r => { const [x, y, q, w] = r.split('|').map(s => s.trim()); L.push({ id: `${a}-${x}--${b}-${y}`, a: `${a}/${x}`, b: `${b}/${y}`, q, w }); });
  const within = (c, rows) => add(c, c, rows);
  within('emb', `
bits|timer|How do you change a timer's prescaler without changing its other settings?|Clear only the prescaler bits with AND and an inverted mask, then OR in the new value. Every other bit in the control register keeps its value.
bits|async|How does a program test whether a serial byte has arrived?|It ANDs PIR1 with a mask for RCIF. A nonzero result means a byte is waiting in RCREG.
bits|adc|A 10-bit ADC result is right-justified across two registers. How do you join them?|Shift ADRESH left by 8 and OR in ADRESL.
bits|dio|How do you switch one LED on a port and leave the other pins alone?|OR the port with a 1 in that position to set it. AND with the inverted mask to clear it.
bits|i2c|A 7-bit address and the read/write bit share one byte. How do you build it?|Shift the address left by one, then OR in 1 for a read or 0 for a write.
addr|bits|How is an address decoder like a mask?|Both keep only the bits that matter. The decoder compares the top address bits with the device's base and ignores the low bits that pick a location inside it.
timer|interrupt-theory|Why let a timer overflow raise an interrupt instead of polling its flag?|The processor can do other work, and the response no longer depends on how long the main loop takes.
timer|async|What do a baud rate generator and a timer have in common?|Both divide the oscillator by a whole number held in a register. The exact rate is rarely possible, so you work out the percentage error.
timer|code|How does a superloop blink an LED every 500 ms without a delay?|A timer gives a regular tick. The task counts ticks and toggles the LED when the count reaches 500 ms.
timer|adc|Why use a timer to start ADC conversions?|It makes the samples evenly spaced. The acquisition time must still pass before each conversion starts.
dio|code|How do you debounce a button in a superloop without waiting?|Read it once per tick and accept the new state only after several equal readings in a row.
adc|cmp|Both compare a voltage with a reference. When is each the better choice?|A comparator gives one bit straight away: above or below. An ADC gives the actual value but takes longer.
cmp|interrupt-theory|A comparator output triggers an interrupt. What does hysteresis prevent?|Noise near the threshold would flip the output many times and cause a burst of interrupts. Two separate thresholds stop that.
i2c|spi|What does I2C use in place of SPI's chip select line?|An address in the first byte. Two wires serve every device, while SPI needs a select line for each but is faster and sends both ways at once.
async|spi|Why does SPI need no start and stop bits?|It has a clock line, so the receiver knows when to read each bit. Asynchronous serial has no clock and must resynchronise on every frame.
addr|spi|How is a chip select line like address decoding?|Both make sure exactly one device responds. The decoder works it out from address bits, while SPI software drives the line itself.
code|interrupt-theory|Why must a flag shared by an ISR and the main loop be volatile?|The ISR can change it at any moment. Volatile makes the loop read it from memory every time instead of reusing an old copy.
code|theory|Where in a superloop should the watchdog be cleared, and why not in an ISR?|Once per pass of the main loop. An ISR can keep running after the loop has stuck, so clearing it there would hide the fault.`);
  within('prob', `
ev|cp|How does conditional probability use the intersection?|P(A given B) is P(A and B) divided by P(B). B becomes the whole sample space.
co|di|When can you count outcomes instead of listing them?|When every outcome is equally likely. Then the probability is favourable outcomes over total outcomes.
co|bi|Where does the "n choose k" in the binomial formula come from?|It counts the orders in which k successes can fall among n trials. Each order has the same probability.
bi|po|When can a Poisson distribution stand in for a binomial?|When n is large and p is small. Use a mean of np.
bi|geo|The trials are the same. What does each distribution count?|Binomial fixes the number of trials and counts successes. Geometric counts trials until the first success.
bi|rel|A system works if at least k of n equal parts work. How do you find the probability?|If the parts are independent, the number working is binomial. Add the probabilities from k to n.
bi|rv|Why is the mean of a binomial np?|Each trial is a random variable worth 1 or 0 with mean p. The means of n trials add.
ev|rel|Why do you subtract from 1 for parts side by side?|The system fails only if every part fails. Multiply the failure probabilities, then take the complement.
po|lt|Events arrive as a Poisson process. What is the distribution of the wait for the next one?|Exponential with the same rate. No event in time t has probability e to the minus λt.
geo|lt|What does "memoryless" mean for both?|Having waited already changes nothing. The remaining wait has the same distribution as at the start.
pdf|lt|How do you get the exponential CDF from its PDF?|Integrate λe^(−λx) from 0 to x, which gives 1 − e^(−λx).
rv|pdf|What changes when you find the mean of a continuous variable?|The sum of x times probability becomes the integral of x times f(x).
pdf|no|Why do normal probabilities need a table?|The area under the normal PDF has no simple formula. You standardise to Z and look it up.
rv|jt|How do you get the distribution of X alone from a joint table?|For each value of X, add the probabilities over every value of Y.
cp|jt|How do you find the distribution of X when Y is known?|Take the row or column for that Y and divide each entry by its total.
rv|cheb|What does Chebyshev need to know about a variable?|Only its mean and standard deviation. The distribution can have any shape.
cheb|no|What do Chebyshev and the normal table each say about being within 2 standard deviations?|Chebyshev promises at least 75% for any distribution. For a normal it is about 95%.
est|ci|What do the sample mean and standard deviation each do in a confidence interval?|The mean sets the centre. The standard deviation over root n, times the critical value, sets the half-width.
no|ci|Where does 1.96 come from in a 95% interval?|It leaves 2.5% in each tail of the standard normal.
ci|ht|How can a 95% confidence interval answer a two-sided test at 5%?|Reject the null value if it falls outside the interval.
ci|ss|How do you turn a wanted interval width into a sample size?|Set the half-width equal to zσ over root n, solve for n, and round up.
no|ht|What does the test statistic Z measure?|How many standard errors the sample mean is from the claimed mean. The table turns that into a probability.
ht|chi|What differs between a Z test and a chi-squared test?|Chi-squared adds up (observed − expected)² over expected and depends on degrees of freedom. A goodness-of-fit test rejects only for large values.
ev|chi|Where do the expected counts in an independence test come from?|Independence means P(A and B) = P(A)P(B). So each expected count is row total times column total over the grand total.`);
  within('soft', `
uc|cd|How does a use case become a sequence diagram?|Each step of the main flow becomes a message between the actor and the objects, in time order.
uc|dm|Where do the first concepts in a domain model come from?|The nouns in the use cases. Keep the ones that mean something in the problem and drop the rest.
uc|cb|How do use cases give you tests?|The main flow gives one test, and each alternative or error flow gives another.
uc|sc|How does a use case reach a sprint?|It goes in the product backlog, split into items small enough to finish in one sprint.
dm|cc|What does a class diagram add to a domain model?|Operations, types, visibility and direction. The domain model has only concepts, attributes and associations.
cd|ic|How does a message in a diagram become code?|It becomes a method on the class of the receiving object, called from the sender's code.
cc|ic|How do you check an interaction diagram against a class diagram?|Every message must exist as an operation on the receiver's class, and the sender must have a reference to the receiver.
pa|cc|What does Observer look like in a class diagram?|A subject holds many references to an observer interface. Concrete observers implement it.
pa|st|What does the State pattern do with a state diagram?|Each state becomes a class. A transition swaps the current state object, so the long conditionals go away.
st|cb|How do you get tests from a state diagram?|Cover every transition, then try events that should be ignored in each state.
cf|cb|Both choose test cases. What does each work from?|Flow graph coverage works from the code's paths. Closed-box testing works from the specification alone.
cf|in|Every unit has full branch coverage. Why still do integration tests?|Coverage inside a unit says nothing about whether units agree on data, order and errors when they call each other.
cc|in|What does a class diagram tell you about integration order?|Its dependencies show which classes can be tested first, and where you need a stub or a driver.
gi|in|How does merging often make integration easier?|Each merge is small and tested, so a failure must come from a small, recent change.
gi|sc|How do branches fit with sprint work?|Each backlog item gets a branch. It is merged when it meets the definition of done.`);
  within('rob', `
basics|mobility|How do the links and joints of a robot give its degrees of freedom?|Count the freedom of the moving links and subtract what each joint removes. For an open chain, add the joint freedoms.
basics|actuators|Where do sensors and actuators fit in a robot?|Sensors measure, the controller decides, and actuators move the mechanism.
mobility|dh|Which DH number varies for each type of joint?|θ for a revolute joint and d for a prismatic joint. The other three stay fixed.
mobility|c-space|How many dimensions does a robot's configuration space have?|One for each degree of freedom.
homog|dh|How do DH rows give the position of the gripper?|Each row makes one 4 by 4 matrix. Multiply them in order from base to gripper and read the last column.
homog|arm-geometry|What does multiplying the two link transforms give for x?|x = l₁cos θ₁ + l₂cos(θ₁ + θ₂), the same as the triangle sums.
arm-geometry|c-space|What does one point in the configuration space of a two-link arm mean?|One pair of joint angles, so one complete pose of the arm.
dh|urdf|Both describe an arm. What does each store?|DH stores four numbers per link. URDF stores each joint's origin and axis, plus shape, mass and limits.
h-bridge|actuators|How does an H-bridge control a DC motor?|It reverses the voltage to change direction. Switching it with PWM changes the speed.
h-bridge|diff-drive|How do two H-bridges steer a differential drive robot?|One per wheel. Different speeds make it turn, and equal opposite speeds spin it on the spot.
diff-drive|wheel-rules|Why can't a differential drive robot move sideways?|The no-sliding rule makes the speed along the wheel axle zero.
wheel-rules|steer-icr|How does the no-sliding rule locate the turning centre?|Each wheel can only move at right angles to its axle. So all the axle lines must meet at one point.
diff-drive|steer-icr|Where is the turning centre of a differential drive robot?|On the line through both wheels. Its distance from the middle depends on the sum of the wheel speeds over their difference.
wheel-rules|legs|Why do wheels cost less energy than legs on flat ground?|A rolling wheel does not lift the body or keep restarting its motion. Legs earn their cost on steps and gaps.
strategies|loop|What does closed loop measure that the other strategies don't?|The output itself, so it corrects any disturbance. Feed forward measures only the disturbance, and open loop measures nothing.
loop|pid|What does a PID controller act on?|The error between wanted and measured output: its present value, its sum so far and its rate of change.
loop|laplace|What does feedback do to the transfer function?|G becomes G over 1 + GH, so its poles move.
pid|laplace|Why does the integral term remove steady-state error to a step?|It adds a pole at zero to the loop. The final value theorem then gives an error of zero, if the loop is stable.
actuators|loop|Why does sensor accuracy limit a closed loop?|The loop drives the measured value to the target. Any sensor error goes straight into the output.
ros-basics|ros-code|What does "publish to a topic" look like in Python?|The node creates a publisher with a message type, a topic name and a queue size, then calls publish.
ros-code|ros-launch|You have written three nodes. What does a launch file add?|It starts them all together with their parameters and names, in one command.
ros-names|ros-launch|How do you run the same node twice on different topics?|Give each a different name or namespace and remap its topics in the launch file.
ros-code|loop|How is a closed loop built as a ROS 2 node?|It subscribes to the sensor topic, works out the error and publishes a command.
urdf|ros-launch|How does a URDF get into a running ROS system?|The launch file passes it to robot_state_publisher, which publishes the transforms between links.
urdf|moveit|What does MoveIt need the URDF for?|The arm's joints, limits and shapes, so it can plan and check for collisions.
moveit|planners|Which part of MoveIt finds the path?|A planner plugin, usually a sampling planner such as RRT from OMPL.
c-space|a-star|How does A* use configuration space?|Split the space into cells, mark the ones in collision, and search the free cells for the cheapest path.
a-star|planners|Why not use grid A* for a six-joint arm?|The number of cells grows exponentially with the joints. Sampling planners avoid building the whole grid.`);
  const x = (a, b, q, w) => { const [c, d] = a.split('/'), [e, f] = b.split('/'); add(c, e, `${d}|${f}|${q}|${w}`); };
  x('emb/cmp', 'rob/loop', 'Hysteresis and a control loop both use feedback. How do they differ?', 'Hysteresis feeds back in the same direction, so the output snaps to one side. A control loop feeds back against the error, so the output settles.');
  x('emb/timer', 'rob/h-bridge', 'How does a microcontroller timer set the speed of a motor?', 'It makes a PWM signal for the H-bridge. The fraction of time it is high sets the average voltage.');
  x('emb/i2c', 'rob/actuators', 'Why is I2C common for sensors on a robot?', 'Many sensors share the same two wires, and each one answers to its own address.');
  x('emb/interrupt-theory', 'rob/ros-code', 'How is a ROS callback like an interrupt routine, and how is it different?', 'Both run when an event arrives and should be short. A callback waits its turn in the executor, while an interrupt stops the running code.');
  x('emb/code', 'soft/st', 'How do you code a state diagram in a superloop?', 'Keep the state in a static variable. On each pass, switch on it and change it when an event allows a transition.');
  x('emb/theory', 'prob/rel', 'How much does redundancy improve reliability?', 'Two independent parts side by side fail only if both fail. At 0.9 each, the pair works with probability 0.99.');
  x('emb/async', 'prob/bi', 'Each bit of a 10-bit frame is wrong with probability p. What is the chance the frame is intact?', '(1 − p) to the power 10, if the errors are independent. It is the binomial with zero errors.');
  x('emb/adc', 'prob/est', 'Why average several ADC readings?', 'The standard deviation of a mean falls with root n. Averaging 16 readings cuts random noise to a quarter.');
  x('prob/co', 'soft/cb', 'How do you count the tests needed for every combination of inputs?', 'Multiply the number of choices for each input. That grows fast, which is why you pick one value from each class.');
  x('prob/no', 'rob/actuators', 'A sensor has normal error with a known standard deviation. How often is it within 2 of them?', 'About 95% of the time, from the normal table.');
  x('soft/cf', 'rob/a-star', 'Both use a graph. What do you look for in each?', 'In a flow graph, a set of paths that covers the code. In A*, the one cheapest path to the goal.');
  x('soft/pa', 'rob/ros-basics', 'Which design pattern is a ROS topic most like?', 'Observer. Publishers send to whoever has subscribed, without knowing who they are.');
  return L;
})();
if (typeof module !== 'undefined') module.exports = LINKS;
