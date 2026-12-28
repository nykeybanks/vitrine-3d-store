import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeIndex,ringPosition,validateConfig,safeImage} from './look-platform/core.js';
import {qyxConfig} from './look-platform/qyx-config.js';
test('ring wraps in either direction and preserves depth geometry',()=>{assert.equal(normalizeIndex(-1,8),7);assert.equal(normalizeIndex(8,8),0);for(let i=0;i<8;i++){const p=ringPosition(i,0,8);assert.ok(p.x>=14&&p.x<=86);assert.ok(p.scale>=.48&&p.scale<=1);}assert.equal(ringPosition(0,0,8).depth,1);});
test('QYX adapter validates eight distinct looks and known product assets',()=>{assert.equal(validateConfig(qyxConfig),qyxConfig);assert.equal(qyxConfig.looks.length,8);for(const look of qyxConfig.looks){assert.ok(look.image.startsWith('data:image/'));assert.equal(look.products.length,3);for(const product of look.products)assert.ok(product.image.startsWith('data:image/'));}});
test('invalid or duplicate configuration is rejected',()=>{assert.throws(()=>validateConfig({looks:[]}));assert.throws(()=>validateConfig({...qyxConfig,mode:'other'}));assert.throws(()=>validateConfig({looks:[qyxConfig.looks[0],qyxConfig.looks[0]]}));});
test('image URL policy rejects script schemes and accepts expected assets',()=>{assert.equal(safeImage('javascript:alert(1)'),'');assert.equal(safeImage('data:text/html,x'),'');assert.equal(safeImage('./image.webp'),'./image.webp');assert.equal(safeImage('https://example.com/image.webp'),'https://example.com/image.webp');});
