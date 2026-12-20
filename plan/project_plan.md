Project Understanding and Proposed Solution
Mobile Application for Bilateral Nasal Pressure-Based Physiological Monitoring
Respiratory monitoring, sleep-related breathing analysis, heart rate variability and metabolic health profile
Prepared for: Bhide Foundation
Project team: Piyush Kanakdande, Yash Suryawanshi, Prashant Suthar, Suprita Dharankar
Date: 11 December 2026
Document type: Project understanding and proposed solution (not a final technical specification)

Contents

1. Project overview
2. Our understanding of the project
3. How the proposed system will work
4. Proposed application features
5. What the user will get from the application
6. Proposed application architecture
7. Development approach
8. Information and dependencies required from the client
9. Scope and limitations
10. Expected project outcome
    Appendix A. Glossary of key terms
11. Project overview
    The aim is to turn raw nasal sensor readings into information that users can understand and act on.
    The client has already built a sensor that measures pressure changes in the left and right nostrils separately. Because each side is recorded on its own, the sensor gives a detailed view of how a person breathes through the nose, including any differences between the two sides.
    Raw pressure data is hard to read, though. Nobody can look at a stream of numbers and tell whether their breathing was regular, whether airflow dropped during the night, or how today compares with last week.
    We propose a mobile application that connects to the sensor, collects its readings, analyses breathing patterns and shows the results as plain summaries, visual indicators and historical reports.
    The overall vision
    From
    To
    Separate left and right pressure signals
    A live, easy-to-read breathing view for each nostril
    Hours of overnight recordings
    A short overnight summary with a timeline of notable breathing events
    Isolated readings on different days
    Daily, weekly and monthly trends the user can compare
    Data from different sources (sensor, heart rate device, lab reports)
    One combined health profile in a single app

What makes this project different
Most consumer breathing devices record airflow as one combined signal. The client's sensor measures each nostril independently. That makes it possible to see the nasal cycle (the natural shift of airflow back and forth between the nostrils) and to compare the two sides. The application will make this visible to the user. 2. Our understanding of the project
The project covers three related areas. Each one depends on different inputs, and that shaped how we designed the solution.
2.1 Sleep and sleep apnea analysis
Sleep apnea is a condition in which breathing repeatedly becomes very shallow or stops for short periods during sleep. The nasal sensor tracks breathing continuously, so it is well suited to watching breathing overnight. The application will:
Monitor breathing patterns through the night.
Pick up possible drops or pauses in nasal airflow.
Flag unusual breathing patterns that keep repeating.
Give a clear overnight breathing summary.
Point out possible sleep-related concerns that the user may want to raise with a healthcare professional.
2.2 Heart rate variability (HRV) analysis
HRV is the natural variation in time between one heartbeat and the next. A healthy heart does not keep perfect metronome time. Small variations are normal, and they usually say something about how well the body is adapting and recovering.
HRV is widely used as a marker of autonomic nervous system activity. This is the part of the nervous system that runs automatic functions such as heart rate, digestion and the balance between "rest" and "alert" states.
People commonly use it to follow recovery, stress load and fitness over time.
Breathing has a direct effect on heart rhythm, so the nasal sensor adds useful context. For example, it can show whether a change in HRV happened during slower or faster breathing.
Required input. HRV is calculated from the exact timing of heartbeats, so it needs a separate compatible ECG or PPG device, such as a chest strap or a validated wearable. The nasal sensor does not measure heartbeats.
2.3 Insulin resistance and metabolic health
Insulin resistance means the body's cells respond less well to insulin, the hormone that moves sugar from the blood into the cells. Over time it can push blood sugar up, and it is associated with type 2 diabetes and other metabolic conditions.
Studies have reported links between sleep-disordered breathing and poorer metabolic health. That is why the project looks at the two together.
A common way to estimate insulin resistance is HOMA-IR, which is calculated from fasting glucose and fasting insulin values taken from a lab blood test.
The application will let users enter and store lab values, calculate HOMA-IR, and show the trend over time next to sleep and breathing data.
Important. Nasal pressure cannot detect insulin resistance. Every metabolic result in the application will come from lab values entered by the user or a clinician. 3. How the proposed system will work
From connecting the sensor to viewing a report, the process has eight steps.
Diagram 2. End-to-end process flow

Step
Stage
What happens
1
Connect
The user connects the existing nasal sensor to the app.
2
Sense
The sensor sends separate pressure readings for the left and right nostrils.
3
Record
The app receives the readings and stores them with accurate timestamps.
4
Check and clean
The system checks signal quality (a loose fit or a dropped signal, for example) and prepares the data for analysis.
5
Identify
The app finds individual breathing cycles and works out features such as breathing rate, timing and left/right balance.
6
Combine
If ECG/PPG heartbeat data or lab results are available, they are added alongside the breathing data.
7
Analyse
The respiratory, sleep, HRV and metabolic modules produce summaries and indicators.
8
View
The user sees results, reports and past trends on the dashboard.

4. Proposed application features
   Each feature is described by what the user will see and do. There are seven modules.
   A. Home dashboard
   One screen that shows the user's current status and latest results.
   Overview of the application
   Sensor connection status
   Details of the latest recording
   Respiratory summary
   Sleep summary
   HRV summary (if a compatible cardiac device is connected)
   Metabolic profile (if lab data is available)
   Notifications and important observations
   B. Live sensor monitoring
   A live view of breathing while the sensor is being worn.
   Left nostril pressure waveform
   Right nostril pressure waveform
   Live breathing visualisation
   Breathing rate
   Recording duration
   Sensor connection and signal quality
   Start, pause and stop recording
   C. Respiratory health analysis
   A closer look at how the user breathes and how that changes over time.
   Breathing rate
   Inhalation and exhalation duration
   Breathing regularity
   Left and right nostril pressure comparison
   Nasal cycle analysis
   Possible airflow reduction indicators
   Historical breathing trends
   D. Sleep analysis
   An overnight summary focused on how the user breathes during sleep.
   Overnight recording summary
   Total valid recording time
   Breathing patterns during sleep
   Possible airflow interruptions
   Timeline of respiratory events
   Night-to-night comparisons
   Sleep-related observations
   Note. Nasal pressure on its own cannot reliably tell sleep stages (REM, deep, light) apart. The application will report on breathing during sleep and will not attempt sleep staging.
   E. HRV and relaxation insights
   Heart rhythm data from a compatible cardiac device, shown together with breathing.
   HRV values from compatible ECG/PPG devices
   Mean heart rate
   RMSSD and SDNN (standard HRV measures) when recording quality allows
   Breathing patterns shown next to HRV
   Historical HRV trends
   Breathing-based relaxation indicators
   Note. Relaxation indicators based on breathing are estimates. They will always be labelled separately from real HRV measurements, which need ECG/PPG data.
   F. Metabolic health profile
   Lab-based metabolic results stored and tracked in one place.
   Fasting glucose entry
   Fasting insulin entry
   HOMA-IR calculation
   HbA1c, where available
   Historical lab trends
   Sleep patterns viewed next to metabolic indicators (for research use)
   G. Reports and history
   A full record of past sessions, with summaries that can be shared.
   Daily and weekly summaries
   Monthly trends
   Past recording history
   Sleep reports
   Respiratory reports
   HRV reports, when supported
   Metabolic reports based on lab data
   Exportable reports (PDF, for example) to share with a professional
5. What the user will get from the application
   This section lists what the user will see in each module and why it is useful to them.
   Application module
   Information displayed
   User benefit
   Respiratory monitoring
   Breathing rate, inhalation and exhalation timing, breathing regularity
   Understand everyday breathing habits and spot changes early
   Nasal cycle monitoring
   Left vs right nostril airflow balance and how it shifts over time
   A two-sided view of nasal breathing that single-channel devices cannot give
   Sleep analysis
   Overnight summary, possible airflow reductions, event timeline, night-to-night comparison
   Find nights with unusual breathing and have clear information to bring to a professional
   HRV monitoring
   HRV (RMSSD, SDNN), mean heart rate and trends, when a cardiac device is connected
   Follow recovery and stress load over time, with breathing data alongside
   Relaxation insights
   Breathing-based relaxation estimates, clearly labelled as estimates
   See how slow, calm breathing sessions change breathing patterns
   Metabolic health profile
   Entered lab values, HOMA-IR, HbA1c, historical trends
   Keep metabolic results together and compare them with sleep data
   Health history and reports
   Daily, weekly and monthly summaries; exportable reports
   Track progress and share organised information with a clinician or researcher

Examples of outputs the user will see
These sample outputs are for illustration only and are not real patient results. The values are made up. Final wording and thresholds will be agreed and validated.
Output
Sample display
How the user reads it
Breathing rate
14 breaths per minute
Within the typical resting range for adults
Left / right airflow comparison
Left 58%, Right 42%
Most breathing went through the left nostril during this period
Breathing regularity
Regular (steady for 92% of the session)
Only a few irregular breaths were seen
Possible airflow reduction events
6 flagged overnight (see timeline)
Moments worth a closer look; not a diagnosis
HRV trend (with cardiac device)
RMSSD 42 ms (38 ms last week)
A higher value often points to better recovery
HOMA-IR (from lab inputs)
2.1 (glucose 95 mg/dL, insulin 9 µIU/mL)
Calculated from lab values; a clinician interprets it
Weekly comparison
Average 14.2 vs 14.8 breaths/min
Breathing was a little slower this week

6. Proposed application architecture
   We propose a layered design. Each layer has a clear job, and new sensors or analysis modules can be added later without rebuilding the app.
   Diagram 3. Proposed application architecture with optional integrations
   Layer
   Responsibility
   Existing bilateral nasal sensor
   The client's hardware. It measures left and right nostril pressure separately.
   Mobile app connectivity
   Pairs the app with the sensor, keeps the link stable and shows connection status.
   Data collection and recording
   Receives readings and saves every session with accurate timestamps.
   Signal processing and quality checking
   Cuts noise, detects gaps or a poor fit, and marks which data is good enough to analyse.
   Physiological analysis
   Runs the respiratory, sleep, HRV and metabolic modules. Each one uses only the inputs it needs.
   Results and reports
   Turns the analysis into plain-language summaries, trends and exportable reports.
   User dashboard
   Shows results and history in a way that is quick to read.

Optional integrations
Integration
Purpose
ECG / PPG device
Provides the heartbeat timing needed to calculate HRV.
Pulse oximeter
Adds blood oxygen (SpO2) to make the sleep analysis stronger.
Respiratory effort sensors
Chest and abdomen sensors that help classify sleep breathing events more accurately.
Laboratory reports
Glucose, insulin and HbA1c values for the metabolic health profile.
Secure backend (optional)
Cloud storage, sync and central reporting, if needed.

7. Development approach
   We plan to build the application in seven phases. Each phase ends with something working that the client can review before the next phase starts.
   Diagram 4. Development phases and key outcomes

Phase
Focus
Key outcome / deliverable
1
Understanding and integrating the existing sensor
The communication method is confirmed and the sensor connects to the app reliably
2
Live monitoring and data recording
Live left/right waveforms, start/pause/stop controls and securely saved sessions
3
Respiratory analysis
Breathing rate, timing, regularity, left-right comparison and nasal cycle views
4
Sleep analysis and candidate event detection
Overnight summary, possible airflow reduction events and an event timeline
5
HRV and metabolic integration, where the inputs are available
HRV module for compatible ECG/PPG devices; lab value entry and HOMA-IR calculation
6
Dashboards, reports, history and notifications
Home dashboard, historical trends, exportable reports and notifications
7
Testing, validation and final delivery
Tested app, a validation summary against reference recordings, and final handover

How we will work
The client reviews every phase. You see working results and sign them off before we move on.
We check before we claim. Analysis outputs are compared against reference recordings before the app shows them as results.
The design is modular. Each analysis module can be switched on, improved or replaced on its own. 8. Information and dependencies required from the client
We need the client to confirm the items below. They are dependencies, not confirmed features, and they directly affect what we can deliver and when.

#

Item to confirm
Why it matters
Status
1
Sensor communication method (Bluetooth, Wi-Fi, USB or other)
Decides how the app connects to the sensor and receives its data
To be confirmed
2
Sensor technical specifications
Defines what the app can read and display reliably
To be confirmed
3
Sampling frequency and pressure units
Needed to read the data correctly and calculate breathing features
To be confirmed
4
Calibration information
Keeps readings consistent and comparable from one session to the next
To be confirmed
5
Existing sensor software or SDK, if there is one
Could speed up integration a lot
To be confirmed
6
Mobile platform (Android, iOS or both)
Affects how we build the app and how much testing is needed
To be confirmed
7
Availability of ECG/PPG devices
Needed for the HRV module
To be confirmed
8
Availability of SpO2 and respiratory effort sensors
Makes the sleep analysis stronger
To be confirmed
9
Availability of lab data
Needed for the metabolic health profile
To be confirmed
10
Existing research datasets or reference recordings
Needed to test and validate the analysis results
To be confirmed
11
Intended product category: wellness app, research prototype or clinically validated medical product
Affects regulatory requirements, how results are worded and how much validation is needed
To be confirmed

Why item 11 matters most
A wellness app or a research prototype can show observations and trends. A clinically validated medical product that supports diagnosis needs formal clinical studies and regulatory approval. If we know the category early, we can design, word and validate the app correctly from the start. 9. Scope and limitations
Clear limits keep the results reliable and scientifically sound. The breakdown below shows which capabilities come from the existing sensor and which need other inputs.
Diagram 5. What each capability depends on

Category
What it covers
Measured by the nasal sensor
Pressure changes in the left and right nostrils over time
Calculated from its readings
Breathing rate, inhalation and exhalation timing, regularity, left-right balance, nasal cycle, possible airflow reductions
Needs additional devices
HRV (ECG/PPG), oxygen saturation (pulse oximeter), stronger sleep event classification (respiratory effort sensors)
Needs lab data
HOMA-IR, HbA1c and other metabolic indicators
Needs clinical validation
Any diagnostic statement, sleep apnea diagnosis, clinical sleep staging or use as a medical device

Points to keep expectations accurate

#

Limitation
How the application handles it
1
Nasal pressure gives a breathing waveform, but that is not the same as calibrated airflow.
Unless calibration is confirmed, results are shown as breathing patterns and relative changes, not absolute airflow volumes.
2
Nasal pressure alone cannot diagnose sleep apnea.
Events are labelled "possible airflow reductions" for a professional to assess.
3
Measuring oxygen saturation needs an SpO2 sensor.
SpO2 appears only when a pulse oximeter is connected.
4
Reliable clinical sleep staging needs extra sleep monitoring signals.
The app reports on breathing during sleep and does not present sleep stages as clinical results.
5
HRV needs ECG or PPG heartbeat data.
HRV appears only when a compatible cardiac device is connected.
6
Insulin resistance needs lab results or validated metabolic measurements.
Metabolic results are calculated only from lab values that have been entered.
7
Relaxation or stress indicators are estimates. They do not directly measure mental state.
They are always labelled as estimates and kept apart from measured values.

10. Expected project outcome
    The final deliverable is a mobile application that connects to the existing bilateral nasal sensor and monitors breathing in real time. It analyses breathing patterns, supports sleep-related airflow analysis, brings in cardiac and lab data when they are available, and presents health summaries and historical reports in plain language.
    What the client receives
    A working mobile app connected to the client's existing sensor.
    Live monitoring of left and right nostril breathing, with recording controls.
    Respiratory and sleep analysis with clear summaries, event timelines and trends.
    HRV and metabolic modules that switch on when the required devices or lab data are available.
    Dashboards, history and exportable reports written in plain language.
    A validation summary showing how the results were checked against reference recordings.
    Room to grow
    The architecture is modular. New sensors, such as an extra wearable, or new types of analysis can be added as separate modules without redesigning the app. This protects the client's investment and lets the product change as research, user needs or regulatory goals change.
    Summary
    We understand the project and have a phased plan for building it. We have also worked out which capabilities the existing sensor can support on its own and which need extra devices, lab data or clinical validation. The next step is to confirm the open items in Section 8 with you and move on to the next stage.
    Appendix A. Glossary of key terms
    Term
    Plain-language meaning
    Bilateral nasal sensor
    A sensor that measures the left and right nostrils separately.
    Nasal cycle
    The natural, gradual shift in airflow between the left and right nostrils over the day and night.
    Sleep apnea
    A condition in which breathing repeatedly becomes very shallow or stops for short periods during sleep.
    Airflow reduction event
    A period when the nasal breathing signal drops noticeably. It is flagged for review and is not a diagnosis.
    HRV (heart rate variability)
    The natural variation in time between heartbeats, often used to follow recovery and stress.
    RMSSD / SDNN
    Two standard ways of expressing HRV as a number.
    ECG / PPG
    Two ways of detecting heartbeats. ECG uses electrical signals (a chest strap, for example) and PPG uses light (a smartwatch, for example).
    SpO2
    The percentage of oxygen in the blood, measured with a pulse oximeter.
    Autonomic nervous system
    The part of the nervous system that controls automatic body functions such as heart rate and breathing.
    Insulin resistance
    When the body's cells respond less well to insulin, which makes blood sugar harder to control.
    HOMA-IR
    A score that estimates insulin resistance, calculated from fasting glucose and fasting insulin lab values.
    HbA1c
    A blood test that reflects average blood sugar over roughly the past three months.
    SDK
    A software toolkit that hardware makers sometimes provide so apps can communicate with their device.
