"use client";

import { OrganizationMember } from "@/app/types/organization";
import MemberRow from "./MemberRow";

interface MembersTableProps {
  members: OrganizationMember[];
  currentUserRole?: string;
}

export default function MembersTable({
  members,
  currentUserRole,
}: MembersTableProps) {
  return (
    <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-black/20">
      {/* Table view: hidden on mobile, visible on sm (640px) and up */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-neutral-900/50 text-[10px] font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {members.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                currentUserRole={currentUserRole}
                isMobile={false}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Card view: visible on mobile only, hidden on sm+ */}
      <div className="sm:hidden divide-y divide-neutral-900">
        {members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            currentUserRole={currentUserRole}
            isMobile={true}
          />
        ))}
      </div>
    </div>
  );
}
