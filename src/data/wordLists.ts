// Word Lists for Reading Adventure
// Comprehensive phonics, sight words, and vocabulary organized by level (1-20)

export interface WordEntry {
  word: string;
  level: number;
  category: 'sight' | 'phonics' | 'vocabulary';
  phonicsPattern?: string;
  definition?: string;
}

// --- SIGHT WORDS ---
// Combined Dolch/Fry lists organized by grade level

export const sightWordsPreK: WordEntry[] = [
  'the','a','is','I','it','in','to','and','my','we','go','up','at','am','an',
  'on','can','see','not','you','he','she','was','for','are','but','had','his',
  'her','all','do','me','so','no','if','big','red','one','two','has','did',
  'get','come','said','like','look','will','yes','play','run','down','help',
  'with','here','this','have','they','be','that','of','little','what','there',
  'out','then','them','say','from','or','by','as','into','just','your','make',
  'way','could','each','how','may','day','too','any','good','new','now','old',
  'our','put','some','were','when','who','boy','girl','man','dog','cat',
].map(w => ({ word: w, level: Math.ceil(Math.random() * 3) || 1, category: 'sight' as const }));

// Assign levels more carefully
const sightPreKLeveled: WordEntry[] = [
  // Level 1
  ...'the,a,is,I,it,in,to,and,my,we,go,up,at,am,an,on,no,me,do,so,he,she,be'.split(',').map(w => ({ word: w, level: 1, category: 'sight' as const })),
  // Level 2
  ...'can,see,not,you,was,for,are,but,had,his,her,all,has,did,get,come,said,big,red,one,two,yes'.split(',').map(w => ({ word: w, level: 2, category: 'sight' as const })),
  // Level 3
  ...'like,look,will,play,run,down,help,with,here,this,have,they,that,of,little,what,there,out,then,them,say,from,or,by,as,into,just,your,make,way,could,each,how,may,day,too,any,good,new,now,old,our,put,some,were,when,who,boy,girl,man,dog,cat'.split(',').map(w => ({ word: w, level: 3, category: 'sight' as const })),
];

const sightGrade1: WordEntry[] = [
  // Level 4
  ...'after,again,always,because,before,best,both,buy,call,cold,does,fast,first,gave,goes,green,its,jump,just,made'.split(',').map(w => ({ word: w, level: 4, category: 'sight' as const })),
  // Level 5
  ...'many,off,pull,read,right,sing,sit,sleep,tell,their,these,those,upon,very,wash,which,why,wish,work,don\'t'.split(',').map(w => ({ word: w, level: 5, category: 'sight' as const })),
  // Level 6
  ...'about,better,bring,carry,clean,cut,done,draw,drink,eight,fall,far,full,got,grow,hold,hot,hurt,keep,kind,laugh,light,long,much,myself,never,only,own,pick,seven,shall,show,six,small,start,ten,today,together,try,warm,write'.split(',').map(w => ({ word: w, level: 6, category: 'sight' as const })),
];

const sightGrade2: WordEntry[] = [
  // Level 7
  ...'around,been,before,found,gave,goes,its,made,many,off,or,pull,read,right,sing,sit,sleep,tell,their,us,use,very,wash,which,why,wish,work,would,write,your'.split(',').map(w => ({ word: w, level: 7, category: 'sight' as const })),
  // Level 8
  ...'also,another,away,began,below,between,body,book,boy,car,children,city,close,country,door,earth,end,eye,face,family,father,feet,food,friend,girl,group,hand,hard,head,high,home,house,idea,important,keep,last,leave,life,line,live,long,money,mother,move,name,near,need,next,night,number'.split(',').map(w => ({ word: w, level: 8, category: 'sight' as const })),
  // Level 9
  ...'often,once,open,own,page,paper,part,people,picture,place,plant,point,problem,question,river,room,run,school,sentence,should,side,something,sometimes,soon,stand,state,still,story,study,such,sure,take,talk,than,thing,think,through,under,until,upon,watch,water,while,white,whole,word,world,year,young'.split(',').map(w => ({ word: w, level: 9, category: 'sight' as const })),
];

const sightGrade3Plus: WordEntry[] = [
  // Level 10
  ...'above,add,almost,along,already,also,always,animal,answer,any,away,became,become,begin,began,behind,believe,below,between,build,built,certain,change,children,close,complete,contain,country,course,cover,different,does,during'.split(',').map(w => ({ word: w, level: 10, category: 'sight' as const })),
  // Level 11
  ...'earth,enough,even,every,example,eye,face,family,far,father,few,follow,food,form,found,four,friend,girl,give,great,group,grow,hand,hard,head,hear,help,high,important,interest,its,large,last,late,learn,leave,letter,life,light,line,list,live,long,look,made'.split(',').map(w => ({ word: w, level: 11, category: 'sight' as const })),
  // Level 12
  ...'might,mile,million,mind,miss,money,month,morning,mother,mountain,move,much,must,name,near,need,never,next,night,nothing,number,off,often,oil,once,only,open,order,other,over,own,page,paper,part,people,picture,place,plant,play,point,problem,produce,program,question,quite,rather'.split(',').map(w => ({ word: w, level: 12, category: 'sight' as const })),
];

// --- PHONICS PATTERN WORDS ---

// CVC Words (Level 1-3) - All vowel families
const cvcWords: WordEntry[] = [
  // Short A family
  ...'cat,bat,hat,mat,sat,rat,pat,fat,can,fan,man,pan,ran,van,cap,map,nap,tap,bag,tag,rag,wag,dam,ham,jam,ram,yam,bad,dad,mad,sad,had,pad,cab,dab,jab,tab,gap,lap,gas,has,ax,max,wax'.split(',').map(w => ({ word: w, level: 1, category: 'phonics' as const, phonicsPattern: 'CVC-short-a' })),
  // Short E family
  ...'bed,fed,led,red,wed,beg,leg,peg,ben,den,hen,men,pen,ten,bet,get,jet,let,met,net,pet,set,vet,wet,yet,web,yes,yell,bell,fell,sell,tell,well,mess,less'.split(',').map(w => ({ word: w, level: 1, category: 'phonics' as const, phonicsPattern: 'CVC-short-e' })),
  // Short I family
  ...'big,dig,fig,gig,jig,pig,rig,wig,bit,fit,hit,kit,lit,pit,sit,wit,did,hid,kid,lid,rid,bin,din,fin,pin,sin,tin,win,dim,him,rim,dip,hip,lip,rip,sip,tip,zip,fix,mix,six,his,bib,rib,fib'.split(',').map(w => ({ word: w, level: 2, category: 'phonics' as const, phonicsPattern: 'CVC-short-i' })),
  // Short O family
  ...'bog,cog,dog,fog,hog,jog,log,cob,gob,job,mob,rob,sob,cod,god,mod,nod,pod,rod,cop,hop,mop,pop,top,box,fox,got,hot,lot,not,pot,dot,rot,cot'.split(',').map(w => ({ word: w, level: 2, category: 'phonics' as const, phonicsPattern: 'CVC-short-o' })),
  // Short U family
  ...'bug,dug,hug,jug,lug,mug,pug,rug,tug,bud,mud,bun,fun,gun,nun,pun,run,sun,bus,pus,but,cut,gut,hut,jut,nut,put,rut,tub,cub,hub,pub,rub,sub,cup,pup,up,us,gum,hum,sum,yum'.split(',').map(w => ({ word: w, level: 3, category: 'phonics' as const, phonicsPattern: 'CVC-short-u' })),
];

// CVCC and CCVC Blends (Level 4-6)
const blendWords: WordEntry[] = [
  // Initial blends - BL, CL, FL, GL, PL, SL
  ...'black,blank,blast,blaze,blend,bless,blind,bliss,block,bloom,blow,blue,bluff,blunt,blur,clad,clam,clap,clan,class,claw,clay,clean,clear,cliff,climb,cling,clip,clock,close,cloth,cloud,clown,club,clue,clump'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'initial-l-blend' })),
  ...'flag,flame,flap,flash,flat,flaw,flea,fled,flee,flesh,flew,flick,flight,fling,flip,flit,float,flock,flood,floor,flop,flow,flown,flue,fluff,flung,flush,flute'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'initial-l-blend' })),
  ...'glad,glam,glance,glare,glass,glaze,gleam,glee,glen,glide,glimpse,glint,glow,gloom,globe,gloss,glove,glow,glue,glum,glut'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'initial-l-blend' })),
  ...'plan,plane,plank,plant,plate,play,plead,please,pledge,plenty,plod,plot,plow,ploy,pluck,plug,plum,plump,plunge,plus'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'initial-l-blend' })),
  ...'slab,slack,slam,slang,slant,slap,slash,slate,slave,sled,sleep,sleet,slept,slew,slice,slick,slid,slide,slim,slime,sling,slip,slit,slope,slot,slow,slug,slump,slung,slur'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'initial-l-blend' })),
  // Initial blends - BR, CR, DR, FR, GR, PR, TR
  ...'brace,braid,brain,brake,branch,brand,brave,bread,break,breath,breed,brick,bride,bridge,brief,bright,bring,brisk,broad,broke,brook,broom,broth,brown,brush,brunt'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'crab,crack,craft,cramp,crane,crash,crate,crawl,cream,creek,creep,crest,crew,crib,crisp,crop,cross,crowd,crown,crush,crust,cry'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'draft,drag,drain,drape,draw,dream,dress,drew,dried,drift,drill,drink,drip,drive,drop,drove,drum,drunk,dry'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'frame,free,freeze,french,fresh,fret,fridge,friend,fright,frog,from,front,frost,frown,froze,fruit,fry'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'grab,grace,grade,grain,grand,grant,grape,graph,grasp,grass,grave,gray,graze,great,greed,green,greet,grew,grid,grill,grim,grin,grind,grip,grit,groan,groom,ground,group,grove,grow,growl,grown'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'prank,pray,press,price,pride,priest,prime,prince,print,prize,probe,prompt,prone,proof,prop,prose,proud,prove,prowl,prune'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  ...'trace,track,trade,trail,train,trait,tramp,trap,trash,travel,tray,treat,tree,trend,trial,trick,tried,trim,trio,trip,trod,troll,troop,trot,truck,true,trunk,trust,truth,try'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'initial-r-blend' })),
  // Initial blends - SC, SK, SM, SN, SP, ST, SW
  ...'scale,scar,scare,scarf,scene,scent,school,score,scout,scram,scrap,scrape,scratch,scream,screen,screw,script,scrub'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'skate,sketch,ski,skid,skill,skin,skip,skirt,skull,sky'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'small,smart,smash,smell,smile,smog,smoke,smooth,smug'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'snack,snag,snail,snake,snap,snare,snarl,snatch,sneak,sneeze,sniff,snip,snore,snout,snow,snug'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'space,spade,span,spare,spark,speak,spear,speed,spell,spend,spent,spice,spider,spike,spill,spin,spine,splash,split,spoke,sponge,spoon,sport,spot,spout,spray,spread,spring,sprint,sprout,spur'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'stab,stack,staff,stage,stain,stair,stake,stale,stalk,stall,stamp,stand,star,stare,start,state,stay,steak,steal,steam,steel,steep,steer,stem,step,stew,stick,stiff,still,sting,stink,stir,stock,stole,stomp,stone,stood,stool,stoop,stop,store,storm,story,stove,straight,strange,strap,straw,stray,stream,street,stress,stretch,stride,strike,string,strip,stripe,stroke,strong,struck,strung,strut,stub,stuck,stuff,stump,stung,stunk,stunt'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  ...'swam,swamp,swan,swap,swarm,sway,swear,sweat,sweep,sweet,swell,swept,swift,swim,swing,swipe,swirl,switch,swoop,sword,swore,sworn,swum,swung'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'initial-s-blend' })),
  // Final blends
  ...'best,fast,last,past,test,rest,west,nest,just,must,dust,rust,gust,bust,list,fist,mist,twist,cost,lost,post,most,frost,roast,toast,boost'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'final-blend' })),
  ...'lamp,camp,damp,ramp,stamp,chomp,stomp,bump,dump,jump,lump,pump,hump,stump,clump,plump'.split(',').map(w => ({ word: w, level: 4, category: 'phonics' as const, phonicsPattern: 'final-blend' })),
  ...'help,yelp,gulp,pulp,belt,felt,melt,jolt,bolt,colt,salt,malt,halt,built,guilt,quilt'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'final-blend' })),
  ...'bank,blank,chunk,drank,drink,drunk,dunk,flank,flunk,frank,funk,hank,honk,hunk,ink,junk,link,mink,monk,pink,plank,plunk,punk,rank,rink,sank,shrank,shrink,shrunk,sink,skunk,slink,spank,spunk,stank,stink,stunk,sunk,tank,thank,think,trunk,wink,yank'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'final-blend' })),
  ...'ask,bask,brisk,desk,disk,dusk,flask,husk,mask,musk,risk,rusk,task,tusk,whisk'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'final-blend' })),
];

// Digraphs (Level 5-7)
const digraphWords: WordEntry[] = [
  // SH
  ...'shade,shake,shall,shame,shape,share,shark,sharp,shave,she,shed,sheep,sheer,sheet,shelf,shell,shift,shine,ship,shirt,shock,shoe,shook,shoot,shop,shore,short,shot,should,shout,shove,show,shower,shrub,shrug,shut,shy'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'digraph-sh' })),
  ...'ash,bash,brash,cash,clash,crash,dash,dish,fish,flash,flesh,flush,fresh,gash,gnash,gush,harsh,hush,lash,leash,lush,marsh,mash,mesh,mush,plush,push,rash,rush,sash,slash,slush,smash,splash,squash,squish,swish,thrash,trash,wash,wish'.split(',').map(w => ({ word: w, level: 5, category: 'phonics' as const, phonicsPattern: 'digraph-sh' })),
  // CH
  ...'chain,chair,chalk,champ,chance,change,chant,chap,charge,charm,chart,chase,chat,cheap,cheat,check,cheek,cheer,cheese,cherry,chess,chest,chew,chick,chief,child,chill,chime,chin,chip,choice,choke,choose,chop,chord,chore,chose,chunk,church'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'digraph-ch' })),
  ...'beach,bench,branch,bunch,catch,couch,crunch,each,fetch,grouch,hatch,hitch,hutch,inch,itch,latch,lunch,march,match,much,munch,notch,ouch,patch,peach,perch,pitch,pooch,pouch,punch,ranch,reach,rich,scratch,sketch,snatch,stitch,stretch,such,switch,teach,thatch,touch,trench,watch,which,witch,wrench'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'digraph-ch' })),
  // TH
  ...'than,thank,that,the,their,them,then,there,these,they,thick,thief,thigh,thin,thing,think,third,this,thorn,those,though,thought,thousand,thread,threat,three,threw,thrill,thrive,throat,throne,throng,through,throw,thrown,thrust,thud,thumb,thunder'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'digraph-th' })),
  ...'bath,beneath,birth,both,breath,broth,cloth,death,earth,faith,fifth,filth,forth,growth,health,hearth,math,month,moth,mouth,myth,north,oath,path,sloth,smith,smooth,south,strength,teeth,truth,warmth,wealth,width,with,worth,wrath,wreath,youth'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'digraph-th' })),
  // WH
  ...'whale,what,wheat,wheel,when,where,which,while,whine,whip,whirl,whisker,whisper,whistle,white,who,whole,whom,whose,why,wide'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'digraph-wh' })),
  // PH
  ...'phase,phone,photo,phrase,phantom,pharmacy,pheasant,phone,phonics,phosphor,physical,trophy,graph,triumph,nephew,orphan,dolphin,elephant,alphabet,photograph,telegraph'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'digraph-ph' })),
];

// Silent-E / CVCe Words (Level 6-8)
const silentEWords: WordEntry[] = [
  // a_e
  ...'ace,age,ape,ate,bake,base,blade,blame,blaze,brave,cage,cake,came,cane,cape,care,case,cave,chase,crane,crate,date,drape,face,fade,fake,fame,fate,flame,flake,frame,game,gate,gave,gaze,grace,grade,grape,grate,grave,hate,have,haze,lace,lake,lame,lane,late,made,make,male,mane,mate,maze,name,pace,page,pale,pane,paste,pave,place,plane,plate,race,rage,rake,range,rare,rate,rave,safe,sage,sake,sale,same,sane,save,scale,scrape,shade,shake,shame,shape,shave,skate,snake,space,spade,stage,stake,stale,stare,state,tale,tame,tape,taste,trade,vane,vase,wade,wage,wake,waste,wave'.split(',').map(w => ({ word: w, level: 6, category: 'phonics' as const, phonicsPattern: 'CVCe-long-a' })),
  // i_e
  ...'bike,bile,bite,bride,chime,crime,dime,dine,dire,dive,drive,file,fine,fire,five,glide,grime,gripe,hide,hike,hire,hive,ice,kite,knife,life,like,lime,line,live,mice,mile,mime,mine,nine,nice,pile,pine,pipe,pride,prime,prize,quite,ride,ripe,rise,rite,rive,side,site,size,slice,slide,slime,smile,smite,snipe,spike,spine,spite,stride,strike,stripe,strive,swine,swipe,thrive,tide,tile,time,tire,tribe,trice,trike,twice,twine,type,vine,vise,white,wide,wife,wile,wine,wipe,wire,wise,write'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'CVCe-long-i' })),
  // o_e
  ...'awoke,bone,bore,broke,chose,chore,clone,close,code,coke,come,cone,cope,core,cove,dome,done,dose,dove,doze,drove,fore,froze,globe,gone,gore,grope,grove,hole,home,hone,hope,hose,joke,lobe,lode,lone,lore,lose,mode,mole,more,mope,none,nose,note,poke,pole,pore,pose,probe,prone,prose,quote,rode,role,rope,rose,rote,scope,score,shore,slope,smoke,snore,sole,some,sore,spoke,stole,stone,store,stove,stoke,strobe,stroke,swore,those,throne,tone,tore,vote,woke,woke,wove,wrote,yoke,zone'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'CVCe-long-o' })),
  // u_e
  ...'brute,crude,cube,cure,cute,dude,duke,dune,dupe,endure,ensure,excuse,fluke,flute,fume,fuse,huge,June,lure,lute,mule,muse,mute,nude,plume,prude,prune,pure,refuse,rude,rule,ruse,tube,tune,use'.split(',').map(w => ({ word: w, level: 8, category: 'phonics' as const, phonicsPattern: 'CVCe-long-u' })),
];

// Vowel Teams (Level 7-9)
const vowelTeamWords: WordEntry[] = [
  // AI
  ...'aid,aim,bail,bait,brain,chain,claim,complain,contain,detail,drain,entertain,explain,fail,faint,faith,frail,gain,grain,jail,laid,maid,mail,main,maintain,nail,obtain,paid,pail,pain,paint,plain,praise,raid,rail,rain,raise,remain,sail,slain,snail,Spain,sprain,stain,strain,tail,trail,train,vain,waist,wait'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'vowel-team-ai' })),
  // AY
  ...'away,bay,betray,birthday,clay,day,decay,delay,display,essay,gray,hay,hey,highway,holiday,hooray,jay,lay,may,okay,pay,play,pray,ray,relay,repay,say,spray,stay,stray,subway,sway,today,tray,way'.split(',').map(w => ({ word: w, level: 7, category: 'phonics' as const, phonicsPattern: 'vowel-team-ay' })),
  // EA
  ...'beach,bead,beak,beam,bean,beast,beat,beneath,bleach,bleak,breach,breathe,cheap,cheat,clean,clear,creak,cream,deal,defeat,dream,each,eagle,ear,ease,east,eat,feast,fear,flea,gear,gleam,grease,heap,heat,jean,lead,leaf,leak,lean,leap,lease,least,meal,mean,meat,near,neat,pea,peace,peach,peak,peal,plead,please,reach,read,real,ream,rear,reason,reveal,seal,seam,season,seat,sneak,speak,squeal,steal,steam,stream,tea,teach,teal,team,tear,treat,weak,weal,wean,wheat,year,zeal'.split(',').map(w => ({ word: w, level: 8, category: 'phonics' as const, phonicsPattern: 'vowel-team-ea' })),
  // EE
  ...'beef,been,beer,beet,bleed,breeze,breed,cheek,cheer,cheese,creek,creep,deed,deep,deer,degree,fee,feed,feel,feet,flee,fleet,free,freeze,geese,greed,green,greet,heel,jeep,keen,keep,knee,kneel,meek,meet,need,peek,peel,peer,queen,reed,reef,reel,seed,seek,seem,seen,seep,sheep,sheet,sheer,sleep,sleet,sleeve,sneer,speed,spree,squeeze,steed,steel,steep,steer,street,sweep,sweet,tee,teeth,three,tree,weed,week,wheel'.split(',').map(w => ({ word: w, level: 8, category: 'phonics' as const, phonicsPattern: 'vowel-team-ee' })),
  // OA
  ...'approach,bloat,board,boast,boat,cloak,coach,coal,coast,coat,cockroach,croak,float,foam,gloat,goal,goat,groan,load,loaf,loan,moan,moat,oak,oar,oat,poach,railroad,road,roam,roast,soak,soap,throat,toad,toast'.split(',').map(w => ({ word: w, level: 8, category: 'phonics' as const, phonicsPattern: 'vowel-team-oa' })),
  // OW (long o)
  ...'arrow,below,blow,borrow,bow,bowl,crow,elbow,fellow,flow,follow,glow,grow,grown,hollow,know,known,low,mellow,mow,narrow,owe,own,pillow,rainbow,row,shadow,shallow,show,shown,slow,snow,sorrow,sparrow,stow,swallow,throw,thrown,tow,widow,willow,window,yellow'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'vowel-team-ow-long' })),
  // OO (long)
  ...'bloom,boo,boom,boost,boot,brood,broom,choose,cool,drool,droop,food,fool,gloomy,goose,groom,groove,hoop,hoot,igloo,kangaroo,lagoon,loom,loop,loose,mood,moon,moose,noon,noodle,ooze,pool,poodle,proof,raccoon,roof,room,root,rooster,school,scoop,scoot,shampoo,shoot,smooth,snoop,snooze,soon,soothe,spook,spoon,stool,stoop,swoop,tool,tooth,too,troop,tube,zoo,zoom'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'vowel-team-oo-long' })),
  // OO (short)
  ...'book,brook,cook,cookie,crook,foot,good,hood,hook,look,nook,rook,shook,stood,took,wood,wool'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'vowel-team-oo-short' })),
];

// R-Controlled Vowels (Level 8-10)
const rControlledWords: WordEntry[] = [
  // AR
  ...'arch,arm,art,bar,bark,barn,car,card,cart,carve,charge,charm,chart,cigar,dark,dart,far,farm,garb,garden,guard,guitar,hard,harm,harp,jar,lard,large,march,mark,marsh,park,part,scar,scarf,shark,sharp,smart,spark,star,start,tar,tarp,yard,yarn'.split(',').map(w => ({ word: w, level: 8, category: 'phonics' as const, phonicsPattern: 'r-controlled-ar' })),
  // ER
  ...'alert,anger,banner,bitter,blister,bother,butter,center,chapter,cluster,cover,cracker,danger,differ,dinner,eager,enter,ever,father,finger,flower,forever,further,gather,ginger,hammer,her,herd,hunger,jerk,ladder,later,letter,linger,litter,lumber,manner,master,matter,member,mercy,mother,mutter,nerve,never,number,offer,order,otter,other,over,patter,pepper,perfect,perch,perhaps,permit,person,platter,plunder,power,proper,rather,river,rubber,serve,shelter,shiver,silver,sister,slender,slippery,spider,stern,suffer,summer,supper,tender,term,thunder,timber,under,verse,water,weather,whisper,winter,wonder'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'r-controlled-er' })),
  // IR
  ...'bird,birch,birth,chirp,circle,circus,confirm,dirt,dirty,firm,first,fir,flirt,girl,gird,girth,mirth,shirt,sir,skirt,squirm,squirt,stir,swirl,third,thirst,thirty,twirl,virtue,whirl'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'r-controlled-ir' })),
  // OR
  ...'acorn,afford,border,born,chord,cord,core,cork,corn,corner,effort,explore,floor,for,force,forest,forge,fork,form,fort,forth,glory,gory,horn,horse,import,lord,more,morning,north,nor,orbit,order,organ,ore,ornament,porch,pork,port,record,report,scorch,score,short,snore,sort,source,sport,store,stork,storm,story,sword,thorn,torch,torn,unicorn,wore,worn,worse'.split(',').map(w => ({ word: w, level: 10, category: 'phonics' as const, phonicsPattern: 'r-controlled-or' })),
  // UR
  ...'blur,blurt,burn,burst,church,churn,concur,curl,curb,curd,cure,curse,curve,disturb,endure,fur,furnace,further,gurgle,hurl,hurt,incur,lurch,lurk,murmur,nurse,occur,purge,purple,purr,purse,pursue,return,slur,spur,surface,surge,surprise,turkey,turn,turf,urge,urn'.split(',').map(w => ({ word: w, level: 10, category: 'phonics' as const, phonicsPattern: 'r-controlled-ur' })),
];

// Diphthongs (Level 9-11)
const diphthongWords: WordEntry[] = [
  // OI
  ...'avoid,boil,broil,choice,coil,coin,foil,hoist,join,joint,moist,noise,oil,oink,point,poison,recoil,rejoice,soil,spoil,toil,toilet,voice,void'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'diphthong-oi' })),
  // OY
  ...'ahoy,annoy,boy,coy,decoy,deploy,destroy,employ,enjoy,joy,loyal,ploy,royal,soy,toy,voyage'.split(',').map(w => ({ word: w, level: 9, category: 'phonics' as const, phonicsPattern: 'diphthong-oy' })),
  // OU
  ...'about,aloud,amount,announce,around,bounce,bound,cloud,couch,count,crouch,devour,doubt,flour,found,foul,ground,grouch,hound,hour,house,loud,mound,mount,mouse,mouth,noun,ouch,ounce,our,out,outside,pound,pounce,pouch,proud,round,scout,shout,snout,sound,sour,south,sprout,stout,surround,thousand,trout'.split(',').map(w => ({ word: w, level: 10, category: 'phonics' as const, phonicsPattern: 'diphthong-ou' })),
  // OW (diphthong)
  ...'allow,bow,brow,brown,clown,cow,crowd,crown,down,drown,eyebrow,flower,frown,gown,growl,how,howl,meow,now,owl,plow,plowman,powder,power,prowl,scowl,shower,somehow,tower,town,towel,vow,wow'.split(',').map(w => ({ word: w, level: 10, category: 'phonics' as const, phonicsPattern: 'diphthong-ow' })),
  // AW
  ...'awe,awful,bawl,brawn,claw,crawl,dawn,draw,drawl,drawn,fawn,flaw,gnaw,hawk,jaw,law,lawn,outlaw,paw,pawn,raw,saw,shawl,slaw,spawn,sprawl,squawk,straw,thaw,yawn'.split(',').map(w => ({ word: w, level: 11, category: 'phonics' as const, phonicsPattern: 'diphthong-aw' })),
  // AU
  ...'applaud,astronaut,caught,cause,clause,daughter,dinosaur,exhaust,fault,fauna,faucet,fraud,gaunt,haul,haunt,launch,laundry,pause,sauce,saucer,taught,vault,because'.split(',').map(w => ({ word: w, level: 11, category: 'phonics' as const, phonicsPattern: 'diphthong-au' })),
];

// Multisyllabic Words (Level 10+)
const multisyllabicWords: WordEntry[] = [
  // 2 syllables (Level 10-11)
  ...[
    { word: 'adventure', level: 10 }, { word: 'airplane', level: 10 }, { word: 'almost', level: 10 },
    { word: 'always', level: 10 }, { word: 'animal', level: 10 }, { word: 'apple', level: 10 },
    { word: 'basket', level: 10 }, { word: 'blanket', level: 10 }, { word: 'broken', level: 10 },
    { word: 'butter', level: 10 }, { word: 'candle', level: 10 }, { word: 'captain', level: 10 },
    { word: 'chapter', level: 10 }, { word: 'children', level: 10 }, { word: 'circus', level: 10 },
    { word: 'clever', level: 10 }, { word: 'costume', level: 10 }, { word: 'danger', level: 10 },
    { word: 'dragon', level: 10 }, { word: 'empire', level: 10 }, { word: 'falcon', level: 11 },
    { word: 'farmer', level: 11 }, { word: 'finger', level: 11 }, { word: 'garden', level: 11 },
    { word: 'gentle', level: 11 }, { word: 'happen', level: 11 }, { word: 'hidden', level: 11 },
    { word: 'hungry', level: 11 }, { word: 'island', level: 11 }, { word: 'kitten', level: 11 },
    { word: 'lesson', level: 11 }, { word: 'letter', level: 11 }, { word: 'magnet', level: 11 },
    { word: 'monster', level: 11 }, { word: 'nature', level: 11 }, { word: 'never', level: 11 },
    { word: 'orange', level: 11 }, { word: 'planet', level: 11 }, { word: 'pocket', level: 11 },
    { word: 'rabbit', level: 11 }, { word: 'rescue', level: 11 }, { word: 'rocket', level: 11 },
    { word: 'secret', level: 11 }, { word: 'shelter', level: 11 }, { word: 'spider', level: 11 },
    { word: 'sudden', level: 11 }, { word: 'summer', level: 11 }, { word: 'thunder', level: 11 },
    { word: 'winter', level: 11 }, { word: 'wonder', level: 11 }, { word: 'zipper', level: 11 },
  ].map(w => ({ ...w, category: 'phonics' as const, phonicsPattern: 'multisyllabic-2' })),
  // 3+ syllables (Level 12-14)
  ...[
    { word: 'adventure', level: 12 }, { word: 'amazing', level: 12 }, { word: 'beautiful', level: 12 },
    { word: 'butterfly', level: 12 }, { word: 'celebrate', level: 12 }, { word: 'champion', level: 12 },
    { word: 'chocolate', level: 12 }, { word: 'community', level: 13 }, { word: 'continue', level: 12 },
    { word: 'customer', level: 12 }, { word: 'dangerous', level: 12 }, { word: 'detective', level: 12 },
    { word: 'dinosaur', level: 12 }, { word: 'discovery', level: 13 }, { word: 'enormous', level: 12 },
    { word: 'everything', level: 12 }, { word: 'excellent', level: 13 }, { word: 'exciting', level: 12 },
    { word: 'fantastic', level: 12 }, { word: 'favorite', level: 12 }, { word: 'grandfather', level: 12 },
    { word: 'happiness', level: 13 }, { word: 'important', level: 12 }, { word: 'incredible', level: 13 },
    { word: 'invention', level: 13 }, { word: 'kangaroo', level: 12 }, { word: 'library', level: 12 },
    { word: 'magazine', level: 13 }, { word: 'marvelous', level: 13 }, { word: 'mysterious', level: 14 },
    { word: 'neighborhood', level: 13 }, { word: 'obstacle', level: 13 }, { word: 'parachute', level: 13 },
    { word: 'passenger', level: 13 }, { word: 'photograph', level: 13 }, { word: 'popular', level: 13 },
    { word: 'president', level: 13 }, { word: 'remember', level: 12 }, { word: 'restaurant', level: 14 },
    { word: 'September', level: 13 }, { word: 'storyteller', level: 13 }, { word: 'submarine', level: 13 },
    { word: 'telephone', level: 13 }, { word: 'temperature', level: 14 }, { word: 'treasure', level: 12 },
    { word: 'understand', level: 13 }, { word: 'universe', level: 13 }, { word: 'vacation', level: 13 },
    { word: 'vegetable', level: 14 }, { word: 'waterfall', level: 12 }, { word: 'wonderful', level: 12 },
  ].map(w => ({ ...w, category: 'phonics' as const, phonicsPattern: 'multisyllabic-3plus' })),
];

// --- VOCABULARY WORDS ---

const vocabularyGrade1_2: WordEntry[] = [
  { word: 'angry', level: 3, category: 'vocabulary', definition: 'Feeling mad or upset' },
  { word: 'brave', level: 3, category: 'vocabulary', definition: 'Not afraid; having courage' },
  { word: 'calm', level: 3, category: 'vocabulary', definition: 'Quiet and peaceful' },
  { word: 'careful', level: 4, category: 'vocabulary', definition: 'Making sure not to make mistakes' },
  { word: 'curious', level: 4, category: 'vocabulary', definition: 'Wanting to know or learn more' },
  { word: 'dark', level: 3, category: 'vocabulary', definition: 'Without light' },
  { word: 'different', level: 4, category: 'vocabulary', definition: 'Not the same as something else' },
  { word: 'empty', level: 4, category: 'vocabulary', definition: 'Having nothing inside' },
  { word: 'enormous', level: 5, category: 'vocabulary', definition: 'Very, very big' },
  { word: 'exciting', level: 5, category: 'vocabulary', definition: 'Making you feel happy and eager' },
  { word: 'favorite', level: 4, category: 'vocabulary', definition: 'The one you like the most' },
  { word: 'friendly', level: 4, category: 'vocabulary', definition: 'Kind and nice to others' },
  { word: 'gentle', level: 5, category: 'vocabulary', definition: 'Soft and careful; not rough' },
  { word: 'grumpy', level: 4, category: 'vocabulary', definition: 'Feeling cranky or in a bad mood' },
  { word: 'healthy', level: 5, category: 'vocabulary', definition: 'Strong and well; not sick' },
  { word: 'imagine', level: 5, category: 'vocabulary', definition: 'To make a picture in your mind' },
  { word: 'journey', level: 5, category: 'vocabulary', definition: 'A long trip to somewhere' },
  { word: 'kind', level: 3, category: 'vocabulary', definition: 'Nice and caring to others' },
  { word: 'lonely', level: 4, category: 'vocabulary', definition: 'Feeling sad because you are alone' },
  { word: 'mighty', level: 5, category: 'vocabulary', definition: 'Very strong and powerful' },
  { word: 'nervous', level: 5, category: 'vocabulary', definition: 'Feeling worried or scared about something' },
  { word: 'ordinary', level: 6, category: 'vocabulary', definition: 'Normal; not special or different' },
  { word: 'patient', level: 5, category: 'vocabulary', definition: 'Able to wait without getting upset' },
  { word: 'pleased', level: 5, category: 'vocabulary', definition: 'Happy and satisfied' },
  { word: 'quiet', level: 4, category: 'vocabulary', definition: 'Making little or no noise' },
  { word: 'remember', level: 5, category: 'vocabulary', definition: 'To think of something from before' },
  { word: 'scared', level: 3, category: 'vocabulary', definition: 'Feeling afraid' },
  { word: 'special', level: 4, category: 'vocabulary', definition: 'Not ordinary; important or unique' },
  { word: 'terrible', level: 5, category: 'vocabulary', definition: 'Very bad' },
  { word: 'unusual', level: 6, category: 'vocabulary', definition: 'Not common; rare or strange' },
  { word: 'village', level: 5, category: 'vocabulary', definition: 'A small town' },
  { word: 'weather', level: 4, category: 'vocabulary', definition: 'What the sky and air are like outside' },
  { word: 'whisper', level: 5, category: 'vocabulary', definition: 'To talk very quietly' },
  { word: 'young', level: 3, category: 'vocabulary', definition: 'Not old; in the early part of life' },
  { word: 'zigzag', level: 5, category: 'vocabulary', definition: 'A line that goes sharply left and right' },
];

const vocabularyGrade3_4: WordEntry[] = [
  { word: 'accomplish', level: 8, category: 'vocabulary', definition: 'To finish or complete something successfully' },
  { word: 'adjust', level: 8, category: 'vocabulary', definition: 'To change something slightly to make it work better' },
  { word: 'advantage', level: 9, category: 'vocabulary', definition: 'Something that helps you do better than others' },
  { word: 'ancestor', level: 9, category: 'vocabulary', definition: 'A person in your family who lived long ago' },
  { word: 'ancient', level: 9, category: 'vocabulary', definition: 'Very, very old; from long ago' },
  { word: 'approach', level: 8, category: 'vocabulary', definition: 'To come closer to something' },
  { word: 'attach', level: 8, category: 'vocabulary', definition: 'To connect or join one thing to another' },
  { word: 'attempt', level: 8, category: 'vocabulary', definition: 'To try to do something' },
  { word: 'border', level: 8, category: 'vocabulary', definition: 'The edge or boundary of something' },
  { word: 'burden', level: 9, category: 'vocabulary', definition: 'A heavy load or something difficult to carry' },
  { word: 'challenge', level: 8, category: 'vocabulary', definition: 'Something hard that tests your abilities' },
  { word: 'climate', level: 9, category: 'vocabulary', definition: 'The usual weather in a place over a long time' },
  { word: 'companion', level: 9, category: 'vocabulary', definition: 'A friend who goes with you' },
  { word: 'concern', level: 8, category: 'vocabulary', definition: 'To worry about something' },
  { word: 'confident', level: 9, category: 'vocabulary', definition: 'Believing in yourself and your abilities' },
  { word: 'construct', level: 9, category: 'vocabulary', definition: 'To build or put something together' },
  { word: 'courage', level: 8, category: 'vocabulary', definition: 'Being brave when you are afraid' },
  { word: 'creature', level: 7, category: 'vocabulary', definition: 'Any living animal' },
  { word: 'defend', level: 8, category: 'vocabulary', definition: 'To protect from danger or attack' },
  { word: 'delicate', level: 9, category: 'vocabulary', definition: 'Easily broken; needing careful handling' },
  { word: 'demonstrate', level: 10, category: 'vocabulary', definition: 'To show how something works' },
  { word: 'describe', level: 8, category: 'vocabulary', definition: 'To tell what something is like using words' },
  { word: 'destroy', level: 8, category: 'vocabulary', definition: 'To completely ruin or break something' },
  { word: 'develop', level: 9, category: 'vocabulary', definition: 'To grow or change over time' },
  { word: 'disaster', level: 9, category: 'vocabulary', definition: 'A terrible event that causes great damage' },
  { word: 'discover', level: 8, category: 'vocabulary', definition: 'To find something for the first time' },
  { word: 'enormous', level: 7, category: 'vocabulary', definition: 'Extremely large' },
  { word: 'environment', level: 10, category: 'vocabulary', definition: 'The world around us including nature' },
  { word: 'essential', level: 10, category: 'vocabulary', definition: 'Absolutely necessary; must have' },
  { word: 'estimate', level: 9, category: 'vocabulary', definition: 'To make a good guess about a number or amount' },
  { word: 'examine', level: 9, category: 'vocabulary', definition: 'To look at something very carefully' },
  { word: 'experience', level: 9, category: 'vocabulary', definition: 'Something that happens to you' },
  { word: 'experiment', level: 9, category: 'vocabulary', definition: 'A test to find out if something is true' },
  { word: 'explore', level: 7, category: 'vocabulary', definition: 'To travel and discover new places' },
  { word: 'fiction', level: 8, category: 'vocabulary', definition: 'Stories that are made up, not real' },
  { word: 'fragile', level: 9, category: 'vocabulary', definition: 'Easy to break or damage' },
  { word: 'frequently', level: 10, category: 'vocabulary', definition: 'Happening often' },
  { word: 'generous', level: 8, category: 'vocabulary', definition: 'Happy to give and share with others' },
  { word: 'genuine', level: 10, category: 'vocabulary', definition: 'Real and true; not fake' },
  { word: 'habitat', level: 9, category: 'vocabulary', definition: 'The natural home of an animal or plant' },
  { word: 'hesitate', level: 9, category: 'vocabulary', definition: 'To pause before doing something' },
  { word: 'impressive', level: 10, category: 'vocabulary', definition: 'Amazing; making you feel admiration' },
  { word: 'independent', level: 10, category: 'vocabulary', definition: 'Able to do things on your own' },
  { word: 'inspect', level: 8, category: 'vocabulary', definition: 'To look at something carefully and closely' },
  { word: 'intelligent', level: 10, category: 'vocabulary', definition: 'Very smart; able to learn and understand quickly' },
  { word: 'investigate', level: 9, category: 'vocabulary', definition: 'To look into something to find the truth' },
  { word: 'knowledge', level: 8, category: 'vocabulary', definition: 'What you know and understand' },
  { word: 'location', level: 8, category: 'vocabulary', definition: 'A place or position' },
  { word: 'magnificent', level: 10, category: 'vocabulary', definition: 'Extremely beautiful or impressive' },
  { word: 'migration', level: 10, category: 'vocabulary', definition: 'Moving from one place to another, often seasonally' },
];

const vocabularyGrade5_6: WordEntry[] = [
  { word: 'abolish', level: 14, category: 'vocabulary', definition: 'To officially end or stop something' },
  { word: 'abstract', level: 15, category: 'vocabulary', definition: 'Based on ideas rather than physical things' },
  { word: 'accumulate', level: 15, category: 'vocabulary', definition: 'To gather or collect over time' },
  { word: 'adequate', level: 14, category: 'vocabulary', definition: 'Enough; good enough for a purpose' },
  { word: 'adjacent', level: 15, category: 'vocabulary', definition: 'Next to or near something' },
  { word: 'advocate', level: 15, category: 'vocabulary', definition: 'To speak in support of something' },
  { word: 'analyze', level: 14, category: 'vocabulary', definition: 'To study something carefully to understand it' },
  { word: 'anticipate', level: 15, category: 'vocabulary', definition: 'To expect something to happen' },
  { word: 'approximate', level: 15, category: 'vocabulary', definition: 'Close to the real amount but not exact' },
  { word: 'assume', level: 14, category: 'vocabulary', definition: 'To believe something is true without proof' },
  { word: 'beneficial', level: 15, category: 'vocabulary', definition: 'Helpful; having a good effect' },
  { word: 'capacity', level: 14, category: 'vocabulary', definition: 'The most that something can hold or do' },
  { word: 'chronological', level: 16, category: 'vocabulary', definition: 'In order of time, from first to last' },
  { word: 'circumstance', level: 15, category: 'vocabulary', definition: 'The conditions or facts around an event' },
  { word: 'collaborate', level: 15, category: 'vocabulary', definition: 'To work together with others' },
  { word: 'commence', level: 15, category: 'vocabulary', definition: 'To begin or start' },
  { word: 'compensate', level: 15, category: 'vocabulary', definition: 'To make up for something; to pay' },
  { word: 'complex', level: 14, category: 'vocabulary', definition: 'Made up of many connected parts; complicated' },
  { word: 'consequence', level: 14, category: 'vocabulary', definition: 'The result of an action' },
  { word: 'contemplate', level: 16, category: 'vocabulary', definition: 'To think about something deeply' },
  { word: 'controversy', level: 16, category: 'vocabulary', definition: 'A big disagreement among many people' },
  { word: 'correspond', level: 15, category: 'vocabulary', definition: 'To match or be similar to something' },
  { word: 'decisive', level: 15, category: 'vocabulary', definition: 'Able to make choices quickly and firmly' },
  { word: 'deteriorate', level: 16, category: 'vocabulary', definition: 'To get worse over time' },
  { word: 'diminish', level: 15, category: 'vocabulary', definition: 'To become smaller or less' },
  { word: 'elaborate', level: 15, category: 'vocabulary', definition: 'Very detailed and complex; to explain more' },
  { word: 'emphasize', level: 14, category: 'vocabulary', definition: 'To give special attention or importance to' },
  { word: 'equivalent', level: 15, category: 'vocabulary', definition: 'Equal in value or meaning' },
  { word: 'evaluate', level: 14, category: 'vocabulary', definition: 'To judge how good or valuable something is' },
  { word: 'evident', level: 14, category: 'vocabulary', definition: 'Easy to see or understand; obvious' },
];

const vocabularyGrade7_8: WordEntry[] = [
  { word: 'adversity', level: 17, category: 'vocabulary', definition: 'A difficult or unlucky situation' },
  { word: 'ambiguous', level: 18, category: 'vocabulary', definition: 'Having more than one possible meaning; unclear' },
  { word: 'benevolent', level: 18, category: 'vocabulary', definition: 'Kind and generous; wanting to help others' },
  { word: 'comprehensive', level: 17, category: 'vocabulary', definition: 'Including everything; complete and thorough' },
  { word: 'conscientious', level: 19, category: 'vocabulary', definition: 'Very careful to do things correctly' },
  { word: 'contemporary', level: 18, category: 'vocabulary', definition: 'Belonging to the present time; modern' },
  { word: 'contradict', level: 17, category: 'vocabulary', definition: 'To say the opposite of what someone else said' },
  { word: 'conventional', level: 18, category: 'vocabulary', definition: 'Following what is traditional or usual' },
  { word: 'cynical', level: 18, category: 'vocabulary', definition: 'Believing that people are only motivated by selfishness' },
  { word: 'deliberate', level: 17, category: 'vocabulary', definition: 'Done on purpose; carefully thought about' },
  { word: 'dilemma', level: 17, category: 'vocabulary', definition: 'A situation where you must choose between two difficult options' },
  { word: 'diligent', level: 18, category: 'vocabulary', definition: 'Working hard and carefully' },
  { word: 'eloquent', level: 19, category: 'vocabulary', definition: 'Speaking or writing in a clear, powerful way' },
  { word: 'empathy', level: 17, category: 'vocabulary', definition: 'Understanding how someone else feels' },
  { word: 'endeavor', level: 18, category: 'vocabulary', definition: 'A serious effort to do something' },
  { word: 'exemplify', level: 19, category: 'vocabulary', definition: 'To be a perfect example of something' },
  { word: 'formidable', level: 18, category: 'vocabulary', definition: 'Inspiring fear or respect because of size or ability' },
  { word: 'hypothetical', level: 19, category: 'vocabulary', definition: 'Based on an imagined situation, not a real one' },
  { word: 'imminent', level: 18, category: 'vocabulary', definition: 'About to happen very soon' },
  { word: 'impartial', level: 18, category: 'vocabulary', definition: 'Fair and not favoring one side over another' },
  { word: 'indifferent', level: 17, category: 'vocabulary', definition: 'Not caring one way or another' },
  { word: 'inevitable', level: 18, category: 'vocabulary', definition: 'Sure to happen; cannot be avoided' },
  { word: 'innovation', level: 17, category: 'vocabulary', definition: 'A new idea, method, or invention' },
  { word: 'integrity', level: 18, category: 'vocabulary', definition: 'Being honest and having strong morals' },
  { word: 'meticulous', level: 19, category: 'vocabulary', definition: 'Extremely careful about small details' },
  { word: 'monotonous', level: 18, category: 'vocabulary', definition: 'Dull and always the same; boring' },
  { word: 'nonchalant', level: 19, category: 'vocabulary', definition: 'Acting calm and relaxed, as if nothing matters' },
  { word: 'notorious', level: 17, category: 'vocabulary', definition: 'Famous for something bad' },
  { word: 'perseverance', level: 18, category: 'vocabulary', definition: 'Continuing to try despite difficulties' },
  { word: 'pragmatic', level: 19, category: 'vocabulary', definition: 'Dealing with things in a practical way' },
  { word: 'prevalent', level: 18, category: 'vocabulary', definition: 'Very common; widespread' },
  { word: 'profound', level: 18, category: 'vocabulary', definition: 'Very deep or intense' },
  { word: 'reluctant', level: 17, category: 'vocabulary', definition: 'Not willing; hesitant to do something' },
  { word: 'resilient', level: 18, category: 'vocabulary', definition: 'Able to recover quickly from difficult situations' },
  { word: 'scrutinize', level: 19, category: 'vocabulary', definition: 'To examine something very closely' },
  { word: 'skeptical', level: 18, category: 'vocabulary', definition: 'Having doubts; not easily convinced' },
  { word: 'sustain', level: 17, category: 'vocabulary', definition: 'To keep something going over time' },
  { word: 'tenacious', level: 19, category: 'vocabulary', definition: 'Holding on firmly; not giving up easily' },
  { word: 'transparent', level: 18, category: 'vocabulary', definition: 'Easy to see through; open and honest' },
  { word: 'unprecedented', level: 20, category: 'vocabulary', definition: 'Never having happened before' },
  { word: 'versatile', level: 19, category: 'vocabulary', definition: 'Able to do many different things well' },
  { word: 'vigilant', level: 19, category: 'vocabulary', definition: 'Keeping careful watch for danger' },
];

// --- COMBINED WORD LIST ---

export const allWords: WordEntry[] = [
  ...sightPreKLeveled,
  ...sightGrade1,
  ...sightGrade2,
  ...sightGrade3Plus,
  ...cvcWords,
  ...blendWords,
  ...digraphWords,
  ...silentEWords,
  ...vowelTeamWords,
  ...rControlledWords,
  ...diphthongWords,
  ...multisyllabicWords,
  ...vocabularyGrade1_2,
  ...vocabularyGrade3_4,
  ...vocabularyGrade5_6,
  ...vocabularyGrade7_8,
];

// --- HELPER FUNCTIONS ---

export function getWordsByLevel(level: number): WordEntry[] {
  return allWords.filter(w => w.level === level);
}

export function getWordsByCategory(category: WordEntry['category']): WordEntry[] {
  return allWords.filter(w => w.category === category);
}

export function getWordsByPhonicsPattern(pattern: string): WordEntry[] {
  return allWords.filter(w => w.phonicsPattern === pattern);
}

export function getWordsByLevelRange(min: number, max: number): WordEntry[] {
  return allWords.filter(w => w.level >= min && w.level <= max);
}

export function getVocabularyWords(): WordEntry[] {
  return allWords.filter(w => w.category === 'vocabulary' && w.definition);
}

export function getSightWords(): WordEntry[] {
  return allWords.filter(w => w.category === 'sight');
}

export function getPhonicsPatterns(): string[] {
  const patterns = new Set<string>();
  allWords.forEach(w => {
    if (w.phonicsPattern) patterns.add(w.phonicsPattern);
  });
  return Array.from(patterns);
}

export function getWordsForQuiz(level: number, count: number): WordEntry[] {
  const candidates = getWordsByLevelRange(Math.max(1, level - 1), level + 1);
  const shuffled = [...candidates].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
