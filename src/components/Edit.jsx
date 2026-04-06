import { FaEdit } from 'react-icons/fa'
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import { useRef } from 'react';
import { editResumeAPI, getResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto'
};

function Edit({ resumeId, setUpdeteduserinput}) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const inputRef = React.useRef()
  const [userInput, setUserInput] = React.useState({})

  React.useEffect(() => {
    resumeId && getResume()
  }, [resumeId])


  const getResume = async () => {
    try {

      const result = await getResumeAPI(resumeId)
      console.log(result);
      setUserInput(result?.data)


    }
    catch (err) {
      console.log(err);

    }
  }

  const addSkill = (inputSkill) => {
    let skill = inputSkill.current.value
    if (skill) {

      if (userInput.skills.includes(skill.toLowerCase())) {
        alert("skill already added")

      }
      else {
        setUserInput({ ...userInput, skills: [...userInput.skills, skill.toLowerCase()] })
      }
      inputSkill.current.value = ""
    }


  }

  const removeSkill = (skill) => {

    setUserInput({ ...userInput, skills: userInput.skills.filter(sk => sk != skill) })
  }



  const updateResume = async () => {
    try {

      const result = await editResumeAPI(resumeId, userInput)
      // console.log(result);
      if (result.status >= 200 && result.status < 300) {
        setUpdeteduserinput(result?.data)
        handleClose()
        Swal.fire({
          title: 'Success!',
          text: 'Resume Updated Successfully',
          icon: 'success',
        });

      }

    }
    catch (err) {
      console.log(er);

    }
  }

  return (
    <div>
      <button onClick={handleOpen} className='btn fs-3 text-primary'><FaEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
           <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal details */}
            <h5>Personal Details</h5>
            <div className='mt-3 px-3 pb-3 row'>
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} id="standard-name" label="Full Name" variant="standard" value={userInput.personalData?.name} />
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.target.value } })} id="standard-job" label="Job Title" variant="standard" value={userInput.personalData?.jobTitle} />
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} id="standard-loc" label="Location" variant="standard" value={userInput.personalData?.location} />
            </div>
            {/* contact details */}
            <h5>Contact Details</h5>
            <div className='mt-3 px-3 pb-3 row'>
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })} id="standard-email" label="Email" variant="standard" value={userInput.personalData?.email} />
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phone: e.target.value } })} id="standard-phn" label="Phone Number" variant="standard" value={userInput.personalData?.phone} />
              {/* <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })} id="standard-git" label="Github Link" variant="standard" value={userInput.personalData?.github} /> */}
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })} id="standard-link" label="LinkedIn Link" variant="standard" value={userInput.personalData?.linkedin} />
              <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })} id="standard-port" label="Portfolio Link" variant="standard" value={userInput.personalData?.portfolio} />
            </div>
            {/* education details */}
            <h3>Education Details</h3>
            <div className='mt-1 px-3 pb-3 row'>
              <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, course: e.target.value } })} id="standard-crs" label="Course" variant="standard" value={userInput.education?.course} />
              <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })} id="standard-clg" label="College " variant="standard" value={userInput.education?.college} />
              <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })} id="standard-unvrsty" label="University" variant="standard" value={userInput.education?.university} />
              <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })} id="standard-passout" label="Passout Year" variant="standard" value={userInput.education?.year} />

            </div>
            {/* professional details */}
            <h3>Professional Details</h3>
            <div className='mt-1 p-3 row'>
              <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="standard-jobInt" label="Job or Internship" variant="standard" value={userInput.experience?.jobRole} />
              <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="standard-cmpny" label="Company " variant="standard" value={userInput.experience?.company} />
              <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="standard-jobloc" label="Location" variant="standard" value={userInput.experience?.jobLocation} />
              <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="standard-dur" label="Duration" variant="standard" value={userInput.experience?.duration} />

            </div>
            {/* skill */}
            <h3>Skills</h3>
            <div className='mt-3 d-flex align-items-center justify-content-between'>
              <input ref={inputRef} id="standard-jobInt" label="Job or Internship" placeholder='add skill' className='form-control' sx={{ width: '100%' }} />
              <Button variant="contained" className='ms-3' onClick={() => addSkill(inputRef)}>ADD</Button>
            </div>

            <h5 className='mt-3'>Added Skills:</h5>
            <div className='d-flex flex-wrap justify-content-between align-items-cenetr mt-3 gap-1'>

              {
                userInput?.skills?.map(skill => (
                  <span className='btn  btn-primary text-light'>{skill} <button className='btn text-light' onClick={() => removeSkill(skill)}>x</button></span>

                ))
              }
            </div>
            {/* summary */}
            <h3>Professional Summary</h3>
            <div className='mt-1 p-3 row'>
              <TextField onChange={(e) => setUserInput({ ...userInput, summary: e.target.value })} id="standard-jobInt" label="write a short summary of yoyrself" variant="standard" value={userInput?.summary} />

            </div>
          </Typography>
         
          <button onClick={updateResume} className='btn btn-dark'>Update</button>
        </Box>
      </Modal>

    </div>
  )
}

export default Edit