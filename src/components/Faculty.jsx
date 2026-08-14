import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, GraduationCap, Clock, Mail, UserCheck, User } from 'lucide-react';
import facultyData from '../data/faculty';
import Modal from './Modal';
import SafeImage from './SafeImage';

const departments = ["All", "Administration", "Sciences", "Mathematics", "Early Years", "Humanities", "Athletics", "Arts"];

const Faculty = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Filters logic
  const filteredFaculty = facultyData.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          member.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          member.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'All' || member.department === selectedDept;
    
    return matchesSearch && matchesDept;
  });

  return (
    <section id="faculty" className="py-24 bg-slate-50 relative">
      <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            Our Educators
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            Meet Our Exceptional Faculty
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-2xl text-sm sm:text-base leading-relaxed mt-2">
            Our teachers are graduates from global top-tier institutions, dedicated to fostering scientific inquiry, literacy, and creative thinking.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col gap-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-md mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search teacher by name or subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 bg-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-sm transition-colors"
              />
            </div>

            {/* Department Quick Filter Tabs */}
            <div className="md:col-span-8 flex gap-2 overflow-x-auto pb-1 scrollbar-none shrink-0">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus:outline-none ${
                    selectedDept === dept
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800 border border-slate-200/50'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Faculty Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredFaculty.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo & Position */}
                <div>
                  <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      fallbackIcon={User}
                    />
                    <div className="absolute bottom-3 left-3 bg-primary-dark/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-white/5">
                      {member.position}
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-bold text-slate-800 text-base leading-tight font-display">{member.name}</h3>
                    <p className="text-xs text-accent font-semibold leading-none">{member.subject}</p>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mt-1">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* View Details Button */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedTeacher(member)}
                    className="w-full py-2 bg-slate-50 hover:bg-accent hover:text-primary-dark text-slate-600 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors border border-slate-100 cursor-pointer focus:outline-none"
                  >
                    View Profile
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {filteredFaculty.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center text-center py-12 gap-2 text-slate-400">
              <Search className="w-12 h-12 stroke-[1.5]" />
              <h4 className="font-bold text-slate-600 text-lg font-display">No Faculty Found</h4>
              <p className="text-slate-400 text-sm max-w-sm">No teacher matches the search query "{searchQuery}" or department filter.</p>
            </div>
          )}
        </div>

      </div>

      {/* Teacher Profile Detail Modal */}
      <Modal
        isOpen={selectedTeacher !== null}
        onClose={() => setSelectedTeacher(null)}
        title={selectedTeacher ? `${selectedTeacher.name} | Faculty Profile` : ''}
        size="lg"
      >
        {selectedTeacher && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              
              {/* Photo */}
              <div className="w-full md:w-44 aspect-square rounded-2xl overflow-hidden border border-slate-100 shadow-md shrink-0 bg-slate-100">
                <SafeImage
                  src={selectedTeacher.image}
                  alt={selectedTeacher.name}
                  className="w-full h-full object-cover"
                  fallbackIcon={User}
                />
              </div>

              {/* Basic Details */}
              <div className="flex-1 flex flex-col gap-3">
                <div className="flex flex-col">
                  <h4 className="font-bold text-slate-800 text-xl font-display leading-tight">{selectedTeacher.name}</h4>
                  <p className="text-sm text-accent font-bold mt-0.5">{selectedTeacher.position}</p>
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider font-mono mt-0.5">{selectedTeacher.department} Department</p>
                </div>
                
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-start gap-2.5 text-xs text-slate-600">
                    <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
                    <span><strong className="text-slate-700">Education:</strong> {selectedTeacher.education}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span><strong className="text-slate-700">Experience:</strong> {selectedTeacher.experience}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <a href={`mailto:${selectedTeacher.email}`} className="text-primary hover:underline font-medium">{selectedTeacher.email}</a>
                  </div>
                </div>
              </div>

            </div>

            {/* Biography */}
            <div className="flex flex-col gap-2 border-t border-slate-100 pt-5 text-slate-600 text-sm">
              <h5 className="font-bold text-slate-800 text-base font-display flex items-center gap-1.5 leading-none mb-1">
                <UserCheck className="w-4 h-4 text-accent" />
                Biography
              </h5>
              <p className="leading-relaxed">{selectedTeacher.bio}</p>
            </div>

            {/* Modal Controls */}
            <div className="flex justify-end border-t border-slate-100 pt-4 mt-2">
              <button
                onClick={() => setSelectedTeacher(null)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer focus:outline-none"
              >
                Close Profile
              </button>
            </div>

          </div>
        )}
      </Modal>

    </section>
  );
};

export default Faculty;
