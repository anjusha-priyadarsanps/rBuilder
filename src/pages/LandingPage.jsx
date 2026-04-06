import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
    return (
        <div>

            {/* first section */}

            <section style={{ height: '550px', backgroundImage: "url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?cs=srgb&dl=pexels-fauxels-3184291.jpg&fm=jpg')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} className='d-flex align-items-center justify-content-center'>
                <div style={{ backgroundColor: 'rgb(255,255,255,0.3)' }} className='border box-sahdow py-4 px-5 rounded text-center'>
                    <h1 style={{ fontFamily: 'Dancing Script' }}>Designed to get hired.</h1>
                    <h4 >Your skills, your story, <br /> your next job — all in one.</h4>
                    <Link to={'/resume'}>
                        <button className='btn btn-dark mt-4'>MAKE YOUR RESUME</button>
                    </Link>

                </div>

            </section>

            {/* tool */}
            <section className=''>
                <h1 className='text-center mt-5' style={{ fontFamily: 'Dancing Script' }}>Tools</h1>
                <div className='row m-3 align-items-center'>
                    <div className='col-md-6 ps-5'>
                        <h4>Resume</h4>
                        <p>Create unlimited new resumes and easily edit them afterwards.</p>
                        <h4>Cover Letters</h4>
                        <p>Easily write professional cover letters.</p>
                        <h4>Jobs</h4>
                        <p>Automatically receive new and relevant job postings.</p>
                        <h4>Applications</h4>
                        <p>Effortlessly manage and track your job applications in an organized manner.</p>
                    </div>
                    <div className='col-md-6  p-5'>
                        <img className='img-fluid' src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" alt="" />

                    </div>
                </div>
            </section>
            <section style={{ height: '450px', backgroundImage: "url('https://media.istockphoto.com/id/1947499362/photo/happy-group-of-business-people-discussing-strategy-during-team-meeting-at-the-office-desk.jpg?s=612x612&w=0&k=20&c=UXPrlQx09d8EP4_kTdAa-vC2LxD_ppY1tiG7eTPGVbE=')", backgroundSize: 'cover', backgroundPosition: 'top', backgroundAttachment: 'fixed' }}>

            </section>
            {/* testimony */}
            <section className='p-5'>
                <h1 className='text-center' style={{ fontFamily: 'Dancing Script' }}>Testimony</h1>
                <div className="row align-items-center">
                    <div className="col-md-6 p-5 pt-0">
                        <h4>Trusted by professionals worldwide</h4>
                        <p className='mt-5'>
                            At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.

                        </p>
                        <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>

                        <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>

                    </div>
                    <div className="col-md-6 mt-5">
                          {/* <div className="row">
                            <div className="col-3">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfL-fy8Ship-5hAZHJR3t1fWSQZRSNm5vC-Q&s" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://cdn.prod.website-files.com/639ff8596ae419fae300b099/641017314cc67fbb88c517a7_good-linkedin-profile-photo-right-expression-1000x1000.jpeg" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNRHmzHzG6Fz1lm8wcjiLUDCpIY79tHLdRnQ&s" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHjsNx4l_FVVo4W9lhWoG0iyqkvRa_99Alpw&s" className='w-100 h-50' alt="" />
                            </div>
                        </div> */}
                        <div className="row ">
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" className='w-100' alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" className='w-100' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" className='w-100' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" className='w-100' alt="" />
                            </div>
                        </div>
                        <div className="row mt-2">
                            <div className="col-3">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN3rP13Y4Spj5bjS14iAUcIYT4mda8vEZMNA&s" className='w-100 h-100' alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMIXbBeuL7hzLzjSNf4VNDCRvXtPCQ5RyJog&s" className='w-100 ' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCgK8pfF1WYwxtvtH7mxLqYtfyZCmBfHnJ9w&s" className='w-100 h-100' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7eP4zMl7hgO1RRCKrj791Wzui8DsGUNPsZA&s" className='w-100 h-100' alt="" />
                            </div>
                        </div>
                         <div className="row mt-2">
                            <div className="col-3">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXfPcNmBdc0na9oXvjjtniGCq_jCaJKFPGCQ&s" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTshxhiVaTTm5yE5hibUoAlHhg1tZt7mrV3Q&s" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2cU92CSqw9u4dQRpFtLg3jePH4_dpXyuZJQ&s" className='w-100 h-50' alt="" />
                            </div>
                            <div className="col-3">
                                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYj3kgyJNWGiFaqQu4aBwE6NTHSiTdlRED_w&s" className='w-100 h-50' alt="" />
                            </div>
                        </div>
                        
                      
                    </div>
                </div>


            </section>


        </div>
    )
}

export default LandingPage