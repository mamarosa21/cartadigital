const SEDES={lima:{name:'Lima · San Juan de Lurigancho',short:'Lima',address:'Av. Los Postes Oeste 148',phone:'51974974820'},chincha:{name:'Chincha Alta',short:'Chincha',address:'Av. Victoria 248',phone:'51925846698'}};
const SALSAS=['Acevichada','Agridulce','Búfalo','Criolla','BBQ','Americana'];
const MENU=[];
function add(cat,name,price,desc,img,pack=0,opts={}){MENU.push({id:'p'+MENU.length,cat,name,price,desc,img,pack,...opts})}
const bro='Pollo empanizado o frito, papa o camote frito a elección y cremas.';
const salbro='Salchipapa con presa de pollo broaster, hot dog y cremas.';
const most='Pollo empanizado, papas en finas hierbas, cremas y arroz a elección.';
[['Ala',12,16,14,'a0'],['Entrepierna',14,17,16,'a1'],['Pierna',14,17,16,'a2'],['Pecho',17,19,19,'a3']].forEach(([n,b,s,m,i])=>{add('Broaster',n,b,bro,i,1,{salad:true,broSide:true});add('Salchibroaster',n,s,salbro,'a4',1,{salad:true});add('Mostrito',n,m,most,'a5',1,{salad:true,rice:true})});
const sp='Papas en finas hierbas y cremas.';
[['La clásica',12,'Salchicha ahumada.','a6'],['Salchihuevo',14,'Salchicha ahumada y huevo.','b0'],['La melosa',17,'Salchicha ahumada, chorizo artesanal y huevo.','b0'],['Salchicriolla',17,'Salchicha ahumada, papas y salsa criolla.','b1'],['A lo pobre',18,'Salchicha ahumada, huevo y plátano frito.','a7'],['La tragona',26,'Salchicha ahumada, chorizo artesanal, doble huevo y queso fundido.','b0'],['Salchichorizo',19,'Chorizo artesanal y hot dog ahumado.','b2'],['Salchi Benji',19,'Papas, 3 porciones de hot dog y 2 huevos.','b3']].forEach(([n,p,d,i])=>add('Salchipapas',n,p,d+' '+sp,i,1,{salad:true}));
add('Platos especiales','Pollo a la plancha',20,'Filete de pollo, papas en finas hierbas, arroz blanco y cremas.','a15',1,{salad:true});
add('Platos especiales','Arroz a la cubana',15,'Arroz blanco, huevos y plátano frito.','b4',1);
add('Platos especiales','Arroz chaufa',13,'Arroz chaufa salteado.','b5',1);
add('Platos especiales','Arroz con hamburguesa',15,'Arroz blanco, hamburguesa y papas fritas.','b6',1);
[[4,18],[6,22],[8,27],[10,32]].forEach(([n,p])=>add('Alitas',n+' alitas',p,n+' alitas crujientes y cremas caseras.','a8',2,{sauces:2,side:true,salad:true}));
add('Alitas','Alitas a la Mamá Rosa',28,'6 alitas en salsa a elección, arroz blanco, papas fritas y Pepsi 155 ml.','a10',1,{sauces:2,salad:true});
add('Alitas','Alitas broaster',20,'6 alitas crispy acompañadas de papas fritas.','b7',2,{salad:true});
add('Alitas','Ronda de alitas',50,'16 alitas crujientes, 4 sabores a escoger y papas fritas.','a11',4,{sauces:4,minSauces:4,salad:true});
const burg='Acompañada de papas en finas hierbas y cremas.';
[['La clásica',13,'150 g de carne artesanal, jamón y ensalada.','a12'],['A la Mamá Rosa',15,'150 g de carne artesanal, jamón, queso, huevo y lechuga.','a12'],['La infiel',18,'150 g de carne artesanal, queso, jamón, chorizo artesanal, huevo, tomate y lechuga.','a13'],['La ardiente',18,'150 g de carne artesanal en salsa búfalo, queso, tocino, tomate y lechuga.','a13'],['A lo pobre',18,'150 g de carne artesanal, plátano frito, huevo y lechuga.','a13'],['La super Mamá Rosa',23,'150 g de carne artesanal, queso, jamón, tocino, chorizo, huevo, tomate y lechuga.','a13'],['La reina Mamá Rosa',26,'Doble carne artesanal, doble queso, jamón, tocino, chorizo, huevo, tomate y lechuga.','a13']].forEach(([n,p,d,i])=>add('Hamburguesas artesanales',n,p,d+' '+burg,i));
[['Filete de pollo',13,'Filete a la plancha, tomate y lechuga.'],['Pollo deshilachado',13,'Pollo deshilachado, tomate y lechuga.'],['Crunch clásica',13,'Filete de pollo broaster.'],['Crunch Mamá Rosa',15,'Filete de pollo broaster, jamón, queso y huevo.'],['Crunch super Mamá Rosa',18,'Filete de pollo broaster, jamón, queso, tocino, huevo y chorizo.'],['Hamburguesa Oño',19,'Carne artesanal, ensalada, doble huevo y chorizo.']].forEach(([n,p,d],i)=>add('Hamburguesas crunch',n,p,d+' '+burg,i===5?'a13':'a14'));
[['Huevo',3,'b8'],['Hot dog',5,'b9'],['Porción chorizo artesanal',5,'b10'],['Chorizo artesanal ahumado',5,'b10'],['Tajada de plátano frito',5,'b11'],['Porción de papas',7,'b12'],['Porción de patacones',5,'b13'],['Porción de ensalada',5,'b14'],['Porción de arroz blanco',4,'b15'],['Porción de arroz chaufa',5,'b5']].forEach(([n,p,i])=>add('Guarniciones',n,p,'Porción adicional.',i));
[['Papaya',10,12,'c0'],['Piña',10,12,'c1'],['Tropical especial',10,15,'c2'],['Fresa',10,12,'c3']].forEach(([n,p,m,i])=>add('Jugos especiales',n,p,'Vaso de 700 ml.',i,0,{milk:m-p}));
add('Jugos especiales','Plátano con leche',12,'Vaso de 700 ml.','c4');
['Maracuyá','Limonada'].forEach((n,i)=>{[[ '½ litro',7],['1 litro',14],['Frozen ½ litro',8],['Frozen 1 litro',16]].forEach(([size,p],j)=>add('Bebidas refrescantes',n+' · '+size,p,'Bebida refrescante.',j<2?'c'+(5+i):'c'+(7+i)))});
[['Pepsi 625 ml',6,'pepsi625'],['Pepsi 355 ml',3,'pepsi355'],['Agua mineral',3,'agua'],['Inca Kola ½ L gordita',6,'inca500'],['Inca Kola 1 L vidrio',10,'inca1000'],['Coca-Cola 1 L vidrio',10,'coca1000'],['Inca Kola 1.5 L',12,'inca1500'],['Coca-Cola 1.5 L',12,'coca1500'],['Inca Kola 3 L',17,'inca3000'],['Coca-Cola 3 L',17,'coca3000'],['Cusqueña negra o trigo',12,'cusquena'],['Pilsen 630 ml',10,'pilsen'],['Cusqueña 630 ml',12,'cusquena']].forEach(([n,p,i])=>add('Gaseosas y bebidas',n,p,'Bebida embotellada.',i,0,n.includes('Cusqueña negra')?{beer:true}:{}));
[['Café',5,'c9'],['Té',3,'c10'],['Anís',3,'c11'],['Manzanilla',3,'c11']].forEach(([n,p,i])=>add('Bebidas calientes',n,p,'Bebida caliente.',i));
const CATS=['Broaster','Salchibroaster','Mostrito','Salchipapas','Alitas','Hamburguesas artesanales','Hamburguesas crunch','Platos especiales','Guarniciones','Jugos especiales','Bebidas refrescantes','Gaseosas y bebidas','Bebidas calientes'];
// Fotografías específicas de cada variante.
MENU.filter(p=>p.cat==='Salchibroaster').forEach((p,i)=>p.img='d'+i);
MENU.filter(p=>p.cat==='Mostrito').forEach((p,i)=>p.img='d'+(i+4));
MENU.filter(p=>p.cat==='Hamburguesas artesanales').forEach((p,i)=>p.img=['d8','d9','d10','d11','d12','d13','a13'][i]);
MENU.filter(p=>p.cat==='Hamburguesas crunch').forEach((p,i)=>p.img=['d14','d15','a14','a14','a14','a13'][i]);
MENU.filter(p=>p.cat==='Alitas'&&/^\d/.test(p.name)).forEach((p,i)=>p.img='e'+i);
MENU.filter(p=>p.cat==='Hamburguesas crunch').forEach((p,i)=>{if(i>2)p.img=['e4','e5','e6'][i-3]});
MENU.find(p=>p.name==='La reina Mamá Rosa').img='e7';
MENU.filter(p=>p.cat==='Salchipapas').forEach(p=>{const pics={'Salchihuevo':'e8','La melosa':'e9','La tragona':'e10','Salchi Benji':'e11'};if(pics[p.name])p.img=pics[p.name]});
MENU.find(p=>p.name==='Pepsi 625 ml').desc='Bebida embotellada. Fotografía referencial de presentación Pepsi 600 ml.';
// Completar únicamente con las direcciones oficiales de Mamá Rosa.
const SOCIAL_LINKS={Instagram:'',Facebook:'',TikTok:''};
// V2: fotografías renovadas en perspectiva frontal de tres cuartos.
const FRONT_PHOTOS={
'Broaster':['chicken-0','chicken-1','chicken-2','chicken-3'],
'Salchibroaster':['chicken-4','chicken-5','chicken-6','chicken-7'],
'Mostrito':['chicken-8','chicken-9','chicken-10','chicken-11'],
'Salchipapas':['salchi-0','salchi-1','salchi-2','salchi-3','salchi-4','salchi-5','salchi-6','salchi-7'],
'Platos especiales':['salchi-8','salchi-9','salchi-10','salchi-11'],
'Alitas':['wings-0','wings-1','wings-2','wings-3','wings-4','wings-5','wings-6'],
'Hamburguesas artesanales':['burger-0','burger-1','burger-2','burger-3','burger-4','burger-5','burger-6'],
'Hamburguesas crunch':['burger-7','burger-8','burger-9','burger-10','burger-11','burger-12'],
'Guarniciones':['burger-14','burger-15','burger-13','burger-13','extra-0','extra-1','extra-2','extra-3','extra-4','extra-5']
};
for(const [category,photos] of Object.entries(FRONT_PHOTOS))MENU.filter(p=>p.cat===category).forEach((p,i)=>p.img=photos[i]);

// V3: guarniciones individuales, tamaños reales de jarras y bebidas sobre fondo oscuro.
MENU.filter(p=>p.cat==='Guarniciones').slice(0,4).forEach((p,i)=>p.img='garnish-'+i);
MENU.filter(p=>p.cat==='Bebidas refrescantes').forEach((p,i)=>p.img='drink-'+i);
MENU.filter(p=>p.cat==='Gaseosas y bebidas').forEach((p,i)=>p.img='soda-'+(i===12?10:i));

// V4: photos corrected using the restaurant's references.
MENU.filter(p=>p.cat==='Broaster').forEach((p,i)=>p.img='chicken-'+i);
MENU.filter(p=>p.cat==='Salchibroaster').forEach((p,i)=>p.img='chicken-'+(i+4));
MENU.filter(p=>p.cat==='Mostrito').forEach((p,i)=>p.img='chicken-'+(i+8));
MENU.find(p=>p.name==='Arroz chaufa').img='salchi-10';
MENU.find(p=>p.name==='Porción de arroz chaufa').img='extra-5';
