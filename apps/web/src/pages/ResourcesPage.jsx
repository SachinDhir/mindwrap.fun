
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Loader2, Download, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import apiServerClient from '@/lib/apiServerClient';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const ResourcesPage = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloadedCount, setDownloadedCount] = useState(0);

  const [showModal, setShowModal] = useState(false);
  const [selectedRes, setSelectedRes] = useState(null);
  const [email, setEmail] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await apiServerClient.fetch('/resources');
        if (!response.ok) throw new Error('Failed to load resources');
        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
    
    // Load local progress
    const counts = parseInt(localStorage.getItem('mindwrap_downloads') || '0', 10);
    setDownloadedCount(counts);
  }, []);

  const openModal = (res) => {
    setSelectedRes(res);
    setShowModal(true);
    setSuccess(false);
    setEmail('');
  };

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!email) return;
    setModalLoading(true);
    
    // Simulate delay
    setTimeout(() => {
      setModalLoading(false);
      setSuccess(true);
      const newCount = downloadedCount + 1;
      setDownloadedCount(newCount);
      localStorage.setItem('mindwrap_downloads', newCount.toString());
      if (selectedRes?.wordpressUrl) {
        window.open(selectedRes.wordpressUrl, '_blank');
      }
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Complete Your Journey - mindwrap.fun</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-12 px-4 max-w-4xl mx-auto w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight text-balance">
              Complete your journey
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium mb-6">
              Download guides and tools to take your critical thinking offline.
            </p>
            {resources.length > 0 && (
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold px-4 py-2 rounded-xl">
                <CheckCircle2 className="h-5 w-5" />
                Downloaded {downloadedCount}/{resources.length} resources
              </div>
            )}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-10 w-10 text-secondary animate-spin" />
            </div>
          ) : error ? (
            <div className="game-card text-center text-destructive">
              <p className="font-bold text-lg">{error}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {resources.map((res, idx) => (
                <motion.div
                  key={res.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="game-card flex flex-col md:flex-row gap-6 items-start md:items-center hover:-translate-y-1 transition-transform"
                >
                  <div className="w-full md:w-48 h-32 bg-muted rounded-xl shrink-0 overflow-hidden relative">
                    {res.thumbnail ? (
                      <img src={res.thumbnail} alt={res.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-secondary/10">
                        <Download className="h-10 w-10 text-secondary/40" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <span className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 block">
                      {res.category || 'Guide'}
                    </span>
                    <h2 className="text-2xl font-black text-foreground mb-2 leading-tight">{res.title}</h2>
                    <p className="text-muted-foreground font-medium mb-4 leading-relaxed">{res.description}</p>
                    <p className="text-sm font-bold text-muted-foreground">
                      {(Math.random() * 5 + 1).toFixed(1)}k downloads this month
                    </p>
                  </div>
                  
                  <div className="w-full md:w-auto shrink-0 mt-4 md:mt-0">
                    <button onClick={() => openModal(res)} className="game-button w-full">
                      <Download className="mr-2 h-5 w-5" /> Get Guide
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </main>

        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="sm:max-w-md rounded-2xl bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-foreground mb-2">
                {success ? 'Success!' : 'Download Guide'}
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">
                {success 
                  ? 'Your download has started. Check your email for more tips.' 
                  : `Enter your email to download "${selectedRes?.title}" immediately.`}
              </DialogDescription>
            </DialogHeader>
            
            {!success ? (
              <form onSubmit={handleDownload} className="space-y-4 mt-4">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-[56px] px-4 rounded-xl border-2 border-border bg-input text-foreground font-medium focus:outline-none focus:border-secondary focus:ring-0 transition-colors"
                />
                <button type="submit" disabled={modalLoading} className="game-button w-full h-[56px]">
                  {modalLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Download Now'}
                </button>
              </form>
            ) : (
              <button onClick={() => setShowModal(false)} className="game-button-outline w-full mt-4 h-[56px]">
                Close
              </button>
            )}
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </>
  );
};

export default ResourcesPage;
