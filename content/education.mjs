// @ts-check
// Education and training. Source: CV (2026); lab links verified against public GitHub repos.

/**
 * @typedef {Object} Training
 * @property {string} id
 * @property {string} name
 * @property {string | null} provider
 * @property {string | null} status
 * @property {string | null} dates
 * @property {string} detail
 * @property {{label: string, href: string, note: string}[]} links
 */

/** @type {Training[]} */
export const education = [
  {
    id: 'bsc',
    name: 'BSc Computer Science',
    provider: 'Egerton University, Kenya',
    status: 'Completed',
    dates: null,
    detail:
      'Coursework included data structures and algorithms, database systems, software design and testing, web development, and object-oriented analysis.',
    links: [],
  },
  {
    id: 'ai-salon-fellowship',
    name: 'AI and Software Development Fellowship',
    provider: 'AI Salon Accelerator',
    status: null,
    dates: 'Jun 2026 – Dec 2026',
    detail:
      'Full-stack system architecture, machine-learning integrations and AI developer tooling.',
    links: [],
  },
  {
    id: 'soc',
    name: 'SOC Analyst Programme (Cybersecurity and Threat Detection)',
    provider: null,
    status: null,
    dates: null,
    detail:
      'SQL injection testing with Burp Suite, DNS tunnelling analysis in Wireshark, SIEM log monitoring with Splunk, ELK and Wazuh, and secure coding practice. I write up the labs on GitHub:',
    links: [
      {
        label: 'splunk-ssh-bruteforce-detection-lab',
        href: 'https://github.com/Trixiemacharia/splunk-ssh-bruteforce-detection-lab',
        note: 'Detecting simulated SSH brute-force activity in Splunk.',
      },
      {
        label: 'linux-network-scan-detection',
        href: 'https://github.com/Trixiemacharia/linux-network-scan-detection',
        note: 'Investigating Nmap scans through UFW firewall logs.',
      },
      {
        label: 'Icmp-traffic-analysis',
        href: 'https://github.com/Trixiemacharia/Icmp-traffic-analysis',
        note: 'ICMP analysis with tcpdump, Wireshark and Splunk.',
      },
    ],
  },
];
