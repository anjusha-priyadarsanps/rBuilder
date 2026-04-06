import React, { useEffect } from 'react'
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPI'
import { Paper } from '@mui/material'
import { FaTrash } from "react-icons/fa6";

function History() {
  const [history, setHistory] = React.useState([])
  console.log(history);

  useEffect(() => {
    getHistory()

  }, [])


  const getHistory = async () => {

    const result = await getHistoryAPI()
    console.log(result);
    if (result.status >= 200 && result.status < 300) {
      setHistory(result.data)
    }

  }

  const removeHistrory = async (resumeId) => {
    try {
      const result = await deleteHistoryAPI(resumeId)
      getHistory()
    }
    catch (err) {
      console.log(err);

    }

  }

  return (
    <div className='row m-5'>

      {
        history?.length > 0 ?
          history.map(resume => (
            <div className='col-md-4'>

              <Paper elevation={3} sx={{ my: 5, p: 2, textAlign: 'center' }}>
                <div className='d-flex align-items-center justify-content-between'>
                  <h6>Review At:{resume.timestamp}</h6>
                  <button onClick={()=>removeHistrory(resume.id)} className='btn text-danger'><FaTrash /></button>
                </div>
                <div>
                  <img src={resume.imgURL} alt="" className='w-100' />
                </div>

              </Paper>
            </div>
          ))
          :
          <div className='text-danger fw-bold my-5'>
            No Resume Generated Yet
          </div>


      }


    </div>
  )
}

export default History