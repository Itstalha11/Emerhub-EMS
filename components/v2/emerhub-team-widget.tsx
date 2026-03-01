import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TeamMember {
  name: string;
  initials: string;
  role: string;
}

interface EmerhubTeamWidgetProps {
  members: TeamMember[];
}

export function EmerhubTeamWidget({ members }: EmerhubTeamWidgetProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-5">
      <h3 className="text-[14px] font-semibold text-gray-900 mb-4">
        Your Emerhub Team
      </h3>
      <div className="space-y-3">
        {members.map((member) => (
          <div key={member.name} className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gray-100 text-gray-600 text-[11px] font-medium">
                {member.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-gray-800 truncate">
                {member.name}
              </p>
              <p className="text-[11px] text-gray-400 truncate">{member.role}</p>
            </div>
            <button className="text-[12px] font-medium text-gray-500 hover:text-gray-700 transition-colors">
              Message
            </button>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-3 mt-4">
        <p className="text-[12px] text-gray-400">
          General inquiries:{" "}
          <a
            href="mailto:support@emerhub.com"
            className="text-gray-600 hover:text-gray-800 underline decoration-gray-300 underline-offset-2 transition-colors"
          >
            support@emerhub.com
          </a>
        </p>
      </div>
    </div>
  );
}
