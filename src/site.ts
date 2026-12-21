// Everything personal lives here. Leave a link as '' to hide it.
export const site = {
  name: 'Farouk Shoucair',
  // The sentence under your name on the home page.
  intro: 'Robotics engineer working on [your focus]. Looking for [type of role] from [date].',
  // Shown in Google results and link previews.
  description: 'Robotics projects by Farouk Shoucair.',

  // The About section: one string per paragraph.
  about: [
    'Write two or three sentences about yourself: what you study or do, and which part of robotics you enjoy most.',
    'Then say what you want to work on next, where you are based and when you can start.',
  ],
  // Leave any of these as '' to hide that row. The photo is src/assets/school.jpg.
  school: {
    name: 'The University of Texas at Dallas',
    photoAlt: 'The University of Texas at Dallas campus',
    degree: '[Your degree]',
    graduation: '[Month and year]',
    gpa: '[Your GPA]',
  },
  skills: [
    { area: 'Languages', items: '[Such as Python, C++]' },
    { area: 'Frameworks', items: '[Such as ROS 2, OpenCV]' },
    { area: 'Embedded', items: '[Such as STM32, ESP32, Arduino]' },
    { area: 'Hardware', items: '[Such as CAD, 3D printing, PCB design]' },
  ],

  email: 'shoucair.farouk@gmail.com',
  github: 'https://github.com/faroukshoucair',
  linkedin: 'https://www.linkedin.com/in/farouk-shoucair-84a678342',
  // Employers look for this first. Put your CV in the public folder, then write its file name here, e.g. 'cv.pdf'.
  cv: '',
};

// Builds links that still work when the site sits in a sub-folder.
export const url = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
