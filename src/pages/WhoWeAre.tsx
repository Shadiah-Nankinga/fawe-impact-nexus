import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe, Users, Target, Shield, BookOpen, ChevronRight, Award } from 'lucide-react';

const values = [
  { icon: Heart, title: "Integrity", desc: "Commitment to ethical practices and transparency in all we do." },
  { icon: Globe, title: "Inclusivity", desc: "Ensuring every girl regardless of background has access to education." },
  { icon: Users, title: "Collaborative", desc: "Working with stakeholders at all levels for collective impact." },
  { icon: Target, title: "Empowerment", desc: "Enabling young women to take charge of their own destinies." }
];

export function WhoWeAre() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="w-24 h-24 bg-primary text-white rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-primary/20"
          >
            <Users className="w-12 h-12" />
          </motion.div>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">Empowering Women,<br /><span className="text-primary">Transforming Education.</span></h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              FAWE Uganda was established in 1997 with the goal of accelerating female participation in education and closing the gender gap within the education system.
            </p>
          </div>
        </div>
      </section>

      {/* History & Impact */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden">
                <img
                   src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop"
                   alt="History"
                   className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[2.5rem] shadow-2xl hidden md:block">
                <p className="text-6xl font-black text-primary">25+</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2">Years of Impact</p>
              </div>
            </div>
            <div className="space-y-8">
               <span className="text-sm font-bold uppercase tracking-widest text-primary">Our Journey</span>
               <h2 className="text-4xl font-bold text-gray-900 leading-tight">From a Vision to a National Movement</h2>
               <div className="space-y-6 text-gray-600 leading-relaxed">
                 <p>
                   Since 1997, FAWE Uganda has been at the forefront of advocacy for girls' education. We believe that when you educate a girl, you educate a nation. Our journey has been marked by significant milestones, from policy influence to direct community engagement.
                 </p>
                 <p>
                   We work with multi-sectoral stakeholders to improve the Quality of Education, Access, Retention, and Completion in Uganda. Our strategies are grounded in evidence and driven by the lived experiences of Ugandan girls.
                 </p>
               </div>
               <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center space-x-2 text-primary font-bold">
                    <Award className="w-5 h-5" />
                    <span>Visionary Award 2022</span>
                  </div>
                  <div className="flex items-center space-x-2 text-primary font-bold">
                    <Shield className="w-5 h-5" />
                    <span>8,000+ Alumni</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-24 bg-gray-900 text-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
             <h2 className="text-4xl font-bold">Our Strategic Objectives</h2>
             <p className="text-gray-400 max-w-2xl mx-auto">We focus our efforts on systemic change through these core pillars.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Policy Advocacy", desc: "Improved level of gender responsiveness in Education Sector policies for girls and women." },
              { title: "Pedagogy Practices", desc: "Enhanced adoption and integration of positive gender pedagogy practices at school level." },
              { title: "Student Support", desc: "Improved access, retention and completion rates for girls in school and all levels of education." },
              { title: "Research & Knowledge", desc: "Strengthen research and knowledge management systems to inform policies and new approaches." }
            ].map((obj, i) => (
              <div key={i} className="flex space-x-6 p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-colors group">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{obj.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-20">
             <h2 className="text-4xl font-bold text-gray-900">What Drives Us</h2>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {values.map((v, i) => (
               <div key={i} className="text-center space-y-6">
                 <div className="w-20 h-20 bg-primary/5 rounded-full mx-auto flex items-center justify-center text-primary">
                    <v.icon className="w-10 h-10" />
                 </div>
                 <div className="space-y-2">
                   <h3 className="text-xl font-bold text-gray-900">{v.title}</h3>
                   <p className="text-gray-500 text-sm">{v.desc}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}
