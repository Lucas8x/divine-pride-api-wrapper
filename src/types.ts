import type { HeaderLanguagesTypes, ServersTypes } from './constants';

export type GetAchievementResponse = {
  id: number;
  title: string;
  summary: string;
  details: string;
  score: number;
  text: string;
  count: number;
  shortcut: number;
  itemId: number;
  titleId: number;
  buffId: number;
  ui_type: number;
  group: string;
  major: number;
  minor: number;
};

export type GetBuffResponse = {
  id: number;
  description: string;
  image: string;
  resetDead: boolean;
  resetDispel: boolean;
  save: boolean;
  debuff: boolean;
};

export type GetEfstResponse = {
  id: number;
  key?: string;
  name?: string;
  description?: string;
  iconUrl?: string;
  [key: string]: unknown;
};

export type LatestUpdatesType = 'monster' | 'item' | 'efst' | 'skill';

export type LatestUpdatesItem = {
  id: number;
  lastUpdate: string;
};

export type LatestUpdatesResponse = {
  region: string;
  type: LatestUpdatesType;
  startDate: string;
  endDate: string;
  results: LatestUpdatesItem[];
};

// ------------------------------------

export type Experience = {
  [key: string]: number;
};

export type GetExperienceResponse = {
  base_normal: Experience;
  base_rebirth: Experience;
};

// ------------------------------------

export type GetItemResponse = {
  id: number;
  name?: string;
  aegisName?: string;
  iconUrl?: string;
  type?: string;
  subType?: string;
  description?: string;
  sellPrice?: number;
  buyPrice?: number;
  weight?: number;
  canDrop?: boolean;
  canTrade?: boolean;
  canStore?: boolean;
  canCart?: boolean;
  canSellToNpc?: boolean;
  canMail?: boolean;
  canAuction?: boolean;
  canGuildStorage?: boolean;
  itemMoveInfo?: {
    drop?: boolean;
    trade?: boolean;
    store?: boolean;
    cart?: boolean;
    sell?: boolean;
    mail?: boolean;
    auction?: boolean;
    guildStore?: boolean;
  };
  allJobsAllowed?: boolean;
  allowedJobIds?: number[];
  sources?: unknown[];
  scripts?: unknown[];
  dataUpdatedAtUtc?: string;
  region?: string;
  classNum?: number;
  sets?: unknown[];
  soldBy?: unknown[];
  slots?: number;
  setname?: unknown;
  itemTypeId?: number;
  itemSubTypeId?: number;
  itemSummonInfoContainedIn?: Array<{
    Type: number;
    sourceId: number;
    sourceName: string;
    targetId: number;
    targetName: string;
    count: number;
    totalOfSource: number;
    summonType: unknown;
    chance: number;
  }>;
  itemSummonInfoContains?: unknown[];
  attack?: unknown;
  defense?: number;
  requiredLevel?: unknown;
  limitLevel?: unknown;
  itemLevel?: unknown;
  job?: number;
  compositionPos?: unknown;
  attribute?: unknown;
  location?: string;
};

export type GetMapResponse = {
  mapname: string;
  name: string;
  mp3: string;
  spawn: unknown[];
  npcs: Array<{
    id: number;
    name: string;
    job: number;
    x: number;
    y: number;
    type: string;
  }>;
};

// ------------------------------------

export type Stats = {
  attackRange: number;
  level: number;
  health: number;
  str: number;
  int: number;
  vit: number;
  dex: number;
  agi: number;
  luk: number;
  attack: Attack;
  defense: number;
  baseExperience: number;
  jobExperience: number;
  aggroRange: number;
  escapeRange: number;
  movementSpeed: number;
  attackSpeed: number;
  attackedSpeed: number;
  element: number;
  scale: number;
  race: number;
  magicDefense: number;
  hit: number;
  flee: number;
  ai: string;
  mvp: number;
  class: number;
};

export type Attack = {
  minimum: number;
  maximum: number;
};

export type Drop = {
  itemId: number;
  chance: number;
  stealProtected: boolean;
};

export type Spawn = {
  mapname: string;
  amount: number;
  respawnTime: number;
};

export type Skill = {
  skillId: number;
  status: string;
  level: number;
  chance: number;
  casttime: number;
  delay: number;
  interruptable: boolean;
  condition: unknown;
  conditionValue: unknown;
};

export type PropertyTable = {
  [elementIndex: string]: number;
};

export type GetMonsterResponse = {
  id: number;
  name?: string;
  spriteName?: string;
  level?: number;
  race?: string;
  element?: string;
  elementLevel?: number;
  size?: string;
  type?: string;
  health?: number;
  attackRange?: string;
  def?: number;
  mDef?: number;
  hit?: number;
  flee?: number;
  drops?: Drop[];
  mvpDrops?: Drop[];
  spawns?: Spawn[];
  skills?: Skill[];
  dataUpdatedAtUtc?: string;
  region?: string;
  dbname?: string;
  stats?: Stats;
  spawnSet?: unknown[];
  slaves?: unknown[];
  metamorphosis?: unknown[];
  sounds?: string[];
  questObjective?: number[];
  mapDrops?: unknown[];
  mvpdrops?: unknown[];
  spawn?: Spawn[];
  skill?: Skill[];
  propertyTable?: PropertyTable;
};

// ------------------------------------

export type GetNpcIdentityResponse = {
  [x: string]: number;
};

export type GetQuestResponse = {
  id: number;
  title: string;
  image: string;
  quickinfo: string;
  info: string;
  time: number;
  hunt: unknown;
  qitem_mob: unknown;
  qitem_name: unknown;
  qitem_percent: number;
  qitem_job: number;
};

export type GetSkillResponse = {
  id: number;
  name?: string;
  databaseName?: string;
  iconUrl?: string;
  description?: string;
  skillType?: string;
  targetType?: string;
  maxLevel?: number;
  spCost?: string;
  castTime?: string;
  cooldown?: string;
  range?: string;
  levelTable?: unknown[];
  prerequisites?: unknown[];
  dataUpdatedAtUtc?: string;
  region?: string;
  globalization?: Array<{
    name: string;
    description: string;
    server: number;
    language: number;
  }>;
};

export type GetTitleResponse = {
  id: number;
  title: string;
  achievement: {
    id: number;
    title: string;
    summary: unknown;
    details: unknown;
    score: number;
    text: unknown;
    count: unknown;
    shortcut: unknown;
    itemId: unknown;
    titleId: unknown;
    buffId: unknown;
    ui_type: number;
    group: unknown;
    major: number;
    minor: unknown;
  };
};

// ------------------------------------

declare class DivinePride {
  private apiKey;
  private server;
  private acceptLanguage;
  private fetchOptions;
  constructor(
    apiKey: string,
    server?: ServersTypes | string,
    acceptLanguage?: HeaderLanguagesTypes | string
  );
  getServer(): string;
  setServer(server: ServersTypes | string): void;
  getAcceptLanguage(): string;
  setLanguage(language: HeaderLanguagesTypes | string): void;
  private request;
  getAchievement(id: number): Promise<GetAchievementResponse>;
  getBuff(id: number): Promise<GetBuffResponse>;
  getExperience(): Promise<GetExperienceResponse>;
  getItem(id: number): Promise<GetItemResponse>;
  getMap(id: string): Promise<GetMapResponse>;
  getMonster(id: number): Promise<GetMonsterResponse>;
  getNpcIdentity(id: number): Promise<GetNpcIdentityResponse>;
  getQuest(id: number): Promise<GetQuestResponse>;
  getSkill(id: number): Promise<GetSkillResponse>;
  getTitle(id: number): Promise<GetTitleResponse>;
}
