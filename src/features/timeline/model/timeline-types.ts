export type TimelineEvent = {
  code: number;
  name?: string;
  date: string;
  data?: any;
};

export type TimelineEnvelope = {
  serverId: string;
  characterId: string;
  characterName: string;
  level: number;
  jobId: string;
  jobGrowId: string;
  jobName: string;
  jobGrowName: string;
  fame?: number;
  adventureName?: string;
  guildId?: string;
  guildName?: string;
  timeline: {
    date: { start: string; end: string };
    next: string | null;
    rows: TimelineEvent[];
  };
};
