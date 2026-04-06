import React, { useEffect } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import { Button, Stack } from '@mui/material';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from '../components/Edit'
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addHistoryAPI } from '../services/allAPI';


function Preview({ userInput, finish, resumeId, setUserInput }) {
  console.log(resumeId);

  console.log(userInput);
  const [downloadStatus, setDownloadStatus] = React.useState(false)



  const downloadCV = async () => {
    // get element for taking screenshot
    try {
      const input = document.getElementById("result")
      // convert DOM element into canvas
      const canvas = await html2canvas(input, { scale: 2 })
      const imgURL = canvas.toDataURL('image/png')
      console.log(imgURL);
      // create pdf
      const pdf = new jsPDF()
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      // add image to pdf
      pdf.addImage(imgURL, 'PNG', 0, 0, pdfWidth, pdfHeight)
      // save pdgf
      pdf.save('resume.pdf')

      // get current date and time

      const locatTime = new Date()
      const timestamp = `${locatTime.toLocaleDateString()},${locatTime.toLocaleTimeString()}`
      console.log(timestamp);

      try {

        const result = await addHistoryAPI({ ...userInput, imgURL, timestamp })
        console.log(result);
        if (result.status >= 200 && result.status < 300) {
          setDownloadStatus(true)
        }

      }
      catch (err) {
        console.log(err);

      }
    }
    catch (err) {
      console.log("pdf genertaion failed", err);

    }

  }
  return (
    <>
      {
        userInput.personalData.name != "" &&
        <div style={{ marginTop: '70px' }}>
          {
            finish &&
            <Stack direction={'row'} sx={{ justifyContent: 'flex-end', alignItems: 'center' }}>
              {/* download */}
              <button onClick={downloadCV} className='btn fs-3 text-primary'><FaFileDownload /></button>
              {
                downloadStatus &&
                <>
                  <Edit resumeId={resumeId} setUpdeteduserinput={setUserInput} />

                  <Link to={'/history'} className='btn fs-3 text-primary'><FaHistory /></Link>
                </>
              }
              {/* back */}
              <Link to={'/form'} className='btn fs-5 text-primary'>Back</Link>


            </Stack>

          }

          <Box component="section" >
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }} id="result">
              <h3>{userInput.personalData.name}</h3>
              <h6>{userInput.personalData.jobTitle}</h6>
              <p><span>{userInput.personalData.location}</span>|<span>{userInput.personalData.email}</span>|<span>{userInput.personalData.phone}</span></p>
              <p>
                <Link to={userInput.personalData.github}>GITHUB</Link>|
                <Link to={userInput.personalData.linkedin}>LINKEDIN</Link>|
                <Link to={userInput.personalData.portfolio}>PORTFOLIO</Link>
              </p>
              <Divider sx={{ fontSize: '23px' }}>SUMMARY</Divider>
              <p className='fs-5 text-start'>{userInput.summary}</p>
              <Divider sx={{ fontSize: '23px', marginBottom: '20px' }}>EDUCATION</Divider>
              <h6 className=''>{userInput.education.course}</h6>
              <p><span>{userInput.education.college}</span>|<span>{userInput.education.university}</span>|<span>{userInput.education.year}</span></p>
              <Divider sx={{ fontSize: '23px', marginBottom: '20px' }}>PROFESSIONAL EXPERIENCE</Divider>
              <h6 className=''>{userInput.experience.jobRole}</h6>
              <p><span>{userInput.experience.company}</span>|<span>{userInput.experience.jobLocation}</span>|<span>{userInput.experience.duration}</span></p>
              <Divider sx={{ fontSize: '23px', marginBottom: '20px' }}>Skills</Divider>
              <Stack justifyContent={'space-evenly'} direction="row" sx={{ flexWrap: 'wrap', gap: '10px' }}>
                {
                  userInput.skills.map(skill => (
                    <Button variant="contained">{skill}</Button>

                  ))

                }
              </Stack>

            </Paper>
          </Box>
        </div>
      }
    </>
  )
}

export default Preview