
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Download, Loader2, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

const ResourceCard = ({ title, description, thumbnail, wordpressUrl, resourceId }) => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!email || !name) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      window.localStorage.setItem(`resource_lead_${resourceId}`, JSON.stringify({ name, email }));
      
      window.open(wordpressUrl, '_blank');
      setShowModal(false);
      toast.success('Download started!');
    } catch (error) {
      toast.error('Failed to start download');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="overflow-hidden flex flex-col h-full card-shadow hover:-translate-y-1 transition-all duration-300">
        {thumbnail && (
          <div className="w-full h-48 bg-muted overflow-hidden relative group">
            <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <img src={thumbnail} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}
        <CardContent className="p-6 flex flex-col flex-1 bg-card">
          <div className="flex items-center gap-2 mb-3 text-secondary">
            <BookOpen className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Guide</span>
          </div>
          <h3 className="text-xl font-black mb-3 text-foreground leading-tight">{title}</h3>
          <p className="text-muted-foreground mb-6 flex-1 leading-relaxed text-sm">{description}</p>
          <Button 
            onClick={() => setShowModal(true)}
            className="w-full mt-auto bg-primary text-primary-foreground hover:brightness-110 h-12 rounded-xl font-bold shadow-sm"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Resource
          </Button>
        </CardContent>
      </Card>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-foreground">Download {title}</DialogTitle>
            <DialogDescription className="text-base">
              Enter your details to get immediate access to this resource.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleDownload} className="space-y-5 mt-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-bold text-foreground">Full Name</label>
              <Input 
                id="name" 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 rounded-xl bg-input text-foreground border-border focus-visible:ring-secondary"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-foreground">Email Address</label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-xl bg-input text-foreground border-border focus-visible:ring-secondary"
              />
            </div>
            <Button type="submit" className="w-full h-12 rounded-xl font-bold bg-primary text-primary-foreground hover:brightness-110" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Download className="mr-2 h-5 w-5" />}
              {loading ? 'Processing...' : 'Get Download Link'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResourceCard;
