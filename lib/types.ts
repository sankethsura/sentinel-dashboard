// Types mirroring the monitor's REST responses.

export interface User {
  id: number;
  email: string;
  telegram_linked: boolean;
  telegram_bot_configured: boolean;
  telegram_bot_username: string | null;
}

export interface BotConfigResponse {
  ok: boolean;
}

export interface Vitals {
  mem_pct: number | null;
  cpu_pct: number | null;
  disk_pct: number | null;
}

export type ServerStatus = "healthy" | "incident" | "no_contact";

export interface Server {
  id: number;
  name: string;
  server_id: string;
  status: ServerStatus;
  last_heartbeat_at: string | null;
  vitals: Vitals;
  created_at: string;
}

export type IncidentStatus = "open" | "diagnosing" | "resolved";

export interface Incident {
  id: number;
  server_id: number;
  failure_kind: string;
  status: IncidentStatus;
  diagnosis: string | null;
  suggested_fix: string | null;
  exit_status: string | null;
  opened_at: string;
  resolved_at: string | null;
}

export interface CreateServerResponse {
  server: Server;
  api_key: string;
  sentinel_yaml: string;
  install: string;
}

export interface LinkTokenResponse {
  link_token: string;
  deep_link: string;
  bot_username: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
