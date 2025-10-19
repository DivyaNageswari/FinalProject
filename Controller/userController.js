const {prisma} = require('../utils/dbConnector');
exports.viewBuses=async(req,res)=>{
    try{
        const Data = await prisma.Bus.findMany();
        res.status(200).send({data:Data,status:true});
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err});
    }
}
exports.viewStops=async(req,res)=>{
    try{
        
        const Data=await prisma.Stop.findMany();
        res.status(200).send({data:Data,status:true});
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err});
    }
}
exports.feeDetails=async(req,res)=>{
    const id=req.params.id;
    try{
        const Data=await prisma.Student.findMany({where:{id:id},
          select: { fee: true }});
        res.status(200).send({data:Data,status:true});
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err});
    }
}
exports.viewBus=async(req,res)=>{
    const id=req.params.id;
    try{
        const Data=await prisma.Bus.findMany({where:id});
        res.status(200).send({data:Data,status:true});
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err});
    }
}