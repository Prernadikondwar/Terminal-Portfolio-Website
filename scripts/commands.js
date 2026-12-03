var youtube = ""; // removed per request
var github = "https://github.com/Prernadikondwar";
var linkedin = "https://www.linkedin.com/in/prerna-dikondwar-73924724a/";
var email = "mailto:prernamca21@gmail.com";
var tryhackme = ""; // removed per request

var help = [
  "<br>",
  '<span class="command">normal</span>             The "normal" version of the website',
  '<span class="command">aboutme</span>            Who am I?',
  '<span class="command">experience</span>         View my creative work experience',
  '<span class="command">certifications</span>     Display my professional credentials',
  '<span class="command">education</span>          See where and what I study',
  '<span class="command">skills</span>             View my design and technical skills',
  '<span class="command">resume</span>             View my design portfolio PDF',
  '<span class="command">projects</span>           View my design projects',
  '<span class="command">demo</span>               Watch my Figma demo',
  '<span class="command">contact</span>            View my socials',
  '<span class="command">clear</span>              Clear terminal',
  "<br>",
];

var aboutme = [
  "<br>",
  "Hello, I'm <span class='white-glow'>Prerna Rajkumar Dikondwar</span>! 👋",
  "<br>",
  "<span class='white-glow'>My focus areas are:</span>",
  "  │  UI/UX Design",
  "  ├─ Visual and Graphic Design",
  "  └─ Front-End Development",
  "<br>",
  "<span class='white-glow'>About me:</span>",
  "  │",
  "  ├─ I am an MCA student and aspiring UI/UX designer",
  "  ├─ with hands-on experience in Figma, Canva, and front-end development.",
  "  │",
  "  ├─ I create social media designs, visual concepts, wireframes,",
  "  ├─ user flows, and interfaces with a focus on layout, typography,",
  "  ├─ color, usability, and accessibility.",
  "  │",
  "  ├─ I enjoy transforming ideas into clear, memorable, and purposeful designs.",
  "  │",
  "  └─ Contact me at <a href='mailto:prernamca21@gmail.com'><span class='green-glow'>'prernamca21@gmail.com'</span></a>.",
  "<br>",
];

var experience = [
  "<br>",
  "My creative experience 🎨",
  "<br>",
  "<span class='white-glow'>Figma Designer Assistant | Freelance</span>",
  "  ├─ Assisted a freelancer in creating Instagram posts and social media designs using Figma.",
  "  │  Worked on visual layouts, text placement, color combinations, and design elements to create attractive posts.",
  "  └─ Gained hands-on experience in interface design, visual composition, and creative communication.",
  "<br>",
];

var education = [
  "<br>",
  "My educational journey 🎓",
  "<br>",
  "<span class='white-glow'>Bharati Vidyapeeth Institute of Management and Information Technology</span>",
  "  ├─ Master of Computer Applications (MCA) | 2025 - 2027",
  "<br>",
  "<span class='white-glow'>Nagpur University</span>",
  "  ├─ Bachelor of Computer Application (BCA) | 2021 - 2024 | CGPA: 8.00",
  "<br>",
  "<span class='white-glow'>Maharashtra State Board</span>",
  "  └─ Higher Secondary (Science) | 2020 - 2021 | Percentage: 82.33%",
  "<br>",
  "<span class='white-glow'>Central Board of Secondary Education</span>",
  "  └─ Secondary School | 2018 - 2019 | CGPA: 7.5",
  "<br>",
];

var certifications = [
  "<br>",
  "My learning milestones 🏆",
  "<br>",
  "<span class='white-glow'>NPTEL - Cloud Computing</span>",
  "  └─ June 2026",
  "<br>",
  "<span class='white-glow'>Watch Your Health - UI/UX and Digital Marketing Workshop</span>",
  "  └─ One-week workshop",
  "<br>",
  "<span class='white-glow'>Cognizant - Artificial Intelligence Virtual Experience Program</span>",
  "  └─ January 2023",
  "<br>",
  "<span class='white-glow'>Open Weaver - Introduction to Programming Using HTML and CSS</span>",
  "  └─ April 2023",
  "<br>",
];

var social = [
  "<br>",
  "Write me:",
  "  │",
    '  ├─ <span class="white-glow">email</span>           <a href="' +
      email +
    '" target="_blank">prernamca21@gmail.com' +
      "</a>",
  '  ├─ <span class="white-glow">linkedin</span>        <a href="' +
    linkedin +
  '" target="_blank">linkedin.com/in/prerna-dikondwar-73924724a' +
    "</a>",
  '  ├─ <span class="white-glow">github</span>          <a href="' +
    github +
  '" target="_blank">github.com/Prernadikondwar' +
    "</a>",
  "<br>",
];

var projects = [
  "<br>",
  "<span class='white-glow'>Figma Designs</span>",
  "  ├─ A collection of UI/UX designs focused on visual hierarchy, layouts, typography, and user experience.",
  "  └─ <i>Figma, visual design, wireframing</i>",
  "<br>",
  "<span class='white-glow'>BVIMIT Placement Brochure</span>",
  "  ├─ Designed a clear and visually organized placement brochure for college students.",
  "  └─ <i>Figma, editorial layout, visual communication</i>",
  "<br>",
  "<span class='white-glow'>Ambulance Booking System</span>",
  "  ├─ Designed a clear emergency-response interface prioritizing speed, trust, and accessibility during critical moments.",
  "  │  Created user flows for patients and drivers with GPS-based ambulance assignment and OTP verification.",
  "  └─ <i> UX design, React, Flask, interface prototyping</i>",
  "<br>",
  "<span class='white-glow'>Rural Health Connect</span>",
  "  ├─ Designed a three-portal healthcare experience for patients, PHC hubs, and doctors for a 24-hour hackathon challenge.",
  "  │  Prioritized simplicity and accessibility for rural users through thoughtful information architecture and interface design.",
  "  └─ <i> Healthcare UX, interface design, prototype design</i>",
  "<br>",
];

var skills = [
  "<br>",
  "<span class='white-glow'>Design and Prototyping</span>",
  "  └─ Figma, Canva, wireframing, prototyping, visual design, typography, color, responsive/mobile-first design",
  "<br>",
  "<span class='white-glow'>UX Methods</span>",
  "  └─ User flows, persona-based design, information architecture, usability principles, accessibility basics",
  "<br>",
  "<span class='white-glow'>Front-End</span>",
  "  └─ React.js, Tailwind CSS, HTML, CSS, REST APIs",
  "<br>",
  "<span class='white-glow'>Programming and Databases</span>",
  "  └─ Java, Python, SQL, PostgreSQL, OOP, Data Structures and Algorithms",
  "<br>",
];

var banner = [
  `<h1 class="index">Prerna Rajkumar Dikondwar</h1>`,

  '<span class="color2">Welcome to my UI/UX design portfolio.</span>',
  '<span class="color2">To get a list of available commands, type</span> <span class="command">\'help\'</span><span class="color2">.</span>',
  '<span class="color2">To visit the \'normal\' version of this website, type</span> <span class="command">\'normal\'</span><span class="color2">.</span>',
  "<br>",
];

