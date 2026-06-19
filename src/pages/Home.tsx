import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Award, Heart, GraduationCap, Users, Lightbulb, Microscope, ShieldCheck, TrendingUp, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const heroSlides = [
  {
    title: "COMMITTING TO SUPPORT GIRLS' EDUCATION",
    description: "First Lady & Minister of Education and Sports Hon. Janet Kataaha Museveni signing the commitment board to affirm her support for girls' education.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/janet-museveni-commitment-22cbb33f-1781865085320.webp",
    cta: "Learn More"
  },
  {
    title: "BEST VISIONARY WOMEN EDUCATION SUPPORTING ORGANISATION 2022",
    description: "Hon. Wilson Muruli Mukasa, Minister of Public Service hands over the Visionary Award to FAWE Uganda leadership.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/visionary-award-ceremony-8b70c584-1781865085511.webp",
    cta: "Our Impact"
  },
  {
    title: "PROTECT THE GIRL, SAVE THE NATION",
    description: "Campaign to address defilement, teenage pregnancy, child marriage and promote positive parenting.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/protect-the-girl-campaign-48964db1-1781865084193.webp",
    cta: "Join the Campaign"
  },
  {
    title: "COMMUNITY GIVEBACK",
    description: "FAWE Uganda program participants handing over donation items to Devine Mercy Children's Home.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/community-giveback-fawe-0a23583f-1781865084597.webp",
    cta: "Support Us"
  },
  {
    title: "TRANSFORMING LIVES THROUGH EDUCATION",
    description: "FAWE Uganda has directly supported over 8000 young people to access, complete their education and lead dignified lives.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/transforming-lives-education-94ce0f2c-1781865085511.webp",
    cta: "Our Programs"
  },
  {
    title: "BUSINESS ENTREPRENEURSHIP SKILLS",
    description: "FAWE Uganda students showcasing products from their business enterprises.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/business-entrepreneurship-skills-255384b4-1781865085053.webp",
    cta: "Get Involved"
  }
];

const focusAreas = [
  { icon: GraduationCap, title: "Education Support / Scholarship", desc: "Higher Education, Secondary and Tertiary" },
  { icon: ShieldCheck, title: "Protection", desc: "Child Protection and Gender Based Violence Prevention" },
  { icon: Microscope, title: "STEM / ICT", desc: "Science, Technology, Engineering and Mathematics" },
  { icon: Heart, title: "ASRHR", desc: "Adolescent Sexual Reproductive Health and Rights" },
  { icon: TrendingUp, title: "Economic Empowerment", desc: "Livelihood and Entrepreneurship" },
  { icon: Search, title: "Research and Advocacy", desc: "Evidence-based policy influencing" }
];

const programs = [
  { id: 'vacis', title: "VACiS", desc: "Creating safe environments in schools and communities...", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop" },
  { id: 'real', title: "REAL Fathers", desc: "Capacity building for Early Learning and Play...", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&auto=format&fit=crop" },
  { id: 'heap', title: "HEAP", desc: "Higher Education Access Program for 300 students...", image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/scholarship-ceremony-uganda-656b8eae-1781865086766.webp" }
];

const stats = [
  { label: "Scholarships Awarded", value: "20,000+", icon: Award },
  { label: "People Impacted", value: "100k+", icon: Users },
  { label: "Communities Impacted", value: "1,000+", icon: Heart },
  { label: "Youth Skilled", value: "15,000+", icon: GraduationCap }
];

export function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <Carousel className="w-full" opts={{ loop: true }}>
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[600px] md:h-[800px] w-full">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="max-w-4xl px-4 text-center text-white space-y-6">
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-foreground text-xs font-bold uppercase tracking-widest"
                      >
                        Impact Story {index + 1}
                      </motion.span>
                      <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-7xl font-bold leading-tight"
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto"
                      >
                        {slide.description}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="pt-4"
                      >
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg">
                          {slide.cta}
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-8 bg-white/20 border-white/30 text-white hover:bg-white hover:text-primary transition-all duration-300" />
            <CarouselNext className="right-8 bg-white/20 border-white/30 text-white hover:bg-white hover:text-primary transition-all duration-300" />
          </div>
        </Carousel>
      </section>

      {/* Mission & Goal Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 text-primary">
                <div className="w-12 h-[2px] bg-primary" />
                <span className="text-sm font-bold uppercase tracking-widest">Our Vision & Mission</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Breaking Barriers to the Girls’ Future through Education
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                FAWE Uganda works with multi-sectoral stakeholders to improve the Quality of Education, Access, Retention, and Completion in Uganda.
              </p>
              <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10">
                <p className="text-xl font-medium text-primary leading-relaxed italic">
                  "Girls across Uganda are able to access quality education."
                </p>
                <p className="mt-4 text-sm font-bold uppercase tracking-widest text-gray-500">— Overall Goal</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Improved gender responsiveness in sector policies",
                "Enhanced adoption of gender pedagogy practices",
                "Improved access, retention and completion rates",
                "Strengthen research and knowledge management"
              ].map((obj, i) => (
                <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all group">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="font-semibold text-gray-900">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Focus Areas */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Priority Pillars</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Key Focus Areas</h2>
            <p className="text-gray-600">Comprehensive support systems designed to empower girls and young women across Uganda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {focusAreas.map((area, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden">
                <CardContent className="p-10 text-center space-y-6">
                  <div className="mx-auto w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <area.icon className="w-10 h-10" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">{area.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{area.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Flagship Initiatives</span>
              <h2 className="text-4xl font-bold text-gray-900">Our Impactful Programs</h2>
              <p className="text-gray-600">We implement targeted programs to address specific barriers in the education journey.</p>
            </div>
            <Link to="/programs">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full">
                View All Programs
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-md group-hover:shadow-2xl transition-all duration-500">
                  <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                    <h3 className="text-2xl font-bold mb-2">{prog.title}</h3>
                    <p className="text-sm text-gray-200 line-clamp-2 mb-4">{prog.desc}</p>
                    <div className="flex items-center text-primary-foreground font-bold text-sm">
                      Read More <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border-4 border-white rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border-4 border-white rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-4xl md:text-5xl font-black">{stat.value}</h4>
                  <p className="text-primary-foreground/80 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/20 -skew-x-12 transform translate-x-1/2" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  Join Us in Making a Difference
                </h2>
                <p className="text-xl text-gray-400">
                  We count on donations and the support from Partners, Well-wishers and Stakeholders like you to help us send and keep girls from disadvantaged backgrounds to access and complete school.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-16 text-lg">
                    Donate Now
                  </Button>
                  <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 rounded-full px-10 h-16 text-lg">
                    Partner With Us
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative">
                  <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl" />
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop"
                    alt="Donate"
                    className="relative rounded-[2rem] shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
