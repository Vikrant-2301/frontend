"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus, Trash2 } from "lucide-react";

export default function AddNotificationModal({
  isOpen,
  onClose,
  onSubmit,
  users = [],
}) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [recipients, setRecipients] = useState([{ name: "", email: "" }]);
  const [selectedUserEmails, setSelectedUserEmails] = useState([]);

  useEffect(() => {
    if (!isOpen) {
      setTitle("");
      setMessage("");
      setAudience("all");
      setRecipients([{ name: "", email: "" }]);
      setSelectedUserEmails([]);
    }
  }, [isOpen]);

  const addRecipient = () =>
    setRecipients([...recipients, { name: "", email: "" }]);
  const removeRecipient = (i) =>
    setRecipients(recipients.filter((_, idx) => idx !== i));
  const setRecipientField = (i, field, value) => {
    const next = [...recipients];
    next[i] = { ...next[i], [field]: value };
    setRecipients(next);
  };

  const handleSubmit = () => {
    const fromUsers = (users || [])
      .filter((u) => selectedUserEmails.includes(u.email))
      .map((u) => ({
        name:
          [u.firstName, u.lastName].filter(Boolean).join(" ") ||
          u.name ||
          u.email,
        email: u.email,
      }));
    const manual = recipients.filter((r) => r.email);
    const finalRecipients =
      audience === "selected" ? [...fromUsers, ...manual] : [];
    onSubmit({ title, message, audience, recipients: finalRecipients });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send Notification</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Message</Label>
            <Textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div>
            <Label>Audience</Label>
            <RadioGroup
              value={audience}
              onValueChange={setAudience}
              className="flex gap-6 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="aud-all" />
                <Label htmlFor="aud-all">All Users</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="selected" id="aud-sel" />
                <Label htmlFor="aud-sel">Selected Users</Label>
              </div>
            </RadioGroup>
          </div>
          {audience === "selected" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Recipients</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addRecipient}
                >
                  <Plus className="w-4 h-4 mr-1" /> Add
                </Button>
              </div>
              {users?.length > 0 && (
                <div className="border rounded-lg p-3">
                  <div className="text-sm font-semibold mb-2">
                    Select from users
                  </div>
                  <div className="max-h-40 overflow-y-auto grid grid-cols-2 gap-2">
                    {users.map((u) => (
                      <label
                        key={u._id}
                        className="flex items-center gap-2 text-sm"
                      >
                        <input
                          type="checkbox"
                          checked={selectedUserEmails.includes(u.email)}
                          onChange={(e) => {
                            const next = new Set(selectedUserEmails);
                            if (e.target.checked) next.add(u.email);
                            else next.delete(u.email);
                            setSelectedUserEmails(Array.from(next));
                          }}
                        />
                        <span
                          className="truncate"
                          title={`${u.firstName || u.name || ""} ${
                            u.lastName || ""
                          } (${u.email})`}
                        >
                          {u.firstName || u.name || u.email} - {u.email}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              {recipients.map((r, i) => (
                <div key={i} className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Name"
                    value={r.name}
                    onChange={(e) =>
                      setRecipientField(i, "name", e.target.value)
                    }
                  />
                  <div className="flex gap-2">
                    <Input
                      className="flex-1"
                      placeholder="Email"
                      value={r.email}
                      onChange={(e) =>
                        setRecipientField(i, "email", e.target.value)
                      }
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => removeRecipient(i)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" onClick={handleSubmit}>
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
