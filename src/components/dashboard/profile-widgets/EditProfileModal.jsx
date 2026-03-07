"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Loader2,
  Plus,
  Trash2,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { updateUser } from "@/hooks/api";
import ImageUploadButton from "@/components/ui/ImageUploadButton";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function EditProfileModal({
  isOpen,
  onClose,
  user,
  onProfileUpdate,
}) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        // Basic
        username: user.username || "",
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        professionalTitle: user.professionalTitle || "",
        currentLocation: user.currentLocation || "",
        phoneNumber: user.phoneNumber || "",
        bio: user.bio || "",
        // Visuals
        bannerUrl: user.bannerUrl || "",
        avatarUrl: user.avatarUrl || "",
        // Links
        portfolioLink: user.portfolioLink || "",
        linkedin: user.socialLinks?.linkedin || "",
        twitter: user.socialLinks?.twitter || "",
        github: user.socialLinks?.github || "",
        // Arrays (Strings)
        skills: user.skills ? user.skills.join(", ") : "",
        languages: user.languages ? user.languages.join(", ") : "",
        interests: user.interests ? user.interests.join(", ") : "",
        // Complex Arrays
        workExperience: user.workExperience || [],
        education: user.education || [],
        projects: user.projects || [],
        // Legacy
        yearOfGraduation: user.yearOfGraduation || "",
        nameOfOrganisation: user.nameOfOrganisation || "",
      });
    }
  }, [user, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayItemChange = (index, arrayName, field, value) => {
    const newArray = [...formData[arrayName]];
    newArray[index] = { ...newArray[index], [field]: value };
    setFormData({ ...formData, [arrayName]: newArray });
  };

  const addItem = (arrayName, itemTemplate) => {
    setFormData({
      ...formData,
      [arrayName]: [...(formData[arrayName] || []), itemTemplate],
    });
  };

  const removeItem = (arrayName, index) => {
    const newArray = formData[arrayName].filter((_, i) => i !== index);
    setFormData({ ...formData, [arrayName]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skills: formData.skills
          ? formData.skills
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        languages: formData.languages
          ? formData.languages
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        interests: formData.interests
          ? formData.interests
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        socialLinks: {
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          github: formData.github,
        },
      };
      // Avoid sending empty username to backend (prevents duplicate key on "")
      if (!payload.username || !payload.username.trim()) {
        delete payload.username;
      } else {
        payload.username = payload.username.trim();
      }
      delete payload.linkedin;
      delete payload.twitter;
      delete payload.github;

      const updatedUser = await updateUser(payload);
      toast.success("Profile updated successfully!");
      if (onProfileUpdate) onProfileUpdate(updatedUser);
      onClose();
    } catch (err) {
      // Use backend error message (e.g., "Username taken")
      toast.error(err.response?.data?.error || "Profile update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] flex flex-col overflow-hidden p-0">
        <DialogHeader className="px-6 py-4 border-b bg-gray-50">
          <DialogTitle>Edit Your Profile</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="w-full grid grid-cols-4 mb-6">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="visuals">Images</TabsTrigger>
              <TabsTrigger value="resume">Resume</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            </TabsList>

            <form id="profile-form" onSubmit={handleSubmit}>
              {/* === BASIC INFO === */}
              <TabsContent value="basic" className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name <span className="text-red-500">*</span></Label>
                    <Input
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name <span className="text-red-500">*</span></Label>
                    <Input
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* --- USERNAME FIELD WITH HINT --- */}
                <div className="space-y-2">
                  <Label>Username <span className="text-red-500">*</span></Label>
                  <Input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="unique_username"
                    required
                  />
                  <div className="flex items-start gap-2 p-2 bg-amber-50 border border-amber-200 rounded-md text-[11px] text-amber-800">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <p>
                      You can change your username up to 5 times every 30
                      minutes. Past usernames cannot be reused for 14 days.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Professional Title <span className="text-red-500">*</span></Label>
                  <Input
                    name="professionalTitle"
                    value={formData.professionalTitle}
                    onChange={handleChange}
                    placeholder="e.g. Architect, Student"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bio / Summary</Label>
                  <Textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone <span className="text-red-500">*</span></Label>
                    <PhoneInput
                      international
                      defaultCountry="IN"
                      value={formData.phoneNumber}
                      onChange={(value) => setFormData({ ...formData, phoneNumber: value })}
                      placeholder="e.g., +91 1234567890"
                      className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-zinc-900 focus-within:ring-offset-2"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Location <span className="text-red-500">*</span></Label>
                    <Input
                      name="currentLocation"
                      value={formData.currentLocation}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Organization / College <span className="text-red-500">*</span></Label>
                    <Input
                      name="nameOfOrganisation"
                      value={formData.nameOfOrganisation}
                      onChange={handleChange}
                      placeholder="Your Company or University"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Year of Graduation <span className="text-red-500">*</span></Label>
                    <Input
                      name="yearOfGraduation"
                      value={formData.yearOfGraduation}
                      onChange={handleChange}
                      placeholder="e.g. 2025"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3">Social Links</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Portfolio URL</Label>
                      <Input
                        name="portfolioLink"
                        value={formData.portfolioLink}
                        onChange={handleChange}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>LinkedIn</Label>
                      <Input
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Twitter / X</Label>
                      <Input
                        name="twitter"
                        value={formData.twitter}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>GitHub</Label>
                      <Input
                        name="github"
                        value={formData.github}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* ... (Other tabs: Visuals, Resume, Portfolio remain the same as previous update) ... */}
              {/* === VISUALS === */}
              <TabsContent value="visuals" className="space-y-6">
                <div className="border p-5 rounded-xl bg-slate-50/50">
                  <Label className="mb-3 block font-bold">
                    Profile Picture
                  </Label>
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                      {formData.avatarUrl ? (
                        <img
                          src={formData.avatarUrl}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-slate-400">
                          <ImageIcon />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-3">
                      <ImageUploadButton
                        onUploadComplete={(url) =>
                          setFormData({ ...formData, avatarUrl: url })
                        }
                        label="Upload New Avatar"
                      />
                      <div className="relative">
                        <span className="text-xs text-gray-400 bg-white px-1 absolute -top-2 left-2">
                          OR
                        </span>
                        <Input
                          name="avatarUrl"
                          value={formData.avatarUrl}
                          onChange={handleChange}
                          placeholder="Paste Image URL"
                          className="text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border p-5 rounded-xl bg-slate-50/50">
                  <Label className="mb-3 block font-bold">Banner Image</Label>
                  <div className="h-32 w-full bg-slate-200 rounded-lg overflow-hidden mb-4 border-2 border-white shadow-sm">
                    {formData.bannerUrl ? (
                      <img
                        src={formData.bannerUrl}
                        alt="Banner"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-400">
                        No Banner
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <ImageUploadButton
                      onUploadComplete={(url) =>
                        setFormData({ ...formData, bannerUrl: url })
                      }
                      label="Upload Banner"
                    />
                    <Input
                      name="bannerUrl"
                      value={formData.bannerUrl}
                      onChange={handleChange}
                      placeholder="Paste Image URL"
                      className="flex-1"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* === RESUME === */}
              <TabsContent value="resume" className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-semibold">
                      Work Experience
                    </Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        addItem("workExperience", {
                          role: "",
                          company: "",
                          duration: "",
                          description: "",
                        })
                      }
                    >
                      <Plus size={14} className="mr-1" /> Add
                    </Button>
                  </div>
                  <Accordion type="single" collapsible className="w-full">
                    {formData.workExperience?.map((item, i) => (
                      <AccordionItem
                        value={`item-${i}`}
                        key={i}
                        className="border rounded-lg px-3 mb-2 bg-white"
                      >
                        <div className="flex items-center w-full">
                          <AccordionTrigger className="flex-1 hover:no-underline py-3">
                            <div className="text-left">
                              <div className="font-semibold text-sm">
                                {item.role || "New Role"}
                              </div>
                              <div className="text-xs text-gray-500">
                                {item.company || "Company"}
                              </div>
                            </div>
                          </AccordionTrigger>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:bg-red-50 h-8 w-8 ml-2"
                            onClick={() => removeItem("workExperience", i)}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                        <AccordionContent className="space-y-3 pt-2 pb-4 px-1">
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              placeholder="Role / Job Title"
                              value={item.role}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "workExperience",
                                  "role",
                                  e.target.value
                                )
                              }
                            />
                            <Input
                              placeholder="Company Name"
                              value={item.company}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "workExperience",
                                  "company",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <Input
                            placeholder="Duration (e.g. Jan 2023 - Present)"
                            value={item.duration}
                            onChange={(e) =>
                              handleArrayItemChange(
                                i,
                                "workExperience",
                                "duration",
                                e.target.value
                              )
                            }
                          />
                          <Textarea
                            placeholder="Description of responsibilities..."
                            value={item.description}
                            onChange={(e) =>
                              handleArrayItemChange(
                                i,
                                "workExperience",
                                "description",
                                e.target.value
                              )
                            }
                          />
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-semibold">Education</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        addItem("education", {
                          degree: "",
                          institution: "",
                          year: "",
                        })
                      }
                    >
                      <Plus size={14} className="mr-1" /> Add
                    </Button>
                  </div>
                  {formData.education?.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-2 items-start mb-2 p-3 bg-gray-50 rounded-lg border"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                        <Input
                          placeholder="Degree"
                          value={item.degree}
                          onChange={(e) =>
                            handleArrayItemChange(
                              i,
                              "education",
                              "degree",
                              e.target.value
                            )
                          }
                        />
                        <Input
                          placeholder="Institution"
                          value={item.institution}
                          onChange={(e) =>
                            handleArrayItemChange(
                              i,
                              "education",
                              "institution",
                              e.target.value
                            )
                          }
                        />
                        <Input
                          placeholder="Year"
                          value={item.year}
                          onChange={(e) =>
                            handleArrayItemChange(
                              i,
                              "education",
                              "year",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="text-red-500 h-10 w-10"
                        onClick={() => removeItem("education", i)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <Label>Skills (Comma separated)</Label>
                  <Textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="AutoCAD, Revit, SketchUp, etc."
                  />
                </div>
              </TabsContent>

              {/* === PORTFOLIO === */}
              <TabsContent value="portfolio" className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <Label className="text-base font-semibold">Projects</Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      addItem("projects", {
                        title: "",
                        category: "",
                        year: "",
                        image: "",
                        link: "",
                        description: "",
                      })
                    }
                  >
                    <Plus size={14} className="mr-1" /> Add Project
                  </Button>
                </div>

                <Accordion
                  type="single"
                  collapsible
                  className="w-full space-y-3"
                >
                  {formData.projects?.map((proj, i) => (
                    <AccordionItem
                      value={`proj-${i}`}
                      key={i}
                      className="border rounded-lg overflow-hidden bg-white"
                    >
                      <div className="flex items-center w-full px-3">
                        <AccordionTrigger className="flex-1 hover:no-underline py-3">
                          <div className="flex items-center gap-3 text-left">
                            <div className="h-10 w-14 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                              {proj.image ? (
                                <img
                                  src={proj.image}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">
                                  <ImageIcon size={16} />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="font-semibold text-sm">
                                {proj.title || "New Project"}
                              </div>
                              <div className="text-xs text-gray-500">
                                {proj.category || "Category"}
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:bg-red-50 h-8 w-8 ml-2"
                          onClick={() => removeItem("projects", i)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>

                      <AccordionContent className="p-4 bg-gray-50/50 border-t space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs">Title</Label>
                            <Input
                              value={proj.title}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "title",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Category</Label>
                            <Input
                              value={proj.category}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "category",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Description</Label>
                          <Input
                            value={proj.description}
                            onChange={(e) =>
                              handleArrayItemChange(
                                i,
                                "projects",
                                "description",
                                e.target.value
                              )
                            }
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs">Year</Label>
                            <Input
                              value={proj.year}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "year",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Link</Label>
                            <Input
                              value={proj.link}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "link",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Thumbnail</Label>
                          <div className="flex gap-2">
                            <ImageUploadButton
                              onUploadComplete={(url) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "image",
                                  url
                                )
                              }
                              label="Upload"
                              className="shrink-0"
                            />
                            <Input
                              value={proj.image}
                              onChange={(e) =>
                                handleArrayItemChange(
                                  i,
                                  "projects",
                                  "image",
                                  e.target.value
                                )
                              }
                              placeholder="Image URL"
                            />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            </form>
          </Tabs>
        </div>

        <DialogFooter className="px-6 py-4 border-t bg-gray-50">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="profile-form" disabled={loading}>
            {loading ? (
              <Loader2 className="animate-spin h-4 w-4 mr-2" />
            ) : (
              "Save Changes"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
