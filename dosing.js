/* Directions the player must enter for OTC hand-overs.
   [doseMin, doseMax, timesPerDayMin, timesPerDayMax, route(s)]  — times 0 = "once only (single dose)".
   Dose units come from the product form (tablets, mL, drops, applications…). */
window.DOSE={
lor10:[1,1,1,1,'oral'],cet10:[1,1,1,1,'oral'],
pcm500t:[1,2,1,4,'oral'],ibu200t:[1,2,1,3,'oral'],ibu400t:[1,1,1,3,'oral'],
ors:[1,1,1,6,'oral'],lop2:[1,2,1,4,'oral'],hbb10:[1,2,1,4,'oral'],
ctz1:[1,1,2,3,'topical'],tercr:[1,1,1,2,'topical'],wfo:[1,1,1,2,'topical'],miccr:[1,1,2,2,'topical'],
almsus:[10,20,1,4,'oral'],cac500:[1,2,1,4,'oral'],almtab:[1,2,1,4,'oral'],fam20:[1,1,1,2,'oral'],fam40:[1,1,1,1,'oral'],ome20:[1,1,1,1,'oral'],
bis5:[1,2,1,1,'oral'],lac200:[10,30,1,2,'oral'],bis10r:[1,1,1,1,'rectal'],
acvcr:[1,1,4,5,'topical'],acv200:[1,1,5,5,'oral'],acv400:[1,1,3,3,'oral'],
bpo25:[1,1,1,2,'topical'],bpo5:[1,1,1,2,'topical'],hc1:[1,1,1,2,'topical'],cal:[1,1,1,4,'topical'],
cpm4:[1,1,1,4,'oral'],pmt25:[1,1,0,2,'oral'],
oxy05:[1,2,1,2,'nasal'],salnose:[1,2,1,6,'nasal'],saldrop:[1,2,1,6,'nasal'],pse60:[1,1,1,4,'oral'],
meb100:[1,1,0,0,'oral'],alb400:[1,1,0,0,'oral'],alb200s:[10,10,0,0,'oral'],
tears:[1,2,3,6,'eye'],dicgel:[1,1,2,4,'topical'],gua:[10,20,1,4,'oral'],lin:[5,5,3,4,'oral'],linp:[5,5,3,4,'oral'],
ssd:[1,1,1,2,'topical'],zno:[1,1,1,6,'topical'],
zn20:[1,1,1,1,'oral'],znsyr:[5,5,1,1,'oral'],
cvt500:[1,1,0,0,'vaginal'],cvt100:[1,1,1,1,'vaginal'],flu150:[1,1,0,0,'oral'],
chleye:[1,1,3,6,'eye'],chloint:[1,1,1,4,'eye'],teteye:[1,1,2,4,'eye'],
prm5:[1,1,0,0,'topical'],bb25:[1,1,0,0,'topical'],prm1:[1,1,0,0,'topical'],
micgel:[1.25,2.5,4,4,'mouth'],
glctab:[4,5,0,1,'oral'],fa5:[1,1,1,1,'oral'],fa04:[1,1,1,1,'oral'],ec15:[1,1,0,0,'oral'],ec075:[2,2,0,0,'oral'],
adrpen:[1,1,0,0,'IM'],adr1:[0.5,0.5,0,0,'IM'],nlx:[1,1,0,0,'IM']
};
/* Products where going over the daily maximum is dangerous, not just wasteful */
window.DOSE_TOX=['pcm','ibu','asa','cpm','pmt','lop','pse','dxm','hbb','adr','dic','fe','zn'];
/* Case-specific doses (children, double doses). Key: "level:patient name" */
window.DOSE_CASE={
'1:Hana':{meb100:[1,1,0,0,'oral'],alb400:[1,1,0,0,'oral'],alb200s:[10,10,0,0,'oral']},
'1:Feven':{zno:[1,1,1,6,'topical'],ctz1:[1,1,2,3,'topical']},
'1:Selamawit':{pmt25:[1,1,0,2,'oral'],cpm4:[1,1,1,3,'oral']},
'2:Hana':{pcm120s:[7.5,10,1,4,'oral'],ibu100s:[7.5,7.5,1,3,'oral'],pcm250s:[5,5,1,4,'oral'],pcm125r:[1,2,1,4,'rectal']},
'2:Bethlehem':{pcm120s:[4,5,1,4,'oral'],ibu100s:[2.5,2.5,1,3,'oral'],pcmdrop:[1,1.2,1,4,'oral'],pcm125r:[1,1,1,4,'rectal']},
'2:Zewditu':{ors:[1,1,1,6,'oral'],zn20:[1,1,1,1,'oral'],znsyr:[5,5,1,1,'oral']},
'2:Selam':{micgel:[1.25,2.5,4,4,'mouth']},
'4:Ababa':{alb200s:[5,5,0,0,'oral']},
'8:Lidya':{pmt25:[1,1,1,1,'oral'],cpm4:[1,1,1,1,'oral']},
'10:Saba':{ec15:[2,2,0,0,'oral'],ec075:[4,4,0,0,'oral']},
'10:W/ro Tsige':{linp:[5,5,3,4,'oral'],saldrop:[1,2,1,6,'nasal']}
};
window.ROUTES=[['oral','By mouth (swallow)'],['mouth','Inside the mouth (apply)'],['sublingual','Under the tongue'],['topical','On the skin'],['eye','Eye'],['ear','Ear'],['nasal','Nose'],['inhaled','Inhaled'],['vaginal','Vaginal'],['rectal','Rectal'],['IM','Injection — IM'],['IV','Injection — IV'],['SC','Injection — SC']];
window.DOSE_UNIT={tab:'tablet',dt:'tablet',chew:'tablet',ec:'tablet',sr:'tablet',sl:'tablet',cap:'capsule',susp:'mL',syr:'mL',sol:'mL',drops:'mL',ogel:'mL',supp:'suppository',cream:'application',oint:'application',gel:'application',lot:'application',base:'application',nspray:'spray in each nostril',ndrops:'drop in each nostril',eye:'drop',eyeo:'application',inh:'puff',neb:'nebule',sach:'sachet',vtab:'pessary',auto:'injection',pen:'injection',psy:'injection',inj:'mL',iv:'mL'};
