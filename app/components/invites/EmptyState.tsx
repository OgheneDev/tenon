import { Mail } from "lucide-react";

const EmptyState = () => {
  return (
    <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20 p-8 text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-neutral-800 flex items-center justify-center mb-4">
        <Mail className="w-8 h-8 text-neutral-500" />
      </div>
      <h3 className="text-lg font-medium mb-2">No pending invitations</h3>
      <p className="text-neutral-500 max-w-md mx-auto">
        Invite members to join your organization. They'll receive an email with
        a link to accept.
      </p>
    </div>
  );
};

export default EmptyState;
