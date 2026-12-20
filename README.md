[![npm version](https://img.shields.io/npm/v/divine-pride-api-wrapper.svg?style=flat-square)](https://www.npmjs.com/package/divine-pride-api-wrapper)

# Unofficial Divine Pride API for NodeJS

Unofficial API wrapper for [DivinePride](https://www.divine-pride.net) - [Official Docs](https://www.divine-pride.net/tools/api-doc)

## Install

```shell
npm install divine-pride-api-wrapper
```

## Credentials

You will need a divine pride account. To create an account just go to this page: [Register](https://www.divine-pride.net/forum/index.php?/register).

The key can be obtained on your [profile page](https://www.divine-pride.net/account/profile).

## Using the wrapper

```javascript
import DivinePride from 'divine-pride-api-wrapper';

const api = new DivinePride({
  apiKey: 'YOUR_DIVINE_PRIDE_API_KEY',
  server: 'YOUR_SERVER',
});

// example
const api = new DivinePride({
  apiKey: 'a1b2c3d4e5f6',
  server: 'bRO',
});
```

## Methods

### .setServer(server)

<!-- Seems to take precedence over language setting. -->
Change the language and information of the response data.

```javascript
api.setServer('bRO');
```
```text
Servers
bRO, cRO, cROZ, dpRO, GGH, GZero, idRO, iRO, jRO, kROM, kROZ, LATAM, ropEU, ropRU, thROC, thROG, twRO, twROZ,
```

<!-- ### .setLanguage(language)

Also change the language of the response data.
Will be sent in the Accept-Language header. -->

### .getMonster(id)

Retrieve detailed information for a single monster by its ID.
```javascript
api.getMonster(1002);
```

### .getItem(id)

Retrieve detailed information for a single item by its ID.
```javascript
api.getItem(512);
```

### .getSkill(id)
Retrieve detailed information for a single skill by its ID.
```javascript
api.getSkill(29);
```

### .getEfst(id)
Retrieve detailed information for a single status effect (buff/debuff) by its ID.
```javascript
api.getEfst(29);
```

### .getBuff(id)

```javascript
api.getBuff(12);
```

### .getMap(id)

```javascript
api.getMap('prt_fild08');
```

### .getAchievement(id)

```javascript
api.getAchievement(200031);
```

### .getExperience()

```javascript
api.getExperience();
```

### .getNpcIdentity(id)

```javascript
api.getNpcIdentity(1002);
```

### .getQuest(id)

```javascript
api.getQuest(1000);
```

### .getTitle(id)

```javascript
api.getTitle(1022);
```

## License

This project is under [MIT](./LICENSE) license.
