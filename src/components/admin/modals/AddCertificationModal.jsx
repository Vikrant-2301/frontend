// components/modals/AddCertificationModal.jsx
import React from "react";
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
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

function AddCertificationModal({
  isOpen,
  onClose,
  onSubmit,
  certificationEmail,
  setCertificationEmail,
  certificateSerialNumber,
  setCertificateSerialNumber,
  setCertificationFile,
  loading = false,
  error = null,
}) {
  const handleFileChange = (e) => {
    setCertificationFile(e.target.files[0]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-6 bg-white rounded-lg shadow-xl">
        <DialogHeader>
          <DialogTitle>Add Certification</DialogTitle>
        </DialogHeader>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <form onSubmit={onSubmit} className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="certificationEmail">Email</Label>
            <Input
              type="email"
              id="certificationEmail"
              value={certificationEmail}
              onChange={(e) => setCertificationEmail(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="certificateSerialNumber">
              Certificate Serial Number
            </Label>
            <Input
              type="text"
              id="certificateSerialNumber"
              value={certificateSerialNumber}
              onChange={(e) => setCertificateSerialNumber(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="certificationFile">Upload Certificate</Label>
            <Input
              type="file"
              id="certificationFile"
              onChange={handleFileChange}
              required
            />
          </div>
          <DialogFooter className="flex justify-end mt-4 space-x-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddCertificationModal;
