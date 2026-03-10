import React from 'react';
import { motion } from 'framer-motion';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { User } from '@/types/user';

interface EditProviderModalProps {
  provider: User | null;
  onEdit: (provider: User) => void;
  onClose: () => void;
}

const EditProviderModal: React.FC<EditProviderModalProps> = ({ provider, onEdit, onClose }) => {
  const [editingProvider, setEditingProvider] = React.useState<User | null>(provider);

  const handleSave = () => {
    if (editingProvider) {
      onEdit(editingProvider);
    }
    onClose();
  };

  if (!editingProvider) return null;

  return (
    <Dialog open={!!provider} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Provider</DialogTitle>
          <DialogDescription>
            Make changes to the provider here. Click save when you&#39;re done.
          </DialogDescription>
        </DialogHeader>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 py-4"
        >
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Name</Label>
            <Input
              id="name"
              value={editingProvider.fullname}
              onChange={(e) => setEditingProvider({ ...editingProvider, fullname: e.target.value })}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">Email</Label>
            <Input
              id="email"
              value={editingProvider.email}
              onChange={(e) => setEditingProvider({ ...editingProvider, email: e.target.value })}
              className="col-span-3"
            />
          </div>
          {/* Add more fields as needed */}
        </motion.div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProviderModal;