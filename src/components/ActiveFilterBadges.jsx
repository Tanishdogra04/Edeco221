export default function ActiveFilterBadges({
  searchQuery,
  setSearchQuery,
  selectedAwards,
  handleAwardChange,
  selectedSubjects,
  handleSubjectChange,
  selectedSubSubjects,
  handleSubSubjectChange,
  selectedUniversities,
  handleUniversityChange,
  handleClearFilters,
  hasActiveFilters
}) {
  if (!hasActiveFilters) return null;

  return (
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
        className="text-xs text-primary font-bold hover:underline cursor-pointer ml-auto text-right"
      >
        Clear all
      </button>
    </div>
  );
}
