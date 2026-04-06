import React, { useState } from 'react'
import Steps from '../components/Steps'
import Preview from '../components/Preview'
function UserForm() {
  const [userInput, setUserInput] = React.useState({
    personalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedin: "",
      portfolio: ""

    },
    education: {
      course: "",
      college: "",
      university: "",
      year: ""

    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })
  const [finish, setFinish] = useState(false)
  const [resumeId,setResumeId]=useState("")

  return (
    <>

      {
        finish ?
          <div style={{ minHeight: '100vh' }} className='d-flex align-items-center justify-content-center'>
            <Preview setUserInput={setUserInput}  userInput={userInput}  finish={finish} resumeId={resumeId}/>
          </div>
          :
          <div className=' m-5'>
            <div className="row pt-5">
              <div className="col-lg-6">
                <Steps setResumeId={setResumeId}  userInput={userInput} setUserInput={setUserInput} setFinish={setFinish} />
              </div>
              <div className="col-lg-6">
                <Preview userInput={userInput} resumeId={resumeId} setUserInput={setUserInput}  finish={finish}/>

              </div>
            </div>

          </div>
      }

    </>
  )
}

export default UserForm