import React, { useState, useEffect } from 'react';
import { db } from '../../services/db';
import { Project, Experience, SecurityLog, Certificate, Profile, SocialLink, SocialConnection, Skill, Service, ContactMessage } from '../../types';
import { Icon } from '../../components/Icons';
import ImageEditor from '../../components/ImageEditor';

// --- Global State for Editor ---
interface EditorState {
  src: string;
  targetSize: { width: number; height: number };
  onComplete: (data: string) => void;
}

// --- Sub-components for specific management sections ---

const ManageProjects = ({ openEditor }: { openEditor: (src: string, w: number, h: number, cb: (data: string) => void) => void }) => {
  const [projects, setProjects] = useState<Project[]>(db.getProjects());
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    if (currentProject.tags) {
      setTagsInput(currentProject.tags.join(', '));
    } else {
      setTagsInput('');
    }
  }, [currentProject]);

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      db.deleteProject(id);
      setProjects([...db.getProjects()]);
    }
  };

  const handleSave = () => {
    if (!currentProject.title || !currentProject.category) {
        alert("Title and Category are required.");
        return;
    }

    const tags = tagsInput.split(',').map(t => t.trim()).filter(t => t);
    const projectToSave = { ...currentProject, tags };

    if (projectToSave.title && projectToSave.id) {
        db.updateProject(projectToSave as Project);
    } else if (projectToSave.title) {
        db.addProject({ ...projectToSave, id: Date.now().toString() } as Project);
    }
    setProjects([...db.getProjects()]);
    setIsEditing(false);
    setCurrentProject({});
    setTagsInput('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          openEditor(ev.target.result as string, 800, 600, (croppedData) => {
             setCurrentProject({ ...currentProject, imageUrl: croppedData });
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Portfolio</h2>
        <button onClick={() => { setCurrentProject({}); setTagsInput(''); setIsEditing(true); }} className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
          <Icon name="Plus" size={16} /> Add Project
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-4 bg-darker p-6 rounded-lg border border-slate-700 animate-slide-up">
          <h3 className="text-white font-bold mb-2">{currentProject.id ? 'Edit Project' : 'New Project'}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Title" value={currentProject.title || ''} onChange={e => setCurrentProject({...currentProject, title: e.target.value})} />
            <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Category (e.g., Web Dev)" value={currentProject.category || ''} onChange={e => setCurrentProject({...currentProject, category: e.target.value})} />
          </div>

          <div>
             <label className="block text-sm text-slate-400 mb-2">Project Image (800x600)</label>
             <div className="flex items-center gap-4">
               {currentProject.imageUrl && (
                 <div className="w-32 h-24 rounded overflow-hidden border border-slate-700 bg-slate-800">
                   <img src={currentProject.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                 </div>
               )}
               <div className="flex-1">
                 <input type="file" onChange={handleImageUpload} className="hidden" id="proj-upload" accept="image/*" />
                 <label htmlFor="proj-upload" className="w-full p-3 bg-slate-800 rounded-lg text-slate-400 border border-slate-700 hover:border-primary cursor-pointer flex items-center justify-center gap-2 transition-colors">
                   <Icon name="Upload" size={16} /> {currentProject.imageUrl ? 'Change Image' : 'Upload Image'}
                 </label>
               </div>
             </div>
             {/* Fallback URL input */}
             <div className="mt-2 text-xs text-slate-500">
               Or use URL: 
               <input className="ml-2 bg-transparent border-b border-slate-700 focus:border-primary outline-none w-1/2" placeholder="https://..." value={currentProject.imageUrl || ''} onChange={e => setCurrentProject({...currentProject, imageUrl: e.target.value})} />
             </div>
          </div>

          <textarea rows={4} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Description" value={currentProject.description || ''} onChange={e => setCurrentProject({...currentProject, description: e.target.value})} />
          
          <div>
            <label className="block text-sm text-slate-400 mb-1">Tags (comma separated)</label>
            <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="React, Node.js, Design..." value={tagsInput} onChange={e => setTagsInput(e.target.value)} />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Save Project</button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.length === 0 && <p className="text-slate-500 text-center py-4">No projects found. Add one!</p>}
          {projects.map(p => (
            <div key={p.id} className="flex items-center justify-between p-4 bg-darker rounded-lg border border-slate-700 hover:border-slate-600 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 rounded overflow-hidden bg-slate-800">
                   <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
                </div>
                <div>
                  <div className="font-bold text-white group-hover:text-primary transition-colors">{p.title}</div>
                  <div className="text-xs text-slate-500">{p.category} • {p.tags.join(', ')}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setCurrentProject(p); setIsEditing(true); }} className="p-2 bg-blue-500/10 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors"><Icon name="Edit2" size={16} /></button>
                <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors"><Icon name="Trash2" size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ManageCertificates = ({ openEditor }: { openEditor: (src: string, w: number, h: number, cb: (data: string) => void) => void }) => {
  const [certificates, setCertificates] = useState<Certificate[]>(db.getCertificates());
  const [isEditing, setIsEditing] = useState(false);
  const [currentCert, setCurrentCert] = useState<Partial<Certificate>>({});

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this certificate?')) {
      db.deleteCertificate(id);
      setCertificates([...db.getCertificates()]);
    }
  };

  const handleSave = () => {
    if (!currentCert.title || !currentCert.issuer || !currentCert.date) {
        alert("Title, Issuer and Date are required.");
        return;
    }

    if (currentCert.id) {
        db.updateCertificate(currentCert as Certificate);
    } else {
        db.addCertificate({ ...currentCert, id: Date.now().toString() } as Certificate);
    }
    setCertificates([...db.getCertificates()]);
    setIsEditing(false);
    setCurrentCert({});
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (ev.target?.result) {
            openEditor(ev.target.result as string, 800, 600, (croppedData) => {
               setCurrentCert({ ...currentCert, imageUrl: croppedData });
            });
          }
        };
        reader.readAsDataURL(file);
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Certificates</h2>
        <button onClick={() => { setCurrentCert({}); setIsEditing(true); }} className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
          <Icon name="Plus" size={16} /> Add Certificate
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-4 bg-darker p-6 rounded-lg border border-slate-700 animate-slide-up">
          <h3 className="text-white font-bold mb-2">{currentCert.id ? 'Edit Certificate' : 'New Certificate'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Certificate Title" value={currentCert.title || ''} onChange={e => setCurrentCert({...currentCert, title: e.target.value})} />
             <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Issuer (e.g. Coursera)" value={currentCert.issuer || ''} onChange={e => setCurrentCert({...currentCert, issuer: e.target.value})} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <input className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Date (Year)" value={currentCert.date || ''} onChange={e => setCurrentCert({...currentCert, date: e.target.value})} />
             <div className="relative">
               <input type="file" onChange={handleImageUpload} className="hidden" id="cert-upload" accept="image/*" />
               <label htmlFor="cert-upload" className="w-full p-3 bg-slate-800 rounded-lg text-slate-400 border border-slate-700 hover:border-primary cursor-pointer flex items-center justify-between transition-colors">
                 <span className="truncate">{currentCert.imageUrl ? 'Change Image' : 'Upload Image'}</span>
                 <Icon name="Upload" size={16} />
               </label>
             </div>
          </div>
          {currentCert.imageUrl && (
            <div className="w-40 h-30 rounded overflow-hidden border border-slate-700 mx-auto bg-slate-800">
              <img src={currentCert.imageUrl} className="w-full h-full object-cover" alt="Preview" />
            </div>
          )}
          <textarea rows={2} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="Short Description (Optional)" value={currentCert.description || ''} onChange={e => setCurrentCert({...currentCert, description: e.target.value})} />
          
          <div className="flex gap-2 justify-end">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Save</button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {certificates.length === 0 && <p className="text-slate-500 text-center py-4">No certificates yet.</p>}
          {certificates.map(c => (
            <div key={c.id} className="flex items-center justify-between p-4 bg-darker rounded-lg border border-slate-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-10 rounded bg-slate-800 flex items-center justify-center overflow-hidden">
                  <img src={c.imageUrl} className="w-full h-full object-cover" alt="" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{c.title}</div>
                  <div className="text-xs text-slate-500">{c.issuer} • {c.date}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setCurrentCert(c); setIsEditing(true); }} className="p-2 bg-blue-500/10 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors"><Icon name="Edit2" size={16} /></button>
                <button onClick={() => handleDelete(c.id)} className="p-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors"><Icon name="Trash2" size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ManageProfile = ({ openEditor }: { openEditor: (src: string, w: number, h: number, cb: (data: string) => void) => void }) => {
  const [profile, setProfile] = useState<Profile>(db.getProfile());
  const [loading, setLoading] = useState(false);
  
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          openEditor(ev.target.result as string, 300, 300, (croppedData) => {
             setLoading(true);
             const newProfile = { ...profile, profileImage: croppedData };
             db.updateProfile(newProfile);
             setProfile(newProfile);
             setLoading(false);
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
       const file = e.target.files[0];
       if (file.type !== 'application/pdf') {
         alert("Please upload a PDF file for the CV.");
         return;
       }
       setLoading(true);
       try {
         const url = await db.uploadFile(file);
         const newProfile = { ...profile, cvUrl: url };
         db.updateProfile(newProfile);
         setProfile(newProfile);
       } catch (err: any) {
         alert(err.message);
       } finally {
         setLoading(false);
       }
    }
  };

  const handleDeleteCV = () => {
    if (confirm("Are you sure you want to remove your CV?")) {
        db.removeCV();
        setProfile({ ...db.getProfile() });
    }
  };

  const handleDeletePhoto = () => {
    if (confirm("Are you sure you want to reset your profile photo to default?")) {
        db.resetProfileImage();
        setProfile({ ...db.getProfile() });
    }
  };

  const handleChange = (field: keyof Profile, value: string) => {
    const newProfile = { ...profile, [field]: value };
    setProfile(newProfile);
  };

  const handleSaveText = () => {
    db.updateProfile(profile);
    alert('Profile text updated!');
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
       <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Profile & CV</h2>
            <p className="text-slate-400 text-sm">Update your public appearance.</p>
          </div>
          <button onClick={handleSaveText} className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
             <Icon name="Save" size={16} /> Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-darker p-6 rounded-lg border border-slate-700 flex flex-col items-center text-center">
            <h3 className="text-white font-bold mb-4">Profile Photo</h3>
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-600 mb-6 relative group">
               <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center pointer-events-none">
                 <Icon name="Edit2" className="text-white" />
               </div>
            </div>
            
            <div className="flex gap-2">
                <input type="file" id="photo-upload" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                <label htmlFor="photo-upload" className={`px-4 py-2 bg-primary text-white rounded-lg cursor-pointer hover:bg-sky-400 transition-colors flex items-center gap-2 ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                <Icon name="Upload" size={16} /> 
                {loading ? 'Processing...' : 'Change'}
                </label>
                <button onClick={handleDeletePhoto} className="px-3 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors" title="Reset to Default">
                    <Icon name="Trash2" size={16} />
                </button>
            </div>
          </div>

          <div className="bg-darker p-6 rounded-lg border border-slate-700 flex flex-col items-center text-center justify-center">
             <h3 className="text-white font-bold mb-4">Curriculum Vitae</h3>
             <div className="p-4 bg-slate-800 rounded-lg mb-6 text-slate-400">
               <Icon name="FileText" size={48} className={profile.cvUrl ? "text-green-500" : "text-slate-600"} />
             </div>
             <p className="text-xs text-slate-500 mb-4">{profile.cvUrl ? "CV is uploaded and active." : "No CV uploaded yet."}</p>
             
             <div className="flex gap-2">
                 <input type="file" id="cv-upload" className="hidden" accept="application/pdf" onChange={handleCVUpload} />
                 <label htmlFor="cv-upload" className={`px-4 py-2 bg-slate-700 text-white rounded-lg cursor-pointer hover:bg-slate-600 transition-colors flex items-center gap-2 ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                 <Icon name="Upload" size={16} />
                 {loading ? 'Uploading...' : 'Upload New PDF'}
                 </label>
                 {profile.cvUrl && (
                     <button onClick={handleDeleteCV} className="px-3 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors" title="Remove CV">
                        <Icon name="Trash2" size={16} />
                     </button>
                 )}
             </div>
          </div>
        </div>
        
        <div className="space-y-4">
           <div>
              <label className="block text-sm text-slate-400 mb-1">Display Name</label>
              <input value={profile.name} onChange={e => handleChange('name', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
           </div>
           <div>
              <label className="block text-sm text-slate-400 mb-1">Job Title / Tagline <span className="text-xs text-primary ml-2 font-mono">(Use '|' to separate roles for typing effect)</span></label>
              <input value={profile.title} onChange={e => handleChange('title', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" placeholder="e.g. Developer | Designer | Creator" />
           </div>
           <div>
              <label className="block text-sm text-slate-400 mb-1">About Me (Bio)</label>
              <textarea rows={5} value={profile.about} onChange={e => handleChange('about', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm text-slate-400 mb-1">Email (Public)</label>
                  <input value={profile.email} onChange={e => handleChange('email', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
               </div>
               <div>
                  <label className="block text-sm text-slate-400 mb-1">Phone</label>
                  <input value={profile.phone} onChange={e => handleChange('phone', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
               </div>
           </div>
           <div>
              <label className="block text-sm text-slate-400 mb-1">Location</label>
              <input value={profile.address} onChange={e => handleChange('address', e.target.value)} className="w-full p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
           </div>
        </div>
    </div>
  );
};

const ManageSkills = () => {
  const [skills, setSkills] = useState<Skill[]>(db.getSkills());
  const [newSkill, setNewSkill] = useState({ name: '', level: 50 });

  const handleAdd = () => {
    if (!newSkill.name) return;
    db.addSkill({ id: Date.now().toString(), ...newSkill });
    setSkills([...db.getSkills()]);
    setNewSkill({ name: '', level: 50 });
  };

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this skill?')) {
        db.deleteSkill(id);
        setSkills([...db.getSkills()]);
    }
  };

  const handleUpdate = (skill: Skill, val: number) => {
    db.updateSkill({ ...skill, level: val });
    setSkills([...db.getSkills()]);
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
       <div className="mb-6">
          <h2 className="text-xl font-bold text-white">Skills</h2>
          <p className="text-slate-400 text-sm">Manage your technical expertise levels.</p>
       </div>
       
       <div className="flex gap-2 mb-6 p-4 bg-darker rounded-lg border border-slate-700">
          <input className="flex-1 p-2 bg-slate-800 rounded text-white outline-none border border-slate-700 focus:border-primary" placeholder="Skill Name (e.g. React)" value={newSkill.name} onChange={e => setNewSkill({...newSkill, name: e.target.value})} />
          <input type="number" min="0" max="100" className="w-20 p-2 bg-slate-800 rounded text-white outline-none border border-slate-700 focus:border-primary" value={newSkill.level} onChange={e => setNewSkill({...newSkill, level: parseInt(e.target.value)})} />
          <button onClick={handleAdd} className="p-2 bg-primary text-white rounded hover:bg-sky-400 transition-colors"><Icon name="Plus" /></button>
       </div>

       <div className="space-y-2">
         {skills.map(s => (
           <div key={s.id} className="flex items-center justify-between p-3 bg-slate-800 rounded border border-slate-700 hover:border-slate-600 transition-colors">
              <span className="font-bold text-white w-1/3 truncate">{s.name}</span>
              <input type="range" min="0" max="100" value={s.level} onChange={e => handleUpdate(s, parseInt(e.target.value))} className="w-1/3 accent-primary cursor-pointer" />
              <span className="text-primary font-mono w-10 text-right">{s.level}%</span>
              <button onClick={() => handleDelete(s.id)} className="text-red-400 hover:text-white p-2 rounded hover:bg-red-500 transition-colors"><Icon name="Trash2" size={18} /></button>
           </div>
         ))}
       </div>
    </div>
  );
};

const ManageExperience = () => {
  const [experience, setExperience] = useState<Experience[]>(db.getExperience());
  const [isEditing, setIsEditing] = useState(false);
  const [currentExp, setCurrentExp] = useState<Partial<Experience>>({ type: 'work' });

  const handleSave = () => {
    if (!currentExp.title || !currentExp.company) return;
    if (currentExp.id) db.updateExperience(currentExp as Experience);
    else db.addExperience({ ...currentExp, id: Date.now().toString() } as Experience);
    
    setExperience([...db.getExperience()]);
    setIsEditing(false);
    setCurrentExp({ type: 'work' });
  };

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this experience item?')) {
        db.deleteExperience(id);
        setExperience([...db.getExperience()]);
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Experience & Education</h2>
        <button onClick={() => { setCurrentExp({ type: 'work' }); setIsEditing(true); }} className="px-3 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
          <Icon name="Plus" size={16} /> Add Item
        </button>
      </div>

      {isEditing && (
        <div className="bg-darker p-6 rounded-lg border border-slate-700 mb-6 animate-slide-up space-y-4">
           <h3 className="text-white font-bold">{currentExp.id ? 'Edit Item' : 'New Item'}</h3>
           <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-slate-800 transition-colors">
                 <input type="radio" name="expType" checked={currentExp.type === 'work'} onChange={() => setCurrentExp({...currentExp, type: 'work'})} className="accent-primary" />
                 <span className="text-slate-300">Work</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-slate-800 transition-colors">
                 <input type="radio" name="expType" checked={currentExp.type === 'education'} onChange={() => setCurrentExp({...currentExp, type: 'education'})} className="accent-primary" />
                 <span className="text-slate-300">Education</span>
              </label>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Title / Degree" value={currentExp.title || ''} onChange={e => setCurrentExp({...currentExp, title: e.target.value})} />
              <input className="p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Company / University" value={currentExp.company || ''} onChange={e => setCurrentExp({...currentExp, company: e.target.value})} />
           </div>
           <input className="w-full p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Period (e.g. 2020 - 2023)" value={currentExp.period || ''} onChange={e => setCurrentExp({...currentExp, period: e.target.value})} />
           <textarea rows={3} className="w-full p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Description" value={currentExp.description || ''} onChange={e => setCurrentExp({...currentExp, description: e.target.value})} />
           <div className="flex gap-2 justify-end">
             <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 transition-colors">Cancel</button>
             <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Save</button>
           </div>
        </div>
      )}

      <div className="space-y-3">
        {experience.map(e => (
          <div key={e.id} className="p-4 bg-darker rounded-lg border border-slate-700 flex justify-between items-center hover:border-slate-600 transition-colors">
             <div>
                <div className="flex items-center gap-2 mb-1">
                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${e.type === 'work' ? 'bg-blue-500/20 text-blue-500' : 'bg-green-500/20 text-green-500'}`}>{e.type.toUpperCase()}</span>
                   <span className="text-slate-500 text-xs">{e.period}</span>
                </div>
                <div className="font-bold text-white">{e.title}</div>
                <div className="text-sm text-slate-400">{e.company}</div>
             </div>
             <div className="flex gap-2">
                <button onClick={() => { setCurrentExp(e); setIsEditing(true); }} className="p-2 bg-slate-800 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition-colors"><Icon name="Edit2" size={16} /></button>
                <button onClick={() => handleDelete(e.id)} className="p-2 bg-slate-800 text-red-400 rounded hover:bg-red-500 hover:text-white transition-colors"><Icon name="Trash2" size={16} /></button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ManageServices = () => {
  const [services, setServices] = useState<Service[]>(db.getServices());
  const [isEditing, setIsEditing] = useState(false);
  const [currentSvc, setCurrentSvc] = useState<Partial<Service>>({ iconName: 'Code' });

  const icons = ['Code', 'Palette', 'Smartphone', 'Server', 'Globe', 'Layers', 'CheckSquare'];

  const handleSave = () => {
    if (!currentSvc.title) return;
    if (currentSvc.id) db.updateService(currentSvc as Service);
    else db.addService({ ...currentSvc, id: Date.now().toString() } as Service);
    setServices([...db.getServices()]);
    setIsEditing(false);
    setCurrentSvc({ iconName: 'Code' });
  };

  const handleDelete = (id: string) => {
    if(confirm('Are you sure you want to delete this service?')) {
        db.deleteService(id);
        setServices([...db.getServices()]);
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
       <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Services</h2>
        <button onClick={() => { setCurrentSvc({ iconName: 'Code' }); setIsEditing(true); }} className="px-3 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
          <Icon name="Plus" size={16} /> Add Service
        </button>
      </div>

      {isEditing && (
        <div className="bg-darker p-6 rounded-lg border border-slate-700 mb-6 animate-slide-up space-y-4">
           <h3 className="text-white font-bold">{currentSvc.id ? 'Edit Service' : 'New Service'}</h3>
           <input className="w-full p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Service Title" value={currentSvc.title || ''} onChange={e => setCurrentSvc({...currentSvc, title: e.target.value})} />
           <textarea rows={3} className="w-full p-3 bg-slate-800 rounded border border-slate-700 text-white focus:border-primary outline-none" placeholder="Description" value={currentSvc.description || ''} onChange={e => setCurrentSvc({...currentSvc, description: e.target.value})} />
           
           <div>
              <label className="block text-sm text-slate-400 mb-2">Icon</label>
              <div className="flex gap-2 flex-wrap">
                 {icons.map(icon => (
                   <button key={icon} onClick={() => setCurrentSvc({...currentSvc, iconName: icon})} className={`p-3 rounded-lg border transition-all ${currentSvc.iconName === icon ? 'bg-primary border-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                      <Icon name={icon} size={20} />
                   </button>
                 ))}
              </div>
           </div>

           <div className="flex gap-2 justify-end">
             <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 transition-colors">Cancel</button>
             <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Save</button>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {services.map(s => (
           <div key={s.id} className="p-4 bg-darker rounded-lg border border-slate-700 relative group hover:border-slate-600 transition-colors">
              <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
                 <button onClick={() => { setCurrentSvc(s); setIsEditing(true); }} className="p-1.5 bg-blue-500/20 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors"><Icon name="Edit2" size={14} /></button>
                 <button onClick={() => handleDelete(s.id)} className="p-1.5 bg-red-500/20 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors"><Icon name="Trash2" size={14} /></button>
              </div>
              <div className="mb-3 text-primary p-2 bg-slate-800 rounded w-fit"><Icon name={s.iconName} size={24} /></div>
              <h4 className="font-bold text-white text-lg">{s.title}</h4>
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">{s.description}</p>
           </div>
         ))}
      </div>
    </div>
  );
};

const ManageSocials = () => {
  const [links, setLinks] = useState<SocialLink[]>(db.getSocialLinks());
  const [connections, setConnections] = useState<SocialConnection[]>(db.getSocialConnections());
  const [view, setView] = useState<'list' | 'edit' | 'connect'>('list');
  const [currentLink, setCurrentLink] = useState<Partial<SocialLink>>({ iconType: 'lucide', isEnabled: true });
  const [newConnection, setNewConnection] = useState<Partial<SocialConnection>>({ autoShare: true });

  const commonIcons = ['Linkedin', 'Github', 'Twitter', 'Instagram', 'Facebook', 'MessageCircle', 'Youtube', 'Globe', 'Mail'];

  const refresh = () => {
    setLinks([...db.getSocialLinks()]);
    setConnections([...db.getSocialConnections()]);
  };

  const handleDeleteLink = (id: string) => {
    if (confirm('Are you sure you want to delete this social link? This will also remove any integrations associated with it.')) {
      db.deleteSocialLink(id);
      refresh();
    }
  };

  const handleSaveLink = () => {
    if (!currentLink.platform || !currentLink.url || !currentLink.iconValue) {
      alert("Platform, URL and Icon are required.");
      return;
    }
    if (currentLink.id) {
      db.updateSocialLink(currentLink as SocialLink);
    } else {
      db.addSocialLink({ ...currentLink, id: Date.now().toString() } as SocialLink);
    }
    refresh();
    setView('list');
    setCurrentLink({ iconType: 'lucide', isEnabled: true });
  };

  const handleIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const url = await db.uploadFile(e.target.files[0]);
        setCurrentLink({ ...currentLink, iconType: 'image', iconValue: url });
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  const handleAddConnection = () => {
    if (!newConnection.sourceLinkId || !newConnection.targetLinkId) return;
    db.addSocialConnection({ ...newConnection, id: Date.now().toString() } as SocialConnection);
    refresh();
    setNewConnection({ autoShare: true });
  };

  const handleDeleteConnection = (id: string) => {
    if (confirm('Are you sure you want to remove this integration?')) {
        db.deleteSocialConnection(id);
        refresh();
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-xl font-bold text-white">Social Media Links</h2>
           <p className="text-slate-400 text-sm">Manage platforms and integrations.</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => { setCurrentLink({ iconType: 'lucide', isEnabled: true }); setView('edit'); }} className="px-3 py-2 bg-primary text-white rounded-lg flex items-center gap-2 text-sm hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">
            <Icon name="Plus" size={16} /> Add Link
           </button>
           <button onClick={() => setView(view === 'connect' ? 'list' : 'connect')} className="px-3 py-2 bg-slate-700 text-white rounded-lg flex items-center gap-2 text-sm hover:bg-slate-600 transition-colors">
            <Icon name="Layers" size={16} /> {view === 'connect' ? 'View Links' : 'Integrations'}
           </button>
        </div>
      </div>

      {view === 'edit' && (
        <div className="bg-darker p-6 rounded-lg border border-slate-700 mb-6 animate-slide-up">
           <h3 className="text-white font-bold mb-4">{currentLink.id ? 'Edit Link' : 'Add New Link'}</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Platform Name (e.g. TikTok)" value={currentLink.platform || ''} onChange={e => setCurrentLink({...currentLink, platform: e.target.value})} className="p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
              <input type="text" placeholder="Profile URL" value={currentLink.url || ''} onChange={e => setCurrentLink({...currentLink, url: e.target.value})} className="p-3 bg-slate-800 rounded-lg text-white border border-slate-700 focus:border-primary outline-none" />
           </div>
           
           <div className="mb-4">
              <label className="block text-sm text-slate-400 mb-2">Icon Type</label>
              <div className="flex gap-4 mb-4">
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="iconType" checked={currentLink.iconType === 'lucide'} onChange={() => setCurrentLink({...currentLink, iconType: 'lucide', iconValue: ''})} className="accent-primary" />
                    <span className="text-slate-300">Preset Icon</span>
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="iconType" checked={currentLink.iconType === 'image'} onChange={() => setCurrentLink({...currentLink, iconType: 'image', iconValue: ''})} className="accent-primary" />
                    <span className="text-slate-300">Upload Logo</span>
                 </label>
              </div>

              {currentLink.iconType === 'lucide' ? (
                <div className="flex flex-wrap gap-2">
                   {commonIcons.map(icon => (
                     <button key={icon} onClick={() => setCurrentLink({...currentLink, iconValue: icon})} className={`p-2 rounded border transition-colors ${currentLink.iconValue === icon ? 'bg-primary border-primary text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                        <Icon name={icon} size={20} />
                     </button>
                   ))}
                </div>
              ) : (
                <div className="flex items-center gap-4">
                   <input type="file" onChange={handleIconUpload} className="hidden" id="icon-upload" accept="image/*" />
                   <label htmlFor="icon-upload" className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white cursor-pointer flex items-center gap-2 hover:bg-slate-700 transition-colors">
                     <Icon name="Upload" size={16} /> Upload Image
                   </label>
                   {currentLink.iconValue && (
                     <div className="flex items-center gap-2">
                        <img src={currentLink.iconValue} alt="Preview" className="w-8 h-8 rounded object-contain bg-white/10 p-1" />
                        <span className="text-green-500 text-sm">Image Selected</span>
                     </div>
                   )}
                </div>
              )}
           </div>

           <div className="flex gap-2 justify-end">
             <button onClick={() => setView('list')} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 transition-colors">Cancel</button>
             <button onClick={handleSaveLink} className="px-4 py-2 bg-primary text-white rounded hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Save Link</button>
           </div>
        </div>
      )}

      {view === 'connect' && (
        <div className="space-y-6 animate-slide-up">
           <div className="bg-darker p-6 rounded-lg border border-slate-700">
              <h3 className="text-white font-bold mb-4">Add Integration</h3>
              <div className="flex flex-wrap items-end gap-4">
                 <div className="flex-1 min-w-[200px]">
                    <label className="block text-xs text-slate-400 mb-1">Source Platform</label>
                    <select className="w-full p-2 bg-slate-800 border border-slate-700 rounded text-white focus:border-primary outline-none" value={newConnection.sourceLinkId} onChange={e => setNewConnection({...newConnection, sourceLinkId: e.target.value})}>
                      <option value="">Select Platform</option>
                      {links.map(l => <option key={l.id} value={l.id}>{l.platform}</option>)}
                    </select>
                 </div>
                 <div className="flex items-center pb-2 text-slate-500"><Icon name="ChevronRight" /></div>
                 <div className="flex-1 min-w-[200px]">
                    <label className="block text-xs text-slate-400 mb-1">Target Platform</label>
                    <select className="w-full p-2 bg-slate-800 border border-slate-700 rounded text-white focus:border-primary outline-none" value={newConnection.targetLinkId} onChange={e => setNewConnection({...newConnection, targetLinkId: e.target.value})}>
                      <option value="">Select Platform</option>
                      {links.filter(l => l.id !== newConnection.sourceLinkId).map(l => <option key={l.id} value={l.id}>{l.platform}</option>)}
                    </select>
                 </div>
                 <button onClick={handleAddConnection} className="px-4 py-2 bg-primary text-white rounded hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20">Connect</button>
              </div>
           </div>

           <div className="space-y-2">
              {connections.length === 0 && <p className="text-slate-500 text-center">No active integrations.</p>}
              {connections.map(c => {
                 const source = links.find(l => l.id === c.sourceLinkId);
                 const target = links.find(l => l.id === c.targetLinkId);
                 if (!source || !target) return null;
                 return (
                   <div key={c.id} className="flex items-center justify-between p-3 bg-slate-800 rounded border border-slate-700">
                      <div className="flex items-center gap-3">
                         <span className="font-bold text-white">{source.platform}</span>
                         <Icon name="ChevronRight" size={14} className="text-slate-500" />
                         <span className="font-bold text-white">{target.platform}</span>
                         <span className="ml-2 text-xs bg-green-500/20 text-green-500 px-2 py-0.5 rounded border border-green-500/30">Auto-Sync Active</span>
                      </div>
                      <button onClick={() => handleDeleteConnection(c.id)} className="text-red-400 hover:text-white p-2 rounded hover:bg-red-500/20 transition-colors"><Icon name="Trash2" size={16} /></button>
                   </div>
                 );
              })}
           </div>
        </div>
      )}

      {view === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {links.map(link => (
             <div key={link.id} className="p-4 bg-darker rounded-lg border border-slate-700 flex items-center justify-between group hover:border-slate-600 transition-colors">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                      {link.iconType === 'lucide' ? <Icon name={link.iconValue} /> : <img src={link.iconValue} className="w-6 h-6 object-contain" alt="" />}
                   </div>
                   <div>
                      <div className="font-bold text-white">{link.platform}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[100px]">{link.url}</div>
                   </div>
                </div>
                <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => { setCurrentLink(link); setView('edit'); }} className="p-1.5 bg-blue-500/20 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-colors"><Icon name="Edit2" size={14} /></button>
                   <button onClick={() => handleDeleteLink(link.id)} className="p-1.5 bg-red-500/20 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors"><Icon name="Trash2" size={14} /></button>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

const ManageMessages = () => {
  const [messages, setMessages] = useState<ContactMessage[]>(db.getMessages());
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      db.deleteMessage(id);
      setMessages([...db.getMessages()]);
      setSelectedMsg(null);
    }
  };

  const handleStatusChange = (id: string, status: 'new' | 'seen' | 'replied') => {
    db.updateMessageStatus(id, status);
    setMessages([...db.getMessages()]);
    if (selectedMsg && selectedMsg.id === id) {
       setSelectedMsg({...selectedMsg, status});
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-slate-800 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
       <div className="mb-6 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">Inbox</h2>
          <p className="text-slate-400 text-sm">Manage form submissions from your website.</p>
       </div>

       <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden">
          {/* Message List */}
          <div className="w-full md:w-1/3 border-r border-slate-800 pr-4 overflow-y-auto">
             {messages.length === 0 && (
                <div className="text-center py-10 text-slate-500">
                   <Icon name="Inbox" size={32} className="mx-auto mb-2 opacity-50" />
                   <p>No messages yet.</p>
                </div>
             )}
             {messages.map(msg => (
               <div 
                 key={msg.id} 
                 onClick={() => { setSelectedMsg(msg); if(msg.status === 'new') handleStatusChange(msg.id, 'seen'); }}
                 className={`p-4 rounded-lg cursor-pointer mb-2 transition-all border ${selectedMsg?.id === msg.id ? 'bg-primary/10 border-primary' : 'bg-darker border-slate-700 hover:border-slate-600'}`}
               >
                  <div className="flex justify-between items-start mb-1">
                     <span className={`font-bold ${msg.status === 'new' ? 'text-white' : 'text-slate-300'}`}>{msg.name}</span>
                     {msg.status === 'new' && <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_5px_rgba(14,165,233,0.8)]"></span>}
                  </div>
                  <div className="text-xs text-slate-500 mb-2 truncate">{msg.subject}</div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500">
                     <span>{msg.date.split(',')[0]}</span>
                     <span className={`px-1.5 py-0.5 rounded capitalize font-medium ${
                       msg.status === 'replied' ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 
                       msg.status === 'seen' ? 'bg-slate-700 text-slate-400 border border-slate-600' : 'bg-primary/20 text-primary border border-primary/30'
                     }`}>
                        {msg.status}
                     </span>
                  </div>
               </div>
             ))}
          </div>

          {/* Message Detail */}
          <div className="flex-1 bg-darker rounded-lg border border-slate-700 p-6 overflow-y-auto">
             {selectedMsg ? (
               <div className="animate-fade-in">
                  <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-800">
                     <div>
                        <h3 className="text-xl font-bold text-white mb-1">{selectedMsg.subject}</h3>
                        <div className="text-slate-400 text-sm flex items-center gap-2">
                           <Icon name="User" size={14} /> {selectedMsg.name} &lt;{selectedMsg.email}&gt;
                        </div>
                        <div className="text-slate-500 text-xs mt-1 flex items-center gap-2">
                           <Icon name="Clock" size={12} /> {selectedMsg.date}
                        </div>
                     </div>
                     <div className="flex gap-2">
                        {selectedMsg.status !== 'replied' && (
                           <button onClick={() => handleStatusChange(selectedMsg.id, 'replied')} className="px-3 py-1.5 bg-green-500/20 text-green-500 rounded hover:bg-green-500 hover:text-white text-sm transition-colors flex items-center gap-1">
                              <Icon name="CheckCircle" size={14} /> Mark Replied
                           </button>
                        )}
                        <button onClick={() => handleDelete(selectedMsg.id)} className="px-3 py-1.5 bg-red-500/20 text-red-500 rounded hover:bg-red-500 hover:text-white text-sm transition-colors flex items-center gap-1">
                              <Icon name="Trash2" size={14} /> Delete
                        </button>
                     </div>
                  </div>
                  <div className="text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                     {selectedMsg.message}
                  </div>
               </div>
             ) : (
               <div className="h-full flex items-center justify-center text-slate-500">
                  <div className="text-center">
                     <Icon name="MessageSquare" size={48} className="mx-auto mb-4 opacity-20" />
                     <p>Select a message to read</p>
                  </div>
               </div>
             )}
          </div>
       </div>
    </div>
  );
};


// --- Main Dashboard Component ---

export default function Dashboard({ onLogout, onExit }: { onLogout: () => void, onExit: () => void }) {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'skills' | 'exp' | 'certs' | 'services' | 'socials' | 'messages' | 'settings'>('profile');
  const [editorState, setEditorState] = useState<EditorState | null>(null);

  // Close editor callback
  const closeEditor = () => setEditorState(null);
  
  // Open editor helper
  const openEditor = (src: string, width: number, height: number, onComplete: (data: string) => void) => {
     setEditorState({ src, targetSize: { width, height }, onComplete });
  };

  const menu = [
    { id: 'messages', label: 'Messages', icon: 'MessageSquare' },
    { id: 'profile', label: 'Profile & CV', icon: 'User' },
    { id: 'projects', label: 'Projects', icon: 'Briefcase' },
    { id: 'certs', label: 'Certificates', icon: 'Award' },
    { id: 'skills', label: 'Skills', icon: 'Code' },
    { id: 'exp', label: 'Experience', icon: 'Layers' },
    { id: 'services', label: 'Services', icon: 'Settings' },
    { id: 'socials', label: 'Social Media', icon: 'Globe' },
  ];

  return (
    <div className="min-h-screen bg-darker text-slate-200 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-dark border-r border-slate-800 flex-shrink-0 flex flex-col h-auto md:h-screen sticky top-0 z-40">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold text-white tracking-tight">Admin<span className="text-primary">Panel</span></h1>
          <p className="text-xs text-slate-500 mt-1">Content Management System</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon name={item.icon} size={18} className={`mr-3 transition-transform ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="font-medium">{item.label}</span>
              {item.id === 'messages' && db.getMessages().filter(m => m.status === 'new').length > 0 && (
                <span className="ml-auto bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                  {db.getMessages().filter(m => m.status === 'new').length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button onClick={onExit} className="w-full flex items-center justify-center px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium">
             <Icon name="ExternalLink" size={16} className="mr-2" /> View Site
          </button>
          <button onClick={onLogout} className="w-full flex items-center justify-center px-4 py-2 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors text-sm font-medium">
             <Icon name="LogOut" size={16} className="mr-2" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto h-auto md:h-screen bg-darker relative">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20"></div>
        
        <div className="relative z-10">
            <header className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white capitalize tracking-tight drop-shadow-lg">{menu.find(m => m.id === activeTab)?.label}</h2>
            <div className="flex items-center gap-3 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <span className="text-xs font-mono text-slate-400">SYSTEM ONLINE</span>
            </div>
            </header>

            {activeTab === 'messages' && <ManageMessages />}
            {activeTab === 'profile' && <ManageProfile openEditor={openEditor} />}
            {activeTab === 'projects' && <ManageProjects openEditor={openEditor} />}
            {activeTab === 'certs' && <ManageCertificates openEditor={openEditor} />}
            {activeTab === 'skills' && <ManageSkills />}
            {activeTab === 'exp' && <ManageExperience />}
            {activeTab === 'services' && <ManageServices />}
            {activeTab === 'socials' && <ManageSocials />}
        </div>
      </main>

      {/* Global Image Editor Modal */}
      {editorState && (
        <ImageEditor 
          imageSrc={editorState.src} 
          targetSize={editorState.targetSize} 
          onSave={(data) => {
             editorState.onComplete(data);
             closeEditor();
          }} 
          onCancel={closeEditor} 
        />
      )}
    </div>
  );
}