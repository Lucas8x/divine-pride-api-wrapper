/** biome-ignore-all lint/style/noExportedImports: <check later> */
import packageJson from '../package.json' with { type: 'json' };
import type { HeaderLanguagesTypes, ServersTypes } from './constants';
import { HeaderLanguagesMap, ServersMap } from './constants';
import {
  HttpError,
  InvalidIdError,
  MissingApiArgumentsError,
  MissingApiKeyError,
} from './errors';
import type {
  GetAchievementResponse,
  GetBuffResponse,
  GetEfstResponse,
  GetExperienceResponse,
  GetItemResponse,
  GetMapResponse,
  GetMonsterResponse,
  GetNpcIdentityResponse,
  GetQuestResponse,
  GetSkillResponse,
  GetTitleResponse,
  LatestUpdatesItem,
  LatestUpdatesResponse,
  LatestUpdatesType,
} from './types';
import { validateID } from './validate-id';

/**
 * Main class for interacting with DivinePride API.
 * Docs: https://www.divine-pride.net/tools/api-doc
 * @class DivinePride
 * @param {string} apiKey API key from DivinePride. Obtain it from: https://www.divine-pride.net/account/profile
 * @param {ServersTypes} [server='iRO'] Ragnarok Online region to query - this selects the RO game server whose data you want, not a divine-pride.net server. Each region has its own game data.
 * @param {HeaderLanguagesTypes} [acceptLanguage='en-US'] Language for localized data.
 * @param {RequestInit} [fetchOptions] Options to pass to the native fetch API
 */
class DivinePride {
  private readonly apiKey: string;
  private server: ServersTypes;
  private acceptLanguage: HeaderLanguagesTypes;
  private readonly fetchOptions: RequestInit;

  constructor(opts: {
    apiKey: string;
    server?: ServersTypes;
    acceptLanguage?: HeaderLanguagesTypes;
    fetchOptions?: RequestInit;
  }) {
    if (!opts) {
      throw new MissingApiArgumentsError();
    }

    if (!opts.apiKey) {
      throw new MissingApiKeyError();
    }

    this.apiKey = opts.apiKey;
    this.server = opts.server ?? ServersMap.kROM;
    this.acceptLanguage = opts.acceptLanguage ?? HeaderLanguagesMap.en;
    this.fetchOptions = opts.fetchOptions ?? {};
  }

  /**
   * Return string of the current server setting.
   */
  getServer(): ServersTypes {
    return this.server;
  }

  /**
   * Change the current server setting.
   */
  setServer(server: ServersTypes): void {
    this.server = server;
  }

  /**
   * Return string of the current language setting.
   */
  getAcceptLanguage(): HeaderLanguagesTypes {
    return this.acceptLanguage;
  }

  /**
   * Change the current language setting.
   */
  setLanguage(language: HeaderLanguagesTypes): void {
    this.acceptLanguage = language;
  }

  private async request<T>(endpoint: string): Promise<T> {
    const customHeaders = new Headers(this.fetchOptions.headers);
    const headers = new Headers({
      'Accept-Language': this.acceptLanguage,
      'User-Agent': `${packageJson.name}/${packageJson.version}`,
      'x-server': this.server,
    });

    for (const [key, value] of customHeaders.entries()) {
      headers.set(key, value);
    }

    const normalizedEndpoint = endpoint.startsWith('database/')
      ? endpoint
      : `database/${endpoint}`;

    const params = new URLSearchParams({
      apiKey: this.apiKey,
    });

    const url = normalizedEndpoint.includes('?')
      ? `https://www.divine-pride.net/api/${normalizedEndpoint}&${params}`
      : `https://www.divine-pride.net/api/${normalizedEndpoint}?${params}`;

    const response = await fetch(url, {
      method: 'GET',
      ...this.fetchOptions,
      headers,
    });

    if (!response.ok) {
      throw new HttpError(
        response.status,
        `Request failed for endpoint: ${endpoint}`,
        response.body
      );
    }

    return (await response.json()) as T;
  }

  private getById<T>(endpoint: string, id: number): Promise<T> {
    const validId = validateID(id);
    return this.request<T>(`${endpoint}/${validId}`);
  }

  /**
   * Get achievement information by id.
   */
  getAchievement(id: number): Promise<GetAchievementResponse> {
    return this.getById<GetAchievementResponse>('Achievement', id);
  }

  /**
   * Get buff information by id.
   */
  getBuff(id: number): Promise<GetBuffResponse> {
    return this.getById<GetBuffResponse>('Buff', id);
  }

  /**
   * Get status effect information by id.
   */
  getEfst(id: number): Promise<GetEfstResponse> {
    return this.getById<GetEfstResponse>('Efst', id);
  }

  /**
   * List of experience for different types.
   */
  getExperience(): Promise<GetExperienceResponse> {
    return this.request<GetExperienceResponse>('Experience');
  }

  /**
   * Get a specific item by id.
   */
  getItem(id: number): Promise<GetItemResponse> {
    return this.getById<GetItemResponse>('Item', id);
  }

  /**
   * Get latest updated entity ids in a 14-day window.
   */
  getLatestUpdates(
    type: LatestUpdatesType,
    startDate?: string
  ): Promise<LatestUpdatesResponse> {
    const params = new URLSearchParams({
      type,
      ...(startDate ? { startDate } : {}),
    });

    return this.request<LatestUpdatesResponse>(`latestupdates?${params}`);
  }

  /**
   * Get map information by string id. Example: prt_fild08
   */
  getMap(id: string): Promise<GetMapResponse> {
    if (typeof id !== 'string' || id === '') {
      throw new InvalidIdError(id, 'Expected a string.');
    }

    return this.request<GetMapResponse>(`Map/${id}`);
  }

  /**
   * Get monster information by id.
   */
  getMonster(id: number): Promise<GetMonsterResponse> {
    return this.getById<GetMonsterResponse>('Monster', id);
  }

  /**
   * List of monster id and monster name.
   */
  getNpcIdentity(id: number): Promise<GetNpcIdentityResponse> {
    return this.getById<GetNpcIdentityResponse>('NpcIdentity', id);
  }

  /**
   * Get quest information by id.
   */
  getQuest(id: number): Promise<GetQuestResponse> {
    return this.getById<GetQuestResponse>('Quest', id);
  }

  /**
   * Get skill information by id.
   */
  getSkill(id: number): Promise<GetSkillResponse> {
    return this.getById<GetSkillResponse>('Skill', id);
  }

  /**
   * Get title information by id.
   */
  getTitle(id: number): Promise<GetTitleResponse> {
    return this.getById<GetTitleResponse>('Title', id);
  }
}

export {
  HeaderLanguages,
  type HeaderLanguagesTypes,
  Servers,
  ServersMap,
  type ServersTypes,
} from './constants';
export type {
  Attack,
  Drop,
  Experience,
  PropertyTable,
  Skill,
  Spawn,
  Stats,
} from './types';
export type {
  GetAchievementResponse,
  GetBuffResponse,
  GetEfstResponse,
  GetExperienceResponse,
  GetItemResponse,
  GetMapResponse,
  GetMonsterResponse,
  GetNpcIdentityResponse,
  GetQuestResponse,
  GetSkillResponse,
  GetTitleResponse,
  LatestUpdatesItem,
  LatestUpdatesResponse,
  LatestUpdatesType,
};
export { DivinePride, InvalidIdError, type MissingApiKeyError };
