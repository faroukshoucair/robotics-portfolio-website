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
  skills: [
    { area: 'Mechanical', items: 'Your CAD tools, 3D printing, machining' },
    { area: 'Electronics', items: 'Microcontrollers, PCB design, motor control' },
    { area: 'Software', items: 'Languages, ROS 2, simulation, vision' },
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
