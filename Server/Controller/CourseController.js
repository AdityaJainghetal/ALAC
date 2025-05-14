const UserModel= require("../Module/QueryModule");
const Course =  require( "../Module/Coursemodule")

const Querysave = async(req, res)=>{
    const {Name, phone,State, Medium,  Message } = req.body;
      
    try {
         const User= await UserModel.create({
            Name:Name,
            phone:phone,
            State:State,
            Medium:Medium,
           Message:Message,
         
         })

         res.status(200).send("user succesfully registered!");
    } catch (error) {
          console.log(error);
    }
}



const CourseSave = async (req, res) => {
  const {
    Seat,
    Semester,
    Coursename,
    StateCourse,
    Price,
    Instructor,
    Durations,
    Lessons,
    TotalStudent,
    language,
    Certification, // Fixed typo here
    CourseDescription,
    InstructorCourse,
    Review,
    TrainerName,
    LastDate, // Assuming LastDate is of type Date
  } = req.body;

  try {
    // Validate LastDate if it's a valid Date string or timestamp
    let parsedLastDate = new Date(LastDate);
    if (isNaN(parsedLastDate)) {
      return res.status(400).json({ error: 'Invalid LastDate format' });
    }

    const course = await Course.create({
      Seat,
      Semester,
      Coursename,
      StateCourse,
      Price,
      Instructor,
      Durations,
      Lessons,
      TotalStudent,
      language,
      Certification, // Corrected field name
      CourseDescription,
      InstructorCourse,
      Review,
      TrainerName,
      LastDate: parsedLastDate, // Ensure the date is properly parsed
    });

    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};



const getAllCourse = async (req, res) => {
    try {
        const products = await Course.find();
        res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: error.message });
    }
};


module.exports={
    Querysave,
     CourseSave,
     getAllCourse
}