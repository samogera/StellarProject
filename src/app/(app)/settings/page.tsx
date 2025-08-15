
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import ThemeToggle from "@/components/theme-toggle";

export default function SettingsPage() {
    const [notificationPrefs, setNotificationPrefs] = useState({
        email: true,
        push: false,
        inApp: true,
    });
    const { toast } = useToast();

    const handlePreferenceChange = (key: keyof typeof notificationPrefs) => {
        setNotificationPrefs(prev => ({...prev, [key]: !prev[key]}));
    }

    const handleSaveChanges = () => {
        // Here you would typically save to a backend
        toast({
            title: "Settings Saved",
            description: "Your notification preferences have been updated.",
        });
    }

  return (
    <div className="space-y-8">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground">Manage your account, appearance, and notification settings.</p>
        </div>
        
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-3">
            <div className="md:col-span-1">
                <h2 className="text-lg font-semibold">General</h2>
                <p className="text-sm text-muted-foreground">Update your public profile and account details.</p>
            </div>
            <div className="md:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                        <CardDescription>This information will be displayed publicly.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <p className="text-sm text-muted-foreground">Your profile is managed on a separate page. Click the button below to make changes.</p>
                    </CardContent>
                    <CardFooter>
                        <Button asChild variant="outline">
                            <Link href="/profile">
                                Go to Profile
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>

        <Separator />

        <div className="grid gap-x-8 gap-y-4 md:grid-cols-3">
            <div className="md:col-span-1">
                 <h2 className="text-lg font-semibold">Appearance</h2>
                <p className="text-sm text-muted-foreground">Customize the look and feel of the application.</p>
            </div>
             <div className="md:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Theme</CardTitle>
                        <CardDescription>Select your preferred theme.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ThemeToggle />
                    </CardContent>
                </Card>
             </div>
        </div>
        
        <Separator />

         <div className="grid gap-x-8 gap-y-4 md:grid-cols-3">
            <div className="md:col-span-1">
                 <h2 className="text-lg font-semibold">Notifications</h2>
                <p className="text-sm text-muted-foreground">Choose how you want to be notified.</p>
            </div>
             <div className="md:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Preferences</CardTitle>
                        <CardDescription>Select the types of notifications you want to receive.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4">
                           <Label htmlFor="email-notifications" className="flex flex-col space-y-1 mb-2 sm:mb-0">
                                <span>Email Notifications</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Receive updates and reminders via email.
                                </span>
                            </Label>
                            <Switch id="email-notifications" checked={notificationPrefs.email} onCheckedChange={() => handlePreferenceChange('email')} />
                        </div>
                         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4">
                            <Label htmlFor="push-notifications" className="flex flex-col space-y-1 mb-2 sm:mb-0">
                                <span>Push Notifications</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Get notified on your mobile device. (Coming Soon)
                                </span>
                            </Label>
                            <Switch id="push-notifications" checked={notificationPrefs.push} onCheckedChange={() => handlePreferenceChange('push')} disabled />
                        </div>
                         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4">
                            <Label htmlFor="in-app-notifications" className="flex flex-col space-y-1 mb-2 sm:mb-0">
                                <span>In-App Notifications</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                   Show notifications within the application.
                                </span>
                            </Label>
                            <Switch id="in-app-notifications" checked={notificationPrefs.inApp} onCheckedChange={() => handlePreferenceChange('inApp')} />
                        </div>
                    </CardContent>
                     <CardFooter>
                        <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </CardFooter>
                </Card>
             </div>
        </div>
    </div>
  );
}

    