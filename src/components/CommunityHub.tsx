import React from 'react';
import { motion } from 'motion/react';
import { Users, MessageSquare, Heart, Share2, PlusCircle, Globe, Zap, Search, Hash } from 'lucide-react';
import { CommunityPost } from '../types';

const MOCK_POSTS: CommunityPost[] = [
  {
    id: '1',
    userId: 'u1',
    userFullName: 'Art Chavez',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    content: 'Just landed my first Amazon VA client from Canada! 🇨🇦 The SkillForge PPC module was a game changer. Keep grinding everyone!',
    likes: 42,
    commentsCount: 12,
    timestamp: '2h ago'
  },
  {
    id: '2',
    userId: 'u2',
    userFullName: 'Maria Santos',
    content: 'Is anyone here doing the React & TypeScript track? Need a study buddy for the week 4 project. 👨‍💻',
    likes: 18,
    commentsCount: 4,
    timestamp: '5h ago'
  },
  {
    id: '3',
    userId: 'u3',
    userFullName: 'Kevin Reyes',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
    content: 'Just updated the #Freelancer toolkit for 2026. Check the resources tab for the new proposal templates.',
    likes: 89,
    commentsCount: 23,
    timestamp: '1d ago'
  }
];

export const CommunityHub: React.FC = () => {
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">Filipino Learning Community</h1>
          <p className="text-forge-text-muted">Learn together, earn together. The social layer of the SkillForge ecosystem.</p>
        </div>
        <button className="bg-forge-orange text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-forge-orange/10">
          <PlusCircle className="w-4 h-4" /> Create Post
        </button>
      </div>

      <div className="grid grid-cols-12 gap-10">
        {/* Left Sidebar: Groups & Trending */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
           <div className="bg-forge-card border border-forge-border p-6 rounded-lg">
              <h4 className="text-[10px] font-black uppercase text-forge-orange tracking-widest mb-6">Learning Groups</h4>
              <div className="space-y-4">
                 <GroupLink icon={<Zap className="w-4 h-4" />} title="Amazon VAs" members="1.2k" />
                 <GroupLink icon={<Hash className="w-4 h-4" />} title="React PH" members="850" />
                 <GroupLink icon={<Globe className="w-4 h-4" />} title="Global Freelancers" members="2.4k" />
                 <GroupLink icon={<Users className="w-4 h-4" />} title="OFW Transition" members="500" />
              </div>
           </div>

           <div className="bg-[#111] border border-forge-border p-6 rounded-lg">
              <h4 className="text-[10px] font-black uppercase text-white tracking-widest mb-6">Trending Topics</h4>
              <div className="space-y-3">
                 <p className="text-xs text-forge-text-dim hover:text-forge-orange transition-colors cursor-pointer">#AmazonPPCSecrets</p>
                 <p className="text-xs text-forge-text-dim hover:text-forge-orange transition-colors cursor-pointer">#ReactQueryV5</p>
                 <p className="text-xs text-forge-text-dim hover:text-forge-orange transition-colors cursor-pointer">#UpworkOptimization</p>
                 <p className="text-xs text-forge-text-dim hover:text-forge-orange transition-colors cursor-pointer">#DigitalNomadPH</p>
              </div>
           </div>
        </div>

        {/* Center: Feed */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
           {MOCK_POSTS.map(post => (
             <PostCard key={post.id} post={post} />
           ))}
        </div>

        {/* Right Sidebar: Active Now */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
           <div className="bg-forge-card border border-forge-border p-6 rounded-lg">
              <h4 className="text-[10px] font-black uppercase text-white tracking-widest mb-6">Active Mentors</h4>
              <div className="space-y-4">
                 <ActiveUser name="Boss Art" status="Online" />
                 <ActiveUser name="Coach Sarah" status="In Session" />
                 <ActiveUser name="Dev Kevin" status="Offline" />
              </div>
           </div>
           
           <div className="bg-gradient-to-br from-[#111] to-forge-card border border-forge-border p-8 text-center rounded-lg">
              <MessageSquare className="w-12 h-12 text-forge-orange mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Direct Messaging</h4>
              <p className="text-xs text-forge-text-dim mb-6 italic">Secure networking with other students and hiring managers.</p>
              <button className="text-[10px] font-bold text-white uppercase tracking-widest border border-white/20 px-6 py-2 hover:border-white transition-all">Launch DM Inbox</button>
           </div>
        </div>
      </div>
    </div>
  );
};

function GroupLink({ icon, title, members }: { icon: React.ReactNode, title: string, members: string }) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
       <div className="p-2 bg-[#111] border border-forge-border group-hover:border-forge-orange transition-all text-forge-text-dim group-hover:text-forge-orange">
          {icon}
       </div>
       <div>
          <p className="text-xs text-white font-bold group-hover:text-forge-orange transition-colors">{title}</p>
          <p className="text-[9px] text-forge-text-dim uppercase">{members} Members</p>
       </div>
    </div>
  );
}

function ActiveUser({ name, status }: { name: string, status: string }) {
  const isOnline = status === 'Online';
  return (
    <div className="flex items-center gap-3">
       <div className="relative">
          <div className="w-10 h-10 rounded-full bg-forge-border border border-white/10"></div>
          <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-forge-card ${isOnline ? 'bg-emerald-500' : 'bg-forge-text-muted'}`}></div>
       </div>
       <div>
          <p className="text-xs text-white font-bold">{name}</p>
          <p className={`text-[9px] uppercase font-bold tracking-widest ${isOnline ? 'text-emerald-500/70' : 'text-forge-text-dim'}`}>{status}</p>
       </div>
    </div>
  );
}

function PostCard({ post }: { post: CommunityPost, key?: string }) {
  return (
    <div className="bg-forge-card border border-forge-border p-8 rounded-lg hover:border-white/10 transition-all group">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-forge-nav border border-forge-border overflow-hidden grayscale">
           {post.userAvatar ? <img src={post.userAvatar} alt={post.userFullName} className="w-full h-full object-cover" /> : null}
        </div>
        <div>
           <h4 className="text-sm font-bold text-white">{post.userFullName}</h4>
           <p className="text-[10px] text-forge-text-dim uppercase tracking-widest">{post.timestamp}</p>
        </div>
      </div>

      <p className="text-slate-300 leading-relaxed mb-8">
        {post.content}
      </p>

      <div className="flex items-center gap-8 pt-6 border-t border-forge-border">
         <button className="flex items-center gap-2 text-[10px] font-bold text-forge-text-dim hover:text-white uppercase transition-all">
            <Heart className="w-4 h-4" /> {post.likes} Likes
         </button>
         <button className="flex items-center gap-2 text-[10px] font-bold text-forge-text-dim hover:text-white uppercase transition-all">
            <MessageSquare className="w-4 h-4" /> {post.commentsCount} Comments
         </button>
         <button className="flex items-center gap-2 text-[10px] font-bold text-forge-text-dim hover:text-white uppercase ml-auto transition-all">
            <Share2 className="w-4 h-4" /> Share
         </button>
      </div>
    </div>
  );
}
