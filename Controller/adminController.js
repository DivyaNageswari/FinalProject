const {prisma}=require('../utils/dbConnector');
exports.allStudents = async (req, res) => {
  try {
    const Data = await prisma.student.findMany({
      include: { user: true, bus: true, stop: true }
    });
    res.status(200).send({ status: true, data: Data });
  } catch (err) {
    res.status(400).send({ status: false, message: err.message });
  }
};
exports.editStudentInfo = async (req, res) => {
  const { registerno } = req.params;
  const { name, course, fathername, phone, busId, stopName, fee } = req.body;

  try {
    // Check if the student exists
    const student = await prisma.student.findFirst({
      where: { registerno }
    });

    if (!student) {
      return res.status(404).send({ status: false, message: "Student not found" });
    }

    // Optional: validate bus and stop if provided
    let bus = null;
    let stop = null;

    if (busId) {
      bus = await prisma.bus.findFirst({ where: { id: busId } });
      if (!bus) return res.status(400).send({ status: false, message: "Bus not found" });
    }

    if (stopName && bus) {
      stop = await prisma.stop.findFirst({
        where: { stop: stopName, routeId: bus.routeId }
      });
      if (!stop) return res.status(400).send({ status: false, message: "Stop not found" });
    }

    // Update student details
    const updatedStudent = await prisma.student.updateMany({
      where: { registerno },
      data: {
        name: name ?? student.name,
        course: course ?? student.course,
        fathername: fathername ?? student.fathername,
        phone: phone ? parseInt(phone) : student.phone,
        fee: fee ? parseInt(fee) : student.fee,
        busId: bus ? bus.id : student.busId,
        stopId: stop ? stop.id : student.stopId,
        routename: bus ? bus.routename : student.routename,
      }
    });

    res.status(200).send({ status: true, message: "Student details updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(400).send({ status: false, message: err.message });
  }
};


exports.addStudents = async (req, res) => {
  const { name, registerno, course, fathername, phone, busId, stopName, userId, fee } = req.body;

  try {
    // Look up bus
    const bus = await prisma.bus.findFirst({ where: { id: busId } });
    if (!bus) return res.status(400).send({ status: false, message: "Bus not found" });

    // Look up stop
    const stop = await prisma.stop.findFirst({ where: { stop: stopName, routeId: bus.routeId } });
    if (!stop) return res.status(400).send({ status: false, message: "Stop not found" });

    const addStudent = await prisma.student.create({
      data: {
        name,
        registerno,
        course,
        fathername,
        routename: bus.routename,  // automatically use bus's route name
        phone: parseInt(phone),
        fee: parseInt(fee),
        bus: { connect: { id: bus.id } },
        stop: { connect: { id: stop.id } },
        user: userId ? { connect: { id: userId } } : undefined
      }
    });

    res.status(200).send({ status: true, data: addStudent });
  } catch (err) {
    console.log(err);
    res.status(400).send({ status: false, message: err.message });
  }
};


exports.viewStudents=async(req,res)=>{
    const id=req.params.id;
    try{
        const Data=await prisma.student.findMany({where:{id}});
        res.status(201).send({status:true,data:Data});
    }
    catch(err)
    {
        res.status(400).send({status:true,message:err});
    }
}
exports.feeDetails=async(req,res)=>{
    const id=req.params.id;
    try{
        const Data=await prisma.student.findMany({where:{id}});
        res.status(201).send({status:true,data:Data});
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err})
    }
}
exports.addBus = async (req, res) => {
  const { busId, capacity, routename } = req.body;

  try {
    // Find route by name
    const route = await prisma.route.findFirst({
      where: { routename }
    });

    if (!route) {
      return res.status(400).send({ status: false, message: "Route not found" });
    }

    // Create bus with the routeId
    const newBus = await prisma.bus.create({
      data: {
        busId,
        capacity: parseInt(capacity),
        routename,
        routeId: route.id
      }
    });

    res.status(201).send({ status: true, data: newBus });
  } catch (err) {
    console.log(err);
    res.status(400).send({ status: false, message: err.message || err });
  }
};

exports.addRoute=async(req,res)=>{
  
    const {routename}=req.body;
    try{
        const Data=await prisma.route.create({
            data:{routename:routename}
        })
        res.status(201).send({status:true,data:Data})
    }
    catch(err)
    {
        res.status(400).send({status:false,message:err});
         res.status(400).send({ status: false, message: err.message || JSON.stringify(err) });
    }
}
exports.addStop = async (req, res) => {
  const { stop, sequence, routename } = req.body; // pass routename instead of routeId

  try {
    // Find the route by name
    const route = await prisma.route.findFirst({
      where: { routename }
    });

    if (!route) {
      return res.status(400).send({ status: false, message: "Route not found" });
    }

    // Create stop with the actual routeId
    const newStop = await prisma.stop.create({
      data: {
        stop,
        sequence: parseInt(sequence),
        routeId: route.id
      }
    });

    res.status(201).send({ status: true, data: newStop });
  } catch (err) {
    console.log(err);
    res.status(400).send({ status: false, message: err.message || err });
  }
};
