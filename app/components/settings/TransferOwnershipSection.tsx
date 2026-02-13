import { ArrowRightLeft } from "lucide-react";

interface TransferOwnershipSectionProps {
  onTransferClick: () => void;
}

export default function TransferOwnershipSection({
  onTransferClick,
}: TransferOwnershipSectionProps) {
  return (
    <section className="pt-10 border-t border-neutral-900">
      <div className="flex items-center gap-2 mb-4">
        <ArrowRightLeft className="w-4 h-4 text-blue-500" />
        <h2 className="text-blue-500 font-bold uppercase tracking-widest text-xs">
          Transfer Ownership
        </h2>
      </div>

      <div className="p-6 border border-blue-500/20 bg-blue-500/5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="font-bold text-white">Transfer to Another Member</p>
          <p className="text-sm text-neutral-500 max-w-md">
            Transfer full ownership of this organization to another member. You
            will become a regular member.
          </p>
        </div>
        <button
          onClick={onTransferClick}
          className="px-4 py-2 cursor-pointer bg-blue-500/10 border border-blue-500/20 text-blue-500 text-sm font-bold rounded-lg hover:bg-blue-500 hover:text-white transition-all whitespace-nowrap"
        >
          Transfer Ownership
        </button>
      </div>
    </section>
  );
}
