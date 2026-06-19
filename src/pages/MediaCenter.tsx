import React from 'react';
import { useCMSData } from '@/hooks/use-cms-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Play, FileText, Music, Image as ImageIcon, ExternalLink, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MediaCenter() {
  const { media } = useCMSData();
  const [activeFilter, setActiveFilter] = React.useState('all');

  const filteredMedia = activeFilter === 'all'
    ? media
    : media.filter(m => m.type === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <section className="bg-primary text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">Media Center</h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Explore our collection of stories, moments, and resources through photos, videos, and publications.
          </p>
        </div>
      </section>

      {/* Filters & Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-2xl">
              {[
                { id: 'all', label: 'All Media', icon: Filter },
                { id: 'photo', label: 'Photos', icon: ImageIcon },
                { id: 'video', label: 'Videos', icon: Play },
                { id: 'audio', label: 'Audios', icon: Music },
                { id: 'pdf', label: 'Resources', icon: FileText },
              ].map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                    activeFilter === filter.id
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <filter.icon className="w-4 h-4" />
                  <span>{filter.label}</span>
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-400 font-medium">
              Showing {filteredMedia.length} items
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMedia.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-none shadow-sm hover:shadow-2xl transition-all duration-500 rounded-[2rem]">
              <CardContent className="p-0 relative aspect-video overflow-hidden">
                <img
                  src={item.thumbnail || item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 scale-50 group-hover:scale-100 transition-transform duration-500">
                    {item.type === 'video' ? <Play className="w-8 h-8 fill-current" /> : <ExternalLink className="w-8 h-8" />}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
                    {item.type}
                  </span>
                </div>
              </CardContent>
              <div className="p-8 bg-white">
                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{item.title}</h3>
                {item.description && <p className="mt-2 text-sm text-gray-500 line-clamp-2">{item.description}</p>}
                <Button variant="ghost" className="mt-4 p-0 h-auto hover:bg-transparent text-primary font-bold group/btn">
                  View Full Item <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredMedia.length === 0 && (
          <div className="text-center py-24 space-y-6">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
              <ImageIcon className="w-10 h-10 text-gray-300" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">No media found</h3>
              <p className="text-gray-500">Try adjusting your filters to see more results.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
