export const site = {
  name: "Zaid Hatati",
  role: "Cybersecurity Engineer",
  email: "zaidhatati66@gmail.com",
  linkedin: "", // paste your profile URL
  github: "",   // paste your profile URL
  about: "State Engineer in Computer Science, specialised in Cybersecurity. Rigorous, autonomous and results-driven, I help secure and improve IT infrastructure.",
  interests: ["SOC Operations", "OT Security", "Threat Detection", "Network Security", "Incident Response"],
  education: "Engineering degree, Université Internationale de Rabat, 2020 to 2025",
  languages: "Arabic (native), French and English (bilingual)",
  experience: [
    { org: "DXC Technology", title: "SOC Analyst Intern", dates: "February 2025 – January 2026", points: [
      "Designed an open-source network and security monitoring architecture for OT systems.",
      "Deployed and integrated Zeek, Suricata and Wazuh for industrial environments.",
      "Analysed Modbus, OPC UA and DNP3 and their security implications."] },
  ],
  skills: {
    "Detection and monitoring": ["Intrusion detection and prevention", "Zeek", "Suricata", "Wazuh"],
    "Network and OT": ["Network security", "Modbus", "OPC UA", "DNP3"],
    "Security practice": ["Vulnerability management", "Cryptography principles", "Security tools and protocols"],
    "Engineering": ["Linux administration", "Python", "DevSecOps", "Agile"],
  } as Record<string, string[]>,
  projects: [
    { name: "OT security monitoring platform", text: "Open-source monitoring stack for industrial networks, built during my final-year project at DXC.",
      goal: "Strengthen visibility and security of OT systems.", tech: ["Zeek", "Suricata", "Wazuh", "Modbus", "OPC UA", "DNP3"], repo: "", image: "" },
    { name: "IIoT protocol security study", text: "Academic research comparing more than five industrial communication protocols.",
      goal: "Recommend secure deployment strategies from performance and security data.", tech: ["IIoT", "Protocol analysis"], repo: "", image: "" },
  ],
  certifications: [
    "Red Hat Linux System Administration (RH124)",
    "Networking Academy: Introduction to IoT",
    "Project Network: Concepts in Python: Loops, Functions, and Returns",
    "Project Network: Python for Data Analysis: Pandas & NumPy",
  ],
};
