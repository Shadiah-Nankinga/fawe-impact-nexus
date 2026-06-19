import React from 'react';
import { useCMSData } from '@/hooks/use-cms-data';
import { ArrowRight, Info, CheckCircle, GraduationCap, Users, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function Programs() {
  const { programs } = useCMSData();

  const extraPrograms = [
    { title: "STAFF Bursary", desc: "FAWE Uganda staff members monthly contribution to support girls to access, stay and complete school.", icon: Heart },
    { title: "SHARE", desc: "Reducing preventable causes of death during pregnancy and childbirth in Sub-Saharan Africa.", icon: Shield },
    { title: "FORBERG", desc: "Creating opportunities for 75 academically talented but financially constrained students.", icon: GraduationCap }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&auto=format&fit=crop')] bg-cover mix-blend-overlay opacity-30" />
        <div className="relative z-10 text-center max-w-4xl px-4 space-y-6">
          <h1 className="text-5xl md:text-7xl font-black">Our Programs</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Transforming lives through targeted education initiatives and community support systems.
          </p>
        </div>
      </section>

      {/* Main Programs */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {programs.map((prog, i) => (
              <div key={prog.id} className={`flex flex-col lg:items-center gap-16 ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <div className="flex-1 space-y-8">
                  <div className="inline-flex items-center space-x-2 text-primary bg-primary/5 px-4 py-2 rounded-full">
                    <span className="text-xs font-black uppercase tracking-widest">Program {i + 1}</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">{prog.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">{prog.description}</p>
                  <ul className="space-y-4">
                    {[
                      "Increased retention rates",
                      "Community-led support",
                      "Monitoring and evaluation focus",
                      "Scalable impact models"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-gray-700 font-medium">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 px-8 h-14">
                      Learn More About {prog.title}
                    </Button>
                  </div>
                </div>
                <div className="flex-1 relative">
                  <div className="relative z-10 aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                    <img src={prog.image} alt={prog.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -inset-4 bg-primary/10 rounded-[3.5rem] -rotate-3" />
                  <div className="absolute -inset-4 bg-primary/5 rounded-[3.5rem] rotate-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Initiatives */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Additional Initiatives</h2>
            <p className="text-gray-500 mt-4">Other vital programs we manage to support our mission.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {extraPrograms.map((prog, i) => (
              <Card key={i} className="border-none shadow-sm rounded-3xl overflow-hidden hover:shadow-xl transition-all group">
                <CardContent className="p-10 space-y-6">
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <prog.icon className="w-8 h-8" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-gray-900">{prog.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{prog.desc}</p>
                  </div>
                  <Button variant="ghost" className="p-0 text-primary font-bold h-auto hover:bg-transparent group/btn">
                    Read More <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
