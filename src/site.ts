// Everything personal lives here. Leave a link as '' to hide it.
export const site = {
  name: 'Your Name',
  // The sentence under your name on the home page.
  intro: 'Robotics engineer working on [your focus]. Looking for [type of role] from [date].',
  // Shown in Google results and link previews.
  description: 'Robotics projects by Your Name.',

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

  email: 'you@example.com',
  github: 'https://github.com/your-username',
  linkedin: '',
  youtube: '',
  // Employers look for this first. Put your CV in the public folder, then write its file name here, e.g. 'cv.pdf'.
  cv: '',
};

// Builds links that still work when the site sits in a sub-folder.
export const url = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
