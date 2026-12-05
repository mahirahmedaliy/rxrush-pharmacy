/* Level 12 — Counter Stories: short real-world counter decisions (featured in RxSimulator reels). */
LEVELS.push({t:'Counter Stories',d:'Everyday requests with a twist — the right answer is not always what they ask for.',c:[
{n:'Ms. Turner',a:31,x:'f',t:'o',p:'back',m:'pain',sg:'tired',sd:'Ooh…',ob:'Visibly pregnant|Hand pressed on her lower back',
 o:'My back is killing me. Can I get some ibuprofen?',
 qa:{preg:'Yes — I’m twenty-eight weeks.',sym:'Aching lower back, worse at the end of the day.',red:'No bleeding, no fever, no cramps — baby is moving normally.',med:'Just my prenatal vitamins.',all:'No allergies.'},
 k:'preg',need:['pcm500t'],
 bad:{ibu:'NSAIDs from 20 weeks of pregnancy can harm the baby’s kidneys (low amniotic fluid) and heart (early closure of the ductus arteriosus).',dic:'NSAID in late pregnancy: avoid — harms the baby’s kidneys and heart.',asa:'Aspirin for pain in late pregnancy: avoid.'},
 l:'Acetaminophen is the usual pain reliever in pregnancy. Avoid NSAIDs like ibuprofen from 20 weeks. Back pain with bleeding, fever or cramps needs her doctor or midwife.'},

{n:'Mr. Price',a:45,x:'m',t:'r',ob:'Hoarse voice|Looks otherwise well',
 o:'Here’s my prescription for my strep throat.',
 rx:{L:[['Amoxicillin 500 mg capsules','1 cap three times daily × 10 days','30 caps']],dx:'Strep throat',dr:'Dr. K. Lewis',al:'Penicillin (lip swelling)'},
 qa:{all:'Yes — penicillin. My lips swelled up last time.',sym:'Sore throat — the strep test was positive.',med:'Nothing else.'},
 k:'all',
 ref:'Amoxicillin is a penicillin, and this patient is allergic to penicillin (lip swelling) — risk of a severe allergic reaction. Don’t fill it; call the prescriber for a non-penicillin alternative.',
 bad:{amx:'Amoxicillin is a penicillin — this patient had lip swelling with penicillin. Risk of anaphylaxis.'},
 l:'Always check the allergy box against the drug class: amoxicillin, ampicillin and penicillin V are all penicillins.'},

{n:'Mr. Collins',a:58,x:'m',t:'r',ob:'Healthy-looking, carrying a bottle of grapefruit juice',
 o:'Here’s my cholesterol prescription. Oh — and is grapefruit juice okay with it? I drink it every morning.',
 rx:{L:[['Simvastatin 20 mg tablets','1 tab at night × 30 days','30 tabs']],dx:'High cholesterol',dr:'Dr. S. Patel'},
 qa:{med:'Nothing else — just this one.',all:'No allergies.',cond:'Only the cholesterol.',sym:'For my cholesterol.'},
 k:'med',need:['sim20:3'],
 poor:{sim40:'Prescribed 20 mg, not 40 mg.'},
 math:'1 × 30 days = 30 tabs → strips of 10 → 3 strips.',
 l:'Grapefruit blocks the enzyme that breaks down simvastatin: levels rise and muscle damage (rhabdomyolysis) becomes more likely. Advise him to avoid grapefruit, or ask his doctor about a statin less affected by it.'},

{n:'Mr. Shaw',a:29,x:'m',t:'o',p:'nose',m:'sad',sg:'redNose',sd:'*sniff*',ob:'Red, runny nose|Hoarse voice, no breathing trouble',
 o:'I’ve got a cold. Just give me some antibiotics — amoxicillin or something.',
 qa:{sym:'Runny nose and a scratchy sore throat.',dur:'Two days.',red:'No high fever, no chest pain, no trouble breathing.',med:'Nothing.',all:'No allergies.'},
 k:'dur',need:['pcm500t'],
 bad:{amx:'Colds are caused by viruses — antibiotics don’t help, can cause side effects and drive resistance (and amoxicillin needs a prescription).',azi:'Antibiotics don’t treat viral colds.',dox:'Antibiotics don’t treat viral colds.'},
 l:'Colds are viral. Rest, fluids and symptom relief (acetaminophen for the sore throat). See a doctor if it lasts more than 10 days, the fever is high, or breathing gets hard.'},

{n:'Mrs. Lopez',a:36,x:'f',t:'o',p:'head',m:'sad',sg:'',sd:'',kid:'flush',kl:'son, 8 (25 kg)',ob:'Her son is flushed and tired|He is alert and drinking water',
 o:'My son has the flu and a fever. Can I get some aspirin for him?',
 qa:{who:'My son Mateo — he’s eight, about 25 kilos.',sym:'Fever and body aches since yesterday.',red:'Drinking well, no rash, not drowsy, no stiff neck.',med:'Nothing else.',all:'No allergies.'},
 k:'who',need:['pcm250s|pcm120s|ibu100s:1:ok'],
 bad:{asa:'Aspirin in children and teens with a viral illness (flu, chickenpox) can cause Reye’s syndrome — rare but life-threatening swelling of the liver and brain. Never under 16.'},
 l:'No aspirin under 16. Acetaminophen 10–15 mg/kg (or ibuprofen) dosed by weight — for 25 kg that’s 250–375 mg of acetaminophen.'},

{n:'Ms. Patel',a:40,x:'f',t:'r',ob:'Walking with a strapped-up ankle',
 o:'The doctor gave me this for my ankle sprain.',
 rx:{L:[['Ibuprofen 400 mg tablets','1 tab three times daily with food × 10 days','30 tabs']],dx:'Ankle sprain',dr:'Dr. J. Moore'},
 qa:{med:'No other medicines.',cond:'No stomach or kidney problems.',all:'No allergies.',preg:'Not pregnant.'},
 k:'med/cond',need:['ibu400t:3'],
 poor:{ibu200t:'Prescribed 400 mg; 200 mg tablets would need double the number.'},
 math:'1 × 3 × 10 = 30 tabs → strips of 10 → 3 strips.',
 l:'Tablets per day × days = total. Divide by the strip size and round up to whole strips.'},

{n:'Mr. Hale',a:34,x:'m',t:'o',p:'throat',m:'neutral',sg:'tired sweat',sd:'',ob:'Third visit this month|Fidgety, avoids eye contact|No cough while waiting',
 o:'I need that codeine cough syrup again. My cough is still bad.',
 qa:{sym:'Just… a cough. It’s still bad.',dur:'A few weeks. On and off.',med:'Nothing else.',red:'No fever, no blood.'},
 k:'dur',
 ref:'Repeated early requests, a vague story, always the same drug and no cough while waiting — warning signs of misuse. Don’t supply it. Talk to him without judgment and point him to a doctor and support services.',
 bad:{dxm:'Dextromethorphan is also misused at high doses — not for someone showing misuse warning signs.',pmt:'Sedating antihistamines are also misused — not appropriate here.'},
 l:'Watch for patterns: early refills, changing stories, one specific drug. Refuse kindly and offer real help.'},

{n:'Mr. Grant',a:26,x:'m',t:'o',p:'head',m:'neutral',sg:'tired',sd:'*yawn*',ob:'Dark circles under his eyes|Car keys in his hand',
 o:'I can’t sleep. Got anything to knock me out tonight?',
 qa:{alc:'Yeah — there’s a party tonight. A few drinks.',sym:'Trouble falling asleep the last few nights.',dur:'Just this week — work stress.',med:'Nothing.',all:'No allergies.'},
 k:'alc',
 ref:'A sedating sleep aid plus alcohol can cause dangerous drowsiness and slowed breathing. No sleep aid tonight — and no driving after drinking. Sleep habits first; see a doctor if it goes on.',
 bad:{pmt:'Sedating antihistamine plus alcohol: dangerous drowsiness and slowed breathing.',cpm:'Sedating antihistamine plus alcohol: dangerous drowsiness.',dzp:'Benzodiazepine plus alcohol: can stop breathing — and needs a prescription.'},
 l:'Always ask about alcohol before any sedating medicine.'},

{n:'Ms. Ward',a:47,x:'f',t:'o',p:'head',m:'pain',sg:'squint',sd:'Ugh…',ob:'Rubbing her temples|Steady hands, speech normal',
 o:'Can I get some ibuprofen? I’ve got a bad headache.',
 qa:{med:'Lithium — for bipolar disorder.',sym:'A tension headache since this afternoon.',red:'No fever, no stiff neck, no vision changes, no shaking.',all:'No allergies.',cond:'Bipolar disorder.'},
 k:'med',need:['pcm500t'],
 bad:{ibu:'NSAIDs reduce lithium clearance → lithium levels rise → toxicity (tremor, vomiting, confusion).',dic:'NSAID with lithium: risk of lithium toxicity.'},
 l:'With lithium, avoid NSAIDs — use acetaminophen. Always check the medicine list before an OTC painkiller.'}
]});
Object.assign(DOSE_CASE,{
 '11:Mrs. Lopez':{pcm250s:[5,7.5,1,4,'oral'],pcm120s:[10,15,1,4,'oral'],ibu100s:[6,12.5,1,3,'oral']}
});
