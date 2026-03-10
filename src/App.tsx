/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  ArrowRight, 
  Download, 
  ChevronLeft,
  ArrowUpRight,
  X
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  date: string;
  location: string;
  program: string;
  role: string;
  concept: string;
  image: string;
  details: string[];
}

type View = 'home' | 'about' | 'works' | 'project' | 'contact';

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Urban Oasis',
    subtitle: '종로구 익선동 복합문화공간 설계',
    type: 'Academic Project (설계스튜디오)',
    date: '2023.03 - 2023.06',
    location: '서울특별시 종로구 익선동',
    program: '문화 및 집회시설, 근린생활시설',
    role: 'Individual Work (개인작)',
    concept: '주변 맥락과의 단절을 해소하기 위해 1층을 필로티로 비워 퍼블릭 스페이스를 조성하고, 아트리움을 통해 자연광을 건물 깊숙이 끌어들였습니다. 익선동의 좁은 골목길의 정취를 수직적으로 확장하여 시민들이 머무를 수 있는 입체적인 정원을 제안합니다.',
    image: 'https://picsum.photos/seed/arch1/800/1200',
    details: [
      'https://picsum.photos/seed/arch1-1/1200/800',
      'https://picsum.photos/seed/arch1-2/1200/800',
      'https://picsum.photos/seed/arch1-3/1200/800'
    ]
  },
  {
    id: '02',
    title: 'The Breathing House',
    subtitle: '기후 변화에 대응하는 친환경 공동주택 제안',
    type: 'Competition (공모전)',
    date: '2024.01 - 2024.02',
    location: '경기도 성남시 판교동',
    program: '공동주택',
    role: 'Team Work (Design Lead, 50%)',
    concept: '맞통풍 구조와 루버(Louver) 시스템을 활용하여 에너지를 절약하고, 거주자 간의 소통을 유도하는 공용 테라스를 층별로 교차 배치하였습니다. 자연과 주거 공간의 경계를 허물어 도심 속에서도 숲의 숨결을 느낄 수 있는 지속 가능한 주거 모델을 목표로 합니다.',
    image: 'https://picsum.photos/seed/arch2/800/1200',
    details: [
      'https://picsum.photos/seed/arch2-1/1200/800',
      'https://picsum.photos/seed/arch2-2/1200/800',
      'https://picsum.photos/seed/arch2-3/1200/800'
    ]
  },
  {
    id: '03',
    title: 'Vertical Forest',
    subtitle: '도심 속 수직 녹화 오피스 빌딩',
    type: 'Academic Project',
    date: '2022.09 - 2022.12',
    location: '서울특별시 강남구 테헤란로',
    program: '업무시설',
    role: 'Individual Work',
    concept: '고밀도 오피스 지구의 삭막함을 해결하기 위해 건물 외벽에 수직 숲을 조성했습니다. 각 층마다 발코니 정원을 배치하여 업무 효율을 높이고 도시 열섬 현상을 완화하는 친환경 랜드마크를 제안합니다.',
    image: 'https://picsum.photos/seed/arch3/800/1200',
    details: [
      'https://picsum.photos/seed/arch3-1/1200/800',
      'https://picsum.photos/seed/arch3-2/1200/800'
    ]
  },
  {
    id: '04',
    title: 'Nexus Library',
    subtitle: '지역 사회를 잇는 지식의 허브',
    type: 'Competition',
    date: '2023.07 - 2023.08',
    location: '인천광역시 미추홀구',
    program: '교육연구시설 (도서관)',
    role: 'Team Work (Concept Design, 40%)',
    concept: '전통적인 도서관의 폐쇄성을 탈피하고 지역 주민들이 자유롭게 교류할 수 있는 개방형 지식 플랫폼을 추구합니다. 경사진 대지를 활용한 계단식 열람실은 독서와 휴식, 소통이 공존하는 유연한 공간을 제공합니다.',
    image: 'https://picsum.photos/seed/arch4/800/1200',
    details: [
      'https://picsum.photos/seed/arch4-1/1200/800',
      'https://picsum.photos/seed/arch4-2/1200/800'
    ]
  }
];

const SKILLS = ['AutoCAD', 'SketchUp', 'Rhino', 'Revit', 'Adobe CS', 'D5'];

// --- Components ---

const ProjectPoster: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <motion.div
      className="relative flex-shrink-0 w-[180px] md:w-[240px] h-[270px] md:h-[360px] cursor-pointer perspective-container group"
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
    >
      <div className="tilted-poster w-full h-full relative overflow-hidden rounded-lg shadow-2xl border border-white/10">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <span className="font-mono text-[10px] opacity-70 mb-2 block">{project.id}</span>
          <h3 className="text-xl font-bold mb-1 leading-tight">{project.title}</h3>
          <p className="text-[10px] opacity-80 line-clamp-1">{project.subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [carouselX, setCarouselX] = useState(0);
  
  useEffect(() => {
    if (currentView !== 'home') return;
    
    const animate = () => {
      setCarouselX(prev => {
        const next = prev - 0.2; // Slower speed (was 0.5)
        if (next < -1088) return 0;
        return next;
      });
      requestAnimationFrame(animate);
    };
    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [currentView]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('project');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col justify-center"
          >
            <div className="relative w-full">
              <motion.div 
                className="flex gap-8 px-12"
                style={{ x: carouselX }}
              >
                {[...PROJECTS, ...PROJECTS].map((project, idx) => (
                  <ProjectPoster 
                    key={`${project.id}-${idx}`} 
                    project={project} 
                    onClick={() => handleProjectClick(project)}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        );
      
      case 'about':
        return (
          <motion.div 
            key="about"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full overflow-y-auto pt-32 pb-32 px-6 md:px-24"
          >
            <div className="max-w-2xl mx-auto space-y-20">
              <div className="space-y-4">
                <h2 className="text-2xl font-display font-bold tracking-tighter">About Me</h2>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  저는 도심 속 유휴 공간을 활용하여 지역 사회에 활력을 불어넣는 도시 재생과 친환경 건축에 관심이 많은 예비 건축가입니다. 
                  문제를 분석하고 공간적 해결책을 도출하는 과정을 즐깁니다.
                </p>
                <div className="flex flex-wrap gap-4 pt-2 border-t border-neutral-100">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail size={14} className="text-neutral-400" />
                    <span className="font-bold">your.email@inha.edu</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone size={14} className="text-neutral-400" />
                    <span className="font-bold">010-XXXX-XXXX</span>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Education</h3>
                  <p className="text-lg font-bold">인하대학교 건축학부 건축학전공</p>
                  <p className="text-sm text-neutral-500">2020.03 - 현재, 4학년 재학 중</p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILLS.map(skill => (
                      <span key={skill} className="px-2 py-1 bg-neutral-100 rounded-lg text-[10px] font-bold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'contact':
        return (
          <motion.div 
            key="contact"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="h-full overflow-y-auto pt-32 pb-20 px-6 md:px-24"
          >
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-neutral-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3165.4321!2d126.6510!3d37.4494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357b7940!2sInha%20University!5e0!3m2!1sen!2skr!4v1234567890"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h2 className="text-3xl font-display font-bold tracking-tighter">Get in Touch</h2>
                  <p className="text-lg text-neutral-500 leading-relaxed font-medium">
                    새로운 프로젝트 제안이나 협업 문의는 언제든 환영합니다. 
                    아래 폼을 통해 메시지를 남겨주시면 확인 후 연락드리겠습니다.
                  </p>
                  <div className="pt-4 border-t border-neutral-100">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Email Address</p>
                    <a href="mailto:carotlu0623@gmail.com" className="text-xl font-bold hover:underline">carotlu0623@gmail.com</a>
                  </div>
                </div>

                <form className="space-y-4 bg-neutral-50 p-6 rounded-2xl" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Name</label>
                    <input type="text" className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="Your Name" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Email</label>
                    <input type="email" className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="your@email.com" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Message</label>
                    <textarea rows={3} className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 resize-none" placeholder="How can I help you?"></textarea>
                  </div>
                  <button className="w-full bg-black text-white rounded-lg py-3 font-bold text-sm hover:bg-neutral-800 transition-all flex justify-center items-center gap-2">
                    <span>Send Message</span>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        );

      case 'works':
        return (
          <motion.div 
            key="works"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full overflow-y-auto pt-32 pb-20 px-6 md:px-24"
          >
            <div className="max-w-7xl mx-auto">
              <h2 className="text-7xl font-display font-bold tracking-tighter mb-16">Selected Works</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {PROJECTS.map(project => (
                  <motion.div 
                    key={project.id}
                    whileHover={{ y: -10 }}
                    onClick={() => handleProjectClick(project)}
                    className="cursor-pointer group"
                  >
                    <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-100 mb-8 shadow-lg">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-sm font-bold text-neutral-400 mb-2 block">{project.id}</span>
                    <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                    <p className="text-xl text-neutral-500">{project.subtitle}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'project':
        if (!selectedProject) return null;
        return (
          <motion.div 
            key="project"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full overflow-y-auto pt-32 pb-20 px-6 md:px-24"
          >
            <div className="max-w-7xl mx-auto">
              <button 
                onClick={() => setCurrentView('works')}
                className="flex items-center gap-2 text-xl font-bold mb-12 hover:translate-x-[-4px] transition-transform"
              >
                <ChevronLeft size={24} />
                <span>Back to Works</span>
              </button>

              <div className="grid lg:grid-cols-3 gap-20">
                <div className="lg:col-span-1 space-y-12">
                  <div>
                    <span className="text-xl font-bold text-neutral-300 mb-4 block">{selectedProject.id}</span>
                    <h2 className="text-7xl font-display font-bold leading-tight mb-4">{selectedProject.title}</h2>
                    <p className="text-3xl text-neutral-500 font-medium italic">{selectedProject.subtitle}</p>
                  </div>

                  <div className="space-y-6 pt-12 border-t border-neutral-100">
                    {[
                      ['Type', selectedProject.type],
                      ['Date', selectedProject.date],
                      ['Location', selectedProject.location],
                      ['Program', selectedProject.program],
                      ['Role', selectedProject.role],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-3 text-lg">
                        <span className="text-neutral-400 font-bold uppercase text-sm">{label}</span>
                        <span className="col-span-2 font-medium">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-12">
                    <h4 className="text-xl font-bold mb-6 flex items-center gap-4">
                      <span className="w-10 h-[2px] bg-black"></span>
                      Design Concept
                    </h4>
                    <p className="text-2xl text-neutral-600 leading-relaxed font-medium italic">
                      {selectedProject.concept}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-12">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={selectedProject.image} 
                      alt={selectedProject.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {selectedProject.details.map((detail, idx) => (
                      <div key={idx} className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                        <img 
                          src={detail} 
                          alt="detail" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* --- Navigation --- */}
      <nav className="fixed top-0 left-0 w-full z-50 px-10 py-8 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-neutral-100">
        <div 
          className="flex flex-col cursor-pointer"
          onClick={() => setCurrentView('home')}
        >
          <span className="font-display text-4xl font-black tracking-tighter">ARCHI</span>
          <span className="text-[12px] font-black uppercase tracking-[0.4em] opacity-30">Portfolio 2026</span>
        </div>
        
        <div className="hidden md:flex gap-16 text-lg font-display font-black uppercase tracking-widest">
          <button 
            onClick={() => setCurrentView('about')}
            className={`hover:opacity-50 transition-opacity ${currentView === 'about' ? 'underline underline-offset-8 decoration-4' : ''}`}
          >
            About
          </button>
          <button 
            onClick={() => setCurrentView('works')}
            className={`hover:opacity-50 transition-opacity ${currentView === 'works' || currentView === 'project' ? 'underline underline-offset-8 decoration-4' : ''}`}
          >
            Works
          </button>
          <button 
            onClick={() => setCurrentView('contact')}
            className={`hover:opacity-50 transition-opacity ${currentView === 'contact' ? 'underline underline-offset-8 decoration-4' : ''}`}
          >
            Contact
          </button>
        </div>

        <div className="text-sm font-bold opacity-30">
          {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} Incheon, KR
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main className="h-full w-full">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>

      {/* Footer Info (Hidden on Home) */}
      {currentView !== 'home' && (
        <footer className="fixed bottom-0 left-0 w-full px-10 py-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest opacity-30 pointer-events-none">
          <p>© 2026 KIM GUN-CHUK. All rights reserved.</p>
          <div className="flex gap-8">
            <span>Inha University</span>
            <span>Architecture</span>
          </div>
        </footer>
      )}
    </div>
  );
}
