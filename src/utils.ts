import { load } from 'cheerio';

async function getHomepageHTML() {
  const response = await fetch('https://www.divine-pride.net');

  if (!response.ok) {
    console.error(`HTTP error! status: ${response.status}`);
    return null;
  }

  const html = await response.text();

  return load(html, null, false);
}

// biome-ignore lint/correctness/noUnusedVariables: <used only in dev>
async function extractServersFromPage(): Promise<string[]> {
  const $ = await getHomepageHTML();
  if ($ === null) {
    return [];
  }

  const servers = $('button[data-region]')
    .map((_, el) => $(el).attr('data-region'))
    .get();

  return servers;
}

//console.log(await extractServersFromPage());
