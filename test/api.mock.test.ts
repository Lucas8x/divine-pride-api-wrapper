import { beforeAll, describe, expect, it, spyOn } from 'bun:test';
import type {
  GetEfstResponse,
  GetItemResponse,
  GetMonsterResponse,
  GetSkillResponse,
  LatestUpdatesResponse,
} from '../src';
import { DivinePride } from '../src';

describe('DivinePride API mocks', () => {
  let api: DivinePride;

  beforeAll(() => {
    api = new DivinePride({ apiKey: '123abc456def', server: 'LATAM' });

    spyOn(
      api as unknown as { request: (endpoint: string) => Promise<unknown> },
      'request'
    ).mockImplementation((endpoint: string) => {
      if (endpoint.startsWith('Item/')) {
        return Promise.resolve({ id: 512, name: 'Mocked Apple' });
      }

      if (endpoint.startsWith('Monster/')) {
        return Promise.resolve({ id: 1002, name: 'Mocked Poring' });
      }

      if (endpoint.startsWith('Skill/')) {
        return Promise.resolve({ id: 29, name: 'Mocked Increase Agility' });
      }

      if (endpoint.startsWith('Efst/')) {
        return Promise.resolve({ id: 10, name: 'Mocked Blessing' });
      }

      if (endpoint.startsWith('latestupdates')) {
        return Promise.resolve({
          region: 'latam',
          type: 'item',
          startDate: '2026-08-01T00:00:00',
          endDate: '2026-08-15T00:00:00',
        });
      }

      return Promise.resolve({});
    });
  });

  it('should return mocked item', async () => {
    const item = await api.getItem(512);
    expect(item).toEqual({ id: 512, name: 'Mocked Apple' } as GetItemResponse);
  });

  it('should return mocked monster', async () => {
    const monster = await api.getMonster(1002);
    expect(monster).toEqual({
      id: 1002,
      name: 'Mocked Poring',
    } as GetMonsterResponse);
  });

  it('should return mocked skill', async () => {
    const skill = await api.getSkill(29);
    expect(skill).toEqual({
      id: 29,
      name: 'Mocked Increase Agility',
    } as GetSkillResponse);
  });

  it('should return mocked buff effect', async () => {
    const skill = await api.getEfst(29);
    expect(skill).toEqual({
      id: 10,
      name: 'Mocked Blessing',
    } as GetEfstResponse);
  });

  it('should return mocked latest updates', async () => {
    const latest = await api.getLatestUpdates('item');

    expect(latest).toEqual({
      region: 'latam',
      type: 'item',
      startDate: '2026-08-01T00:00:00',
      endDate: '2026-08-15T00:00:00',
    } as LatestUpdatesResponse);
  });
});
