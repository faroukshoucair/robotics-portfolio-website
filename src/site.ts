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
  "Most recently, I built a 5-degree-of-freedom robotic hand that mirrors my own hand movements, using MediaPipe hand tracking and an Arduino Uno driving five servos. I also worked on a TurtleBot that navigates to a goal in simulation with ROS2 and Gazebo, where I wrote the node that monitors the robot's speed from odometry data and checks it stays within a set limit.",
  "Next semester, I'm joining a Texas Instruments-funded lab to research WiFi sensing. I'm looking for a summer 2027 internship in embedded, robotics or AI software.",
],
  // Leave any of these as '' to hide that row. The photo is src/assets/school.jpg.
  school: {
    name: 'The University of Texas at Dallas',
    photoAlt: 'The University of Texas at Dallas logo image',
    degree: 'Computer Engineering',
    graduation: 'December 2028',
    gpa: '4.0',
    coursework: 'Data Structures & Algorithms, Digital Systems, Linear Algebra',
    // One line each. Leave the list empty, [], to hide this section.
    honors: [
      "Dean's List (Spring 2026)",
      'Level 1 Comet Transfer Scholarship',
      'PTK Transfer Scholarship',
    ],
  },
  // Shown in small below your main school. Leave the name as '' to hide it.
  previousSchool: {
    name: 'Collin College',
    details: 'Associate of Science, 2025. GPA: 4.0',
    honors: "Phi Theta Kappa Honor Society, President's List (three semesters)",
  },
  skills: [
  { area: 'Languages', items: 'Python, C++, Java, JavaScript, HTML/CSS' },
  { area: 'Robotics & AI', items: 'ROS 2, Gazebo, MediaPipe, OpenCV' },
  { area: 'Hardware', items: 'Arduino, ESP32, servo motors' },
  { area: 'Developer Tools', items: 'Git, Linux, MATLAB, VS Code' },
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
