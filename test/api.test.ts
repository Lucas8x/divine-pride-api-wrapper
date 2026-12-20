import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  mock,
} from 'bun:test';

import { DivinePride } from '../src';
import { MissingApiArgumentsError, MissingApiKeyError } from '../src/errors';

describe('instantiation', () => {
  it('should default export to be a function', () => {
    expect(
      new DivinePride({
        apiKey: '1a2b3c4d',
      })
    ).toBeInstanceOf(DivinePride);

    expect(
      new DivinePride({
        acceptLanguage: 'pt',
        apiKey: '1a2b3c4d',
        server: 'bRO',
      })
    ).toBeInstanceOf(DivinePride);
  });

  it('invalid api key should fail instantiation', () => {
    expect(
      () =>
        // Should throw when no arguments are provided
        //@ts-expect-error: intentionally missing argument for test purpose
        new DivinePride()
    ).toThrow(MissingApiArgumentsError);

    expect(
      () =>
        //@ts-expect-error: intentionally missing required keys for test purpose
        new DivinePride({})
    ).toThrow(MissingApiKeyError);

    // Should throw when apiKey is an empty string (empty string is considered invalid input)
    expect(
      () =>
        new DivinePride({
          apiKey: '',
        })
    ).toThrow(MissingApiKeyError);

    expect(
      () =>
        new DivinePride({
          acceptLanguage: 'pt',
          // Test: should throw when apiKey is undefined
          //@ts-expect-error: intentionally wrong value/type for test purpose
          apiKey: undefined,
        })
    ).toThrow(MissingApiKeyError);

    expect(
      () =>
        new DivinePride({
          // Test: should throw when apiKey is null
          //@ts-expect-error: intentionally wrong value/type for test purpose
          apiKey: null,
        })
    ).toThrow(MissingApiKeyError);
  });
});

describe('request configuration', () => {
  const originalFetch = globalThis.fetch;
  let fetchMock: ReturnType<typeof mock>;

  beforeEach(() => {
    fetchMock = mock(
      async () =>
        ({
          ok: true,
          json: async () => ({ ok: true }),
        }) as Response
    );

    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('should preserve server, language and custom headers', async () => {
    const api = new DivinePride({
      apiKey: '123abc456def',
      server: 'iRO',
      acceptLanguage: 'en',
      fetchOptions: {
        headers: {
          'X-Trace-Id': 'trace-123',
        },
      },
    });

    await api.getExperience();

    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toContain(
      '/api/database/Experience?apiKey=123abc456def'
    );
    expect((options as RequestInit).headers).toBeDefined();

    const headers = new Headers((options as RequestInit).headers);
    expect(headers.get('Accept-Language')).toBe('en');
    expect(headers.get('x-server')).toBe('iRO');
    expect(headers.get('X-Trace-Id')).toBe('trace-123');
    expect(headers.get('User-Agent')).toContain('divine-pride-api-wrapper');
  });

  it('should update server and language values through setters', async () => {
    const api = new DivinePride({ apiKey: '123abc456def' });

    api.setServer('iRO');
    api.setLanguage('en');
    await api.getExperience();

    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toContain(
      '/api/database/Experience?apiKey=123abc456def'
    );

    const options = fetchMock.mock.calls[0][1] as RequestInit;
    const headers = new Headers(options.headers);
    expect(headers.get('Accept-Language')).toBe('en');
    expect(headers.get('x-server')).toBe('iRO');
  });
});

describe.skipIf(
  process.env.RUN_EXTERNAL_API_TESTS !== 'true' ||
    !process.env.DIVINE_PRIDE_API_KEY
)('real external API call', () => {
  let api: DivinePride;

  beforeEach(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  });

  beforeAll(() => {
    const apiKey = process.env.DIVINE_PRIDE_API_KEY;
    if (!apiKey) {
      throw new Error(
        'DIVINE_PRIDE_API_KEY is required for external API tests'
      );
    }
    api = new DivinePride({
      apiKey,
      server: 'iRO',
    });
  });

  it('should retrieve a monster', async () => {
    const monster = await api.getMonster(1002);
    expect(monster.id).toBe(1002);
  });

  it('should retrieve an item', async () => {
    const item = await api.getItem(512);
    expect(item.id).toBe(512);
  });

  it('should retrieve a skill', async () => {
    const skill = await api.getSkill(29);
    expect(skill.id).toBe(29);
  });

  it('should retrieve an effect', async () => {
    const efst = await api.getEfst(29);
    expect(efst.id).toBe(29);
  });
});
