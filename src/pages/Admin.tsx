import React from 'react';
import { useCMSData } from '@/hooks/use-cms-data';
import { LayoutDashboard, Image as ImageIcon, Users, MessageSquare, Plus, Trash2, LogOut, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

export function Admin() {
  const { media, addMedia, inquiries, subscribers } = useCMSData();
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [password, setPassword] = React.useState('');

  const [newMedia, setNewMedia] = React.useState({
    title: '',
    type: 'photo' as 'photo' | 'video' | 'audio' | 'pdf',
    url: '',
    category: '',
    description: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      toast.success('Successfully logged in to Admin Panel');
    } else {
      toast.error('Invalid password');
    }
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedia.title || !newMedia.url) {
      toast.error('Please fill in all required fields');
      return;
    }
    addMedia(newMedia);
    setNewMedia({ title: '', type: 'photo', url: '', category: '', description: '' });
    toast.success('Media added successfully');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl rounded-3xl overflow-hidden border-none">
          <div className="bg-primary p-8 text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto flex items-center justify-center mb-4">
              <Settings className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold">FAWE Admin</h2>
            <p className="text-primary-foreground/70 text-sm mt-2">Sign in to manage your website content</p>
          </div>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Admin Password</label>
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl"
                />
              </div>
              <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 rounded-xl text-lg font-bold">
                Access Dashboard
              </Button>
              <p className="text-center text-xs text-gray-400 font-medium italic">Hint: use 'admin123'</p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 hidden lg:flex flex-col">
        <div className="p-8 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold">F</div>
            <div>
              <p className="font-black text-gray-900 leading-tight">ADMIN</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Dashboard Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          <Button variant="ghost" className="w-full justify-start text-primary bg-primary/5 rounded-xl">
            <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-500 hover:text-primary rounded-xl">
            <ImageIcon className="w-5 h-5 mr-3" /> Media Manager
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-500 hover:text-primary rounded-xl">
            <Users className="w-5 h-5 mr-3" /> CRM / Subscribers
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-500 hover:text-primary rounded-xl">
            <MessageSquare className="w-5 h-5 mr-3" /> Inquiries
          </Button>
        </nav>
        <div className="p-6 border-t border-gray-100">
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="ghost"
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl"
          >
            <LogOut className="w-5 h-5 mr-3" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
              <p className="text-gray-500">Welcome back! Here's what's happening with FAWE Uganda.</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{new Date().toDateString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Media</p>
                    <p className="text-4xl font-black text-gray-900 mt-2">{media.length}</p>
                  </div>
                  <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Subscribers</p>
                    <p className="text-4xl font-black text-gray-900 mt-2">{subscribers.length}</p>
                  </div>
                  <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
                    <Users className="w-7 h-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Pending Inquiries</p>
                    <p className="text-4xl font-black text-gray-900 mt-2">{inquiries.length}</p>
                  </div>
                  <div className="w-14 h-14 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center">
                    <MessageSquare className="w-7 h-7" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="media" className="space-y-8">
            <TabsList className="bg-white p-1 rounded-2xl border border-gray-200">
              <TabsTrigger value="media" className="rounded-xl px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Media CMS</TabsTrigger>
              <TabsTrigger value="crm" className="rounded-xl px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-white">CRM & Subscribers</TabsTrigger>
            </TabsList>

            <TabsContent value="media" className="space-y-8">
              <Card className="border-none shadow-sm rounded-3xl">
                <CardHeader className="p-8 border-b border-gray-100 flex flex-row items-center justify-between">
                  <CardTitle>Add New Media</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <form onSubmit={handleAddMedia} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Title</label>
                      <Input
                        placeholder="Project Celebration Photo"
                        value={newMedia.title}
                        onChange={(e) => setNewMedia({...newMedia, title: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Type</label>
                      <Select
                        value={newMedia.type}
                        onValueChange={(val: any) => setNewMedia({...newMedia, type: val})}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="photo">Photo</SelectItem>
                          <SelectItem value="video">Video</SelectItem>
                          <SelectItem value="audio">Audio</SelectItem>
                          <SelectItem value="pdf">PDF / Document</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">URL / Link</label>
                      <Input
                        placeholder="https://..."
                        value={newMedia.url}
                        onChange={(e) => setNewMedia({...newMedia, url: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Category</label>
                      <Input
                        placeholder="Events, Impact, etc."
                        value={newMedia.category}
                        onChange={(e) => setNewMedia({...newMedia, category: e.target.value})}
                        className="rounded-xl"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-gray-700">Description</label>
                      <Textarea
                        placeholder="Brief description..."
                        value={newMedia.description}
                        onChange={(e) => setNewMedia({...newMedia, description: e.target.value})}
                        className="rounded-xl resize-none h-24"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button type="submit" className="bg-primary hover:bg-primary/90 text-white rounded-xl px-12 font-bold h-12">
                        <Plus className="w-5 h-5 mr-2" /> Add Media Item
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {media.map((item) => (
                  <Card key={item.id} className="border-none shadow-sm rounded-3xl overflow-hidden group">
                    <div className="aspect-video relative">
                      <img src={item.thumbnail || item.url} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <Button size="icon" variant="destructive" className="rounded-lg shadow-lg">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <span className="text-[10px] font-black uppercase text-primary tracking-widest">{item.type}</span>
                      <h3 className="font-bold text-gray-900 mt-1">{item.title}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="crm">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="border-none shadow-sm rounded-3xl">
                    <CardHeader className="p-8 border-b border-gray-100">
                      <CardTitle>Newsletter Subscribers</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                      <div className="space-y-4">
                        {subscribers.map((sub) => (
                          <div key={sub.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                              <p className="font-bold text-gray-900">{sub.email}</p>
                              <p className="text-xs text-gray-400">Subscribed on {new Date(sub.date).toLocaleDateString()}</p>
                            </div>
                            <Button variant="ghost" size="icon" className="text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        {subscribers.length === 0 && <p className="text-center text-gray-400 py-8 italic">No subscribers yet.</p>}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm rounded-3xl">
                    <CardHeader className="p-8 border-b border-gray-100">
                      <CardTitle>Recent Inquiries</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                      <div className="space-y-4">
                        {inquiries.map((inq) => (
                          <div key={inq.id} className="p-4 bg-gray-50 rounded-2xl space-y-2">
                            <div className="flex justify-between">
                              <p className="font-bold text-gray-900">{inq.name}</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase">{new Date(inq.date).toLocaleDateString()}</p>
                            </div>
                            <p className="text-sm font-semibold text-primary">{inq.subject}</p>
                            <p className="text-sm text-gray-600 line-clamp-2">{inq.message}</p>
                          </div>
                        ))}
                        {inquiries.length === 0 && <p className="text-center text-gray-400 py-8 italic">No inquiries yet.</p>}
                      </div>
                    </CardContent>
                  </Card>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
