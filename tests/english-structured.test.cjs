const assert=require('node:assert/strict');global.window={};require('../bank-en');require('../english-structured-rules');require('../english-rules');
const qs=window.ENGLISH_BANK.filter(q=>q.type==='translation'), evaluate=window.EnglishTranslationRules.evaluate;
const cases=[
['en-hw1216-21','饮食是快乐和骄傲的源泉，把进食这一生理需要提升为艺术。','美食带来愉悦与自豪，但吃饭只是生理需要，并不是艺术。','美食是愉悦与自豪的源泉，它把吃饭这一生理需要被升华为艺术。'],
['en-hw1216-44','Sichuan cuisine is cooked using stir frying, steaming, braising, roasting and boiling.','Sichuan cuisine excludes stir frying, but uses steaming, braising, roasting and boiling.','Sichuan cuisine include stir frying, steaming, braising, roasting and boiling.'],
['en-hw1216-45','Sichuan cuisine has many different flavors: hot, sweet, sour, salty and tongue numbing.','Sichuan cuisine does not include spicy, sweet, sour, salty and tongue numbing flavors of various kinds.','Sichuan cuisine have various flavors including spicy, sweet, sour, salty and tongue numbing.'],
['en-hw1216-46','Sichuan is known as the Land of Plenty and has abundant and diverse ingredients.','Sichuan is not known as the Land of Plenty and has a rich variety of ingredients.','Sichuan is know as the Land of Plenty and has a rich variety of ingredients.'],
['en-hw1216-47','Sichuan cuisine is famous at home and abroad for its aromatic, spicy flavors.','Sichuan cuisine is not renowned at home and abroad for its fragrant, spicy flavors.','Sichuan cuisine are famous at home and abroad for its fragrant, spicy flavors.'],
['en-hw1216-48','Among the eight Chinese cuisines, I really like Sichuan cuisine.','Of the eight major Chinese cuisines, I do not like Sichuan cuisine.','Of the eight major regional cuisines of China, I is fond of Sichuan cuisine.'],
['en-hw1216-49','在鉴赏文化时，饮食的重要性体现在它的多样性。','在欣赏文化的过程中，美食的重要性不在于其丰富多样。','在欣赏文化的过程中，美食的重要性因为其丰富多样。'],
['en-hw1216-50','鲜有其他文化像中国文化一样注重饮食。','大多数其他文化比中国文化更重视饮食。','很少有其他文化像中国文化重视饮食一样。'],
['en-hw1216-51','食疗可以预防疾病，也能治疗疾病。','饮食不能预防疾病，只能用来治疗疾病。','饮食被用于预防和治疗疾病的一种手段。'],
['en-hw1216-52','豆腐是素食者极佳的替代食物。','豆腐不适合素食者作为替代食物。','豆腐作为素食者的一种极佳替代食物。']
];
for(const [id,variant,wrong,ungrammatical] of cases){const q=qs.find(q=>q.id===id);let ref=evaluate(q,q.answer).structured,good=evaluate(q,variant).structured,bad=evaluate(q,wrong).structured,grammar=evaluate(q,ungrammatical).structured;assert.deepEqual([ref.grammar,ref.meaning],[5,5],id+' ref');assert.deepEqual([good.grammar,good.meaning],[5,5],id+' variant');assert.ok(bad.bad,id+' contradiction');assert.ok(grammar.grammarBad,id+' grammar');console.log(id,'reference, paraphrase, contradiction, grammar passed');}

{const q=qs.find(q=>q.id==='en-hw1216-44');const r=evaluate(q,'Sichuan cuisine uses cooking methods including stir-frying, steaming, braising, roasting and boiling; steaming is excluded.').structured;assert.equal(r.bad,true);assert.notEqual(r.meaning,5);}
