/**
 * CV CONTENT
 * ----------
 * Edit this file when adding an education entry, project, publication, link,
 * skill, award, or news item. app.js converts this data into HTML.
 *
 * Common link format:
 * links: [
 *   { label: "Paper", url: "https://..." },
 *   { label: "Video", url: "https://..." },
 *   { label: "Code",  url: "https://..." }
 * ]
 */
window.cvData = {
  announcement: {
    label: "NEW",
    text: "IJCAS paper accepted; KOROS 1218:2026 standard established.",
    tab: "highlights"
  },

  highlights: {
    kicker: "START HERE",
    title: "Research at a glance",
    introParagraphs: [
      "I work on learning-based force control for robots, with a focus on stable and accurate interaction under uncertain contact conditions.",
      "My research connects robot control dynamics with physical human–robot interaction. I am currently extending this work to polishing skill transfer through force-aware imitation learning."
    ],
    intro: "My research focuses on learning-based force control that accounts for the dynamic characteristics of robot control systems. I develop algorithms that adapt robot interaction behavior to achieve stable and accurate force tracking under uncertain contact conditions. Building on this foundation, I investigate physical human–robot interaction and am currently collaborating on transferring human polishing skills to robots through imitation learning integrated with force control.",

    // Add a YouTube or other video URL here when it is ready.
    featuredVideo: {
      label: "FEATURED RESEARCH VIDEO",
      title: "IJCAS 2026 · Measurement-Conditioned Admittance Control",
      description: "Weighted multi-channel filtering for physical human–robot interaction",
      url: "https://www.youtube.com/watch?v=02RSvtKkkVw",
      buttonLabel: "Watch video"
    },

    focusCards: [
      {
        label: "ONGOING RESEARCH",
        title: "Polishing Skill Transfer",
        description: "Ongoing collaboration combining imitation learning with adaptive force control.",
        links: [{ label: "Explore", tab: "research" }]
      },
      {
        label: "CURRENT FOCUS",
        title: "RAIM-Force",
        description: "Reinforcement learning for force control informed by robot control dynamics.",
        links: [{ label: "Explore", tab: "research" }]
      },
      {
        label: "RESEARCH VISIT",
        title: "NIST · USA",
        description: "Visiting Researcher, Jun.–Oct. 2025.",
        links: []
      }
    ],

    // Copy one object below to add a new notification.
    news: [
      { date: "2026", title: "KOROS 1218:2026 established: test methods for tool orientation alignment and contact force control performance of robotic systems", tab: "standards" },
      { date: "2026.10", title: "Measurement-conditioned variable admittance control paper accepted to IJCAS on October 23", tab: "publications" },
      { date: "2026", title: "Presented RL-based adaptive admittance control research at UR2026" },
      { date: "2026", title: "Excellent Paper Award" },
      { date: "2026", title: "Adaptive admittance-control paper published in Electronics" },
      { date: "2025", title: "Visiting force-control researcher at NIST" }
    ]
  },

  education: {
    kicker: "ACADEMIC BACKGROUND",
    title: "Education",
    items: [
      {
        period: "2021–2027 (Expected)",
        title: "Ph.D. in Mechanical Engineering",
        organization: "Sungkyunkwan University",
        description: "Learning-based force control informed by robot control dynamics, with applications to physical HRI and polishing skill transfer.",
        logo: "assets/organizations/skku-symbol.png",
        logoPadded: true,
        logoAlt: "Sungkyunkwan University",
        logoUrl: "https://www.skku.edu/eng/",
        links: [{ label: "Lab", url: "https://mecha.skku.ac.kr/roboticsinnovatory/" }]
      },
      {
        period: "2019–2020",
        title: "M.S. in Mechanical Engineering",
        organization: "Gwangju Institute of Science and Technology",
        description: "Thesis: Tool-path generation for compliant lapping wheels.",
        logo: "assets/organizations/gist-logo.png?v=2",
        logoAlt: "Gwangju Institute of Science and Technology",
        logoUrl: "https://www.gist.ac.kr/en/",
        links: []
      },
      {
        period: "Graduated 2019",
        title: "B.S. in Mechanical Engineering",
        organization: "Chungnam National University",
        description: "",
        logo: "assets/organizations/cnu-symbol.png",
        logoAlt: "Chungnam National University",
        logoUrl: "https://plus.cnu.ac.kr/html/en/",
        links: []
      }
    ]
  },

  experience: {
    kicker: "RESEARCH JOURNEY",
    title: "Experience",
    items: [
      {
        period: "Dec. 2020–Present",
        title: "Graduate Research Assistant",
        organization: "Robotics Innovatory · Sungkyunkwan University",
        description: "Developed RAIM-Force for reinforcement-learning-based adaptive force control. Research also covers stable physical human–robot interaction; current collaboration extends this work to polishing skill transfer through imitation learning integrated with force control.",
        logo: "assets/organizations/skku-symbol.png",
        logoPadded: true,
        logoAlt: "Sungkyunkwan University",
        logoUrl: "https://mecha.skku.ac.kr/roboticsinnovatory/",
        links: []
      },
      {
        period: "Jun.–Oct. 2025",
        title: "Visiting Researcher",
        organization: "Manipulation and Mobility Systems Group · NIST",
        description: "Implemented admittance control on a KUKA iiwa for physical human–robot interaction and hand-guiding. Investigated force-control adaptation and performance evaluation across environments with varying stiffness.",
        logo: "assets/organizations/nist-symbol.png",
        logoAlt: "National Institute of Standards and Technology",
        logoUrl: "https://www.nist.gov/el/intelligent-systems-division-73500/manipulation-and-mobility-systems-group",
        links: [{ label: "NIST", url: "https://www.nist.gov/" }]
      },
      {
        period: "2021–2024",
        title: "Selected Technology Demonstrations",
        organization: "In collaboration with AIDIN Robotics · Robot World · Smart Factory + Automation World",
        description: "Collaborated with AIDIN Robotics to demonstrate physical-HRI hand-guiding, collision detection, remote tracking, and force-controlled robotic polishing using collaborative robots and force/torque sensors.",
        logo: "assets/organizations/aidin-robotics-symbol.png",
        logoAlt: "AIDIN Robotics",
        logoUrl: "https://www.aidinrobotics.co.kr/en",
        tags: ["Robot World", "Physical HRI", "Robotic Polishing", "Force Control"],
        links: [
          { label: "AIDIN Robotics", url: "https://www.aidinrobotics.co.kr/en" },
          { label: "AIDIN YouTube", url: "https://www.youtube.com/c/aidinrobotics" }
        ]
      },
      {
        period: "Mar. 2019–Oct. 2020",
        title: "Graduate Researcher",
        organization: "Ultraprecision Machine System Laboratory · GIST",
        description: "Compliant tool paths and five-axis robotic lapping.",
        logo: "assets/organizations/gist-logo.png?v=2",
        logoAlt: "Gwangju Institute of Science and Technology",
        logoUrl: "https://www.gist.ac.kr/en/",
        links: []
      },
      {
        period: "During B.S.",
        title: "Undergraduate Research Assistant",
        organization: "Manufacturing System Control Laboratory · Chungnam National University",
        description: "Planned tool paths and designed and controlled a five-axis manipulator for post-processing additively manufactured parts.",
        logo: "assets/organizations/cnu-symbol.png",
        logoAlt: "Chungnam National University",
        logoUrl: "https://cnumsc.netlify.app/",
        links: [{ label: "Laboratory Website", url: "https://cnumsc.netlify.app/" }]
      },
      {
        period: "Jan.–Feb. 2018",
        title: "Research Intern",
        organization: "Ultra Precision Equipment Laboratory · Korea Institute of Machinery and Materials (KIMM)",
        description: "Designed and controlled a tilting head for a mobile machine tool.",
        logo: "assets/organizations/kimm-symbol.png",
        logoAlt: "Korea Institute of Machinery and Materials",
        logoUrl: "https://www.kimm.re.kr/eng",
        links: [{ label: "KIMM", url: "https://www.kimm.re.kr/" }]
      }
    ]
  },

  research: {
    kicker: "SELECTED PROJECTS",
    title: "Research",
    intro: "Learning-based force control informed by robot control dynamics forms the foundation of my work. I apply this foundation to physical human–robot interaction and am extending it to polishing skill transfer through imitation learning.",

    // Copy one project object to add a project. tags and links are optional.
    items: [
      {
        slug: "g-force",
        title: "RAIM-Force",
        description: "MPC-pretrained reinforcement learning for incremental admittance adaptation under bandwidth-limited position control.",
        tags: ["Reinforcement Learning", "Variable Admittance", "UR10e"],
        overview: "RAIM-Force: MPC-Pretrained Reinforcement Learning for Incremental Admittance Adaptation under Bandwidth-Limited Position Control. This work uses MPC-pretrained reinforcement learning to adapt admittance incrementally under bandwidth-limited position control, with experimental evaluation of force tracking under uncertain contact conditions on physical robots.",
        highlights: ["MPC-pretrained reinforcement learning", "Incremental admittance adaptation under bandwidth-limited position control", "Real-time validation on a UR10e robot"],
        links: [{ label: "UR2026 Video", url: "https://www.youtube.com/watch?v=U51QuE50VPE" }, { label: "Research Video", url: "https://www.youtube.com/watch?v=AzlCFdNGAcQ" }]
      },
      {
        slug: "polishing-skill-transfer",
        title: "Polishing Skill Transfer",
        description: "Ongoing work combining imitation learning with adaptive force control.",
        tags: ["Ongoing Collaboration", "Imitation Learning", "Robotic Polishing"],
        overview: "Building on RAIM-Force, I am collaborating with a lab colleague to transfer human polishing skills to robots through force-aware imitation learning. This ongoing work combines demonstrated motion and force behaviors with adaptive contact control.",
        highlights: ["Learning motion and force behaviors from human demonstrations", "Integrating imitation learning with RAIM-Force", "Ongoing collaborative development for robotic polishing"],
        links: []
      },
      {
        slug: "fuzzy-adaptive-control",
        title: "Fuzzy Adaptive Force Control",
        description: "Dynamical-system force control for uncertain contact.",
        tags: ["Fuzzy Control", "Energy Tank", "ROS"],
        overview: "This project develops a dynamical-system-based adaptive admittance controller for stable force interaction under uncertain contact conditions. Fuzzy adaptation adjusts the interaction behavior while passivity-oriented design supports safe energy exchange.",
        highlights: ["Adaptive response to uncertain environment stiffness", "Fuzzy adjustment of admittance parameters", "Passivity-aware control using an energy tank"],
        links: [{ label: "Paper", url: "https://www.mdpi.com/2079-9292/15/10/2045" }, { label: "Video", url: "https://youtu.be/mubC1dIKdCs" }, { label: "PDF", url: "assets/publications/electronics_2026_sim/paper/paper.pdf" }]
      },
      {
        slug: "vibration-suppression",
        title: "Measurement-Conditioned Admittance Control",
        description: "Weighted multi-channel filtering for physical human–robot interaction.",
        tags: ["Variable Admittance", "Band-Stop Filtering", "Physical HRI"],
        overview: "This work conditions wrist force/torque measurements using a velocity-indexed, weighted multi-channel band-stop filter. By adjusting rejection depth to the measured wrench, it attenuates joint-induced disturbances while limiting the removal of task-related force content. The method was evaluated in human-guided path-teaching experiments and accepted to IJCAS in October 2026.",
        highlights: ["Velocity-indexed band selection with wrench-dependent rejection depth", "Parallel filter bank without state resets", "Experimental evaluation of rotational resistance and path consistency"],
        links: [{ label: "DOI", url: "https://doi.org/10.1007/s12555-026-00283-4" }, { label: "Video", url: "https://www.youtube.com/watch?v=02RSvtKkkVw" }]
      },
      {
        slug: "ft-sensor-calibration",
        title: "F/T Sensor Calibration",
        description: "Robotized calibration using direct control and neural networks.",
        tags: ["ANN", "F/T Sensor", "Xenomai"],
        overview: "This project automates force/torque sensor calibration through controlled robot motion and data-driven modeling. Neural networks learn compensation relationships from calibration data for accurate multi-axis sensing.",
        highlights: ["Robotized collection of calibration data", "Neural-network-based sensor compensation", "Real-time implementation with Xenomai"],
        links: [{ label: "Related F/T Sensor Paper", url: "https://www.mdpi.com/1424-8220/26/3/871" }]
      },
      {
        slug: "robotic-lapping",
        title: "Robotic Lapping",
        description: "Compliant tool paths for automated finishing.",
        tags: ["Tool Path", "Compliance", "Machining"],
        overview: "Robotic lapping research combines compliant contact with tool-path generation to automate precision surface finishing. The work covers five-axis motion and large-work-surface manipulation.",
        highlights: ["Compliant tool-path generation", "Five-axis robotic finishing", "Automation of large-surface lapping processes"],
        links: [{ label: "Paper", url: "https://link.springer.com/article/10.1007/s40684-020-00274-8" }, { label: "Video", url: "https://www.youtube.com/watch?v=Wt-D9-4ZkpU" }]
      }
    ]
  },

  publications: {
    kicker: "RESEARCH OUTPUT",
    title: "Publications",
    intro: "Peer-reviewed journal articles, including accepted manuscripts, are listed below. See Google Scholar for the complete citation record.",
    introLinks: [
      { label: "Google Scholar", url: "https://scholar.google.co.kr/citations?user=zD0o-50AAAAJ&hl=ko" }
    ],

    /**
     * Folder rule: journal_year_first-author
     * Add your preview image to the matching folder, then fill the image field.
     * Example: assets/publications/electronics_2026_sim/images/paper-preview.png
     */
    items: [
      {
        category: "Journal Articles",
        period: "IJCAS · 2026 · Accepted",
        title: "Measurement-Conditioned Variable Admittance Control for Physical Human–Robot Interaction Under Joint-Induced Force Disturbances",
        authors: "**Sim, J.**, Kim, Y., Kim, E.-C., Lee, S. Y., Sim, J. Y., & Choi, H. R.",
        image: "assets/publications/ijcas_2026_sim/images/paper-preview.png",
        imageAlt: "A researcher holding the robot's polishing teaching handle during a physical human–robot interaction experiment",
        links: [{ label: "DOI", url: "https://doi.org/10.1007/s12555-026-00283-4" }, { label: "Video", url: "https://www.youtube.com/watch?v=02RSvtKkkVw" }]
      },
      {
        category: "Journal Articles",
        period: "Electronics · 2026",
        title: "Dynamical System-Based Fuzzy Adaptive Admittance Control for Uncertain Environments",
        authors: "**Sim, J.**, Kim, Y., Kim, E. C., Song, E., Lee, S., Sim, J., & Choi, H. R.",
        image: "assets/publications/electronics_2026_sim/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://www.mdpi.com/2079-9292/15/10/2045" },
                { label: "Video", url: "https://youtu.be/mubC1dIKdCs" },
                { label: "PDF", url: "assets/publications/electronics_2026_sim/paper/paper.pdf", download: true }
        ]
      },
      {
        category: "Journal Articles",
        period: "IEEE RA-L · 2026",
        title: "Hand-Gesture Based Robot Tracking and Teaching Framework: Demonstration in Surface Polishing Task",
        authors: "Kim, E. C., **Sim, J.**, Song, E., Lee, S. Y., Sim, J. Y., & Choi, H. R.",
        image: "assets/publications/ieee-ral_2026_kim/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://doi.org/10.1109/LRA.2026.3666366" }]
      },
      {
        category: "Journal Articles",
        period: "IEEE RA-P · 2026",
        title: "Toward Reliable Bin-Picking: Collision-Aware Robotic Design and Control Strategy for Heavily Cluttered Environment",
        authors: "Um, S., Son, Y. G., **Shim, J.**, & Choi, H. R.",
        image: "assets/publications/ieee-rap_2026_um/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11358698" }]
      },
      {
        category: "Journal Articles",
        period: "Sensors · 2026",
        title: "A Redundant-Sensing-Based Six-Axis Force/Torque Sensor Enabling Compactness and High Sensitivity",
        authors: "Lee, S. Y., Sim, J. Y., Seok, D. Y., Kim, Y. B., **Shim, J.**, Kim, U., & Choi, H. R.",
        image: "assets/publications/sensors_2026_lee/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://www.mdpi.com/1424-8220/26/3/871" }]
      },
      {
        category: "Journal Articles",
        period: "IEEE RA-L · 2025",
        title: "Safety-Critical Reactive Motion Using Constrained Variable Admittance Control With Dual-Type Proximity Sensors",
        authors: "Moon, S. J., Yim, H., Kang, H., **Shim, J. Y.**, Jung, D., & Choi, H. R.",
        image: "assets/publications/ieee-ral_2025_moon/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11081889" }]
      },
      {
        category: "Journal Articles",
        period: "Sensors · 2025",
        title: "Design Analysis and Isotropic Optimization for Miniature Capacitive Force/Torque Sensor",
        authors: "Lee, S. Y., Sim, J. Y., Kim, Y. B., Seok, D., **Shim, J.**, & Choi, H. R.",
        image: "assets/publications/sensors_2025_lee/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://www.mdpi.com/1424-8220/25/3/940" }]
      },
      {
        category: "Journal Articles",
        period: "IJPEM-GT · 2021",
        title: "Gantry Type Lapping Manipulator Toward Unmanned Lapping Process for a Large Work Surface",
        authors: "Park, S., Koh, D., **Shim, J.**, Kim, J. J., & Lee, S. K.",
        image: "assets/publications/ijpem-gt_2021_park/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://link.springer.com/article/10.1007/s40684-020-00274-8" },{ label: "Video", url: "https://www.youtube.com/watch?v=Wt-D9-4ZkpU" }]
      },
      {
        category: "Journal Articles",
        period: "JMST · 2019",
        title: "Friction Compensation Control of a Feed Drive System Operated in a Vacuum",
        authors: "Song, W., **Shim, J.**, Kim, N., Chae, G. B., & Lee, W.",
        image: "assets/publications/jmst_2019_song/images/paper-preview.jpg",
        links: [{ label: "Paper", url: "https://link.springer.com/article/10.1007/s12206-019-1028-0" }]
      },
      {
        category: "Journal Articles",
        period: "KSME-A · 2019",
        title: "Design of a Robot Machining System and Tool Path Generation for Post-Process Machining of 3D Printed Product",
        authors: "**Shim, J.**, Kim, N., Oh, D., Hong, S., & Lee, W.",
        image: "assets/publications/ksme-a_2019_shim/images/paper-preview.png",
        links: [{ label: "Paper", url: "https://doi.org/10.3795/KSME-A.2019.43.5.359" },
                { label: "Video", url: "https://youtu.be/ZR9_Fk1AiQU" },
                { label: "PDF", url: "assets/publications/ksme-a_2019_shim/paper/paper.pdf", download: true }]
      }
    ]
  },

  standards: {
    kicker: "STANDARDIZATION",
    title: "Standards",
    intro: "Contributions to robot performance evaluation and standardization.",
    items: [
      {
        period: "KOROS 1218:2026 · Established",
        originalTitle: "로봇 시스템의 공구 자세 정렬과 접촉력 제어 성능 시험 방법",
        standardNumber: "KOROS 1218:2026",
        proposer: "Jaeyun Sim",
        committee: "SC 8",
        projectNumber: "2025-18",
        title: "Test Methods for Tool Orientation Alignment and Contact Force Control Performance of Robotic Systems",
        organization: "KOROS Forum Standard · SC 8",
        description: "로봇 시스템의 공구 자세 정렬과 접촉력 제어 성능 시험 방법. Proposer: Jaeyun Sim. Standardization project: 2025-18.",
        tags: ["Standard Proposer", "Tool Alignment", "Force Control", "Performance Evaluation"],
        links: []
      }
    ]
  },

  conferences: {
    kicker: "CONFERENCE ACTIVITY",
    title: "Conferences",
    intro: "Selected conference presentations, participation, and presentation materials.",
    items: [
      {
        period: "2026",
        title: "RL-Based Adaptive Admittance Control via Mass–Damping Modulation in Uncertain Contact Environments",
        organization: "UR2026",
        description: "Conference presentation page designed for more information about the UR2026 research talk.",
        tags: ["Conference", "Presentation", "Reinforcement Learning", "Admittance Control"],
        links: [{ label: "Presentation Site", url: "https://zigzag-mountain-27e.notion.site/UR2026-391e5051909080b28829eb3ffb66d9ad" },
                { label: "Video", url: "https://www.youtube.com/watch?v=U51QuE50VPE" }]
      },
      {
        period: "2026",
        title: "Test and Evaluation Standard for Compliance Control Performance to Ensure the Contact Safety and Performance of Field-Deployable Robotic Systems",
        organization: "Society for Standards, Certification and Safety",
        description: "Oral presentation; Excellent Paper Award.",
        tags: ["Oral Presentation", "Excellent Paper Award", "Compliance Control"],
        links: []
      },
      {
        period: "2020",
        title: "Investigation of Optimum Machining Conditions Considering Compliance of Lapping Wheel",
        organization: "Korean Society for Precision Engineering Combined Conference",
        description: "Oral presentation; Best Paper Award.",
        tags: ["Oral Presentation", "Best Paper Award", "Robotic Lapping"],
        links: [{ label: "Video", url: "https://www.youtube.com/watch?v=_NHwmn5zmzo" }]
      },
      {
        period: "2019",
        title: "Design and Control of a 5-Axis Manipulator for the Automatic Lapping Process",
        organization: "ASPEN 2019 · Matsue, Japan",
        description: "Oral presentation.",
        tags: ["Oral Presentation", "5-Axis Manipulator", "Lapping"],
        links: []
      },
      {
        period: "2019",
        title: "Automatic Lapping System Tool Path Generation Using Direct Scanning and Bi-Cubic Spline",
        organization: "Korean Society for Precision Engineering Autumn Conference · Changwon",
        description: "Poster presentation.",
        tags: ["Poster", "Tool Path", "Lapping"],
        links: []
      },
      {
        period: "2019",
        title: "Analysis of a 5-Axis Manipulator for the Finishing Application Considering Robot Dynamic Model",
        organization: "Korean Society for Precision Engineering Spring Conference · Jeju",
        description: "Poster presentation.",
        tags: ["Poster", "Robot Dynamics", "Finishing"],
        links: []
      },
      {
        period: "2018",
        title: "Robot Machine Tool Based Post-Processing for 3D Printing",
        organization: "Korean Society of Manufacturing Technology Engineers Spring Conference · Daejeon",
        description: "Poster presentation; Excellent Paper Award.",
        tags: ["Poster", "Excellent Paper Award", "3D Printing"],
        links: []
      },
      {
        period: "2018",
        title: "Control Technique for Tilting Head of Mobile Machine Tool",
        organization: "Korean Society of Manufacturing Technology Engineers Spring Conference Special Section · Daejeon",
        description: "Oral presentation.",
        tags: ["Oral Presentation", "Machine Tool", "Control"],
        links: []
      },
      {
        period: "2017",
        title: "5-DOF Robotic Machining System for Complex Shape Machining",
        organization: "Korean Society for Precision Engineering Autumn Conference · Gwangju",
        description: "Poster presentation.",
        tags: ["Poster", "Robotic Machining", "5-DOF"],
        links: []
      },
      {
        period: "2017",
        title: "Friction Characteristic of Feed Drive System Operated in Vacuum",
        organization: "Korean Society for Precision Engineering Spring Conference · Jeju",
        description: "Poster presentation.",
        tags: ["Poster", "Feed Drive", "Vacuum"],
        links: []
      }
    ]
  },

  skills: {
    kicker: "TECHNICAL TOOLKIT",
    title: "Skills",
    items: [
      { title: "Programming", tags: ["C++", "Python", "MATLAB", "ROS 2"] },
      { title: "Control", tags: ["Admittance", "Impedance", "Passivity", "Fuzzy", "MPC"] },
      { title: "Learning", tags: ["Reinforcement Learning", "Imitation Learning", "ANN"] },
      { title: "Simulation", tags: ["MuJoCo", "Isaac Sim"] },
      { title: "Hardware", tags: ["F/T Sensor", "IMU", "KUKA iiwa", "UR10/e", "Indy7"] }
    ]
  },

  awards: {
    kicker: "RECOGNITION",
    title: "Awards & Honors",
    items: [
      { period: "2026", title: "Excellent Paper Award", organization: "Society for Standards, Certification and Safety", links: [] },
      { period: "2020", title: "Best Paper Award", organization: "Korean Society for Precision Engineering", links: [] },
      { period: "2018", title: "Excellent Paper Award", organization: "Korean Society of Manufacturing Technology Engineers", links: [] },
      { period: "2018", title: "Excellent Award", organization: "Industry-Linked X-Corps Contest", links: [] },
      { period: "2018", title: "Excellent Prize", organization: "CNU Engineering Fair Creative Engineering Capstone Design and Graduation Competition", links: [] }
    ]
  }
};
