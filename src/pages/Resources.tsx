import React from 'react';
import { FileText, Download, Filter, Search, BookOpen, Newspaper, FileCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const resourceCategories = [
  { name: 'Annual Reports', icon: FileCheck, count: 5 },
  { name: 'Policy Briefs', icon: FileText, count: 12 },
  { name: 'Newsletters', icon: Newspaper, count: 24 },
  { name: 'Research Papers', icon: BookOpen, count: 8 }
];

const resources = [
  { title: "Annual Report 2023", category: "Annual Reports", date: "2024-01-15", size: "2.4 MB" },
  { title: "Gender Responsiveness in STEM Education", category: "Research Papers", date: "2023-11-20", size: "1.8 MB" },
  { title: "FAWE Uganda Newsletter - Q4 2023", category: "Newsletters", date: "2023-12-30", size: "0.9 MB" },
  { title: "Policy Brief: Addressing Teenage Pregnancy", category: "Policy Briefs", date: "2023-10-05", size: "1.2 MB" },
  { title: "Strategic Plan 2021-2026", category: "Annual Reports", date: "2021-06-12", size: "3.5 MB" }
];

export function Resources() {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <section className="bg-primary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-5xl font-black">Knowledge Hub</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Access our latest reports, research findings, and educational resources to learn more about our work and impact.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="font-bold text-gray-900 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-primary" />
                Categories
              </h3>
              <div className="space-y-2">
                {resourceCategories.map((cat, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center text-sm font-medium text-gray-600 group-hover:text-primary">
                      <cat.icon className="w-4 h-4 mr-3" />
                      {cat.name}
                    </div>
                    <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded-md text-gray-400 group-hover:bg-primary group-hover:text-white">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <h4 className="font-bold text-primary mb-2">Need a specific document?</h4>
              <p className="text-sm text-gray-600 mb-4">Contact our resource center for specialized research requests.</p>
              <Button variant="link" className="p-0 text-primary font-bold">Contact Librarian</Button>
            </div>
          </aside>

          {/* Resource List */}
          <main className="lg:col-span-3 space-y-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input placeholder="Search resources..." className="pl-12 h-14 bg-white border-none shadow-sm rounded-2xl" />
              </div>
            </div>

            <div className="space-y-4">
              {resources.map((res, i) => (
                <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{res.title}</h3>
                        <div className="flex items-center space-x-4 mt-1 text-xs text-gray-400 font-medium">
                          <span className="flex items-center">
                            <span className="w-1 h-1 bg-gray-300 rounded-full mr-2" />
                            {res.category}
                          </span>
                          <span className="flex items-center">
                            <span className="w-1 h-1 bg-gray-300 rounded-full mr-2" />
                            {res.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end space-x-6">
                      <span className="text-xs font-bold text-gray-400">{res.size}</span>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-xl">
                        <Download className="w-4 h-4 mr-2" /> Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
