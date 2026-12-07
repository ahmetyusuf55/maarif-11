import assert from 'node:assert/strict';
import test from 'node:test';
import { isParollaAnswerMatch, normalizeTurkishText } from './turkish';

test('normalizeTurkishText handles Turkish characters and case folding', () => {
  assert.equal(normalizeTurkishText('  İyonlaşma Enerjisi  '), 'iyonlasma enerjisi');
  assert.equal(normalizeTurkishText('ÇEMBERDE AÇILAR'), 'cemberde acilar');
  assert.equal(normalizeTurkishText('Şehir ÖĞÜTÜCÜ'), 'sehir ogutucu');
  assert.equal(normalizeTurkishText('Aksiyon   Potansiyeli'), 'aksiyon potansiyeli');
});

test('isParollaAnswerMatch accepts Turkish and ASCII variants regardless of casing', () => {
  const accepted = ['Çözünürlük Çarpımı', 'Kçç'];
  assert.equal(isParollaAnswerMatch('cozunurluk carpimi', accepted), true);
  assert.equal(isParollaAnswerMatch('ÇÖZÜNÜRLÜK ÇARPIMI', accepted), true);
  assert.equal(isParollaAnswerMatch('kcc', accepted), true);
  assert.equal(isParollaAnswerMatch('  KÇÇ ', accepted), true);
  assert.equal(isParollaAnswerMatch('yanlış cevap', accepted), false);
  assert.equal(isParollaAnswerMatch('   ', accepted), false);
});
