"use client";
import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Building2, Lock, ArrowRight } from "lucide-react";

// --- VERIFIED DATA FROM YOUR EXCEL FILE ---
const STATS = {
  colleges: 208,
  countries: 27
};

const COUNTRIES = ['Argentina', 'Australia', 'Bangladesh', 'China', 'Colombia', 'Egypt', 'Greece', 'India', 'Iran', 'Iraq', 'Italy', 'Malaysia', 'Nepal', 'Peru', 'Poland', 'Russia', 'Saudi Arabia', 'South Korea', 'Spain', 'Sudan', 'Taiwan', 'Ukraine', 'United Kingdom', 'United States', 'Venezuela', 'Vietnam', 'Yemen'];

const COLLEGES = [
  'Aayojan School Of Architecture And Design', 'Abdul Kalam Technical University', 'Ahsanullah University Of Science And Technology', 'Amity School Of Architecture And Planning', 'Amity School Of Architecture And Planning, Noida', 'Amity University', 'Amity University Haryana', 'Amity University, Noida', 'Anant National University', 'Auburn University', 'Banasthali Vidhyapith', 'Bangladesh University Of Engineering And Technology Buet', 'Bharati Vidyapeeth College Of Architecture', 'Bharati Vidyapeeth College Of Architecture, Pune', 'Bharti Vidyapeeth College Of Architecture, Pune', 'Bms College Of Architecture', 'Bms College Of Architecture, Design & Planning', 'Bms School Of Architecture', 'Bms School Of Architecture (Bmssa)', 'Bmssa', 'Bmssa Yelahanka', 'Bnca, Pune', 'Brac University', 'Brick School Of Architecture', 'Brick School Of Architecture Pune', 'Brick School Of Architecture, Pune', 'Budha College Of Higher Education', 'Caad-Chennai Academy Of Architecture And Design', 'Cept University', 'Chandigarh College Of Architecture', 'Chandigarh University', 'Chennai Academy Of Architecture And Design', 'China University Of Petroleum (East China)', 'Chitkara School Of Architecture And Planning', 'Chitkara University, Punjab', 'Chittagong University Of Engineering And Technology', 'Chool Of Planning And Architecture, Bhopal', 'College Of Engineering Trivandrum', 'Cracow University Of Technology', 'Crescent School Of Architecture', 'Csi Institute Of Technology, School Of Planning And Architecture', 'D.C. Patel School Of Architecture (Apied)', 'D.C.Patel School Of Architecture, Apied', 'Dar Al Uloom', 'Dc Patel School Of Architecture', 'Dr. Bhanuben Nanavati College Of Architecture', 'Dr. Bhanuben Nanavati College Of Architecture For Women, Pune', 'Dr.Bhanuben Nanavati College Of Architecture, Pune', 'Dr.Mgr Educational And Research Institute', 'Eastern Mediterranean University, Cyprus', 'Eastern Medittrenean University', 'Escuela Técnica Superior De Arquitectura (Universidad Politécnica De Madrid)', 'Faculty Of Engineering, Ain Shams University', 'German International University', 'German International University In Cairo, Egypt', 'German International University In New Capital Egypt', 'German University In Cairo (Guc)', 'Gitam School Of Architecture', 'Gitam School Of Architecture , Hyderabad', 'Global Institute Of Architecture', 'Gndec School Of Architecture', 'Gndec School Of Architecture,Ludhiana,Punjab', 'Guru Gobind Singh Indraprastha University, Delhi', 'Guru Nanak Dev University', 'Guru Nanak Dev University, Amritsar', 'Guru Nanakdev Engineering College, School Of Architecture, Ludhiana', 'Hindu College Of Design Architecture And Planning', 'Hindu College Of Design, Architecture And Planning, Sonipat', 'Iidea Indus University', 'Indian Institute Of Engineering Science And Technology, Shibpur', 'Integral University , Lucknow', 'Jadavpur University', 'Jbr Architecture College', 'Jd Institute Of Technology', 'Kalinga School Of Architecture And Planning', 'Kamla Raheja Vidyanidhi College Of Architecture, Mumbai', 'Kamla Raheja Vidyanidhi Institute For Architecture And Environmental Studies', 'Kamla Raheja Vidyanidhi Institute Of Architecture', 'Kazan Federal University, Russia', 'Kmea College Of Architecture', 'Kyungpook National University', 'L.S.Raheja School Of Architecture', 'Lj School Of Architecture', 'Lokmanya Tilak Institute Of Architecture And Design Studies', 'Lovely Professional University', 'Lovely School Of Architecture And Design', 'Malaviya National Institute Of Technology , Jaipur', 'Malaviya National Institute Of Technology Jaipur', 'Malaviya National Institute Of Technology, Jaipur', 'Manipal School Of Architecture And Planning', 'Manipal School Of Architecture And Planning, Manipal', 'Manipal University, Jaipur', 'Mbs School Of Planning And Architecture', 'Measi Academy Of Architecture', "Met'S Soa & Id , Nashik", 'Mitadt', 'Mits Gwalior', 'Mohamed Sathak Engineering College', 'Mysore School Of Architecture', 'National Institute Of Technology, Patna', 'National Yang Ming Chiao Tung University', 'Netaji Subhas University Of Technology', 'Netaji Subhas University Of Technology, Dwarka, Delhi- 110078', 'Netaji Subhash University Of Technology', 'Nit Hamirpur', 'Nit Trichy', 'Nitte Institute Of Architecture', 'Northern Private University - Upn', 'October University For Modern Sciences\xa0&\xa0Arts', 'Pdss School Of Architecture, Karnataka', 'Pillai College Of Architecture, New Panvel', 'Pokhara Engineering College', 'Politecnico Di Milano', 'Poornima University', 'Poornima University (Fpa)', 'Psg Institute Of Architecture And Planning', 'Pvpcoa, Pune', 'R V College Of Architecture', "Rachana Sansad'S Academy Of Architecture", "Rachana Sansad'S Academy Of Architecture, Mumbai", 'Rajshahi University Of Engineering & Technology (Ruet)', 'Ramesh Phirodia College Of Architecture', 'Reva School Of Architecture', 'Reva University', 'Reva University School Of Architecture', 'Rv College Of Architecture', 'Rv College Of Architecture , Bengaluru', 'Rv College Of Architecture, Bengaluru', 'Rvs Chennai Padmavathi School Of Architecture', 'Rvs Padmavathi School Of Architecture', 'Rvs Padmavathy School Of Architecture', 'Rvs Padmvathy School Of Architecture', 'Rvs School Of Architecture Chennai', 'S.B.Patil College Of Architecture', 'Saint Petersburg State University Of Industrial Technologies And Design', 'Sal School Of Architecture', 'Sardar Vallabhbhai Patel Institute Of Technology (Svit)', 'Saveetha College Of Architecture And Design', 'School Of Architecture & Planning, Anna University, Chennai', 'School Of Architecture And Planning', 'School Of Architecture And Planning, Anna University', 'School Of Architecture And Planning, Anna University, Chennai.', 'School Of Architecture And Planning,Anna University', 'School Of Architecture, Anant National University', 'School Of Architecture, Kle Technological University, Hubli', 'School Of Planning & Architecture Bhopal', 'School Of Planning & Architecture, New Delhi', 'School Of Planning And Architecture', 'School Of Planning And Architecture , Bhopal', 'School Of Planning And Architecture , Bhopal (Spa Bhopal)', 'School Of Planning And Architecture , New Delhi', 'School Of Planning And Architecture Bhopal', 'School Of Planning And Architecture New Delhi', 'School Of Planning And Architecture Vijayawada', 'School Of Planning And Architecture, Bhopal', 'School Of Planning And Architecture, New Delhi', 'School Of Planning And Architecture, Vijayawada', 'Seed : Apj Abdul Kalam School Of Environmental Design', 'Seed Apj Abdul Kalam School Of Environmental Design', 'Seed- Apj Abdul Kalam School Of Environmental Design', 'Shahid Beheshti University', 'Sheffield Hallam Uni', 'Sheffield Hallam. University', 'Shree Mata Vaishno Devi University', 'Shri Mata Vaishno Devi University', 'Shri Mata Vaishno Devi University, Kakryal, Katra', 'Shri Mata Vaishno Devi University, Katra', 'Shri Mata Vaishno Devi University,Kakryal,Katra', 'Sinhgad College Of Architecture, Vadgaon Bk., Pune, 411041.', 'Sjb School Of Architecture & Planning', 'Sjb School Of Architecture And Planning', "Smef'S Brick Group Of Institutes, Pune", "Smef'S Brick School Of Architecture", 'Smefs Brick School Of Architecture Pune', 'Smt.Kashibai Navale College Of Architecture', 'Srinivas School Of Architecture', 'Srm Institute Of Science And Technology', 'Sushant School Of Art And Architecture', 'Svnit, Surat', 'Swinburne University Of Architecture', 'Technical University Of Crete', 'Thakur School Of Architecture & Planning', 'Thakur School Of Architecture And Planning', 'Thakur School Of Architecture And Planning Mumbai', 'Thakur School Of Planning And Architecture Mumbai', 'Thiagarajar College Of Engineering', 'Thiyagarajar College', 'Uia, Chandigarh University', 'Universidad De Mendoza', 'Universidad De San Buenaventura', 'Universidad Nacional Experimental Del Táchira', 'Universidad Politécnica De Puerto Rico', 'Universiti Sains Islam Malaysia', 'University Of Architecture Ho Chi Minh City', 'University Of Baghdad', 'University Of New South Wales', 'University Of Patras, Department Of Architecture', 'University Of West Attica', 'Uniwersytet Zielonogórski', 'Vaishnavi School Of Architecture And Planning', 'Vastu Kala Academy Of Architecture, New Delhi', 'Vellore Institute Of Technology', 'Vietnamese-German University', 'Vivekanad Education Society College Of Architecture', 'Vivekananda Global University', 'Vivekananda Global University, Jaipur', 'Wadiyar Centre For Architecture', 'Wrocław University Of Science And Technology'
];

// Split colleges into two arrays for double marquee
const half = Math.ceil(COLLEGES.length / 2);
const COLLEGES_ROW_1 = COLLEGES.slice(0, half);
const COLLEGES_ROW_2 = COLLEGES.slice(half);

const Marquee = ({ items, direction = "left", speed = 50 }) => {
  return (
    <div className="relative flex overflow-hidden w-full bg-slate-900/50 backdrop-blur-sm border-y border-white/5 py-3">
      <motion.div
        initial={{ x: direction === "left" ? 0 : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : 0 }}
        transition={{ ease: "linear", duration: speed, repeat: Infinity }}
        className="flex gap-8 whitespace-nowrap flex-nowrap pr-8"
      >
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="text-sm md:text-base font-mono text-slate-400 uppercase tracking-wider flex items-center">
             {item} <span className="w-1.5 h-1.5 bg-slate-700 rounded-full mx-6"></span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const CountUp = ({ to, label, icon: Icon }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const intervalTime = duration / steps;
    const increment = to / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [to]);

  return (
    <div className="flex flex-col items-center justify-center p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md">
      <div className="mb-3 p-2.5 bg-white/10 rounded-full text-blue-400">
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-1">
        {count.toLocaleString()}
      </span>
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
    </div>
  );
};

export default function RegistrationClosedFull() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden selection:bg-blue-500/30 font-sans">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: `linear-gradient(#334155 1px, transparent 1px), linear-gradient(to right, #334155 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
      </div>
      <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen animate-pulse duration-[5000ms]"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navbar */}
        <nav className="p-6 md:p-10 flex justify-between items-center z-50">
           <div className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-3">
             <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
             ARCHITOPIS
           </div>
           <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-[10px] md:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Lock className="w-3 h-3" /> Registrations Closed
           </div>
        </nav>

        {/* Hero Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-12 md:py-20 text-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 max-w-5xl mx-auto"
          >
            {/* Main Heading */}
            <div>
                <motion.h1 
                    className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                REGISTRATIONS<br />CLOSED
                </motion.h1>
            </div>
            
            <p className="text-lg md:text-2xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
              Thank you for the historic response. <br className="hidden md:block"/>
                Architopis 2.0 is on its way with more exciting features and opportunities for architecture enthusiasts worldwide.
            </p>

            {/* COMING SOON BADGE */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-blue-600/10 border border-blue-500/50 text-blue-400 backdrop-blur-xl"
            >
                <div className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </div>
                <span className="text-lg md:text-xl font-bold tracking-widest uppercase">Architopis 2.0 Coming Soon</span>
            </motion.div>

            {/* Stats (Participants Removed) */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg mx-auto mt-12">
               <CountUp to={STATS.colleges} label="Universities" icon={Building2} />
               <CountUp to={STATS.countries} label="Countries" icon={Globe} />
            </div>
          </motion.div>
        </section>

        {/* Marquees Section */}
        <section className="py-12 md:py-24 space-y-8 bg-slate-900/20 backdrop-blur-sm border-t border-white/5">
          <div className="text-center space-y-2 mb-8">
              <h3 className="text-2xl font-bold">Global Participation</h3>
              <p className="text-slate-400 text-sm uppercase tracking-widest">Participating from {STATS.countries} Countries</p>
          </div>
          
          <div className="space-y-6">
            {/* Countries Marquee */}
            <Marquee items={COUNTRIES} direction="left" speed={40} />
            
            {/* Colleges Marquee - Row 1 */}
            <Marquee items={COLLEGES_ROW_1} direction="right" speed={900} />
            
            {/* Colleges Marquee - Row 2 */}
            <Marquee items={COLLEGES_ROW_2} direction="left" speed={900} />
          </div>
        </section>

        {/* Simple Footer */}
        <footer className="py-12 px-10 text-center border-t border-white/5 bg-black/20">
           <p className="text-slate-600 text-xs tracking-widest uppercase">
             © 2026 Architopis. All rights reserved.
           </p>
        </footer>

      </div>
    </main>
  );
}