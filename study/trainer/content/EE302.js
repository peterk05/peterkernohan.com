
(function () {
const FIG = {
 "i2cwire": "<svg viewBox=\"0 0 470 220\" fill=\"currentColor\"><text x=\"200\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"160,20 240,20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"160,20 160,24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"240,20 240,24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"154\" y=\"24\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"148\" y=\"45\" text-anchor=\"end\" font-size=\"12\" >pull-up</text><rect x=\"234\" y=\"24\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"252\" y=\"45\" text-anchor=\"start\" font-size=\"12\" >pull-up</text><polyline points=\"40,76 420,76\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"40,100 420,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"160,58 160,76\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"240,58 240,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"160\" cy=\"76\" r=\"3\"/><circle cx=\"240\" cy=\"100\" r=\"3\"/><text x=\"426\" y=\"80\" text-anchor=\"start\" font-size=\"12\" >SDA</text><text x=\"426\" y=\"104\" text-anchor=\"start\" font-size=\"12\" >SCL</text><rect x=\"60\" y=\"134\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"115.0\" y=\"152.5\" text-anchor=\"middle\" font-size=\"12\" >Microcontroller</text><text x=\"115.0\" y=\"167.5\" text-anchor=\"middle\" font-size=\"12\" >(controller)</text><polyline points=\"95,76 95,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"135,100 135,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"95\" cy=\"76\" r=\"3\"/><circle cx=\"135\" cy=\"100\" r=\"3\"/><rect x=\"300\" y=\"134\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"355.0\" y=\"152.5\" text-anchor=\"middle\" font-size=\"12\" >Sensor</text><text x=\"355.0\" y=\"167.5\" text-anchor=\"middle\" font-size=\"12\" >(peripheral)</text><polyline points=\"335,76 335,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"375,100 375,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"335\" cy=\"76\" r=\"3\"/><circle cx=\"375\" cy=\"100\" r=\"3\"/><polyline points=\"115,178 115,196 355,196 355,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"235\" cy=\"196\" r=\"3\"/><polyline points=\"235,196 235,204\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"225,204 245,204\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"229,208 241,208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"233,212 237,212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"250\" y=\"212\" text-anchor=\"start\" font-size=\"10\" >common ground</text></svg>",
 "spiwire": "<svg viewBox=\"0 0 440 164\" fill=\"currentColor\"><rect x=\"20\" y=\"20\" width=\"120\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"80.0\" y=\"81.5\" text-anchor=\"middle\" font-size=\"12\" >Microcontroller</text><text x=\"80.0\" y=\"96.5\" text-anchor=\"middle\" font-size=\"12\" >(controller)</text><rect x=\"300\" y=\"20\" width=\"120\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"360.0\" y=\"89.0\" text-anchor=\"middle\" font-size=\"12\" >Peripheral</text><polyline points=\"140,38 300,38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"33\" text-anchor=\"start\" font-size=\"10.5\" >SDO</text><text x=\"292\" y=\"33\" text-anchor=\"end\" font-size=\"10.5\" >SDI</text><polygon points=\"226,34 226,42 236,38\"/><polyline points=\"140,70 300,70\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"65\" text-anchor=\"start\" font-size=\"10.5\" >SDI</text><text x=\"292\" y=\"65\" text-anchor=\"end\" font-size=\"10.5\" >SDO</text><polygon points=\"226,66 226,74 216,70\"/><polyline points=\"140,102 300,102\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"97\" text-anchor=\"start\" font-size=\"10.5\" >SCK</text><text x=\"292\" y=\"97\" text-anchor=\"end\" font-size=\"10.5\" >SCK</text><polygon points=\"226,98 226,106 236,102\"/><polyline points=\"140,134 300,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"129\" text-anchor=\"start\" font-size=\"10.5\" >RB0</text><text x=\"292\" y=\"129\" text-anchor=\"end\" font-size=\"10.5\" >CS</text><polygon points=\"226,130 226,138 236,134\"/></svg>",
 "keypad": "<svg viewBox=\"0 0 450 222\" fill=\"currentColor\"><polyline points=\"150,44 150,212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"150\" y=\"36\" text-anchor=\"middle\" font-size=\"11\" >C0</text><polyline points=\"220,44 220,212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"220\" y=\"36\" text-anchor=\"middle\" font-size=\"11\" >C1</text><polyline points=\"290,44 290,212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"290\" y=\"36\" text-anchor=\"middle\" font-size=\"11\" >C2</text><polyline points=\"100,62 330,62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"336\" y=\"66\" text-anchor=\"start\" font-size=\"11\" >R0</text><circle cx=\"170\" cy=\"46\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"170\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" >1</text><circle cx=\"240\" cy=\"46\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"240\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" >2</text><circle cx=\"310\" cy=\"46\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"310\" y=\"50\" text-anchor=\"middle\" font-size=\"11\" >3</text><circle cx=\"100\" cy=\"62\" r=\"3\"/><polyline points=\"100,62 100,20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"76,106 330,106\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"336\" y=\"110\" text-anchor=\"start\" font-size=\"11\" >R1</text><circle cx=\"170\" cy=\"90\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"170\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" >4</text><circle cx=\"240\" cy=\"90\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"240\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" >5</text><circle cx=\"310\" cy=\"90\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"310\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" >6</text><circle cx=\"76\" cy=\"106\" r=\"3\"/><polyline points=\"76,106 76,20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"52,150 330,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"336\" y=\"154\" text-anchor=\"start\" font-size=\"11\" >R2</text><circle cx=\"170\" cy=\"134\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"170\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" >7</text><circle cx=\"240\" cy=\"134\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"240\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" >8</text><circle cx=\"310\" cy=\"134\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"310\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" >9</text><circle cx=\"52\" cy=\"150\" r=\"3\"/><polyline points=\"52,150 52,20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"28,194 330,194\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"336\" y=\"198\" text-anchor=\"start\" font-size=\"11\" >R3</text><circle cx=\"170\" cy=\"178\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"170\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" >*</text><circle cx=\"240\" cy=\"178\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"240\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" >0</text><circle cx=\"310\" cy=\"178\" r=\"10\" fill=\"none\" stroke=\"currentColor\"/><text x=\"310\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" >#</text><circle cx=\"28\" cy=\"194\" r=\"3\"/><polyline points=\"28,194 28,20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"95\" y=\"20\" width=\"10\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"100,20 100,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"71\" y=\"20\" width=\"10\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"76,20 76,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"47\" y=\"20\" width=\"10\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"52,20 52,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"23\" y=\"20\" width=\"10\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"28,20 28,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"28,12 100,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"108\" y=\"14\" text-anchor=\"start\" font-size=\"11\" >VDD</text><text x=\"190\" y=\"20\" text-anchor=\"start\" font-size=\"11\" >outputs (columns)</text><text x=\"366\" y=\"130\" text-anchor=\"start\" font-size=\"11\" >inputs (rows)</text></svg>",
 "comparator": "<svg viewBox=\"0 0 450 212\" fill=\"currentColor\"><text x=\"20\" y=\"64\" text-anchor=\"start\" font-size=\"12\" >V signal</text><polyline points=\"72,60 215,60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"228\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" >−</text><polygon points=\"215,35 215,135 300,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"228\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" >+</text><polyline points=\"300,85 390,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"394\" y=\"89\" text-anchor=\"start\" font-size=\"12\" >COUT</text><circle cx=\"340\" cy=\"85\" r=\"3\"/><polyline points=\"120,110 215,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"150\" cy=\"110\" r=\"3\"/><text x=\"182\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" >VREF</text><text x=\"20\" y=\"114\" text-anchor=\"start\" font-size=\"12\" >VDD</text><polyline points=\"50,110 76,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"76\" y=\"104\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"93\" y=\"99\" text-anchor=\"middle\" font-size=\"12\" >R1</text><polyline points=\"110,110 150,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"150,110 150,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"144\" y=\"150\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"138\" y=\"171\" text-anchor=\"end\" font-size=\"12\" >R2</text><polyline points=\"150,184 150,196\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"140,196 160,196\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"144,200 156,200\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"148,204 152,204\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"190,110 190,160 230,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"190\" cy=\"110\" r=\"3\"/><rect x=\"230\" y=\"154\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"247\" y=\"149\" text-anchor=\"middle\" font-size=\"12\" >R3</text><polyline points=\"264,160 340,160 340,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /></svg>",
 "debounce": "<svg viewBox=\"0 0 430 176\" fill=\"currentColor\"><text x=\"80\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"80,18 80,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"74\" y=\"30\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"68\" y=\"51\" text-anchor=\"end\" font-size=\"12\" >R1</text><polyline points=\"80,64 80,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"80\" cy=\"90\" r=\"3\"/><polyline points=\"80,110 66,140\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"80,144 80,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"80\" cy=\"110\" r=\"3\"/><circle cx=\"80\" cy=\"144\" r=\"3\"/><text x=\"58\" y=\"130\" text-anchor=\"end\" font-size=\"11\" >switch</text><polyline points=\"70,160 90,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"74,164 86,164\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"78,168 82,168\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"80,90 120,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"120\" y=\"84\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"137\" y=\"79\" text-anchor=\"middle\" font-size=\"12\" >R2</text><polyline points=\"154,90 240,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"190\" cy=\"90\" r=\"3\"/><polyline points=\"190,90 190,118\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"174,118 206,118\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"174,126 206,126\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"190,126 190,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"180,160 200,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"184,164 196,164\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"188,168 192,168\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"212\" y=\"126\" text-anchor=\"start\" font-size=\"12\" >C</text><polygon points=\"240,66 240,114 288,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"248,96 258,96 258,84 268,84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" /><polyline points=\"288,90 330,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"330\" y=\"60\" width=\"80\" height=\"60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"370.0\" y=\"86.5\" text-anchor=\"middle\" font-size=\"12\" >MCU</text><text x=\"370.0\" y=\"101.5\" text-anchor=\"middle\" font-size=\"12\" >input</text><text x=\"264\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" >Schmitt trigger</text></svg>",
 "divider3": "<svg viewBox=\"0 0 190 196\" fill=\"currentColor\"><text x=\"60\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"60,18 60,28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"54\" y=\"28\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"49\" text-anchor=\"end\" font-size=\"12\" >R3</text><polyline points=\"60,62 60,84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"73\" r=\"3\"/><polyline points=\"60,73 120,73\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"77\" text-anchor=\"start\" font-size=\"12\" >VREF+</text><rect x=\"54\" y=\"84\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"105\" text-anchor=\"end\" font-size=\"12\" >R2</text><polyline points=\"60,118 60,140\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"129\" r=\"3\"/><polyline points=\"60,129 120,129\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"133\" text-anchor=\"start\" font-size=\"12\" >VREF−</text><rect x=\"54\" y=\"140\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"161\" text-anchor=\"end\" font-size=\"12\" >R1</text><polyline points=\"60,174 60,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"50,182 70,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"54,186 66,186\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"58,190 62,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /></svg>"
};
const FIXED = {
 "superloop": [
  {
   "id": "superloop-f-q",
   "kind": "question",
   "mins": 8,
   "src": "new",
   "q": "<p>The superloop runs every 20 ms. <code>checkTilt</code> is called every time but must do its work once every 100 ms. It must set <code>gTipped</code> to TRUE only when TILT_PIN has just gone from LOW to HIGH.</p><pre>constant PERIOD_TICKS = ____\n\ncheckTilt():\n    static countdown = 1\n    static prevTilt = ____\n\n    decrement countdown\n    if countdown &gt; 0:\n        ____\n    set countdown = ____\n\n    set tilt = TILT_PIN\n    if tilt is ____ AND prevTilt is ____:\n        set gTipped = TRUE\n    else:\n        set gTipped = ____\n    set prevTilt = ____</pre>",
   "parts": [
    {
     "q": "Fill the blanks.",
     "marks": 7,
     "scheme": [
      [
       1,
       "PERIOD_TICKS = 100 ÷ 20 = 5"
      ],
      [
       1,
       "prevTilt starts LOW"
      ],
      [
       1,
       "return"
      ],
      [
       1,
       "countdown = PERIOD_TICKS"
      ],
      [
       1,
       "tilt is HIGH AND prevTilt is LOW"
      ],
      [
       1,
       "gTipped = FALSE otherwise"
      ],
      [
       1,
       "prevTilt = tilt, as the last step"
      ]
     ],
     "sol": "<p>PERIOD_TICKS = 100 ÷ 20 = 5</p> <p>prevTilt starts LOW</p> <p>return</p> <p>countdown = PERIOD_TICKS</p> <p>tilt is HIGH AND prevTilt is LOW</p> <p>gTipped = FALSE otherwise</p> <p>prevTilt = tilt, as the last step</p>"
    }
   ]
  },
  {
   "id": "superloop-1-q",
   "kind": "question",
   "mins": 10,
   "src": "new",
   "q": "<p>The superloop calls every task once every <b>25 ms</b>. Some other task sets the global <code>gPumpRequest</code> to true for one superloop only.</p>",
   "parts": [
    {
     "q": "Write the pseudocode for <code>updatePump</code>. When a request arrives it must set PUMP_PIN HIGH, keep it HIGH for 2 seconds, then set it LOW. Requests that arrive while the pump is running are ignored. It must not delay the other tasks.",
     "marks": 8,
     "scheme": [
      [
       1,
       "PUMP_TICKS = 2000 ÷ 25 = 80"
      ],
      [
       1,
       "A <b>static</b> counter that starts at 0"
      ],
      [
       1,
       "Counts down once per call while the pump is on"
      ],
      [
       1,
       "Pin LOW when the counter reaches 0"
      ],
      [
       2,
       "Starts only if a request is true <b>and</b> the pump is not already running"
      ],
      [
       1,
       "Pin HIGH and the counter loaded with 80"
      ],
      [
       1,
       "No delay or waiting loop anywhere"
      ]
     ],
     "sol": "<pre>constant PUMP_TICKS = 80            // 2000 ms / 25 ms\n\nupdatePump():\n    static ticksLeft = 0\n    if ticksLeft &gt; 0:\n        decrement ticksLeft\n        if ticksLeft is 0:\n            set PUMP_PIN = LOW\n    else if gPumpRequest is true:\n        set PUMP_PIN = HIGH\n        set ticksLeft = PUMP_TICKS</pre>"
    }
   ]
  },
  {
   "id": "superloop-2-q",
   "kind": "question",
   "mins": 11,
   "src": "new",
   "q": "<p>The function <code>updateHeartbeat</code> is called once every <b>30 ms</b>.</p>",
   "parts": [
    {
     "q": "Write its pseudocode. Every 1.5 s it must switch the LED on (LED_PIN HIGH), and 90 ms later switch it off. It must not add any delay.",
     "marks": 9,
     "scheme": [
      [
       1,
       "Period = 1500 ÷ 30 = 50 ticks"
      ],
      [
       1,
       "On time = 90 ÷ 30 = 3 ticks"
      ],
      [
       2,
       "Two static counters (or one counter compared with two values)"
      ],
      [
       2,
       "Period counter counts down every call and reloads with 50"
      ],
      [
       1,
       "LED HIGH at the start of each period"
      ],
      [
       1,
       "LED LOW after 3 ticks"
      ],
      [
       1,
       "No delay or waiting loop"
      ]
     ],
     "sol": "<pre>constant PERIOD_TICKS = 50, ON_TICKS = 3\n\nupdateHeartbeat():\n    static nextFlash = 1\n    static onLeft = 0\n    if onLeft &gt; 0:\n        decrement onLeft\n        if onLeft is 0:\n            set LED_PIN = LOW\n    decrement nextFlash\n    if nextFlash is 0:\n        set LED_PIN = HIGH\n        set onLeft = ON_TICKS\n        set nextFlash = PERIOD_TICKS</pre>"
    }
   ]
  },
  {
   "id": "superloop-3-q",
   "kind": "question",
   "mins": 6,
   "src": "new",
   "q": "<p>A door sensor pin reads LOW while the door is shut and HIGH while it is open. The signal is already debounced.</p>",
   "parts": [
    {
     "q": "Write the pseudocode for <code>checkDoor</code>, called every superloop. It must set <code>gDoorOpened</code> to true only in the superloop where the door has just opened, and to false otherwise.",
     "marks": 5,
     "scheme": [
      [
       1,
       "A <b>static</b> variable holds the previous state, starting LOW"
      ],
      [
       1,
       "Reads the pin once per call"
      ],
      [
       1,
       "True when now HIGH <b>and</b> previously LOW"
      ],
      [
       1,
       "False in every other case"
      ],
      [
       1,
       "Saves the current state at the end"
      ]
     ],
     "sol": "<pre>checkDoor():\n    static prevDoor = LOW\n    set door = DOOR_PIN\n    if door is HIGH AND prevDoor is LOW:\n        set gDoorOpened = true\n    else:\n        set gDoorOpened = false\n    set prevDoor = door</pre>"
    }
   ]
  },
  {
   "id": "superloop-4-q",
   "kind": "question",
   "mins": 10,
   "src": "new",
   "q": "<p><code>updateBattery</code> is called once every <b>20 ms</b>. The global <code>gBatteryLow</code> is kept up to date by another task.</p>",
   "parts": [
    {
     "q": "Write its pseudocode. While the battery is low, BUZZER must change state every 400 ms. When the battery is not low, BUZZER must be OFF.",
     "marks": 8,
     "scheme": [
      [
       1,
       "400 ÷ 20 = 20 ticks"
      ],
      [
       1,
       "A <b>static</b> counter"
      ],
      [
       2,
       "Battery fine: buzzer OFF and the counter reset"
      ],
      [
       1,
       "Battery low: counts once per call"
      ],
      [
       2,
       "Toggles when the counter runs out and reloads it"
      ],
      [
       1,
       "No delay or waiting loop"
      ]
     ],
     "sol": "<pre>constant TOGGLE_TICKS = 20           // 400 / 20\n\nupdateBattery():\n    static ticksLeft = TOGGLE_TICKS\n    if gBatteryLow is false:\n        set BUZZER = OFF\n        set ticksLeft = TOGGLE_TICKS\n    else:\n        decrement ticksLeft\n        if ticksLeft is 0:\n            toggle BUZZER\n            set ticksLeft = TOGGLE_TICKS</pre>"
    }
   ]
  },
  {
   "id": "superloop-5-q",
   "kind": "question",
   "mins": 8,
   "src": "new",
   "q": "<p><code>countPresses</code> is called every superloop. BUTTON reads LOW while the button is pressed and is already debounced.</p>",
   "parts": [
    {
     "q": "Write its pseudocode. It must add one to the global <code>gPresses</code> for each new press. After the ninth press it goes back to 0 on the next one.",
     "marks": 7,
     "scheme": [
      [
       1,
       "Static previous value, starting HIGH"
      ],
      [
       1,
       "Reads the pin once per call"
      ],
      [
       2,
       "Acts only when now LOW and previously HIGH"
      ],
      [
       2,
       "Adds one, and goes from 9 back to 0"
      ],
      [
       1,
       "Saves the value at the end"
      ]
     ],
     "sol": "<pre>countPresses():\n    static prev = HIGH\n    set now = BUTTON\n    if now is LOW AND prev is HIGH:\n        increment gPresses\n        if gPresses is 10:\n            set gPresses = 0\n    set prev = now</pre>"
    }
   ]
  },
  {
   "id": "superloop-6-q",
   "kind": "question",
   "mins": 12,
   "src": "new",
   "q": "<p>The superloop period is <b>50 ms</b>. The global <code>gStart</code> is true for one superloop only.</p>",
   "parts": [
    {
     "q": "Write <code>updateValve</code>. After gStart it must wait 3 seconds, open the valve (VALVE HIGH) for 500 ms, and then close it. It must never delay other tasks.",
     "marks": 10,
     "scheme": [
      [
       1,
       "Wait = 3000 ÷ 50 = 60 ticks"
      ],
      [
       1,
       "Open = 500 ÷ 50 = 10 ticks"
      ],
      [
       2,
       "A static state (idle, waiting, open), or two static counters"
      ],
      [
       1,
       "gStart loads the wait counter"
      ],
      [
       1,
       "Counts down once per call"
      ],
      [
       2,
       "Opens the valve when the wait ends, and loads 10"
      ],
      [
       1,
       "Closes the valve after 10 more ticks"
      ],
      [
       1,
       "No delay or waiting loop"
      ]
     ],
     "sol": "<pre>constant WAIT_TICKS = 60, OPEN_TICKS = 10\n\nupdateValve():\n    static state = IDLE\n    static ticksLeft = 0\n    if state is IDLE:\n        if gStart:\n            set state = WAITING\n            set ticksLeft = WAIT_TICKS\n    else:\n        decrement ticksLeft\n        if ticksLeft is 0:\n            if state is WAITING:\n                set VALVE = HIGH\n                set state = OPEN\n                set ticksLeft = OPEN_TICKS\n            else:\n                set VALVE = LOW\n                set state = IDLE</pre>"
    }
   ]
  },
  {
   "id": "superloop-7-q",
   "kind": "question",
   "mins": 13,
   "src": "new",
   "q": "<p>A button (active-low) bounces for up to 30 ms. <code>pollButton</code> is called every <b>10 ms</b>. <code>gButton</code> is the accepted state and starts HIGH.</p><pre>pollButton():\n    static count = 0\n    set raw = BUTTON_PIN\n    // TODO</pre>",
   "parts": [
    {
     "q": "Complete the function. It must change gButton only after the new state has been seen on enough calls in a row.",
     "marks": 7,
     "scheme": [
      [
       1,
       "30 ÷ 10 = 3 calls in a row"
      ],
      [
       1,
       "Compares raw with gButton"
      ],
      [
       2,
       "Same: count goes back to 0"
      ],
      [
       1,
       "Different: count goes up"
      ],
      [
       2,
       "At 3: accepts the new state and resets count"
      ]
     ],
     "sol": "<pre>    if raw is gButton:\n        set count = 0\n    else:\n        increment count\n        if count is 3:\n            set gButton = raw\n            set count = 0</pre>"
    },
    {
     "q": "The pin reads H L H L L L L H L on nine calls in a row. On which call does gButton become LOW? Is it still LOW at the end?",
     "marks": 4,
     "scheme": [
      [
       1,
       "Calls 4, 5 and 6 are the first three LOW calls in a row"
      ],
      [
       1,
       "so it becomes LOW on call 6"
      ],
      [
       1,
       "Call 8 is one HIGH reading, so count goes to 1, and call 9 resets it"
      ],
      [
       1,
       "Still LOW at the end"
      ]
     ],
     "sol": "<p>Calls 4, 5 and 6 are the first three LOW calls in a row</p> <p>so it becomes LOW on call 6</p> <p>Call 8 is one HIGH reading, so count goes to 1, and call 9 resets it</p> <p>Still LOW at the end</p>"
    }
   ]
  }
 ],
 "interrupts": [
  {
   "id": "interrupts-f-q",
   "kind": "question",
   "mins": 8,
   "src": "new",
   "q": "<p>Timer0 sets the sampling rate of an ADC. When Timer0 times out, a conversion must start (set ADGO to 1). When the conversion ends (ADIF), the result in ADRESH must be copied to <code>gSample</code>.</p><pre>isr():\n    if ____ is 1:\n        clear ____\n        set TMR0 = TMR0_START\n        ____\n    if ____ is 1:\n        clear ____\n        ____</pre>",
   "parts": [
    {
     "q": "Fill the blanks. What type must <code>gSample</code> be, and why?",
     "marks": 7,
     "scheme": [
      [
       2,
       "TMR0IF tested and cleared"
      ],
      [
       1,
       "set ADGO = 1"
      ],
      [
       2,
       "ADIF tested and cleared"
      ],
      [
       1,
       "set gSample = ADRESH"
      ],
      [
       1,
       "A <b>volatile</b> global: the ISR changes it while the main program reads it"
      ]
     ],
     "sol": "<p>TMR0IF tested and cleared</p> <p>set ADGO = 1</p> <p>ADIF tested and cleared</p> <p>set gSample = ADRESH</p> <p>A <b>volatile</b> global: the ISR changes it while the main program reads it</p>"
    }
   ]
  },
  {
   "id": "interrupts-1-q",
   "kind": "question",
   "mins": 12,
   "src": "new",
   "q": "<p>A microcontroller uses <b>polled interrupts</b>. RCIF is set when a serial byte arrives and the byte is then in RCREG. Timer1 is already set up to time out after <b>5 ms</b>: setting TMR1ON to true starts it, setting it to false stops it, and TMR1IF is set at each timeout. The timer value is reloaded by calling <code>reloadTimer1()</code>.</p>",
   "parts": [
    {
     "q": "List the main differences between polled and vectored interrupts.",
     "marks": 3,
     "scheme": [
      [
       1,
       "Polled: one ISR that checks the flags in software. Vectored: a separate ISR for each source"
      ],
      [
       1,
       "Polled: priority is the order of the checks. Vectored: priority is set in hardware, such as a daisy chain"
      ],
      [
       1,
       "Vectored finds the source faster but needs more complex hardware"
      ]
     ],
     "sol": "<p>Polled: one ISR that checks the flags in software. Vectored: a separate ISR for each source</p> <p>Polled: priority is the order of the checks. Vectored: priority is set in hardware, such as a daisy chain</p> <p>Vectored finds the source faster but needs more complex hardware</p>"
    },
    {
     "q": "Write the ISR. Each received byte must be stored in <code>gByte</code>, and LED1 must be lit for <b>20 ms</b> after the latest byte.",
     "marks": 7,
     "scheme": [
      [
       1,
       "Tests TMR1IF and RCIF separately in one ISR"
      ],
      [
       1,
       "Clears each flag it handles"
      ],
      [
       1,
       "Stores RCREG in gByte"
      ],
      [
       1,
       "On a byte: LED on, timer reloaded and started"
      ],
      [
       2,
       "Counts <b>4</b> timeouts of 5 ms, restarted by each new byte"
      ],
      [
       1,
       "After the fourth: LED off and timer stopped"
      ]
     ],
     "sol": "<pre>volatile global gByte = 0\n\nisr():\n    static timeoutsLeft = 0\n    if TMR1IF is 1:\n        clear TMR1IF\n        reloadTimer1()\n        decrement timeoutsLeft\n        if timeoutsLeft is 0:\n            set LED1 = OFF\n            set TMR1ON = false\n    if RCIF is 1:\n        clear RCIF\n        set gByte = RCREG\n        set LED1 = ON\n        set timeoutsLeft = 4\n        reloadTimer1()\n        set TMR1ON = true</pre>"
    }
   ]
  },
  {
   "id": "interrupts-2-q",
   "kind": "question",
   "mins": 10,
   "src": "new",
   "q": "<p>A system has three interrupt sources, in this priority order: serial receive (RCIF), timer (TMR0IF), I/O port (PORTIF).</p>",
   "parts": [
    {
     "q": "Explain the difference between software polling and polled interrupts.",
     "marks": 2,
     "scheme": [
      [
       1,
       "Software polling: the main program keeps checking the device at times it chooses"
      ],
      [
       1,
       "Polled interrupts: hardware interrupts the main program, and the ISR then checks flags to find the source"
      ]
     ],
     "sol": "<p>Software polling: the main program keeps checking the device at times it chooses</p> <p>Polled interrupts: hardware interrupts the main program, and the ISR then checks flags to find the source</p>"
    },
    {
     "q": "Write an ISR using polled interrupts that gives these priorities when several flags are set together.",
     "marks": 4,
     "scheme": [
      [
       1,
       "One ISR"
      ],
      [
       1,
       "Checks RCIF, then TMR0IF, then PORTIF, in that order"
      ],
      [
       1,
       "Uses else if, so the highest priority is handled first"
      ],
      [
       1,
       "Clears the flag it handles"
      ]
     ],
     "sol": "<pre>isr():\n    if RCIF is 1:\n        clear RCIF\n        handle serial receive\n    else if TMR0IF is 1:\n        clear TMR0IF\n        handle timer\n    else if PORTIF is 1:\n        clear PORTIF\n        handle port</pre>"
    },
    {
     "q": "Two flags are set at the same moment. What happens to the lower-priority one?",
     "marks": 2,
     "scheme": [
      [
       1,
       "Its flag stays set while the first is handled"
      ],
      [
       1,
       "so the ISR runs again straight away and handles it"
      ]
     ],
     "sol": "<p>Its flag stays set while the first is handled</p> <p>so the ISR runs again straight away and handles it</p>"
    }
   ]
  },
  {
   "id": "interrupts-3-q",
   "kind": "question",
   "mins": 11,
   "src": "new",
   "q": "<p>A rain gauge sets INT0IF each time its bucket tips. Timer1 is running and sets TMR1IF every <b>100 ms</b>. <code>reloadTimer1()</code> reloads it. Polled interrupts are used.</p>",
   "parts": [
    {
     "q": "Write the ISR. It must count tips, and once every minute copy the count to the global <code>gTipsPerMinute</code> and start again from 0.",
     "marks": 9,
     "scheme": [
      [
       1,
       "60 s ÷ 100 ms = 600 timeouts"
      ],
      [
       2,
       "Tests TMR1IF and INT0IF separately in one ISR"
      ],
      [
       2,
       "Clears each flag it handles"
      ],
      [
       1,
       "Adds one tip for each INT0IF"
      ],
      [
       1,
       "Counts timeouts and reloads Timer1"
      ],
      [
       2,
       "After 600: copies the tips, then resets both counters"
      ]
     ],
     "sol": "<pre>volatile global gTipsPerMinute = 0\n\nisr():\n    static tips = 0\n    static timeouts = 0\n    if TMR1IF is 1:\n        clear TMR1IF\n        reloadTimer1()\n        increment timeouts\n        if timeouts is 600:\n            set timeouts = 0\n            set gTipsPerMinute = tips\n            set tips = 0\n    if INT0IF is 1:\n        clear INT0IF\n        increment tips</pre>"
    }
   ]
  },
  {
   "id": "interrupts-4-q",
   "kind": "question",
   "mins": 12,
   "src": "new",
   "q": "<p>When a valid card is read, a card reader sets CARDIF. LOCK = 0 opens a door and LOCK = 1 locks it. Timer0 sets TMR0IF every <b>50 ms</b> while TMR0IE is true, and reloads itself.</p>",
   "parts": [
    {
     "q": "Write one ISR that opens the door for 4 seconds after each valid card. A new card during that time starts the 4 seconds again.",
     "marks": 10,
     "scheme": [
      [
       2,
       "4000 ÷ 50 = 80 timeouts"
      ],
      [
       2,
       "Tests TMR0IF and CARDIF separately in one ISR"
      ],
      [
       2,
       "Clears each flag it handles"
      ],
      [
       2,
       "On a card: opens the lock, loads the counter and turns the timer interrupt on"
      ],
      [
       1,
       "On a timeout: counts down"
      ],
      [
       1,
       "At 0: locks the door and turns the timer interrupt off"
      ]
     ],
     "sol": "<pre>constant OPEN_TIMEOUTS = 80\n\nisr():\n    static timeoutsLeft = 0\n    if TMR0IF is 1:\n        clear TMR0IF\n        decrement timeoutsLeft\n        if timeoutsLeft is 0:\n            set LOCK = 1\n            set TMR0IE = false\n    if CARDIF is 1:\n        clear CARDIF\n        set LOCK = 0\n        set timeoutsLeft = OPEN_TIMEOUTS\n        set TMR0IE = true</pre>"
    }
   ]
  },
  {
   "id": "interrupts-5-q",
   "kind": "question",
   "mins": 12,
   "src": "new",
   "q": "<p>Messages of exactly <b>8 bytes</b> arrive over asynchronous serial. RCIF is set for each byte, and the byte is in RCREG.</p>",
   "parts": [
    {
     "q": "Write an ISR that stores the bytes in an array <code>gMsg</code> and sets <code>gMsgReady</code> to true when all 8 have arrived.",
     "marks": 7,
     "scheme": [
      [
       2,
       "Tests and clears RCIF"
      ],
      [
       1,
       "Stores RCREG at the right position"
      ],
      [
       1,
       "Static index that goes up by one"
      ],
      [
       2,
       "After the eighth: sets the flag and returns the index to 0"
      ],
      [
       1,
       "gMsg and gMsgReady are volatile globals"
      ]
     ],
     "sol": "<pre>volatile global gMsg[8], gMsgReady = false\n\nisr():\n    static index = 0\n    if RCIF is 1:\n        clear RCIF\n        set gMsg[index] = RCREG\n        increment index\n        if index is 8:\n            set index = 0\n            set gMsgReady = true</pre>"
    },
    {
     "q": "How should the superloop use this, and why should the ISR not process the message itself?",
     "marks": 3,
     "scheme": [
      [
       2,
       "A task checks gMsgReady, uses the message and sets the flag back to false"
      ],
      [
       1,
       "A long ISR holds up the main program and other interrupts"
      ]
     ],
     "sol": "<p>A task checks gMsgReady, uses the message and sets the flag back to false</p> <p>A long ISR holds up the main program and other interrupts</p>"
    }
   ]
  },
  {
   "id": "interrupts-6-q",
   "kind": "question",
   "mins": 10,
   "src": "new",
   "q": "<p>Four devices, D1 to D4, are joined to a CPU in a daisy chain. D1 is nearest the CPU. The system uses vectored interrupts.</p><svg viewBox=\"0 0 660 132\" fill=\"currentColor\"><rect x=\"10\" y=\"30\" width=\"80\" height=\"70\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50.0\" y=\"69.0\" text-anchor=\"middle\" font-size=\"12\" >CPU</text><text x=\"112\" y=\"46\" text-anchor=\"middle\" font-size=\"10\" >INTA</text><rect x=\"140\" y=\"30\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"185.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"12\" >Device D1</text><polyline points=\"90,54 140,54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polygon points=\"132,50 132,58 140,54\"/><polyline points=\"185,80 185,112\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"185\" cy=\"112\" r=\"3\"/><rect x=\"270\" y=\"30\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"315.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"12\" >Device D2</text><polyline points=\"230,54 270,54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polygon points=\"262,50 262,58 270,54\"/><polyline points=\"315,80 315,112\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"315\" cy=\"112\" r=\"3\"/><rect x=\"400\" y=\"30\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"445.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"12\" >Device D3</text><polyline points=\"360,54 400,54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polygon points=\"392,50 392,58 400,54\"/><polyline points=\"445,80 445,112\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"445\" cy=\"112\" r=\"3\"/><rect x=\"530\" y=\"30\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"575.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"12\" >Device D4</text><polyline points=\"490,54 530,54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polygon points=\"522,50 522,58 530,54\"/><polyline points=\"575,80 575,112\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"575\" cy=\"112\" r=\"3\"/><polyline points=\"50,100 50,112 575,112\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"110\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" >interrupt request (shared)</text><text x=\"185\" y=\"20\" text-anchor=\"middle\" font-size=\"10\" >highest priority</text><text x=\"575\" y=\"20\" text-anchor=\"middle\" font-size=\"10\" >lowest priority</text></svg>",
   "parts": [
    {
     "q": "D2 and D4 ask for service at the same moment. Explain, step by step, how the CPU serves both.",
     "marks": 7,
     "scheme": [
      [
       1,
       "Both assert the shared request line, and the CPU finishes its instruction"
      ],
      [
       1,
       "The CPU sends the acknowledge signal along the chain"
      ],
      [
       1,
       "D1 did not ask, so it passes the signal on"
      ],
      [
       1,
       "D2 keeps the signal and puts its ID (vector) on the data bus"
      ],
      [
       1,
       "The CPU uses the ID to find and run the ISR for D2"
      ],
      [
       1,
       "D4 is still asking, so the CPU acknowledges again"
      ],
      [
       1,
       "D1, D2 and D3 pass the signal on and D4 is served"
      ]
     ],
     "sol": "<p>Both assert the shared request line, and the CPU finishes its instruction</p> <p>The CPU sends the acknowledge signal along the chain</p> <p>D1 did not ask, so it passes the signal on</p> <p>D2 keeps the signal and puts its ID (vector) on the data bus</p> <p>The CPU uses the ID to find and run the ISR for D2</p> <p>D4 is still asking, so the CPU acknowledges again</p> <p>D1, D2 and D3 pass the signal on and D4 is served</p>"
    },
    {
     "q": "Give one advantage of polled interrupts over this scheme.",
     "marks": 1,
     "scheme": [
      [
       1,
       "Simpler hardware, or priority that is easy to change in software"
      ]
     ],
     "sol": "<p>Simpler hardware, or priority that is easy to change in software</p>"
    }
   ]
  }
 ],
 "digital": [
  {
   "id": "digital-2-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>A 7-segment display has to be driven from the data bus of a CPU system.</p>",
   "parts": [
    {
     "q": "Explain the difference between bus-aware and non-bus-aware devices, with an example of each.",
     "marks": 4,
     "scheme": [
      [
       1,
       "Bus-aware: understands the bus signals and timing, and has tri-state outputs, so it can connect directly"
      ],
      [
       1,
       "Example: memory chip, ADC or UART"
      ],
      [
       1,
       "Non-bus-aware: cannot follow the bus signalling, so it needs a latch or port in between"
      ],
      [
       1,
       "Example: switch, LED or 7-segment display"
      ]
     ],
     "sol": "<p>Bus-aware: understands the bus signals and timing, and has tri-state outputs, so it can connect directly</p> <p>Example: memory chip, ADC or UART</p> <p>Non-bus-aware: cannot follow the bus signalling, so it needs a latch or port in between</p> <p>Example: switch, LED or 7-segment display</p>"
    },
    {
     "q": "Sketch how the display is connected using a latch, and explain how a value is written to it.",
     "marks": 7,
     "scheme": [
      [
       2,
       "Data bus to the D inputs, Q outputs to the display"
      ],
      [
       2,
       "Latch enable driven by the address decoder and the write signal"
      ],
      [
       1,
       "CPU puts the address and the data on the buses"
      ],
      [
       1,
       "Latch enable goes active while write is active, so the data passes to Q"
      ],
      [
       1,
       "Enable goes inactive and Q holds the value while the bus is used for other things"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 596 160\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"70\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"45.0\" y=\"89.0\" text-anchor=\"middle\" font-size=\"12\" >CPU</text><polyline points=\"80,40 330,40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"200\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" >Data bus D7–D0</text><polyline points=\"330,40 330,64 350,64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><polyline points=\"80,90 120,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" >Address</text><rect x=\"120\" y=\"74\" width=\"76\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"158.0\" y=\"87.5\" text-anchor=\"middle\" font-size=\"11\" >Address</text><text x=\"158.0\" y=\"102.5\" text-anchor=\"middle\" font-size=\"11\" >decoder</text><polyline points=\"80,132 210,132\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"140\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" >write (active-high)</text><polyline points=\"196,90 226,90 226,100 240,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"210,132 226,132 226,116 240,116\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"240\" y=\"92\" width=\"46\" height=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"263.0\" y=\"112.0\" text-anchor=\"middle\" font-size=\"12\" >AND</text><polyline points=\"286,108 350,108\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"318\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" >LE</text><rect x=\"350\" y=\"48\" width=\"70\" height=\"90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"385.0\" y=\"97.0\" text-anchor=\"middle\" font-size=\"12\" >Latch</text><text x=\"362\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" >D</text><text x=\"410\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" >Q</text><polyline points=\"420,64 450,64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><rect x=\"450\" y=\"58\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"467\" y=\"53\" text-anchor=\"middle\" font-size=\"12\" >R ×7</text><polyline points=\"484,64 505,64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><rect x=\"505\" y=\"40\" width=\"80\" height=\"60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"545.0\" y=\"66.5\" text-anchor=\"middle\" font-size=\"12\" >7-segment</text><text x=\"545.0\" y=\"81.5\" text-anchor=\"middle\" font-size=\"12\" >display</text></svg>"
    },
    {
     "q": "Each segment has a 1.8 V forward drop and needs 12 mA from a 3.3 V output. Find the series resistor and say why it is needed.",
     "marks": 4,
     "scheme": [
      [
       1,
       "R = (3.3 − 1.8) ÷ 0.012"
      ],
      [
       1,
       "= 125 Ω"
      ],
      [
       1,
       "Without it, the current is limited only by the pin and LED"
      ],
      [
       1,
       "which could damage the LED or the port pin"
      ]
     ],
     "sol": "<p>R = (3.3 − 1.8) ÷ 0.012</p> <p>= 125 Ω</p> <p>Without it, the current is limited only by the pin and LED</p> <p>which could damage the LED or the port pin</p>"
    }
   ]
  },
  {
   "id": "digital-3-q",
   "kind": "question",
   "mins": 16,
   "src": "new",
   "q": "<p>Eight slide switches must be read by a CPU through its data bus. A latch with tri-state outputs is available. It has data inputs D, outputs Q, latch enable LE and output enable OE.</p>",
   "parts": [
    {
     "q": "Why can the switches not be joined straight to the data bus?",
     "marks": 3,
     "scheme": [
      [
       1,
       "They are not bus-aware: they do not respond to address or control signals"
      ],
      [
       1,
       "They would drive the bus all the time"
      ],
      [
       1,
       "so they would clash with other devices that use it"
      ]
     ],
     "sol": "<p>They are not bus-aware: they do not respond to address or control signals</p> <p>They would drive the bus all the time</p> <p>so they would clash with other devices that use it</p>"
    },
    {
     "q": "Sketch a circuit that connects them, and explain how the CPU reads the switches.",
     "marks": 8,
     "scheme": [
      [
       2,
       "Each switch has a pull-up (or pull-down) resistor and goes to a D input"
      ],
      [
       1,
       "Q outputs go to the data bus"
      ],
      [
       2,
       "OE comes from the address decoder and the read signal"
      ],
      [
       1,
       "The CPU puts the address on the bus and turns on read, so OE turns on"
      ],
      [
       1,
       "The switch values appear on the bus and the CPU reads them"
      ],
      [
       1,
       "Read ends and the outputs return to high impedance, so the bus is free"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 600 162\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"70\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"45.0\" y=\"89.0\" text-anchor=\"middle\" font-size=\"12\" >CPU</text><polyline points=\"80,40 330,40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"200\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" >Data bus D7–D0</text><polyline points=\"330,40 330,64 350,64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><polyline points=\"80,90 120,90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" >Address</text><rect x=\"120\" y=\"74\" width=\"76\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"158.0\" y=\"87.5\" text-anchor=\"middle\" font-size=\"11\" >Address</text><text x=\"158.0\" y=\"102.5\" text-anchor=\"middle\" font-size=\"11\" >decoder</text><polyline points=\"80,132 210,132\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"140\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" >read (active-high)</text><polyline points=\"196,90 226,90 226,100 240,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"210,132 226,132 226,116 240,116\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"240\" y=\"92\" width=\"46\" height=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"263.0\" y=\"112.0\" text-anchor=\"middle\" font-size=\"12\" >AND</text><polyline points=\"286,108 350,108\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"318\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" >OE</text><rect x=\"350\" y=\"48\" width=\"70\" height=\"90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"385.0\" y=\"97.0\" text-anchor=\"middle\" font-size=\"12\" >Latch</text><text x=\"362\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" >Q</text><text x=\"410\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" >D</text><polyline points=\"420,64 500,64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><rect x=\"500\" y=\"40\" width=\"90\" height=\"60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"545.0\" y=\"66.5\" text-anchor=\"middle\" font-size=\"11\" >8 switches</text><text x=\"545.0\" y=\"81.5\" text-anchor=\"middle\" font-size=\"11\" >with pull-ups</text><polyline points=\"385,138 385,152\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"392\" y=\"154\" text-anchor=\"start\" font-size=\"10\" >LE held on</text></svg>"
    },
    {
     "q": "How would the control connections differ if the device were eight LEDs?",
     "marks": 2,
     "scheme": [
      [
       1,
       "Data bus to D, and Q to the LEDs"
      ],
      [
       1,
       "LE comes from the address decoder and the <b>write</b> signal, and Q holds the value"
      ]
     ],
     "sol": "<p>Data bus to D, and Q to the LEDs</p> <p>LE comes from the address decoder and the <b>write</b> signal, and Q holds the value</p>"
    }
   ]
  },
  {
   "id": "digital-4-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>A 4 × 4 keypad has four column inputs, which select a column, and four row outputs, which show the pressed keys in it. It must be connected to a general CPU with two 4-bit latches.</p>",
   "parts": [
    {
     "q": "What is the difference between a bus-aware and a non-bus-aware device? Which is the keypad?",
     "marks": 4,
     "scheme": [
      [
       1,
       "Bus-aware: follows the bus timing and control signals"
      ],
      [
       1,
       "and has tri-state outputs, so it connects straight to the bus"
      ],
      [
       1,
       "Non-bus-aware: must be connected through a port or latch"
      ],
      [
       1,
       "The keypad is non-bus-aware"
      ]
     ],
     "sol": "<p>Bus-aware: follows the bus timing and control signals</p> <p>and has tri-state outputs, so it connects straight to the bus</p> <p>Non-bus-aware: must be connected through a port or latch</p> <p>The keypad is non-bus-aware</p>"
    },
    {
     "q": "Sketch the circuit and explain how each latch is used.",
     "marks": 11,
     "scheme": [
      [
       2,
       "Column latch: D from the data bus, Q to the keypad columns"
      ],
      [
       2,
       "Its LE comes from its own address and write. Its OE is always on"
      ],
      [
       2,
       "Row latch: D from the keypad rows, Q to the data bus"
      ],
      [
       2,
       "Its OE comes from its own address and read. Its LE is always on"
      ],
      [
       1,
       "Write a column pattern, and the latch holds it on the columns"
      ],
      [
       1,
       "Then read the row latch to see which keys are pressed"
      ],
      [
       1,
       "The row latch stays disconnected (high impedance) at all other times"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 640 262\" fill=\"currentColor\"><rect x=\"8\" y=\"20\" width=\"56\" height=\"232\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"36.0\" y=\"140.0\" text-anchor=\"middle\" font-size=\"12\" >CPU</text><polyline points=\"64,36 306,36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"190\" y=\"28\" text-anchor=\"middle\" font-size=\"12\" >Data bus D7–D0</text><polyline points=\"306,36 306,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><polyline points=\"64,116 96,116\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" /><text x=\"80\" y=\"108\" text-anchor=\"middle\" font-size=\"10\" >Addr</text><rect x=\"96\" y=\"92\" width=\"74\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"133.0\" y=\"113.5\" text-anchor=\"middle\" font-size=\"11\" >Address</text><text x=\"133.0\" y=\"128.5\" text-anchor=\"middle\" font-size=\"11\" >decoder</text><rect x=\"212\" y=\"76\" width=\"44\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"234.0\" y=\"95.0\" text-anchor=\"middle\" font-size=\"12\" >AND</text><polyline points=\"170,104 190,104 190,84 212,84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"181\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" >Y1</text><polyline points=\"64,168 200,168 200,98 212,98\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"100\" y=\"162\" text-anchor=\"middle\" font-size=\"10\" >write</text><rect x=\"212\" y=\"206\" width=\"44\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"234.0\" y=\"225.0\" text-anchor=\"middle\" font-size=\"12\" >AND</text><polyline points=\"170,132 186,132 186,214 212,214\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"178\" y=\"208\" text-anchor=\"middle\" font-size=\"10\" >Y2</text><polyline points=\"64,228 212,228\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"100\" y=\"222\" text-anchor=\"middle\" font-size=\"10\" >read</text><rect x=\"350\" y=\"48\" width=\"96\" height=\"72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"398.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"12\" >Latch 1</text><text x=\"356\" y=\"66\" text-anchor=\"start\" font-size=\"11\" >D</text><text x=\"440\" y=\"66\" text-anchor=\"end\" font-size=\"11\" >Q</text><text x=\"356\" y=\"94\" text-anchor=\"start\" font-size=\"11\" >LE</text><text x=\"440\" y=\"110\" text-anchor=\"end\" font-size=\"11\" >OE</text><polyline points=\"446,106 458,106\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"461\" y=\"110\" text-anchor=\"start\" font-size=\"9.5\" >OE always on</text><polyline points=\"306,62 350,62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><circle cx=\"306\" cy=\"62\" r=\"3\"/><polyline points=\"256,91 350,91\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"280\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" >LE</text><rect x=\"350\" y=\"164\" width=\"96\" height=\"72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"398.0\" y=\"204.0\" text-anchor=\"middle\" font-size=\"12\" >Latch 2</text><text x=\"356\" y=\"182\" text-anchor=\"start\" font-size=\"11\" >Q</text><text x=\"440\" y=\"182\" text-anchor=\"end\" font-size=\"11\" >D</text><text x=\"356\" y=\"210\" text-anchor=\"start\" font-size=\"11\" >OE</text><text x=\"440\" y=\"226\" text-anchor=\"end\" font-size=\"11\" >LE</text><polyline points=\"446,222 458,222\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"461\" y=\"226\" text-anchor=\"start\" font-size=\"9.5\" >LE always on</text><polyline points=\"306,178 350,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><polyline points=\"256,221 330,221 330,207 350,207\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"282\" y=\"215\" text-anchor=\"middle\" font-size=\"10\" >OE</text><rect x=\"548\" y=\"40\" width=\"76\" height=\"160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"586.0\" y=\"124.0\" text-anchor=\"middle\" font-size=\"12\" >Keypad</text><polyline points=\"446,62 548,62\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><text x=\"500\" y=\"56\" text-anchor=\"middle\" font-size=\"10\" >columns</text><polyline points=\"446,178 548,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" /><text x=\"500\" y=\"172\" text-anchor=\"middle\" font-size=\"10\" >rows</text><polygon points=\"538,57 538,67 547,62\"/><polygon points=\"340,57 340,67 349,62\"/><polygon points=\"456,173 456,183 447,178\"/><polygon points=\"322,173 322,183 313,178\"/></svg>"
    }
   ]
  },
  {
   "id": "digital-5-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>A 5 V supply goes through R1 (47 kΩ) to a node. The digital input is joined to this node. A capacitor C1 goes from the node to ground. A switch in series with R2 (100 Ω) also goes from the node to ground.</p>",
   "parts": [
    {
     "q": "State the purpose of each component. Is the circuit active-high or active-low?",
     "marks": 5,
     "scheme": [
      [
       1,
       "R1 pulls the input HIGH and charges C1 while the switch is open"
      ],
      [
       1,
       "C1 slows the changes, so bounces do not show at the input"
      ],
      [
       1,
       "The switch joins the node to ground through R2"
      ],
      [
       1,
       "R2 limits the current when C1 discharges through the switch"
      ],
      [
       1,
       "Active-low: pressed gives about 0 V"
      ]
     ],
     "sol": "<p>R1 pulls the input HIGH and charges C1 while the switch is open</p> <p>C1 slows the changes, so bounces do not show at the input</p> <p>The switch joins the node to ground through R2</p> <p>R2 limits the current when C1 discharges through the switch</p> <p>Active-low: pressed gives about 0 V</p>"
    },
    {
     "q": "Why should R2 be much smaller than R1?",
     "marks": 2,
     "scheme": [
      [
       1,
       "While pressed, R1 and R2 form a divider, so the node is at 5 × R2 ÷ (R1 + R2)"
      ],
      [
       1,
       "This must be well below the LOW threshold. Here it is 0.01 V"
      ]
     ],
     "sol": "<p>While pressed, R1 and R2 form a divider, so the node is at 5 × R2 ÷ (R1 + R2)</p> <p>This must be well below the LOW threshold. Here it is 0.01 V</p>"
    },
    {
     "q": "What would you add to the circuit, and why?",
     "marks": 2,
     "scheme": [
      [
       1,
       "A Schmitt trigger between the node and the input"
      ],
      [
       1,
       "Its two thresholds turn the slow slope into one clean edge"
      ]
     ],
     "sol": "<p>A Schmitt trigger between the node and the input</p> <p>Its two thresholds turn the slow slope into one clean edge</p>"
    },
    {
     "q": "Sketch the voltage at the switch, at the capacitor and after your addition during a press and a release.",
     "marks": 6,
     "scheme": [
      [
       2,
       "Switch: bounces at both the press and the release"
      ],
      [
       2,
       "Capacitor: smooth fall, then a slower smooth rise, with the thresholds marked"
      ],
      [
       2,
       "Output: one clean change each way"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 580 154\" fill=\"currentColor\"><text x=\"4\" y=\"36\" text-anchor=\"start\" font-size=\"10.5\" >Switch</text><polyline points=\"110,24 170,24 170,48 176,48 176,24 182,24 182,48 188,48 188,24 192,24 192,48 360,48 360,24 366,24 366,48 372,48 372,24 378,24 378,48 382,48 382,24 540,24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" /><text x=\"4\" y=\"84\" text-anchor=\"start\" font-size=\"10.5\" >Capacitor</text><polyline points=\"110,72 170,72 170,72.0 174,75.98992996619566 178,79.31654571842691 182,82.09012130916457 186,84.40259805144419 190,86.3306322833008 194,87.9381364502601 198,89.27839774028043 202,90.39584450181808 206,91.32751900004376 210,92.10430533163564 214,92.75195320232129 218,93.29193150439063 222,93.74213998943823 226,94.11750262758886 230,94.43046232248335 234,94.69139338134156 238,94.90894541308103 242,95.09033005437699 246,95.24156002835153 250,95.36764846045322 254,95.47277505865355 258,95.56042466667037 262,95.63350278312257 266,95.69443187596201 270,95.74523168491257 274,95.78758617386275 278,95.82289935261855 282,95.85234181845271 286,95.87688956025727 290,95.89735631161898 294,95.91442052529032 298,95.92864786323346 302,95.94050994776 306,95.95039999534846 310,95.95864585138523 314,95.96552085791792 318,95.97125291467634 322,95.97603203372525 326,95.9800166381781 330,95.98333881376803 334,95.98610868736051 338,95.98841807755093 342,95.99034353836117 346,95.99194889693034 350,95.99328736932195 354,95.99440332458421 358,95.99533375554057 360,96.0 364,92.57769405985059 368,89.64339553420044 372,87.12751647832127 376,84.97039191567681 380,83.1208648615482 384,81.53507311674507 388,80.17540905977859 392,79.00962776859394 396,78.01008232064831 400,77.15306813620073 404,76.4182608156793 408,75.78823413923644 412,75.24804679767871 416,74.78488805394625 420,74.38777393187661 424,74.04728672726013 428,73.75535166359799 432,73.50504539587372 436,73.2904318209365 440,73.10642130068031 444,72.94864995944589 448,72.8133761931403 452,72.69739193575029 456,72.59794657890319 460,72.51268174020016 464,72.43957533332961 468,72.37689361356307 472,72.32315006137551 476,72.27707012910031 480,72.23756101457289 484,72.20368574493453 488,72.17464095598397 492,72.1497378401066 496,72.12838581095401 500,72.11007849747656 504,72.0943817351517 508,72.08092326961622 512,72.06938392852022 516,72.05949005224 520,72.05100700394163 524,72.04373360508419 528,72.03749736439819 532,72.0321503871932 536,72.02756586798198 540,72.02363508324281\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" /><polyline points=\"110,80 540,80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.7\" stroke-dasharray=\"4,3\"/><polyline points=\"110,89 540,89\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.7\" stroke-dasharray=\"4,3\"/><text x=\"544\" y=\"83\" text-anchor=\"start\" font-size=\"9\" >Vth+</text><text x=\"544\" y=\"93\" text-anchor=\"start\" font-size=\"9\" >Vth−</text><text x=\"4\" y=\"132\" text-anchor=\"start\" font-size=\"10.5\" >Schmitt output</text><polyline points=\"110,120 197.1071609884379,120 197.1071609884379,144 388.56391950537085,144 388.56391950537085,120 540,120\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" /><text x=\"180\" y=\"14\" text-anchor=\"middle\" font-size=\"10\" >pressed</text><text x=\"371\" y=\"14\" text-anchor=\"middle\" font-size=\"10\" >released</text></svg>"
    }
   ]
  },
  {
   "id": "digital-6-q",
   "kind": "question",
   "mins": 6,
   "src": "new",
   "q": "<p>A push button must give a HIGH level at a microcontroller input when it is pressed.</p>",
   "parts": [
    {
     "q": "Sketch the circuit with a pull-up or pull-down resistor, as appropriate. Explain the role of the resistor.",
     "marks": 5,
     "scheme": [
      [
       1,
       "Button between V<sub>DD</sub> and the input (The right-hand circuit.)"
      ],
      [
       1,
       "Pull-down resistor from the input to ground"
      ],
      [
       1,
       "Open: the resistor holds the input LOW, so it does not float"
      ],
      [
       1,
       "Pressed: the input is joined to V<sub>DD</sub> and reads HIGH"
      ],
      [
       1,
       "The resistor limits the current from V<sub>DD</sub> to ground while pressed"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 560 184\" fill=\"currentColor\"><text x=\"130\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"130,18 130,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"124\" y=\"30\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"118\" y=\"51\" text-anchor=\"end\" font-size=\"12\" >R pull-up</text><polyline points=\"130,64 130,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"130,100 116,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"130\" cy=\"100\" r=\"3\"/><circle cx=\"130\" cy=\"134\" r=\"3\"/><polyline points=\"130,134 130,146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"120,146 140,146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"124,150 136,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"128,154 132,154\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"108\" y=\"122\" text-anchor=\"end\" font-size=\"11\" >button</text><circle cx=\"130\" cy=\"82\" r=\"3\"/><polyline points=\"130,82 170,82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"174\" y=\"86\" text-anchor=\"start\" font-size=\"11\" >input pin</text><text x=\"130\" y=\"176\" text-anchor=\"middle\" font-size=\"12\" >Active-low: pressed = 0</text><text x=\"400\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"400,18 400,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"400,30 386,60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"400\" cy=\"30\" r=\"3\"/><circle cx=\"400\" cy=\"64\" r=\"3\"/><polyline points=\"400,64 400,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"394\" y=\"100\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"388\" y=\"121\" text-anchor=\"end\" font-size=\"12\" >R pull-down</text><polyline points=\"400,134 400,146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"390,146 410,146\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"394,150 406,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"398,154 402,154\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"378\" y=\"50\" text-anchor=\"end\" font-size=\"11\" >button</text><circle cx=\"400\" cy=\"82\" r=\"3\"/><polyline points=\"400,82 440,82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"444\" y=\"86\" text-anchor=\"start\" font-size=\"11\" >input pin</text><text x=\"400\" y=\"176\" text-anchor=\"middle\" font-size=\"12\" >Active-high: pressed = 1</text></svg>"
    }
   ]
  }
 ],
 "i2c": [
  {
   "id": "i2c-2-q",
   "kind": "question",
   "mins": 22,
   "src": "new",
   "q": "<p>An MCU drives a small text display over I2C at 100 kHz. The display address is 0x3C. To show new text the MCU sends three separate write operations:</p><ul><li>Set cursor: 0x80, then the position.</li><li>Write text: 0x40, then the characters.</li><li>Refresh: 0xA4.</li></ul><p>After each operation the display needs 40 µs before it can be used again.</p>",
   "parts": [
    {
     "q": "List the protocol elements needed to show \"GO\" (0x47, 0x4F) at position 5. Show who sends each one.",
     "marks": 9,
     "scheme": [
      [
       2,
       "Every operation begins with start, 0x3C and W from the controller"
      ],
      [
       2,
       "ACK from the peripheral after the address and after every byte"
      ],
      [
       2,
       "Operation 1: 0x80, 0x05, then stop"
      ],
      [
       2,
       "Operation 2: 0x40, 0x47, 0x4F, then stop"
      ],
      [
       1,
       "Operation 3: 0xA4, then stop"
      ]
     ],
     "sol": "<p>Every operation begins with start, 0x3C and W from the controller</p> <p>ACK from the peripheral after the address and after every byte</p> <p>Operation 1: 0x80, 0x05, then stop</p> <p>Operation 2: 0x40, 0x47, 0x4F, then stop</p> <p>Operation 3: 0xA4, then stop</p>"
    },
    {
     "q": "Calculate the time for the whole sequence, including delays, and the maximum number of updates per second.",
     "marks": 9,
     "scheme": [
      [
       1,
       "Bit time = 10 µs"
      ],
      [
       2,
       "Operation 1: 0.5 + 7 + 1 + 1 + 2 × 9 + 0.5 = 28 bits"
      ],
      [
       1,
       "Operation 2: 0.5 + 9 + 3 × 9 + 0.5 = 37 bits"
      ],
      [
       1,
       "Operation 3: 19 bits"
      ],
      [
       1,
       "84 bits × 10 µs = 840 µs"
      ],
      [
       2,
       "Three delays of 40 µs = 120 µs, total 960 µs"
      ],
      [
       1,
       "1 ÷ 960 µs = 1042 updates per second"
      ]
     ],
     "sol": "<p>Bit time = 10 µs</p> <p>Operation 1: 0.5 + 7 + 1 + 1 + 2 × 9 + 0.5 = 28 bits</p> <p>Operation 2: 0.5 + 9 + 3 × 9 + 0.5 = 37 bits</p> <p>Operation 3: 19 bits</p> <p>84 bits × 10 µs = 840 µs</p> <p>Three delays of 40 µs = 120 µs, total 960 µs</p> <p>1 ÷ 960 µs = 1042 updates per second</p>"
    }
   ]
  },
  {
   "id": "i2c-3-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>An MCU reads four bytes from register 0x07 of a pressure sensor at I2C address 0x48. The clock is 400 kHz. It uses a <b>repeated start</b> between the two parts.</p>",
   "parts": [
    {
     "q": "What is a repeated start, and why is it useful?",
     "marks": 3,
     "scheme": [
      [
       2,
       "A second start condition is sent without a stop first"
      ],
      [
       1,
       "No other controller can take the bus between the two parts (and it is slightly quicker)"
      ]
     ],
     "sol": "<p>A second start condition is sent without a stop first</p> <p>No other controller can take the bus between the two parts (and it is slightly quicker)</p>"
    },
    {
     "q": "Write pseudocode using <code>i2c_start(address, isRead)</code>, <code>i2c_repStart(address, isRead)</code>, <code>i2c_write(byte)</code>, <code>i2c_read(ackOrNack)</code> and <code>i2c_stop()</code>.",
     "marks": 7,
     "scheme": [
      [
       1,
       "Start with 0x48, write"
      ],
      [
       1,
       "Writes 0x07"
      ],
      [
       2,
       "Repeated start with 0x48, read"
      ],
      [
       2,
       "Three reads with ACK, and the last with NACK"
      ],
      [
       1,
       "Stop"
      ]
     ],
     "sol": "<pre>i2c_start(0x48, WRITE)\ni2c_write(0x07)\ni2c_repStart(0x48, READ)\nfor i = 0 to 2:\n    set data[i] = i2c_read(ACK)\nset data[3] = i2c_read(NACK)\ni2c_stop()</pre>"
    },
    {
     "q": "How long does this take, and what is the effective data rate if it is repeated without a gap?",
     "marks": 5,
     "scheme": [
      [
       1,
       "First part: 0.5 + 9 + 9 = 18.5 bits, with no stop"
      ],
      [
       1,
       "Second part: 0.5 + 9 + 4 × 9 + 0.5 = 46 bits"
      ],
      [
       1,
       "64.5 bits × 2.5 µs = 161.25 µs"
      ],
      [
       2,
       "4 × 8 = 32 data bits ÷ 161.25 µs = 198.4 thousand bits per second"
      ]
     ],
     "sol": "<p>First part: 0.5 + 9 + 9 = 18.5 bits, with no stop</p> <p>Second part: 0.5 + 9 + 4 × 9 + 0.5 = 46 bits</p> <p>64.5 bits × 2.5 µs = 161.25 µs</p> <p>4 × 8 = 32 data bits ÷ 161.25 µs = 198.4 thousand bits per second</p>"
    }
   ]
  }
 ],
 "adc": [
  {
   "id": "adc-1-q",
   "kind": "question",
   "mins": 22,
   "src": "new",
   "q": "<p>A pressure sensor gives V = 0.4 + 0.02 × P volts, where P is in kPa (0 to 200). Only 80 to 120 kPa matters. The signal goes to a 10-bit ADC in a PIC16. V<sub>DD</sub> = 5 V and V<sub>SS</sub> = 0 V.</p>",
   "parts": [
    {
     "q": "Why do the number of bits and the reference voltages matter?",
     "marks": 3,
     "scheme": [
      [
       1,
       "B bits give 2<sup>B</sup> steps"
      ],
      [
       1,
       "The references set the voltage range those steps are spread over"
      ],
      [
       1,
       "Matching the references to the signal gives the smallest step, so the best resolution"
      ]
     ],
     "sol": "<p>B bits give 2<sup>B</sup> steps</p> <p>The references set the voltage range those steps are spread over</p> <p>Matching the references to the signal gives the smallest step, so the best resolution</p>"
    },
    {
     "q": "Choose reference levels, then sketch a circuit that provides them, with component values.",
     "marks": 6,
     "scheme": [
      [
       1,
       "80 kPa gives 2.0 V, so V<sub>REF−</sub> = 2.0 V"
      ],
      [
       1,
       "120 kPa gives 2.8 V, so V<sub>REF+</sub> = 2.8 V"
      ],
      [
       2,
       "Three resistors in series from VDD to ground, with both taps labelled"
      ],
      [
       1,
       "Ratio from the ground end 2.0 : 0.8 : 2.2"
      ],
      [
       1,
       "Example: 2 kΩ, 800 Ω, 2.2 kΩ (5 kΩ total, 1 mA)"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 190 196\" fill=\"currentColor\"><text x=\"60\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"60,18 60,28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"54\" y=\"28\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"49\" text-anchor=\"end\" font-size=\"12\" >R3</text><polyline points=\"60,62 60,84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"73\" r=\"3\"/><polyline points=\"60,73 120,73\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"77\" text-anchor=\"start\" font-size=\"12\" >VREF+</text><rect x=\"54\" y=\"84\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"105\" text-anchor=\"end\" font-size=\"12\" >R2</text><polyline points=\"60,118 60,140\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"129\" r=\"3\"/><polyline points=\"60,129 120,129\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"133\" text-anchor=\"start\" font-size=\"12\" >VREF−</text><rect x=\"54\" y=\"140\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"161\" text-anchor=\"end\" font-size=\"12\" >R1</text><polyline points=\"60,174 60,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"50,182 70,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"54,186 66,186\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"58,190 62,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /></svg>"
    },
    {
     "q": "What is the smallest pressure change that can be resolved?",
     "marks": 3,
     "scheme": [
      [
       2,
       "Step = 0.8 ÷ 1024 = 0.781 mV"
      ],
      [
       1,
       "÷ 0.02 V per kPa = 0.039 kPa"
      ]
     ],
     "sol": "<p>Step = 0.8 ÷ 1024 = 0.781 mV</p> <p>÷ 0.02 V per kPa = 0.039 kPa</p>"
    },
    {
     "q": "The ADC reads 450. What is the pressure?",
     "marks": 3,
     "scheme": [
      [
       1,
       "V = 450 × 0.8 ÷ 1024 + 2.0"
      ],
      [
       1,
       "= 2.3516 V"
      ],
      [
       1,
       "P = (V − 0.4) ÷ 0.02 = 97.6 kPa"
      ]
     ],
     "sol": "<p>V = 450 × 0.8 ÷ 1024 + 2.0</p> <p>= 2.3516 V</p> <p>P = (V − 0.4) ÷ 0.02 = 97.6 kPa</p>"
    },
    {
     "q": "What does the ADC read at 112 kPa?",
     "marks": 3,
     "scheme": [
      [
       1,
       "V = 0.4 + 0.02 × 112 = 2.64 V"
      ],
      [
       1,
       "(2.64 − 2.0) × 1024 ÷ 0.8 = 819.2"
      ],
      [
       1,
       "Round down: 819"
      ]
     ],
     "sol": "<p>V = 0.4 + 0.02 × 112 = 2.64 V</p> <p>(2.64 − 2.0) × 1024 ÷ 0.8 = 819.2</p> <p>Round down: 819</p>"
    }
   ]
  },
  {
   "id": "adc-2-q",
   "kind": "question",
   "mins": 14,
   "src": "new",
   "q": "<p>A monitor measures <b>6 battery cells</b> with one 10-bit ADC, one cell after another. For each reading the ADC needs an acquisition time of 25 µs and a start delay of 1 µs. The conversion then takes 12 × T<sub>AD</sub>, where T<sub>AD</sub> = 2 µs. V<sub>REF−</sub> = 2.5 V and V<sub>REF+</sub> = 4.5 V.</p>",
   "parts": [
    {
     "q": "What is the total time for one reading?",
     "marks": 3,
     "scheme": [
      [
       1,
       "Conversion = 12 × 2 = 24 µs"
      ],
      [
       1,
       "25 + 1 + 24"
      ],
      [
       1,
       "= 50 µs"
      ]
     ],
     "sol": "<p>Conversion = 12 × 2 = 24 µs</p> <p>25 + 1 + 24</p> <p>= 50 µs</p>"
    },
    {
     "q": "What is the highest sampling rate for each cell when all six are read in turn?",
     "marks": 3,
     "scheme": [
      [
       2,
       "One round takes 6 × 50 = 300 µs"
      ],
      [
       1,
       "1 ÷ 300 µs = 3333 samples per second for each cell"
      ]
     ],
     "sol": "<p>One round takes 6 × 50 = 300 µs</p> <p>1 ÷ 300 µs = 3333 samples per second for each cell</p>"
    },
    {
     "q": "Each cell must be sampled at least 5000 times per second. How many cells can one ADC handle?",
     "marks": 3,
     "scheme": [
      [
       1,
       "Time allowed for one round = 1 ÷ 5000 = 200 µs"
      ],
      [
       1,
       "200 ÷ 50"
      ],
      [
       1,
       "= 4 cells"
      ]
     ],
     "sol": "<p>Time allowed for one round = 1 ÷ 5000 = 200 µs</p> <p>200 ÷ 50</p> <p>= 4 cells</p>"
    },
    {
     "q": "A cell reads 640. What is its voltage?",
     "marks": 3,
     "scheme": [
      [
       1,
       "Step = 2 ÷ 1024 = 1.953 mV"
      ],
      [
       1,
       "640 × 1.953 mV = 1.25 V"
      ],
      [
       1,
       "Add 2.5: 3.75 V"
      ]
     ],
     "sol": "<p>Step = 2 ÷ 1024 = 1.953 mV</p> <p>640 × 1.953 mV = 1.25 V</p> <p>Add 2.5: 3.75 V</p>"
    }
   ]
  },
  {
   "id": "adc-3-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>A bend sensor has a resistance R<sub>S</sub> that falls from 30 kΩ (flat) to 10 kΩ (fully bent). It is joined between V<sub>DD</sub> = 5 V and the ADC input. A 20 kΩ resistor goes from the ADC input to ground. The ADC has 10 bits.</p>",
   "parts": [
    {
     "q": "What are the lowest and highest voltages at the ADC input?",
     "marks": 4,
     "scheme": [
      [
       2,
       "V = V<sub>DD</sub> × 20 ÷ (R<sub>S</sub> + 20)"
      ],
      [
       1,
       "Flat: 5 × 20 ÷ 50 = 2.0 V"
      ],
      [
       1,
       "Fully bent: 5 × 20 ÷ 30 = 3.33 V"
      ]
     ],
     "sol": "<p>V = V<sub>DD</sub> × 20 ÷ (R<sub>S</sub> + 20)</p> <p>Flat: 5 × 20 ÷ 50 = 2.0 V</p> <p>Fully bent: 5 × 20 ÷ 30 = 3.33 V</p>"
    },
    {
     "q": "V<sub>REF−</sub> is 2 V and V<sub>REF+</sub> is 3.4 V. Sketch a circuit that provides them. Give resistor values that draw about 1 mA from 5 V.",
     "marks": 5,
     "scheme": [
      [
       2,
       "Three resistors in series from V<sub>DD</sub> to ground, with two labelled taps"
      ],
      [
       2,
       "Ratio from the ground end 2 : 1.4 : 1.6"
      ],
      [
       1,
       "2 kΩ, 1.4 kΩ and 1.6 kΩ (5 kΩ in total)"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 190 196\" fill=\"currentColor\"><text x=\"60\" y=\"14\" text-anchor=\"middle\" font-size=\"12\" >VDD</text><polyline points=\"60,18 60,28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"54\" y=\"28\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"49\" text-anchor=\"end\" font-size=\"12\" >R3</text><polyline points=\"60,62 60,84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"73\" r=\"3\"/><polyline points=\"60,73 120,73\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"77\" text-anchor=\"start\" font-size=\"12\" >VREF+</text><rect x=\"54\" y=\"84\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"105\" text-anchor=\"end\" font-size=\"12\" >R2</text><polyline points=\"60,118 60,140\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"60\" cy=\"129\" r=\"3\"/><polyline points=\"60,129 120,129\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"124\" y=\"133\" text-anchor=\"start\" font-size=\"12\" >VREF−</text><rect x=\"54\" y=\"140\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"48\" y=\"161\" text-anchor=\"end\" font-size=\"12\" >R1</text><polyline points=\"60,174 60,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"50,182 70,182\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"54,186 66,186\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"58,190 62,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /></svg>"
    },
    {
     "q": "The ADC reads 800. Find R<sub>S</sub>.",
     "marks": 6,
     "scheme": [
      [
       1,
       "Step = 1.4 ÷ 1024 = 1.367 mV"
      ],
      [
       1,
       "V = 800 × 1.367 mV + 2"
      ],
      [
       1,
       "= 3.094 V"
      ],
      [
       2,
       "R<sub>S</sub> = 20 × (5 ÷ V − 1)"
      ],
      [
       1,
       "= 12.3 kΩ"
      ]
     ],
     "sol": "<p>Step = 1.4 ÷ 1024 = 1.367 mV</p> <p>V = 800 × 1.367 mV + 2</p> <p>= 3.094 V</p> <p>R<sub>S</sub> = 20 × (5 ÷ V − 1)</p> <p>= 12.3 kΩ</p>"
    }
   ]
  }
 ],
 "comparator": [
  {
   "id": "comparator-1-q",
   "kind": "question",
   "mins": 22,
   "src": "new",
   "q": "<p>A cooling fan is controlled by a thermistor and a comparator. The thermistor (R<sub>T</sub>) and a fixed 4.7 kΩ resistor (R<sub>f</sub>) form a divider: V<sub>signal</sub> = V<sub>CC</sub> × R<sub>f</sub> ÷ (R<sub>T</sub> + R<sub>f</sub>), with V<sub>CC</sub> = 5 V. V<sub>signal</sub> goes to V<sub>IN−</sub>. R<sub>T</sub> is 5 kΩ at 40 °C, where the fan must switch on, and 8 kΩ at 30 °C, where it must switch off again. The fan runs when the comparator output is LOW.</p>",
   "parts": [
    {
     "q": "Why is hysteresis useful here?",
     "marks": 3,
     "scheme": [
      [
       1,
       "Near one threshold, noise or small changes make the output switch rapidly on and off"
      ],
      [
       1,
       "Two thresholds are used: a higher one going up, a lower one going down"
      ],
      [
       1,
       "Once switched, the signal must move by the full gap to switch back, so there is no chatter"
      ]
     ],
     "sol": "<p>Near one threshold, noise or small changes make the output switch rapidly on and off</p> <p>Two thresholds are used: a higher one going up, a lower one going down</p> <p>Once switched, the signal must move by the full gap to switch back, so there is no chatter</p>"
    },
    {
     "q": "Calculate V<sub>signal</sub> at 40 °C and at 30 °C.",
     "marks": 2,
     "scheme": [
      [
       1,
       "40 °C: 5 × 4.7 ÷ 9.7 = 2.42 V"
      ],
      [
       1,
       "30 °C: 5 × 4.7 ÷ 12.7 = 1.85 V"
      ]
     ],
     "sol": "<p>40 °C: 5 × 4.7 ÷ 9.7 = 2.42 V</p> <p>30 °C: 5 × 4.7 ÷ 12.7 = 1.85 V</p>"
    },
    {
     "q": "Sketch and label the comparator circuit, including a reference with hysteresis. Explain how it works.",
     "marks": 7,
     "scheme": [
      [
       1,
       "Signal to the − input, reference to the + input, output labelled"
      ],
      [
       1,
       "R1 from VCC and R2 to ground form the basic reference"
      ],
      [
       2,
       "R3 feeds the output back to the + input"
      ],
      [
       1,
       "Output HIGH: R3 acts in parallel with R1 and raises the reference (upper threshold)"
      ],
      [
       1,
       "Output LOW: R3 acts in parallel with R2 and lowers the reference (lower threshold)"
      ],
      [
       1,
       "So the signal must rise above the upper one, then fall below the lower one, to switch"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 450 212\" fill=\"currentColor\"><text x=\"20\" y=\"64\" text-anchor=\"start\" font-size=\"12\" >V signal</text><polyline points=\"72,60 215,60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"228\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" >−</text><polygon points=\"215,35 215,135 300,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"228\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" >+</text><polyline points=\"300,85 390,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"394\" y=\"89\" text-anchor=\"start\" font-size=\"12\" >COUT</text><circle cx=\"340\" cy=\"85\" r=\"3\"/><polyline points=\"120,110 215,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"150\" cy=\"110\" r=\"3\"/><text x=\"182\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" >VREF</text><text x=\"20\" y=\"114\" text-anchor=\"start\" font-size=\"12\" >VDD</text><polyline points=\"50,110 76,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"76\" y=\"104\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"93\" y=\"99\" text-anchor=\"middle\" font-size=\"12\" >R1</text><polyline points=\"110,110 150,110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"150,110 150,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><rect x=\"144\" y=\"150\" width=\"12\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"138\" y=\"171\" text-anchor=\"end\" font-size=\"12\" >R2</text><polyline points=\"150,184 150,196\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"140,196 160,196\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"144,200 156,200\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"148,204 152,204\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><polyline points=\"190,110 190,160 230,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><circle cx=\"190\" cy=\"110\" r=\"3\"/><rect x=\"230\" y=\"154\" width=\"34\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"247\" y=\"149\" text-anchor=\"middle\" font-size=\"12\" >R3</text><polyline points=\"264,160 340,160 340,85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /></svg>"
    },
    {
     "q": "Choose component values for the reference circuit and show your working.",
     "marks": 6,
     "scheme": [
      [
       1,
       "V<sub>high</sub> = 2.42 V, V<sub>low</sub> = 1.85 V"
      ],
      [
       2,
       "R2 = 1.85 ÷ (5 − 2.42) × R1 = 0.72 R1"
      ],
      [
       2,
       "R3 = 1.85 ÷ (2.42 − 1.85) × R1 = 3.23 R1"
      ],
      [
       1,
       "Example: R1 = 4 kΩ, R2 = 2.9 kΩ, R3 = 12.9 kΩ (R1 + R2 under 10 kΩ)"
      ]
     ],
     "sol": "<p>V<sub>high</sub> = 2.42 V, V<sub>low</sub> = 1.85 V</p> <p>R2 = 1.85 ÷ (5 − 2.42) × R1 = 0.72 R1</p> <p>R3 = 1.85 ÷ (2.42 − 1.85) × R1 = 3.23 R1</p> <p>Example: R1 = 4 kΩ, R2 = 2.9 kΩ, R3 = 12.9 kΩ (R1 + R2 under 10 kΩ)</p>"
    }
   ]
  }
 ],
 "address": [
  {
   "id": "address-1-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>A data logger has an 8-bit CPU with memory-mapped I/O and uses <b>15 address bits</b>.</p><svg viewBox=\"0 0 656 72\" fill=\"currentColor\"><rect x=\"8.0\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"none\" stroke=\"currentColor\"/><text x=\"53.714285714285715\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >RAM</text><text x=\"53.714285714285715\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" >0x0000–0x1FFF</text><rect x=\"99.42857142857143\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\"/><text x=\"145.14285714285714\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >unused</text><text x=\"145.14285714285714\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" ></text><rect x=\"190.85714285714286\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"none\" stroke=\"currentColor\"/><text x=\"236.57142857142858\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >ROM</text><text x=\"236.57142857142858\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" >0x6000–0x6FFF</text><rect x=\"282.2857142857143\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\"/><text x=\"328.0\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >unused</text><text x=\"328.0\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" ></text><rect x=\"373.7142857142857\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"none\" stroke=\"currentColor\"/><text x=\"419.42857142857144\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >UART</text><text x=\"419.42857142857144\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" >0x7100–0x710F</text><rect x=\"465.14285714285717\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\"/><text x=\"510.8571428571429\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >unused</text><text x=\"510.8571428571429\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" ></text><rect x=\"556.5714285714286\" y=\"26\" width=\"91.42857142857143\" height=\"40\" fill=\"none\" stroke=\"currentColor\"/><text x=\"602.2857142857142\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" >Fan unit</text><text x=\"602.2857142857142\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" >0x7120–0x712B</text></svg>",
   "parts": [
    {
     "q": "How many bytes of address space do the RAM, ROM, UART and fan unit each occupy, in decimal?",
     "marks": 4,
     "scheme": [
      [
       1,
       "RAM 8192"
      ],
      [
       1,
       "ROM 4096"
      ],
      [
       1,
       "UART 16"
      ],
      [
       1,
       "Fan unit 12"
      ]
     ],
     "sol": "<p>RAM 8192</p> <p>ROM 4096</p> <p>UART 16</p> <p>Fan unit 12</p>"
    },
    {
     "q": "How large is the gap between the RAM and the ROM?",
     "marks": 1,
     "scheme": [
      [
       1,
       "0x6000 − 0x2000 = 0x4000 = 16384 bytes"
      ]
     ],
     "sol": "<p>0x6000 − 0x2000 = 0x4000 = 16384 bytes</p>"
    },
    {
     "q": "Derive the Boolean chip-select expressions for the RAM, ROM and UART, showing your working. Assume active-low chip selects and state any other assumption.",
     "marks": 8,
     "scheme": [
      [
       1,
       "States assumptions: active-low CS, 15 address bits, basic method conditions hold"
      ],
      [
       2,
       "RAM: 000 0000 0000 0000 to 001 1111 1111 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>14</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>13</sub></span>)</span>"
      ],
      [
       2,
       "ROM: 110 0000 0000 0000 to 110 1111 1111 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(A<sub>14</sub>·A<sub>13</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>12</sub></span>)</span>"
      ],
      [
       3,
       "UART: 111 0001 0000 0000 to 111 0001 0000 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(A<sub>14</sub>·A<sub>13</sub>·A<sub>12</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>11</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>10</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>9</sub></span>·A<sub>8</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>7</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>6</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>5</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>4</sub></span>)</span>"
      ]
     ],
     "sol": "<p>States assumptions: active-low CS, 15 address bits, basic method conditions hold</p> <p>RAM: 000 0000 0000 0000 to 001 1111 1111 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>14</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>13</sub></span>)</span></p> <p>ROM: 110 0000 0000 0000 to 110 1111 1111 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(A<sub>14</sub>·A<sub>13</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>12</sub></span>)</span></p> <p>UART: 111 0001 0000 0000 to 111 0001 0000 1111, so <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">CS</span> = <span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">(A<sub>14</sub>·A<sub>13</sub>·A<sub>12</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>11</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>10</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>9</sub></span>·A<sub>8</sub>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>7</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>6</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>5</sub></span>·<span style=\"border-top:1.3px solid;display:inline-block;line-height:1.15\">A<sub>4</sub></span>)</span></p>"
    },
    {
     "q": "Why is the fan unit harder to decode, and what would you do?",
     "marks": 2,
     "scheme": [
      [
       1,
       "12 is not a power of 2, so the basic method does not apply"
      ],
      [
       1,
       "Split it into basic blocks (8 + 4) and OR their expressions"
      ]
     ],
     "sol": "<p>12 is not a power of 2, so the basic method does not apply</p> <p>Split it into basic blocks (8 + 4) and OR their expressions</p>"
    }
   ]
  },
  {
   "id": "address-3-q",
   "kind": "question",
   "mins": 12,
   "src": "new",
   "q": "<p>Four devices start at the addresses shown. <b>A:</b> 0x3000, 4096 bytes. <b>B:</b> 0x5000, 6144 bytes. <b>C:</b> 0x7208, 16 bytes. <b>D:</b> 0x7240, 64 bytes.</p>",
   "parts": [
    {
     "q": "State the two conditions for the basic address decoding method.",
     "marks": 2,
     "scheme": [
      [
       1,
       "The size is a power of 2"
      ],
      [
       1,
       "The start address is a multiple of the size"
      ]
     ],
     "sol": "<p>The size is a power of 2</p> <p>The start address is a multiple of the size</p>"
    },
    {
     "q": "Which devices satisfy them? Give a reason for each one.",
     "marks": 4,
     "scheme": [
      [
       1,
       "A: yes. 4096 = 0x1000, and 0x3000 is a multiple of it"
      ],
      [
       1,
       "B: no. 6144 is not a power of 2"
      ],
      [
       1,
       "C: no. 16 = 0x10, and 0x7208 is not a multiple of it"
      ],
      [
       1,
       "D: yes. 64 = 0x40, and 0x7240 is a multiple of it"
      ]
     ],
     "sol": "<p>A: yes. 4096 = 0x1000, and 0x3000 is a multiple of it</p> <p>B: no. 6144 is not a power of 2</p> <p>C: no. 16 = 0x10, and 0x7208 is not a multiple of it</p> <p>D: yes. 64 = 0x40, and 0x7240 is a multiple of it</p>"
    },
    {
     "q": "What is the last address of each device?",
     "marks": 2,
     "scheme": [
      [
       1,
       "A: 0x3FFF. B: 0x67FF"
      ],
      [
       1,
       "C: 0x7217. D: 0x727F"
      ]
     ],
     "sol": "<p>A: 0x3FFF. B: 0x67FF</p> <p>C: 0x7217. D: 0x727F</p>"
    },
    {
     "q": "What must be done for the devices that do not satisfy them?",
     "marks": 2,
     "scheme": [
      [
       1,
       "Split the range into blocks that satisfy both conditions"
      ],
      [
       1,
       "Write an expression for each block and OR them together"
      ]
     ],
     "sol": "<p>Split the range into blocks that satisfy both conditions</p> <p>Write an expression for each block and OR them together</p>"
    }
   ]
  }
 ],
 "async": [
  {
   "id": "async-3-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>An altitude sensor sends 16-bit values over asynchronous serial at <b>19200, 8, O, 1</b>, most significant byte first.</p>",
   "parts": [
    {
     "q": "Give three differences between asynchronous and synchronous serial communications.",
     "marks": 3,
     "scheme": [
      [
       1,
       "Synchronous has a shared clock wire. Asynchronous has none, so both ends must agree the baud rate"
      ],
      [
       1,
       "Asynchronous adds start and stop bits to every word. Synchronous does not"
      ],
      [
       1,
       "Synchronous buses can join many devices. Asynchronous normally joins two"
      ]
     ],
     "sol": "<p>Synchronous has a shared clock wire. Asynchronous has none, so both ends must agree the baud rate</p> <p>Asynchronous adds start and stop bits to every word. Synchronous does not</p> <p>Synchronous buses can join many devices. Asynchronous normally joins two</p>"
    },
    {
     "q": "Sketch and label the line while the value 0x1CA4 is sent.",
     "marks": 7,
     "scheme": [
      [
       1,
       "0x1C goes first, then 0xA4"
      ],
      [
       2,
       "0x1C, LSb first: 0 0 1 1 1 0 0 0. Three 1s, so odd parity is 0"
      ],
      [
       2,
       "0xA4, LSb first: 0 0 1 0 0 1 0 1. Three 1s, so odd parity is 0"
      ],
      [
       2,
       "Start at 0, stop at 1 and idle at 1, with labels"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 695 82\" fill=\"currentColor\"><text x=\"61.333333333333336\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >idle</text><polyline points=\"74.66666666666667,16 74.66666666666667,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"88.0\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >ST</text><polyline points=\"101.33333333333334,16 101.33333333333334,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"114.66666666666667\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"128.0,16 128.0,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"141.33333333333334\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"154.66666666666666,16 154.66666666666666,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"168.0\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"181.33333333333331,16 181.33333333333331,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"194.66666666666666\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"207.99999999999997,16 207.99999999999997,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"221.33333333333331\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"234.66666666666663,16 234.66666666666663,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"247.99999999999997\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"261.3333333333333,16 261.3333333333333,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"274.66666666666663\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"288.0,16 288.0,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"301.3333333333333\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"314.6666666666667,16 314.6666666666667,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"328.0\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >P=0</text><polyline points=\"341.33333333333337,16 341.33333333333337,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"354.6666666666667\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >SP</text><polyline points=\"368.00000000000006,16 368.00000000000006,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"381.33333333333337\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >ST</text><polyline points=\"394.66666666666674,16 394.66666666666674,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"408.00000000000006\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"421.3333333333334,16 421.3333333333334,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"434.66666666666674\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"448.0000000000001,16 448.0000000000001,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"461.3333333333334\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"474.6666666666668,16 474.6666666666668,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"488.0000000000001\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"501.3333333333335,16 501.3333333333335,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"514.6666666666669\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"528.0000000000001,16 528.0000000000001,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"541.3333333333335\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"554.6666666666667,16 554.6666666666667,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"568.0000000000001\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >0</text><polyline points=\"581.3333333333334,16 581.3333333333334,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"594.6666666666667\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >1</text><polyline points=\"608.0,16 608.0,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"621.3333333333334\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >P=0</text><polyline points=\"634.6666666666666,16 634.6666666666666,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"648.0\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >SP</text><polyline points=\"661.3333333333333,16 661.3333333333333,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"674.6666666666666\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" >idle</text><polyline points=\"687.9999999999999,16 687.9999999999999,72\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.5\" stroke-dasharray=\"2,3\"/><text x=\"4\" y=\"28\" text-anchor=\"start\" font-size=\"9\" >Mark (1)</text><text x=\"4\" y=\"68\" text-anchor=\"start\" font-size=\"9\" >Space (0)</text><polyline points=\"48,24 74.66666666666667,24 74.66666666666667,64 101.33333333333334,64 101.33333333333334,64 128.0,64 128.0,64 154.66666666666666,64 154.66666666666666,24 181.33333333333331,24 181.33333333333331,24 207.99999999999997,24 207.99999999999997,24 234.66666666666663,24 234.66666666666663,64 261.3333333333333,64 261.3333333333333,64 288.0,64 288.0,64 314.6666666666667,64 314.6666666666667,64 341.33333333333337,64 341.33333333333337,24 368.00000000000006,24 368.00000000000006,64 394.66666666666674,64 394.66666666666674,64 421.3333333333334,64 421.3333333333334,64 448.0000000000001,64 448.0000000000001,24 474.6666666666668,24 474.6666666666668,64 501.3333333333335,64 501.3333333333335,64 528.0000000000001,64 528.0000000000001,24 554.6666666666667,24 554.6666666666667,64 581.3333333333334,64 581.3333333333334,24 608.0,24 608.0,64 634.6666666666666,64 634.6666666666666,24 661.3333333333333,24 661.3333333333333,24 687.9999999999999,24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" /></svg>"
    },
    {
     "q": "How many values can be sent each second?",
     "marks": 3,
     "scheme": [
      [
       1,
       "11 bits per word"
      ],
      [
       1,
       "22 bits per value"
      ],
      [
       1,
       "19200 ÷ 22 = 873 values per second"
      ]
     ],
     "sol": "<p>11 bits per word</p> <p>22 bits per value</p> <p>19200 ÷ 22 = 873 values per second</p>"
    },
    {
     "q": "What timing error over a whole word can be tolerated, as a percentage of the word?",
     "marks": 2,
     "scheme": [
      [
       1,
       "Half a bit in a word of 11 bits, if sampling starts at the middle of the start bit"
      ],
      [
       1,
       "0.5 ÷ 11 = 4.5%"
      ]
     ],
     "sol": "<p>Half a bit in a word of 11 bits, if sampling starts at the middle of the start bit</p> <p>0.5 ÷ 11 = 4.5%</p>"
    }
   ]
  }
 ],
 "masks": [
  {
   "id": "masks-3-q",
   "kind": "question",
   "mins": 13,
   "src": "new",
   "q": "<p>The output register LAMPS controls eight lamps, one per bit. It now holds 0x6C. Lamps 0, 2 and 5 are green.</p>",
   "parts": [
    {
     "q": "Give the mask for the green lamps, in binary and hex.",
     "marks": 2,
     "scheme": [
      [
       1,
       "0b0010 0101"
      ],
      [
       1,
       "0x25"
      ]
     ],
     "sol": "<p>0b0010 0101</p> <p>0x25</p>"
    },
    {
     "q": "Show how to turn on all green lamps without changing the others. Give the result.",
     "marks": 3,
     "scheme": [
      [
       1,
       "<code>LAMPS = LAMPS | 0x25</code>"
      ],
      [
       1,
       "0110 1100 OR 0010 0101"
      ],
      [
       1,
       "= 0110 1101 = 0x6D"
      ]
     ],
     "sol": "<p><code>LAMPS = LAMPS | 0x25</code></p> <p>0110 1100 OR 0010 0101</p> <p>= 0110 1101 = 0x6D</p>"
    },
    {
     "q": "Starting from 0x6C again, turn off all green lamps.",
     "marks": 3,
     "scheme": [
      [
       1,
       "<code>LAMPS = LAMPS &amp; ~0x25</code>"
      ],
      [
       1,
       "0110 1100 AND 1101 1010"
      ],
      [
       1,
       "= 0100 1000 = 0x48"
      ]
     ],
     "sol": "<p><code>LAMPS = LAMPS &amp; ~0x25</code></p> <p>0110 1100 AND 1101 1010</p> <p>= 0100 1000 = 0x48</p>"
    },
    {
     "q": "Starting from 0x6C again, toggle the green lamps.",
     "marks": 3,
     "scheme": [
      [
       1,
       "<code>LAMPS = LAMPS ^ 0x25</code>"
      ],
      [
       1,
       "0110 1100 XOR 0010 0101"
      ],
      [
       1,
       "= 0100 1001 = 0x49"
      ]
     ],
     "sol": "<p><code>LAMPS = LAMPS ^ 0x25</code></p> <p>0110 1100 XOR 0010 0101</p> <p>= 0100 1001 = 0x49</p>"
    }
   ]
  }
 ],
 "spi": [
  {
   "id": "spi-1-q",
   "kind": "question",
   "mins": 22,
   "src": "new",
   "q": "<p>An MCU drives a small display over SPI at 250 kHz. In each operation, the first byte names a display register and the rest is data for it. After each operation the display must stay deselected for 80 µs. Register 2 sets the cursor position (one data byte). Register 5 takes text, up to 96 characters in one operation.</p>",
   "parts": [
    {
     "q": "Give four differences between SPI and I2C. Say which are advantages of SPI.",
     "marks": 4,
     "scheme": [
      [
       1,
       "SPI has no ACK, start, stop or address, so less overhead (advantage)"
      ],
      [
       1,
       "SPI is full duplex (advantage)"
      ],
      [
       1,
       "SPI needs more wires and one select for each device (disadvantage)"
      ],
      [
       1,
       "SPI cannot tell whether the peripheral received anything (disadvantage). Any other correct point also counts"
      ]
     ],
     "sol": "<p>SPI has no ACK, start, stop or address, so less overhead (advantage)</p> <p>SPI is full duplex (advantage)</p> <p>SPI needs more wires and one select for each device (disadvantage)</p> <p>SPI cannot tell whether the peripheral received anything (disadvantage). Any other correct point also counts</p>"
    },
    {
     "q": "Sketch the connections between the MCU and the display. In the exam, always add a sentence or two on how it works.",
     "marks": 3,
     "scheme": [
      [
       2,
       "SDO to SDI, and SDI to SDO"
      ],
      [
       1,
       "SCK and an active-low device select, all labelled"
      ]
     ],
     "sol": "<svg viewBox=\"0 0 440 164\" fill=\"currentColor\"><rect x=\"20\" y=\"20\" width=\"120\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"80.0\" y=\"81.5\" text-anchor=\"middle\" font-size=\"12\" >Microcontroller</text><text x=\"80.0\" y=\"96.5\" text-anchor=\"middle\" font-size=\"12\" >(controller)</text><rect x=\"300\" y=\"20\" width=\"120\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"360.0\" y=\"89.0\" text-anchor=\"middle\" font-size=\"12\" >Peripheral</text><polyline points=\"140,38 300,38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"33\" text-anchor=\"start\" font-size=\"10.5\" >SDO</text><text x=\"292\" y=\"33\" text-anchor=\"end\" font-size=\"10.5\" >SDI</text><polygon points=\"226,34 226,42 236,38\"/><polyline points=\"140,70 300,70\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"65\" text-anchor=\"start\" font-size=\"10.5\" >SDI</text><text x=\"292\" y=\"65\" text-anchor=\"end\" font-size=\"10.5\" >SDO</text><polygon points=\"226,66 226,74 216,70\"/><polyline points=\"140,102 300,102\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"97\" text-anchor=\"start\" font-size=\"10.5\" >SCK</text><text x=\"292\" y=\"97\" text-anchor=\"end\" font-size=\"10.5\" >SCK</text><polygon points=\"226,98 226,106 236,102\"/><polyline points=\"140,134 300,134\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" /><text x=\"148\" y=\"129\" text-anchor=\"start\" font-size=\"10.5\" >RB0</text><text x=\"292\" y=\"129\" text-anchor=\"end\" font-size=\"10.5\" >CS</text><polygon points=\"226,130 226,138 236,134\"/></svg>"
    },
    {
     "q": "List the exchanges that write the text \"Hi\" at cursor position 20. (H is 0x48 and i is 0x69.)",
     "marks": 5,
     "scheme": [
      [
       2,
       "Select LOW, 0x02, 0x14, select HIGH"
      ],
      [
       1,
       "A separate operation for the text"
      ],
      [
       2,
       "Select LOW, 0x05, 0x48, 0x69, select HIGH"
      ]
     ],
     "sol": "<p>Select LOW, 0x02, 0x14, select HIGH</p> <p>A separate operation for the text</p> <p>Select LOW, 0x05, 0x48, 0x69, select HIGH</p>"
    },
    {
     "q": "The display holds 96 characters. How many times a second can the cursor be set to 0 and the whole display be rewritten?",
     "marks": 6,
     "scheme": [
      [
       1,
       "Bit time = 1 ÷ 250 kHz = 4 µs"
      ],
      [
       1,
       "Cursor: 2 bytes = 16 bits = 64 µs"
      ],
      [
       2,
       "Text: 1 + 96 = 97 bytes = 776 bits = 3104 µs"
      ],
      [
       1,
       "Two gaps of 80 µs: total 3328 µs"
      ],
      [
       1,
       "1 ÷ 3328 µs = 300 times per second"
      ]
     ],
     "sol": "<p>Bit time = 1 ÷ 250 kHz = 4 µs</p> <p>Cursor: 2 bytes = 16 bits = 64 µs</p> <p>Text: 1 + 96 = 97 bytes = 776 bits = 3104 µs</p> <p>Two gaps of 80 µs: total 3328 µs</p> <p>1 ÷ 3328 µs = 300 times per second</p>"
    }
   ]
  },
  {
   "id": "spi-2-q",
   "kind": "question",
   "mins": 16,
   "src": "new",
   "q": "<p>An SPI EEPROM is written with command 0x02, then a 2-byte memory address (most significant byte first), then the data. At most 64 bytes can be written in one operation. After each operation the EEPROM stays deselected for 4 ms while it stores them. The clock is 1 MHz. CS is active-low. Use <code>spi_exChar(byte)</code>, which returns the byte received.</p>",
   "parts": [
    {
     "q": "Write pseudocode that writes 64 bytes from an array <code>log</code>, starting at memory address 0x0C80.",
     "marks": 6,
     "scheme": [
      [
       2,
       "CS LOW before and HIGH after"
      ],
      [
       1,
       "Sends 0x02"
      ],
      [
       1,
       "Sends 0x0C and then 0x80"
      ],
      [
       1,
       "Loop that sends 64 bytes"
      ],
      [
       1,
       "Waits 4 ms, or states that the next write must"
      ]
     ],
     "sol": "<pre>set CS = LOW\nspi_exChar(0x02)\nspi_exChar(0x0C)\nspi_exChar(0x80)\nfor i = 0 to 63:\n    spi_exChar(log[i])\nset CS = HIGH\n// at least 4 ms must pass before the next select</pre>"
    },
    {
     "q": "What is the highest rate, in data bytes per second, at which long logs can be stored?",
     "marks": 5,
     "scheme": [
      [
       1,
       "67 bytes = 536 bits per operation"
      ],
      [
       1,
       "536 µs at 1 MHz"
      ],
      [
       1,
       "Add 4000 µs: 4536 µs"
      ],
      [
       2,
       "64 ÷ 4536 µs = 14109 bytes per second"
      ]
     ],
     "sol": "<p>67 bytes = 536 bits per operation</p> <p>536 µs at 1 MHz</p> <p>Add 4000 µs: 4536 µs</p> <p>64 ÷ 4536 µs = 14109 bytes per second</p>"
    },
    {
     "q": "Would a clock twice as fast nearly double this rate? Explain.",
     "marks": 2,
     "scheme": [
      [
       1,
       "No"
      ],
      [
       1,
       "The 4 ms storing time is most of the total and does not depend on the clock"
      ]
     ],
     "sol": "<p>No</p> <p>The 4 ms storing time is most of the total and does not depend on the clock</p>"
    }
   ]
  }
 ],
 "keypad": [
  {
   "id": "keypad-1-q",
   "kind": "question",
   "mins": 18,
   "src": "new",
   "q": "<p>An alarm panel has a 4 × 4 keypad on port C of a microcontroller.</p><table><tr><th></th><th>C0</th><th>C1</th><th>C2</th><th>C3</th></tr><tr><th>R0</th><td>1</td><td>2</td><td>3</td><td>A</td></tr><tr><th>R1</th><td>4</td><td>5</td><td>6</td><td>B</td></tr><tr><th>R2</th><td>7</td><td>8</td><td>9</td><td>C</td></tr><tr><th>R3</th><td>*</td><td>0</td><td>#</td><td>D</td></tr></table><p>The <b>rows are outputs</b>. The <b>columns are inputs</b>, and each has a resistor to V<sub>DD</sub> (3.3 V).</p>",
   "parts": [
    {
     "q": "Explain the purpose of the resistors. Suggest a value and give a reason.",
     "marks": 4,
     "scheme": [
      [
       1,
       "They hold each input HIGH when no key joins it to a LOW output"
      ],
      [
       1,
       "so that it never floats"
      ],
      [
       1,
       "About 10 kΩ"
      ],
      [
       1,
       "Low enough for a firm level, and high enough for a small current (0.33 mA)"
      ]
     ],
     "sol": "<p>They hold each input HIGH when no key joins it to a LOW output</p> <p>so that it never floats</p> <p>About 10 kΩ</p> <p>Low enough for a firm level, and high enough for a small current (0.33 mA)</p>"
    },
    {
     "q": "Give the values of C0 to C3 when: (1) all rows are LOW and only B is pressed; (2) only R1 is LOW and only 9 is pressed; (3) only R2 is LOW, and 7 and 9 are pressed.",
     "marks": 6,
     "scheme": [
      [
       2,
       "(1) 1 1 1 0, because B joins C3 to a LOW row"
      ],
      [
       2,
       "(2) 1 1 1 1, because 9 is in R2, which is HIGH"
      ],
      [
       2,
       "(3) 0 1 0 1, because 7 and 9 join C0 and C2 to R2"
      ]
     ],
     "sol": "<p>(1) 1 1 1 0, because B joins C3 to a LOW row</p> <p>(2) 1 1 1 1, because 9 is in R2, which is HIGH</p> <p>(3) 0 1 0 1, because 7 and 9 join C0 and C2 to R2</p>"
    },
    {
     "q": "Describe an algorithm that scans the whole keypad and reports the key pressed.",
     "marks": 5,
     "scheme": [
      [
       1,
       "Drives one row LOW with the others HIGH"
      ],
      [
       1,
       "Reads all four columns"
      ],
      [
       1,
       "A LOW column means that the key at that row and column is pressed"
      ],
      [
       1,
       "Repeats for every row, and reports no key if all stay HIGH"
      ],
      [
       1,
       "Accepts the key only when repeated scans agree (debounce)"
      ]
     ],
     "sol": "<p>Drives one row LOW with the others HIGH</p> <p>Reads all four columns</p> <p>A LOW column means that the key at that row and column is pressed</p> <p>Repeats for every row, and reports no key if all stay HIGH</p> <p>Accepts the key only when repeated scans agree (debounce)</p>"
    }
   ]
  },
  {
   "id": "keypad-2-q",
   "kind": "question",
   "mins": 17,
   "src": "new",
   "q": "<p>A vending machine has a 4 × 3 keypad. The rows (R0 to R3) are outputs. The columns (C0 to C2) are inputs, and each has a 10 kΩ resistor to <b>ground</b>. The keys are 1 2 3 / 4 5 6 / 7 8 9 / * 0 #.</p>",
   "parts": [
    {
     "q": "What do the columns read when no key is pressed? Which level must a row be driven to in order to test it? Explain.",
     "marks": 3,
     "scheme": [
      [
       1,
       "0 0 0, because the resistors pull them LOW"
      ],
      [
       1,
       "HIGH, with the other rows LOW"
      ],
      [
       1,
       "Only a HIGH row can change an input that rests LOW"
      ]
     ],
     "sol": "<p>0 0 0, because the resistors pull them LOW</p> <p>HIGH, with the other rows LOW</p> <p>Only a HIGH row can change an input that rests LOW</p>"
    },
    {
     "q": "Give C0 to C2 when: (1) only R3 is HIGH and 0 is pressed; (2) only R0 is HIGH and 0 is pressed; (3) all rows are HIGH and 4 and 9 are pressed.",
     "marks": 6,
     "scheme": [
      [
       2,
       "(1) 0 1 0"
      ],
      [
       2,
       "(2) 0 0 0, because 0 is in R3, which is LOW"
      ],
      [
       2,
       "(3) 1 0 1"
      ]
     ],
     "sol": "<p>(1) 0 1 0</p> <p>(2) 0 0 0, because 0 is in R3, which is LOW</p> <p>(3) 1 0 1</p>"
    },
    {
     "q": "Why is the keypad connected through a digital port and not straight to the data bus?",
     "marks": 2,
     "scheme": [
      [
       1,
       "It is not bus-aware: it has no address decoding or timing"
      ],
      [
       1,
       "and no tri-state outputs, so it would disturb the bus all the time"
      ]
     ],
     "sol": "<p>It is not bus-aware: it has no address decoding or timing</p> <p>and no tri-state outputs, so it would disturb the bus all the time</p>"
    },
    {
     "q": "How would the scan change if the resistors went to V<sub>DD</sub>?",
     "marks": 3,
     "scheme": [
      [
       2,
       "Drive the tested row LOW and the others HIGH"
      ],
      [
       1,
       "Look for a LOW input, not a HIGH one"
      ]
     ],
     "sol": "<p>Drive the tested row LOW and the others HIGH</p> <p>Look for a LOW input, not a HIGH one</p>"
    }
   ]
  }
 ],
 "theory": [
  {
   "id": "interrupts-7-q",
   "kind": "question",
   "mins": 10,
   "src": "new",
   "q": "<p>Answer in one or two sentences each.</p>",
   "parts": [
    {
     "q": "What is a watchdog timer?",
     "marks": 3,
     "scheme": [
      [
       1,
       "A timer that resets the processor if it runs out"
      ],
      [
       1,
       "The software must restart it regularly, for example once per superloop"
      ],
      [
       1,
       "so the system recovers if the code hangs"
      ]
     ],
     "sol": "<p>A timer that resets the processor if it runs out</p> <p>The software must restart it regularly, for example once per superloop</p> <p>so the system recovers if the code hangs</p>"
    },
    {
     "q": "What is a fault tolerant system? Give an example.",
     "marks": 3,
     "scheme": [
      [
       2,
       "It goes on giving the required service, possibly at a reduced level, when faults are present"
      ],
      [
       1,
       "Example: two sensors, so that one can fail"
      ]
     ],
     "sol": "<p>It goes on giving the required service, possibly at a reduced level, when faults are present</p> <p>Example: two sensors, so that one can fail</p>"
    },
    {
     "q": "What does pipelining do for a CPU?",
     "marks": 2,
     "scheme": [
      [
       1,
       "One instruction is fetched while another is executed"
      ],
      [
       1,
       "so more instructions finish per second, although each takes as long as before"
      ]
     ],
     "sol": "<p>One instruction is fetched while another is executed</p> <p>so more instructions finish per second, although each takes as long as before</p>"
    }
   ]
  }
 ]
};
const hx = (v, n = 2) => '0x' + v.toString(16).toUpperCase().padStart(n, '0');
const b8 = v => { const s = (v & 255).toString(2).padStart(8, '0'); return s.slice(0, 4) + ' ' + s.slice(4); };
const bn = (v, n) => v.toString(2).padStart(n, '0').replace(/\B(?=(.{4})+$)/g, ' ');
const f = (x, d = 2) => String(+x.toFixed(d));
const code = s => '<pre>' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>';
const card = (id, q, a) => ({ id, kind: 'card', mins: 1, q, a });
const csx = (a, size, bits) => { const k = Math.log2(size), t = []; for (let i = bits - 1; i >= k; i--) t.push((a >> i) & 1 ? `A_{${i}}` : `\\overline{A_{${i}}}`); return `\\(\\overline{CS} = \\overline{${t.join('\\cdot ')}}\\)`; };
const lines = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';


const FIELDS = [['fan speed', 'FANCON'], ['brightness level', 'LEDCON'], ['gain setting', 'AMPCON'], ['volume level', 'AUDCON'], ['duty selector', 'PWMCON']];
const masks = {
  id: 'masks', name: 'Bit masks', marks: 10, learn: 45, order: 1,
  lesson: String.raw`<p>A <b>register</b> is one byte of hardware settings. A few neighbouring bits, called a <b>field</b>, often hold one number. You must read or change it without disturbing the other bits.</p>
<table><tr><th>Operation</th><th>Use it to</th></tr><tr><td><code>a &amp; b</code></td><td>Keep some bits, clear the rest</td></tr><tr><td><code>a | b</code></td><td>Put new bits in</td></tr><tr><td><code>~a</code></td><td>Flip every bit</td></tr><tr><td><code>&lt;&lt;</code> and <code>&gt;&gt;</code></td><td>Slide bits left or right</td></tr></table>
<ol><li><b>Mask:</b> 1 in every bit of the field, 0 elsewhere. Bits are numbered from 0 on the right.</li><li><b>Read:</b> <code>value = (REG &amp; MASK) &gt;&gt; lowestBit</code></li><li><b>Write:</b> <code>REG = (REG &amp; ~MASK) | (value &lt;&lt; lowestBit)</code></li></ol>
<p><b>Why two steps to write?</b> OR can only turn bits on. You have to clear the old number first, or its 1s stay behind.</p><p>Always write each step in binary. The exam asks for all intermediate results.</p>`,
  items: [
    { id: 'masks-ex1', kind: 'example', mins: 8, src: 'new',
      q: 'Fan speed is held in bits 2, 3 and 4 of FANCON, now 0xB5. Read it, add one, and write it back.',
      steps: [
        { t: 'Mask: 1s in bits 2 to 4 = <code>0001 1100</code> = 0x1C.' },
        { t: 'Read: <code>1011 0101 &amp; 0001 1100 = 0001 0100</code>. Shift right by 2: <code>0000 0101</code> = 5.' },
        { t: 'New speed = 5 + 1 = 6.' },
        { t: 'Clear the field: <code>1011 0101 &amp; 1110 0011 = 1010 0001</code>.', hide: true },
        { t: 'Shift the new value into place: <code>6 &lt;&lt; 2 = 0001 1000</code>.', hide: true },
        { t: 'Combine with OR: <code>1010 0001 | 0001 1000 = 1011 1001</code> = 0xB9.', hide: true }] },
    { id: 'masks-g1', kind: 'question', mins: 10, src: 'new',
      gen(r) {
        const w = r.pick([3, 3, 4]), lo = r.int(1, 7 - w), max = 2 ** w - 1, [nm, R] = r.pick(FIELDS), hi = lo + w - 1;
        const old = r.int(1, max - 1), rest = r.int(0, 255), mask = max << lo, reg = (rest & ~mask & 255) | (old << lo);
        let nv = r.int(0, max); if (nv === old) nv = (nv + 1) % (max + 1);
        const clr = reg & ~mask & 255, out = clr | (nv << lo);
        return { p: { reg, lo, w, nv },
          q: `The ${nm} (0 to ${max}) is held in bits ${lo} to ${hi} of the ${R} register, which is now ${hx(reg)}. Show every intermediate result in binary.`,
          parts: [
            { q: 'Specify the bitmask, in hex.', marks: 2, ans: { v: mask, tol: 0, fmt: 'hex' }, hint: 'Put a 1 in each bit of the field, then read each group of four as one hex digit.', scheme: [[1, `1s in bits ${lo} to ${hi} only`], [1, 'Correct hex']], sol: `<code>${b8(mask)}</code> = ${hx(mask)}` },
            { q: `Write the code that reads the ${nm}. What is its value?`, marks: 5, ans: { v: old, tol: 0 }, hint: 'AND first, then shift right by the lowest bit number of the field.', scheme: [[2, 'AND with the mask, then shift right'], [1, 'Register in binary'], [1, 'Result of the AND'], [1, 'Correct value']], sol: code(`value = (${R} & ${hx(mask)}) >> ${lo}\n\n  ${b8(reg)}\n& ${b8(mask)}\n= ${b8(reg & mask)}\n>> ${lo} gives ${b8(old)} = ${old}`) },
            { q: `Set the ${nm} to ${nv} without changing any other bit. What is the register now, in hex?`, marks: 6, ans: { v: out, tol: 0, fmt: 'hex' }, hint: 'Clear the field with ~mask, slide the new value into place, then OR.', scheme: [[2, 'AND with ~mask, then OR with the shifted value'], [1, '~mask in binary'], [1, 'Register with the field cleared'], [1, 'Shifted value'], [1, 'Correct final value']], sol: code(`${R} = (${R} & ~${hx(mask)}) | (${nv} << ${lo})\n\n  ${b8(reg)}\n& ${b8(~mask)}\n= ${b8(clr)}\n| ${b8(nv << lo)}\n= ${b8(out)} = ${hx(out)}`) }] };
      },
      check(p) {
        const s = p.reg.toString(2).padStart(8, '0'), a = 8 - p.lo - p.w, b = 8 - p.lo;
        return [parseInt('0'.repeat(a) + '1'.repeat(p.w) + '0'.repeat(p.lo), 2), parseInt(s.slice(a, b), 2), parseInt(s.slice(0, a) + p.nv.toString(2).padStart(p.w, '0') + s.slice(b), 2)];
      } },
    ...FIXED.masks,
    card('masks-c1', 'How do you read a field from a register?', '<code>(REG &amp; MASK) &gt;&gt; lowestBit</code>'),
    card('masks-c5', 'How do you flip chosen bits and leave the rest?', '<code>REG = REG ^ MASK</code>'),
    card('masks-c2', 'How do you write a field without touching the other bits?', '<code>(REG &amp; ~MASK) | (value &lt;&lt; lowestBit)</code>'),
    card('masks-c3', 'Why clear the field before the OR?', 'OR can only turn bits on, so old 1s would stay behind.'),
    card('masks-c4', 'How do you add one to a 3-bit value and wrap from 7 to 0?', '<code>value = (value + 1) &amp; 0x07</code>')
  ] };


const PN = { N: 'no parity', E: 'even parity', O: 'odd parity' };
const wbits = (b, par, stop) => { const d = [...Array(8)].map((_, i) => (b >> i) & 1), n = d.reduce((x, y) => x + y, 0); return [['start', 0], ...d.map(x => ['' + x, x]), ...(par === 'N' ? [] : [['P', par === 'E' ? n % 2 : 1 - n % 2]]), ...Array(stop).fill(['stop', 1])]; };
const wave = w => { const a = [['idle', 1], ...w, ['idle', 1]], s = 38; let x = 4, pts = [], o = ''; a.forEach(([l, v]) => { const y = v ? 18 : 58; pts.push(x + ',' + y, (x + s) + ',' + y); o += `<text x="${x + s / 2}" y="42" font-size="11" text-anchor="middle" fill="currentColor">${l}</text>`; x += s; }); return `<svg viewBox="0 0 ${x + 4} 70"><polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>${o}</svg>`; };
const async_ = {
  id: 'async', name: 'Asynchronous serial', marks: 12, learn: 50, order: 2,
  lesson: String.raw`<p>Two devices send bytes down one wire with <b>no shared clock</b>. They agree the speed beforehand, and each byte is wrapped in extra bits so the receiver knows where it starts.</p>
<p><b>Reading 9600, 8, E, 1:</b> 9600 symbols (bits) per second, 8 data bits, even parity (N is none, O is odd), 1 stop bit.</p>
<ol><li>The line idles at 1. The <b>start bit</b> is 0, which wakes the receiver.</li><li>The data follows, <b>least significant bit first</b>.</li><li>Then parity, if used. Even parity makes the total number of 1s even.</li><li>Then the <b>stop bit</b> or bits, always 1.</li></ol>` + wave(wbits(0x5A, 'E', 1)) + String.raw`<p>That is 0x5A = <code>0101 1010</code> with even parity, read from the right.</p>
<p>Bits per word = 1 + 8 + parity + stop. Word time = bits per word ÷ baud. Messages per second = baud ÷ (bits per word × bytes per message).</p>
<p><b>Timing error:</b> the receiver lines up on the middle of the start bit. If its clock drifts by half a bit before the word ends, it reads the wrong bit. As a share of the word, that is 0.5 ÷ bits per word.</p><p><b>Synchronous</b> serial (I2C, SPI) has a shared clock wire instead, so it needs no start and stop bits on each byte.</p>`,
  items: [
    { id: 'async-ex1', kind: 'example', mins: 9, src: 'new', q: 'A sensor uses 9600, 8, E, 1. Draw 0x5A on the line. How many 24-byte messages fit in a second?',
      steps: [{ t: '0x5A = <code>0101 1010</code>. Least significant bit first: 0 1 0 1 1 0 1 0.' }, { t: 'There are four 1s, already even, so the parity bit is 0.' },
        { t: 'Line: idle 1, start 0, the eight data bits, parity 0, stop 1, idle 1.' + wave(wbits(0x5A, 'E', 1)), hide: true },
        { t: 'Bits per word = 1 + 8 + 1 + 1 = 11.' }, { t: 'One message = 24 × 11 = 264 bits.', hide: true }, { t: 'Rate = 9600 ÷ 264 = 36.4 messages per second.', hide: true }] },
    { id: 'async-g1', kind: 'question', mins: 14, src: 'new',
      gen(r) {
        const baud = r.pick([4800, 9600, 19200, 38400, 57600, 115200]), par = r.pick(['N', 'E', 'O']), stop = r.pick([1, 1, 2]), b = r.int(0x21, 0xFA), n = r.int(6, 60);
        const w = wbits(b, par, stop), L = w.length, one = w.slice(1, 9).map(x => x[0]).join(' ');
        return { p: { baud, par, stop, n }, q: `A device sends data over asynchronous serial at ${baud}, 8, ${par}, ${stop}. Each message is ${n} bytes.`,
          parts: [
            { q: 'Explain each element of the specification.', marks: 4, scheme: [[1, `${baud} symbols (bits) per second`], [1, '8 data bits in each word'], [1, PN[par]], [1, `${stop} stop bit${stop > 1 ? 's' : ''}`]], sol: `${baud} baud, 8 data bits, ${PN[par]}, ${stop} stop bit${stop > 1 ? 's' : ''}.` },
            { q: `Sketch and label the line while ${hx(b)} is sent.`, marks: 5, hint: 'Write the byte in binary, then read it from the right.', scheme: [[1, 'Idle at 1, then the start bit at 0'], [2, `Data least significant bit first: ${one}`], [1, par === 'N' ? 'No parity bit drawn' : `Parity bit is ${w[9][1]}`], [1, 'Stop at 1, back to idle, labels complete']], sol: `${hx(b)} = <code>${b8(b)}</code>` + wave(w) },
            { q: 'How long does one word take, in microseconds?', marks: 3, ans: { v: L * 1e6 / baud, unit: 'µs' }, hint: 'Count every bit in the word, not only the data.', scheme: [[1, `${L} bits per word`], [1, 'Divide by the baud rate'], [1, 'Correct time']], sol: `${L} ÷ ${baud} = ${f(L * 1e6 / baud, 1)} µs` },
            { q: 'What is the maximum number of messages per second?', marks: 3, ans: { v: baud / (L * n) }, scheme: [[1, `${n * L} bits per message`], [1, 'Baud ÷ bits per message'], [1, 'Correct rate']], sol: `${n} × ${L} = ${n * L} bits. ${baud} ÷ ${n * L} = ${f(baud / (L * n), 1)} messages per second` },
            { q: 'What is the largest timing error, in microseconds, that may build up over a word?', marks: 2, ans: { v: 5e5 / baud, unit: 'µs' }, hint: 'The receiver samples in the middle of each bit.', scheme: [[1, 'Half a bit time'], [1, 'Correct value']], sol: `0.5 ÷ ${baud} = ${f(5e5 / baud, 2)} µs, if the receiver found the exact middle of the start bit.` },
            { q: 'What is that as a percentage of the word?', marks: 2, ans: { v: 50 / L, unit: '%' }, scheme: [[1, `0.5 ÷ ${L} bits`], [1, 'Correct value']], sol: `0.5 ÷ ${L} = ${f(50 / L, 2)}%` }] };
      },
      check(p) { let bits = 0; for (const k of ['start', 'data', 'parity', 'stop']) bits += { start: 1, data: 8, parity: p.par === 'N' ? 0 : 1, stop: p.stop }[k]; const bt = 1e6 / p.baud; let t = 0; for (let i = 0; i < bits; i++) t += bt; return [t, 1e6 / (t * p.n), bt / 2, 100 * (bt / 2) / t]; } },
    ...FIXED.async,
    card('async-c6', 'Three differences between synchronous and asynchronous serial?', 'Synchronous has a shared clock wire. Asynchronous adds start and stop bits to each word. Synchronous buses can join many devices, but asynchronous normally joins two.'),
    card('async-c1', 'In what order are the bits of a byte sent on an asynchronous line?', 'Least significant bit first, after the start bit.'),
    card('async-c2', 'What does the start bit do?', 'Its fall from idle (1) to 0 tells the receiver that a word has begun, so it can line up its sampling.'),
    card('async-c3', 'What can a parity bit miss?', 'Any even number of wrong bits. It also cannot correct errors.'),
    card('async-c4', 'Why might a system use two stop bits?', 'To give the receiver more time to deal with a word before the next one can start.'),
    card('async-c5', 'What is a framing error?', 'The receiver reads 0 where the stop bit should be 1, usually because the clocks have drifted or the settings differ.')
  ] };


const TM = { Timer0: { bits: 8, pre: [1, 2, 4, 8, 16, 32, 64, 128, 256], post: [1] }, Timer1: { bits: 16, pre: [1, 2, 4, 8], post: [1] }, Timer2: { bits: 8, pre: [1, 4, 16], post: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] } };
const solve = (name, fosc, T, reset) => { const t = TM[name], ts = 4 / fosc, need = (T - reset) / (ts * 2 ** t.bits); let best = null; for (const a of t.pre) for (const b of t.post) if (a * b >= need && (!best || a * b < best.s || (a * b === best.s && a > best.a))) best = { s: a * b, a, b }; if (!best) return null; const x = (T - reset) / (ts * best.s), N = Math.round(x); return { ...best, ts, need, x, N, run: N * ts * best.s, act: N * ts * best.s + reset, max: 2 ** t.bits }; };
const s0 = n => Math.max(...TM[n].pre);
const timers = {
  id: 'timers', name: 'Timers', marks: 14, learn: 70, order: 3,
  lesson: String.raw`<p>A timer is a counter driven by a clock. When it reaches its end it sets a flag. You choose settings so that this happens at the time you want.</p>
<ul><li><b>Source clock:</b> \(f_{OSC}/4\), so \(T_{SRC} = 4/f_{OSC}\).</li><li><b>Prescaler:</b> count once every N source clocks. Slower counting.</li><li><b>Postscaler</b> (Timer2 only): raise the flag after every M timeouts.</li><li><b>Resolution:</b> \(T_{SRC} \times pre \times post\). Maximum time is that × \(2^{bits}\).</li></ul>
<table><tr><th>Timer</th><th>Bits</th><th>Prescaler</th><th>Load</th></tr><tr><td>Timer0</td><td>8</td><td>1, 2, 4 to 256</td><td>256 − N</td></tr><tr><td>Timer1</td><td>16</td><td>1, 2, 4, 8</td><td>65536 − N</td></tr><tr><td>Timer2</td><td>8</td><td>1, 4, 16 (post 1 to 16)</td><td>PR2 = N − 1</td></tr></table>
<ol><li>Time wanted = 1 ÷ rate. <b>Halve it for a square wave</b>, because the pin toggles twice per cycle.</li><li>Take away the reset time, if one is given.</li><li>Required scale = time ÷ \((T_{SRC} \times 2^{bits})\). Choose the smallest available scale that is at least this.</li><li>N = time ÷ \((T_{SRC} \times scale)\), rounded.</li><li>Load the register or PR2.</li><li>Actual time = N × \(T_{SRC}\) × scale + reset time.</li><li>Error = (actual − wanted) ÷ wanted × 100. It is rarely 0, because N must be whole.</li></ol>
<p>Timer2 needs N − 1 because one extra tick takes it back to 0. Write the "− 1" as its own step, so that the marker sees it.</p>`,
  items: [
    { id: 'timers-ex1', kind: 'example', mins: 10, src: 'new', q: String.raw`\(f_{OSC}\) = 8 MHz. Use Timer0 to run a task at 250 Hz. The reload takes 4 µs.`,
      steps: [{ t: String.raw`\(T_{SRC}\) = 4 ÷ 8 MHz = 0.5 µs.` }, { t: 'Time wanted = 1 ÷ 250 = 4000 µs. Less the reset time: 3996 µs.' }, { t: 'Required scale = 3996 ÷ (0.5 × 256) = 31.22, so choose 1:32.', hide: true }, { t: 'N = 3996 ÷ (0.5 × 32) = 249.75, which rounds to 250.', hide: true }, { t: 'TMR0 = 256 − 250 = 6.', hide: true }, { t: 'Actual time = 250 × 16 + 4 = 4004 µs, so 249.75 Hz. The error is 0.1%.' }] },
    { id: 'timers-ex2', kind: 'example', mins: 10, src: 'new', q: String.raw`\(f_{OSC}\) = 20 MHz. Use Timer2 to make a 600 Hz square wave by toggling a pin.`,
      steps: [{ t: String.raw`\(T_{SRC}\) = 0.2 µs.` }, { t: 'Half the period = 1 ÷ 1200 = 833.33 µs.', hide: true }, { t: 'Required scale = 833.33 ÷ (0.2 × 256) = 16.28. The smallest product available above that is 20: prescale 4, postscale 5.', hide: true }, { t: 'N = 833.33 ÷ (0.2 × 20) = 208.33, which rounds to 208.' }, { t: 'PR2 = 208 − 1 = 207, and Timer2 starts at 0.', hide: true }, { t: 'Actual half period = 832 µs, so the wave is 600.96 Hz.' }] },
    { id: 'timers-g1', kind: 'question', mins: 14, src: 'new',
      gen(r) {
        let name, fosc, hz, reset, s, frac, tries = 0;
        do { name = r.pick(['Timer0', 'Timer1']); fosc = r.pick([4, 8, 16, 20]); hz = name === 'Timer0' ? r.step(100, 2000, 50) : r.step(5, 60, 1); reset = r.pick([2, 3, 4, 5, 6]); s = solve(name, fosc, 1e6 / hz, reset); frac = s ? s.x % 1 : 0.5; tries++; } while (tries < 200 && (!s || Math.abs(frac - 0.5) < 0.06 || s.N >= s.max));
        const T = 1e6 / hz;
        return { p: { name, fosc, hz, reset }, q: String.raw`A microcontroller runs at \(f_{OSC}\) = ${fosc} MHz. Use ${name} to run a task at ${hz} Hz. The interrupt code takes ${reset} µs to reload the timer.`,
          parts: [
            { q: `What is the resolution with the largest prescaler (1:${s0(name)}), in microseconds?`, marks: 2, ans: { v: s.ts * s0(name), unit: 'µs' }, hint: 'Start from the period of the source clock.', scheme: [[1, 'Correct source clock period'], [1, 'Multiplied by the prescaler']], sol: `${f(s.ts, 3)} × ${s0(name)} = ${f(s.ts * s0(name), 3)} µs` },
            { q: 'What is the longest timeout with that prescaler, in milliseconds?', marks: 2, ans: { v: s.ts * s0(name) * s.max / 1000, unit: 'ms' }, scheme: [[1, `Resolution × ${s.max}`], [1, 'Correct value']], sol: `${f(s.ts * s0(name), 3)} µs × ${s.max} = ${f(s.ts * s0(name) * s.max / 1000, 3)} ms` },
            { q: 'Which prescaler should be used? Give N for 1:N.', marks: 5, ans: { v: s.a, tol: 0 }, hint: 'Find the scale that just fits the whole time into the register.', scheme: [[1, 'Correct source clock period'], [1, 'Time wanted, less the reset time'], [2, 'Required scale'], [1, 'Next available prescaler above it']], sol: code(`T_SRC  = 4 / ${fosc} MHz = ${f(s.ts, 3)} us\nT      = 1 / ${hz} = ${f(T)} us, less ${reset} = ${f(T - reset)} us\nscale  = ${f(T - reset)} / (${f(s.ts, 3)} x ${s.max}) = ${f(s.need, 3)}\nchoose 1:${s.a}`) },
            { q: 'What value must be loaded into the timer register, in decimal?', marks: 4, ans: { v: s.max - s.N, tol: 0 }, hint: 'The timer counts up and rolls over, so start N counts before the top.', scheme: [[2, 'Number of counts N'], [1, 'Rounded to a whole number'], [1, `${s.max} − N`]], sol: code(`N     = ${f(T - reset)} / (${f(s.ts, 3)} x ${s.a}) = ${f(s.x, 2)}, rounds to ${s.N}\nvalue = ${s.max} - ${s.N} = ${s.max - s.N}`) },
            { q: 'What rate is achieved, in Hz?', marks: 3, ans: { v: 1e6 / s.act, unit: 'Hz', tol: 0.0005 }, scheme: [[1, 'Run time from N'], [1, 'Reset time added back'], [1, 'Correct rate']], sol: code(`time = ${s.N} x ${f(s.ts, 3)} x ${s.a} + ${reset} = ${f(s.act, 2)} us\nrate = ${f(1e6 / s.act, 4)} Hz`) },
            { q: 'Find the percentage error. Why is the rate usually not exact?', marks: 3, scheme: [[1, '(Actual − wanted) ÷ wanted × 100'], [1, `${f(Math.abs(1e6 / s.act - hz) / hz * 100, 4)}%`], [1, 'N must be a whole number, so the time moves in steps of the resolution']], sol: `${f(Math.abs(1e6 / s.act - hz) / hz * 100, 4)}%${Math.abs(1e6 / s.act - hz) < 1e-6 ? '' : 1e6 / s.act < hz ? ' too low' : ' too high'}. N must be a whole number, so the time can only change in steps of ${f(s.ts * s.a, 3)} µs.` }] };
      },
      check(p) { const m = p.name === 'Timer0' ? 256 : 65536, tick = 4 / p.fosc, want = 1e6 / p.hz - p.reset; let k = 1; while (k * tick * m < want) k *= 2; let lo = 0, hi = m; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (mid * tick * k <= want) lo = mid; else hi = mid; } const n = want - lo * tick * k < hi * tick * k - want ? lo : hi; const big = p.name === 'Timer0' ? 256 : 8; let full = 0; for (let i = 0; i < 256; i++) full += tick * big * m / 256; return [full / m, full / 1000, k, m - n, 1e6 / (n * tick * k + p.reset)]; } },
    { id: 'timers-g2', kind: 'question', mins: 14, src: 'new',
      gen(r) {
        let fosc, hz, s, tries = 0;
        do { fosc = r.pick([4, 8, 16, 20]); hz = r.step(150, 1500, 10); s = solve('Timer2', fosc, 5e5 / hz, 0); tries++; } while (tries < 200 && (!s || s.s < 2 || Math.abs(s.x % 1 - 0.5) < 0.06 || s.N > 255));
        const T = 5e5 / hz;
        return { p: { fosc, hz }, q: String.raw`\(f_{OSC}\) = ${fosc} MHz. Timer2 has a prescaler of 1, 4 or 16, a postscaler of 1 to 16, and a period register PR2. Make a ${hz} Hz square wave by toggling a pin at each interrupt.`,
          parts: [
            { q: 'Find the resolution, in microseconds, when the prescaler and postscaler are both 1:16. Then state the longest timeout.', marks: 4, ans: { v: s.ts * 256, unit: 'µs' }, scheme: [[1, 'Correct source clock period'], [1, 'Multiplied by 16 × 16'], [1, 'Longest = resolution × 256'], [1, `${f(s.ts * 65.536, 2)} ms`]], sol: `${f(s.ts, 3)} × 256 = ${f(s.ts * 256, 2)} µs. Longest = ${f(s.ts * 256, 2)} µs × 256 = ${f(s.ts * 65.536, 2)} ms.` },
            { q: 'What is the time between interrupts, in microseconds?', marks: 2, ans: { v: T, unit: 'µs' }, hint: 'How many times must the pin change in one full cycle?', scheme: [[1, 'Period of the wave'], [1, 'Halved, because the pin toggles twice per cycle']], sol: `1 ÷ (2 × ${hz}) = ${f(T)} µs` },
            { q: 'Choose the prescaler and postscaler. What is their product?', marks: 4, ans: { v: s.s, tol: 0 }, hint: 'Take the smallest product you can make that is not below the required scale.', scheme: [[1, 'Correct source clock period'], [1, 'Required scale'], [2, 'Smallest product that can be made and is big enough']], sol: code(`T_SRC = 4 / ${fosc} MHz = ${f(s.ts, 3)} us\nscale = ${f(T)} / (${f(s.ts, 3)} x 256) = ${f(s.need, 3)}\nchoose prescale ${s.a}, postscale ${s.b} (product ${s.s})`) },
            { q: 'What value goes in PR2?', marks: 4, ans: { v: s.N - 1, tol: 0 }, scheme: [[2, 'Number of counts N'], [1, 'Rounded'], [1, 'PR2 = N − 1']], sol: code(`N   = ${f(T)} / (${f(s.ts, 3)} x ${s.s}) = ${f(s.x, 2)}, rounds to ${s.N}\nPR2 = ${s.N} - 1 = ${s.N - 1}`) },
            { q: 'What frequency is achieved, in Hz?', marks: 3, ans: { v: 5e5 / s.run, unit: 'Hz', tol: 0.0005 }, scheme: [[1, 'Actual time between interrupts'], [1, 'Doubled for a full cycle'], [1, 'Correct frequency']], sol: `${s.N} × ${f(s.ts, 3)} × ${s.s} = ${f(s.run, 2)} µs. Frequency = 1 ÷ (2 × ${f(s.run, 2)} µs) = ${f(5e5 / s.run, 2)} Hz` },
            { q: 'What is the percentage error?', marks: 2, scheme: [[1, '(Actual − wanted) ÷ wanted × 100'], [1, `${f((5e5 / s.run - hz) / hz * 100, 3)}%`]], sol: `(${f(5e5 / s.run, 2)} − ${hz}) ÷ ${hz} × 100 = ${f((5e5 / s.run - hz) / hz * 100, 3)}%` }] };
      },
      check(p) { const tick = 4 / p.fosc, T = 1e6 / p.hz / 2, prod = [...new Set([1, 4, 16].flatMap(a => [...Array(16)].map((_, i) => a * (i + 1))))].sort((a, b) => a - b); const k = prod.find(x => x * tick * 256 >= T); let n = 1; while (Math.abs((n + 1) * tick * k - T) < Math.abs(n * tick * k - T)) n++; return [1024 / p.fosc, T, k, n - 1, 1e6 / (2 * n * tick * k)]; } },
    card('timers-c1', 'What does a prescaler do?', 'It divides the source clock before the timer, so the timer counts once every N clocks. Longer times, coarser steps.'),
    card('timers-c2', 'How does a postscaler differ from a prescaler?', 'It comes after the timer and raises the flag only every M timeouts. The counting speed stays the same.'),
    card('timers-c3', 'Why is PR2 set to N − 1?', 'Timer2 takes one more tick to go from PR2 back to 0.'),
    card('timers-c4', 'What do you do to the period when making a square wave?', 'Halve it. The pin toggles twice in each cycle.'),
    card('timers-c5', 'Which timers need a reload time taken away, and why?', 'Timer0 and Timer1. Your code reloads them each time. Timer2 resets itself.')
  ] };


const address = {
  id: 'address', name: 'Address decoding', marks: 12, learn: 60, order: 4,
  lesson: String.raw`<p>The CPU puts an address on its address lines. Only one memory chip or device should answer. The <b>address decoder</b> switches on that one's <b>chip select</b> (CS).</p>
<ul><li>Size = end − start + 1</li><li>End = start + size − 1</li><li>Gap = next start − previous end − 1</li></ul>
<p><b>Basic method.</b> It works if the size is a power of 2 and the start is a multiple of the size.</p>
<ol><li>Write the start and end addresses in binary, one above the other. Use every address bit, including leading zeros.</li><li>Find the bits that are the same in both. Those identify the block. Leave out the bits that change.</li><li>A fixed 1 is written \(A_n\). A fixed 0 is written \(\overline{A_n}\). Join them with AND.</li><li>If the chip select is <b>active-low</b>, put one bar over the whole expression.</li></ol>
<p><b>Check:</b> number of terms = address bits − \(\log_2(size)\).</p>
<p>If the size is not a power of 2, such as 12 bytes, split it into blocks that do fit (8 + 4) and OR the expressions.</p>`,
  items: [
    { id: 'address-ex1', kind: 'example', mins: 8, src: 'new', q: 'A system uses 14 address bits. A UART sits at 0x3400 to 0x3407. Find its size and its active-low chip select.',
      steps: [{ t: 'Size = 0x3407 − 0x3400 + 1 = 8 bytes, a power of 2.' }, { t: 'Start: <code>11 0100 0000 0000</code>' }, { t: 'End: <code>11 0100 0000 0111</code>', hide: true }, { t: 'Only A2, A1 and A0 change, so A13 down to A3 are fixed.', hide: true }, { t: csx(0x3400, 8, 14), hide: true }, { t: 'Check: 14 − 3 = 11 terms.' }] },
    { id: 'address-g1', kind: 'question', mins: 13, src: 'new',
      gen(r) {
        const bits = r.pick([12, 13, 14, 15, 16]), ks = r.int(8, bits - 3), kd = r.int(2, 4), S = 2 ** ks, D = 2 ** kd, blocks = 2 ** (bits - ks);
        const i = r.int(0, blocks - 3), a = i * S, b = r.int(i + 1, blocks - 1) * S + r.int(1, 7) * 2 * D, mem = r.pick(['RAM', 'ROM', 'EEPROM']), dev = r.pick(['UART', 'ADC', 'timer', 'I/O port']), n = Math.ceil(bits / 4), gap = b - (a + S);
        const row = (x, s) => `${hx(x, n)}   ${bn(x, bits)}\n${hx(x + s - 1, n)}   ${bn(x + s - 1, bits)}`;
        return { p: { bits, a, ae: a + S - 1, b, be: b + D - 1 }, q: `A CPU system uses memory-mapped I/O and ${bits} address bits. The ${mem} occupies ${hx(a, n)} to ${hx(a + S - 1, n)}, and the ${dev} occupies ${hx(b, n)} to ${hx(b + D - 1, n)}.`,
          parts: [
            { q: `How many bytes does the ${mem} occupy, in decimal?`, marks: 1, ans: { v: S, tol: 0 }, hint: 'Do not forget the + 1.', scheme: [[1, 'Correct size']], sol: `${hx(a + S - 1, n)} − ${hx(a, n)} + 1 = ${hx(S)} = ${S} bytes` },
            { q: 'How many unused bytes lie between them, in decimal?', marks: 2, ans: { v: gap, tol: 0 }, scheme: [[1, `Next start − end of the ${mem} − 1`], [1, 'Correct value']], sol: `${hx(b, n)} − ${hx(a + S - 1, n)} − 1 = ${gap} bytes` },
            { q: `Derive the active-low chip select for the ${mem}. How many address bits appear in it?`, marks: 4, ans: { v: bits - ks, tol: 0 }, hint: 'Compare the start and end in binary. Keep only the bits that match.', scheme: [[1, 'Both addresses in binary, all bits shown'], [1, 'Fixed bits identified'], [1, 'Bars on the 0 bits, joined with AND'], [1, 'Bar over the whole expression']], sol: code(row(a, S)) + csx(a, S, bits) },
            { q: `Derive the active-low chip select for the ${dev}. How many address bits appear in it?`, marks: 4, ans: { v: bits - kd, tol: 0 }, scheme: [[1, 'Both addresses in binary, all bits shown'], [1, 'Fixed bits identified'], [1, 'Bars on the 0 bits, joined with AND'], [1, 'Bar over the whole expression']], sol: code(row(b, D)) + csx(b, D, bits) }] };
      },
      check(p) { const same = (x, y) => { let c = 0; for (let i = 0; i < p.bits; i++) if (((x ^ y) >> i & 1) === 0) c++; return c; }; let gap = 0, size = 0; for (let x = p.a; x < p.b; x++) (x <= p.ae ? size++ : gap++); return [size, gap, same(p.a, p.ae), same(p.b, p.be)]; } },
    { id: 'address-g2', kind: 'question', mins: 4, src: 'new',
      gen(r) { const D = r.pick([4, 8, 16, 32]), base = r.int(8, 200) * 64 + r.int(1, 31) * 2 + 1; let s = Math.ceil(base / D) * D; return { p: { D, base }, q: `A device with ${D} registers has to be added at or after address ${hx(base, 4)}.`, parts: [{ q: 'What is the first start address that keeps the decoding simple, in hex? Say why.', marks: 2, ans: { v: s, tol: 0, fmt: 'hex' }, hint: 'The start must be a multiple of the size.', scheme: [[1, 'Correct address'], [1, 'Reason: the start is a multiple of the size, so one AND expression is enough']], sol: `The first multiple of ${D} at or after ${hx(base, 4)} is ${hx(s, 4)}.` }] }; },
      check(p) { let x = p.base; while (x % p.D) x++; return [x]; } },
    ...FIXED.address,
    card('address-c1', 'When does the basic address decoding method work?', 'When the size is a power of 2 and the start address is a multiple of the size.'),
    card('address-c2', 'What is memory-mapped I/O?', 'I/O registers are given addresses in the same address space as memory, so the CPU reads and writes them in the same way.'),
    card('address-c3', 'What do you do if a device needs 12 bytes?', 'Split the range into blocks that fit the rules (8 + 4), write an expression for each and OR them.'),
    card('address-c4', 'Size of a block from its start and end?', 'End − start + 1.')
  ] };


const i2c = {
  id: 'i2c', name: 'I2C', marks: 13, learn: 60, order: 5,
  lesson: String.raw`<p>I2C joins many devices with two wires: <b>SDA</b> (data) and <b>SCL</b> (clock). The <b>controller</b> runs the clock and starts everything. Each <b>peripheral</b> has a 7-bit address. Devices can only pull a line LOW, so a <b>pull-up resistor</b> on each line returns it to HIGH.</p>
<table><tr><th>Element</th><th>Bits</th><th>Sent by</th></tr><tr><td>Start</td><td>0.5</td><td>Controller</td></tr><tr><td>Address, then R/W</td><td>7 + 1</td><td>Controller</td></tr><tr><td>ACK</td><td>1</td><td>Peripheral</td></tr><tr><td>Each data byte</td><td>8</td><td>The sender of the data</td></tr><tr><td>ACK after each byte</td><td>1</td><td>The one that received it</td></tr><tr><td>Stop</td><td>0.5</td><td>Controller</td></tr></table>
`+FIG.i2cwire+String.raw`<p>So an operation with n data bytes takes <b>10 + 9n</b> bits.</p>
<p><b>Write a register:</b> address + W, register number, data.</p><p><b>Read a register</b> takes two operations. First <b>write</b> the register number. Then start again and <b>read</b> the data. The controller answers the last byte with <b>NACK</b>, then stop.</p>
<p>Bit time = 1 ÷ clock rate. Total time = bits × bit time + any delays.</p>`,
  items: [
    { id: 'i2c-ex1', kind: 'example', mins: 10, src: 'new', q: 'An accelerometer has address 0x5C. Read three bytes starting at register 0x28, at 400 kHz. How many readings per second?',
      steps: [{ t: 'Operation 1, write: controller sends start, 0x5C, W. Peripheral sends ACK.' }, { t: 'Controller sends 0x28, peripheral sends ACK, controller sends stop.', hide: true }, { t: 'Operation 2, read: controller sends start, 0x5C, R. Peripheral sends ACK.' }, { t: 'Peripheral sends three bytes. Controller sends ACK, ACK, then NACK, then stop.', hide: true }, { t: 'Bits: 19 for the write and 10 + 27 = 37 for the read, so 56.', hide: true }, { t: 'Time = 56 × 2.5 µs = 140 µs, so about 7142 readings per second.' }] },
    { id: 'i2c-g1', kind: 'question', mins: 16, src: 'new',
      gen(r) {
        const ad = r.int(0x10, 0x77), reg = r.int(0x01, 0x7F), n = r.int(2, 8), khz = r.pick([100, 400]), d = r.pick([0, 50, 100, 150, 200]), [dev] = [r.pick(['temperature sensor', 'gyroscope', 'compass', 'light sensor', 'pressure sensor'])], bits = 19 + 10 + 9 * n, t = bits * 1000 / khz;
        return { p: { n, khz, d }, q: `A microcontroller reads a ${dev} over I2C at ${khz} kHz. Its address is ${hx(ad)}. The controller first writes the register number, stops, then starts a new operation to read. ${n} data bytes are read, starting at register ${hx(reg)}.${d ? ` It then needs ${d} µs to process them.` : ''}`,
          parts: [
            { q: 'Sketch the connections between the two devices.', marks: 3, scheme: [[1, 'SDA to SDA and SCL to SCL, with a common ground'], [1, 'A pull-up resistor from each line to the supply'], [1, 'Controller, peripheral and both lines labelled']], sol: FIG.i2cwire + 'The pull-ups bring each line back to HIGH, because devices can only pull it LOW.' },
            { q: 'List the protocol elements needed. Show who sends each one.', marks: 7, hint: 'There are two operations. The first one is a write.', scheme: [[2, `Start, ${hx(ad)}, W from the controller, ACK from the peripheral`], [1, `${hx(reg)} from the controller, ACK from the peripheral, stop`], [2, `Start, ${hx(ad)}, R from the controller, ACK from the peripheral`], [1, `${n} data bytes from the peripheral, ACK from the controller after all but the last`], [1, 'NACK after the last byte, then stop']], sol: `<p><b>Write:</b> start, ${hx(ad)}, W, (ACK), ${hx(reg)}, (ACK), stop.</p><p><b>Read:</b> start, ${hx(ad)}, R, (ACK), then ${n} bytes from the peripheral. The controller sends ACK after the first ${n - 1} and NACK after the last, then stop.</p><p>Brackets show what the peripheral sends in reply.</p>` },
            { q: 'How many bit times does it take in total?', marks: 4, ans: { v: bits, tol: 0 }, scheme: [[1, 'Start and stop counted as half a bit each'], [1, 'Write operation: 19'], [2, `Read operation: ${10 + 9 * n}`]], sol: `Write: 0.5 + 7 + 1 + 1 + 9 + 0.5 = 19. Read: 0.5 + 7 + 1 + 1 + ${n} × 9 + 0.5 = ${10 + 9 * n}. Total ${bits}.` },
            { q: 'What is the maximum number of readings per second?', marks: 4, ans: { v: 1e6 / (t + d) }, scheme: [[1, 'Bit time'], [2, 'Total time, with any delay'], [1, 'Correct rate']], sol: `${bits} × ${1000 / khz} µs = ${f(t, 1)} µs${d ? `, plus ${d} = ${f(t + d, 1)} µs` : ''}. Rate = ${f(1e6 / (t + d), 0)} per second.` }] };
      },
      check(p) { const op = k => { const e = ['s', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'rw', 'ack']; for (let i = 0; i < k; i++) e.push(...'dddddddd', 'ack'); e.push('p'); return e.reduce((s, x) => s + (x === 's' || x === 'p' ? 0.5 : 1), 0); }; const b = op(1) + op(p.n); return [b, 1 / (b / (p.khz * 1000) + p.d / 1e6)]; } },
    ...FIXED.i2c,
    card('i2c-c1', 'Why does I2C need pull-up resistors?', 'Devices can only pull a line LOW. The resistor brings it back to HIGH.'),
    card('i2c-c8', 'What is a repeated start?', 'A second start sent without a stop first. Nobody else can take the bus in between, and it saves half a bit.'),
    card('i2c-c2', 'Who sends ACK after a data byte?', 'Whoever received the byte. In a read that is the controller.'),
    card('i2c-c9', 'What must an I2C connection sketch show?', 'SDA joined to SDA, SCL to SCL, a pull-up resistor from each line to the supply, a common ground, and labels for controller and peripheral.'),
    card('i2c-c3', 'What happens after the last byte of a read?', 'The controller sends NACK, then stop.'),
    card('i2c-c4', 'Bit times in one I2C operation with n data bytes?', '0.5 + 7 + 1 + 1 + 9n + 0.5 = 10 + 9n'),
    card('i2c-c5', 'Why does reading a register take two operations?', 'The first writes the register number, so the device knows what you want. The second reads the data.')
  ] };


const comparator = {
  id: 'comparator', name: 'Comparator with hysteresis', marks: 7, learn: 50, order: 6,
  lesson: String.raw`<p>A <b>comparator</b> tells you whether one voltage is above another. The output is HIGH when \(V_{IN+}\) is above \(V_{IN-}\).</p><p>If a noisy signal sits near the threshold, the output flickers. <b>Hysteresis</b> uses two thresholds. The signal must rise above \(V_{high}\) to switch one way and fall below \(V_{low}\) to switch back.</p>` + FIG.comparator + String.raw`<p>R3 feeds the output back. While the output is HIGH, R3 acts in parallel with R1 and lifts the reference. While it is LOW, R3 acts in parallel with R2 and lowers it.</p>
<ol><li>\(V_{high}\) = nominal + half the peak-to-peak noise. \(V_{low}\) = nominal − half. If the noise is given as ±0.2 V, or as an amplitude of 0.2 V, use the full 0.2 V each way.</li><li>\(R_2 = \dfrac{V_{low}}{V_{DD} - V_{high}} R_1\)</li><li>\(R_3 = \dfrac{V_{low}}{V_{high} - V_{low}} R_1\)</li><li>Pick \(R_1\) so that \(R_1 + R_2\) is below 10 kΩ on the PIC16F876A.</li></ol>`,
  items: [
    { id: 'comparator-ex1', kind: 'example', mins: 8, src: 'new', q: String.raw`\(V_{DD}\) = 5 V. The threshold is 2 V with 0.5 V peak-to-peak noise. Choose the resistors.`,
      steps: [{ t: String.raw`\(V_{high}\) = 2 + 0.25 = 2.25 V and \(V_{low}\) = 2 − 0.25 = 1.75 V.` }, { t: String.raw`\(R_2\) = 1.75 ÷ (5 − 2.25) × \(R_1\) = 0.636 \(R_1\).`, hide: true }, { t: String.raw`\(R_3\) = 1.75 ÷ 0.5 × \(R_1\) = 3.5 \(R_1\).`, hide: true }, { t: String.raw`With \(R_1\) = 4 kΩ: \(R_2\) = 2.55 kΩ and \(R_3\) = 14 kΩ. \(R_1 + R_2\) is 6.55 kΩ, under 10 kΩ.` }] },
    { id: 'comparator-g1', kind: 'question', mins: 13, src: 'new',
      gen(r) {
        const vdd = r.pick([3.3, 5]), nom = r.step(vdd === 5 ? 1.5 : 1, vdd === 5 ? 3 : 1.8, 0.1), pp = r.pick([0.2, 0.3, 0.4, 0.5]), r1 = nom >= 2.4 ? 2 : r.pick([2, 3]), vh = nom + pp / 2, vl = nom - pp / 2, r2 = vl / (vdd - vh) * r1, r3 = vl / pp * r1;
        return { p: { vdd, nom, pp, r1 }, q: String.raw`A noisy sensor signal is compared with a nominal threshold of ${f(nom)} V. The noise is ${pp} V peak to peak and \(V_{DD}\) = ${vdd} V.`,
          parts: [
            { q: 'Sketch the comparator with a hysteresis reference and explain how it works.', marks: 6, scheme: [[1, 'Signal to the − input, reference to the + input'], [1, 'R1 to VDD and R2 to ground'], [1, 'R3 from the output to the + input'], [1, 'Output HIGH raises the reference'], [1, 'Output LOW lowers it'], [1, 'Both thresholds must be crossed, so noise cannot switch it back and forth']], sol: FIG.comparator + 'R3 raises the reference while the output is HIGH and lowers it while the output is LOW.' },
            { q: `With R1 = ${r1} kΩ, find R2 in kΩ.`, marks: 3, ans: { v: r2, unit: 'kΩ' }, hint: 'Find both thresholds first.', scheme: [[1, `Thresholds ${f(vh, 3)} V and ${f(vl, 3)} V`], [1, 'Correct formula'], [1, 'Correct value']], sol: `${f(vl, 3)} ÷ (${vdd} − ${f(vh, 3)}) × ${r1} = ${f(r2, 3)} kΩ` },
            { q: 'Find R3 in kΩ.', marks: 2, ans: { v: r3, unit: 'kΩ' }, scheme: [[1, 'Correct formula'], [1, 'Correct value']], sol: `${f(vl, 3)} ÷ ${pp} × ${r1} = ${f(r3, 2)} kΩ` }] };
      },
      check(p) { const vh = p.nom + p.pp / 2, vl = p.nom - p.pp / 2, g3 = vh / vl - 1, g2 = p.vdd / vl - 1 - g3; return [p.r1 / g2, p.r1 / g3]; } },
    ...FIXED.comparator,
    card('comparator-c5', 'Noise is ±0.2 V. How far is each threshold from nominal?', '0.2 V each way. That is the same as 0.4 V peak to peak.'),
    card('comparator-c1', 'Why use hysteresis?', 'So that noise near the threshold does not make the output switch on and off rapidly.'),
    card('comparator-c2', 'Where does R3 connect?', 'From the comparator output to the + input.'),
    card('comparator-c3', 'Noise is 0.4 V peak to peak. How far is each threshold from nominal?', '0.2 V, half each way.'),
    card('comparator-c4', 'Comparator or ADC: what is the difference?', 'A comparator says only above or below, quickly. An ADC gives a number, but each conversion takes time.')
  ] };


const adc = {
  id: 'adc', name: 'Analogue to digital conversion', marks: 7, learn: 50, order: 7,
  lesson: String.raw`<p>An <b>ADC</b> splits the range from \(V_{REF-}\) to \(V_{REF+}\) into \(2^B\) equal steps and tells you which step the voltage is in.</p>
<ul><li><b>Step (LSb)</b> = \((V_{REF+} - V_{REF-}) / 2^B\)</li><li><b>Voltage to number:</b> \(d = (V - V_{REF-}) / step\), <b>rounded down</b></li><li><b>Number to voltage:</b> \(V = d \times step + V_{REF-}\)</li></ul>
<p>Below \(V_{REF-}\) the reading stays at 0. Above \(V_{REF+}\) it stays at \(2^B - 1\).</p>
<p><b>Why choose the references?</b> If they match the signal's lowest and highest voltage, the steps are not wasted on voltages that never occur. Each step is then smaller.</p>` + FIG.divider3 + `<p>Three resistors in series give both references. They share the voltage in proportion to their size. The bottom one sets the lower reference. For 0.5 V and 2.5 V from 3.3 V, the shares are 0.5 : 2.0 : 0.8, so 500 Ω, 2 kΩ and 800 Ω. A total that draws about 1 mA is a good choice.</p>`,
  items: [
    { id: 'adc-ex1', kind: 'example', mins: 9, src: 'new', q: 'A sensor gives 0.5 V at −10 °C and 2.5 V at 50 °C. The 10-bit ADC uses those as its references. Find the reading at 20 °C, and the temperature when the reading is 700.',
      steps: [{ t: 'Step = (2.5 − 0.5) ÷ 1024 = 1.953 mV.' }, { t: 'The sensor changes by 2.0 V over 60 degrees, or 0.0333 V per degree.' }, { t: 'At 20 °C: V = 0.5 + 30 × 0.0333 = 1.5 V.', hide: true }, { t: 'd = (1.5 − 0.5) ÷ 0.001953 = 512.', hide: true }, { t: 'For 700: V = 700 × 0.001953 + 0.5 = 1.867 V.', hide: true }, { t: 'T = −10 + (1.867 − 0.5) ÷ 0.0333 = 31.0 °C.' }] },
    { id: 'adc-g1', kind: 'question', mins: 12, src: 'new',
      gen(r) {
        const B = r.pick([8, 10, 12]), lo = r.step(200, 1500, 100), span = r.step(500, 2000, 100), t0 = r.pick([-20, -10, 0, 10, 20]), dt = r.pick([40, 50, 80, 100]), mv = lo + r.int(Math.ceil(span * 0.1), Math.floor(span * 0.9)), M = 2 ** B, d = Math.floor((mv - lo) * M / span), d2 = r.int(Math.floor(M * 0.1), Math.floor(M * 0.9)), v2 = d2 * span / M + lo, T = t0 + (v2 - lo) / span * dt;
        return { p: { B, lo, span, t0, dt, mv, d2 }, q: `A temperature sensor gives ${f(lo / 1000)} V at ${t0} °C and ${f((lo + span) / 1000)} V at ${t0 + dt} °C, in a straight line. A ${B}-bit ADC uses these two voltages as its references.`,
          parts: [
            { q: 'What is the step size, in millivolts?', marks: 2, ans: { v: span / M, unit: 'mV' }, scheme: [[1, `Range ÷ ${M}`], [1, 'Correct value']], sol: `${span} mV ÷ ${M} = ${f(span / M, 4)} mV` },
            { q: `What does the ADC read when the sensor gives ${f(mv / 1000, 3)} V?`, marks: 3, ans: { v: d, tol: 0 }, hint: 'Take away the lower reference first, and round down at the end.', scheme: [[1, 'Lower reference subtracted'], [1, 'Divided by the step'], [1, 'Rounded down']], sol: `(${mv} − ${lo}) ÷ ${f(span / M, 4)} = ${f((mv - lo) * M / span, 2)}, so ${d}` },
            { q: `The ADC reads ${d2}. What is the sensor voltage?`, marks: 2, ans: { v: v2 / 1000, unit: 'V' }, scheme: [[1, 'Reading × step'], [1, 'Lower reference added back']], sol: `${d2} × ${f(span / M, 4)} mV + ${lo} mV = ${f(v2 / 1000, 4)} V` },
            { q: 'What temperature is that, in °C?', marks: 3, ans: { v: Math.abs(T) < 0.5 ? T : T, unit: '°C', tol: 0.01 }, scheme: [[1, 'Volts per degree'], [1, `Offset from ${t0} °C`], [1, 'Correct value']], sol: `${t0} + (${f(v2 / 1000, 4)} − ${f(lo / 1000)}) ÷ ${f(span / 1000 / dt, 5)} = ${f(T, 2)} °C` }] };
      },
      check(p) { const M = 1 << p.B; let step = p.span; for (let i = 0; i < p.B; i++) step /= 2; let d = 0; while (d < M - 1 && (d + 1) * p.span <= (p.mv - p.lo) * M) d++; return [step, d, (p.lo + step * p.d2) / 1000, p.t0 + p.dt * p.d2 / M]; } },
    { id: 'adc-g2', kind: 'question', mins: 10, src: 'new',
      gen(r) { const vdd = r.pick([3.3, 5]), lo = r.step(0.4, vdd === 5 ? 1.8 : 1, 0.1), hi = lo + r.step(0.8, vdd === 5 ? 2.4 : 1.6, 0.1), B = r.pick([8, 10]);
        return { p: { vdd, lo, hi }, q: String.raw`A sensor signal ranges from ${f(lo, 1)} V to ${f(hi, 1)} V. It is read by ${B === 8 ? 'an' : 'a'} ${B}-bit ADC in a system with \(V_{DD}\) = ${vdd} V.`, parts: [
          { q: 'Why do the number of bits and the reference voltages matter?', marks: 3, scheme: [[1, String.raw`B bits give \(2^B\) steps, so more bits give smaller steps`], [1, 'The references set the range that is divided'], [1, 'Matching them to the signal gives the best resolution']], sol: 'The references set the range, and the bits set how many steps it is cut into. A range that just fits the signal gives the smallest step.' },
          { q: `Sketch a circuit that provides both references. It should draw 1 mA. What is the resistor at the ground end, in ohms?`, marks: 4, ans: { v: lo * 1000, unit: 'Ω' }, hint: 'Three resistors in series. Each one takes a share of the supply voltage.', scheme: [[1, `References ${f(lo, 1)} V and ${f(hi, 1)} V`], [2, 'Three resistors in series, with two labelled taps'], [1, 'Voltage across it ÷ 1 mA']], sol: FIG.divider3 + `${f(lo, 1)} V ÷ 1 mA = ${f(lo * 1000, 0)} Ω` },
          { q: 'What is the middle resistor, in ohms?', marks: 1, ans: { v: (hi - lo) * 1000, unit: 'Ω' }, scheme: [[1, 'Correct value']], sol: `(${f(hi, 1)} − ${f(lo, 1)}) ÷ 1 mA = ${f((hi - lo) * 1000, 0)} Ω` },
          { q: 'What is the top resistor, in ohms?', marks: 1, ans: { v: (vdd - hi) * 1000, unit: 'Ω' }, scheme: [[1, 'Correct value']], sol: `(${vdd} − ${f(hi, 1)}) ÷ 1 mA = ${f((vdd - hi) * 1000, 0)} Ω. Any three resistors in the same ratio also work.` }] }; },
      check(p) { const tot = p.vdd * 1000, a = tot * p.lo / p.vdd, ab = tot * p.hi / p.vdd; return [a, ab - a, tot - ab]; } },
    ...FIXED.adc,
    card('adc-c9', 'One ADC samples several channels in turn. What is the rate for each?', '1 ÷ (number of channels × time for one reading). One reading = acquisition + start delay + conversion.'),
    card('adc-c1', 'Step size of a B-bit ADC?', String.raw`\((V_{REF+} - V_{REF-}) / 2^B\)`),
    card('adc-c2', 'Why match the references to the signal range?', 'The steps are then spread only over voltages that occur, so each is smaller and the resolution is better.'),
    card('adc-c3', 'Which way does an ADC reading round?', 'Down.'),
    card('adc-c4', 'What does an ADC read when the input is above the upper reference?', String.raw`The maximum, \(2^B - 1\).`)
  ] };


const superloop = {
  id: 'superloop', name: 'Superloop pseudocode', marks: 5, learn: 60, order: 8,
  lesson: `<p>The main program calls every task again and again, in a <b>superloop</b>. A task must be quick and must <b>never wait</b>, because a waiting task stops all the others.</p><p>A <b>static</b> variable keeps its value between calls. That is how a task remembers things.</p><p><b>Ticks</b> = time wanted ÷ superloop period. For 2 s with a 10 ms loop, that is 200 ticks.</p><p><b>Every N calls</b></p>` + code(`static countdown = 1
decrement countdown
if countdown > 0: return
set countdown = EVERY_TICKS
... do the work ...`) + '<p><b>Notice a change (edge)</b></p>' + code(`static prev = HIGH
set now = BUTTON_PIN
set gPressed = (now is LOW AND prev is HIGH)
set prev = now`) + '<p><b>On for a time, then off</b></p>' + code(`static ticksLeft = 0
if gPressed:
    set PIN = HIGH
    set ticksLeft = ON_TICKS
else if ticksLeft > 0:
    decrement ticksLeft
    if ticksLeft is 0: set PIN = LOW`) + '<p>Most exam tasks are one of these patterns, or two of them joined. Show the ticks sum, because it earns marks.</p>',
  items: [
    { id: 'superloop-ex1', kind: 'example', mins: 9, src: 'new', q: 'The superloop runs every 10 ms. A button (LOW when pressed) must turn a light on for 2 seconds. Write the task.',
      steps: [{ t: 'Ticks: 2000 ÷ 10 = 200.' }, { t: 'Remember two things between calls: ' + code('static prev = HIGH\nstatic ticksLeft = 0') }, { t: 'Find the moment of the press: ' + code('set now = BUTTON_PIN\nset pressed = (now is LOW AND prev is HIGH)\nset prev = now'), hide: true }, { t: 'Start the light: ' + code('if pressed:\n    set LIGHT_PIN = HIGH\n    set ticksLeft = 200'), hide: true }, { t: 'Count down and stop: ' + code('else if ticksLeft > 0:\n    decrement ticksLeft\n    if ticksLeft is 0:\n        set LIGHT_PIN = LOW'), hide: true }] },
    ...FIXED.superloop,
    card('superloop-c1', 'Why must a superloop task never use a delay?', 'Every other task has to wait until it finishes.'),
    card('superloop-c2', 'What does static do to a local variable?', 'It keeps its value between calls.'),
    card('superloop-c3', 'How many ticks is 1.5 s in a 30 ms superloop?', '1500 ÷ 30 = 50'),
    card('superloop-c4', 'How do you detect that a button has just been pressed?', 'Compare the pin now with its value in the last call. It is a press only if it has changed to the pressed level.')
  ] };
const interrupts = {
  id: 'interrupts', name: 'Interrupts and ISRs', marks: 5, learn: 55, order: 9,
  lesson: `<p>An <b>interrupt</b> makes the hardware pause the main program and run an <b>interrupt service routine</b> (ISR), then go back. Each source has a flag that is set when it needs attention.</p>` + code(`volatile global gTicks = 0

isr():
    if TMR0IF is 1:
        clear TMR0IF
        set TMR0 = TMR0_START
        increment gTicks
    if RCIF is 1:
        clear RCIF
        set gByte = RCREG`) + `<ol><li>Test each flag.</li><li>Clear the flag you are handling, or the ISR runs again at once.</li><li>Do as little as possible.</li><li>Shared variables are global and <b>volatile</b>, so the compiler reads them from memory every time.</li></ol>
<p>If an event starts a timed action, check the <b>timer flag first</b>. Then an old timeout cannot end the new action at once.</p><p><b>Polled interrupts:</b> one ISR checks the flags in turn. The order of the checks sets the priority.</p><p><b>Vectored interrupts:</b> each source has its own ISR address. This is faster but needs more hardware.</p><p><b>Daisy chain:</b> the acknowledge signal passes from device to device, so the one nearest the CPU has the highest priority.</p><p>Do not confuse these with <b>software polling</b>, where the main program checks the device itself and there is no interrupt.</p>`,
  items: [
    { id: 'interrupts-ex1', kind: 'example', mins: 9, src: 'new', q: 'Timer0 interrupts every 5 ms. Write an ISR that toggles an LED every 500 ms and also stores each byte that arrives (RCIF, RCREG).',
      steps: [{ t: 'Timeouts needed: 500 ÷ 5 = 100.' }, { t: 'Timer part: ' + code('static count = 0\nif TMR0IF is 1:\n    clear TMR0IF\n    set TMR0 = TMR0_START'), hide: true }, { t: 'Count, then toggle: ' + code('    increment count\n    if count is 100:\n        set count = 0\n        toggle LED'), hide: true }, { t: 'Serial part: ' + code('if RCIF is 1:\n    clear RCIF\n    set gByte = RCREG'), hide: true }, { t: 'Declare <code>gByte</code> as a volatile global, because the main program reads it.' }] },
    ...FIXED.interrupts,
    card('interrupts-c1', 'Why must an ISR clear the flag?', 'Otherwise the interrupt is still requested and the ISR runs again straight away.'),
    card('interrupts-c6', 'In an ISR, separate ifs or else if?', 'Separate ifs handle every set flag in one run. Else if handles only the first, then the ISR runs again. Use else if when the question is about priority.'),
    card('interrupts-c7', 'An event starts a timed action. Why should the ISR check the timer flag first?', 'If both flags are set together, the old timeout is dealt with before the new action starts. In the other order, the old timeout would end the new action at once.'),
    card('interrupts-c8', 'What is an interrupt vector?', 'The address of the ISR for one interrupt source, or the number that the CPU uses to look that address up.'),
    card('interrupts-c2', 'Why is a shared variable declared volatile?', 'It can change at any time, so the compiler must read it from memory every time.'),
    card('interrupts-c3', 'Polled interrupts: what sets the priority?', 'The order in which the ISR checks the flags.'),
    card('interrupts-c4', 'Daisy chain: which device has the highest priority?', 'The one nearest the CPU, because it sees the acknowledge signal first.'),
    card('interrupts-c5', 'Software polling compared with polled interrupts?', 'Software polling: the main program checks the device, with no interrupt. Polled interrupts: hardware calls one ISR, which checks the flags.')
  ] };


const digital = {
  id: 'digital', name: 'Buttons, latches, LEDs and motors', marks: 8, learn: 60, order: 10,
  lesson: `<p><b>Pull-up resistor:</b> an unconnected input floats and reads randomly. A resistor to VDD makes it HIGH until the button connects it to ground, so pressed = 0 (active-low).</p><p><b>Debounce:</b> contacts bounce for a few milliseconds. A capacitor slows the change and a Schmitt trigger, which has two thresholds, gives one clean edge.</p>` + FIG.debounce + String.raw`<ul><li>Press: \(R_2 = \dfrac{-t}{C \ln(V_{th-}/V_{DD})}\)</li><li>Release: \(R_1 + R_2 = \dfrac{-t}{C \ln(1 - V_{th+}/V_{DD})}\)</li></ul>
<p><b>Latch:</b> the data bus carries a value for only a moment. A latch copies it when its enable is active, then holds it. Displays need one because they are not <b>bus-aware</b>.</p><p><b>Output device</b> (LEDs): the latch enable comes from the address and <b>write</b>. <b>Input device</b> (switches): the output enable comes from the address and <b>read</b>, so the bus is free at other times.</p>
<p><b>LED:</b> \(R = (V_s - V_f)/I_f\).</p><p><b>Motor:</b> a pin is too weak, so use a Darlington transistor. \(I_{B(req)} = I_C/h_{FE}\). Use about twice that. \(R_{base} = (V_{OH} - V_{BE(sat)})/I_B\).</p>`,
  items: [
    { id: 'digital-ex1', kind: 'example', mins: 9, src: 'new', q: 'Find the debounce resistors for a 15 ms bounce, 3.3 V supply, thresholds of 1.0 V and 2.0 V, and C = 1 µF.',
      steps: [{ t: String.raw`Press: \(R_2 = -0.015 / (10^{-6} \times \ln(1.0/3.3))\).` }, { t: '= 12.6 kΩ.', hide: true }, { t: String.raw`Release: \(R_1 + R_2 = -0.015 / (10^{-6} \times \ln(1 - 2.0/3.3))\).`, hide: true }, { t: '= 16.1 kΩ.' }, { t: 'R1 = 16.1 − 12.6 = 3.5 kΩ.', hide: true }] },
    { id: 'digital-g1', kind: 'question', mins: 13, src: 'new',
      gen(r) {
        let vdd, lo, hi, a, b, t, c; do { vdd = r.pick([3.3, 5]); lo = r.step(vdd === 5 ? 1.2 : 0.8, vdd === 5 ? 2 : 1.3, 0.1); hi = lo + r.step(0.6, 1.4, 0.1); a = -Math.log(lo / vdd); b = -Math.log(1 - hi / vdd); } while (!(1 / b > 1.15 / a)); t = r.pick([5, 10, 15, 20]); c = r.pick([0.22, 0.47, 1, 2.2]);
        const r2 = t / c / a, rt = t / c / b;
        return { p: { vdd, lo, hi, t, c }, q: `A push button bounces for ${t} ms. The supply is ${vdd} V, the Schmitt trigger thresholds are ${f(lo, 1)} V and ${f(hi, 1)} V, and C = ${c} µF.`,
          parts: [
            { q: 'Sketch an active-low hardware debounce circuit and explain how it works.', marks: 6, scheme: [[1, 'R1 to the supply and the switch to ground'], [1, 'R2 and the capacitor to ground'], [1, 'Schmitt trigger before the input pin'], [1, 'Press: capacitor discharges slowly through R2'], [1, 'Release: it charges slowly through R1 + R2'], [1, 'Schmitt trigger gives one clean edge']], sol: FIG.debounce + 'The capacitor cannot change quickly, so short bounces do not reach either threshold.' },
            { q: 'Find R2 in kΩ.', marks: 3, ans: { v: r2, unit: 'kΩ' }, hint: 'A press discharges the capacitor, so use the lower threshold.', scheme: [[1, 'Falling formula with the lower threshold'], [1, 'Values put in correctly'], [1, 'Correct value']], sol: String.raw`\(R_2 = -t / (C \ln(${f(lo, 1)}/${vdd}))\) = ${f(r2, 2)} kΩ` },
            { q: 'Find R1 in kΩ.', marks: 3, ans: { v: rt - r2, unit: 'kΩ', tol: 0.03 }, scheme: [[1, 'Rising formula with the upper threshold'], [1, `R1 + R2 = ${f(rt, 2)} kΩ`], [1, 'R2 taken away']], sol: `R1 + R2 = ${f(rt, 2)} kΩ, so R1 = ${f(rt - r2, 2)} kΩ` }] };
      },
      check(p) { const find = g => { let a = 1e-6, b = 1e6; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) > 0) b = m; else a = m; } return a; }; const x = find(R => p.vdd * Math.exp(-p.t / (R * p.c)) - p.lo), y = find(R => p.hi - p.vdd * (1 - Math.exp(-p.t / (R * p.c)))); return [x, y - x]; } },
    { id: 'digital-g2', kind: 'question', mins: 7, src: 'new',
      gen(r) { const vs = r.pick([3.3, 5]), vf = r.pick([1.8, 2, 2.1]), mA = r.pick([5, 8, 10, 12, 15, 20]), ic = r.step(0.5, 3, 0.1), h = r.pick([750, 1000, 1500, 2000]), vb = r.pick([1.4, 1.6, 1.8]), ib = 2 * ic * 1000 / h;
        return { p: { vs, vf, mA, ic, h, vb }, q: `A microcontroller output is ${vs} V when HIGH.`, parts: [
          { q: `It drives an LED with a ${vf} V forward drop at ${mA} mA. Find the series resistor in ohms.`, marks: 2, ans: { v: (vs - vf) * 1000 / mA, unit: 'Ω' }, scheme: [[1, '(Supply − forward drop) ÷ current'], [1, 'Correct value']], sol: `(${vs} − ${vf}) ÷ ${f(mA / 1000, 3)} = ${f((vs - vf) * 1000 / mA, 1)} Ω` },
          { q: `Another output drives a ${f(ic, 1)} A motor through a Darlington transistor with minimum gain ${h} and a base-emitter voltage of ${vb} V. Use twice the required base current. Find the base current in mA.`, marks: 2, ans: { v: ib, unit: 'mA' }, scheme: [[1, 'Motor current ÷ gain'], [1, 'Doubled']], sol: `${f(ic, 1)} ÷ ${h} = ${f(ib / 2, 3)} mA, doubled = ${f(ib, 3)} mA` },
          { q: 'Find the base resistor in ohms.', marks: 2, ans: { v: (vs - vb) / ib * 1000, unit: 'Ω' }, scheme: [[1, '(Output voltage − base-emitter voltage) ÷ base current'], [1, 'Correct value']], sol: `(${vs} − ${vb}) ÷ ${f(ib / 1000, 6)} = ${f((vs - vb) / ib * 1000, 0)} Ω` }] }; },
      check(p) { const need = p.ic / p.h; return [(p.vs - p.vf) / (p.mA * 1e-3), need * 2e3, (p.vs - p.vb) * p.h / (2 * p.ic)]; } },
    ...FIXED.digital,
    card('digital-c8', 'You drew the right circuit. What else does the marker want?', 'A few sentences on how it works and what each part is for. They can be worth about half of the marks.'),
    card('digital-c1', 'What does a pull-up resistor do?', 'It holds an input at HIGH when nothing else drives it, so it does not float.'),
    card('digital-c2', 'What is a bus-aware device?', 'One that understands the bus signals and timing and has tri-state outputs, so it connects straight to the bus. Memory is an example.'),
    card('digital-c3', 'Why does a 7-segment display need a latch?', 'The value is on the data bus for only a moment. The latch holds it.'),
    card('digital-c6', 'Which control signals drive a latch for an output device, and for an input device?', 'Output device: LE from the address decoder and write. Input device: OE from the address decoder and read.'),
    card('digital-c7', 'Why must a bus-aware device have a high-impedance state?', 'So that it does not drive the bus when it is not selected. Otherwise two devices would clash.'),
    card('digital-c4', 'How is a 4 × 4 keypad read with 8 pins?', 'Drive one column LOW at a time and read the rows, which have pull-ups. A LOW row shows which key in that column is pressed.'),
    card('digital-c5', 'What does tri-state mean?', 'An output can be HIGH, LOW or disconnected, so that many devices can share a bus.')
  ] };


const spi = {
  id: 'spi', name: 'SPI', marks: 2, learn: 40, order: 11,
  lesson: `<p>SPI does the same job as I2C with more wires and fewer rules. It comes up much less often, so learn I2C first.</p>` + FIG.spiwire + `<ul><li><b>SCK:</b> clock, from the controller.</li><li><b>SDO</b> of one device joins <b>SDI</b> of the other.</li><li><b>CS:</b> one select wire for each device, normally active-low.</li></ul><p>There is no address, start, stop or ACK. To run an operation:</p><ol><li>Pull CS LOW.</li><li>Exchange bytes. While 8 bits go out, 8 bits come in. To read, send a dummy 0.</li><li>Raise CS.</li></ol><p><b>Time</b> = bytes × 8 × clock period + any gap. Command and address bytes count in the time but not in the data rate.</p>`,
  items: [
    { id: 'spi-ex1', kind: 'example', mins: 9, src: 'new', q: 'A memory chip is read with command 0x03, then a 2-byte address, then the data. The clock is 400 kHz with a 50 µs gap after each operation. Read 32 bytes from 0x1A40. What is the data rate?',
      steps: [{ t: 'CS LOW. Send 0x03, 0x1A, 0x40.' }, { t: 'Send 32 dummy bytes. The data comes back during these. Then CS HIGH.', hide: true }, { t: 'Bits: (3 + 32) × 8 = 280.', hide: true }, { t: 'Time: 280 ÷ 400 kHz = 700 µs, plus the 50 µs gap = 750 µs.', hide: true }, { t: 'Data rate: 32 × 8 ÷ 750 µs = 341 333 bits per second.' }] },
    { id: 'spi-g1', kind: 'question', mins: 9, src: 'new',
      gen(r) { const n = r.pick([16, 32, 64, 128]), h = r.pick([1, 2, 3]), khz = r.pick([100, 200, 250, 500, 1000]), gap = r.pick([20, 50, 100, 200]), t = (n + h) * 8000 / khz + gap;
        return { p: { n, h, khz, gap }, q: `A device on SPI at ${khz} kHz needs ${h} header byte${h > 1 ? 's' : ''} and then ${n} data bytes in each operation. It must be deselected for ${gap} µs after each one.`, parts: [
          { q: 'How long does one operation take, including the gap, in microseconds?', marks: 3, ans: { v: t, unit: 'µs' }, hint: 'Every byte takes 8 clocks. SPI adds no other bits.', scheme: [[1, `${n + h} bytes = ${(n + h) * 8} bits`], [1, 'Divided by the clock rate'], [1, 'Gap added']], sol: `${(n + h) * 8} ÷ ${khz} kHz + ${gap} = ${f(t, 1)} µs` },
          { q: 'What is the highest rate for the data, in kilobits per second?', marks: 3, ans: { v: n * 8000 / t }, hint: 'Count only the data bytes on top.', scheme: [[1, `Only ${n * 8} data bits counted`], [1, 'Divided by the full time with the gap'], [1, 'Correct value']], sol: `${n * 8} bits ÷ ${f(t, 1)} µs = ${f(n * 8000 / t, 1)} kbit/s` }] }; },
      check(p) { let t = 0; for (let i = 0; i < 8 * (p.n + p.h); i++) t += 1000 / p.khz; t += p.gap; return [t, 1000 * (8 * p.n / t)]; } },
    ...FIXED.spi,
    card('spi-c1', 'How do you read a byte over SPI?', 'Send a dummy byte. The answer comes in at the same time.'),
    card('spi-c2', 'How is a device chosen on SPI?', 'By its own device select wire, normally active-low. There is no address.'),
    card('spi-c3', 'Two advantages of SPI over I2C?', 'Less overhead, so more data for the same clock. Data goes both ways at once.'),
    card('spi-c4', 'Two disadvantages of SPI?', 'More wires, with one more for each device. No ACK, so a missing device is not noticed.')
  ] };


const KEYS = ['123', '456', '789', '*0#'];
const keypad = {
  id: 'keypad', name: 'Matrix keypad', marks: 4, learn: 35, order: 12,
  lesson: `<p>Keys sit where <b>rows</b> and <b>columns</b> cross, so 12 keys need only 7 pins. One side is driven by outputs. The other side is read by inputs with resistors.</p>` + FIG.keypad + `<table><tr><th></th><th>Pull-up inputs</th><th>Pull-down inputs</th></tr><tr><td>No key</td><td>1</td><td>0</td></tr><tr><td>Drive the tested line</td><td>LOW, others HIGH</td><td>HIGH, others LOW</td></tr><tr><td>Key pressed on that line</td><td>0</td><td>1</td></tr></table><p><b>Rule:</b> an input changes only if a pressed key joins it to a line driven to the <b>opposite</b> level of its resistor.</p><p><b>Scan:</b> drive one line at a time, read all the inputs, then move to the next. The line and the input together name the key.</p><p>The resistors (about 10 kΩ) stop the inputs floating. A keypad is not bus-aware, so it connects through a digital port.</p>`,
  items: [
    { id: 'keypad-ex1', kind: 'example', mins: 6, src: 'new', q: 'Rows are inputs with pull-ups and columns are outputs. C0 is LOW, C1 and C2 are HIGH. What do R0 to R3 read when 4 is pressed? And when 3 is pressed instead?',
      steps: [{ t: 'With no key pressed, the pull-ups make every row 1.' }, { t: '4 joins R1 to C0. C0 is LOW, so R1 reads 0.', hide: true }, { t: 'Answer for 4: 1 0 1 1.', hide: true }, { t: '3 joins R0 to C2. C2 is HIGH, the same as the pull-up, so nothing changes.', hide: true }, { t: 'Answer for 3: 1 1 1 1.' }] },
    { id: 'keypad-g1', kind: 'question', mins: 7, src: 'new',
      gen(r) { const up = r.pick([1, 0]), a = r.int(0, 3), c1 = r.int(0, 2), hit = r.pick([true, true, false]), a2 = hit ? a : (a + r.int(1, 3)) % 4, d = [0, 1, 2, 3].map(i => i === a ? 1 - up : up), v = [0, 1, 2].map(c => hit && c === c1 ? 1 - up : up), k = KEYS[a2][c1], word = up ? 'V<sub>DD</sub>' : 'ground';
        return { p: { up, a, a2, c1 }, q: `A 4 × 3 keypad has keys 1 2 3 / 4 5 6 / 7 8 9 / * 0 #. The rows R0 to R3 are outputs. The columns C0 to C2 are inputs, each with a 10 kΩ resistor to ${word}.`, parts: [
          { q: 'What do C0 C1 C2 read when no key is pressed? Type three digits.', marks: 2, ans: { text: String(up).repeat(3) }, scheme: [[1, 'Correct level'], [1, `The resistors hold them ${up ? 'HIGH' : 'LOW'}`]], sol: String(up).repeat(3) },
          { q: `Now R0 to R3 are driven to ${d.join(' ')} and only the ${k} key is pressed. What do C0 C1 C2 read? Type three digits.`, marks: 3, ans: { text: v.join('') }, hint: `Which row is ${k} in, and what level is that row?`, scheme: [[1, `${k} joins R${a2} to C${c1}`], [1, `R${a2} is ${d[a2] ? 'HIGH' : 'LOW'}`], [1, 'Correct three values']], sol: `${k} joins C${c1} to R${a2}, which is ${d[a2] ? 'HIGH' : 'LOW'}. ${hit ? 'That is the opposite of the resistor, so C' + c1 + ' changes' : 'That is the same as the resistor, so nothing changes'}: ${v.join(' ')}` }] }; },
      check() { return []; } },
    ...FIXED.keypad,
    card('keypad-c1', 'Keypad inputs have pull-ups. How do you test one line?', 'Drive it LOW and the others HIGH. A LOW input shows a pressed key.'),
    card('keypad-c2', 'Keypad inputs have pull-downs. How do you test one line?', 'Drive it HIGH and the others LOW. A HIGH input shows a pressed key.'),
    card('keypad-c3', 'Why do the keypad inputs need resistors?', 'To give them a definite level when no key is pressed, so they do not float.'),
    card('keypad-c4', 'How do you check for any key in one step?', 'Drive every output to the active level. If any input changes, a key is pressed.')
  ] };


const theory = {
  id: 'theory', name: 'Short theory answers', marks: 1, learn: 25, order: 13,
  lesson: `<p>A few marks sometimes go to a short explanation. Learn one or two sentences for each.</p><ul><li><b>Watchdog timer:</b> resets the processor if the software stops restarting it. The superloop restarts it once per pass.</li><li><b>Fault tolerant system:</b> keeps giving the required service when faults are present, possibly at a reduced level. It detects and diagnoses a fault, then masks it, compensates for it or recovers from it.</li><li><b>Fault, error, failure:</b> the cause, its effect inside the system, and the service going wrong.</li><li><b>Controlled failure:</b> the failure was planned for, and the system behaves as its requirements say it should. <b>Uncontrolled:</b> nobody considered it, or the system does not behave as specified.</li><li><b>Pipelining:</b> one instruction is fetched while another is executed, so more finish per second.</li><li><b>Harvard architecture:</b> separate memories and buses for program and data.</li><li><b>Microcontroller:</b> CPU, memory and I/O on one chip. A microprocessor needs them outside.</li></ul>`,
  items: [
    { id: 'theory-ex1', kind: 'example', mins: 4, src: 'new', q: 'Explain controlled and uncontrolled failure, with an example. (3 marks)', steps: [{ t: 'One mark: controlled means that this failure was planned for, and the system behaves as specified for it.' }, { t: 'One mark: uncontrolled means that nobody considered it, or that the system does not behave as specified.', hide: true }, { t: 'One mark: an example. A ticket machine loses its printer. Controlled: it shows an error and refuses payment. Uncontrolled: it takes the money and freezes.', hide: true }] },
    ...FIXED.theory,
    { id: 'theory-2', kind: 'question', mins: 5, src: 'new', q: 'Answer in one or two sentences each.', parts: [
      { q: 'How does a microcontroller differ from a microprocessor?', marks: 2, scheme: [[1, 'A microcontroller has memory and I/O on the same chip'], [1, 'So it needs fewer parts, less power and less money']], sol: 'A microcontroller has the CPU, memory and I/O devices on one chip. The system then needs fewer parts, less power and less money.' },
      { q: 'What is a Harvard architecture, and what does it gain?', marks: 2, scheme: [[1, 'Separate memories and buses for program and data'], [1, 'Both can be used at the same time']], sol: 'Program and data have separate memories and buses, so an instruction and data can be fetched at once.' }] },
    { id: 'theory-3', kind: 'question', mins: 5, src: 'new', q: 'Answer in one or two sentences each.', parts: [
      { q: 'What are a fault, an error and a failure?', marks: 3, scheme: [[1, 'Fault: the cause'], [1, 'Error: its effect inside the system'], [1, 'Failure: the service goes wrong']], sol: 'A fault is the cause, such as a broken sensor wire. An error is the wrong value it creates inside the system. A failure is when the system no longer gives the right service.' },
      { q: 'Why does a branch reduce the gain from pipelining?', marks: 1, scheme: [[1, 'The instruction already fetched has to be thrown away']], sol: 'The next instruction has already been fetched, but the branch goes elsewhere, so it is thrown away.' }] },
    card('theory-c1', 'What does a watchdog timer do?', 'It resets the processor if the software does not restart it in time.'),
    card('theory-c2', 'What is a fault tolerant system?', 'One that keeps giving the required service when faults are present, possibly at a reduced level.'),
    card('theory-c3', 'What does pipelining gain?', 'One instruction is fetched while another is executed, so more finish per second. Each one takes as long as before.'),
    { id: 'theory-4', kind: 'question', mins: 6, src: 'new', q: 'A processor is an 8-bit RISC device with 16-bit addresses.', parts: [
      { q: 'What does each of the three terms mean in practice?', marks: 3, scheme: [[1, '8-bit: it handles 8 bits in one instruction, so bigger numbers take several'], [1, 'RISC: few simple instructions, so simpler hardware but longer programs'], [1, String.raw`16-bit addresses: it can reach \(2^{16}\) = 65536 locations`]], sol: String.raw`It works on 8 bits at a time. Its instructions are few and simple, and most take one instruction cycle. It can reach \(2^{16}\) = 65536 locations.` },
      { q: 'What is the difference between a general-purpose and a single-purpose processor?', marks: 2, scheme: [[1, 'General-purpose: programmable, so flexible, but costs more per unit'], [1, 'Single-purpose: one fixed job in hardware. Cheap per unit, but expensive to design']], sol: 'A general-purpose processor can be programmed for anything. A single-purpose one does one fixed job in hardware. It is cheap in large numbers, but it costs a lot to design.' }] },
    card('theory-c5', 'Clock cycle or instruction cycle?', 'A clock cycle is 1 ÷ clock frequency. An instruction cycle is several clock cycles, 4 on the PIC16.'),
    card('theory-c4', 'Microcontroller or microprocessor?', 'A microcontroller has memory and I/O on the same chip. A microprocessor needs them outside.')
  ] };

StudyTrainer.add({ code: 'EE302', name: 'Embedded systems', exam: '2027-01-08T12:30',  
  skills: [masks, async_, timers, address, i2c, comparator, adc, superloop, interrupts, digital, spi, keypad, theory], papers: [] });
})();
