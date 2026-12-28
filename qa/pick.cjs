const assert=require('node:assert/strict'),C=require('../core');global.ScreenCore=C;global.ZthLabels=require('../pick-labels');require('../pick-screen');
function rasters(p){const out={};for(const page of p.pages)for(const n of page.nodes)if(['text','button','image'].includes(n.type)&&!n.hidden){const rgb=n.type==='image'&&p.device.depth!==1;out[n.id]={width:Math.round(n.w),height:Math.round(n.h),data:Array(rgb?Math.round(n.w)*Math.round(n.h):Math.ceil(Math.round(n.w)/8)*Math.round(n.h)).fill(0)};}return out;}
for(const [display,model] of Object.entries(C.DISPLAYS))for(let rotation=0;rotation<4;rotation++){
 const p=PickScreen.make(PickScreen.demo,{...C.newProject().device,display,rotation,depth:model.depth});
 const size=C.dimensions(p);assert.equal(p.pages.length,5);
 for(const page of p.pages)for(const n of page.nodes)assert.ok(n.x+n.w<=size.width&&n.y+n.h<=size.height);
 const files=C.generate(p,rasters(p));assert.match(files['ZthScreen/zth_ui.h'],/zth_pickX/);assert.match(files['ZthScreen/ZthScreen.ino'],/zth_pickX=524.4000f/);
}
assert.throws(()=>PickScreen.signals({...PickScreen.demo,target:[9999,0]}));console.log('PASS vision pages, rotations, generated signals');