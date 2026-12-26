
const projects = [
  {
    name: 'StaySphere',
    type: 'Featured · Full-stack property platform',
    description:
      'A property discovery and booking platform with search, listing management and role-based administration. Property creation is restricted to Admin/Super Admin.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    image: '/images/projects/staysphere.png',
    featured: 'primary',
    liveUrl: 'https://staysphere-x12r.onrender.com',
    githubUrl: 'https://github.com/sekh-sahil/StaySphere'
  },
  {
    name: "Bru's AI Voice Assistant",
    type: 'Featured · Python desktop assistant',
    description:
      'A desktop voice assistant built with Python, a web-based GUI and speech output. The assistant can display responses in its GUI and speak them aloud.',
    technologies: ['Python', 'PyWebView', 'WebSocket', 'Text-to-Speech'],
    image: '/images/projects/brus-ai.png',
    featured: true
  },
  {
    name: 'OmniNova',
    type: 'E-commerce & inventory platform',
    description:
      'A modern commerce experience with product discovery and shopping flows.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: '/images/projects/omninova.png',
    liveUrl: 'https://omni-nova-e-commerce.vercel.app/'
  },
  {
    name: 'Network Intrusion Detection System',
    type: 'Machine learning & cybersecurity',
    description:
      'A network traffic classification workflow using CICIDS2017 data to distinguish benign and malicious activity with a Random Forest model.',
    technologies: ['Python', 'Random Forest', 'DuckDB', 'Pandas'],
    image: '/images/projects/intrusion-detection.png'
  },
  {
    name: 'Geo-Spatial AI Research',
    type: 'Remote sensing & urban analysis',
    description:
      'Research workflow exploring built-up land-use patterns and urban heat indicators using Sentinel-2 and Dynamic World imagery.',
    technologies: ['Google Earth Engine', 'Sentinel-2', 'Dynamic World'],
    image: '/images/projects/geoheat.png'
  },
  {
    name: 'Taskora',
    type: 'Mini Project',
    description:
      'A productivity and task-management application. Explore the deployed project.',
    technologies: ['MERN', 'JavaScript'],
    image: '/images/projects/taskora.png',
    liveUrl: 'https://taskora-roan.vercel.app',
    mini: true
  },
  {
    name: 'IdeaNest',
    type: 'Mini Project',
    description:
      'An idea-organising project. Explore the deployed application.',
    technologies: ['React', 'JavaScript'],
    image: '/images/projects/ideanest.png',
    liveUrl: 'https://hackathon-ideanest.onrender.com',
    mini: true
  }
];

export default projects;
