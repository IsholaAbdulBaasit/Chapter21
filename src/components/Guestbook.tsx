import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Heart, MessageSquare, Flame } from 'lucide-react';

interface Entry {
  id: string;
  name: string;
  relationship: string;
  message: string;
  vibe: string;
  createdAt: any;
}

const VIBES = ['🎂', '🔥', '✨', '🚀', '💖', '🎓', '🥂', '🎮'];

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [message, setMessage] = useState('');
  const [vibe, setVibe] = useState('🎂');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'guestbook'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Entry[];
      setEntries(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'guestbook');
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'guestbook'), {
        name,
        relationship,
        message,
        vibe,
        createdAt: serverTimestamp()
      });
      setName('');
      setRelationship('');
      setMessage('');
      setVibe('🎂');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'guestbook');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20" id="guestbook-section">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-4 tracking-tight">
          Send Some Love
        </h2>
        <p className="text-white/60 font-sans tracking-wide">
          Leveling up is better with friends. Join the digital toast.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2 font-mono">
                Your Name
              </label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-orange-500/50 transition-colors"
                placeholder="How do I call you?"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2 font-mono">
                Relationship
              </label>
              <input
                value={relationship}
                onChange={e => setRelationship(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-orange-500/50 transition-colors"
                placeholder="Friend, family, fan?"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-2 font-mono">
                Message
              </label>
              <textarea
                required
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-orange-500/50 transition-colors h-32 resize-none"
                placeholder="Wish Abdul something magical..."
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-4 font-mono">
                Vibe Check
              </label>
              <div className="flex flex-wrap gap-2">
                {VIBES.map(v => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVibe(v)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all ${
                      vibe === v ? 'bg-orange-500 scale-110 shadow-lg shadow-orange-500/20' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <button
              disabled={isSubmitting}
              className="w-full bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send size={16} />
              {isSubmitting ? 'Sending...' : 'Post Message'}
            </button>
          </form>
        </motion.div>

        {/* List */}
        <div className="space-y-6 overflow-y-auto max-h-[600px] pr-4 custom-scrollbar">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 text-2xl opacity-40 group-hover:opacity-100 transition-opacity">
                  {entry.vibe}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{entry.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">{entry.relationship || 'Well wisher'}</p>
                  </div>
                </div>
                <p className="text-white/80 font-sans leading-relaxed">
                  {entry.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
          {entries.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center opacity-20 py-20">
              <MessageSquare size={48} className="mb-4" />
              <p>No messages yet. Be the first!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
