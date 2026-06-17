import { useState, useMemo } from 'react';
import { DEGREES_DATA, subjectsHierarchy } from '../data/degrees';
import Header from '../components/Header';
import FilterSidebar from '../components/FilterSidebar';
import ActiveFilterBadges from '../components/ActiveFilterBadges';
import DegreeCard from '../components/DegreeCard';
import DetailDrawer from '../components/DetailDrawer';
import EnquiryModal from '../components/EnquiryModal';

export default function Home() {
  // Filters State
  const [selectedAwards, setSelectedAwards] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedSubSubjects, setSelectedSubSubjects] = useState([]);
  const [selectedUniversities, setSelectedUniversities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const sortBy = 'relevance';

  // Interactive UI Toggles
  const [activeCourseDetails, setActiveCourseDetails] = useState(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDegreeId, setEnquiryDegreeId] = useState('');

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
      result.sort((a, b) => a.duration.localeCompare(b.duration));
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedAwards, selectedSubjects, selectedSubSubjects, selectedUniversities, sortBy]);

  const hasActiveFilters = useMemo(() => {
    return (
      selectedAwards.length > 0 ||
      selectedSubjects.length > 0 ||
      selectedSubSubjects.length > 0 ||
      selectedUniversities.length > 0 ||
      searchQuery !== ''
    );
  }, [selectedAwards, selectedSubjects, selectedSubSubjects, selectedUniversities, searchQuery]);

  // Handle open enquiry modal general/specific
  const openEnquiryModal = (degreeId = '') => {
    setEnquiryDegreeId(degreeId);
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">

      {/* 1. Header Navigation Bar */}
      <Header
        selectedSubjects={selectedSubjects}
        handleSubjectChange={handleSubjectChange}
        selectedAwards={selectedAwards}
        handleAwardChange={handleAwardChange}
        onEnquireClick={() => openEnquiryModal('')}
      />

      {/* 2. Title & Search Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 bg-white w-full">
        <div className="lg:grid lg:grid-cols-4 lg:gap-10 items-center">
          {/* Title exactly above the filter bar */}
          <div className="lg:col-span-1 pb-4 lg:pb-0">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Find Your Course
            </h1>
          </div>

          {/* Search Input next to it, aligned with cards grid */}
          <div className="lg:col-span-3 flex justify-start sm:justify-end pb-4 lg:pb-0">
            <div className="relative w-full md:max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter programme by title"
                className="w-full bg-slate-50 border-b border-slate-200 focus:border-primary focus:bg-white rounded-lg py-2 pl-10 pr-4 text-sm outline-none transition-all duration-300"
              />
              <i className="bi bi-search absolute left-3 top-2.5 text-slate-400"></i>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content: Grid & Filters */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
        <div className="lg:grid lg:grid-cols-4 lg:gap-10">

          {/* Sidebar Filters */}
          <FilterSidebar
            selectedAwards={selectedAwards}
            handleAwardChange={handleAwardChange}
            selectedSubjects={selectedSubjects}
            handleSubjectChange={handleSubjectChange}
            selectedSubSubjects={selectedSubSubjects}
            handleSubSubjectChange={handleSubSubjectChange}
            selectedUniversities={selectedUniversities}
            handleUniversityChange={handleUniversityChange}
          />

          {/* Right Area: Degree cards grid */}
          <section className="lg:col-span-3 space-y-6">

            {/* Active Filter Badges */}
            <ActiveFilterBadges
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedAwards={selectedAwards}
              handleAwardChange={handleAwardChange}
              selectedSubjects={selectedSubjects}
              handleSubjectChange={handleSubjectChange}
              selectedSubSubjects={selectedSubSubjects}
              handleSubSubjectChange={handleSubSubjectChange}
              selectedUniversities={selectedUniversities}
              handleUniversityChange={handleUniversityChange}
              handleClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
            />

            {/* Cards Grid */}
            {filteredDegrees.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDegrees.map((degree, idx) => (
                  <DegreeCard
                    key={degree.id}
                    degree={degree}
                    index={idx}
                    onCardClick={setActiveCourseDetails}
                  />
                ))}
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
                  className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors mt-2 cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* 4. Details Drawer / Overlay */}
      <DetailDrawer
        course={activeCourseDetails}
        onClose={() => setActiveCourseDetails(null)}
        onEnquireNowClick={(degreeId) => {
          setActiveCourseDetails(null);
          openEnquiryModal(degreeId);
        }}
      />

      {/* 5. Enquiry Modal Form Overlay */}
      {enquiryOpen && (
        <EnquiryModal
          isOpen={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          initialDegreeId={enquiryDegreeId}
        />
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
