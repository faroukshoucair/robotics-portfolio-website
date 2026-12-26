// Everything personal lives here. Leave a link as '' to hide it.
export const site = {
  name: 'Farouk Shoucair',
  // The sentence under your name on the home page.
  intro: "Junior Computer Engineering student at UT Dallas building robots and the software that runs them. Looking for a summer 2027 internship in embedded software, robotics or AI.",
  // Shown in Google results and link previews.
  description: 'Robotics projects by Farouk Shoucair.',

  // The About section: one string per paragraph.
  about: [
  "I'm a junior Computer Engineering student at The University of Texas at Dallas, graduating in 2028. I like working where software meets hardware, and I'm especially interested in embodied AI: robots that can sense, learn and act in the physical world.",
  "Most recently, I built a 5-degree-of-freedom robotic hand that mirrors my own hand movements, using MediaPipe hand tracking and an Arduino Uno driving five servos. I also worked on a TurtleBot navigation project in simulation with ROS 2 and Gazebo, where I wrote the node that monitors the robot's speed from odometry data and checks it stays within a set limit. I'm currently training a simulated humanoid to keep walking when a leg motor weakens or fails.",
  "Next semester, I'm joining a Texas Instruments-funded lab to research WiFi sensing. I'm looking for a summer 2027 internship in embedded, robotics or AI software.",
],
  // Leave a row as '' to hide it, or honors as [] to hide that list.
  // Each photo is a picture in src/assets named after `photo`, such as collin.png.
  schools: [
    {
      photo: 'school',
      name: 'The University of Texas at Dallas',
      photoAlt: 'The University of Texas at Dallas logo image',
      degree: 'Computer Engineering',
      graduation: 'December 2028',
      gpa: '4.0',
      coursework: 'Data Structures & Algorithms, Circuit Analysis, Linear Algebra',
      honors: [
        "Dean's List (Spring 2026)",
        'Level 1 Comet Transfer Scholarship',
        'PTK Transfer Scholarship',
      ],
    },
    {
      photo: 'collin',
      name: 'Collin College',
      photoAlt: 'Collin College',
      degree: 'Associate of Science',
      graduation: 'December 2025',
      gpa: '4.0',
      coursework: '',
      honors: [
        "President's List (Spring 2024, Fall 2024, Spring 2025)",
        'Phi Theta Kappa Honor Society',
      ],
    },
  ],
  // Icons to choose from: code, robot, chip, tools.
  skills: [
  { icon: 'code', area: 'Languages', items: 'Python, C++, Java, JavaScript, HTML/CSS' },
  { icon: 'robot', area: 'Robotics & AI', items: 'ROS 2, Gazebo, MediaPipe, OpenCV' },
  { icon: 'chip', area: 'Hardware', items: 'Arduino, ESP32, servo motors' },
  { icon: 'tools', area: 'Developer Tools', items: 'Git, Linux, MATLAB, VS Code' },
],

  email: 'shoucair.farouk@gmail.com',
  github: 'https://github.com/faroukshoucair',
  linkedin: 'https://www.linkedin.com/in/farouk-shoucair-84a678342',
  // The PDF's file name in the public folder.
  resume: 'Farouk-Shoucair-Resume.pdf',
};

// Builds links that still work when the site sits in a sub-folder.
export const url = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
