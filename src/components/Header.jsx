import { awardsList, subjectsHierarchy } from '../data/degrees';

// Map subjectsHierarchy to a flat list for navbar Dropdown compatibility
const subjectsList = subjectsHierarchy.map(s => s.name);

export default function Header({
  selectedSubjects,
  handleSubjectChange,
  selectedAwards,
  handleAwardChange,
  onEnquireClick
}) {
  return (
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
            onClick={onEnquireClick}
            className="bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-300 transform active:scale-95 shadow-md shadow-blue-100 hover:shadow-lg"
          >
            Enquire
          </button>
        </div>
      </div>
    </header>
  );
}
