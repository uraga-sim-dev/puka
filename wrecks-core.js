// Additions to the original eleven. Missing fields retain previous confirmed data.
// exact = published reference point (rounded by the source), not survey precision.
// The bearing is that of the remains, not the ship's heading before it sank.
window.CoreFindings={
 hiei:{
  damage:['船体は斜めに分かれ、船尾側が見つかりました。','The hull broke diagonally. The section with the stern has been located.']
 },
 kirishima:{
  bearing:['切断面が約105度の方向','Hull break faces about 105°'],
  damage:['船首が離れ、残った船体は左側が右側より長くなっています。','The bow broke away. The surviving hull extends farther forward on the port side.']
 },
 vincennes:{
  attitude:['船底を下にしている','Upright']
 },
 canberra:{
  damage:['船首と中央に傷があり、上の構造物は右側に崩れています。','Damage is visible at the bow and amidships. The upper structure fell to starboard.']
 },
 yamato:{
  bearing:['西（船首部分）','West (bow section)'],
  attitude:['離れた船首の右側は海底に対し約50度','Starboard side of detached bow at about 50° to the seabed'],
  damage:['船首の先から約5 mの所で折れ曲がり、表面の一部もめくれています。','The bow bends about five metres from its tip. Part of its outer surface has peeled back.']
 },
 britannic:{
  bearing:['西南西（約253度）','West-southwest (about 253°)'],
  attitude:['右側を下に約85度傾く','About 85° to starboard'],
  damage:['船首から約40 mは大きくねじれていますが、船体はつながっています。','The first 40 metres of the bow are badly twisted, but the hull remains connected.']
 },
 titanic:{
  // NOAA 2004, centre of the bow section.
  lat:41+43/60+57/3600,lon:-(49+56/60+49/3600),exact:true,
  attitude:['船首部分は船底が下','Bow section upright'],
  damage:['船首側と船尾側が分かれ、間に船の一部が散らばっています。','The bow and stern are separate, with pieces of the ship scattered between them.']
 },
 bismarck:{
  damage:['船尾の先の一部が離れ、主砲の塔も船体から外れています。','The end of the stern broke away and the main turrets came free of the hull.']
 },
 mars:{
  damage:['船首の大半を失い、右側の板が外へ、左側の板が船体の上へ倒れました。','Most of the bow is gone. The starboard side fell outwards and the port side folded over the hull.']
 },
 blacksea:{
  attitude:['横倒し','On its side'],
  damage:['船体の形をよく保ち、帆柱とかじも残っています。','The hull retains its shape, and its mast and steering oars survive.']
 },
 antikythera:{
  damage:['船の骨組みと外側の板3枚がつながったまま見つかりました。','Three outer planks were found still joined to a piece of the ship’s frame.']
 }
};
