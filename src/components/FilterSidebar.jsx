import { useState } from 'react';
import { awardsList, subjectsHierarchy, universitiesList } from '../data/degrees';

export default function FilterSidebar({
  selectedAwards,
  handleAwardChange,
  selectedSubjects,
  handleSubjectChange,
  selectedSubSubjects,
  handleSubSubjectChange,
  selectedUniversities,
  handleUniversityChange
}) {
  const [showAllAwards, setShowAllAwards] = useState(false);
  const [showAllSubjects, setShowAllSubjects] = useState(false);
  const [showAllUniversities, setShowAllUniversities] = useState(false);
  const [expandedSubjects, setExpandedSubjects] = useState(["Data Analytics"]);

  const toggleSubjectExpand = (subjName, e) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedSubjects(prev =>
      prev.includes(subjName) ? prev.filter(s => s !== subjName) : [...prev, subjName]
    );
  };

  return (
    <aside className="lg:col-span-1 mb-8 lg:mb-0 space-y-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm self-start">
      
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
              className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2 cursor-pointer"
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
              className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2 block cursor-pointer"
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
              className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline mt-2 cursor-pointer"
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
  );
}
