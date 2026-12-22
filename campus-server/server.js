const express=require('express');
const {Pool}=require('pg');
const {randomUUID}=require('crypto');
const path=require('path');
const app=express();
const pool=new Pool({connectionString:process.env.DATABASE_URL});
app.use(express.json({limit:'32kb'}));
app.get('/smart-campus.html',(req,res)=>res.sendFile(path.join(__dirname,'..','smart-campus.html')));
app.get('/',(req,res)=>res.redirect('/smart-campus.html'));
app.get('/api/reports',async(req,res)=>{try{
 const {rows}=await pool.query('SELECT id, kind, data FROM reports ORDER BY created_at DESC LIMIT 1000');
 res.json(rows.map(r=>{const {person,srn,...publicData}=r.data;return {...publicData,id:r.id,kind:r.kind}}));
}catch(e){res.status(500).json({error:'Unable to load reports'});}});
app.post('/api/reports',async(req,res)=>{try{
 const {kind,report,owner}=req.body;
 if(!['lost','found'].includes(kind)||!report||typeof owner!=='string'||owner.length<20||owner.length>100)return res.status(400).json({error:'Invalid report'});
 const data={};for(const k of ['person','srn','name','cat','loc','date','desc','contact']){if(typeof report[k]!=='string'||report[k].length>2000)return res.status(400).json({error:'Invalid fields'});data[k]=report[k];}
 if(!data.name.trim()||!data.loc.trim())return res.status(400).json({error:'Missing fields'});
 data.status=kind==='lost'?'Pending':'Available';
 const id=(kind==='lost'?'L':'F')+'-'+randomUUID();
 await pool.query('INSERT INTO reports(id,kind,data,owner) VALUES($1,$2,$3,$4)',[id,kind,data,owner]);
 res.status(201).json({...data,id,kind});
}catch(e){res.status(500).json({error:'Unable to save report'});}});
app.patch('/api/reports/:id',async(req,res)=>{try{
 const {owner,status}=req.body;
 if(!['Returned','Matched'].includes(status)||typeof owner!=='string')return res.status(400).json({error:'Invalid update'});
 const result=await pool.query("UPDATE reports SET data=jsonb_set(data,'{status}',to_jsonb($1::text)) WHERE id=$2 AND owner=$3 RETURNING id",[status,req.params.id,owner]);
 if(!result.rowCount)return res.status(403).json({error:'Only the reporting browser can update this report'});
 res.json({ok:true});
}catch(e){res.status(500).json({error:'Unable to update report'});}});
async function start(){await pool.query('CREATE TABLE IF NOT EXISTS reports(id text PRIMARY KEY,kind text NOT NULL,data jsonb NOT NULL,owner text NOT NULL,created_at timestamptz DEFAULT now())');app.listen(process.env.PORT||3000);}
start().catch(e=>{console.error('Database startup failed',e.message);process.exit(1)});
