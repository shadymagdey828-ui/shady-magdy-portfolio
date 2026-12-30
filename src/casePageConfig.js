export function defaultCasePage(row={}) {
  const name=String(row.client_name||"").toUpperCase();
  const solvar=name.includes("SOLVAR");
  const farouk=name.includes("FAROUK");
  const base={
    theme:{background:solvar?"#08090b":farouk?"#07121b":"#101014",text:"#f5f1f0",accent:solvar?"#ff5a1f":farouk?"#168fca":"#d10a16",muted:"#aaa4a7"},
    nav:{brand:row.client_name||"CLIENT",descriptor:solvar?"AUTO CARE":farouk?"ALPHA Z":"CASE STUDY",label:"CASE STUDY"},
    hero:{eyebrow:solvar?"AUTOMOTIVE CARE · CREATIVE CAMPAIGN":farouk?"INDUSTRIAL REFRIGERATION · B2B MARKETING":row.industry||"",title:solvar?"READY FOR EVERY CHALLENGE.":farouk?"BUILT FOR THE COLD. READY FOR BUSINESS.":row.title||row.client_name||"CASE STUDY",description:row.summary||"",image:row.cover_image||"",agency:"NXTEP DIGITAL SOLUTIONS",role:row.role||"ACCOUNT MANAGER & MARKETING SPECIALIST"},
    sections:[
      {eyebrow:"01 / THE PROJECT",title:solvar?"More than a product. A pit crew for your car.":farouk?"Technical expertise, made clear.":"The project",blocks:[{heading:"PROJECT OVERVIEW",body:row.summary||""},{heading:"THE CHALLENGE",body:row.challenge||""},{heading:"STRATEGY",body:row.strategy||""},{heading:"MY ROLE & RESPONSIBILITIES",body:row.role||""}]},
      {eyebrow:"02 / CREATIVE EXECUTION",title:"The work",intro:row.execution||"",blocks:[]}
    ],
    gallery:Array.isArray(row.gallery)?row.gallery:[],
    closing:{eyebrow:"03 / MY CONTRIBUTION",title:"Making communication work.",body:row.role||"",button:"BACK TO ALL SELECTED WORK"}
  };
  if(solvar) base.gallery=["post-000.png","post-001.jpg","post-002.jpg","post-003.jpg","post-004.jpg","post-005.jpg","post-006.jpg","post-007.jpg"].map((file,i)=>({image:"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/solvar/"+file,title:["PIT STOP CAMPAIGN","PRODUCT STORY","CAR CARE","PERFORMANCE","MASTER BUNDLE","TIRE SHINE","HYDRO SHIELD PRO","SNOW FOAM SHAMPOO WAX"][i],caption:"Selected creative from the SOLVAR campaign."}));
  if(farouk) base.gallery=["post-000.png","post-001.jpg","post-002.jpg","post-003.jpg","post-004.jpg","post-005.jpg","post-006.jpg","post-007.jpg","post-008.jpg","post-009.jpg"].map((file,i)=>({image:"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/alfarouk/"+file,title:["PROJECT VISUALISATION","LOADING DOCK SOLUTIONS","TEMPERATURE CONTROL","INDUSTRIAL COOLING","BRAND POSITIONING","COLD ROOM INSTALLATION","COLD ROOM SYSTEMS","REFRIGERATION UNITS","DOORS & ACCESSORIES","HANGARS & PROJECTS"][i],caption:"Selected social creative for industrial refrigeration solutions."}));
  return base;
}
