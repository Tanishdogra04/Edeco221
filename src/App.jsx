import React, { useState, useMemo } from 'react';

// Online Degrees Mock Data
const DEGREES_DATA = [
  {
    id: 1,
    title: "Advanced Manufacturing Systems and Technologies MSc",
    level: "Master's",
    award: "Master's",
    subject: "Engineering",
    subSubject: "Advanced Manufacturing",
    university: "IIT Bombay",
    duration: "3 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80",
    description: "Equip yourself with the skills to design, run, and manage modern advanced manufacturing systems using industry-standard engineering methods.",
    details: "This course is ideal for engineering graduates and professionals who want to transition into leadership positions in the manufacturing and industrial systems sectors. You will explore advanced manufacturing topics, CAD/CAM integration, sustainability, and automated robotics.",
    rating: 4.8,
    reviews: 24,
    fees: "£14,500 total",
    entryRequirements: "A 2:2 UK honours degree or equivalent in Engineering, Physical Sciences, or Technology."
  },
  {
    id: 2,
    title: "LLM in Energy and Environmental Law",
    level: "Master's",
    award: "Master's",
    subject: "Law",
    subSubject: "",
    university: "IISc Bangalore",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80",
    description: "Explore the critical legal issues surrounding energy security, climate change, and environmental sustainability on a global scale.",
    details: "Uncover the regulatory legal systems governing energy markets, international environmental agreements, policy implementations, and resource extraction limits. Ideal for law professionals, corporate consultants, and policy experts.",
    rating: 4.9,
    reviews: 42,
    fees: "£11,800 total",
    entryRequirements: "A 2:1 honours degree in Law or a relevant field with legal work experience."
  },
  {
    id: 3,
    title: "Aviation Management (Online), MSc",
    level: "Master's",
    award: "Master's",
    subject: "Business & Management",
    subSubject: "Aviation Management",
    university: "IIT Delhi",
    duration: "18 months",
    pace: "Full-time or Part-time",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80",
    description: "Develop strategic skills, operations management competencies, and logistics systems insights to lead in the global aviation sector.",
    details: "Our modules cover aviation safety, airport planning, fleet management, and sustainable aviation policies. Learn from world-renowned aviation practitioners and build an industry network.",
    rating: 4.7,
    reviews: 18,
    fees: "£9,200 total",
    entryRequirements: "A Bachelor's degree in any subject or significant professional experience in operations."
  },
  {
    id: 4,
    title: "BSc (Hons) Computer Science and Artificial Intelligence",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Data Analytics",
    subSubject: "Data Science",
    university: "IIT Madras",
    duration: "3-6 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80",
    description: "Master modern computing systems, database design, software engineering, algorithms, and deep learning models to build the future of AI.",
    details: "Created by leading academic scientists at Goldsmiths, this degree prepares you for cutting-edge roles in machine learning engineering, data analytics, and full-stack software development.",
    rating: 4.6,
    reviews: 31,
    fees: "£18,000 total",
    entryRequirements: "A-levels or equivalent qualification, with strong mathematics proficiency."
  },
  {
    id: 5,
    title: "Master of Business Administration (MBA)",
    level: "MBA",
    award: "MBA",
    subject: "Business & Management",
    subSubject: "MBA Essentials",
    university: "BITS Pilani",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
    description: "Gain a world-class strategic business education, networking with top global leaders and learning advanced management frameworks.",
    details: "Acquire high-demand skills in financial modeling, corporate governance, digital transformation strategies, and organizational behavioral psychology.",
    rating: 4.9,
    reviews: 87,
    fees: "£16,200 total",
    entryRequirements: "A minimum of 2 years professional managerial experience alongside a UK Honours degree."
  },
  {
    id: 6,
    title: "MSc in Global Health Policy and Management",
    level: "Master's",
    award: "Master's",
    subject: "Healthcare",
    subSubject: "Global Health Policy",
    university: "University of Delhi",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80",
    description: "Understand global health systems, health economics, epidemiological trends, and design effective public health policy interventions.",
    details: "Taught by leading healthcare researchers, this course provides analytical frameworks for addressing worldwide health inequities, virus outbreaks, and healthcare delivery networks.",
    rating: 4.8,
    reviews: 15,
    fees: "£12,000 total",
    entryRequirements: "A 2:1 degree in health sciences, sociology, business, or economics."
  },
  {
    id: 7,
    title: "Certificate of Higher Education in Healthcare Management",
    level: "Certificate of Higher Education",
    award: "Certificate of Higher Education",
    subject: "Healthcare",
    subSubject: "Healthcare Management",
    university: "IIT Delhi",
    duration: "1 year",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=80",
    description: "Begin your healthcare leadership career with this comprehensive foundation in healthcare management and governance.",
    details: "This course establishes the key theories and practical skills needed for team supervision, budgeting, auditing, and compliance within medical clinics and hospitals.",
    rating: 4.5,
    reviews: 9,
    fees: "£4,200 total",
    entryRequirements: "High school completion or equivalent, plus basic employment in support services."
  },
  {
    id: 8,
    title: "Diploma of Higher Education in Engineering Science",
    level: "Diploma of Higher Education",
    award: "Diploma of Higher Education",
    subject: "Engineering",
    subSubject: "Engineering Science",
    university: "IIT Bombay",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&auto=format&fit=crop&q=80",
    description: "Acquire basic engineering principles and scientific tools to solve complex technology, infrastructure, and building challenges.",
    details: "Study modules in thermodynamics, materials engineering, structural design, and basic algorithms. Provides a fast track to full BSc/BEng degrees.",
    rating: 4.6,
    reviews: 12,
    fees: "£8,400 total",
    entryRequirements: "STEM A-levels or relevant level 3 college certificate in engineering."
  },
  {
    id: 9,
    title: "BSc Business and Management",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Business & Management",
    subSubject: "Strategic Management",
    university: "IIT Madras",
    duration: "3-4 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80",
    description: "Study key managerial concepts, marketing principles, accounting, and develop the analytical skills required to run businesses.",
    details: "A comprehensive undergraduate program developed under the guidance of the London School of Economics (LSE), offering unmatched international recognition.",
    rating: 4.7,
    reviews: 29,
    fees: "£13,800 total",
    entryRequirements: "A levels, International Baccalaureate or standard college foundation year."
  },
  {
    id: 10,
    title: "BSc (Hons) in Accounting and Financial Management",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Accounting and Finance",
    subSubject: "Accounting",
    university: "IIT Delhi",
    duration: "3 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
    description: "Launch your career in accounting with a solid grounding in financial reporting, auditing, and corporate finance laws.",
    details: "This undergraduate degree is designed to align with professional accounting body requirements, fast-tracking your status as a chartered accountant.",
    rating: 4.6,
    reviews: 14,
    fees: "£13,500 total",
    entryRequirements: "High school completion or equivalent with proficiency in arithmetic and math."
  },
  {
    id: 11,
    title: "MSc Corporate Tax Law and Auditing Standards",
    level: "Master's",
    award: "Master's",
    subject: "Accounting and Finance",
    subSubject: "Audit & Taxation",
    university: "University of Delhi",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80",
    description: "Develop professional competence in national and international corporate tax systems and statutory audit methodologies.",
    details: "Perfect for financial compliance officers and senior tax consultants looking to master risk evaluation, ethics, and forensic audit investigations.",
    rating: 4.8,
    reviews: 21,
    fees: "£12,400 total",
    entryRequirements: "A 2:1 honours degree in Accounting, Finance, or Law."
  },
  {
    id: 12,
    title: "Master in Corporate Finance and Mergers",
    level: "Master's",
    award: "Master's",
    subject: "Accounting and Finance",
    subSubject: "Corporate Finance",
    university: "IISc Bangalore",
    duration: "18 months",
    pace: "Full-time or Part-time",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80",
    description: "Master investment appraisal, risk management, and the financial frameworks governing mergers and acquisitions.",
    details: "Gain practical insights into capital structure, corporate valuation, and venture financing from leading investment banking professionals.",
    rating: 4.9,
    reviews: 35,
    fees: "£15,000 total",
    entryRequirements: "A quantitative undergraduate degree or three years of corporate finance work experience."
  },
  {
    id: 13,
    title: "BA (Hons) Modern World History",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Arts and Humanities",
    subSubject: "History",
    university: "IIT Madras",
    duration: "3-6 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=600&auto=format&fit=crop&q=80",
    description: "Explore the events, ideologies, and structural shifts that shaped modern civilisations from the Renaissance to the digital era.",
    details: "Engage with historical archives, research methodologies, and global historiography to cultivate critical analysis and research capabilities.",
    rating: 4.7,
    reviews: 29,
    fees: "£12,000 total",
    entryRequirements: "A-levels or international equivalent, with strong writing and analytical skills."
  },
  {
    id: 14,
    title: "MA English Literature and Creative Analysis",
    level: "Master's",
    award: "Master's",
    subject: "Arts and Humanities",
    subSubject: "Literature",
    university: "University of Delhi",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    description: "Study key texts across historical literary epochs, cultivating advanced analytical skills and deep critical reading capabilities.",
    details: "Explore critical theory, post-colonial literature, Shakespearean studies, and contemporary novels, preparing you for PhD pathways or writing careers.",
    rating: 4.8,
    reviews: 19,
    fees: "£9,800 total",
    entryRequirements: "A 2:1 honours degree in English Literature or a closely related humanities field."
  },
  {
    id: 15,
    title: "BA (Hons) Creative Writing and Publishing",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Arts and Humanities",
    subSubject: "Creative Writing",
    university: "IIT Delhi",
    duration: "3 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80",
    description: "Nurture your voice across fiction, poetry, and scriptwriting, whilst developing practical skills in editing and digital publishing.",
    details: "Participate in collaborative peer workshops, pitch to publishing houses, and build a diverse portfolio under the guidance of published novelists.",
    rating: 4.5,
    reviews: 22,
    fees: "£11,200 total",
    entryRequirements: "High school completion and a portfolio submission of creative writing samples."
  },
  {
    id: 16,
    title: "MSc Big Data Systems and Distributed Infrastructure",
    level: "Master's",
    award: "Master's",
    subject: "Data Analytics",
    subSubject: "Big Data",
    university: "IIT Bombay",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=80",
    description: "Design and implement scalable distributed systems capable of storing, processing, and analyzing petabyte-scale data streams.",
    details: "Focus on Hadoop ecosystems, Spark stream processing, distributed databases (NoSQL), cloud microservices, and network hardware parameters.",
    rating: 4.8,
    reviews: 16,
    fees: "£14,800 total",
    entryRequirements: "A Bachelor's degree in Computer Science, Software Engineering, or Mathematics."
  },
  {
    id: 17,
    title: "MSc Data Engineering and Cloud Architecture",
    level: "Master's",
    award: "Master's",
    subject: "Data Analytics",
    subSubject: "Data Engineering",
    university: "BITS Pilani",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop&q=80",
    description: "Build robust data pipelines, orchestrate ETL workflows, and deploy enterprise database solutions in AWS, Azure, and GCP.",
    details: "Equip yourself with data warehousing skills, streaming frameworks (Kafka), API architectures, and pipeline monitoring capabilities.",
    rating: 4.7,
    reviews: 33,
    fees: "£13,900 total",
    entryRequirements: "A degree in computing or software, or professional software engineering credentials."
  },
  {
    id: 18,
    title: "BSc Information Systems and Data Management",
    level: "Bachelor's",
    award: "Bachelor's",
    subject: "Data Analytics",
    subSubject: "Data Management",
    university: "IIT Madras",
    duration: "3-4 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
    description: "Study how modern businesses govern, organize, protect, and distribute their vital digital data assets.",
    details: "Covers database modeling, SQL scripting, data governance standards, GDPR compliance, cybersecurity protocols, and business intelligence reporting.",
    rating: 4.6,
    reviews: 27,
    fees: "£16,000 total",
    entryRequirements: "Standard high school entry qualifications with a strong personal statement."
  },
  {
    id: 19,
    title: "MSc Data Mining and Knowledge Discovery",
    level: "Master's",
    award: "Master's",
    subject: "Data Analytics",
    subSubject: "Data Mining",
    university: "IIT Bombay",
    duration: "18 months",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&auto=format&fit=crop&q=80",
    description: "Extract hidden patterns, correlations, and intelligence from extremely large, complex datasets using advanced algorithmic techniques.",
    details: "Incorporate classification, clustering, association rule mining, anomaly detection, and predictive statistics using Python and R ecosystems.",
    rating: 4.7,
    reviews: 13,
    fees: "£13,200 total",
    entryRequirements: "A Bachelor's degree with a high math/statistical component."
  },
  {
    id: 20,
    title: "MSc Data Journalism and Visualisation",
    level: "Master's",
    award: "Master's",
    subject: "Data Analytics",
    subSubject: "Data Visualisation",
    university: "IIT Delhi",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
    description: "Translate complex numbers and database analytics into compelling visual stories, charts, and interactive infographics.",
    details: "Covers front-end visual libraries (D3.js, Chart.js), dashboard design (Tableau), graphic assets, UI elements, and data narrative structure.",
    rating: 4.9,
    reviews: 20,
    fees: "£9,800 total",
    entryRequirements: "An undergraduate degree in computer science, statistics, design, or communications."
  },
  {
    id: 21,
    title: "MSc Civil Engineering and Infrastructure Design",
    level: "Master's",
    award: "Master's",
    subject: "Engineering",
    subSubject: "Civil Engineering",
    university: "BITS Pilani",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=600&auto=format&fit=crop&q=80",
    description: "Analyze and design safe, sustainable infrastructure assets including bridges, structural systems, and water networks.",
    details: "Modules cover structural analytics, geotechnical mechanics, environmental impacts, concrete composites, and CAD modeling applications.",
    rating: 4.8,
    reviews: 30,
    fees: "£14,100 total",
    entryRequirements: "An engineering degree (BEng or BSc) in Civil Engineering or Mechanical Engineering."
  },
  {
    id: 22,
    title: "MSc Nursing Leadership and Healthcare Quality",
    level: "Master's",
    award: "Master's",
    subject: "Healthcare",
    subSubject: "Nursing Leadership",
    university: "IISc Bangalore",
    duration: "2 years",
    pace: "Part-time",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&auto=format&fit=crop&q=80",
    description: "Empower yourself to lead clinical nursing teams, draft care pathways, and raise safety and quality standards across healthcare sectors.",
    details: "Prepare for advanced nursing officer, unit director, or manager posts by studying organizational dynamics, patient safety frameworks, and health legislation.",
    rating: 4.9,
    reviews: 47,
    fees: "£11,950 total",
    entryRequirements: "Registered nurse status with a Bachelor's degree and a minimum of 2 years clinical nursing experience."
  }
];

function App() {
  // Filters State
  const [selectedAwards, setSelectedAwards] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedSubSubjects, setSelectedSubSubjects] = useState([]);
  const [selectedUniversities, setSelectedUniversities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');

  // Interactive UI Toggles
  const [showAllAwards, setShowAllAwards] = useState(false); // Used for Degree Levels (formerly Awards)
  const [showAllSubjects, setShowAllSubjects] = useState(false);
  const [showAllUniversities, setShowAllUniversities] = useState(false);
  const [expandedSubjects, setExpandedSubjects] = useState(["Data Analytics"]);
  const [activeCourseDetails, setActiveCourseDetails] = useState(null);
  
  // Enquiry Modal State
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    degreeId: '',
    message: ''
  });

  // Extract lists for sidebar checkboxes
  const awardsList = [
    "Bachelor's", 
    "Certificate of Higher Education", 
    "Diploma of Higher Education", 
    "Master's", 
    "MBA",
    "Doctorate",
    "Associate Degree",
    "Professional Certificate"
  ];
  
  const subjectsHierarchy = [
    { name: "Accounting and Finance", subItems: ["Accounting", "Audit & Taxation", "Corporate Finance"] },
    { name: "Arts and Humanities", subItems: ["History", "Literature", "Creative Writing"] },
    { name: "Business & Management", subItems: ["Aviation Management", "Strategic Management", "MBA Essentials"] },
    { name: "Criminology" },
    { name: "Culinary Arts" },
    { name: "Data Analytics", subItems: ["Big Data", "Data Engineering", "Data Management", "Data Mining", "Data Science", "Data Visualisation"] },
    { name: "Economics" },
    { name: "Electrical Engineering" },
    { name: "Engineering", subItems: ["Advanced Manufacturing", "Engineering Science", "Civil Engineering"] },
    { name: "Environmental Science" },
    { name: "Healthcare", subItems: ["Healthcare Management", "Global Health Policy", "Nursing Leadership"] },
    { name: "Law" }
  ];

  // Map subjectsHierarchy to a flat list for navbar Dropdown compatibility
  const subjectsList = subjectsHierarchy.map(s => s.name);

  const universitiesList = [
    "IIT Bombay", 
    "IISc Bangalore", 
    "IIT Delhi", 
    "IIT Madras", 
    "BITS Pilani", 
    "University of Delhi"
  ];

  // Toggle Checkboxes
  const handleAwardChange = (award) => {
    setSelectedAwards(prev => 
      prev.includes(award) ? prev.filter(a => a !== award) : [...prev, award]
    );
  };

  const handleSubjectChange = (subject) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  const handleSubSubjectChange = (sub) => {
    setSelectedSubSubjects(prev =>
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    );
  };

  const toggleSubjectExpand = (subjName, e) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedSubjects(prev =>
      prev.includes(subjName) ? prev.filter(s => s !== subjName) : [...prev, subjName]
    );
  };

  const handleUniversityChange = (university) => {
    setSelectedUniversities(prev => 
      prev.includes(university) ? prev.filter(u => u !== university) : [...prev, university]
    );
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedAwards([]);
    setSelectedSubjects([]);
    setSelectedSubSubjects([]);
    setSelectedUniversities([]);
    setSearchQuery('');
  };

  // Handle Enquiry Form Submit
  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setEnquirySuccess(true);
    setTimeout(() => {
      // Reset form after short delay
      setEnquiryForm({ name: '', email: '', degreeId: '', message: '' });
    }, 1000);
  };

  // Filter and Sort Data
  const filteredDegrees = useMemo(() => {
    let result = [...DEGREES_DATA];

    // Search query matching
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(d => 
        d.title.toLowerCase().includes(q) || 
        d.university.toLowerCase().includes(q) ||
        d.subject.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    }

    // Award filter
    if (selectedAwards.length > 0) {
      result = result.filter(d => selectedAwards.includes(d.award));
    }

    // Subject filter
    if (selectedSubjects.length > 0 || selectedSubSubjects.length > 0) {
      result = result.filter(d => {
        const isParentChecked = selectedSubjects.includes(d.subject);
        
        // Find if this subject has sub-items in the hierarchy
        const hierarchyItem = subjectsHierarchy.find(h => h.name === d.subject);
        const children = hierarchyItem?.subItems || [];
        
        // Check if any sub-items of this subject are currently selected
        const anyChildrenChecked = children.some(c => selectedSubSubjects.includes(c));

        if (isParentChecked) {
          // If parent is checked and some of its sub-items are checked, show only matched sub-items
          if (anyChildrenChecked) {
            return d.subSubject && selectedSubSubjects.includes(d.subSubject);
          }
          // If parent is checked and none of its sub-items are checked, show all items under this parent
          return true;
        } else {
          // If parent is not checked, show item only if its sub-subject is checked
          return d.subSubject && selectedSubSubjects.includes(d.subSubject);
        }
      });
    }

    // University filter
    if (selectedUniversities.length > 0) {
      result = result.filter(d => selectedUniversities.includes(d.university));
    }

    // Sorting
    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'duration-asc') {
      // Basic sorting logic for duration
      result.sort((a, b) => a.duration.localeCompare(b.duration));
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedAwards, selectedSubjects, selectedSubSubjects, selectedUniversities, sortBy]);

  const hasActiveFilters = selectedAwards.length > 0 || selectedSubjects.length > 0 || selectedSubSubjects.length > 0 || selectedUniversities.length > 0 || searchQuery !== '';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f7fc] to-[#f8fafc] flex flex-col font-sans">
      
      {/* 1. Header Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="flex items-center justify-center text-primary">
              <i className="bi bi-mortarboard-fill text-3xl transform group-hover:rotate-12 transition-transform duration-300"></i>
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-slate-900 group-hover:text-primary transition-colors duration-300">
                Edeco
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="font-medium text-primary hover:text-primary-hover border-b-2 border-primary pb-1 transition-all duration-300">Explore Programs</a>
            
            <div className="relative group">
              <button className="flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                Disciplines <i className="bi bi-chevron-down text-xs group-hover:rotate-180 transition-transform duration-300"></i>
              </button>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-xl border border-slate-100 p-4 w-56 mt-1 animate-fade-in">
                {subjectsList.map((sub, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handleSubjectChange(sub)} 
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors ${selectedSubjects.includes(sub) ? 'text-primary font-semibold' : 'text-slate-600'}`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                Credentials <i className="bi bi-chevron-down text-xs group-hover:rotate-180 transition-transform duration-300"></i>
              </button>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-xl border border-slate-100 p-4 w-56 mt-1 animate-fade-in">
                {awardsList.map((award, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handleAwardChange(award)} 
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors ${selectedAwards.includes(award) ? 'text-primary font-semibold' : 'text-slate-600'}`}
                  >
                    {award}
                  </button>
                ))}
              </div>
            </div>

            <a href="#" className="font-medium text-slate-600 hover:text-slate-900 transition-colors">Learning Hub</a>
          </nav>

          {/* Action Items */}
          <div className="flex items-center gap-4">
            
            {/* Enquire CTA Button */}
            <button 
              onClick={() => {
                setEnquirySuccess(false);
                setEnquiryOpen(true);
              }}
              className="bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-300 transform active:scale-95 shadow-md shadow-blue-100 hover:shadow-lg"
            >
              Enquire
            </button>
          </div>
        </div>
      </header>

      {/* 2. Breadcrumbs & Hero Title Area */}
      <section className="bg-gradient-to-br from-blue-50/70 via-blue-50/20 to-white border-b border-blue-100/70 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="text-sm text-slate-500 mb-4 flex items-center gap-2">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <i className="bi bi-chevron-right text-[10px]"></i>
            <span className="text-slate-800 font-medium">Online Degrees</span>
          </nav>

          {/* Title and Intro */}
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
              Online degrees
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed font-light">
              Learn flexibly with our online degree courses created by leading universities. From undergraduate to postgraduate, make degree-level learning work for you to take your career to the next level.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Main Content: Grid & Filters */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
        <div className="lg:grid lg:grid-cols-4 lg:gap-10">
          
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 mb-8 lg:mb-0 space-y-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm self-start">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <i className="bi bi-funnel text-primary"></i> Filter degrees by
              </h2>
              {hasActiveFilters && (
                <button 
                  onClick={handleClearFilters} 
                  className="text-xs text-primary font-semibold hover:underline cursor-pointer transition-all"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Search Input Filter */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Search keywords</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. LLM, IIT Bombay, Python" 
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none transition-all duration-300"
                />
                <i className="bi bi-search absolute left-3.5 top-3 text-slate-400"></i>
              </div>
            </div>

            {/* Degree Levels Filter */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Degree Levels</h3>
              <div className="space-y-2.5">
                {awardsList.slice(0, showAllAwards ? awardsList.length : 5).map((award, idx) => (
                  <label key={idx} className="flex items-center gap-3 text-slate-600 hover:text-slate-900 cursor-pointer transition-colors text-sm">
                    <input 
                      type="checkbox"
                      checked={selectedAwards.includes(award)}
                      onChange={() => handleAwardChange(award)}
                      className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300 accent-primary"
                    />
                    <span>{award}</span>
                  </label>
                ))}
                
                {awardsList.length > 5 && (
                  <button 
                    onClick={() => setShowAllAwards(!showAllAwards)}
                    className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2"
                  >
                    {showAllAwards ? (
                      <>Show less <i className="bi bi-chevron-up text-[10px]"></i></>
                    ) : (
                      <>Show more <i className="bi bi-chevron-down text-[10px]"></i></>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Subjects Filter */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Subjects</h3>
              <div className="space-y-3 pr-1">
                {subjectsHierarchy.slice(0, showAllSubjects ? subjectsHierarchy.length : 5).map((subj, idx) => {
                  const isExpanded = expandedSubjects.includes(subj.name);
                  const hasSub = subj.subItems && subj.subItems.length > 0;
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between group">
                        <label className="flex items-center gap-3 text-slate-600 hover:text-slate-900 cursor-pointer transition-colors text-sm flex-grow">
                          <input 
                            type="checkbox"
                            checked={selectedSubjects.includes(subj.name)}
                            onChange={() => handleSubjectChange(subj.name)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300 accent-primary"
                          />
                          <span className={selectedSubjects.includes(subj.name) ? "font-semibold text-slate-900" : ""}>{subj.name}</span>
                        </label>
                        {hasSub && (
                          <button 
                            onClick={(e) => toggleSubjectExpand(subj.name, e)}
                            className="p-1 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                            title={isExpanded ? "Collapse" : "Expand"}
                          >
                            <i className={`bi bi-chevron-down text-xs block transition-transform duration-300 ${isExpanded ? 'rotate-180 text-primary font-bold' : ''}`}></i>
                          </button>
                        )}
                      </div>
                      
                      {/* Expanded Sub-items */}
                      {hasSub && isExpanded && (
                        <div className="pl-6 space-y-2 border-l border-slate-100 ml-2 animate-fade-in">
                          {subj.subItems.map((sub, sIdx) => (
                            <label key={sIdx} className="flex items-center gap-3 text-slate-500 hover:text-slate-900 cursor-pointer transition-colors text-sm">
                              <input 
                                type="checkbox"
                                checked={selectedSubSubjects.includes(sub)}
                                onChange={() => handleSubSubjectChange(sub)}
                                className="w-3.5 h-3.5 rounded text-primary focus:ring-primary border-slate-300 accent-primary"
                              />
                              <span className={selectedSubSubjects.includes(sub) ? "font-semibold text-slate-800" : ""}>{sub}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {subjectsHierarchy.length > 5 && (
                  <button 
                    onClick={() => setShowAllSubjects(!showAllSubjects)}
                    className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2 block"
                  >
                    {showAllSubjects ? (
                      <>Show less <i className="bi bi-chevron-up text-[10px]"></i></>
                    ) : (
                      <>Show more <i className="bi bi-chevron-down text-[10px]"></i></>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Universities Filter */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Universities</h3>
              <div className="space-y-2.5">
                {universitiesList.slice(0, showAllUniversities ? universitiesList.length : 5).map((uni, idx) => (
                  <label key={idx} className="flex items-center gap-3 text-slate-600 hover:text-slate-900 cursor-pointer transition-colors text-sm">
                    <input 
                      type="checkbox"
                      checked={selectedUniversities.includes(uni)}
                      onChange={() => handleUniversityChange(uni)}
                      className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300 accent-primary"
                    />
                    <span>{uni}</span>
                  </label>
                ))}

                {universitiesList.length > 5 && (
                  <button 
                    onClick={() => setShowAllUniversities(!showAllUniversities)}
                    className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2"
                  >
                    {showAllUniversities ? (
                      <>Show less <i className="bi bi-chevron-up text-[10px]"></i></>
                    ) : (
                      <>Show more <i className="bi bi-chevron-down text-[10px]"></i></>
                    )}
                  </button>
                )}
              </div>
            </div>

          </aside>

          {/* Right Area: Degree cards grid */}
          <section className="lg:col-span-3 space-y-6">
            
            {/* Toolbar (Total Results + Sort) */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white border border-slate-200/80 px-6 py-4 rounded-2xl shadow-sm gap-4">
              <div className="text-slate-700 font-medium">
                Showing <span className="text-primary font-bold">{filteredDegrees.length}</span> online degrees
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 whitespace-nowrap">Sort by:</span>
                <div className="relative flex items-center">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-xl py-1.5 pl-3 pr-8 focus:outline-none focus:border-primary transition-all cursor-pointer pr-9"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="name-asc">Alphabetical (A-Z)</option>
                    <option value="rating-desc">Rating (High to Low)</option>
                  </select>
                  <i className="bi bi-chevron-down absolute right-3 pointer-events-none text-[10px] text-slate-500"></i>
                </div>
              </div>
            </div>

            {/* Active Filter Badges */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 items-center bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-bold mr-1">Active filters:</span>
                
                {searchQuery !== '' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 pl-2.5 pr-1.5 py-1 rounded-full border border-slate-200">
                    Keyword: "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="hover:text-primary text-slate-400 p-0.5 cursor-pointer">
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  </span>
                )}

                {selectedAwards.map((award, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-50 text-primary pl-2.5 pr-1.5 py-1 rounded-full border border-blue-100">
                    {award}
                    <button onClick={() => handleAwardChange(award)} className="hover:text-primary-hover text-primary/60 p-0.5 cursor-pointer">
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  </span>
                ))}

                {selectedSubjects.map((subject, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-50 text-indigo-700 pl-2.5 pr-1.5 py-1 rounded-full border border-indigo-100">
                    {subject}
                    <button onClick={() => handleSubjectChange(subject)} className="hover:text-indigo-800 text-indigo-400/80 p-0.5 cursor-pointer">
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  </span>
                ))}

                {selectedSubSubjects.map((sub, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-xs font-semibold bg-sky-50 text-sky-700 pl-2.5 pr-1.5 py-1 rounded-full border border-sky-100">
                    {sub}
                    <button onClick={() => handleSubSubjectChange(sub)} className="hover:text-sky-800 text-sky-400/80 p-0.5 cursor-pointer">
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  </span>
                ))}

                {selectedUniversities.map((uni, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 pl-2.5 pr-1.5 py-1 rounded-full border border-slate-200">
                    {uni}
                    <button onClick={() => handleUniversityChange(uni)} className="hover:text-slate-800 text-slate-400 p-0.5 cursor-pointer">
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  </span>
                ))}

                <button 
                  onClick={handleClearFilters}
                  className="text-xs text-primary font-bold hover:underline cursor-pointer ml-auto"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Cards Grid */}
            {filteredDegrees.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDegrees.map((degree, idx) => {
                  // Define the three cycling colors: blue, green, pink
                  const CARD_THEMES = [
                    {
                      name: 'blue',
                      border: 'border-t-4 border-[#0d62b2]',
                      text: 'text-[#0d62b2]',
                      btn: 'bg-[#0d62b2] hover:bg-[#0a4f91] text-white',
                      hoverBg: 'bg-[#0d62b2]',
                      shadow: 'shadow-blue-50/50',
                      colorHex: '#0d62b2'
                    },
                    {
                      name: 'green',
                      border: 'border-t-4 border-[#00b294]',
                      text: 'text-[#00b294]',
                      btn: 'bg-[#00b294] hover:bg-[#008f77] text-white',
                      hoverBg: 'bg-[#00b294]',
                      shadow: 'shadow-emerald-50/50',
                      colorHex: '#00b294'
                    },
                    {
                      name: 'pink',
                      border: 'border-t-4 border-[#e6007e]',
                      text: 'text-[#e6007e]',
                      btn: 'bg-[#e6007e] hover:bg-[#b80064] text-white',
                      hoverBg: 'bg-[#e6007e]',
                      shadow: 'shadow-pink-50/50',
                      colorHex: '#e6007e'
                    }
                  ];

                  const theme = CARD_THEMES[idx % 3];
                  
                  // Extract initials for stylized logo
                  const initials = degree.university.split(' ').map(w => w[0]).join('').substring(0, 3).toUpperCase();

                  return (
                    <article 
                      key={degree.id} 
                      onClick={() => setActiveCourseDetails(degree)}
                      className={`group relative flex flex-col justify-between bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer min-h-[360px] ${theme.border}`}
                    >
                      {/* --- A. DEFAULT CARD STATE --- */}
                      <div className="p-6 flex-grow flex flex-col justify-between h-full space-y-4 group-hover:opacity-0 transition-opacity duration-300">
                        {/* Header: Category + University Logo */}
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold uppercase tracking-wider ${theme.text}`}>
                            {degree.subject}
                          </span>
                          <div className="border border-slate-200 rounded px-2 py-0.5 text-[9px] font-extrabold tracking-widest text-slate-400 bg-slate-50 uppercase">
                            {initials}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-extrabold text-slate-800 text-lg leading-snug line-clamp-3 flex-grow pt-2">
                          {degree.title}
                        </h3>

                        {/* Metadata & Actions */}
                        <div className="space-y-3 pt-3 border-t border-slate-100">
                          {/* Level */}
                          <div className="text-slate-500 text-xs font-medium flex items-center gap-2">
                            <i className="bi bi-mortarboard text-slate-400 text-sm"></i>
                            <span>{degree.level}</span>
                          </div>
                          
                          {/* Duration */}
                          <div className="text-slate-500 text-xs font-medium flex items-center gap-2">
                            <i className="bi bi-calendar-event text-slate-400 text-sm"></i>
                            <span>{degree.duration}</span>
                          </div>
                        </div>

                        {/* More Info CTA Button */}
                        <div className={`w-full text-center font-bold py-2.5 rounded-xl text-sm transition-all duration-300 mt-4 ${theme.btn}`}>
                          MORE INFO
                        </div>
                      </div>

                      {/* --- B. HOVER CARD STATE (OVERLAY) --- */}
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6 text-white ${theme.hoverBg}`}>
                        {/* Header: Category + Plus Circle Icon */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-white/95">
                            {degree.subject}
                          </span>
                          <div className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center">
                            <i className="bi bi-plus-lg text-xs"></i>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-extrabold text-white text-lg leading-snug line-clamp-3">
                          {degree.title}
                        </h3>

                        {/* Fact Sheet */}
                        <div className="space-y-3 pt-2">
                          {/* Duration */}
                          <div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-white/60">Duration:</div>
                            <div className="text-sm font-semibold">Minimum: {degree.duration}</div>
                          </div>

                          {/* Start Date */}
                          <div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-white/60">Start Dates:</div>
                            <div className="text-sm font-semibold">October 2026</div>
                          </div>
                        </div>

                        {/* Price & White CTA Button */}
                        <div className="pt-4 flex flex-col gap-3">
                          {/* Price */}
                          <div className="text-2xl font-extrabold tracking-tight">
                            {degree.fees.split(' ')[0].replace('£', '₹')} {/* Grab just the price, e.g. ₹14,500 */}
                          </div>
                          
                          {/* White Button */}
                          <div 
                            className="bg-white text-center font-bold py-2.5 rounded-xl text-sm transition-colors duration-300 shadow-sm"
                            style={{ color: theme.colorHex }}
                          >
                            MORE INFO
                          </div>
                        </div>
                      </div>

                    </article>
                  );
                })}
              </div>
            ) : (
              // Empty State
              <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center shadow-sm space-y-4 max-w-lg mx-auto">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center text-2xl mx-auto border border-blue-100">
                  <i className="bi bi-search-asterisk"></i>
                </div>
                <h3 className="text-lg font-bold text-slate-900">No degrees match your search</h3>
                <p className="text-sm text-slate-500">
                  Try adjusting or clearing your filters, or search for broader keywords like "Master's" or "Engineering".
                </p>
                <button 
                  onClick={handleClearFilters}
                  className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors mt-2"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* 4. Details Drawer / Overlay */}
      {activeCourseDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-xs transition-opacity duration-300">
          {/* Overlay closing zone */}
          <div className="absolute inset-0" onClick={() => setActiveCourseDetails(null)}></div>
          
          {/* Panel */}
          <div className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-slide-left border-l border-slate-100">
            <div>
              {/* Image banner */}
              <div className="relative h-60 bg-slate-100">
                <img 
                  src={activeCourseDetails.image} 
                  alt={activeCourseDetails.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <button 
                  onClick={() => setActiveCourseDetails(null)}
                  className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
                <span className="absolute bottom-4 left-6 text-white text-xs font-bold tracking-wide uppercase bg-primary px-3 py-1 rounded-full">
                  {activeCourseDetails.subject}
                </span>
              </div>

              {/* Course details metadata */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="text-primary font-bold text-sm uppercase tracking-wider mb-1">{activeCourseDetails.level}</div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">{activeCourseDetails.title}</h2>
                  <div className="text-slate-500 font-medium mt-2 flex items-center gap-2">
                    <i className="bi bi-bank text-sm"></i> {activeCourseDetails.university}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 self-start text-sm">
                  <i className="bi bi-star-fill text-amber-400"></i>
                  <span className="font-bold text-slate-800">{activeCourseDetails.rating}</span>
                  <span className="text-slate-400">({activeCourseDetails.reviews} reviews)</span>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Course Overview</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{activeCourseDetails.description}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{activeCourseDetails.details}</p>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                    <div className="text-slate-400 uppercase tracking-wider font-semibold mb-1">Duration</div>
                    <div className="text-slate-800 font-bold text-sm flex items-center gap-1">
                      <i className="bi bi-clock text-slate-500"></i> {activeCourseDetails.duration}
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                    <div className="text-slate-400 uppercase tracking-wider font-semibold mb-1">Learning Pace</div>
                    <div className="text-slate-800 font-bold text-sm flex items-center gap-1">
                      <i className="bi bi-graph-up-arrow text-slate-500"></i> {activeCourseDetails.pace}
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                    <div className="text-slate-400 uppercase tracking-wider font-semibold mb-1">Tuition Fees</div>
                    <div className="text-slate-800 font-bold text-sm flex items-center gap-1">
                      <i className="bi bi-cash-stack text-slate-500"></i> {activeCourseDetails.fees.replace('£', '₹')}
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                    <div className="text-slate-400 uppercase tracking-wider font-semibold mb-1">Awarding Body</div>
                    <div className="text-slate-800 font-bold text-sm flex items-center gap-1">
                      <i className="bi bi-mortarboard text-slate-500"></i> {activeCourseDetails.level}
                    </div>
                  </div>
                </div>

                {/* Requirements */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Key Admission Requirements</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{activeCourseDetails.entryRequirements}</p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center gap-4">
              <button 
                onClick={() => {
                  setEnquiryForm(prev => ({ ...prev, degreeId: activeCourseDetails.id }));
                  setEnquirySuccess(false);
                  setEnquiryOpen(true);
                }}
                className="bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 rounded-full transition-all text-sm shadow-md hover:shadow-lg shadow-blue-100 flex-1 flex items-center justify-center gap-1 cursor-pointer"
              >
                Enquire Now <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Enquiry Modal Form Overlay */}
      {enquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-zoom-in">
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 relative">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <i className="bi bi-chat-text text-primary"></i> Degree Enquiry
              </h3>
              <p className="text-xs text-slate-400 mt-1">Get detailed course structure, syllabus and scholarship eligibility directly to your mailbox.</p>
              <button 
                onClick={() => setEnquiryOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <i className="bi bi-x-lg text-sm"></i>
              </button>
            </div>

            {/* Content Form / Success Message */}
            <div className="p-6">
              {enquirySuccess ? (
                // Success screen
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-full flex items-center justify-center text-3xl mx-auto animate-bounce">
                    <i className="bi bi-check-circle-fill"></i>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-slate-900">Enquiry Submitted!</h4>
                    <p className="text-sm text-slate-500">We have received your details. One of our admission experts will reach out to you shortly.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEnquiryOpen(false);
                      setEnquirySuccess(false);
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-2 rounded-full text-sm mt-4 cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                // Standard form
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Jane Doe"
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. jane.doe@example.com"
                      value={enquiryForm.email}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">Select Degree of Interest</label>
                    <select 
                      value={enquiryForm.degreeId}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, degreeId: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors cursor-pointer"
                    >
                      <option value="">-- General Inquiry --</option>
                      {DEGREES_DATA.map((deg) => (
                        <option key={deg.id} value={deg.id}>{deg.title} ({deg.university})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">Message</label>
                    <textarea 
                      rows="3"
                      placeholder="Ask us about tuition fees, schedule options, or credit transfers..."
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl transition-all shadow-md mt-6 cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Footer Section */}
      <footer className="bg-slate-900 text-slate-400 text-sm py-12 mt-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-3 col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 text-primary">
                <i className="bi bi-mortarboard-fill text-2xl"></i>
                <span className="font-extrabold text-lg text-white">Edeco</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                Created to make higher education flexible and accessible. Partnered with top global universities.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Key Disciplines</h4>
              <ul className="space-y-1 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Business Administration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Computer Science</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Healthcare & Medicine</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Engineering & Tech</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Credentials</h4>
              <ul className="space-y-1 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Master's Degrees</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bachelor's Degrees</a></li>
                <li><a href="#" className="hover:text-white transition-colors">MBAs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Higher Certifications</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Contact Us</h4>
              <p className="text-xs text-slate-500">
                Email: study@edeco.com<br />
                Phone: +44 20 7946 0958
              </p>
              <div className="flex gap-3 pt-2 text-base">
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="bi bi-youtube"></i></a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Edeco Online. All rights reserved. Designed with React and Tailwind CSS.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
