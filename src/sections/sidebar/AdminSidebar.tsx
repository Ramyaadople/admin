"use client";

import { usePathname } from "next/navigation";
import { useSettingsContext } from "@/providers/SettingsProvider";
import { CgArrowsExpandUpLeft } from "react-icons/cg";
import {
  FiFileText,
  FiUsers,
  FiDatabase,
  FiCpu,
  FiBookOpen,
  FiMessageSquare,
  FiDollarSign,
  FiBarChart2,
  FiShield,
  FiSettings,
} from "react-icons/fi";
import Text from "@/refresh-components/texts/Text";
import SidebarSection from "@/sections/sidebar/SidebarSection";
import SidebarWrapper from "@/sections/sidebar/SidebarWrapper";
import SidebarBody from "@/sections/sidebar/SidebarBody";
import SidebarTab from "@/refresh-components/buttons/SidebarTab";
import { useIsKGExposed } from "@/app/admin/kg/utils";
import { useCustomAnalyticsEnabled } from "@/lib/hooks/useCustomAnalyticsEnabled";
import { useUser } from "@/providers/UserProvider";
import { UserRole } from "@/lib/types";
import {
  useBillingInformation,
  useLicense,
  hasActiveSubscription,
} from "@/lib/billing";
import { usePaidEnterpriseFeaturesEnabled } from "@/components/settings/usePaidEnterpriseFeaturesEnabled";
import { CombinedSettings } from "@/interfaces/settings";
import { SvgArrowUpCircle } from "@opal/icons";
import { ADMIN_PATHS, sidebarItem } from "@/lib/admin-routes";
import UserAvatarPopover from "@/sections/sidebar/UserAvatarPopover";

// ─── Custom nav items with icons ───────────────────────────────────────────

const custom_main_items = () => [
  { link: "/admin/applications",   icon: FiFileText,      name: "Applications" },
  { link: "/admin/applicants",     icon: FiUsers,         name: "Applicants" },
  { link: "/admin/bank-sweep",     icon: FiDatabase,      name: "Bank Sweep Rules" },
  { link: "/admin/ai-decisions",   icon: FiCpu,           name: "AI Decisions" },
  { link: "/admin/knowledge-base", icon: FiBookOpen,      name: "Knowledge Base" },
  { link: "/admin/chatbot-logs",   icon: FiMessageSquare, name: "Chatbot Logs" },
  { link: "/admin/transactions",   icon: FiDollarSign,    name: "Transactions" },
  { link: "/admin/system-logs",    icon: FiBarChart2,     name: "System Logs" },
];

const custom_access_items = () => [
  { link: "/admin/roles",    icon: FiShield,   name: "Roles & Permissions" },
  { link: "/admin/settings", icon: FiSettings, name: "Settings" },
];

// ─── Original items (kept) ────────────────────────────────────────────────

const connectors_items = () => [
  sidebarItem(ADMIN_PATHS.INDEXING_STATUS),
  sidebarItem(ADMIN_PATHS.ADD_CONNECTOR),
];

const document_management_items = () => [
  sidebarItem(ADMIN_PATHS.DOCUMENT_SETS),
  sidebarItem(ADMIN_PATHS.DOCUMENT_EXPLORER),
  sidebarItem(ADMIN_PATHS.DOCUMENT_FEEDBACK),
];

// Custom Agents: only "Agents" item (no Slack/Discord/MCP/OpenAPI/Standard Answers)
const custom_agents_items = () => [
  sidebarItem(ADMIN_PATHS.AGENTS),
];

const collections = (
  isCurator: boolean,
  enableCloud: boolean,
  enableEnterprise: boolean,
  settings: CombinedSettings | null,
  kgExposed: boolean,
  customAnalyticsEnabled: boolean,
  hasSubscription: boolean
) => {
  const vectorDbEnabled = settings?.settings.vector_db_enabled !== false;

  return [
    // ── Custom top-level sections ──────────────────────────────────────
    {
      name: "",
      items: custom_main_items(),
    },
    {
      name: "Access",
      items: custom_access_items(),
    },

    // ── User Management ────────────────────────────────────────────────
    {
      name: "User Management",
      items: [
        sidebarItem(ADMIN_PATHS.USERS),
        ...(enableEnterprise ? [sidebarItem(ADMIN_PATHS.GROUPS)] : []),
        sidebarItem(ADMIN_PATHS.API_KEYS),
        sidebarItem(ADMIN_PATHS.TOKEN_RATE_LIMITS),
      ],
    },

    // ── Connectors ─────────────────────────────────────────────────────
    ...(vectorDbEnabled
      ? [{ name: "Connectors", items: connectors_items() }]
      : []),

    // ── Document Management ────────────────────────────────────────────
    ...(vectorDbEnabled
      ? [{ name: "Document Management", items: document_management_items() }]
      : []),

    // ── Custom Agents (Agents only) ────────────────────────────────────
    {
      name: "Custom Agents",
      items: custom_agents_items(),
    },

    // ── Configuration (no Image Generation) ───────────────────────────
    ...(!isCurator
      ? [
          {
            name: "Configuration",
            items: [
              sidebarItem(ADMIN_PATHS.CHAT_PREFERENCES),
              sidebarItem(ADMIN_PATHS.LLM_MODELS),
              sidebarItem(ADMIN_PATHS.WEB_SEARCH),
              // IMAGE_GENERATION removed intentionally
              sidebarItem(ADMIN_PATHS.CODE_INTERPRETER),
              ...(!enableCloud && vectorDbEnabled
                ? [
                    {
                      ...sidebarItem(ADMIN_PATHS.SEARCH_SETTINGS),
                      error: settings?.settings.needs_reindexing,
                    },
                  ]
                : []),
              sidebarItem(ADMIN_PATHS.DOCUMENT_PROCESSING),
              sidebarItem(ADMIN_PATHS.SLACK_BOTS),
              sidebarItem(ADMIN_PATHS.DISCORD_BOTS),
              sidebarItem(ADMIN_PATHS.MCP_ACTIONS),
              sidebarItem(ADMIN_PATHS.OPENAPI_ACTIONS),
              ...(enableEnterprise
                ? [sidebarItem(ADMIN_PATHS.STANDARD_ANSWERS)]
                : []),
              ...(kgExposed ? [sidebarItem(ADMIN_PATHS.KNOWLEDGE_GRAPH)] : []),
            ],
          },
        ]
      : []),

    // ── Performance ────────────────────────────────────────────────────
    ...(enableEnterprise && !isCurator
      ? [
          {
            name: "Performance",
            items: [
              sidebarItem(ADMIN_PATHS.USAGE),
              ...(settings?.settings.query_history_type !== "disabled"
                ? [sidebarItem(ADMIN_PATHS.QUERY_HISTORY)]
                : []),
              ...(!enableCloud && customAnalyticsEnabled
                ? [sidebarItem(ADMIN_PATHS.CUSTOM_ANALYTICS)]
                : []),
            ],
          },
        ]
      : []),

    // ── Billing / Upgrade ──────────────────────────────────────────────
    ...(!isCurator
      ? [
          {
            name: "Plan",
            items: [
              ...(enableEnterprise ? [sidebarItem(ADMIN_PATHS.THEME)] : []),
              {
                ...sidebarItem(ADMIN_PATHS.BILLING),
                ...(hasSubscription
                  ? {}
                  : { name: "Upgrade Plan", icon: SvgArrowUpCircle }),
              },
              ...(settings?.settings.opensearch_indexing_enabled
                ? [sidebarItem(ADMIN_PATHS.INDEX_MIGRATION)]
                : []),
            ],
          },
        ]
      : []),
  ];
};

// ─── Props ─────────────────────────────────────────────────────────────────

interface AdminSidebarProps {
  enableCloudSS: boolean;
  enableEnterpriseSS: boolean;
}

// ─── Component ─────────────────────────────────────────────────────────────

export default function AdminSidebar({
  enableCloudSS,
  enableEnterpriseSS,
}: AdminSidebarProps) {
  const { kgExposed } = useIsKGExposed();
  const pathname = usePathname();
  const { customAnalyticsEnabled } = useCustomAnalyticsEnabled();
  const { user } = useUser();
  const settings = useSettingsContext();
  const { data: billingData } = useBillingInformation();
  const { data: licenseData } = useLicense();
  const enableEnterprise = usePaidEnterpriseFeaturesEnabled();

  const isCurator =
    user?.role === UserRole.CURATOR || user?.role === UserRole.GLOBAL_CURATOR;

  const hasSubscription = Boolean(
    (billingData && hasActiveSubscription(billingData)) ||
      licenseData?.has_license
  );

  const items = collections(
    isCurator,
    enableCloudSS,
    enableEnterprise,
    settings,
    kgExposed,
    customAnalyticsEnabled,
    hasSubscription
  );

  return (
    <SidebarWrapper>
      <SidebarBody
        scrollKey="admin-sidebar"
        actionButtons={
          <SidebarTab
            icon={({ className }) => (
              <CgArrowsExpandUpLeft className={className} size={16} />
            )}
            href="/app"
          >
            Exit Admin
          </SidebarTab>
        }
        footer={
          <div className="flex flex-col gap-2">
            {settings.webVersion && (
              <Text as="p" text02 secondaryBody className="px-2">
                {`Onyx version: ${settings.webVersion}`}
              </Text>
            )}
            <UserAvatarPopover />
          </div>
        }
      >
        {items.map((collection, index) => (
          <SidebarSection key={index} title={collection.name}>
            <div className="flex flex-col w-full">
              {collection.items.map(({ link, icon: Icon, name }, index) => (
                <SidebarTab
                  key={index}
                  href={link}
                  selected={pathname.startsWith(link)}
                  icon={({ className }) => (
                    <Icon className={className} size={16} />
                  )}
                >
                  {name}
                </SidebarTab>
              ))}
            </div>
          </SidebarSection>
        ))}
      </SidebarBody>
    </SidebarWrapper>
  );
}