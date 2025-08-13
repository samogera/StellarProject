
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera, Plus, X, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const ALL_SKILLS = [
  'DeFi', 'Soroban', 'Community Building', 'Event Planning', 'Stellar Core', 'Go', 
  'Protocol Design', 'Marketing', 'Public Speaking', 'Content Creation', 
  'Social Media', 'Moderation', 'Rust', 'JavaScript', 'TypeScript', 'React', 'Next.js'
];

export default function ProfileForm() {
  const [name, setName] = useState("Stellar Ambassador");
  const [bio, setBio] = useState("Passionate about decentralization and building the future on Stellar.");
  const [skills, setSkills] = useState(['DeFi', 'Soroban', 'Community Building', 'Event Planning']);
  const [newSkill, setNewSkill] = useState('');
  const [avatarPreview, setAvatarPreview] = useState("https://source.unsplash.com/random/100x100/?female,developer");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  const [isPopoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    const savedAvatar = localStorage.getItem('user-avatar');
    if (savedAvatar) {
      setAvatarPreview(savedAvatar);
    }
    const savedName = localStorage.getItem('user-name');
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const handleAddSkill = (skillToAdd: string) => {
    if (skillToAdd && !skills.includes(skillToAdd)) {
      setSkills([...skills, skillToAdd]);
    }
    setNewSkill('');
    setPopoverOpen(false);
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };
  
  const handleSaveChanges = () => {
    if (avatarPreview) {
      localStorage.setItem('user-avatar', avatarPreview);
    }
    if (name) {
      localStorage.setItem('user-name', name);
    }
    
    toast({
      title: "Profile Updated!",
      description: "Your changes have been saved successfully.",
    });
    window.dispatchEvent(new Event('profile-updated'));
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  }

  const filteredSkills = ALL_SKILLS.filter(skill => 
    skill.toLowerCase().includes(newSkill.toLowerCase()) && !skills.includes(skill)
  );

  return (
    <div className="space-y-6">
        <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={avatarPreview} alt="User avatar" data-ai-hint="female developer" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8" onClick={handleAvatarClick}>
                <Camera className="h-4 w-4" />
                <span className="sr-only">Change photo</span>
              </Button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleAvatarChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif"
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
        </div>
          
        <div className="space-y-2">
            <Label htmlFor="bio">Your Bio</Label>
            <Textarea id="bio" placeholder="Tell us a little about yourself" value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>

        <div className="space-y-2">
            <Label>Your Skills & Interests</Label>
            <p className="text-sm text-muted-foreground">
              This helps us recommend relevant opportunities and mentorship pairings.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map(skill => (
                <Badge key={skill} variant="secondary" className="pl-3 pr-1 py-1 text-sm">
                  {skill}
                  <button onClick={() => handleRemoveSkill(skill)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                     <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
               <Popover open={isPopoverOpen} onOpenChange={setPopoverOpen}>
                  <PopoverTrigger asChild>
                    <div className="relative w-full">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                       <Input 
                          placeholder="Add a new skill" 
                          value={newSkill}
                          onChange={(e) => {
                            setNewSkill(e.target.value)
                            if (e.target.value) {
                                setPopoverOpen(true);
                            } else {
                                setPopoverOpen(false);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddSkill(newSkill);
                            }
                          }}
                          className="pl-9"
                        />
                    </div>
                  </PopoverTrigger>
                  {filteredSkills.length > 0 && (
                      <PopoverContent className="p-0 w-[--radix-popover-trigger-width]">
                          <div className="flex flex-col gap-1 p-1">
                              {filteredSkills.slice(0,5).map(skill => (
                                  <Button 
                                    key={skill}
                                    variant="ghost"
                                    className="justify-start"
                                    onClick={() => handleAddSkill(skill)}
                                  >
                                    {skill}
                                  </Button>
                              ))}
                          </div>
                      </PopoverContent>
                  )}
               </Popover>
               <Button onClick={() => handleAddSkill(newSkill)} size="icon" type="button" disabled={!newSkill}>
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">Add Skill</span>
               </Button>
            </div>
        </div>
        <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>Save Changes</Button>
        </div>
    </div>
  );
}
