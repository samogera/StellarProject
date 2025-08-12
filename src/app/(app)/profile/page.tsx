
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera, Plus, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const [name, setName] = useState("Stellar Ambassador");
  const [bio, setBio] = useState("Passionate about decentralization and building the future on Stellar.");
  const [skills, setSkills] = useState(['DeFi', 'Soroban', 'Community Building', 'Event Planning']);
  const [newSkill, setNewSkill] = useState('');
  const [avatarPreview, setAvatarPreview] = useState("https://placehold.co/100x100.png");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();

  useEffect(() => {
    const savedAvatar = localStorage.getItem('user-avatar');
    if (savedAvatar) {
      setAvatarPreview(savedAvatar);
    }
  }, []);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };
  
  const handleSaveChanges = () => {
    // In a real app, you'd upload avatarFile if it exists to a cloud storage,
    // get the URL, then save the name, bio, skills, and new avatar URL to Firestore.
    // Here, we'll simulate this by saving the avatar to local storage.
    if (avatarPreview) {
      localStorage.setItem('user-avatar', avatarPreview);
    }
    
    toast({
      title: "Profile Updated!",
      description: "Your changes have been saved successfully.",
    });

    // Dispatch an event to notify other components (like the UserNav) to update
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

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">Manage your public profile information.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>This information will be displayed on the leaderboard and mentorship hub.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
               <Input 
                  placeholder="Add a new skill" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                />
               <Button onClick={handleAddSkill} size="icon" type="button">
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">Add Skill</span>
               </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </div>
    </div>
  );
}
