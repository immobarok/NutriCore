"use client";

import { useState } from "react";
import {
  Pencil,
  Check,
  X,
  Camera,
  Mail,
  Lock,
  MapPin,
  User,
  Phone,
  ArrowLeft,
  Leaf,
  Link as LinkIcon,
  Copy,
  Package,
  Star,
  Calendar,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

type EditSection = "profile" | "email" | "password" | "address" | null;

export default function AccountPage() {
  const [editing, setEditing] = useState<EditSection>(null);
  const [copied, setCopied] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "Jane",
    lastName: "Doe",
    phone: "+1 (555) 123-4567",
  });

  const [email, setEmail] = useState("jane@seed.com");
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [address, setAddress] = useState({
    street: "123 Green Leaf Avenue",
    city: "Los Angeles",
    state: "CA",
    zip: "90001",
    country: "United States",
  });

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://seed.com/u/jane-doe");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (section: EditSection) => {
    setEditing(null);
  };

  const SectionEditButton = ({ section }: { section: EditSection }) => (
    <button
      onClick={() => setEditing(section)}
      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#1a2e1a] transition-colors hover:bg-[#1a2e1a]/5"
    >
      <Pencil className="h-3 w-3" />
      Edit
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f4f4ef]">
      {/* ═══════════════════════════════════════
          HERO BANNER
         ═══════════════════════════════════════ */}
      <div className="relative h-125 md:h-[500] w-full bg-[#1a2e1a]">
        <picture>
          <source media="(min-width: 768px)" srcSet="https://i.ibb.co.com/4wxbXgKK/Chat-GPT-Image-May-12-2026-05-20-16-AM.png" />
          <Image
            width={1200}
            height={600}
            src="https://i.ibb.co.com/ZzmwYcQY/Chat-GPT-Image-May-12-2026-05-19-49-AM.png"
            alt="Account Cover Banner"
            className="h-full w-full object-cover object-left"
          />
        </picture>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* ═══════════════════════════════════════
          PROFILE HEADER
         ═══════════════════════════════════════ */}
      <div className="mx-auto max-w-3xl px-4">
        <div className="relative -mt-16 mb-8">
          <div className="flex flex-col items-center sm:flex-row sm:items-end sm:gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#f4f4ef] bg-[#1a2e1a] text-3xl font-semibold text-white shadow-lg">
                JD
              </div>
              <button className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1a2e1a] shadow-md transition-colors hover:bg-[#f4f4ef]">
                <Camera className="h-4 w-4" />
              </button>
            </div>

            {/* Info */}
            <div className="mt-4 text-center sm:mt-0 sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h1 className="text-2xl font-semibold text-[#1a2e1a]">
                  {profile.firstName} {profile.lastName}
                </h1>
                <LinkIcon className="h-4 w-4 text-[#1a2e1a]/40" />
              </div>
              <div className="mt-1 flex items-center gap-1.5 justify-center sm:justify-start text-sm text-[#1a2e1a]/60">
                <MapPin className="h-3.5 w-3.5" />
                {address.city}, {address.state}
                <ExternalLink className="h-3 w-3" />
              </div>

              {/* Copy Link */}
              <button
                onClick={handleCopyLink}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#1a2e1a]/10 bg-white px-4 py-2 text-xs font-medium text-[#1a2e1a] shadow-sm transition-all hover:bg-[#fafaf7]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-green-600" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy link to share
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-8 flex items-center justify-center gap-px overflow-hidden rounded-2xl bg-white shadow-sm sm:justify-start">
            {[
              { value: "12", label: "Orders", icon: Package },
              { value: "4.8", label: "Avg. Rating", icon: Star },
              { value: "May 2024", label: "Member Since", icon: Calendar },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-1 flex-col items-center gap-1 px-6 py-4 sm:flex-row sm:gap-3 ${
                  i !== 2 ? "border-r border-[#1a2e1a]/5" : ""
                }`}
              >
                <stat.icon className="h-4 w-4 text-[#1a2e1a]/40" />
                <div className="text-center sm:text-left">
                  <p className="text-lg font-semibold text-[#1a2e1a]">{stat.value}</p>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#1a2e1a]/50">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Back Link */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-xs text-[#1a2e1a]/60 hover:text-[#1a2e1a] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </Link>
        <div className="space-y-4 pb-16">
          {/* Profile */}
          <Card className="border-0 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1a2e1a]/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a2e1a]/5">
                  <User className="h-4 w-4 text-[#1a2e1a]" />
                </div>
                <h2 className="text-sm font-semibold text-[#1a2e1a]">Profile</h2>
              </div>
              {editing !== "profile" && <SectionEditButton section="profile" />}
            </div>
            <CardContent className="p-6">
              {editing === "profile" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">First Name</Label>
                      <Input
                        value={profile.firstName}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">Last Name</Label>
                      <Input
                        value={profile.lastName}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">Phone</Label>
                      <Input
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button onClick={() => handleSave("profile")} className="h-9 bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90">
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setEditing(null)} className="h-9 border-[#1a2e1a]/10 text-[#1a2e1a] hover:bg-[#f4f4ef]">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#1a2e1a]/40">Full Name</p>
                    <p className="mt-1 text-sm font-medium text-[#1a2e1a]">{profile.firstName} {profile.lastName}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#1a2e1a]/40">Phone</p>
                    <p className="mt-1 text-sm font-medium text-[#1a2e1a]">{profile.phone}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="border-0 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1a2e1a]/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a2e1a]/5">
                  <Mail className="h-4 w-4 text-[#1a2e1a]" />
                </div>
                <h2 className="text-sm font-semibold text-[#1a2e1a]">Email</h2>
              </div>
              {editing !== "email" && <SectionEditButton section="email" />}
            </div>
            <CardContent className="p-6">
              {editing === "email" ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-[#1a2e1a]/70">Email Address</Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleSave("email")} className="h-9 bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90">
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Update Email
                    </Button>
                    <Button variant="outline" onClick={() => setEditing(null)} className="h-9 border-[#1a2e1a]/10 text-[#1a2e1a] hover:bg-[#f4f4ef]">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#1a2e1a]/40">Current Email</p>
                  <p className="mt-1 text-sm font-medium text-[#1a2e1a]">{email}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Password */}
          <Card className="border-0 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1a2e1a]/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a2e1a]/5">
                  <Lock className="h-4 w-4 text-[#1a2e1a]" />
                </div>
                <h2 className="text-sm font-semibold text-[#1a2e1a]">Password</h2>
              </div>
              {editing !== "password" && <SectionEditButton section="password" />}
            </div>
            <CardContent className="p-6">
              {editing === "password" ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-[#1a2e1a]/70">Current Password</Label>
                    <Input type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">New Password</Label>
                      <Input type="password" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">Confirm Password</Label>
                      <Input type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleSave("password")} className="h-9 bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90">
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Update Password
                    </Button>
                    <Button variant="outline" onClick={() => setEditing(null)} className="h-9 border-[#1a2e1a]/10 text-[#1a2e1a] hover:bg-[#f4f4ef]">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#1a2e1a]/40">Password</p>
                  <p className="mt-1 text-sm font-medium text-[#1a2e1a]">••••••••••••</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Address */}
          <Card className="border-0 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1a2e1a]/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a2e1a]/5">
                  <MapPin className="h-4 w-4 text-[#1a2e1a]" />
                </div>
                <h2 className="text-sm font-semibold text-[#1a2e1a]">Shipping Address</h2>
              </div>
              {editing !== "address" && <SectionEditButton section="address" />}
            </div>
            <CardContent className="p-6">
              {editing === "address" ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-[#1a2e1a]/70">Street Address</Label>
                    <Input value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">City</Label>
                      <Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">State</Label>
                      <Input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">ZIP</Label>
                      <Input value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[#1a2e1a]/70">Country</Label>
                      <Input value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} className="h-10 border-[#1a2e1a]/10 bg-[#fafaf7] focus-visible:ring-[#1a2e1a]/20" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleSave("address")} className="h-9 bg-[#1a2e1a] text-white hover:bg-[#1a2e1a]/90">
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Save Address
                    </Button>
                    <Button variant="outline" onClick={() => setEditing(null)} className="h-9 border-[#1a2e1a]/10 text-[#1a2e1a] hover:bg-[#f4f4ef]">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-[#1a2e1a]">{address.street}</p>
                  <p className="text-sm text-[#1a2e1a]/70">{address.city}, {address.state} {address.zip}</p>
                  <p className="text-sm text-[#1a2e1a]/70">{address.country}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}